import { ref, computed, onMounted } from 'vue'

export function usarPortafolio() {
  const datos = ref(null)
  const error = ref('')
  const filtro = ref('Todos')
  const anio = new Date().getFullYear()

  const filtros = computed(() => [
    'Todos',
    ...new Set(datos.value?.proyectos.flatMap((p) => p.tecnologias))
  ])

  const visibles = computed(() =>
    (datos.value?.proyectos ?? []).filter(
      (p) => filtro.value === 'Todos' || p.tecnologias.includes(filtro.value)
    )
  )

  onMounted(async () => {
    try {
      const res = await fetch('/api/portafolio')
      if (!res.ok) throw new Error()
      datos.value = await res.json()
      document.title = `${datos.value.perfil.nombre} | Portafolio`
    } catch {
      error.value = 'No se pudo cargar el portafolio. Revisa que el servidor esté encendido.'
    }
  })

  return { datos, error, filtro, filtros, visibles, anio }
}
