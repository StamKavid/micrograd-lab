import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { InfoTooltip } from '../shared/InfoTooltip'
import type { ActivationType } from '../../engine/nn'

const options: { value: ActivationType; label: string }[] = [
  { value: 'relu', label: 'ReLU' },
  { value: 'tanh', label: 'tanh' },
  { value: 'sigmoid', label: 'sigmoid' },
  { value: 'gelu', label: 'GELU' },
]

export function ActivationSelect() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1 text-xs text-ink-light">
        Activation <InfoTooltip id="activation" />
      </div>
      <div className="grid grid-cols-4 gap-1">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => updateConfig({ activation: opt.value })}
            className={`py-1.5 rounded-md text-[10px] font-mono transition-subtle ${
              config.activation === opt.value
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
