import { motion, AnimatePresence } from 'framer-motion'
import { useMissionStore } from '../../store/missionStore'
import { useTrainingStore } from '../../store/trainingStore'

export function MissionComplete() {
  const { currentMission, showComplete, setShowComplete, setShowBridge } = useMissionStore()
  const { currentResult } = useTrainingStore()

  if (!currentMission || !showComplete) return null

  const isLastMission = currentMission.id === 'sentiment'

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="card max-w-md w-full mx-4 p-8 text-center shadow-elevated"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="text-6xl mb-4"
          >
            {currentMission.icon}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-serif text-xl font-bold mb-2 text-forest"
          >
            Mission Complete!
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-sm text-ink-light mb-4"
          >
            {currentMission.title}
          </motion.h3>

          {/* Results */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="card-inset p-4 mb-4 text-left"
          >
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-ink-muted">Final Accuracy</span>
                <p className="font-mono text-forest font-medium">{((currentResult?.accuracy ?? 0) * 100).toFixed(1)}%</p>
              </div>
              <div>
                <span className="text-ink-muted">Final Loss</span>
                <p className="font-mono text-terracotta font-medium">{(currentResult?.loss ?? 0).toFixed(4)}</p>
              </div>
              <div>
                <span className="text-ink-muted">Epochs</span>
                <p className="font-mono text-ink-light">{currentResult?.epoch ?? 0}</p>
              </div>
              <div>
                <span className="text-ink-muted">Parameters</span>
                <p className="font-mono text-ink-light">{currentResult?.paramCount ?? 0}</p>
              </div>
            </div>
          </motion.div>

          {/* Aha message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="card-inset p-4 mb-6 text-left border-l-2 border-copper"
          >
            <p className="text-[10px] text-copper font-semibold mb-1">What you learned:</p>
            <p className="text-xs text-ink-light leading-relaxed italic">
              {currentMission.ahaMessage}
            </p>
          </motion.div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowComplete(false)}
              className="flex-1 py-2 rounded-lg border border-ink/10 text-ink-muted text-xs hover:border-ink/20 transition-subtle"
            >
              Continue Training
            </button>
            {isLastMission ? (
              <button
                onClick={() => {
                  setShowComplete(false)
                  setShowBridge(true)
                }}
                className="flex-1 py-2 rounded-lg bg-ink text-cream text-xs font-medium hover:bg-ink/90 transition-subtle"
              >
                Bridge to LLMs &rarr;
              </button>
            ) : (
              <button
                onClick={() => {
                  setShowComplete(false)
                  useMissionStore.getState().selectMission(null)
                }}
                className="flex-1 py-2 rounded-lg bg-ink text-cream text-xs font-medium hover:bg-ink/90 transition-subtle"
              >
                Next Mission
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
