<script setup>
defineProps({
  experiencia: { type: Array, required: true },
  estudios: { type: Array, required: true },
  cursos: { type: Array, required: true }
})
</script>

<template>
  <section id="experiencia" class="py-16">
    <h2 v-aparecer class="text-3xl font-bold">Experiencia</h2>
    <ol class="mt-8 space-y-6 border-l border-emerald-400/40 pl-6">
      <li v-for="(e, i) in experiencia" :key="e.lugar" v-aparecer="i * 100" class="relative">
        <span class="absolute top-6 -left-[31px] size-3 rounded-full bg-emerald-400 shadow-[0_0_12px] shadow-emerald-400"></span>
        <div class="rounded-xl border border-slate-800 bg-slate-900/80 p-5 transition hover:border-emerald-400">
          <h3 class="font-semibold">{{ e.cargo }}</h3>
          <p class="text-sm text-emerald-300">{{ e.lugar }}<span v-if="e.fecha"> · {{ e.fecha }}</span></p>
          <p class="mt-2 text-sm text-slate-400">{{ e.detalle }}</p>
        </div>
      </li>
    </ol>

    <div id="estudios" class="mt-16 grid gap-10 md:grid-cols-2">
      <div v-aparecer>
        <h2 class="text-2xl font-bold">Estudios</h2>
        <ul class="mt-4 space-y-3">
          <li v-for="e in estudios" :key="e.titulo" class="rounded-xl bg-slate-900/80 p-4">
            <p class="font-medium">{{ e.titulo }}</p>
            <p class="text-sm text-slate-400">{{ e.lugar }} · {{ e.fecha }}</p>
          </li>
        </ul>
      </div>
      <div v-aparecer="150">
        <h2 class="text-2xl font-bold">Cursos</h2>
        <ul class="mt-4 space-y-3">
          <li v-for="c in cursos" :key="c" class="rounded-xl bg-slate-900/80 p-4 text-sm text-slate-300">{{ c }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
