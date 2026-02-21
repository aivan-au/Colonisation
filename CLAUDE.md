# Colonisation

A hex-grid browser game built with vanilla JS and Vite. The user is learning web game development, so all non-trivial implementation decisions should be accompanied by clear explanations of the concepts and patterns involved.

## Project structure

```
src/
  grid.js    — hex grid definition (honeycomb-grid), hexes array, hexIndex() lookup
  state.js   — single source of truth for all game state
  logic.js   — tick(): advances game state once per logic step
  render.js  — draw(t): reads state, interpolates positions, draws to canvas
  main.js    — wires the logic loop (setInterval) and render loop (requestAnimationFrame)
  style.css  — minimal styles: white background, no scrollbars
index.html   — single canvas element
vite.config.js — base: '/Colonisation/' for GitHub Pages
.github/workflows/deploy.yml — CI/CD: builds and deploys to GitHub Pages on push to main
```

## Current state

- 10×8 pointy-top hex grid, centered on the canvas, light grey borders, white background
- A red circle occupies one hex at a time and performs a random walk (moves to a random neighbour each logic tick)
- Game loop: logic ticks at 1000ms via `setInterval`; rendering runs at ~60fps via `requestAnimationFrame`
- Smooth animation: the renderer interpolates the circle's pixel position between `previousIndex` and `currentIndex` using the tick elapsed fraction `t` (0→1)
- Deployed to GitHub Pages: https://aivan-au.github.io/Colonisation/

## Key libraries

- **honeycomb-grid 4.x** — hex geometry and grid construction. Orientation enum values are uppercase: `'POINTY'` / `'FLAT'`. The library's `neighborOf` method has issues with offset coordinates, so neighbour lookup is done manually using axial coordinate offsets instead.
- **Vite 5** — dev server and bundler

## Conventions

- Game logic (state mutations) lives only in `logic.js`
- Rendering (canvas drawing) lives only in `render.js`
- `state.js` is a plain mutable object — no framework, no reactivity
- Hex positions in logic are stored as indices into the `hexes` array, not as `{q,r}` objects
- Neighbour lookup uses `hexIndex(q, r)` — a `Map<"q,r" → index>` built once at startup

## Testing
**IMPORTANT**:
Do not launch or automate the browser to verify changes. The user will check results in the browser directly. Verify correctness by reading the code and checking the browser console for errors if needed.
