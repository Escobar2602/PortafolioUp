// Directiva v-aparecer: anima cada bloque cuando entra en pantalla
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting) return
      e.target.classList.add('visible')
      observador.unobserve(e.target)
    })
  },
  { threshold: 0.15 }
)

export const aparecer = {
  mounted(el, { value = 0 }) {
    el.classList.add('aparecer')
    el.style.animationDelay = `${value}ms`
    observador.observe(el)
  },
  unmounted(el) {
    observador.unobserve(el)
  }
}
