// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  extends: [
    './infrastructure/i18n',
    './infrastructure/vitest',
  ],

  modules:['@nuxtjs/color-mode'],

  experimental:{ typedPages: true },

  compatibilityDate: '2026-01-15',
  devtools: { enabled: true }
})
