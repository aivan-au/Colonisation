import { state } from './state.js'
import { Den, Xorb } from './entities.js'

// Called once per logic tick.
// Coordinates interactions between entities — per-entity behaviour lives on the entity itself.
//
// Note: logic.js knows about Den and Xorb because it handles their relationship
// (dens spawn xorbs). render.js does not — it just calls .draw() on each entity.
export function tick() {
  state.tick++

  const spawned = []

  for (const entity of state.entities) {
    if (entity instanceof Xorb) {
      entity.update()
    } else if (entity instanceof Den) {
      const xorb = entity.trySpawn()
      if (xorb) spawned.push(xorb)
    }
  }

  // Add newly spawned xorbs after the loop to avoid mutating the array mid-iteration
  for (const xorb of spawned) {
    state.entities.push(xorb)
  }
}
