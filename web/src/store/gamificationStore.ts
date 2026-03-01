import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  category: 'training' | 'exploration' | 'mastery' | 'mission'
  xp: number
}

export interface ConceptMastery {
  id: string
  label: string
  level: number // 0-100
}

interface GamificationState {
  xp: number
  level: number
  unlockedAchievements: string[]
  conceptMastery: Record<string, number>
  totalEpochsTrained: number
  totalMissionsCompleted: number
  totalExperimentsRun: number

  addXP: (amount: number) => void
  unlockAchievement: (id: string) => void
  updateConceptMastery: (conceptId: string, delta: number) => void
  incrementEpochs: (count: number) => void
  incrementMissions: () => void
  incrementExperiments: () => void
  reset: () => void
}

function levelFromXP(xp: number): number {
  // Level thresholds: 0, 100, 300, 600, 1000, 1500, 2100, 2800, 3600, 4500
  // Formula: level n requires n*(n+1)/2 * 100 XP total
  let level = 0
  let threshold = 0
  while (threshold <= xp) {
    level++
    threshold += level * 100
  }
  return level - 1
}

const LEVEL_TITLES = [
  'Novice',
  'Apprentice',
  'Student',
  'Practitioner',
  'Engineer',
  'Specialist',
  'Expert',
  'Master',
  'Architect',
  'Pioneer',
  'Visionary',
]

export function getLevelTitle(level: number): string {
  return LEVEL_TITLES[Math.min(level, LEVEL_TITLES.length - 1)]
}

export function getXPForLevel(level: number): number {
  let total = 0
  for (let i = 1; i <= level; i++) total += i * 100
  return total
}

export function getXPForNextLevel(level: number): number {
  return getXPForLevel(level + 1)
}

export const useGamificationStore = create<GamificationState>()(
  persist(
    (set) => ({
      xp: 0,
      level: 0,
      unlockedAchievements: [],
      conceptMastery: {},
      totalEpochsTrained: 0,
      totalMissionsCompleted: 0,
      totalExperimentsRun: 0,

      addXP: (amount) =>
        set((state) => {
          const newXP = state.xp + amount
          return { xp: newXP, level: levelFromXP(newXP) }
        }),

      unlockAchievement: (id) =>
        set((state) => {
          if (state.unlockedAchievements.includes(id)) return state
          return {
            unlockedAchievements: [...state.unlockedAchievements, id],
          }
        }),

      updateConceptMastery: (conceptId, delta) =>
        set((state) => ({
          conceptMastery: {
            ...state.conceptMastery,
            [conceptId]: Math.min(100, (state.conceptMastery[conceptId] ?? 0) + delta),
          },
        })),

      incrementEpochs: (count) =>
        set((state) => ({ totalEpochsTrained: state.totalEpochsTrained + count })),

      incrementMissions: () =>
        set((state) => ({ totalMissionsCompleted: state.totalMissionsCompleted + 1 })),

      incrementExperiments: () =>
        set((state) => ({ totalExperimentsRun: state.totalExperimentsRun + 1 })),

      reset: () =>
        set({
          xp: 0,
          level: 0,
          unlockedAchievements: [],
          conceptMastery: {},
          totalEpochsTrained: 0,
          totalMissionsCompleted: 0,
          totalExperimentsRun: 0,
        }),
    }),
    { name: 'micrograd-lab-gamification' }
  )
)
