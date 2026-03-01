// Dataset generators: moon, circles, XOR, spiral, linear
// All client-side, labels in {-1, 1}

export type DatasetType = 'moon' | 'circles' | 'xor' | 'spiral' | 'linear'

export interface Dataset {
  X: number[][]
  y: number[]
}

// Seeded random for reproducibility
function seededRandom(seed: number): () => number {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return (s - 1) / 2147483646
  }
}

function gaussianNoise(rand: () => number): number {
  const u1 = rand()
  const u2 = rand()
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
}

export function generateDataset(
  type: DatasetType,
  nSamples = 100,
  noise = 0.1,
  seed = 1337
): Dataset {
  const rand = seededRandom(seed)
  const X: number[][] = []
  const y: number[] = []

  switch (type) {
    case 'moon': {
      const n = Math.floor(nSamples / 2)
      // Upper moon
      for (let i = 0; i < n; i++) {
        const angle = (Math.PI * i) / n
        X.push([
          Math.cos(angle) + noise * gaussianNoise(rand),
          Math.sin(angle) + noise * gaussianNoise(rand),
        ])
        y.push(1)
      }
      // Lower moon
      for (let i = 0; i < nSamples - n; i++) {
        const angle = (Math.PI * i) / (nSamples - n)
        X.push([
          1 - Math.cos(angle) + noise * gaussianNoise(rand),
          0.5 - Math.sin(angle) + noise * gaussianNoise(rand),
        ])
        y.push(-1)
      }
      break
    }

    case 'circles': {
      const n = Math.floor(nSamples / 2)
      // Inner circle
      for (let i = 0; i < n; i++) {
        const angle = (2 * Math.PI * i) / n
        const r = 0.4
        X.push([
          r * Math.cos(angle) + noise * gaussianNoise(rand),
          r * Math.sin(angle) + noise * gaussianNoise(rand),
        ])
        y.push(1)
      }
      // Outer circle
      for (let i = 0; i < nSamples - n; i++) {
        const angle = (2 * Math.PI * i) / (nSamples - n)
        const r = 1.0
        X.push([
          r * Math.cos(angle) + noise * gaussianNoise(rand),
          r * Math.sin(angle) + noise * gaussianNoise(rand),
        ])
        y.push(-1)
      }
      break
    }

    case 'xor': {
      const perQuadrant = Math.floor(nSamples / 4)
      const centers: [number, number, number][] = [
        [0.5, 0.5, 1],
        [-0.5, -0.5, 1],
        [0.5, -0.5, -1],
        [-0.5, 0.5, -1],
      ]
      for (const [cx, cy, label] of centers) {
        const count = label === 1 ? perQuadrant : Math.ceil((nSamples - 2 * perQuadrant) / 2)
        for (let i = 0; i < count; i++) {
          X.push([
            cx + noise * 2 * gaussianNoise(rand),
            cy + noise * 2 * gaussianNoise(rand),
          ])
          y.push(label)
        }
      }
      break
    }

    case 'spiral': {
      const n = Math.floor(nSamples / 2)
      for (let i = 0; i < n; i++) {
        const t = (i / n) * 2 * Math.PI
        const r = (i / n) * 1.2
        X.push([
          r * Math.cos(t) + noise * gaussianNoise(rand),
          r * Math.sin(t) + noise * gaussianNoise(rand),
        ])
        y.push(1)
      }
      for (let i = 0; i < nSamples - n; i++) {
        const t = (i / (nSamples - n)) * 2 * Math.PI + Math.PI
        const r = (i / (nSamples - n)) * 1.2
        X.push([
          r * Math.cos(t) + noise * gaussianNoise(rand),
          r * Math.sin(t) + noise * gaussianNoise(rand),
        ])
        y.push(-1)
      }
      break
    }

    case 'linear': {
      for (let i = 0; i < nSamples; i++) {
        const x1 = (rand() * 2 - 1) * 1.5
        const x2 = (rand() * 2 - 1) * 1.5
        X.push([
          x1 + noise * gaussianNoise(rand),
          x2 + noise * gaussianNoise(rand),
        ])
        y.push(x1 + x2 > 0 ? 1 : -1)
      }
      break
    }
  }

  return { X, y }
}

// Get bounds for dataset (for decision boundary rendering)
export function getDataBounds(X: number[][]): {
  xMin: number; xMax: number; yMin: number; yMax: number
} {
  let xMin = Infinity, xMax = -Infinity
  let yMin = Infinity, yMax = -Infinity
  for (const [x, y] of X) {
    if (x < xMin) xMin = x
    if (x > xMax) xMax = x
    if (y < yMin) yMin = y
    if (y > yMax) yMax = y
  }
  const xPad = (xMax - xMin) * 0.2
  const yPad = (yMax - yMin) * 0.2
  return {
    xMin: xMin - xPad, xMax: xMax + xPad,
    yMin: yMin - yPad, yMax: yMax + yPad,
  }
}
