// Shared utilities for entity rendering.

// Linear interpolation: moves from value `a` to `b` by fraction `t` (0→1)
export function lerp(a, b, t) {
  return a + (b - a) * t
}
