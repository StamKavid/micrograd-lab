import { useGamificationStore } from '../../store/gamificationStore'
import { achievements } from '../../data/achievements'
import { AchievementBadge } from './AchievementBadge'
import { MasteryMeter } from './MasteryMeter'
import { LevelBadge } from './LevelBadge'

export function AchievementPanel() {
  const { unlockedAchievements, totalEpochsTrained, totalMissionsCompleted, totalExperimentsRun } =
    useGamificationStore()

  const categories = ['training', 'exploration', 'mastery', 'mission'] as const
  const categoryLabels = {
    training: 'Training',
    exploration: 'Exploration',
    mastery: 'Mastery',
    mission: 'Missions',
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-base font-bold text-ink mb-1">Your Progress</h2>
        <LevelBadge />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        <div className="card-inset p-2 text-center">
          <p className="font-mono text-sm text-ink font-medium">{totalEpochsTrained}</p>
          <p className="text-[9px] text-ink-muted">Epochs</p>
        </div>
        <div className="card-inset p-2 text-center">
          <p className="font-mono text-sm text-ink font-medium">{totalExperimentsRun}</p>
          <p className="text-[9px] text-ink-muted">Experiments</p>
        </div>
        <div className="card-inset p-2 text-center">
          <p className="font-mono text-sm text-ink font-medium">{totalMissionsCompleted}</p>
          <p className="text-[9px] text-ink-muted">Missions</p>
        </div>
      </div>

      {/* Achievements by category */}
      {categories.map((cat) => {
        const catAchievements = achievements.filter((a) => a.category === cat)
        return (
          <div key={cat}>
            <h3 className="text-[10px] font-semibold text-ink-muted uppercase tracking-wider mb-2">
              {categoryLabels[cat]}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {catAchievements.map((a) => (
                <AchievementBadge
                  key={a.id}
                  achievement={a}
                  unlocked={unlockedAchievements.includes(a.id)}
                />
              ))}
            </div>
          </div>
        )
      })}

      {/* Concept Mastery */}
      <MasteryMeter />
    </div>
  )
}
