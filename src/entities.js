import { hexes, hexCenter, hexIndex, HEX_SIZE } from './grid.js'
// Note: entities draw in grid-local space. render.js applies ctx.translate(offsetX, offsetY)
// before calling draw(), so no offset arithmetic is needed here.

// lerp lives here because entities need it for their own drawing.
// render.js no longer needs to know about interpolation details.
function lerp(a, b, t) {
  return a + (b - a) * t
}

// The 6 axial directions for a pointy-top hex grid, stored as [dq, dr] pairs.
// An index into this array is the xorb's current "heading".
const DIRECTIONS = [
  [ 1,  0],  // 0: E
  [ 1, -1],  // 1: NE
  [ 0, -1],  // 2: NW
  [-1,  0],  // 3: W
  [-1,  1],  // 4: SW
  [ 0,  1],  // 5: SE
]

// Probability (0–1) of a xorb picking a new random direction each tick
const DIRECTION_CHANGE_CHANCE = 0.3

// --- Xorb ---
// A roaming creature that moves in a chosen direction until it hits a wall,
// with a 30% chance each tick to pick a new direction instead.
// Owns its position and heading state; knows how to update and draw itself.
export class Xorb {
  constructor(index) {
    this.currentIndex  = index
    this.previousIndex = index
    // Pick a random starting direction
    this.direction = Math.floor(Math.random() * DIRECTIONS.length)
  }

  update() {
    this.previousIndex = this.currentIndex

    const { q, r } = hexes[this.currentIndex]

    // Try to move in the current direction; if blocked (wall), pick a new one
    const [dq, dr] = DIRECTIONS[this.direction]
    const ahead = hexIndex(q + dq, r + dr)
    const isBlocked = ahead === -1

    if (isBlocked || Math.random() < DIRECTION_CHANGE_CHANCE) {
      // Gather all directions that aren't walls, then pick one at random
      const open = DIRECTIONS
        .map((_, i) => i)
        .filter(i => hexIndex(q + DIRECTIONS[i][0], r + DIRECTIONS[i][1]) !== -1)
      this.direction = open[Math.floor(Math.random() * open.length)]
    }

    const [ndq, ndr] = DIRECTIONS[this.direction]
    this.currentIndex = hexIndex(q + ndq, r + ndr)
  }

  draw(ctx, t) {
    const from = hexCenter(hexes[this.previousIndex])
    const to   = hexCenter(hexes[this.currentIndex])

    const x = lerp(from.x, to.x, t)
    const y = lerp(from.y, to.y, t)

    ctx.beginPath()
    ctx.arc(x, y, HEX_SIZE * 0.22, 0, Math.PI * 2)
    ctx.fillStyle = '#e63946'
    ctx.fill()
  }
}

// --- Den ---
// A fixed structure that periodically spawns Xorbs.
// Owns its position and spawn-timer state; knows how to draw itself.
export class Den {
  constructor(index, spawnInterval) {
    this.index         = index
    this.spawnInterval = spawnInterval
    // Start at spawnInterval so the very first tick triggers a spawn immediately
    this.ticksSinceSpawn = spawnInterval
  }

  // Called each tick. Returns a new Xorb if it's time to spawn, otherwise null.
  trySpawn() {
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
