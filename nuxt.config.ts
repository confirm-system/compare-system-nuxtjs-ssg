// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  app: {
    head: {
      title: 'Nuxt.js Frontend',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  },
  runtimeConfig: {
    public: {
      apiEchoUrl: process.env.NUXT_PUBLIC_API_ECHO_URL || 'http://localhost/api/echo',
      apiLaravelUrl: process.env.NUXT_PUBLIC_API_LARAVEL_URL || 'http://localhost/api/laravel'
    }
  }
})

