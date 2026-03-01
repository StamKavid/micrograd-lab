// Discriminated union message types for Worker communication

import type { ActivationType, InitType } from '../engine/nn'
import type { LossType, RegType } from '../engine/losses'
import type { OptimizerType } from '../engine/optimizers'
import type { SchedulerType } from '../engine/schedulers'
import type { DatasetType } from '../engine/datasets'

// === Commands (main → worker) ===

export interface TrainingConfig {
  // Architecture
  inputSize: number
  hiddenLayers: number[]
  activation: ActivationType
  init: InitType

  // Dataset
  datasetType: DatasetType
  missionId?: string  // if set, use mission dataset
  nSamples: number
  noise: number

  // Training
  epochs: number
  batchSize: number | null  // null = full batch
  lr: number

  // Optimizer
  optimizer: OptimizerType
  momentum: number
  beta1: number
  beta2: number
  weightDecay: number

  // Loss
  lossType: LossType
  regType: RegType
  regLambda: number
  focalGamma: number

  // Scheduler
  scheduler: SchedulerType
  warmupEpochs: number

  // Gradient clipping
  gradClipNorm: number  // 0 = disabled

  // Playback
  speed: number  // multiplier
}

export type WorkerCommand =
  | { type: 'INIT'; config: TrainingConfig }
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'STEP' }
  | { type: 'RESET' }
  | { type: 'UPDATE_CONFIG'; config: Partial<TrainingConfig> }

// === Events (worker → main) ===

export interface EpochResult {
  epoch: number
  loss: number
  accuracy: number
  lr: number
  precision: number
  recall: number
  f1: number
  gradientNorms: number[]   // per-layer L2 gradient norm
  paramCount: number
}

export interface BoundaryData {
  grid: Float32Array     // flattened prediction grid
  gridSize: number       // e.g. 50 → 50x50
  xMin: number
  xMax: number
  yMin: number
  yMax: number
}

export interface WeightSnapshot {
  // Per-layer weight data for network diagram
  layers: {
    weights: number[][]  // neuron → weight values
    biases: number[]
    activations?: number[]  // last forward pass activations
  }[]
}

export type WorkerEvent =
  | { type: 'READY' }
  | { type: 'EPOCH_COMPLETE'; result: EpochResult; boundary: BoundaryData; weights: WeightSnapshot }
  | { type: 'TRAINING_COMPLETE'; finalResult: EpochResult }
  | { type: 'ERROR'; message: string }
