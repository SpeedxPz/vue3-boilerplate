/**
 * Application entry point.
 *
 * Bootstraps Vue 3 with:
 * - Pinia (state management)
 * - Vue Router 4 (routing)
 * - Global styles (Tailwind CSS)
 */

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
