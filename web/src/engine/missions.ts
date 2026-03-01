// Enterprise mission datasets - specialized data generators

import type { Dataset } from './datasets'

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

// Mission 1: Medical - 90/10 imbalanced overlapping clusters
export function generateMedicalData(nSamples = 200, seed = 42): Dataset {
  const rand = seededRandom(seed)
  const X: number[][] = []
  const y: number[] = []
  const nMinority = Math.floor(nSamples * 0.1) // 10% malignant
  const nMajority = nSamples - nMinority

  // Benign cluster (majority, label=-1)
  for (let i = 0; i < nMajority; i++) {
    X.push([0.3 + 0.5 * gaussianNoise(rand), 0.3 + 0.5 * gaussianNoise(rand)])
    y.push(-1)
  }
  // Malignant cluster (minority, label=1, overlapping)
  for (let i = 0; i < nMinority; i++) {
    X.push([0.7 + 0.4 * gaussianNoise(rand), 0.7 + 0.4 * gaussianNoise(rand)])
    y.push(1)
  }
  return { X, y }
}

// Mission 2: Fraud - scattered with rare fraud cluster + noise
export function generateFraudData(nSamples = 200, seed = 42): Dataset {
  const rand = seededRandom(seed)
  const X: number[][] = []
  const y: number[] = []
  const nFraud = Math.floor(nSamples * 0.15)
  const nLegit = nSamples - nFraud

  // Legitimate transactions (multiple clusters)
  for (let i = 0; i < nLegit; i++) {
    const cluster = Math.floor(rand() * 3)
    const centers = [[0, 0], [1.5, 0], [0.75, 1.3]]
    X.push([
      centers[cluster][0] + 0.3 * gaussianNoise(rand),
      centers[cluster][1] + 0.3 * gaussianNoise(rand),
    ])
    y.push(-1)
  }
  // Fraud cluster
  for (let i = 0; i < nFraud; i++) {
    X.push([0.75 + 0.2 * gaussianNoise(rand), 0.5 + 0.2 * gaussianNoise(rand)])
    y.push(1)
  }
  return { X, y }
}

// Mission 3: Churn - overlapping decision regions
export function generateChurnData(nSamples = 200, seed = 42): Dataset {
  const rand = seededRandom(seed)
  const X: number[][] = []
  const y: number[] = []

  for (let i = 0; i < nSamples; i++) {
    const x1 = (rand() * 2 - 1) * 2
    const x2 = (rand() * 2 - 1) * 2
    // Non-linear boundary requiring deeper network
    const boundary = Math.sin(x1 * 1.5) * 0.8 + 0.3 * x1
    X.push([x1 + 0.15 * gaussianNoise(rand), x2 + 0.15 * gaussianNoise(rand)])
    y.push(x2 > boundary ? 1 : -1)
  }
  return { X, y }
}

// Mission 4: Quality Control - complex spiral-like boundary
export function generateQualityData(nSamples = 200, seed = 42): Dataset {
  const rand = seededRandom(seed)
  const X: number[][] = []
  const y: number[] = []
  const n = Math.floor(nSamples / 2)

  for (let i = 0; i < n; i++) {
    const t = (i / n) * 3 * Math.PI
    const r = (i / n) * 1.5
    X.push([
      r * Math.cos(t) + 0.08 * gaussianNoise(rand),
      r * Math.sin(t) + 0.08 * gaussianNoise(rand),
    ])
    y.push(1)
  }
  for (let i = 0; i < nSamples - n; i++) {
    const t = (i / (nSamples - n)) * 3 * Math.PI + Math.PI
    const r = (i / (nSamples - n)) * 1.5
    X.push([
      r * Math.cos(t) + 0.08 * gaussianNoise(rand),
      r * Math.sin(t) + 0.08 * gaussianNoise(rand),
    ])
    y.push(-1)
  }
  return { X, y }
}

// Mission 5: Sentiment - clustered embeddings (positive/negative/neutral mapped to 2D)
export function generateSentimentData(nSamples = 150, seed = 42): Dataset {
  const rand = seededRandom(seed)
  const X: number[][] = []
  const y: number[] = []
  const perCluster = Math.floor(nSamples / 3)

  // Positive cluster
  for (let i = 0; i < perCluster; i++) {
    X.push([1.2 + 0.3 * gaussianNoise(rand), 1.0 + 0.3 * gaussianNoise(rand)])
    y.push(1)
  }
  // Negative cluster
  for (let i = 0; i < perCluster; i++) {
    X.push([-1.0 + 0.3 * gaussianNoise(rand), -0.8 + 0.3 * gaussianNoise(rand)])
    y.push(-1)
  }
  // Neutral (mapped to negative for binary classification, closer to boundary)
  for (let i = 0; i < nSamples - 2 * perCluster; i++) {
    X.push([0.1 + 0.4 * gaussianNoise(rand), 0.1 + 0.4 * gaussianNoise(rand)])
    y.push(-1)
  }
  return { X, y }
}
