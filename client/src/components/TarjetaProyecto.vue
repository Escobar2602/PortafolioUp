<script setup>
import { usarImagen } from '../logica/imagen.js'

defineProps({ proyecto: { type: Object, required: true } })

const { fallo } = usarImagen()
</script>

<template>
  <article class="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition hover:-translate-y-1 hover:border-emerald-400">
    <img v-if="proyecto.imagen && !fallo" :src="proyecto.imagen" :alt="proyecto.titulo" class="aspect-[2/1] w-full object-cover object-top" @error="fallo = true" />
    <div v-else class="flex aspect-[2/1] items-center justify-center bg-gradient-to-br from-emerald-500/30 to-sky-500/30 text-5xl font-bold">
      {{ proyecto.titulo.charAt(0) }}
    </div>

    <div class="flex flex-1 flex-col p-5">
      <h3 class="text-lg font-semibold">{{ proyecto.titulo }}</h3>
      <p class="mt-2 flex-1 text-sm text-slate-400">{{ proyecto.descripcion }}</p>

      <ul class="mt-4 flex flex-wrap gap-2">
        <li v-for="t in proyecto.tecnologias" :key="t" class="rounded bg-slate-800 px-2 py-0.5 text-xs text-emerald-300">
          {{ t }}
        </li>
      </ul>

      <div v-if="proyecto.demo || proyecto.codigo || proyecto.detalle" class="mt-4 flex gap-4 text-sm font-medium">
        <a v-if="proyecto.demo" :href="proyecto.demo" target="_blank" rel="noopener" class="hover:text-emerald-400">Ver demo</a>
        <a v-if="proyecto.codigo" :href="proyecto.codigo" target="_blank" rel="noopener" class="hover:text-emerald-400">Código</a>
        <a v-if="proyecto.detalle" :href="proyecto.detalle" target="_blank" rel="noopener" class="hover:text-emerald-400">

        </a>
      </div>
    </div>
  </article>
</template>
