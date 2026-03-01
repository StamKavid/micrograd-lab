import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { InfoTooltip } from '../shared/InfoTooltip'
import { SliderWithLabel } from '../shared/SliderWithLabel'
import type { LossType } from '../../engine/losses'

const options: { value: LossType; label: string }[] = [
  { value: 'cross-entropy', label: 'Cross-Entropy' },
  { value: 'focal', label: 'Focal' },
  { value: 'hinge', label: 'SVM Hinge' },
  { value: 'mse', label: 'MSE' },
]

export function LossFunctionSelect() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1 text-xs text-ink-light">
        Loss Function <InfoTooltip id="lossFunction" />
      </div>
      <div className="grid grid-cols-2 gap-1">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => updateConfig({ lossType: opt.value })}
            className={`py-1.5 rounded-md text-[10px] transition-subtle ${
              config.lossType === opt.value
                ? 'bg-ink text-cream'
                : 'bg-cream-dark text-ink-muted hover:text-ink-light'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {config.lossType === 'focal' && (
        <SliderWithLabel
          label="Focal Gamma"
          value={config.focalGamma}
          min={0.5}
          max={5}
          step={0.1}
          onChange={(v) => updateConfig({ focalGamma: v })}
        />
      )}
    </div>
  )
}
