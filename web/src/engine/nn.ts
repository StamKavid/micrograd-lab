// TypeScript port of micrograd nn.py
// Module, Neuron, Layer, MLP with configurable activation

import { Value, valueSum } from './Value'

export type ActivationType = 'relu' | 'tanh' | 'sigmoid' | 'gelu'
export type InitType = 'random' | 'xavier' | 'he'

function applyActivation(v: Value, activation: ActivationType): Value {
  switch (activation) {
    case 'relu': return v.relu()
    case 'tanh': return v.tanh()
    case 'sigmoid': return v.sigmoid()
    case 'gelu': return v.gelu()
  }
}

function initWeight(fanIn: number, fanOut: number, init: InitType): number {
  switch (init) {
    case 'random':
      return (Math.random() * 2 - 1)
    case 'xavier': {
      // Xavier/Glorot: uniform in [-sqrt(6/(fanIn+fanOut)), sqrt(6/(fanIn+fanOut))]
      const limit = Math.sqrt(6 / (fanIn + fanOut))
      return (Math.random() * 2 - 1) * limit
    }
    case 'he': {
      // He/Kaiming: normal-ish with std = sqrt(2/fanIn)
      const std = Math.sqrt(2 / fanIn)
      // Box-Muller approximation
      const u1 = Math.random()
      const u2 = Math.random()
      return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) * std
    }
  }
}

export abstract class Module {
  abstract parameters(): Value[]

  zeroGrad(): void {
    for (const p of this.parameters()) {
      p.grad = 0
    }
  }
}

export class Neuron extends Module {
  w: Value[]
  b: Value
  nonlin: boolean
  activation: ActivationType

  constructor(
    nin: number,
    nonlin = true,
    activation: ActivationType = 'relu',
    init: InitType = 'random',
    fanOut = 1
  ) {
    super()
    this.w = Array.from({ length: nin }, () =>
      new Value(initWeight(nin, fanOut, init))
    )
    this.b = new Value(0)
    this.nonlin = nonlin
    this.activation = activation
  }

  call(x: (Value | number)[]): Value {
    // Weighted sum: w·x + b
    let act = this.b
    for (let i = 0; i < this.w.length; i++) {
      const xi = x[i] instanceof Value ? x[i] as Value : new Value(x[i] as number)
      act = act.add(this.w[i].mul(xi))
    }
    return this.nonlin ? applyActivation(act, this.activation) : act
  }

  // Fast predict: bypass Value construction for speed (used in decision boundary)
  predict(x: number[]): number {
    let act = this.b.data
    for (let i = 0; i < this.w.length; i++) {
      act += this.w[i].data * x[i]
    }
    if (!this.nonlin) return act
    switch (this.activation) {
      case 'relu': return act < 0 ? 0 : act
      case 'tanh': return Math.tanh(act)
      case 'sigmoid': return 1 / (1 + Math.exp(-act))
      case 'gelu': {
        const c = Math.sqrt(2 / Math.PI)
        const inner = c * (act + 0.044715 * act * act * act)
        return 0.5 * act * (1 + Math.tanh(inner))
      }
    }
  }

  parameters(): Value[] {
    return [...this.w, this.b]
  }
}

export class Layer extends Module {
  neurons: Neuron[]

  constructor(
    nin: number,
    nout: number,
    nonlin = true,
    activation: ActivationType = 'relu',
    init: InitType = 'random'
  ) {
    super()
    this.neurons = Array.from({ length: nout }, () =>
      new Neuron(nin, nonlin, activation, init, nout)
    )
  }

  call(x: (Value | number)[]): Value | Value[] {
    const out = this.neurons.map((n) => n.call(x))
    return out.length === 1 ? out[0] : out
  }

  // Fast predict
  predict(x: number[]): number | number[] {
    const out = this.neurons.map((n) => n.predict(x))
    return out.length === 1 ? out[0] : out
  }

  parameters(): Value[] {
    return this.neurons.flatMap((n) => n.parameters())
  }
}

export class MLP extends Module {
  layers: Layer[]

  constructor(
    nin: number,
    nouts: number[],
    activation: ActivationType = 'relu',
    init: InitType = 'random'
  ) {
    super()
    const sz = [nin, ...nouts]
    this.layers = Array.from({ length: nouts.length }, (_, i) =>
      new Layer(
        sz[i],
        sz[i + 1],
        i !== nouts.length - 1, // last layer is linear
        activation,
        init
      )
    )
  }

  call(x: (Value | number)[]): Value | Value[] {
    let out: Value | Value[] | (Value | number)[] = x
    for (const layer of this.layers) {
      out = layer.call(out as (Value | number)[])
      // If single value, wrap in array for next layer's input
      if (out instanceof Value) {
        out = [out]
      }
    }
    // Unwrap single-element output
    if (Array.isArray(out) && out.length === 1) {
      const first = out[0]
      return first instanceof Value ? first : new Value(first as number)
    }
    return out as Value | Value[]
  }

  // Fast predict: bypass Value construction entirely
  predict(x: number[]): number {
    let out: number | number[] = x
    for (const layer of this.layers) {
      out = layer.predict(out as number[])
      if (typeof out === 'number') out = [out]
    }
    return Array.isArray(out) ? out[0] : out
  }

  parameters(): Value[] {
    return this.layers.flatMap((l) => l.parameters())
  }

  paramCount(): number {
    return this.parameters().length
  }
}
