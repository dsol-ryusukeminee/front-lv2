import { fileURLToPath } from 'url'

// https://nuxt.com/docs/api/configuration/nuxt-config
//
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@pinia/nuxt',
  ],

  alias: {
    '@shared': fileURLToPath(new URL('./shared', import.meta.url)),
  },

  runtimeConfig: {
    githubToken: '',

    public: {
    }
  }
})
