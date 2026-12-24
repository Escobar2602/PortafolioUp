<script setup>
defineProps({ ia: { type: Object, required: true } })
</script>

<template>
  <section id="ia" class="py-16">
    <h2 v-aparecer class="text-3xl font-bold">{{ ia.titulo }}</h2>
    <p v-aparecer class="mt-4 max-w-2xl text-slate-300">{{ ia.texto }}</p>

    <div class="mt-8 grid gap-5 sm:grid-cols-3">
      <div v-for="(t, i) in ia.tarjetas" :key="t.nombre" v-aparecer="i * 120" class="flex">
        <article class="w-full rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition hover:-translate-y-1 hover:border-violet-500 hover:shadow-lg hover:shadow-violet-500/20">
          <h3 class="flex items-center gap-3 font-semibold">
            <span class="size-2.5 animate-pulse rounded-full bg-cyan-400"></span>
            {{ t.nombre }}
          </h3>
          <p class="mt-3 text-sm text-slate-400">{{ t.detalle }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
