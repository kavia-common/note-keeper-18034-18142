/**
 * App entrypoint: mounts Vue app with Pinia and Router.
 * Styles: global main.css sets light theme and layout resets.
 */
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
