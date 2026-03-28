import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import HomePage from './pages/HomePage.vue'
import './styles.css'

export const createApp = ViteSSG(App, {
  routes: [{ path: '/', component: HomePage }],
})
