import { motion } from 'framer-motion'
import { useMissionStore } from '../../store/missionStore'
import { missions } from '../../data/missionConfigs'
import { GlassCard } from '../shared/GlassCard'

const difficultyStyles = {
  beginner: 'bg-forest/10 text-forest border border-forest/20',
  intermediate: 'bg-copper/10 text-copper border border-copper/20',
  advanced: 'bg-terracotta/10 text-terracotta border border-terracotta/20',
}

export function MissionSelector() {
  const { selectMission } = useMissionStore()

  return (
    <div className="h-full flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h2 className="font-serif text-3xl font-bold text-ink mb-3">Enterprise Missions</h2>
        <p className="text-ink-light text-sm max-w-lg leading-relaxed">
          Apply neural networks to real-world problems. Each mission teaches a critical ML concept
          through hands-on experimentation.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl w-full">
        {missions.map((mission, i) => (
          <motion.div
            key={mission.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <GlassCard
              hover
              onClick={() => selectMission(mission)}
              className="h-full"
            >
              <div className="text-2xl mb-3">{mission.icon}</div>
              <h3 className="font-serif text-base font-bold text-ink mb-0.5">{mission.title}</h3>
              <p className="text-[11px] text-ink-muted mb-3">{mission.subtitle}</p>

              <div className="flex flex-wrap gap-1 mb-3">
                {mission.concepts.map((c) => (
                  <span
                    key={c}
                    className="px-1.5 py-0.5 rounded text-[9px] bg-cream-dark text-ink-muted"
                  >
                    {c}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${difficultyStyles[mission.difficulty]}`}>
                  {mission.difficulty}
                </span>
                <span className="text-[10px] text-ink-light font-medium">Start &rarr;</span>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
