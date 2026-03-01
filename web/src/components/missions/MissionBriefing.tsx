import { motion, AnimatePresence } from 'framer-motion'
import { useMissionStore } from '../../store/missionStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { getMissionConfig } from '../../data/missionConfigs'

export function MissionBriefing() {
  const { currentMission, showBriefing, setShowBriefing } = useMissionStore()
  const { init } = useTrainingWorker()

  if (!currentMission || !showBriefing) return null

  const handleStart = () => {
    const missionConfig = getMissionConfig(currentMission.id)
    init(missionConfig)
    setShowBriefing(false)
  }

  const handleBack = () => {
    setShowBriefing(false)
    useMissionStore.getState().selectMission(null)
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="card max-w-lg w-full mx-4 p-8 shadow-elevated"
        >
          <div className="text-4xl mb-4">{currentMission.icon}</div>
          <h2 className="font-serif text-2xl font-bold text-ink mb-1">{currentMission.title}</h2>
          <p className="text-xs text-ink-muted mb-5">{currentMission.subtitle}</p>

          <div className="card-inset p-4 mb-5">
            <p className="text-xs text-ink-light leading-relaxed">{currentMission.story}</p>
          </div>

          <div className="mb-4">
            <h3 className="text-xs font-semibold text-copper mb-2">Objective</h3>
            <p className="text-xs text-ink-light">{currentMission.objective}</p>
          </div>

          <div className="mb-4">
            <h3 className="text-xs font-semibold text-forest mb-2">Targets</h3>
            {currentMission.targets.map((t) => (
              <div key={t.metric} className="flex items-center gap-2 text-xs text-ink-light">
                <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                {t.metric} {t.comparator} {(t.value * 100).toFixed(0)}%
              </div>
            ))}
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-semibold text-ink mb-2">Concepts</h3>
            <div className="flex flex-wrap gap-1">
              {currentMission.concepts.map((c) => (
                <span key={c} className="px-2 py-0.5 rounded text-[10px] bg-cream-dark text-ink-light">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleBack}
              className="flex-1 py-2.5 rounded-lg border border-ink/10 text-ink-muted text-xs hover:border-ink/20 transition-subtle"
            >
              Back
            </button>
            <button
              onClick={handleStart}
              className="flex-1 py-2.5 rounded-lg bg-ink text-cream text-xs font-medium hover:bg-ink/90 transition-subtle"
            >
              Accept Mission
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
