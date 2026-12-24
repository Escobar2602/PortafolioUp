<script setup>
import { usarMenu } from '../logica/menu.js'

const { opciones, activa, subir } = usarMenu()
</script>

<template>
  <!-- Pantallas grandes: columna a la izquierda. Pequeñas: barra abajo -->
  <nav aria-label="Secciones" class="fixed inset-x-2 bottom-2 z-20 flex justify-between gap-1 overflow-x-auto rounded-3xl border border-white/10 bg-neutral-950/90 p-2 backdrop-blur xl:inset-x-auto xl:top-1/2 xl:bottom-auto xl:left-4 xl:w-24 xl:-translate-y-1/2 xl:flex-col xl:rounded-[2rem]">
    <a
      v-for="o in opciones"
      :key="o.id"
      :href="`#${o.id}`"
      :aria-current="activa === o.id ? 'true' : undefined"
      class="flex flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2.5 text-[11px] font-semibold transition duration-300"
      :class="activa === o.id ? 'bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/40' : 'text-slate-300 hover:bg-white/10'"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" class="size-5" aria-hidden="true">
        <path :d="o.icono" />
      </svg>
      <span class="max-sm:sr-only">{{ o.texto }}</span>
    </a>

    <button type="button" class="flex flex-1 cursor-pointer flex-col items-center gap-1 rounded-2xl px-2 py-2.5 text-[11px] font-semibold text-slate-300 hover:bg-white/10" @click="subir">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" class="size-5" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
      <span class="max-sm:sr-only">Subir</span>
    </button>
  </nav>
</template>
