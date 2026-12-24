<script setup>
import { usarPortafolio } from './logica/portafolio.js'
import FondoParticulas from './components/FondoParticulas.vue'
import Presentacion from './components/Presentacion.vue'
import TarjetaProyecto from './components/TarjetaProyecto.vue'
import CintaHabilidades from './components/CintaHabilidades.vue'
import MenuLateral from './components/MenuLateral.vue'
import SeccionIA from './components/SeccionIA.vue'
import Trayectoria from './components/Trayectoria.vue'

const { datos, error, filtro, filtros, visibles, anio } = usarPortafolio()
</script>

<template>
  <FondoParticulas />

  <p v-if="error" class="p-10 text-center text-red-400">{{ error }}</p>
  <p v-else-if="!datos" class="p-10 text-center text-slate-400">Cargando...</p>

  <main v-else class="mx-auto max-w-5xl px-5 pb-24 xl:pb-0">
    <MenuLateral />
    <Presentacion :perfil="datos.perfil" />

    <section id="skills" v-aparecer class="py-8">
      <h2 class="text-2xl font-bold">Habilidades</h2>
      <CintaHabilidades :habilidades="datos.perfil.habilidades" />
    </section>

    <section id="proyectos" class="py-16">
      <h2 v-aparecer class="text-3xl font-bold">Mis proyectos</h2>

      <div class="mt-6 flex flex-wrap gap-2">
        <button
          v-for="f in filtros"
          :key="f"
          type="button"
          :aria-pressed="filtro === f"
          class="cursor-pointer rounded-full border px-4 py-1.5 text-sm transition"
          :class="filtro === f ? 'border-emerald-400 bg-emerald-400 text-slate-950' : 'border-slate-700 hover:border-emerald-400'"
          @click="filtro = f"
        >
          {{ f }}
        </button>
      </div>

      <TransitionGroup
        tag="div"
        class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2"
        enter-active-class="transition duration-500"
        enter-from-class="scale-90 opacity-0"
        move-class="transition duration-500"
      >
        <div v-for="(p, i) in visibles" :key="p.id" class="flex">
          <TarjetaProyecto v-aparecer="i * 120" :proyecto="p" class="w-full" />
        </div>
      </TransitionGroup>
    </section>

    <SeccionIA :ia="datos.ia" />

    <Trayectoria :experiencia="datos.experiencia" :estudios="datos.estudios" :cursos="datos.cursos" />

    <section id="contacto" v-aparecer class="py-16 text-center">
      <h2 class="text-3xl font-bold">¿Trabajamos juntos?</h2>
      <a :href="`mailto:${datos.perfil.correo}`" class="mt-6 inline-block rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:scale-105">
        {{ datos.perfil.correo }}
      </a>
      <p v-if="datos.perfil.telefono" class="mt-4">
        <a :href="datos.perfil.whatsapp" target="_blank" rel="noopener" class="text-slate-300 hover:text-emerald-400">WhatsApp: {{ datos.perfil.telefono }}</a>
      </p>
    </section>

    <footer class="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
      © {{ anio }} {{ datos.perfil.nombre }}
    </footer>
  </main>
</template>
