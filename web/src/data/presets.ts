import type { TrainingConfig } from '../worker/protocol'

export interface Preset {
  name: string
  description: string
  config: Partial<TrainingConfig>
}

export const presets: Preset[] = [
  {
    name: 'Karpathy Classic',
    description: 'The original micrograd demo: moon data, SVM hinge loss, SGD with decay',
    config: {
      datasetType: 'moon',
      hiddenLayers: [16, 16],
      activation: 'relu',
      optimizer: 'sgd',
      lr: 1.0,
      lossType: 'hinge',
      regType: 'l2',
      regLambda: 1e-4,
      scheduler: 'constant',
      epochs: 100,
      batchSize: null,
      init: 'random',
    },
  },
  {
    name: 'Modern Standard',
    description: 'How models are actually trained today: AdamW + cross-entropy + cosine schedule',
    config: {
      datasetType: 'moon',
      hiddenLayers: [16, 16],
      activation: 'relu',
      optimizer: 'adamw',
      lr: 0.01,
      lossType: 'cross-entropy',
      regType: 'l2',
      regLambda: 1e-4,
      scheduler: 'cosine',
      epochs: 100,
      batchSize: null,
      init: 'xavier',
    },
  },
  {
    name: 'LLM-Style Training',
    description: 'Warmup + cosine decay, AdamW, GELU — exactly how GPT and Claude are trained',
    config: {
      datasetType: 'moon',
      hiddenLayers: [16, 16],
      activation: 'gelu',
      optimizer: 'adamw',
      lr: 0.003,
      lossType: 'cross-entropy',
      scheduler: 'warmup-cosine',
      warmupEpochs: 10,
      epochs: 100,
      init: 'xavier',
    },
  },
  {
    name: 'Spiral Challenge',
    description: 'Complex boundary — needs deep network + careful tuning',
    config: {
      datasetType: 'spiral',
      hiddenLayers: [16, 16, 8],
      activation: 'relu',
      optimizer: 'adamw',
      lr: 0.01,
      lossType: 'cross-entropy',
      scheduler: 'cosine',
      epochs: 200,
      init: 'he',
    },
  },
]
