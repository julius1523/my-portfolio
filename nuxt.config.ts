export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@vueuse/nuxt',
    '@vercel/analytics'
  ],
  devtools: {
    enabled: false
  },
  app: {
    head: {
      script: [
        {
          innerHTML: 'document.documentElement.dataset.section = location.hash.slice(1) || "home"'
        }
      ]
    }
  },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: { apiBase: 'http://localhost:8000/api/public', web3formsKey: '' }
  },
  compatibilityDate: '2026-06-30',
  vite: {
    optimizeDeps: {
      include: [
        'gsap',
        'zod'
      ]
    }
  },
  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },
  icon: {
    customCollections: [{
      prefix: 'custom',
      dir: './app/assets/icons'
    }]
  }
})
