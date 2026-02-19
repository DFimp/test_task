import { fileURLToPath, URL } from 'node:url'

const srcDir = fileURLToPath(new URL('.', import.meta.url))

export default defineNuxtConfig({
  ssr: false,

  modules: ['@pinia/nuxt', '@pinia-plugin-persistedstate/nuxt'],

  css: ['~/assets/styles/main.scss'],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: [
            `@use "${srcDir.replace(/\\/g, '/')}assets/styles/_variables.scss" as *;`,
            `@use "${srcDir.replace(/\\/g, '/')}assets/styles/_mixins.scss" as *;`,
          ].join('\n'),
        },
      },
    },
  },

  typescript: {
    strict: true,
  },
})
