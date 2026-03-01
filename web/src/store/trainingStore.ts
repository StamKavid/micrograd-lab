import { create } from 'zustand'
import type { TrainingConfig, EpochResult } from '../worker/protocol'

export type TrainingStatus = 'idle' | 'running' | 'paused' | 'complete'

interface TrainingState {
  config: TrainingConfig
  status: TrainingStatus
  epoch: number
  history: EpochResult[]
  currentResult: EpochResult | null

  setConfig: (config: Partial<TrainingConfig>) => void
  setStatus: (status: TrainingStatus) => void
  addEpochResult: (result: EpochResult) => void
  reset: () => void
}

export const defaultConfig: TrainingConfig = {
  inputSize: 2,
  hiddenLayers: [16, 16],
  activation: 'relu',
  init: 'xavier',
  datasetType: 'moon',
  nSamples: 100,
  noise: 0.1,
  epochs: 100,
  batchSize: null,
  lr: 0.01,
  optimizer: 'adamw',
  momentum: 0.9,
  beta1: 0.9,
  beta2: 0.999,
  weightDecay: 1e-4,
  lossType: 'cross-entropy',
  regType: 'l2',
  regLambda: 1e-4,
  focalGamma: 2,
  scheduler: 'constant',
  warmupEpochs: 10,
  gradClipNorm: 0,
  speed: 1,
}

export const useTrainingStore = create<TrainingState>((set) => ({
  config: { ...defaultConfig },
  status: 'idle',
  epoch: 0,
  history: [],
  currentResult: null,

  setConfig: (partial) =>
    set((state) => ({
      config: { ...state.config, ...partial },
    })),

  setStatus: (status) => set({ status }),

  addEpochResult: (result) =>
    set((state) => ({
      epoch: result.epoch,
      currentResult: result,
      history: [...state.history, result],
    })),

  reset: () =>
    set({
      status: 'idle',
      epoch: 0,
      history: [],
      currentResult: null,
    }),
}))
