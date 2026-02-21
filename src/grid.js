import { defineHex, Grid, rectangle } from 'honeycomb-grid'

export const HEX_SIZE = 40
export const GRID_WIDTH = 10
export const GRID_HEIGHT = 8


const Hex = defineHex({
  dimensions: HEX_SIZE,
  orientation: 'POINTY',
})

export const grid = new Grid(Hex, rectangle({ width: GRID_WIDTH, height: GRID_HEIGHT }))

// Convert the grid to a plain array once — we'll index into it frequently
export const hexes = [...grid]

// Build a Map from "q,r" → array index for O(1) neighbour lookups
const hexMap = new Map(hexes.map((hex, i) => [`${hex.q},${hex.r}`, i]))

// Returns the array index of the hex at axial coords (q, r), or -1 if outside the grid
export function hexIndex(q, r) {
  return hexMap.get(`${q},${r}`) ?? -1
}

// Compute a pixel offset so the grid is centered on the given canvas dimensions.
// Returns { offsetX, offsetY } to be added to every hex's pixel coordinates.
export function computeOffset(canvasWidth, canvasHeight) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
  hexes.forEach(hex => {
    minX = Math.min(minX, hex.x)
    minY = Math.min(minY, hex.y)
    maxX = Math.max(maxX, hex.x)
    maxY = Math.max(maxY, hex.y)
  })
  const gridW = maxX - minX + HEX_SIZE * 2
  const gridH = maxY - minY + HEX_SIZE * 2
  return {
    offsetX: (canvasWidth - gridW) / 2 - minX + HEX_SIZE,
    offsetY: (canvasHeight - gridH) / 2 - minY + HEX_SIZE,
  }
}

// Return the raw pixel center of a hex in grid-local space.
// render.js applies ctx.translate(offsetX, offsetY) before drawing,
// so entities never need to know about the offset themselves.
export function hexCenter(hex) {
  return { x: hex.x, y: hex.y }
}

// Find the index of the hex whose pixel center is closest to the given corner.
// corner: 'bottomRight' | 'bottomLeft' | 'topRight' | 'topLeft'
export function cornerHexIndex(corner) {
  let best = -1
  let bestScore = -Infinity
  hexes.forEach((hex, i) => {
    const score =
      (corner.includes('Right')  ?  hex.x : -hex.x) +
      (corner.includes('bottom') ?  hex.y : -hex.y)
    if (score > bestScore) { bestScore = score; best = i }
  })
  return best
}
