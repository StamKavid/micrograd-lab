<div align="center">

<img src="Logo1.png" alt="The Last AI Mile" width="200" />

# micrograd lab

> *The spelled-out intro to how machines learn*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge)](https://stamkavid.github.io/micrograd-lab/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)
[![CI](https://github.com/StamKavid/micrograd-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/StamKavid/micrograd-lab/actions/workflows/ci.yml)

<!-- Add your screenshot here: -->
<!-- ![micrograd lab screenshot](screenshot.png) -->

</div>

An interactive visual learning environment built on top of Andrej Karpathy's [micrograd](https://github.com/karpathy/micrograd) — the tiny autograd engine that teaches the fundamental algorithm behind every modern AI system.

**Every GPT, every Claude, every AI agent runs on the same algorithm you'll master here: backpropagation.**

## What is this?

micrograd lab transforms Karpathy's elegant 150-line autograd engine into a full interactive experience where you can:

- **Build neural networks** visually and watch them learn in real-time
- **Tune hyperparameters** — learning rate, optimizers, loss functions, architectures — and see instant results
- **Complete enterprise missions** — medical diagnosis, fraud detection, churn prediction — each teaching a critical ML concept
- **Trace the computation graph** — see exactly how gradients flow backward through your network
- **Bridge to LLMs** — understand that your 337-parameter network uses the *exact same algorithm* as GPT-4's 1.8 trillion parameters

## The Core Idea

Karpathy's micrograd demonstrates that backpropagation — the algorithm that trains all neural networks — can be implemented in ~100 lines of Python. The `Value` class is the **atom** of all AI:

```python
# From Karpathy's micrograd - the DNA of every AI system
class Value:
    def __init__(self, data, _children=(), _op=''):
        self.data = data
        self.grad = 0
        self._backward = lambda: None
        self._prev = set(_children)
        self._op = _op
```

This project ports it to TypeScript and wraps it in modern training infrastructure — the same optimizers (AdamW), schedulers (warmup+cosine), and loss functions (cross-entropy, focal loss) used to train production LLMs.

## Features

### Playground Mode
Full parameter control with real-time visualizations:

| Category | Options |
|----------|---------|
| **Optimizers** | SGD, Momentum, AdamW, Lion |
| **Loss Functions** | Cross-Entropy, Focal, SVM Hinge, MSE |
| **LR Schedulers** | Constant, Step Decay, Cosine, Warmup+Cosine |
| **Activations** | ReLU, Tanh, Sigmoid, GELU |
| **Initialization** | Random, Xavier/Glorot, He/Kaiming |
| **Regularization** | None, L1, L2 + Dropout (conceptual) |
| **Datasets** | Moon, Circles, XOR, Spiral, Linear |

### Mission Mode
Five guided enterprise scenarios, each teaching a specific concept:

1. **Save Lives** — Medical tumor classification → focal loss & class imbalance
2. **Stop Fraud** — Financial detection → AdamW & LR scheduling
3. **Keep Customers** — Churn prediction → regularization & architecture design
4. **Quality Control** — Manufacturing defects → activation functions & gradient flow
5. **Understand Language** — Sentiment analysis → the bridge to transformers

### Visualizations
- **Decision Boundary** — Canvas heatmap showing classification regions in real-time
- **Loss & Accuracy Curves** — Dual-axis charts with LR schedule overlay
- **Gradient Flow** — Per-layer gradient magnitudes (healthy/vanishing/exploding)
- **Network Diagram** — SVG architecture with weight-colored connections
- **Computation Graph** — Full DAG with forward/backward data and gradients
- **Scale Meter** — Your network vs GPT-2 (124M) vs GPT-4 (1.8T) — same algorithm

### Gamification
- XP and leveling system with 11 mastery titles
- 15 achievement badges across training, exploration, mastery, and missions
- Concept mastery meters tracking 10 core ML concepts
- Progress persisted to localStorage

## Getting Started

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | React 18 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS |
| State | Zustand (with persist middleware) |
| Charts | Recharts |
| Animation | Framer Motion |
| Graph Layout | dagre |
| Training | Web Worker (non-blocking) |

## Project Structure

```
web/src/
  engine/          # TypeScript port of micrograd + modern training
    Value.ts       # Autograd engine (backprop, topological sort)
    nn.ts          # Module / Neuron / Layer / MLP
    losses.ts      # Cross-entropy, focal, hinge, MSE
    optimizers.ts  # SGD, Momentum, AdamW, Lion
    schedulers.ts  # Constant, step, cosine, warmup+cosine
    datasets.ts    # Moon, circles, XOR, spiral, linear
  worker/          # Web Worker training loop
  store/           # Zustand state management
  components/      # React components (layout, controls, viz, missions, gamification)
  data/            # Mission configs, achievements, educational content
  hooks/           # Training worker bridge, animation helpers
```

## Standing on Giants

This project builds directly on the work of:

- **[Andrej Karpathy](https://karpathy.ai/)** — Creator of micrograd and the [Neural Networks: Zero to Hero](https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ) lecture series. His philosophy of "spelling things out" — building from first principles rather than hiding behind abstractions — is the foundation of this entire project. micrograd demonstrates that the core algorithm behind GPT, DALL-E, and every modern neural network fits in 100 lines of Python.

- **[Andrew Ng](https://www.andrewng.org/)** — Pioneer of online ML education through Stanford CS229, Coursera's Machine Learning course, and deeplearning.ai. His approach to making complex concepts accessible through intuition and visualization directly inspired the mission-based learning system.

The educational philosophy: **understanding beats memorization**. When you watch gradients flow backward through your network, adjusting each weight by exactly the right amount — you understand backpropagation not as a formula, but as a living process.

## Original micrograd

The original Python micrograd by Andrej Karpathy lives at [github.com/karpathy/micrograd](https://github.com/karpathy/micrograd). The source files (`engine.py`, `nn.py`, `demo.ipynb`) are included in the [`micrograd/`](micrograd/) directory for reference.

---

**Built by [The Last AI Mile](https://thelastaimile.substack.com/)** — making AI education hands-on and accessible.

## License

MIT
