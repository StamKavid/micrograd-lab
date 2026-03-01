import { motion } from 'framer-motion'
import { useUIStore } from '../../store/uiStore'
import { useMissionStore } from '../../store/missionStore'
import { ParticleBackground } from '../shared/ParticleBackground'

export function HomePage() {
  const { setShowHome } = useUIStore()
  const { setMode } = useMissionStore()

  const enterPlayground = () => {
    setShowHome(false)
    setMode('playground')
  }

  const enterMissions = () => {
    setShowHome(false)
    setMode('missions')
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-cream overflow-hidden">
      <ParticleBackground />

      <div className="relative z-10 flex flex-col items-center px-6 max-w-3xl text-center">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-serif text-5xl font-bold tracking-tight text-ink mb-3">
            micrograd<span className="font-sans font-light text-ink-light ml-2">lab</span>
          </h1>
          <p className="text-lg text-ink-light italic font-serif">
            The spelled-out intro to how machines learn
          </p>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-6 text-sm text-ink-light leading-relaxed max-w-lg"
        >
          Train real neural networks in your browser. Watch backpropagation flow through
          computation graphs, experiment with optimizers and loss functions, and build
          intuition for the algorithms behind modern AI — all built on Andrej Karpathy's micrograd.
        </motion.p>

        {/* Mode Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-xl"
        >
          <button
            onClick={enterPlayground}
            className="group text-left card p-5 hover:shadow-elevated transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="text-2xl mb-2">🧪</div>
            <h3 className="font-serif text-base font-bold text-ink mb-1">Playground</h3>
            <p className="text-[11px] text-ink-light leading-relaxed">
              Experiment freely with neural networks. Adjust learning rate, optimizers,
              architecture and watch learning happen in real-time.
            </p>
          </button>

          <button
            onClick={enterMissions}
            className="group text-left card p-5 hover:shadow-elevated transition-all duration-200 hover:-translate-y-0.5"
          >
            <div className="text-2xl mb-2">🎯</div>
            <h3 className="font-serif text-base font-bold text-ink mb-1">Missions</h3>
            <p className="text-[11px] text-ink-light leading-relaxed">
              Guided enterprise scenarios. Solve real-world problems like medical diagnosis
              and fraud detection while learning core ML concepts.
            </p>
          </button>
        </motion.div>

        {/* CTA */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          onClick={enterPlayground}
          className="mt-8 px-6 py-2.5 rounded-lg bg-ink text-cream text-sm font-medium hover:bg-ink-light transition-subtle"
        >
          Start Exploring
        </motion.button>

        {/* Attribution */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-6 text-[10px] text-ink-muted leading-relaxed"
        >
          Built on Andrej Karpathy's micrograd — the same backpropagation algorithm that powers GPT-4 and Claude
        </motion.p>

        {/* The Last AI Mile branding */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-10 flex items-center gap-2 text-[11px] text-ink-muted"
        >
          <img src={`${import.meta.env.BASE_URL}Logo1.png`} alt="The Last AI Mile" className="h-8" />
          <span>
            A project by <span className="font-medium text-forest">The Last AI Mile</span>
          </span>
          <a
            href="https://thelastaimile.substack.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 px-2 py-0.5 rounded-full border border-forest/20 text-[10px] text-forest hover:bg-forest/5 transition-subtle"
          >
            Substack
          </a>
        </motion.div>
      </div>
    </div>
  )
}
