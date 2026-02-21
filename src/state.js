import { cornerHexIndex } from './grid.js'
import { Den } from './entities/Den.js'

// The entire game state lives here.
// Logic reads and writes this object; the renderer only reads it.

export const state = {
  // All drawable/updatable entities. render.js loops over this and calls .draw() on each.
  // logic.js loops over this, calls .update() on each, and handles any returned entities.
  entities: [
    new Den(cornerHexIndex('bottomRight')),
  ],

  // Total number of logic ticks elapsed
  tick: 0,
}
