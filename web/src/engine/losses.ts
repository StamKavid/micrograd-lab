// Loss functions: cross-entropy, focal, hinge, MSE
// All support L1/L2 regularization

import { Value, valueSum } from './Value'

export type LossType = 'cross-entropy' | 'focal' | 'hinge' | 'mse'
export type RegType = 'none' | 'l1' | 'l2'

interface LossConfig {
  lossType: LossType
  regType: RegType
  regLambda: number
  focalGamma?: number // for focal loss
}

// Binary cross-entropy: -[y*log(σ(s)) + (1-y)*log(1-σ(s))]
// Labels in {-1, 1}, we convert internally
function crossEntropyLoss(scores: Value[], labels: number[]): Value {
  const n = scores.length
  const losses: Value[] = []
  for (let i = 0; i < n; i++) {
    const s = scores[i]
    // Convert label from {-1,1} to {0,1}
    const y = (labels[i] + 1) / 2

    // Numerically stable: log(sigmoid(s)) = s - log(1+exp(s)) for positive part
    // We use the sigmoid + log formulation with clamping
    const sig = s.sigmoid()
    // Clamp to avoid log(0)
    const eps = 1e-7
    const sigClamped = new Value(Math.max(sig.data, eps), sig._prev.length > 0 ? [sig] : [], 'clamp')
    sigClamped._backward = () => { sig.grad += sigClamped.grad }
    const oneMinusSigClamped = new Value(Math.max(1 - sig.data, eps), sig._prev.length > 0 ? [sig] : [], '1-clamp')
    oneMinusSigClamped._backward = () => { sig.grad += -oneMinusSigClamped.grad }

    // -[y*log(sig) + (1-y)*log(1-sig)]
    const loss = sigClamped.log().mul(y).add(
      oneMinusSigClamped.log().mul(1 - y)
    ).neg()
    losses.push(loss)
  }
  return valueSum(losses).mul(1 / n)
}

// Focal loss: -(1-pt)^gamma * log(pt) -- upweights hard examples
function focalLoss(scores: Value[], labels: number[], gamma = 2): Value {
  const n = scores.length
  const losses: Value[] = []
  for (let i = 0; i < n; i++) {
    const s = scores[i]
    const y = (labels[i] + 1) / 2
    const sig = s.sigmoid()
    const eps = 1e-7

    // pt = sig if y=1, else 1-sig
    const pt = y === 1 ? sig.data : 1 - sig.data
    const ptClamped = Math.max(pt, eps)

    // Focal weight: (1-pt)^gamma -- treated as constant for simplicity
    // (gradient still flows through sig)
    const focalWeight = (1 - ptClamped) ** gamma

    const sigClamped = new Value(Math.max(sig.data, eps), [sig], 'clamp')
    sigClamped._backward = () => { sig.grad += sigClamped.grad }
    const oneMinusSigClamped = new Value(Math.max(1 - sig.data, eps), [sig], '1-clamp')
    oneMinusSigClamped._backward = () => { sig.grad += -oneMinusSigClamped.grad }

    const loss = sigClamped.log().mul(y).add(
      oneMinusSigClamped.log().mul(1 - y)
    ).neg().mul(focalWeight)
    losses.push(loss)
  }
  return valueSum(losses).mul(1 / n)
}

// SVM hinge loss (Karpathy original): max(0, 1 - yi*si)
function hingeLoss(scores: Value[], labels: number[]): Value {
  const n = scores.length
  const losses: Value[] = []
  for (let i = 0; i < n; i++) {
    // (1 + -yi * scorei).relu()
    const loss = scores[i].mul(labels[i]).neg().add(1).relu()
    losses.push(loss)
  }
  return valueSum(losses).mul(1 / n)
}

// MSE loss: (si - yi)^2
function mseLoss(scores: Value[], labels: number[]): Value {
  const n = scores.length
  const losses: Value[] = []
  for (let i = 0; i < n; i++) {
    const diff = scores[i].sub(labels[i])
    losses.push(diff.pow(2))
  }
  return valueSum(losses).mul(1 / n)
}

// Regularization term
function regTerm(params: Value[], regType: RegType, lambda: number): Value {
  if (regType === 'none' || lambda === 0) return new Value(0)
  const terms: Value[] = params.map((p) =>
    regType === 'l1'
      ? new Value(Math.abs(p.data), [p], 'abs')
      : p.mul(p) // L2: p^2
  )
  // For L1, we need manual gradient
  if (regType === 'l1') {
    for (let i = 0; i < params.length; i++) {
      const p = params[i]
      const t = terms[i]
      t._backward = () => {
        p.grad += (p.data >= 0 ? 1 : -1) * t.grad
      }
    }
  }
  return valueSum(terms).mul(lambda)
}

export function computeLoss(
  scores: Value[],
  labels: number[],
  params: Value[],
  config: LossConfig
): { totalLoss: Value; dataLoss: Value; accuracy: number } {
  let dataLoss: Value
  switch (config.lossType) {
    case 'cross-entropy':
      dataLoss = crossEntropyLoss(scores, labels)
      break
    case 'focal':
      dataLoss = focalLoss(scores, labels, config.focalGamma ?? 2)
      break
    case 'hinge':
      dataLoss = hingeLoss(scores, labels)
      break
    case 'mse':
      dataLoss = mseLoss(scores, labels)
      break
  }

  const reg = regTerm(params, config.regType, config.regLambda)
  const totalLoss = dataLoss.add(reg)

  // Accuracy: for {-1,1} labels
  let correct = 0
  for (let i = 0; i < scores.length; i++) {
    const pred = scores[i].data > 0 ? 1 : -1
    if (pred === labels[i]) correct++
  }
  const accuracy = correct / scores.length

  return { totalLoss, dataLoss, accuracy }
}

// Compute precision/recall for the positive class (label=1)
export function computeMetrics(
  scores: Value[],
  labels: number[]
): { precision: number; recall: number; f1: number } {
  let tp = 0, fp = 0, fn = 0
  for (let i = 0; i < scores.length; i++) {
    const pred = scores[i].data > 0 ? 1 : -1
    if (pred === 1 && labels[i] === 1) tp++
    else if (pred === 1 && labels[i] === -1) fp++
    else if (pred === -1 && labels[i] === 1) fn++
  }
  const precision = tp + fp > 0 ? tp / (tp + fp) : 0
  const recall = tp + fn > 0 ? tp / (tp + fn) : 0
  const f1 = precision + recall > 0 ? 2 * precision * recall / (precision + recall) : 0
  return { precision, recall, f1 }
}
