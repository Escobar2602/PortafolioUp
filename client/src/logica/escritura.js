import { ref, onMounted, onUnmounted } from 'vue'

// Efecto de máquina de escribir para los roles
export function usarEscritura(frases) {
  const texto = ref(frases[0])
  let indice = 0
  let borrando = true
  let reloj

  function paso() {
    const frase = frases[indice]
    texto.value = frase.slice(0, texto.value.length + (borrando ? -1 : 1))
    let espera = borrando ? 35 : 70

    if (!borrando && texto.value === frase) {
      borrando = true
      espera = 1800
    } else if (borrando && texto.value === '') {
      borrando = false
      indice = (indice + 1) % frases.length
    }
    reloj = setTimeout(paso, espera)
  }

  onMounted(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) reloj = setTimeout(paso, 2000)
  })
  onUnmounted(() => clearTimeout(reloj))

  return { texto }
}
