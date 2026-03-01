import { useMemo } from 'react'
import { useTrainingStore } from '../../store/trainingStore'
import { generateSchedule } from '../../engine/schedulers'

export function LRSchedulePreview() {
  const { config } = useTrainingStore()

  const schedule = useMemo(() => {
    return generateSchedule({
      type: config.scheduler,
      baseLR: config.lr,
      totalEpochs: config.epochs,
      warmupEpochs: config.warmupEpochs,
    })
  }, [config.scheduler, config.lr, config.epochs, config.warmupEpochs])

  if (config.scheduler === 'constant') return null

  const max = Math.max(...schedule)
  const width = 280
  const height = 24

  const points = schedule.map((lr, i) => {
    const x = (i / (schedule.length - 1)) * width
    const y = height - (lr / max) * (height - 2) - 1
    return `${x},${y}`
  }).join(' ')

  return (
    <div className="mt-1">
      <svg width={width} height={height} className="w-full">
        <polyline
          points={points}
          fill="none"
          stroke="#B87333"
          strokeWidth={1}
          opacity={0.6}
        />
      </svg>
    </div>
  )
}
