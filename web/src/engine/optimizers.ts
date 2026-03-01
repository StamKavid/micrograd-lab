// Optimizers: SGD, Momentum, AdamW, Lion

import { Value } from './Value'

export type OptimizerType = 'sgd' | 'momentum' | 'adamw' | 'lion'

interface OptimizerState {
  // Momentum / Adam velocity
  m: Float64Array
  // Adam second moment
  v: Float64Array
  // Step counter
  t: number
}

export function createOptimizerState(numParams: number): OptimizerState {
  return {
    m: new Float64Array(numParams),
    v: new Float64Array(numParams),
    t: 0,
  }
}

export interface OptimizerConfig {
  type: OptimizerType
  lr: number
  momentum?: number     // for momentum SGD (default 0.9)
  beta1?: number        // for AdamW/Lion (default 0.9)
  beta2?: number        // for AdamW (default 0.999), Lion (0.99)
  weightDecay?: number  // for AdamW/Lion (default 1e-4)
  epsilon?: number      // for AdamW (default 1e-8)
}

export function optimizerStep(
  params: Value[],
  config: OptimizerConfig,
  state: OptimizerState,
  gradClipNorm?: number
): void {
  // Gradient clipping by max norm
  if (gradClipNorm && gradClipNorm > 0) {
    let totalNorm = 0
    for (const p of params) {
      totalNorm += p.grad * p.grad
    }
    totalNorm = Math.sqrt(totalNorm)
    if (totalNorm > gradClipNorm) {
      const scale = gradClipNorm / totalNorm
      for (const p of params) {
        p.grad *= scale
      }
    }
  }

  state.t++
  const lr = config.lr

  switch (config.type) {
    case 'sgd': {
      for (const p of params) {
        p.data -= lr * p.grad
      }
      break
    }

    case 'momentum': {
      const mu = config.momentum ?? 0.9
      for (let i = 0; i < params.length; i++) {
        state.m[i] = mu * state.m[i] + params[i].grad
        params[i].data -= lr * state.m[i]
      }
      break
    }

    case 'adamw': {
      const b1 = config.beta1 ?? 0.9
      const b2 = config.beta2 ?? 0.999
      const eps = config.epsilon ?? 1e-8
      const wd = config.weightDecay ?? 1e-4
      const t = state.t

      for (let i = 0; i < params.length; i++) {
        const g = params[i].grad

        // Update biased first moment
        state.m[i] = b1 * state.m[i] + (1 - b1) * g
        // Update biased second moment
        state.v[i] = b2 * state.v[i] + (1 - b2) * g * g

        // Bias correction
        const mHat = state.m[i] / (1 - b1 ** t)
        const vHat = state.v[i] / (1 - b2 ** t)

        // Decoupled weight decay + Adam update
        params[i].data -= lr * (mHat / (Math.sqrt(vHat) + eps) + wd * params[i].data)
      }
      break
    }

    case 'lion': {
      // Lion: sign-based optimizer (discovered by AutoML)
      const b1 = config.beta1 ?? 0.9
      const b2 = config.beta2 ?? 0.99
      const wd = config.weightDecay ?? 1e-4

      for (let i = 0; i < params.length; i++) {
        const g = params[i].grad

        // Update = sign(beta1 * m + (1-beta1) * g)
        const update = b1 * state.m[i] + (1 - b1) * g
        const signUpdate = update > 0 ? 1 : update < 0 ? -1 : 0

        // Weight decay + sign update
        params[i].data -= lr * (signUpdate + wd * params[i].data)

        // Update momentum (using beta2, not beta1)
        state.m[i] = b2 * state.m[i] + (1 - b2) * g
      }
      break
    }
  }
}
