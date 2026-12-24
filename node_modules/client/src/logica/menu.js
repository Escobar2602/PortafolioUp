import { ref, onMounted, onUnmounted } from 'vue'

export const opciones = [
  { id: 'inicio', texto: 'Inicio', icono: 'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10' },
  { id: 'skills', texto: 'Skills', icono: 'M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z' },
  { id: 'proyectos', texto: 'Portafolio', icono: 'M3 5h18v14H3zM10 9l5 3-5 3z' },
  { id: 'ia', texto: 'IA', icono: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4' },
  { id: 'experiencia', texto: 'Experiencia', icono: 'M3 8h18v12H3zM9 8V4h6v4' },
  { id: 'estudios', texto: 'Estudios', icono: 'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5' },
  { id: 'contacto', texto: 'Contacto', icono: 'M4 4h16v12H9l-5 4z' }
]

// Marca en el menú la sección que se está viendo
export function usarMenu() {
  const activa = ref('inicio')

  function revisar() {
    const alFinal = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
    const vistas = opciones.filter((o) => {
      const el = document.getElementById(o.id)
      return el && el.getBoundingClientRect().top <= innerHeight * 0.4
    })
    activa.value = (alFinal ? opciones.at(-1) : vistas.at(-1) ?? opciones[0]).id
  }

  const subir = () => scrollTo({ top: 0, behavior: 'smooth' })

  onMounted(() => addEventListener('scroll', revisar, { passive: true }))
  onUnmounted(() => removeEventListener('scroll', revisar))

  return { opciones, activa, subir }
}
