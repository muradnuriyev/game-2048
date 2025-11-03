# 2048 — React + TypeScript (Vite + Electron)

A clean, fast implementation of the classic 2048 puzzle written with React 18 and TypeScript, built with Vite for the web and bundled as a desktop app with Electron.

## Features

- Smooth play with keyboard (arrows/WASD), on‑screen controls, and touch swipes
- Persistent best score via `localStorage`
- Framework‑agnostic game logic in `src/logic/game.ts`
- Lightweight state management using a custom React hook (`useGame`)
- Path aliases for clean imports (`@/`, `@components`, `@hooks`, `@logic`)
- Desktop packaging via `electron-builder` (Windows config included)

## Tech Stack

- React 18 + TypeScript 5
- Vite 5 (dev server and web build)
- Electron (main + preload) with `electron-builder`
- Utilities: `concurrently`, `wait-on`

## Quick Start

Prerequisites: Node.js 18+ and npm.

```bash
npm install

# Web dev server only (Vite)
npm run dev:renderer

# Full desktop dev (Vite + Electron)
npm run dev
```

Open the Electron app window (desktop dev) or navigate to the Vite URL shown in the terminal (default `http://localhost:5173/`).

## Build & Package

Web (static) build to `dist/`:

```bash
npm run build:renderer
```

Electron build (compile main/preload to `dist-electron/`):

```bash
npm run build:electron
```

Full build (web + electron):

```bash
npm run build
```

Desktop packaging with `electron-builder` (artifacts in `release/`):

```bash
# Unpacked directory
npm run pack

# Installers (NSIS on Windows by default)
npm run make
```

Note: Production Vite builds use a relative `base` (`'./'`) so the web build can be opened from file:// or hosted under a sub‑path (e.g., GitHub Pages).

## Scripts Reference

- `dev:renderer` — Start Vite dev server (web only)
- `dev:electron` — Start Electron after Vite is ready
- `dev` — Run both (desktop development)
- `build:renderer` — Type‑check and bundle the web app
- `build:electron` — Compile Electron main/preload
- `build` — Build web + Electron
- `pack` — Build and create unpacked desktop app in `release/`
- `make` — Build and create platform installers in `release/`

## Project Structure

```
game-2048/
├─ src/
│  ├─ components/
│  │  ├─ Board.tsx         # Grid renderer
│  │  └─ Tile.tsx          # Cell component
│  ├─ hooks/
│  │  └─ useGame.ts        # Game state + input handling
│  ├─ logic/
│  │  └─ game.ts           # Pure 2048 rules & helpers
│  ├─ App.tsx              # UI composition
│  ├─ main.tsx             # App entry (Vite)
│  └─ styles.css           # Styles
├─ electron/
│  ├─ main.ts              # Electron main process
│  ├─ preload.ts           # Context‑isolated preload
│  └─ boot.js              # Dev bootstrapper
├─ public/                 # Manifest, icons, favicon
├─ vite.config.mts         # Vite + path aliases
├─ tsconfig.json           # TS config + path maps
└─ package.json
```

## How It Works

- Logic: `src/logic/game.ts` implements board creation, moves, merges, win/over checks and score updates with pure functions (`initialState`, `move`, `canMove`).
- State: `src/hooks/useGame.ts` wraps the logic, keyboard/touch input, and persists the best score.
- UI: `Board` and `Tile` render a responsive grid; `App` wires controls and overlays.

### ML / Automation Helpers

For experimentation or agents, `src/logic/game.ts` also exposes:

```ts
import { getObservation, applyAction } from '@logic/game'

const obs = getObservation(state)             // number[] board snapshot
const next = applyAction(state, 'left')       // pure transition to next GameState
```

These functions operate on plain `GameState` objects and do not depend on React.

## Controls & Rules

- Controls: Arrow keys / WASD, on‑screen buttons, touch swipes (mobile)
- Goal: Combine tiles to reach 2048; each move slides and merges equal tiles.
- Game ends when no moves remain.

## Configuration

- Board size: update the `useGame(4)` call in `src/App.tsx` to change the grid (e.g., 5 for 5×5).
- Assets base path: configured in `vite.config.mts` to be relative in production (`base: './'`).

## Deployment

- Web: run `npm run build:renderer` and host the `dist/` folder on any static host.
- Desktop: run `npm run make` and distribute the installer from `release/`.

## License

No license specified. If you plan to share or publish, add a LICENSE file.

## Acknowledgements

- 2048 by Gabriele Cirulli — original game concept.

