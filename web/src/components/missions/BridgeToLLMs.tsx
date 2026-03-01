import { motion, AnimatePresence } from 'framer-motion'
import { useMissionStore } from '../../store/missionStore'

const layers = [
  { name: 'Your Network', params: '337', color: '#2D6A4F', w: 30 },
  { name: 'Token Embedding', params: '~50K', color: '#B87333', w: 60 },
  { name: 'Self-Attention × 12', params: '~85M', color: '#C75B3F', w: 120 },
  { name: 'Feed-Forward × 12', params: '~39M', color: '#1A1A1A', w: 100 },
  { name: 'Layer Norm × 25', params: '~25K', color: '#6B6459', w: 50 },
  { name: 'Output Head', params: '~50K', color: '#2D6A4F', w: 60 },
]

export function BridgeToLLMs() {
  const { showBridge, setShowBridge, setMode } = useMissionStore()

  if (!showBridge) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="max-w-2xl w-full mx-4 text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="font-serif text-2xl font-bold text-ink mb-2"
          >
            From Your Network to GPT
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-sm text-ink-muted mb-8 italic"
          >
            Same algorithm. Different scale.
          </motion.p>

          {/* Animated transformer diagram */}
          <div className="flex items-end justify-center gap-2 mb-8 h-48">
            {layers.map((layer, i) => (
              <motion.div
                key={layer.name}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: layer.w * 1.5, opacity: 1 }}
                transition={{ delay: 0.8 + i * 0.2, type: 'spring', damping: 15 }}
                className="flex flex-col items-center justify-end"
                style={{ width: 80 }}
              >
                <motion.div
                  className="w-full rounded-t-lg flex items-center justify-center"
                  style={{
                    height: layer.w * 1.5,
                    backgroundColor: `${layer.color}10`,
                    border: `1px solid ${layer.color}30`,
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-[10px] font-mono font-medium" style={{ color: layer.color }}>
                    {layer.params}
                  </span>
                </motion.div>
                <p className="text-[9px] text-ink-muted mt-1 text-center leading-tight">
                  {layer.name}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Connection line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 2.5, duration: 0.5 }}
            className="h-[1px] bg-gradient-to-r from-forest via-copper to-terracotta mx-auto mb-4 max-w-md"
          />

          {/* Key insight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3 }}
            className="card p-6 max-w-md mx-auto mb-6 shadow-elevated"
          >
            <p className="text-sm text-ink-light leading-relaxed">
              Every one of these layers trains using <span className="text-terracotta font-semibold">backpropagation</span> —
              the exact same algorithm you just mastered with your 337-parameter network.
            </p>
            <p className="text-sm text-ink-light leading-relaxed mt-2">
              GPT-4's 1.8 trillion parameters, Claude's architecture, every AI model today —
              they all share this <span className="text-forest font-semibold">DNA</span>.
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.5 }}
            onClick={() => {
              setShowBridge(false)
              setMode('playground')
            }}
            className="px-8 py-3 rounded-lg bg-ink text-cream text-sm font-medium hover:bg-ink/90 transition-subtle"
          >
            Return to Playground
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
