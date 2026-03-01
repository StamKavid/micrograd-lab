import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { InfoTooltip } from '../shared/InfoTooltip'
import type { OptimizerType } from '../../engine/optimizers'

const options: { value: OptimizerType; label: string }[] = [
  { value: 'sgd', label: 'SGD' },
  { value: 'momentum', label: 'Momentum' },
  { value: 'adamw', label: 'AdamW' },
  { value: 'lion', label: 'Lion' },
]

export function OptimizerSelect() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1 text-xs text-ink-light">
        Optimizer <InfoTooltip id="optimizer" />
      </div>
      <div className="grid grid-cols-4 gap-1">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => updateConfig({ optimizer: opt.value })}
            className={`py-1.5 rounded-md text-[10px] font-mono transition-subtle ${
              config.optimizer === opt.value
                ? 'bg-ink text-cream'
                : 'bg-cream-dark text-ink-muted hover:text-ink-light'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
