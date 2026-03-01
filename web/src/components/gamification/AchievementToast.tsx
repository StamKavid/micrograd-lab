import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { Achievement } from '../../store/gamificationStore'

interface AchievementToastProps {
  achievement: Achievement | null
  onDismiss: () => void
}

export function AchievementToast({ achievement, onDismiss }: AchievementToastProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (achievement) {
      setVisible(true)
      const timer = setTimeout(() => {
        setVisible(false)
        setTimeout(onDismiss, 300)
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [achievement, onDismiss])

  return (
    <AnimatePresence>
      {visible && achievement && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -20, x: '-50%' }}
          className="fixed top-4 left-1/2 z-[60] card px-5 py-3 shadow-elevated flex items-center gap-3"
        >
          <span className="text-2xl">{achievement.icon}</span>
          <div>
            <p className="text-xs font-semibold text-ink">{achievement.title}</p>
            <p className="text-[10px] text-ink-muted">{achievement.description}</p>
          </div>
          <span className="text-[10px] font-mono text-copper ml-2">+{achievement.xp} XP</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
