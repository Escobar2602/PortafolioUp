<script setup>
defineProps({ habilidades: { type: Array, required: true } })
</script>

<template>
  <!-- Dos copias seguidas: al recorrer la primera, la animación reinicia sin salto -->
  <div class="cinta group mt-6 flex overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] motion-reduce:[mask-image:none]">
    <ul
      v-for="copia in 2"
      :key="copia"
      :aria-hidden="copia === 2"
      class="animate-desplazar flex shrink-0 gap-4 pr-4 group-hover:[animation-play-state:paused] motion-reduce:shrink motion-reduce:flex-wrap"
      :class="{ 'motion-reduce:hidden': copia === 2 }"
    >
      <li
        v-for="(h, i) in habilidades"
        :key="h"
        class="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 px-6 py-4 font-semibold whitespace-nowrap transition-colors hover:border-violet-500"
      >
        <span class="size-2.5 rounded-full" :class="i % 2 ? 'bg-cyan-400' : 'bg-violet-500'"></span>
        {{ h }}
      </li>
    </ul>
  </div>
</template>
