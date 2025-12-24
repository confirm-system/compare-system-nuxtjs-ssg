// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  // SSG専用設定
  ssr: false,
  nitro: {
    prerender: {
      // SSG時にプリレンダリングするルート
      routes: [
        '/',
        '/login',
        '/register',
        '/profile',
      ],
    },
  },
  devServer: {
    port: process.env.PORT ? parseInt(process.env.PORT) : 3007,
    host: '0.0.0.0', // Dockerコンテナ内で動作するため
  },
  app: {
    baseURL: '/nuxt-ssg',
    head: {
      title: 'Nuxt.js Frontend (SSG)',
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
