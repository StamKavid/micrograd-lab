import { motion } from 'framer-motion'
import { useGamificationStore, getLevelTitle, getXPForLevel, getXPForNextLevel } from '../../store/gamificationStore'

export function LevelBadge() {
  const { xp, level } = useGamificationStore()

  const currentThreshold = getXPForLevel(level)
  const nextThreshold = getXPForNextLevel(level)
  const progress = nextThreshold > currentThreshold
    ? ((xp - currentThreshold) / (nextThreshold - currentThreshold)) * 100
    : 100

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1.5">
        <span className="text-[10px] font-mono text-copper font-medium">Lv.{level}</span>
        <span className="text-[10px] text-ink-muted">{getLevelTitle(level)}</span>
      </div>
      <div className="w-16 h-1 rounded-full bg-cream-dark overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-copper"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <span className="text-[9px] font-mono text-ink-muted">{xp} XP</span>
    </div>
  )
}
