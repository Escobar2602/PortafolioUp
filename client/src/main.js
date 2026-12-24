import { createApp } from 'vue'
import App from './App.vue'
import { aparecer } from './logica/aparecer.js'
import './style.css'

createApp(App).directive('aparecer', aparecer).mount('#app')
