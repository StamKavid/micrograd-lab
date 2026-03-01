import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { SliderWithLabel } from '../shared/SliderWithLabel'

export function EpochSlider() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()

  return (
    <SliderWithLabel
      label="Epochs"
      value={config.epochs}
      min={10}
      max={1000}
      step={10}
      onChange={(v) => updateConfig({ epochs: Math.round(v) })}
      displayValue={String(config.epochs)}
    />
  )
}
