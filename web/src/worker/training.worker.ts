// Training loop in Web Worker
// Keeps UI at 60fps while autograd creates thousands of Value objects per epoch

import { Value } from '../engine/Value'
import { MLP } from '../engine/nn'
import type { ActivationType, InitType } from '../engine/nn'
import { computeLoss, computeMetrics } from '../engine/losses'
import type { LossType, RegType } from '../engine/losses'
import { createOptimizerState, optimizerStep } from '../engine/optimizers'
import type { OptimizerConfig } from '../engine/optimizers'
import { getLR } from '../engine/schedulers'
import type { SchedulerConfig } from '../engine/schedulers'
import { generateDataset, getDataBounds } from '../engine/datasets'
import { generateMedicalData, generateFraudData, generateChurnData, generateQualityData, generateSentimentData } from '../engine/missions'
import type { TrainingConfig, WorkerCommand, WorkerEvent, EpochResult, BoundaryData, WeightSnapshot } from './protocol'

let model: MLP | null = null
let config: TrainingConfig | null = null
let dataset: { X: number[][]; y: number[] } | null = null
let bounds: { xMin: number; xMax: number; yMin: number; yMax: number } | null = null
let optimState: ReturnType<typeof createOptimizerState> | null = null
let running = false
let currentEpoch = 0
let lastEpochResult: import('./protocol').EpochResult | null = null

function post(event: WorkerEvent) {
  self.postMessage(event)
}

function getDataset(cfg: TrainingConfig): { X: number[][]; y: number[] } {
  if (cfg.missionId) {
    switch (cfg.missionId) {
      case 'medical': return generateMedicalData(cfg.nSamples)
      case 'fraud': return generateFraudData(cfg.nSamples)
      case 'churn': return generateChurnData(cfg.nSamples)
      case 'quality': return generateQualityData(cfg.nSamples)
      case 'sentiment': return generateSentimentData(cfg.nSamples)
    }
  }
  return generateDataset(cfg.datasetType, cfg.nSamples, cfg.noise)
}

function initModel(cfg: TrainingConfig) {
  config = cfg
  dataset = getDataset(cfg)
  bounds = getDataBounds(dataset.X)
  model = new MLP(cfg.inputSize, [...cfg.hiddenLayers, 1], cfg.activation, cfg.init)
  optimState = createOptimizerState(model.paramCount())
  currentEpoch = 0
  running = false
}

function computeBoundary(): BoundaryData {
  if (!model || !bounds) throw new Error('Model not initialized')
  const gridSize = 50
  const grid = new Float32Array(gridSize * gridSize)
  const { xMin, xMax, yMin, yMax } = bounds

  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      const x = xMin + (j / (gridSize - 1)) * (xMax - xMin)
      const y = yMax - (i / (gridSize - 1)) * (yMax - yMin)
      grid[i * gridSize + j] = model.predict([x, y])
    }
  }

  return { grid, gridSize, ...bounds }
}

function getWeightSnapshot(): WeightSnapshot {
  if (!model) throw new Error('Model not initialized')
  return {
    layers: model.layers.map((layer) => ({
      weights: layer.neurons.map((n) => n.w.map((w) => w.data)),
      biases: layer.neurons.map((n) => n.b.data),
    })),
  }
}

function runEpoch(): EpochResult {
  if (!model || !config || !dataset || !optimState) throw new Error('Not initialized')

  const { X, y } = dataset
  const params = model.parameters()

  // Mini-batch selection
  let Xb: number[][]
  let yb: number[]
  if (config.batchSize && config.batchSize < X.length) {
    // Random mini-batch
    const indices: number[] = []
    for (let i = 0; i < config.batchSize; i++) {
      indices.push(Math.floor(Math.random() * X.length))
    }
    Xb = indices.map((i) => X[i])
    yb = indices.map((i) => y[i])
  } else {
    Xb = X
    yb = y
  }

  // Forward pass
  const scores: Value[] = Xb.map((xrow) => {
    const input = xrow.map((v) => new Value(v))
    const out = model!.call(input)
    return out instanceof Value ? out : (out as Value[])[0]
  })

  // Compute loss
  const { totalLoss, accuracy } = computeLoss(scores, yb, params, {
    lossType: config.lossType,
    regType: config.regType,
    regLambda: config.regLambda,
    focalGamma: config.focalGamma,
  })

  // Compute precision/recall
  const metrics = computeMetrics(scores, yb)

  // Backward pass
  model.zeroGrad()
  totalLoss.backward()

  // Compute L2 gradient norm per layer: sqrt(sum(grad^2))
  const gradientNorms = model.layers.map((layer) => {
    const grads = layer.parameters().map((p) => p.grad)
    return Math.sqrt(grads.reduce((sum, g) => sum + g * g, 0))
  })

  // LR schedule
  const schedulerConfig: SchedulerConfig = {
    type: config.scheduler,
    baseLR: config.lr,
    totalEpochs: config.epochs,
    warmupEpochs: config.warmupEpochs,
  }
  const currentLR = getLR(schedulerConfig, currentEpoch)

  // Optimizer step
  const optimConfig: OptimizerConfig = {
    type: config.optimizer,
    lr: currentLR,
    momentum: config.momentum,
    beta1: config.beta1,
    beta2: config.beta2,
    weightDecay: config.weightDecay,
  }
  optimizerStep(params, optimConfig, optimState, config.gradClipNorm || undefined)

  currentEpoch++

  return {
    epoch: currentEpoch,
    loss: totalLoss.data,
    accuracy,
    lr: currentLR,
    precision: metrics.precision,
    recall: metrics.recall,
    f1: metrics.f1,
    gradientNorms,
    paramCount: params.length,
  }
}

