import { create } from 'zustand'

export interface MissionTarget {
  metric: 'accuracy' | 'recall' | 'precision' | 'f1'
  value: number
  comparator: '>=' | '<='
}

export interface MissionConfig {
  id: string
  title: string
  subtitle: string
  icon: string
  story: string
  objective: string
  targets: MissionTarget[]
  ahaMessage: string
  hint: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  concepts: string[]
  // Which parameters are unlocked (others use defaults)
  unlockedParams: string[]
}

interface MissionState {
  mode: 'playground' | 'missions'
  currentMission: MissionConfig | null
  missionComplete: boolean
  showBriefing: boolean
  showComplete: boolean
  showBridge: boolean
  targetsMet: Record<string, boolean>

  setMode: (mode: 'playground' | 'missions') => void
  selectMission: (mission: MissionConfig | null) => void
  setMissionComplete: (complete: boolean) => void
  setShowBriefing: (show: boolean) => void
  setShowComplete: (show: boolean) => void
  setShowBridge: (show: boolean) => void
  updateTargets: (met: Record<string, boolean>) => void
  reset: () => void
}

export const useMissionStore = create<MissionState>((set) => ({
  mode: 'playground',
  currentMission: null,
  missionComplete: false,
  showBriefing: false,
  showComplete: false,
  showBridge: false,
  targetsMet: {},

  setMode: (mode) => set({ mode }),
  selectMission: (mission) =>
    set({
      currentMission: mission,
      missionComplete: false,
      targetsMet: {},
      showBriefing: !!mission,
    }),
  setMissionComplete: (missionComplete) => set({ missionComplete }),
  setShowBriefing: (showBriefing) => set({ showBriefing }),
  setShowComplete: (showComplete) => set({ showComplete }),
  setShowBridge: (showBridge) => set({ showBridge }),
  updateTargets: (targetsMet) => set({ targetsMet }),
  reset: () =>
    set({
      currentMission: null,
      missionComplete: false,
      showBriefing: false,
      showComplete: false,
      showBridge: false,
      targetsMet: {},
    }),
}))
