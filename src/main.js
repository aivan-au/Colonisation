import { tick } from './logic.js'
import { draw } from './render.js'

// How long one logic step lasts in milliseconds.
// The circle moves to a new hex once per tick.
const TICK_MS = 1000

// Timestamp of the most recent logic tick, used to compute interpolation factor.
let lastTickTime = performance.now()

// --- Logic loop ---
// setInterval fires at a fixed interval, independent of frame rate.
// Each call advances the game state by one step.
setInterval(() => {
  tick()
  lastTickTime = performance.now()
}, TICK_MS)

// --- Render loop ---
// requestAnimationFrame fires ~60 times per second (synced to the display refresh).
// We never change game state here — only read it and draw.
function frame(timestamp) {
  // How far are we between the last tick and the next one? (0.0 → 1.0)
  const t = Math.min((timestamp - lastTickTime) / TICK_MS, 1)
  draw(t)
  requestAnimationFrame(frame)
}

requestAnimationFrame(frame)
