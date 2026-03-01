// Worker lifecycle + message bridge

import { useEffect, useRef, useCallback } from 'react'
import { useTrainingStore, defaultConfig } from '../store/trainingStore'
import { useVisualizationStore } from '../store/visualizationStore'
import { useMissionStore } from '../store/missionStore'
import { useGamificationStore } from '../store/gamificationStore'
import type { WorkerCommand, WorkerEvent, TrainingConfig } from '../worker/protocol'
import { generateDataset, getDataBounds } from '../engine/datasets'
import { generateMedicalData, generateFraudData, generateChurnData, generateQualityData, generateSentimentData } from '../engine/missions'

export function useTrainingWorker() {
  const workerRef = useRef<Worker | null>(null)
  const { config, setConfig, setStatus, addEpochResult, reset: resetTraining } = useTrainingStore()
  const { setBoundary, setWeights, setDatasetPoints } = useVisualizationStore()
  const { currentMission, updateTargets, setMissionComplete, setShowComplete } = useMissionStore()

  // Use ref to avoid stale closure — always read latest mission in worker callback
  const currentMissionRef = useRef(currentMission)
  currentMissionRef.current = currentMission

  // Initialize worker
  useEffect(() => {
    const worker = new Worker(
      new URL('../worker/training.worker.ts', import.meta.url),
      { type: 'module' }
    )

    worker.onmessage = (e: MessageEvent<WorkerEvent>) => {
      const event = e.data
      switch (event.type) {
        case 'READY':
          break

        case 'EPOCH_COMPLETE': {
          addEpochResult(event.result)
          setBoundary(event.boundary)
          setWeights(event.weights)

          // Track epoch count for achievements
          if (event.result.epoch > 0) {
            useGamificationStore.getState().incrementEpochs(1)
          }

          // Check mission targets (read from ref to avoid stale closure)
          const mission = currentMissionRef.current
          if (mission) {
            const met: Record<string, boolean> = {}
            let allMet = true
            for (const target of mission.targets) {
              const value = event.result[target.metric as keyof typeof event.result] as number
              const passed = target.comparator === '>='
                ? value >= target.value
                : value <= target.value
              met[target.metric] = passed
              if (!passed) allMet = false
            }
            updateTargets(met)
            if (allMet && event.result.epoch > 5) {
              setMissionComplete(true)
              setShowComplete(true)
            }
          }
          break
        }

        case 'TRAINING_COMPLETE':
          setStatus('complete')
          // Track experiment completion
          useGamificationStore.getState().incrementExperiments()
          break

        case 'ERROR':
          console.error('Worker error:', event.message)
          setStatus('idle')
          break
      }
    }

    workerRef.current = worker

    return () => {
      worker.terminate()
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Generate and store dataset points for scatter plot
  const refreshDatasetPoints = useCallback((cfg: TrainingConfig) => {
    let data
    if (cfg.missionId) {
      switch (cfg.missionId) {
        case 'medical': data = generateMedicalData(cfg.nSamples); break
        case 'fraud': data = generateFraudData(cfg.nSamples); break
        case 'churn': data = generateChurnData(cfg.nSamples); break
        case 'quality': data = generateQualityData(cfg.nSamples); break
        case 'sentiment': data = generateSentimentData(cfg.nSamples); break
        default: data = generateDataset(cfg.datasetType, cfg.nSamples, cfg.noise)
      }
    } else {
      data = generateDataset(cfg.datasetType, cfg.nSamples, cfg.noise)
    }
    setDatasetPoints(data)
  }, [setDatasetPoints])

  const send = useCallback((cmd: WorkerCommand) => {
    workerRef.current?.postMessage(cmd)
  }, [])

  const init = useCallback((cfg?: Partial<TrainingConfig>) => {
    const fullConfig = { ...config, ...cfg }
    setConfig(cfg || {})
    resetTraining()
    refreshDatasetPoints(fullConfig)
    send({ type: 'INIT', config: fullConfig })
  }, [config, setConfig, resetTraining, refreshDatasetPoints, send])

  const start = useCallback(() => {
    setStatus('running')
    send({ type: 'START' })
  }, [setStatus, send])

  const pause = useCallback(() => {
    setStatus('paused')
    send({ type: 'PAUSE' })
  }, [setStatus, send])

  const step = useCallback(() => {
    setStatus('paused')
    send({ type: 'STEP' })
  }, [setStatus, send])

  const reset = useCallback(() => {
    resetTraining()
    send({ type: 'RESET' })
  }, [resetTraining, send])

  const updateConfig = useCallback((partial: Partial<TrainingConfig>) => {
    setConfig(partial)
    send({ type: 'UPDATE_CONFIG', config: partial })
    if (partial.datasetType || partial.missionId || partial.nSamples || partial.noise) {
      refreshDatasetPoints({ ...config, ...partial })
    }
  }, [setConfig, send, config, refreshDatasetPoints])

  return { init, start, pause, step, reset, updateConfig }
}
