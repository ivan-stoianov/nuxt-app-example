// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@pinia/nuxt'],
  typescript: {
    typeCheck: true,
  },
  runtimeConfig: {
    public: {
        api: {
            baseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || '/',
        }
    },
  },

  ssr: false,

  vite: {
    // If set to true, the server is allowed to respond to requests for any hosts.
    // https://vite.dev/config/server-options#server-allowedhosts
    server: {
        allowedHosts: true
    }
  },
})