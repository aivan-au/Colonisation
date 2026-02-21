import { cornerHexIndex } from './grid.js'
import { Den } from './entities.js'

// The entire game state lives here.
// Logic reads and writes this object; the renderer only reads it.

const SPAWN_INTERVAL = 3

export const state = {
  // All drawable/updatable entities. render.js loops over this and calls .draw() on each.
  // logic.js loops over this and updates each entity it recognises.
  entities: [
    new Den(cornerHexIndex('bottomRight'), SPAWN_INTERVAL),
  ],

  // Total number of logic ticks elapsed
  tick: 0,
}
