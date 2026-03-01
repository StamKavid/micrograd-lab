// Educational tooltips, parameter explanations, Karpathy quotes

export interface Tooltip {
  title: string
  description: string
  quote?: string
}

export const tooltips: Record<string, Tooltip> = {
  learningRate: {
    title: 'Learning Rate',
    description: 'How big of a step to take in the direction of the gradient. Too high → divergence (overshooting). Too low → painfully slow convergence. The single most important hyperparameter.',
    quote: '"The learning rate is the single most important hyperparameter. If you can only tune one thing, tune the learning rate." — Andrej Karpathy',
  },
  lrScheduler: {
    title: 'Learning Rate Schedule',
    description: 'Instead of a fixed learning rate, modern models change it during training. Warmup+Cosine is what trains GPT, Claude, and LLaMA: start small, ramp up, then smoothly decay.',
  },
  optimizer: {
    title: 'Optimizer',
    description: 'The algorithm that updates weights using gradients. SGD is the foundation. AdamW is the industry standard — it adapts the learning rate per-parameter and uses weight decay. Lion was discovered by AI searching for better optimizers.',
  },
  sgd: {
    title: 'SGD (Stochastic Gradient Descent)',
    description: 'The simplest optimizer: w = w - lr * grad. Pure and foundational, but slow on complex landscapes.',
    quote: '"This is literally what\'s running in the inner loop of every neural network training." — Andrej Karpathy',
  },
  momentum: {
    title: 'SGD + Momentum',
    description: 'Adds a "velocity" term that accumulates past gradients. Like a ball rolling downhill — it builds speed in consistent directions and dampens oscillations.',
  },
  adamw: {
    title: 'AdamW',
    description: 'Adaptive moment estimation with decoupled weight decay. Maintains per-parameter learning rates based on gradient history. The optimizer behind GPT-3, GPT-4, Claude, and most modern LLMs.',
  },
  lion: {
    title: 'Lion (EvoLved Sign Momentum)',
    description: 'Discovered by Google\'s AutoML in 2023. Uses only the sign of the gradient update, requiring less memory than Adam. Cutting-edge — an optimizer found by AI.',
  },
  activation: {
    title: 'Activation Function',
    description: 'The non-linearity applied after each neuron\'s weighted sum. Without it, any deep network collapses to a single linear transformation. ReLU revolutionized deep learning. GELU is what modern transformers use.',
  },
  relu: {
    title: 'ReLU: max(0, x)',
    description: 'Simple, fast, and effective. Solved the vanishing gradient problem that plagued earlier networks. But "dead neurons" can occur — once a ReLU outputs 0, it may never recover.',
  },
  gelu: {
    title: 'GELU: x · Φ(x)',
    description: 'Gaussian Error Linear Unit. A smooth approximation of ReLU used in GPT, BERT, and modern transformers. It gently gates values near zero instead of hard-clipping them.',
  },
  batchSize: {
    title: 'Batch Size',
    description: 'How many samples to use per gradient update. Full batch = exact gradient, slow. Mini-batch = noisy gradient, faster + acts as regularizer. Most modern models use mini-batches.',
  },
  lossFunction: {
    title: 'Loss Function',
    description: 'The function that measures how wrong the model is. Cross-entropy is the standard for classification — it\'s what trains LLMs. Focal loss helps with imbalanced data. Hinge loss is the original SVM margin loss from Karpathy\'s micrograd tutorial.',
  },
  crossEntropy: {
    title: 'Binary Cross-Entropy',
    description: 'The standard loss for classification. Measures the difference between predicted probabilities and true labels. This is what trains every LLM — from GPT to Claude.',
  },
  focalLoss: {
    title: 'Focal Loss',
    description: 'Invented by Facebook AI for object detection. Down-weights easy examples so the model focuses on hard ones. Essential for imbalanced datasets where the majority class dominates.',
  },
  regularization: {
    title: 'Regularization',
    description: 'Techniques to prevent overfitting — when a model memorizes training data instead of learning patterns. L1 pushes weights toward zero (sparse). L2 pushes weights toward small values (smooth).',
  },
  gradientClipping: {
    title: 'Gradient Clipping',
    description: 'Caps the magnitude of gradients to prevent "exploding gradients" — when gradients grow exponentially in deep networks. Critical for training transformers and RNNs.',
  },
  weightInit: {
    title: 'Weight Initialization',
    description: 'How weights start determines if training succeeds. Random init can cause vanishing or exploding gradients. Xavier/Glorot and He/Kaiming scale initial weights based on layer sizes to maintain gradient flow.',
  },
  architecture: {
    title: 'Network Architecture',
    description: 'The structure of the neural network — how many layers and neurons per layer. Wider networks learn more patterns per layer. Deeper networks learn hierarchical features. Finding the right size is the art of ML engineering.',
    quote: '"Neural nets are just a series of matrix multiplications interleaved with non-linearities." — Andrej Karpathy',
  },
  paramCount: {
    title: 'Parameter Count',
    description: 'Total number of learnable weights and biases. Your network: hundreds. GPT-2: 124 million. GPT-4: estimated 1.8 trillion. Same algorithm at wildly different scales.',
  },
  backprop: {
    title: 'Backpropagation',
    description: 'The algorithm that computes how much each weight contributed to the error. It\'s the chain rule from calculus, applied recursively through the computation graph. Every AI model learns through backprop — from your 337-parameter network to GPT-4.',
    quote: '"Backpropagation is the key algorithm that makes neural networks work, and it\'s fundamentally the chain rule from calculus." — Andrej Karpathy',
  },
  transformerAttention: {
    title: 'Transformer Attention',
    description: 'Self-attention computes a weighted sum of values using learned dot products — the same operation your neurons perform. The attention score Q·Kᵀ/√dₖ is fundamentally a scaled dot product, just like z = Σ(wᵢ·xᵢ) + b in your network. Transformers simply learn which inputs to attend to.',
  },
  scalingLaws: {
    title: 'Scaling Laws',
    description: 'Neural scaling laws show that model performance improves predictably with more parameters, data, and compute. The algorithm stays the same — backpropagation with AdamW. GPT-2 (124M), GPT-3 (175B), GPT-4 (~1.8T) all train with the same optimizer and loss function your network uses.',
    quote: '"The unreasonable effectiveness of scale — same algorithm, same math, just more of it." — The Last AI Mile',
  },
  embeddingsToLLMs: {
    title: 'From 2D to High Dimensions',
    description: 'Your network classifies points in 2D space. Language models embed words into 768–12,288 dimensional spaces, but the principle is identical: learn a representation where similar things cluster together. The decision boundary your network draws in 2D is the same concept as a language model separating meaning in high-dimensional space.',
  },
}
