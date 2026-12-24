<script setup>
import { usarEscritura } from '../logica/escritura.js'

const props = defineProps({ perfil: { type: Object, required: true } })
const { texto } = usarEscritura(props.perfil.roles)
</script>

<template>
  <header id="inicio" class="flex min-h-[85vh] flex-col-reverse items-center justify-center gap-12 py-16 md:flex-row md:justify-between">
    <div class="animate-entrar text-center md:text-left">
      <p class="text-slate-400">Hola, soy</p>
      <h1 class="mt-2 bg-gradient-to-r from-white via-emerald-200 to-sky-400 bg-clip-text text-4xl font-extrabold text-transparent sm:text-6xl">
        {{ perfil.nombre }}
      </h1>
      <p class="mt-3 min-h-14 text-lg font-medium text-emerald-400">
        {{ texto }}<span class="animate-pulse">|</span>
      </p>
      <p class="mt-2 max-w-xl text-slate-300">{{ perfil.presentacion }}</p>
      <p class="mt-3 text-sm text-slate-500">{{ perfil.ciudad }}</p>

      <div class="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
        <a href="#proyectos" class="rounded-lg bg-emerald-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/40">
          Ver proyectos
        </a>
        <a :href="`mailto:${perfil.correo}`" class="rounded-lg border border-slate-700 px-5 py-2.5 transition hover:scale-105 hover:border-emerald-400">
          Contáctame
        </a>
        <a v-if="perfil.github" :href="perfil.github" target="_blank" rel="noopener" class="hover:text-emerald-400">GitHub</a>
        <a v-if="perfil.linkedin" :href="perfil.linkedin" target="_blank" rel="noopener" class="hover:text-emerald-400">LinkedIn</a>
      </div>
      <p class="mt-4 text-sm text-slate-400">{{ perfil.correo }}</p>
      <a v-if="perfil.telefono" :href="perfil.whatsapp" target="_blank" rel="noopener" class="mt-1 inline-block text-sm text-slate-400 hover:text-emerald-400">WhatsApp: {{ perfil.telefono }}</a>
    </div>

    <div class="animate-flotar shrink-0">
      <div class="relative size-80 overflow-hidden rounded-full sm:size-[26rem]">
        <!-- Texto en círculo que gira alrededor de la foto -->
        <svg viewBox="0 0 300 300" class="animate-anillo absolute inset-0 size-full" aria-hidden="true">
          <path id="circulo" fill="none" d="M150 150m-137 0a137 137 0 1 1 274 0a137 137 0 1 1-274 0" />
          <text class="fill-emerald-300 text-[15px] font-bold">
            <textPath href="#circulo" textLength="858" lengthAdjust="spacing">{{ perfil.anillo }}</textPath>
          </text>
        </svg>
        <img :src="perfil.foto" :alt="`Foto de ${perfil.nombre}`" class="absolute inset-[11%] size-[78%] rounded-full object-cover shadow-2xl shadow-sky-500/30" />
      </div>
    </div>
  </header>
</template>
