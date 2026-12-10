# Isometric Life Simulator

Conway's Game of Life rendered in an interactive isometric 3D world built with React, Three.js, and React Three Fiber.

**[▶ Try it live](https://wonjyou.github.io/3D-Conway-s-Life-Simulator/)**

[![Blocky green and teal voxel characters living on an isometric 20 by 20 grid, with the play, shuffle and reset toolbar](screenshot.png)](https://wonjyou.github.io/3D-Conway-s-Life-Simulator/)

## Features

- **Conway's Game of Life** — classic cellular automaton rules on a 20x20 grid
- **Isometric 3D view** — orthographic camera with orbit, zoom, and pan controls
- **Animated characters** — blocky voxel characters that pulse, bounce, and react to state changes
  - Green: newly alive cells
  - Teal: cells in stasis (alive for 3+ generations)
  - Red flash on death
- **Interactive grid** — click cells to toggle life; click the floor tiles to spawn/kill
- **Controls** — Play/Pause, Randomize, and Reset

## Tech Stack

- [React 19](https://react.dev/)
- [Three.js](https://threejs.org/) + [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber)
- [@react-three/drei](https://github.com/pmndrs/drei) (OrbitControls, OrthographicCamera, ContactShadows, Environment)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) / framer-motion-3d
- [Vite](https://vitejs.dev/) + TypeScript

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```

2. Start the dev server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

The `--legacy-peer-deps` flag is needed because `framer-motion-3d` declares older peer dependencies.

## Deploy

Every push to `main` runs `.github/workflows/pages.yml`, which builds the site with Vite and publishes it to GitHub Pages.

## Controls

| Action | How |
|---|---|
| Toggle a cell | Click a character or floor tile |
| Rotate camera | Left-click drag |
| Zoom | Scroll wheel |
| Pan | Right-click drag |
| Play / Pause | Bottom toolbar |
| Randomize | Shuffle button |
| Reset | Reset button |

## Project Structure

```
src/
  App.tsx                  # Root layout and wiring
  components/
    World.tsx              # 3D canvas, characters, and grid floor
    Controls.tsx           # Play/Pause, Randomize, Reset UI
  hooks/
    useGameOfLife.ts       # Conway simulation logic and state
```
