export default defineNuxtConfig({
  // 1. Ensure the module is here
  modules: ['@nuxt/ui',
           '@pinia/nuxt'],

  // 2. This is CRITICAL for Nuxt 4 behavior
  future: {
    compatibilityVersion: 4
  },

  // 3. Point directly to your global CSS
  css: ['~/assets/css/main.css'],

  // 4. Standard UI configuration
  ui: {
    fonts: true
  },

  devtools: { enabled: true }
})