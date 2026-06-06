import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '../styles/main.css'
import App from '../App.vue'
import router from './router'
import { installElementPlus } from './plugins/element-plus'
import { installReveal } from '../utils/reveal'

export function bootstrap() {
  const app = createApp(App)
  app.use(createPinia()).use(router)
  installElementPlus(app)
  installReveal(app)
  app.mount('#app')
}
