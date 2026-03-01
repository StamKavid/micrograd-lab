import { motion } from 'framer-motion'
import { useMissionStore } from '../../store/missionStore'
import { useTrainingStore } from '../../store/trainingStore'
import { useState } from 'react'

export function MissionHUD() {
  const { currentMission, targetsMet } = useMissionStore()
  const { currentResult } = useTrainingStore()
  const [showHint, setShowHint] = useState(false)

  if (!currentMission) return null

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="card p-3 w-64"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">{currentMission.icon}</span>
        <div>
          <h3 className="text-xs font-semibold text-ink">{currentMission.title}</h3>
          <p className="text-[10px] text-ink-muted">{currentMission.subtitle}</p>
        </div>
      </div>

      {/* Targets */}
      <div className="space-y-1.5 mb-3">
        {currentMission.targets.map((target) => {
          const met = targetsMet[target.metric]
          const value = currentResult?.[target.metric] ?? 0
          return (
            <div key={target.metric} className="space-y-0.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-ink-light capitalize">{target.metric}</span>
                <span className={met ? 'text-forest font-medium' : 'text-ink-muted'}>
                  {(value * 100).toFixed(1)}% / {(target.value * 100).toFixed(0)}%
                </span>
              </div>
              <div className="h-1 rounded-full bg-cream-dark overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${met ? 'bg-forest' : 'bg-copper'}`}
                  animate={{ width: `${Math.min((value / target.value) * 100, 100)}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Hint */}
      <button
        onClick={() => setShowHint(!showHint)}
        className="w-full py-1 rounded text-[10px] text-copper hover:text-copper-dark transition-colors"
      >
        {showHint ? 'Hide Hint' : 'Need a hint?'}
      </button>
      {showHint && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="text-[10px] text-copper leading-relaxed mt-1 pl-2 border-l-2 border-copper/30"
        >
          {currentMission.hint}
        </motion.p>
      )}
    </motion.div>
  )
}
