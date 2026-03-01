// Learning rate schedulers

export type SchedulerType = 'constant' | 'step' | 'cosine' | 'warmup-cosine'

export interface SchedulerConfig {
  type: SchedulerType
  baseLR: number
  totalEpochs: number
  // Step decay params
  stepSize?: number    // drop every N epochs (default 30)
  stepGamma?: number   // multiply by gamma (default 0.1)
  // Warmup params
  warmupEpochs?: number // warmup period (default 10% of total)
  minLR?: number         // minimum LR (default 1e-6)
}

export function getLR(config: SchedulerConfig, epoch: number): number {
  const { baseLR, totalEpochs } = config
  const minLR = config.minLR ?? 1e-6

  switch (config.type) {
    case 'constant':
      return baseLR

    case 'step': {
      const stepSize = config.stepSize ?? 30
      const gamma = config.stepGamma ?? 0.1
      const numDrops = Math.floor(epoch / stepSize)
      return Math.max(baseLR * gamma ** numDrops, minLR)
    }

    case 'cosine': {
      // Cosine annealing from baseLR to minLR
      const progress = epoch / Math.max(totalEpochs - 1, 1)
      return minLR + 0.5 * (baseLR - minLR) * (1 + Math.cos(Math.PI * progress))
    }

    case 'warmup-cosine': {
      const warmupEpochs = config.warmupEpochs ?? Math.ceil(totalEpochs * 0.1)
      if (epoch < warmupEpochs) {
        // Linear warmup
        return minLR + (baseLR - minLR) * (epoch / warmupEpochs)
      }
      // Cosine decay after warmup
      const progress = (epoch - warmupEpochs) / Math.max(totalEpochs - warmupEpochs - 1, 1)
      return minLR + 0.5 * (baseLR - minLR) * (1 + Math.cos(Math.PI * progress))
    }
  }
}

// Generate full LR schedule for preview
export function generateSchedule(config: SchedulerConfig): number[] {
  return Array.from({ length: config.totalEpochs }, (_, i) => getLR(config, i))
}
