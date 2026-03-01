# Contributing to micrograd lab

Thank you for your interest in contributing! This project aims to make neural network fundamentals accessible through interactive visualization.

## Development Setup

```bash
cd web
npm install
npm run dev
```

## Project Architecture

- **Engine** (`src/engine/`): TypeScript port of Karpathy's micrograd with modern training extensions
- **Worker** (`src/worker/`): Web Worker that runs the training loop off the main thread
- **Store** (`src/store/`): Zustand stores for training state, visualization data, missions, UI, and gamification
- **Components** (`src/components/`): React components organized by function (layout, controls, visualizations, missions, gamification)

## Guidelines

- Keep the engine faithful to micrograd's simplicity — extensions should enhance understanding, not obscure it
- All training runs in the Web Worker to keep the UI responsive
- Visualizations should update in real-time during training
- New missions should teach a specific, well-defined ML concept
- Follow the existing editorial design system (warm palette, serif headlines, clean typography)

## Adding a New Mission

1. Add the dataset generator to `src/engine/missions.ts`
2. Add the mission config to `src/data/missionConfigs.ts` with story, targets, hints, and concepts
3. The mission system will automatically pick it up

## Adding a New Achievement

1. Add the achievement definition to `src/data/achievements.ts`
2. Add the trigger logic in `App.tsx` or the relevant component
