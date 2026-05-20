import { createApp } from 'vue'
import router from './router'
import App from './App.vue'
import './theme.css'
import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const app = createApp(App)

gsap.registerPlugin(CustomEase, SplitText, ScrollTrigger)

app.use(router)
app.mount('#app')
