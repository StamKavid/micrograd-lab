import type { Achievement } from '../store/gamificationStore'

export const achievements: Achievement[] = [
  // Training achievements
  {
    id: 'first-epoch',
    title: 'First Step',
    description: 'Train your first epoch',
    icon: '🌱',
    category: 'training',
    xp: 10,
  },
  {
    id: 'century',
    title: 'Century',
    description: 'Train 100 epochs in a single run',
    icon: '💯',
    category: 'training',
    xp: 25,
  },
  {
    id: 'thousand-epochs',
    title: 'Marathon Runner',
    description: 'Train 1,000 total epochs across all runs',
    icon: '🏃',
    category: 'training',
    xp: 50,
  },
  {
    id: 'perfect-accuracy',
    title: 'Perfection',
    description: 'Reach 100% training accuracy',
    icon: '🎯',
    category: 'training',
    xp: 30,
  },

  // Exploration achievements
  {
    id: 'try-all-datasets',
    title: 'Data Explorer',
    description: 'Try all 5 geometric datasets',
    icon: '🗺️',
    category: 'exploration',
    xp: 25,
  },
  {
    id: 'try-all-optimizers',
    title: 'Optimizer Connoisseur',
    description: 'Try all 4 optimizers',
    icon: '⚗️',
    category: 'exploration',
    xp: 25,
  },
  {
    id: 'try-all-activations',
    title: 'Activation Atlas',
    description: 'Try all 4 activation functions',
    icon: '⚡',
    category: 'exploration',
    xp: 25,
  },
  {
    id: 'try-all-losses',
    title: 'Loss Librarian',
    description: 'Try all 4 loss functions',
    icon: '📚',
    category: 'exploration',
    xp: 25,
  },
  {
    id: 'deep-network',
    title: 'Going Deep',
    description: 'Build a network with 4 hidden layers',
    icon: '🏗️',
    category: 'exploration',
    xp: 20,
  },
  {
    id: 'ten-experiments',
    title: 'Scientist',
    description: 'Run 10 experiments',
    icon: '🔬',
    category: 'exploration',
    xp: 30,
  },

  // Mastery achievements
  {
    id: 'gradient-whisperer',
    title: 'Gradient Whisperer',
    description: 'Use gradient clipping to tame exploding gradients',
    icon: '🌊',
    category: 'mastery',
    xp: 30,
  },
  {
    id: 'warmup-cosine',
    title: 'LLM Trainer',
    description: 'Use warmup+cosine schedule — the same one that trains GPT',
    icon: '🤖',
    category: 'mastery',
    xp: 40,
  },
  {
    id: 'gelu-unlock',
    title: 'Transformer DNA',
    description: 'Use GELU activation — the one inside every transformer',
    icon: '🧬',
    category: 'mastery',
    xp: 30,
  },

  // Mission achievements
  {
    id: 'mission-1-complete',
    title: 'Life Saver',
    description: 'Complete the medical tumor classification mission',
    icon: '🏥',
    category: 'mission',
    xp: 50,
  },
  {
    id: 'mission-5-complete',
    title: 'Language Pioneer',
    description: 'Complete the sentiment analysis mission and bridge to LLMs',
    icon: '🌉',
    category: 'mission',
    xp: 100,
  },
]

export const concepts = [
  { id: 'backprop', label: 'Backpropagation' },
  { id: 'gradient-descent', label: 'Gradient Descent' },
  { id: 'loss-functions', label: 'Loss Functions' },
  { id: 'activations', label: 'Activation Functions' },
  { id: 'optimizers', label: 'Optimizers' },
  { id: 'regularization', label: 'Regularization' },
  { id: 'lr-scheduling', label: 'LR Scheduling' },
  { id: 'architecture', label: 'Architecture Design' },
  { id: 'class-imbalance', label: 'Class Imbalance' },
  { id: 'gradient-flow', label: 'Gradient Flow' },
]
