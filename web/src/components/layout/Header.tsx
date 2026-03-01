import { useMissionStore } from '../../store/missionStore'
import { useUIStore } from '../../store/uiStore'
import { ScaleMeter } from '../visualizations/ScaleMeter'
import { LevelBadge } from '../gamification/LevelBadge'

export function Header() {
  const { mode, setMode } = useMissionStore()
  const { setShowHome } = useUIStore()

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-ink/[0.06] bg-cream z-20">
      {/* Logo */}
      <div className="flex items-center gap-4">
        <button onClick={() => setShowHome(true)} className="flex items-center gap-2">
          <img src={`${import.meta.env.BASE_URL}Logo1.png`} alt="" className="h-5" />
          <h1 className="font-serif text-lg font-bold tracking-tight text-ink">
            micrograd<span className="font-sans font-light text-ink-light ml-1">lab</span>
          </h1>
        </button>
        <div className="hidden md:block">
          <LevelBadge />
        </div>
      </div>

      {/* Scale Meter */}
      <ScaleMeter />

      {/* Mode Toggle */}
      <nav className="flex items-center gap-6 text-sm">
        <button
          onClick={() => setMode('playground')}
          className={`pb-0.5 transition-subtle ${
            mode === 'playground'
              ? 'text-ink font-medium border-b-2 border-ink'
              : 'text-ink-muted hover:text-ink-light'
          }`}
        >
          Playground
        </button>
        <button
          onClick={() => setMode('missions')}
          className={`pb-0.5 transition-subtle ${
            mode === 'missions'
              ? 'text-ink font-medium border-b-2 border-ink'
              : 'text-ink-muted hover:text-ink-light'
          }`}
        >
          Missions
        </button>
      </nav>
    </header>
  )
}
