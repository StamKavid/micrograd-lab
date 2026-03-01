import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { InfoTooltip } from '../shared/InfoTooltip'

export function BatchSizeSlider() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()
  const isFullBatch = config.batchSize === null

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="flex items-center gap-1 text-ink-light">
          Batch Size <InfoTooltip id="batchSize" />
        </span>
        <span className="font-mono text-terracotta text-[11px]">
          {isFullBatch ? 'Full' : config.batchSize}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="range"
          min={1}
          max={config.nSamples}
          step={1}
          value={config.batchSize ?? config.nSamples}
          onChange={(e) => {
            const v = parseInt(e.target.value)
            updateConfig({ batchSize: v >= config.nSamples ? null : v })
          }}
          className="flex-1"
        />
        <button
          onClick={() => updateConfig({ batchSize: isFullBatch ? 32 : null })}
          className={`px-2 py-0.5 rounded text-[10px] transition-subtle ${
            isFullBatch
              ? 'bg-ink text-cream'
              : 'bg-cream-dark text-ink-muted'
          }`}
        >
          Full
        </button>
      </div>
    </div>
  )
}
