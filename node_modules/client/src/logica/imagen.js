import { ref } from 'vue'

// Si la imagen no carga, la tarjeta muestra la inicial del proyecto
export function usarImagen() {
  const fallo = ref(false)
  return { fallo }
}
