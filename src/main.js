// main.js
import './assets/main.css'
import './assets/fonts.css'

import { createApp } from 'vue'
import App from './App.vue'

// ---------------- Vuetify ----------------
import 'vuetify/styles'                     // استایل‌های اصلی
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// آیکون‌ها
import '@mdi/font/css/materialdesignicons.css'
// -----------------------------------------

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'dark' // تم پیش‌فرض
  }
})

createApp(App)
  .use(vuetify)
  .mount('#app')
