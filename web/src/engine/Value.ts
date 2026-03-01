// TypeScript port of micrograd engine.py
// The atom of all AI: a single scalar value that tracks its gradient

let _globalId = 0

export class Value {
  data: number
  grad: number
  label: string
  readonly id: number
  readonly _op: string
  readonly _prev: Value[]
  _backward: () => void

  constructor(data: number, children: Value[] = [], op = '', label = '') {
    this.data = data
    this.grad = 0
    this.id = _globalId++
    this._op = op
    this._prev = children
    this._backward = () => {}
    this.label = label
  }

  add(other: Value | number): Value {
    const o = other instanceof Value ? other : new Value(other)
    const out = new Value(this.data + o.data, [this, o], '+')
    out._backward = () => {
      this.grad += out.grad
      o.grad += out.grad
    }
    return out
  }

  mul(other: Value | number): Value {
    const o = other instanceof Value ? other : new Value(other)
    const out = new Value(this.data * o.data, [this, o], '*')
    out._backward = () => {
      this.grad += o.data * out.grad
      o.grad += this.data * out.grad
    }
    return out
  }

  pow(n: number): Value {
    const out = new Value(this.data ** n, [this], `**${n}`)
    out._backward = () => {
      this.grad += n * this.data ** (n - 1) * out.grad
    }
    return out
  }

  relu(): Value {
    const out = new Value(this.data < 0 ? 0 : this.data, [this], 'ReLU')
    out._backward = () => {
      this.grad += (out.data > 0 ? 1 : 0) * out.grad
    }
    return out
  }

  tanh(): Value {
    const t = Math.tanh(this.data)
    const out = new Value(t, [this], 'tanh')
    out._backward = () => {
      this.grad += (1 - t * t) * out.grad
    }
    return out
  }

  sigmoid(): Value {
    const s = 1 / (1 + Math.exp(-this.data))
    const out = new Value(s, [this], 'sigmoid')
    out._backward = () => {
      this.grad += s * (1 - s) * out.grad
    }
    return out
  }

  gelu(): Value {
    // GELU(x) = x * Φ(x) where Φ is the CDF of standard normal
    // Approximation: 0.5 * x * (1 + tanh(sqrt(2/π) * (x + 0.044715 * x^3)))
    const x = this.data
    const c = Math.sqrt(2 / Math.PI)
    const inner = c * (x + 0.044715 * x * x * x)
    const t = Math.tanh(inner)
    const val = 0.5 * x * (1 + t)
    const out = new Value(val, [this], 'GELU')
    out._backward = () => {
      // d/dx GELU = 0.5*(1+t) + 0.5*x*(1-t^2)*c*(1 + 3*0.044715*x^2)
      const dtInner = c * (1 + 3 * 0.044715 * x * x)
      const dGelu = 0.5 * (1 + t) + 0.5 * x * (1 - t * t) * dtInner
      this.grad += dGelu * out.grad
    }
    return out
  }

  exp(): Value {
    const val = Math.exp(this.data)
    const out = new Value(val, [this], 'exp')
    out._backward = () => {
      this.grad += val * out.grad
    }
    return out
  }

  log(): Value {
    const out = new Value(Math.log(this.data), [this], 'log')
    out._backward = () => {
      this.grad += (1 / this.data) * out.grad
    }
    return out
  }

  // Numerically stable softplus: log(1 + exp(x))
  // Uses the identity: softplus(x) = max(x,0) + log(1 + exp(-|x|))
  softplus(): Value {
    const x = this.data
    const sp = x > 20 ? x : (x < -20 ? Math.exp(x) : Math.log(1 + Math.exp(x)))
    const out = new Value(sp, [this], 'softplus')
    out._backward = () => {
      // d/dx softplus(x) = sigmoid(x)
      const sig = 1 / (1 + Math.exp(-x))
      this.grad += sig * out.grad
    }
    return out
  }

  neg(): Value {
    return this.mul(-1)
  }

  sub(other: Value | number): Value {
    const o = other instanceof Value ? other : new Value(other)
    return this.add(o.neg())
  }

  div(other: Value | number): Value {
    const o = other instanceof Value ? other : new Value(other)
    return this.mul(o.pow(-1))
  }

  backward(): void {
    // Iterative topological sort (avoids stack overflow on deep graphs)
    const topo: Value[] = []
    const visited = new Set<number>()

    // Use iterative DFS with explicit stack
    const stack: { node: Value; childIdx: number }[] = [{ node: this, childIdx: 0 }]
    visited.add(this.id)

    while (stack.length > 0) {
      const frame = stack[stack.length - 1]
      if (frame.childIdx < frame.node._prev.length) {
        const child = frame.node._prev[frame.childIdx]
        frame.childIdx++
        if (!visited.has(child.id)) {
          visited.add(child.id)
          stack.push({ node: child, childIdx: 0 })
        }
      } else {
        topo.push(frame.node)
        stack.pop()
      }
    }

    // Backward pass
    this.grad = 1
    for (let i = topo.length - 1; i >= 0; i--) {
      topo[i]._backward()
    }
  }
}

// Helper: sum an array of Values
export function valueSum(values: Value[]): Value {
  let s = values[0]
  for (let i = 1; i < values.length; i++) {
    s = s.add(values[i])
  }
  return s
}

export function resetIdCounter(): void {
  _globalId = 0
}
