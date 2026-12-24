import { ref, onMounted, onUnmounted } from 'vue'

export function usarParticulas() {
  const lienzo = ref(null)
  const raton = { x: -999, y: -999 }
  let ctx, puntos, cuadro

  const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches

  function iniciar() {
    const c = lienzo.value
    c.width = innerWidth
    c.height = innerHeight
    const total = Math.min(160, Math.floor((c.width * c.height) / 11000))
    puntos = Array.from({ length: total }, () => ({
      x: Math.random() * c.width,
      y: Math.random() * c.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 1.8 + 0.6
    }))
    cancelAnimationFrame(cuadro)
    dibujar()
  }

  function linea(a, b, maximo) {
    const d = Math.hypot(a.x - b.x, a.y - b.y)
    if (d > maximo) return
    ctx.strokeStyle = `rgba(52, 211, 153, ${0.35 * (1 - d / maximo)})`
    ctx.beginPath()
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(b.x, b.y)
    ctx.stroke()
  }

  function dibujar() {
    const { width, height } = lienzo.value
    ctx.clearRect(0, 0, width, height)

    puntos.forEach((p, i) => {
      p.x = (p.x + p.vx + width) % width
      p.y = (p.y + p.vy + height) % height
      ctx.fillStyle = 'rgba(110, 231, 183, 0.8)'
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fill()
      for (let j = i + 1; j < puntos.length; j++) linea(p, puntos[j], 120)
      linea(p, raton, 180)
    })

    if (!quieto()) cuadro = requestAnimationFrame(dibujar)
  }

  const mover = (e) => Object.assign(raton, { x: e.clientX, y: e.clientY })

  onMounted(() => {
    ctx = lienzo.value.getContext('2d')
    iniciar()
    addEventListener('resize', iniciar)
    addEventListener('pointermove', mover)
  })

  onUnmounted(() => {
    cancelAnimationFrame(cuadro)
    removeEventListener('resize', iniciar)
    removeEventListener('pointermove', mover)
  })

  return { lienzo }
}
