export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/image',
    '@vueuse/nuxt'
  ],
  devtools: {
    enabled: false
  },
  app: {
    head: {
      link: [
        {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: '/fonts/nunito-latin-wght-normal.woff2',
          crossorigin: 'anonymous'
        }
      ],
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
  nitro: {
    prerender: {
      crawlLinks: false,
      routes: ['/']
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
