import { Play, Pause, SkipForward, RotateCcw } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { AnimatedNumber } from '../shared/AnimatedNumber'

export function PlaybackControls() {
  const { status, epoch, config, currentResult } = useTrainingStore()
  const { init, start, pause, step, reset } = useTrainingWorker()
  const isRunning = status === 'running'
  const isIdle = status === 'idle'

  const handlePlayPause = () => {
    if (isIdle) {
      init()
      setTimeout(start, 100)
    } else if (isRunning) {
      pause()
    } else {
      start()
    }
  }

  const handleStep = () => {
    if (isIdle) {
      init()
      setTimeout(step, 100)
    } else {
      step()
    }
  }

  return (
    <div className="space-y-2.5">
      {/* Status bar */}
      <div className="flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-2">
          <span className="text-ink-muted">Epoch</span>
          <span className="font-mono text-ink">
            {epoch}<span className="text-ink-muted">/{config.epochs}</span>
          </span>
        </div>
        {currentResult && (
          <div className="flex items-center gap-3">
            <span className="text-terracotta">
              Loss: <AnimatedNumber value={currentResult.loss} decimals={4} className="font-mono" />
            </span>
            <span className="text-forest">
              Acc: <AnimatedNumber value={currentResult.accuracy * 100} decimals={1} suffix="%" className="font-mono" />
            </span>
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div className="h-1 rounded-full bg-cream-dark overflow-hidden">
        <motion.div
          className="h-full bg-ink rounded-full"
          animate={{ width: `${(epoch / config.epochs) * 100}%` }}
          transition={{ duration: 0.2 }}
        />
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={reset}
          className="p-2 rounded-lg bg-cream-dark text-ink-muted hover:text-ink transition-subtle"
          title="Reset"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={handleStep}
          className="p-2 rounded-lg bg-cream-dark text-ink-muted hover:text-ink transition-subtle"
          title="Step"
        >
          <SkipForward className="w-4 h-4" />
        </button>

        <button
          onClick={handlePlayPause}
          className="p-3 rounded-xl bg-ink text-cream hover:bg-ink/90 transition-subtle"
          title={isRunning ? 'Pause' : 'Play'}
        >
          {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        </button>

        {/* Speed control */}
        <div className="flex items-center gap-1">
          {[1, 2, 5].map((s) => (
            <button
              key={s}
              onClick={() => useTrainingStore.getState().setConfig({ speed: s })}
              className={`px-1.5 py-1 rounded text-[10px] font-mono transition-subtle ${
                config.speed === s
                  ? 'bg-copper/15 text-copper'
                  : 'text-ink-muted hover:text-ink-light'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
