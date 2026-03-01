import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { SliderWithLabel } from '../shared/SliderWithLabel'
import type { DatasetType } from '../../engine/datasets'

const datasets: { id: DatasetType; label: string }[] = [
  { id: 'moon', label: 'Moon' },
  { id: 'circles', label: 'Circles' },
  { id: 'xor', label: 'XOR' },
  { id: 'spiral', label: 'Spiral' },
  { id: 'linear', label: 'Linear' },
]

export function DatasetSelect() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-5 gap-1">
        {datasets.map((ds) => (
          <button
            key={ds.id}
            onClick={() => updateConfig({ datasetType: ds.id, missionId: undefined })}
            className={`py-2 rounded-md text-[10px] font-mono transition-subtle ${
              config.datasetType === ds.id && !config.missionId
                ? 'bg-ink text-cream'
                : 'bg-cream-dark text-ink-muted hover:text-ink-light'
            }`}
          >
            {ds.label}
          </button>
        ))}
      </div>

      <SliderWithLabel
        label="Samples"
        value={config.nSamples}
        min={50}
        max={500}
        step={10}
        onChange={(v) => updateConfig({ nSamples: Math.round(v) })}
        displayValue={String(config.nSamples)}
      />

      <SliderWithLabel
        label="Noise"
        value={config.noise}
        min={0}
        max={0.5}
        step={0.01}
        onChange={(v) => updateConfig({ noise: v })}
      />
    </div>
  )
}
