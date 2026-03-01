import { useUIStore } from '../../store/uiStore'
import { LossCurve } from '../visualizations/LossCurve'
import { GradientFlow } from '../visualizations/GradientFlow'
import { ComputationGraph } from '../visualizations/ComputationGraph'

const tabs = [
  { id: 'loss' as const, label: 'Loss & Accuracy' },
  { id: 'gradients' as const, label: 'Gradient Flow' },
  { id: 'graph' as const, label: 'Computation Graph' },
]

export function BottomPanel() {
  const { bottomTab, setBottomTab } = useUIStore()

  return (
    <div className="h-[260px] border-t border-ink/[0.06] bg-paper flex flex-col">
      {/* Tabs */}
      <div className="flex items-center gap-1 px-4 pt-3 pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setBottomTab(tab.id)}
            className={`px-3 py-1.5 rounded-md text-xs transition-subtle ${
              bottomTab === tab.id
                ? 'bg-ink text-cream font-medium'
                : 'text-ink-muted hover:text-ink-light hover:bg-cream-dark'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pb-3 overflow-hidden">
        {bottomTab === 'loss' && <LossCurve />}
        {bottomTab === 'gradients' && <GradientFlow />}
        {bottomTab === 'graph' && <ComputationGraph />}
      </div>
    </div>
  )
}
