import { defineHex, Grid, rectangle, Orientation } from 'honeycomb-grid'

// --- Canvas setup ---
const canvas = document.getElementById('canvas')
const ctx = canvas.getContext('2d')

canvas.width = window.innerWidth
canvas.height = window.innerHeight

// --- Define a Hex tile ---
// orientation: 'pointy' means pointy-top hexagons (two vertical edges on left/right).
const HEX_SIZE = 40

const Hex = defineHex({
  dimensions: HEX_SIZE,
  orientation: 'POINTY',
})

// --- Build a rectangular grid of 10 columns x 8 rows ---
const grid = new Grid(Hex, rectangle({ width: 10, height: 8 }))

// --- Center the grid on the canvas ---
// We compute the bounding box of all hex centers, then offset so it sits in the middle.
let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
grid.forEach(hex => {
  minX = Math.min(minX, hex.x)
  minY = Math.min(minY, hex.y)
  maxX = Math.max(maxX, hex.x)
  maxY = Math.max(maxY, hex.y)
})

// Add hex radius so the bounding box covers the full hexagons, not just their centers
const gridW = maxX - minX + HEX_SIZE * 2
const gridH = maxY - minY + HEX_SIZE * 2

const offsetX = (canvas.width - gridW) / 2 - minX + HEX_SIZE
const offsetY = (canvas.height - gridH) / 2 - minY + HEX_SIZE

// --- Drawing ---
function drawHex(hex) {
  const corners = hex.corners

  ctx.beginPath()
  ctx.moveTo(corners[0].x + offsetX, corners[0].y + offsetY)
  for (let i = 1; i < corners.length; i++) {
    ctx.lineTo(corners[i].x + offsetX, corners[i].y + offsetY)
  }
  ctx.closePath()

  ctx.strokeStyle = '#cccccc'
  ctx.lineWidth = 1.5
  ctx.stroke()
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  grid.forEach(drawHex)
}

render()
