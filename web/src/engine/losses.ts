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
//
// Numerically stable via softplus:
//   log(σ(s))   = -softplus(-s)
//   log(1-σ(s)) = -softplus(s)
// So: BCE = y*softplus(-s) + (1-y)*softplus(s)
function crossEntropyLoss(scores: Value[], labels: number[]): Value {
  const n = scores.length
  const losses: Value[] = []
  for (let i = 0; i < n; i++) {
    const s = scores[i]
    // Convert label from {-1,1} to {0,1}
    const y = (labels[i] + 1) / 2

    // y * softplus(-s) + (1-y) * softplus(s)
    const loss = s.neg().softplus().mul(y).add(
      s.softplus().mul(1 - y)
    )
    losses.push(loss)
  }
  return valueSum(losses).mul(1 / n)
}

// Focal loss: -(1-pt)^gamma * log(pt) -- upweights hard examples
// pt is in the computation graph so the focal weight gradient flows correctly.
//
// Using softplus for numerical stability (same as cross-entropy):
//   log(σ(s)) = -softplus(-s),  log(1-σ(s)) = -softplus(s)
function focalLoss(scores: Value[], labels: number[], gamma = 2): Value {
  const n = scores.length
  const losses: Value[] = []
  for (let i = 0; i < n; i++) {
    const s = scores[i]
    const y = (labels[i] + 1) / 2
    const sig = s.sigmoid()

    // pt as a Value so gradient flows through the focal weight
    // pt = y*sig + (1-y)*(1-sig) = sig if y=1, (1-sig) if y=0
    const pt = sig.mul(y).add(sig.neg().add(1).mul(1 - y))

    // Focal weight: (1-pt)^gamma — fully in the computation graph
    const focalWeight = pt.neg().add(1).pow(gamma)

    // BCE per-sample via softplus (numerically stable)
    const bce = s.neg().softplus().mul(y).add(
      s.softplus().mul(1 - y)
    )

    // focal_loss = (1-pt)^gamma * BCE
    losses.push(focalWeight.mul(bce))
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