async function trainingLoop() {
  if (!config) return

  while (running && currentEpoch < config.epochs) {
    const result = runEpoch()
    lastEpochResult = result
    const boundary = computeBoundary()
    const weights = getWeightSnapshot()

    post({ type: 'EPOCH_COMPLETE', result, boundary, weights })

    // Yield to allow message processing
    // Speed: 1 = ~60fps, 2 = every other frame, etc.
    const delay = Math.max(1, Math.floor(16 / (config.speed || 1)))
    await new Promise((r) => setTimeout(r, delay))
  }

  if (currentEpoch >= (config?.epochs ?? 0)) {
    const finalResult = lastEpochResult ?? {
      epoch: currentEpoch,
      loss: 0,
      accuracy: 0,
      lr: 0,
      precision: 0,
      recall: 0,
      f1: 0,
      gradientNorms: [],
      paramCount: model?.paramCount() ?? 0,
    }
    post({ type: 'TRAINING_COMPLETE', finalResult })
  }
}

self.onmessage = (e: MessageEvent<WorkerCommand>) => {
  const cmd = e.data

  try {
    switch (cmd.type) {
      case 'INIT':
        initModel(cmd.config)
        // Send initial boundary
        {
          const boundary = computeBoundary()
          const weights = getWeightSnapshot()
          post({ type: 'READY' })
          post({
            type: 'EPOCH_COMPLETE',
            result: {
              epoch: 0, loss: 0, accuracy: 0, lr: cmd.config.lr,
              precision: 0, recall: 0, f1: 0,
              gradientNorms: model!.layers.map(() => 0),
              paramCount: model!.paramCount(),
            },
            boundary,
            weights,
          })
        }
        break

      case 'START':
        running = true
        trainingLoop()
        break

      case 'PAUSE':
        running = false
        break

      case 'STEP':
        if (model && config && currentEpoch < config.epochs) {
          const result = runEpoch()
          const boundary = computeBoundary()
          const weights = getWeightSnapshot()
          post({ type: 'EPOCH_COMPLETE', result, boundary, weights })
        }
        break

      case 'RESET':
        if (config) {
          running = false
          initModel(config)
          const boundary = computeBoundary()
          const weights = getWeightSnapshot()
          post({
            type: 'EPOCH_COMPLETE',
            result: {
              epoch: 0, loss: 0, accuracy: 0, lr: config.lr,
              precision: 0, recall: 0, f1: 0,
              gradientNorms: model!.layers.map(() => 0),
              paramCount: model!.paramCount(),
            },
            boundary,
            weights,
          })
        }
        break

      case 'UPDATE_CONFIG':
        if (config) {
          const needsReinit = cmd.config.hiddenLayers || cmd.config.activation ||
            cmd.config.init || cmd.config.datasetType || cmd.config.missionId ||
            cmd.config.nSamples || cmd.config.inputSize
          Object.assign(config, cmd.config)
          if (needsReinit) {
            running = false
            initModel(config)
            const boundary = computeBoundary()
            const weights = getWeightSnapshot()
            post({
              type: 'EPOCH_COMPLETE',
              result: {
                epoch: 0, loss: 0, accuracy: 0, lr: config.lr,
                precision: 0, recall: 0, f1: 0,
                gradientNorms: model!.layers.map(() => 0),
                paramCount: model!.paramCount(),
              },
              boundary,
              weights,
            })
          }
        }
        break
    }
  } catch (err) {
    post({ type: 'ERROR', message: String(err) })
  }
}
