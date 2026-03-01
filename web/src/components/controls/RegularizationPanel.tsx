import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { InfoTooltip } from '../shared/InfoTooltip'
import { SliderWithLabel } from '../shared/SliderWithLabel'
import type { RegType } from '../../engine/losses'

const options: { value: RegType; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'l1', label: 'L1' },
  { value: 'l2', label: 'L2' },
]

export function RegularizationPanel() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1 text-xs text-ink-light">
        Regularization <InfoTooltip id="regularization" />
      </div>
      <div className="grid grid-cols-3 gap-1">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => updateConfig({ regType: opt.value })}
            className={`py-1.5 rounded-md text-[10px] transition-subtle ${
              config.regType === opt.value
                ? 'bg-ink text-cream'
                : 'bg-cream-dark text-ink-muted hover:text-ink-light'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {config.regType !== 'none' && (
        <SliderWithLabel
          label="Lambda"
          value={config.regLambda}
          min={0.00001}
          max={0.1}
          step={0.00001}
          logarithmic
          onChange={(v) => updateConfig({ regLambda: v })}
          displayValue={config.regLambda.toExponential(1)}
        />
      )}
    </div>
  )
}
