import { create } from 'zustand'

type BottomTab = 'loss' | 'gradients' | 'graph'

interface UIState {
  sidebarOpen: boolean
  bottomTab: BottomTab
  animationSpeed: number
  showParticles: boolean
  activeAccordion: string[]
  showHome: boolean

  toggleSidebar: () => void
  setBottomTab: (tab: BottomTab) => void
  setAnimationSpeed: (speed: number) => void
  setShowParticles: (show: boolean) => void
  setActiveAccordion: (items: string[]) => void
  setShowHome: (show: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  bottomTab: 'loss',
  animationSpeed: 1,
  showParticles: true,
  activeAccordion: ['dataset', 'architecture', 'training'],
  showHome: true,

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setBottomTab: (bottomTab) => set({ bottomTab }),
  setAnimationSpeed: (animationSpeed) => set({ animationSpeed }),
  setShowParticles: (showParticles) => set({ showParticles }),
  setActiveAccordion: (activeAccordion) => set({ activeAccordion }),
  setShowHome: (showHome) => set({ showHome }),
}))
