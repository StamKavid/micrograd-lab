import { motion } from 'framer-motion'
import { useGamificationStore } from '../../store/gamificationStore'
import { concepts } from '../../data/achievements'

export function MasteryMeter() {
  const { conceptMastery } = useGamificationStore()

  return (
    <div className="space-y-2">
      <h3 className="font-serif text-xs font-semibold text-ink italic">Concept Mastery</h3>
      <div className="space-y-1.5">
        {concepts.map((concept) => {
          const level = conceptMastery[concept.id] ?? 0
          return (
            <div key={concept.id} className="space-y-0.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-ink-light">{concept.label}</span>
                <span className="font-mono text-ink-muted">{level}%</span>
              </div>
              <div className="h-1 rounded-full bg-cream-dark overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-forest"
                  initial={{ width: 0 }}
                  animate={{ width: `${level}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
