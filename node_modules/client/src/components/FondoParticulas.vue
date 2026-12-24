<script setup>
import { usarParticulas } from '../logica/particulas.js'

const { lienzo } = usarParticulas()
</script>

<template>
  <canvas ref="lienzo" aria-hidden="true" class="pointer-events-none fixed inset-0 -z-10"></canvas>
</template>
