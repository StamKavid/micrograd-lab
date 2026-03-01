import { useEffect, useState, useCallback } from 'react'
import { AppShell } from './components/layout/AppShell'
import { DecisionBoundary } from './components/visualizations/DecisionBoundary'
import { NetworkDiagram } from './components/visualizations/NetworkDiagram'
import { MissionSelector } from './components/missions/MissionSelector'
import { MissionBriefing } from './components/missions/MissionBriefing'
import { MissionHUD } from './components/missions/MissionHUD'
import { MissionComplete } from './components/missions/MissionComplete'
import { BridgeToLLMs } from './components/missions/BridgeToLLMs'
import { ParticleBackground } from './components/shared/ParticleBackground'
import { HomePage } from './components/pages/HomePage'
import { GlassCard } from './components/shared/GlassCard'
import { AchievementToast } from './components/gamification/AchievementToast'
import { useMissionStore } from './store/missionStore'
import { useTrainingStore } from './store/trainingStore'
import { useTrainingWorker } from './hooks/useTrainingWorker'
import { useUIStore } from './store/uiStore'
import { useGamificationStore } from './store/gamificationStore'
import { achievements } from './data/achievements'
import { AnimatedNumber } from './components/shared/AnimatedNumber'
import { presets } from './data/presets'
import type { Achievement } from './store/gamificationStore'

function PlaygroundView() {
  const { currentResult, config, epoch } = useTrainingStore()
  const { init } = useTrainingWorker()
  const { currentMission } = useMissionStore()

  useEffect(() => {
    init()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="h-full flex gap-3">
      <div className="flex-1 flex flex-col gap-3">
        <div className="flex-1 flex gap-3 min-h-0">
          <div className="flex-[2] min-w-0">
            <GlassCard className="h-full p-2">
              <div className="flex items-center justify-between mb-1 px-1">
                <span className="text-[10px] text-ink-muted">Decision Boundary</span>
                {currentResult && (
                  <div className="flex items-center gap-3 text-[10px]">
                    <span className="text-terracotta">
                      Loss: <AnimatedNumber value={currentResult.loss} decimals={4} className="font-mono" />
                    </span>
                    <span className="text-forest">
                      Acc: <AnimatedNumber value={currentResult.accuracy * 100} decimals={1} suffix="%" className="font-mono" />
                    </span>
                    <span className="text-ink-muted font-mono">
                      E{epoch}/{config.epochs}
                    </span>
                  </div>
                )}
              </div>
              <div className="h-[calc(100%-20px)]">
                <DecisionBoundary />
              </div>
            </GlassCard>
          </div>

          <div className="w-80 flex flex-col gap-3">
            <GlassCard className="flex-1 p-2">
              <span className="text-[10px] text-ink-muted px-1">Network Architecture</span>
              <div className="h-[calc(100%-16px)]">
                <NetworkDiagram />
              </div>
            </GlassCard>

            <GlassCard className="p-2">
              <span className="text-[10px] text-ink-muted px-1 block mb-1">Quick Start</span>
              <div className="grid grid-cols-2 gap-1">
                {presets.map((p) => (
                  <button
                    key={p.name}
                    onClick={() => init(p.config)}
                    className="px-2 py-1.5 rounded-md bg-cream-dark text-[10px] text-ink-muted hover:bg-cream-dark/80 hover:text-ink-light transition-subtle text-left"
                    title={p.description}
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>

      {currentMission && <MissionHUD />}
    </div>
  )
}

function MissionsView() {
  const { currentMission, showBriefing } = useMissionStore()

  if (!currentMission || showBriefing) {
    return <MissionSelector />
  }

  return <PlaygroundView />
}

export default function App() {
  const { mode } = useMissionStore()
  const { showParticles, showHome } = useUIStore()
  const { unlockedAchievements, unlockAchievement, addXP } = useGamificationStore()
  const [toastAchievement, setToastAchievement] = useState<Achievement | null>(null)

  const showAchievement = useCallback(
    (achievement: Achievement) => {
      if (!unlockedAchievements.includes(achievement.id)) {
        unlockAchievement(achievement.id)
        addXP(achievement.xp)
        setToastAchievement(achievement)
      }
    },
    [unlockedAchievements, unlockAchievement, addXP]
  )

  // Check for achievements on training status changes
  const { status, epoch, config } = useTrainingStore()
  const { totalEpochsTrained } = useGamificationStore()

  useEffect(() => {
    if (epoch === 1) {
      const a = achievements.find((x) => x.id === 'first-epoch')
      if (a) showAchievement(a)
    }
    if (epoch >= 100) {
      const a = achievements.find((x) => x.id === 'century')
      if (a) showAchievement(a)
    }
  }, [epoch, showAchievement])

  useEffect(() => {
    if (totalEpochsTrained >= 1000) {
      const a = achievements.find((x) => x.id === 'thousand-epochs')
      if (a) showAchievement(a)
    }
  }, [totalEpochsTrained, showAchievement])

  useEffect(() => {
    if (config.scheduler === 'warmup-cosine') {
      const a = achievements.find((x) => x.id === 'warmup-cosine')
      if (a) showAchievement(a)
    }
    if (config.activation === 'gelu') {
      const a = achievements.find((x) => x.id === 'gelu-unlock')
      if (a) showAchievement(a)
    }
    if (config.gradClipNorm > 0) {
      const a = achievements.find((x) => x.id === 'gradient-whisperer')
      if (a) showAchievement(a)
    }
    if (config.hiddenLayers.length >= 4) {
      const a = achievements.find((x) => x.id === 'deep-network')
      if (a) showAchievement(a)
    }
  }, [config, showAchievement])

  if (showHome) {
    return (
      <>
        <HomePage />
        {/* Achievement toast */}
        <AchievementToast
          achievement={toastAchievement}
          onDismiss={() => setToastAchievement(null)}
        />
      </>
    )
  }

  return (
    <>
      {showParticles && <ParticleBackground />}
      <div className="relative z-10">
        <AppShell>
          {mode === 'playground' ? <PlaygroundView /> : <MissionsView />}
        </AppShell>
      </div>

      {/* Modal overlays */}
      <MissionBriefing />
      <MissionComplete />
      <BridgeToLLMs />

      {/* Achievement toast */}
      <AchievementToast
        achievement={toastAchievement}
        onDismiss={() => setToastAchievement(null)}
      />
    </>
  )
}
