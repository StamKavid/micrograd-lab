import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import type { Achievement } from '../../store/gamificationStore'

interface AchievementBadgeProps {
  achievement: Achievement
  unlocked: boolean
}

export function AchievementBadge({ achievement, unlocked }: AchievementBadgeProps) {
  const [showTooltip, setShowTooltip] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <motion.div
        className={`w-10 h-10 rounded-lg flex items-center justify-center text-base transition-subtle ${
          unlocked
            ? 'bg-cream-dark shadow-card'
            : 'bg-cream-dark/50 opacity-40 grayscale'
        }`}
        whileHover={unlocked ? { scale: 1.1, y: -2 } : undefined}
      >
        {achievement.icon}
      </motion.div>

      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 card p-2 w-40 shadow-elevated"
          >
            <p className="text-[10px] font-semibold text-ink mb-0.5">{achievement.title}</p>
            <p className="text-[9px] text-ink-muted leading-tight">{achievement.description}</p>
            {unlocked && (
              <p className="text-[9px] text-copper font-mono mt-1">+{achievement.xp} XP</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
