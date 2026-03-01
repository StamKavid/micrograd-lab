import { useTrainingStore } from '../../store/trainingStore'
import { useTrainingWorker } from '../../hooks/useTrainingWorker'
import { SliderWithLabel } from '../shared/SliderWithLabel'
import { LRSchedulePreview } from '../visualizations/LRSchedulePreview'

export function LearningRateSlider() {
  const { config } = useTrainingStore()
  const { updateConfig } = useTrainingWorker()

  return (
    <div className="space-y-1">
      <SliderWithLabel
        label="Learning Rate"
        value={config.lr}
        min={0.0001}
        max={10}
        step={0.0001}
        logarithmic
        onChange={(v) => updateConfig({ lr: v })}
        displayValue={config.lr.toExponential(1)}
      />
      <LRSchedulePreview />
    </div>
  )
}
