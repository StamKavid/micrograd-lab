import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { InfoTooltip } from '../shared/InfoTooltip'
import { SliderWithLabel } from '../shared/SliderWithLabel'
import type { SchedulerType } from '../../engine/schedulers'

const options: { value: SchedulerType; label: string }[] = [
  { value: 'constant', label: 'Constant' },
  { value: 'step', label: 'Step' },
  { value: 'cosine', label: 'Cosine' },
  { value: 'warmup-cosine', label: 'Warmup' },
]

export function LRSchedulerSelect() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-1 text-xs text-ink-light">
        LR Schedule <InfoTooltip id="lrScheduler" />
      </div>
      <div className="grid grid-cols-4 gap-1">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => updateConfig({ scheduler: opt.value })}
            className={`py-1.5 rounded-md text-[10px] transition-subtle ${
              config.scheduler === opt.value
                ? 'bg-ink text-cream'
                : 'bg-cream-dark text-ink-muted hover:text-ink-light'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      {config.scheduler === 'warmup-cosine' && (
        <SliderWithLabel
          label="Warmup Epochs"
          value={config.warmupEpochs}
          min={1}
          max={Math.floor(config.epochs * 0.5)}
          step={1}
          onChange={(v) => updateConfig({ warmupEpochs: Math.round(v) })}
          displayValue={String(config.warmupEpochs)}
        />
      )}
    </div>
  )
}
