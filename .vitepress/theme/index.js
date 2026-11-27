import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import TwentyTwenty from './components/TwentyTwenty.vue'
import Slider from './components/Slider.vue'
import SliderItem from './components/SliderItem.vue'
import HeroNote from './components/HeroNote.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'home-hero-actions-before-actions': () => h(HeroNote)
    })
  },
  enhanceApp({ app }) {
    // Global components used directly in the markdown notes
    app.component('TwentyTwenty', TwentyTwenty)
    app.component('Slider', Slider)
    app.component('SliderItem', SliderItem)
  }
}
