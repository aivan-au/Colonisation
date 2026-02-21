import { hexes, hexCenter, HEX_SIZE } from '../grid.js'
import { Xorb } from './Xorb.js'

// A fixed structure that periodically spawns Xorbs.
// Owns its position, spawn interval, and spawn-timer state.
export class Den {
  constructor(index, spawnInterval = 3) {
    this.index           = index
    this.spawnInterval   = spawnInterval
    // Start at spawnInterval so the very first tick triggers a spawn immediately
    this.ticksSinceSpawn = spawnInterval
  }

  // Called each tick. Returns a new Xorb if it's time to spawn, otherwise null.
  // logic.js collects the return value and adds it to state.entities —
  // Den produces the entity but doesn't reach into global state itself.
  update() {
    this.ticksSinceSpawn++
    if (this.ticksSinceSpawn >= this.spawnInterval) {
      this.ticksSinceSpawn = 0
      return new Xorb(this.index)
    }
    return null
  }

  draw(ctx) {
    // t is intentionally ignored — the den never moves
    const { x, y } = hexCenter(hexes[this.index])
    const arm       = HEX_SIZE * 0.35
    const thickness = HEX_SIZE * 0.12

    ctx.strokeStyle = '#e63946'
    ctx.lineWidth   = thickness
    ctx.lineCap     = 'round'

    ctx.beginPath()
    ctx.moveTo(x - arm, y)
    ctx.lineTo(x + arm, y)
    ctx.stroke()

    ctx.beginPath()
    ctx.moveTo(x, y - arm)
    ctx.lineTo(x, y + arm)
    ctx.stroke()
  }
}
