import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMissionStore } from '../../store/missionStore'
import { useTrainingStore } from '../../store/trainingStore'

/* ─── Chapter Data ─── */

interface Chapter {
  title: string
  subtitle: string
  content: React.ReactNode
}

function getScaleData(paramCount: number) {
  return [
  { label: 'Your Network', params: paramCount.toLocaleString(), value: paramCount, color: '#2D6A4F' },
  { label: 'GPT-2 (2019)', params: '124M', value: 124_000_000, color: '#B87333' },
  { label: 'GPT-3 (2020)', params: '175B', value: 175_000_000_000, color: '#C75B3F' },
  { label: 'GPT-4 (2023)', params: '~1.8T', value: 1_800_000_000_000, color: '#1A1A1A' },
  { label: 'Claude (2024)', params: 'Same DNA', value: 1_800_000_000_000, color: '#6B6459' },
  ]
}

function barHeight(value: number): number {
  // logarithmic scale so the small network is still visible
  return Math.max(12, Math.log10(value + 1) * 16)
}

function chapters(paramCount: number): Chapter[] {
  return [
    /* ── Chapter 1: Your Network ── */
    {
      title: 'Your Network',
      subtitle: 'What you just built',
      content: (
        <div className="space-y-4">
          <div className="flex justify-center gap-6 text-center">
            {[
              { label: 'Parameters', value: paramCount.toLocaleString() },
              { label: 'Algorithm', value: 'Backprop' },
              { label: 'Optimizer', value: 'AdamW' },
            ].map((stat) => (
              <div key={stat.label} className="card px-4 py-3 shadow-elevated">
                <p className="text-lg font-mono font-bold text-forest">{stat.value}</p>
                <p className="text-[10px] text-ink-muted uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-ink-light leading-relaxed">
            You just trained a neural network with <span className="text-forest font-semibold">{paramCount.toLocaleString()} parameters</span>.
            Every weight was adjusted by <span className="text-terracotta font-semibold">backpropagation</span> —
            computing gradients and flowing them backward through the computation graph. This is the exact algorithm
            invented in 1986.
          </p>
        </div>
      ),
    },

    /* ── Chapter 2: The Same Math, Everywhere ── */
    {
      title: 'The Same Math, Everywhere',
      subtitle: '1986 → 2012',
      content: (
        <div className="space-y-4">
          {/* Timeline */}
          <div className="relative flex justify-between items-start px-2">
            <div className="absolute top-3 left-0 right-0 h-[2px] bg-gradient-to-r from-forest via-copper to-terracotta" />
            {[
              { year: '1986', event: 'Rumelhart & Hinton publish backprop', color: '#2D6A4F' },
              { year: '1989', event: "LeCun's ConvNets", color: '#B87333' },
              { year: '1990s', event: '"AI Winter"', color: '#A39E93' },
              { year: '2012', event: 'AlexNet moment', color: '#C75B3F' },
            ].map((item) => (
              <div key={item.year} className="relative z-10 flex flex-col items-center w-20">
                <div
                  className="w-6 h-6 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: item.color, backgroundColor: `${item.color}15` }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                </div>
                <p className="text-xs font-mono font-bold mt-1" style={{ color: item.color }}>{item.year}</p>
                <p className="text-[9px] text-ink-muted text-center leading-tight mt-0.5">{item.event}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-ink-light leading-relaxed">
            For <span className="text-copper font-semibold">25 years</span>, this algorithm waited.
            Not because it was wrong — because computers weren't fast enough and data wasn't big enough.
            The math never changed.
          </p>
          <p className="text-xs text-ink-muted italic leading-relaxed">
            Key insight: the <span className="text-terracotta">vanishing gradient problem</span> — gradients
            shrink as they flow through many layers — was the main obstacle. The same issue you can observe
            in the Gradient Flow visualization of your own network.
          </p>
        </div>
      ),
    },

    /* ── Chapter 3: Attention Is All You Need ── */
    {
      title: 'Attention Is All You Need',
      subtitle: '2017',
      content: (
        <div className="space-y-4">
          {/* Side-by-side math comparison */}
          <div className="grid grid-cols-2 gap-3">
            <div className="card p-3 shadow-elevated border-l-2 border-forest">
              <p className="text-[10px] text-ink-muted uppercase tracking-wide mb-1">Your Neuron</p>
              <p className="font-mono text-sm text-forest font-bold">
                z = &Sigma;(w<sub>i</sub> &middot; x<sub>i</sub>) + b
              </p>
              <p className="text-[10px] text-ink-muted mt-1">Weighted sum + bias</p>
            </div>
            <div className="card p-3 shadow-elevated border-l-2 border-terracotta">
              <p className="text-[10px] text-ink-muted uppercase tracking-wide mb-1">Attention Score</p>
              <p className="font-mono text-sm text-terracotta font-bold">
                score = Q &middot; K<sup>T</sup> / &radic;d<sub>k</sub>
              </p>
              <p className="text-[10px] text-ink-muted mt-1">Dot product + scaling</p>
            </div>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="h-[2px] bg-gradient-to-r from-forest to-terracotta mx-auto max-w-xs"
          />
          <p className="text-sm text-ink-light leading-relaxed">
            A transformer's attention mechanism is a <span className="text-terracotta font-semibold">dot product</span> —
            the same operation your neurons compute. Self-attention just asks: "which inputs should I pay attention to?"
            using the same <span className="text-forest font-semibold">weighted sum</span> you just trained.
          </p>
        </div>
      ),
    },

    /* ── Chapter 4: Scale Is All You Need ── */
    {
      title: 'Scale Is All You Need',
      subtitle: '2020 → Today',
      content: (
        <div className="space-y-4">
          {/* Scale bars */}
          <div className="flex items-end justify-center gap-2 h-40">
            {getScaleData(paramCount).map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: barHeight(item.value), opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.15, type: 'spring', damping: 15 }}
                className="flex flex-col items-center justify-end"
                style={{ width: 72 }}
              >
                <motion.div
                  className="w-full rounded-t-lg flex items-center justify-center"
                  style={{
                    height: barHeight(item.value),
                    backgroundColor: `${item.color}12`,
                    border: `1px solid ${item.color}30`,
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-[10px] font-mono font-medium" style={{ color: item.color }}>
                    {item.params}
                  </span>
                </motion.div>
                <p className="text-[9px] text-ink-muted mt-1 text-center leading-tight">{item.label}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-sm text-ink-light leading-relaxed">
            Every one of these models trains with <span className="text-terracotta font-semibold">backpropagation</span>.
            The optimizer? <span className="text-copper font-semibold">AdamW</span> — the one you just used.
            The activation? <span className="text-forest font-semibold">GELU</span> — the one in your network right now.
            Same algorithm. Different scale.
          </p>
        </div>
      ),
    },

    /* ── Chapter 5: You Already Know This ── */
    {
      title: 'You Already Know This',
      subtitle: 'The Revelation',
      content: (
        <div className="space-y-4">
          <p className="text-sm text-ink-light leading-relaxed">
            Everyone thinks they need to understand "AI" as something new. They don't. They need to
            understand <span className="text-terracotta font-semibold">backpropagation</span>,{' '}
            <span className="text-forest font-semibold">gradient descent</span>, and{' '}
            <span className="text-copper font-semibold">loss functions</span> — exactly what you just mastered.
            The rest is engineering at scale.
          </p>
          <div className="card p-5 shadow-elevated border-l-2 border-copper">
            <p className="text-sm text-ink italic leading-relaxed">
              "The people who truly understand AI are the ones who can explain it with a 337-parameter network."
            </p>
            <p className="text-xs text-ink-muted mt-2">— The Last AI Mile</p>
          </div>
        </div>
      ),
    },
  ]
}

/* ─── Slide animation variants ─── */

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
  }),
}

/* ─── Component ─── */

export function BridgeToLLMs() {
  const { showBridge, setShowBridge, setMode } = useMissionStore()
  const { currentResult } = useTrainingStore()
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState(1)

  const paramCount = currentResult?.paramCount ?? 337
  const allChapters = chapters(paramCount)
  const chapter = allChapters[page]
  const isFirst = page === 0
  const isLast = page === allChapters.length - 1

  function go(next: number) {
    setDirection(next > page ? 1 : -1)
    setPage(next)
  }

  function close() {
    setShowBridge(false)
    setMode('playground')
    setPage(0)
  }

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
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 20 }}
          className="max-w-2xl w-full mx-4"
        >
          {/* ── Header ── */}
          <div className="text-center mb-6">
            <p className="text-[10px] uppercase tracking-widest text-ink-muted mb-1">
              The Journey &middot; {page + 1} / {allChapters.length}
            </p>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25 }}
              >
                <h2 className="font-serif text-2xl font-bold text-ink">{chapter.title}</h2>
                <p className="text-sm text-ink-muted italic">{chapter.subtitle}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Chapter content ── */}
          <div className="min-h-[220px] flex items-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="w-full card p-6 shadow-elevated"
              >
                {chapter.content}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Progress dots ── */}
          <div className="flex justify-center gap-1.5 mt-5">
            {allChapters.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className="transition-all duration-200"
                aria-label={`Go to chapter ${i + 1}`}
              >
                <div
                  className={`rounded-full transition-all duration-200 ${
                    i === page
                      ? 'w-6 h-2 bg-terracotta'
                      : i < page
                        ? 'w-2 h-2 bg-forest/40'
                        : 'w-2 h-2 bg-ink-muted/30'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* ── Navigation ── */}
          <div className="flex justify-between items-center mt-5">
            <button
              onClick={() => go(page - 1)}
              disabled={isFirst}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-subtle ${
                isFirst
                  ? 'opacity-0 pointer-events-none'
                  : 'bg-cream-dark text-ink hover:bg-cream'
              }`}
            >
              &larr; Back
            </button>

            {isLast ? (
              <button
                onClick={close}
                className="px-8 py-2.5 rounded-lg bg-ink text-cream text-sm font-medium hover:bg-ink/90 transition-subtle"
              >
                Return to Playground
              </button>
            ) : (
              <button
                onClick={() => go(page + 1)}
                className="px-5 py-2.5 rounded-lg bg-ink text-cream text-sm font-medium hover:bg-ink/90 transition-subtle"
              >
                Next &rarr;
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
