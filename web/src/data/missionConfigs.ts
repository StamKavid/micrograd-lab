import type { MissionConfig } from '../store/missionStore'
import type { TrainingConfig } from '../worker/protocol'
import { defaultConfig } from '../store/trainingStore'

export const missions: MissionConfig[] = [
  {
    id: 'medical',
    title: 'Save Lives',
    subtitle: 'Medical Tumor Classification',
    icon: '🏥',
    story: `You're the lead ML engineer at a major hospital. Your model classifies tumors as benign or malignant from cell measurements. The dataset is highly imbalanced — 90% benign, 10% malignant. Your first model achieves 90% accuracy... but it's missing every single cancer patient. That "90% accuracy" is a death sentence.`,
    objective: 'Achieve 95%+ recall on the malignant class. Every missed tumor is a life at risk.',
    targets: [
      { metric: 'recall', value: 0.85, comparator: '>=' },
    ],
    ahaMessage: '"90% accuracy" was a lie — the model just predicted "benign" for everyone. Focal loss and understanding precision vs recall literally saves lives.',
    hint: 'Try switching from Cross-Entropy to Focal Loss. Watch what happens to recall.',
    difficulty: 'beginner',
    concepts: ['Class imbalance', 'Focal loss', 'Precision vs Recall'],
    unlockedParams: ['lossType', 'focalGamma', 'lr'],
  },
  {
    id: 'fraud',
    title: 'Stop Fraud',
    subtitle: 'Financial Transaction Detection',
    icon: '🏦',
    story: `A fintech company is losing millions to fraud. Their current rule-based system catches only 60% of fraudulent transactions. You need to build an ML model that catches fraud fast — every hour of delay costs $50,000. But false positives freeze legitimate customer accounts, generating support tickets and churn.`,
    objective: 'Reach 95%+ accuracy with fast convergence (< 50 epochs). Time is money.',
    targets: [
      { metric: 'accuracy', value: 0.93, comparator: '>=' },
    ],
    ahaMessage: 'AdamW + warmup+cosine schedule converged 3x faster than basic SGD. This is exactly how GPT and Claude are trained — the same optimizers, the same schedules, just at different scale.',
    hint: 'Switch from SGD to AdamW and try the warmup+cosine LR schedule.',
    difficulty: 'intermediate',
    concepts: ['AdamW optimizer', 'LR scheduling', 'Convergence speed'],
    unlockedParams: ['optimizer', 'scheduler', 'lr', 'warmupEpochs'],
  },
  {
    id: 'churn',
    title: 'Keep Customers',
    subtitle: 'Churn Prediction',
    icon: '📊',
    story: `A subscription company's churn rate is killing growth. They have historical data on which customers left. The relationship between features and churn is non-linear — a simple model can't capture it. But make the model too complex, and it memorizes the training data instead of learning patterns.`,
    objective: 'Build a model that generalizes: 85%+ accuracy with a [16, 16] architecture + regularization.',
    targets: [
      { metric: 'accuracy', value: 0.82, comparator: '>=' },
    ],
    ahaMessage: 'You just discovered the fundamental tension in ML: underfitting vs overfitting. Regularization is the bridge — it lets complex models learn patterns without memorizing noise.',
    hint: 'Start with a small [4, 1] network, see it underfit. Then try [16, 16] — see it overfit. Add L2 regularization to find the sweet spot.',
    difficulty: 'intermediate',
    concepts: ['Overfitting', 'Underfitting', 'L2 regularization', 'Architecture selection'],
    unlockedParams: ['hiddenLayers', 'regType', 'regLambda', 'lr'],
  },
  {
    id: 'quality',
    title: 'Quality Control',
    subtitle: 'Manufacturing Defect Detection',
    icon: '🏭',
    story: `A semiconductor fab produces thousands of chips per hour. Visual inspection data creates a complex, spiral-like pattern separating good chips from defective ones. A deep network should handle this — but with sigmoid activations, the gradients vanish and the model refuses to learn.`,
    objective: 'Train a 3-layer network that converges in under 100 epochs on this complex boundary.',
    targets: [
      { metric: 'accuracy', value: 0.88, comparator: '>=' },
    ],
    ahaMessage: 'Vanishing gradients are the reason deep learning stalled for decades. ReLU and GELU solved it — they let gradients flow. Watch the gradient flow chart go from red to green.',
    hint: 'Check the Gradient Flow chart — if bars are red (near zero), gradients are vanishing. Switch from sigmoid to ReLU or GELU.',
    difficulty: 'advanced',
    concepts: ['Vanishing gradients', 'Activation functions', 'GELU', 'Gradient clipping'],
    unlockedParams: ['activation', 'gradClipNorm', 'hiddenLayers', 'lr'],
  },
  {
    id: 'sentiment',
    title: 'Understand Language',
    subtitle: 'Sentiment Classification → LLM Bridge',
    icon: '🧠',
    story: `You're building a sentiment classifier that tells whether text is positive or negative. The data has been pre-processed into 2D embeddings — vectors that capture the "meaning" of text. These clusters are exactly what word embeddings look like inside GPT, Claude, and every modern LLM. The classification task is straightforward — but the story it tells is profound.`,
    objective: 'Classify sentiment embeddings. Then discover what this means at 175 billion parameters.',
    targets: [
      { metric: 'accuracy', value: 0.90, comparator: '>=' },
    ],
    ahaMessage: 'You just trained a neural network to "understand" sentiment. Inside GPT-4, the same algorithm processes 175 billion parameters across 96 layers. Your tiny network and Claude share the same DNA: backpropagation.',
    hint: 'This one is designed to be easy — the point is the story, not the challenge. Train and then explore the Bridge to LLMs.',
    difficulty: 'beginner',
    concepts: ['Word embeddings', 'Transformers', 'Scale', 'The bridge from micrograd to GPT'],
    unlockedParams: ['optimizer', 'lr', 'activation'],
  },
]

// Get default config overrides for a mission
export function getMissionConfig(missionId: string): Partial<TrainingConfig> {
  switch (missionId) {
    case 'medical':
      return {
        missionId: 'medical',
        nSamples: 200,
        hiddenLayers: [16, 16],
        lossType: 'cross-entropy',
        optimizer: 'adamw',
        lr: 0.01,
        epochs: 100,
      }
    case 'fraud':
      return {
        missionId: 'fraud',
        nSamples: 200,
        hiddenLayers: [16, 16],
        optimizer: 'sgd',
        scheduler: 'constant',
        lr: 0.1,
        epochs: 100,
      }
    case 'churn':
      return {
        missionId: 'churn',
        nSamples: 200,
        hiddenLayers: [4],
        regType: 'none',
        regLambda: 0,
        lr: 0.01,
        epochs: 150,
      }
    case 'quality':
      return {
        missionId: 'quality',
        nSamples: 200,
        hiddenLayers: [16, 16, 8],
        activation: 'sigmoid',
        lr: 0.01,
        epochs: 100,
        gradClipNorm: 0,
      }
    case 'sentiment':
      return {
        missionId: 'sentiment',
        nSamples: 150,
        hiddenLayers: [8, 8],
        lr: 0.01,
        epochs: 50,
      }
    default:
      return {}
  }
}
