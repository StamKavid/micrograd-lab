import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { InfoTooltip } from '../shared/InfoTooltip'

export function GradientClipSlider() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()
  const enabled = config.gradClipNorm > 0

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="flex items-center gap-1 text-ink-light">
          Gradient Clipping <InfoTooltip id="gradientClipping" />
        </span>
        <span className="font-mono text-terracotta text-[11px]">
          {enabled ? config.gradClipNorm.toFixed(1) : 'Off'}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="range"
          min={0}
          max={10}
          step={0.1}
          value={config.gradClipNorm}
          onChange={(e) => updateConfig({ gradClipNorm: parseFloat(e.target.value) })}
          className="flex-1"
        />
        <button
          onClick={() => updateConfig({ gradClipNorm: enabled ? 0 : 1 })}
          className={`px-2 py-0.5 rounded text-[10px] transition-subtle ${
            enabled
              ? 'bg-ink text-cream'
              : 'bg-cream-dark text-ink-muted'
          }`}
        >
          {enabled ? 'On' : 'Off'}
        </button>
      </div>
    </div>
  )
}
