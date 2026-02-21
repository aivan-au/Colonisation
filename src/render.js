import { hexes, computeOffset } from './grid.js'
import { state } from './state.js'

const canvas = document.getElementById('canvas')
const ctx = canvas.getContext('2d')

canvas.width  = window.innerWidth
canvas.height = window.innerHeight

const { offsetX, offsetY } = computeOffset(canvas.width, canvas.height)

function drawGrid() {
  ctx.strokeStyle = '#cccccc'
  ctx.lineWidth = 1.5

  hexes.forEach(hex => {
    const corners = hex.corners
    ctx.beginPath()
    ctx.moveTo(corners[0].x, corners[0].y)
    for (let i = 1; i < corners.length; i++) {
      ctx.lineTo(corners[i].x, corners[i].y)
    }
    ctx.closePath()
    ctx.stroke()
  })
}

const PANEL_WIDTH   = 200
const PANEL_PADDING = 20

function drawPanel() {
  const x = canvas.width - PANEL_WIDTH
  const y = 0
  const h = canvas.height

  ctx.fillStyle = '#f5f5f5'
  ctx.fillRect(x, y, PANEL_WIDTH, h)

  ctx.strokeStyle = '#cccccc'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x, y + h)
  ctx.stroke()

  ctx.fillStyle = '#333333'
  ctx.font = '11px monospace'
  ctx.fillText('TECHNICAL', x + PANEL_PADDING, y + 30)

  ctx.fillStyle = '#999999'
  ctx.font = '11px monospace'
  ctx.fillText('tick', x + PANEL_PADDING, y + 60)
  ctx.fillStyle = '#333333'
  ctx.font = 'bold 20px monospace'
  ctx.fillText(state.tick, x + PANEL_PADDING, y + 80)
}

// Called every animation frame.
// `t` is the interpolation factor: 0.0 = just after last tick, 1.0 = next tick is now
export function draw(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Shift the canvas origin to the grid's top-left corner.
  // Everything drawn inside this save/restore block uses grid-local coordinates —
  // entities never need to know where on screen the grid lives.
  ctx.save()
  ctx.translate(offsetX, offsetY)

  drawGrid()
  for (const entity of state.entities) {
    entity.draw(ctx, t)
  }

  ctx.restore()
  // drawPanel uses raw screen coordinates, so it goes outside the transform block
  drawPanel()
}
