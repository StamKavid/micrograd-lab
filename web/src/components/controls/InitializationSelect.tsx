import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { InfoTooltip } from '../shared/InfoTooltip'
import type { InitType } from '../../engine/nn'

const options: { value: InitType; label: string }[] = [
  { value: 'random', label: 'Random' },
  { value: 'xavier', label: 'Xavier' },
  { value: 'he', label: 'He' },
]

export function InitializationSelect() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1 text-xs text-ink-light">
        Weight Init <InfoTooltip id="weightInit" />
      </div>
      <div className="grid grid-cols-3 gap-1">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => updateConfig({ init: opt.value })}
            className={`py-1.5 rounded-md text-[10px] transition-subtle ${
              config.init === opt.value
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
