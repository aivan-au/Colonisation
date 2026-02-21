import { state } from './state.js'

// Called once per logic tick.
// Calls update() on every entity and collects any newly spawned entities.
// Each entity's update() handles its own behaviour and optionally returns a new entity.
export function tick() {
  state.tick++

  const spawned = []

  for (const entity of state.entities) {
    const child = entity.update()
    if (child) spawned.push(child)
  }

  // Add newly spawned entities after the loop to avoid mutating the array mid-iteration
  for (const child of spawned) {
    state.entities.push(child)
  }
}
