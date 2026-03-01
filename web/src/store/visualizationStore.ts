import { create } from 'zustand'
import type { BoundaryData, WeightSnapshot } from '../worker/protocol'

interface VisualizationState {
  boundary: BoundaryData | null
  weights: WeightSnapshot | null
  datasetPoints: { X: number[][]; y: number[] } | null

  setBoundary: (b: BoundaryData) => void
  setWeights: (w: WeightSnapshot) => void
  setDatasetPoints: (data: { X: number[][]; y: number[] }) => void
  reset: () => void
}

export const useVisualizationStore = create<VisualizationState>((set) => ({
  boundary: null,
  weights: null,
  datasetPoints: null,

  setBoundary: (boundary) => set({ boundary }),
  setWeights: (weights) => set({ weights }),
  setDatasetPoints: (datasetPoints) => set({ datasetPoints }),
  reset: () => set({ boundary: null, weights: null, datasetPoints: null }),
}))
