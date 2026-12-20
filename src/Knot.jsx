import { useEffect, useRef, useState } from 'react'

const { sin, cos, PI } = Math
// Trace a trefoil and build a circular cross-section normal to each tangent.
function curve(t) {
  const r = 1 + 0.41 * cos(3 * t)
  return [r * cos(2 * t), r * sin(2 * t), 0.55 * sin(3 * t)]
}

function makeTube() {
  return Array.from({ length: 270 }, (_, i) => {
    const t = i * 2 * PI / 270
    const center = curve(t)
    const tangent = curve(t + 0.001).map((v, k) => v - center[k])
    const [x, y, z] = tangent.map(v => v / Math.hypot(...tangent))
    const h = Math.hypot(x, y)
    const normal = [-y / h, x / h, 0]
    const binormal = [-z * x / h, -z * y / h, h]
    const rim = Array.from({ length: 36 }, (_, j) => {
      const a = j * PI / 18
      return center.map((v, k) => v + 0.31 * (normal[k] * cos(a) + binormal[k] * sin(a)))
    })
    return { center, rim, hue: 224 + 44 * sin(2 * t + 0.5), i }
  })
}

export default function Knot() {
  const canvas = useRef(null)
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const rotation = useRef({ x: -0.33, y: 0.22 })
  useEffect(() => {
    const el = canvas.current
    const ctx = el.getContext('2d')
    if (!ctx) return
    const tube = makeTube()
    let frame, previous = 0, drag
    const angles = rotation.current
    function draw() {
      const size = el.width
      ctx.setTransform(size / 4, 0, 0, size / 4, size / 2, size / 2)
      ctx.clearRect(-2, -2, 4, 4)
      ctx.rotate(-0.41)
      const cx = cos(angles.x), sx = sin(angles.x), cy = cos(angles.y), sy = sin(angles.y)
      function rotate([x, y, z]) {
        const depth = z * cy - x * sy
        return [x * cy + z * sy, y * cx - depth * sx, y * sx + depth * cx]
      }
      // Paint distant slices first so near loops occlude the far side.
      for (const ring of tube) ring.depth = rotate(ring.center)[2]
      tube.sort((a, b) => a.depth - b.depth)
      for (const { rim, hue, depth, i } of tube) {
        ctx.beginPath()
        for (const point of rim) {
          const [x, y, z] = rotate(point)
          const scale = 7 / (7 - z)
          ctx.lineTo(x * scale, y * scale)
        }
        ctx.closePath()
        ctx.fillStyle = 'rgba(6,12,31,.16)'
        ctx.fill()
        ctx.strokeStyle = `hsl(${hue} 100% ${60 + depth * 14}% / ${0.72 + depth * 0.15})`
        ctx.lineWidth = i % 9 === 0 ? 0.012 : 0.006
        ctx.stroke()
      }
    }
    function tick(now) {
      if (now - previous >= 32 && !drag) {
        angles.y += Math.min(now - previous, 60) * 0.00023
        previous = now
        draw()
      }
      frame = requestAnimationFrame(tick)
    }
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !paused) frame = requestAnimationFrame(tick)
    })
    visibility.observe(el)
    const resize = new ResizeObserver(() => {
      el.width = el.height = Math.min(1100, el.clientWidth * devicePixelRatio)
      draw()
    })
    resize.observe(el)
    el.onpointerdown = e => {
      el.setPointerCapture(e.pointerId)
      drag = e
    }
    el.onpointermove = e => {
      if (!drag || drag.pointerId !== e.pointerId) return
      angles.y += (e.clientX - drag.clientX) * 0.01
      angles.x += (e.clientY - drag.clientY) * 0.01
      drag = e
      draw()
    }
    el.onlostpointercapture = () => { drag = null }
    return () => {
      visibility.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      el.onpointerdown = el.onpointermove = el.onlostpointercapture = null
    }
  }, [paused])
  return (
    <figure className="knot">
      <canvas ref={canvas} aria-label="A three-dimensional trefoil knot drawn with cyan and violet rings" />
      <figcaption>
        <span>Drag to rotate</span>
        <button onClick={() => setPaused(!paused)}>{paused ? '▶ Play' : 'Ⅱ Pause'}</button>
      </figcaption>
    </figure>
  )
}
