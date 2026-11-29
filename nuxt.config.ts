// https://nuxt.com/docs/api/configuration/nuxt-config
// https://favicon.im/da/blog/add-favicon-to-nuxt3-project
// Todo: Fix Sentry Source Maps Uploading
import tailwindcss from '@tailwindcss/vite'

const enableSourceMaps = process.env.NUXT_ENABLE_SOURCEMAPS === 'true'
const nitroPreset =
  process.env.NITRO_PRESET || (process.env.VERCEL ? 'vercel' : 'node-server')
export default defineNuxtConfig({
  debug: false,
  devtools: { enabled: process.env.NODE_ENV === 'development' },
  ui: {
    fonts: false,
  },

  modules: [
    // Performance and optimization modules first
    //'nuxt-booster',
    // Core functionality modules
    //'nuxt-i18n-micro',
    // Content and UI modules
    // UI framework - load after content modules
    // External service integrations
    '@nuxt/ui', // Map modules
    '@vueuse/nuxt',
    '@nuxtjs/mdc',
    '@nuxt/content',
    '@nuxt/image',
    '@nuxtjs/supabase',
    'nuxt-api-party',
    'nuxt-umami',
    '@nuxtjs/leaflet',
    // '@nuxt/scripts',
    '@compodium/nuxt',
    '@vercel/speed-insights/nuxt',
    '@sentry/nuxt/module', // PWA should be last to wrap everything
    '@nuxtjs/partytown',
    '@nuxtjs/plausible',
    '@vite-pwa/nuxt',
    'nuxt-studio',
    '@nuxt/test-utils/module',
    '@nuxt/devtools',
    '@nuxt/hints',
    '@nuxt/fonts',
  ],
  fonts: {
    provider: 'local',
    families: [
      {
        name: 'Nunito Sans',
        src: '/fonts/nunito-sans-latin-ext-wght-normal.woff2',
        weight: '200 1000',
        style: 'normal',
        display: 'swap',
        unicodeRange:
          'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
      },
      {
        name: 'Nunito Sans',
        src: '/fonts/nunito-sans-latin-wght-normal.woff2',
        weight: '200 1000',
        style: 'normal',
        display: 'swap',
        unicodeRange:
          'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
      },
      {
        name: 'Nunito Sans',
        src: '/fonts/nunito-sans-latin-ext-wght-italic.woff2',
        weight: '200 1000',
        style: 'italic',
        display: 'swap',
        unicodeRange:
          'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF',
      },
      {
        name: 'Nunito Sans',
        src: '/fonts/nunito-sans-latin-wght-italic.woff2',
        weight: '200 1000',
        style: 'italic',
        display: 'swap',
        unicodeRange:
          'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
      },
      {
        name: 'Permanent Marker',
        src: '/fonts/permanent-marker-latin-400-normal.woff2',
        weight: '400',
        style: 'normal',
        display: 'swap',
        unicodeRange:
          'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
      },
    ],
  },
  plausible: {
    apiHost: 'https://plausible.deploycentral.xyz',
    proxy: true,
    // Prevent tracking on localhost
    ignoredHostnames: ['localhost'],
    autoOutboundTracking: true,
    fileDownloads: true,
    formSubmissions: true,
  },
  // scripts: {
  //   registry: {
  //     plausibleAnalytics: {
  //       domain: 'paget.dk',
  //       endpoint: 'https://plausible.deploycentral.xyz/api/event',
  //       scriptInput: {
  //         src: 'https://plausible.deploycentral.xyz/js/script.js',
  //       },
  //       partytown: true,
  //       trigger: 'onNuxtReady',
  //     },
  //   },
  // },
  // ssr: false,
  // routeRules: {
  //   '/map': { ssr: false },
  // },
  // appwrite: {
  //   /* module options */
  // },
  studio: {
    dev: false,
    repository: {
      provider: 'github', // 'github' or 'gitlab'
      owner: 'marcpaget',
      repo: 'pagetdk-nuxt-v2',
      branch: 'main',
    },
    git: {
      commit: {
        // Prefix to prepend (include trailing colon for conventional format)
        messagePrefix: 'content:', // e.g. 'docs:', 'feat:', 'chore:'
      },
    },
  },
  runtimeConfig: {
    restCountriesApiToken: process.env.REST_COUNTRIES_API_TOKEN || '',
    tmdbToken: process.env.TMDB_TOKEN,
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || '',
      supabase: {
        url: process.env.NUXT_PUBLIC_SUPABASE_URL,
        key: process.env.NUXT_PUBLIC_SUPABASE_KEY,
      },
    },
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: {
        lang: 'en',
      },
      title: 'Paget.dk',
      meta: [
        { charset: 'utf-8' },
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover',
        },
        {
          name: 'description',
          content: 'Explore our projects, tools, and services',
        },
        { name: 'theme-color', content: '#ffffff' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
        { name: 'apple-mobile-web-app-title', content: 'Paget' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },
  umami: {
    id: process.env.UMAMI_ID,
    host: process.env.UMAMI_HOST,
    autoTrack: true,
    // proxy: 'cloak',
    // useDirective: true,
    ignoreLocalhost: true,
    // excludeQueryParams: false,
    // domains: ['cool-site.app', 'my-space.site'],
    // customEndpoint: '/my-custom-endpoint',
    // enabled: false,
    logErrors: true,
    // tag: 'website-variation-123',
  },

  supabase: {
    url: process.env.NUXT_PUBLIC_SUPABASE_URL,
    key: process.env.NUXT_PUBLIC_SUPABASE_KEY,
    redirect: false,
    redirectOptions: {
      login: '/login',
      callback: '/confirm',
      include: undefined,
      exclude: [],
      saveRedirectToCookie: true,
    },
  },

  image: {
    cloudinary: {
      baseURL:
        'https://res.cloudinary.com/selfhostingninja/image/upload/v1733716709/NyPagetDkNuxt',
    },
    // Added by nuxt-booster
    screens: {
      default: 320,
      xxs: 480,
      sm: 768,
      md: 996,
      lg: 1200,
      xl: 1367,
      xxl: 1600,
      '4k': 1921,
    },

    domains: ['img.youtube.com', 'i.vimeocdn.com'],

    alias: {
      youtube: 'https://img.youtube.com',
      vimeo: 'https://i.vimeocdn.com',
    },
  },

  apiParty: {
    endpoints: {
      restCountriesApi: {
        url: 'https://api.restcountries.com/',
        headers: {
          Authorization: `Bearer ${process.env.REST_COUNTRIES_API_TOKEN}`,
        },
      },
    },
  },
  vite: {
    optimizeDeps: {
      include: ['@plausible-analytics/tracker', 'web-haptics/vue'],
    },
    build: {
      chunkSizeWarningLimit: 1500, // Increased for icon/map libraries
      sourcemap: enableSourceMaps,
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      },
    },
    plugins: [tailwindcss()],
  },

  nitro: {
    preset: nitroPreset,
  },

  sourcemap: {
    client: enableSourceMaps,
    server: enableSourceMaps,
  },

  sentry: {
    sourcemaps: {
      disable: !enableSourceMaps,
    },
    errorHandler(error) {
      console.warn('[Sentry sourcemaps]', error.message)
    },
    org: 'marc-paget',
    project: 'pagetdk-nuxtui',
  },

  content: {
    build: {
      markdown: {
        toc: {
          depth: 3, // include h3 headings
        },
      },
    },
  },
  compatibilityDate: '2025-10-20',

  hooks: {
    'vite:extendConfig'(config) {
      // Nuxt still supplies the legacy option; preserve its value using Vite's current API.
      if (config.css?.devSourcemap !== undefined) {
        config.dev ??= {}
        if (typeof config.dev.sourcemap !== 'boolean') {
          config.dev.sourcemap ??= {}
          config.dev.sourcemap.css ??= config.css.devSourcemap
        }
        delete config.css.devSourcemap
      }
    },
    'pwa:beforeBuildServiceWorker'(options) {
      // Include optional prerender payloads in the main glob so SSR builds need no payload files.
      const patterns = options.generateSW.globPatterns ?? []
      if (patterns.includes('**/_payload.json')) {
        options.generateSW.globPatterns = patterns.filter(
          (pattern) => pattern !== '**/_payload.json',
        )
        options.generateSW.globPatterns[0] =
          '**/{*.{js,css,html,png,svg,ico,woff2},_payload.json}'
      }
    },
  },

  // PWA Configuration
  pwa: {
    registerType: 'prompt',
    maximumFileSizeToCacheInBytes: 20 * 1024 * 1024,
    generateSW: {
      // SSR pages are served by Nitro, not included in the precache manifest.
      navigateFallback: null,
      globPatterns: ['**/*.{js,css,html,png,svg,ico,woff2}'],
      cleanupOutdatedCaches: true,
      runtimeCaching: [
        {
          urlPattern: /^https:\/\/api\.maptiler\.com\/.*/i,
          handler: 'CacheFirst',
          options: {
            cacheName: 'maptiler-cache',
            expiration: {
              maxEntries: 10,
              maxAgeSeconds: 60 * 60 * 24 * 7, // 7 days
            },
            cacheableResponse: {
              statuses: [0, 200],
            },
          },
        },
        {
          urlPattern: /^https:\/\/res\.cloudinary\.com\/.*/i,
          handler: 'CacheFirst',
          options: {
            cacheName: 'cloudinary-images',
            expiration: {
              maxEntries: 50,
              maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
            },
            cacheableResponse: {
              statuses: [0, 200],
            },
          },
        },
      ],
    },
    manifest: {
      name: 'Paget.dk',
      short_name: 'Paget',
      description: 'Explore our projects, tools, and services',
      theme_color: '#ffffff',
      background_color: '#ffffff',
      display: 'standalone',
      orientation: 'portrait',
      scope: '/',
      start_url: '/',
      icons: [
        {
          src: '/pwa-64x64.png',
          sizes: '64x64',
          type: 'image/png',
        },
        {
          src: '/pwa-192x192.png',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          src: '/pwa-512x512.png',
          sizes: '512x512',
          type: 'image/png',
        },
        {
          src: '/maskable-icon-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
    },
    devOptions: {
      enabled: true,
      suppressWarnings: true,
      type: 'module',
    },
  },
  // Booster configuration to prevent UI conflicts
  // booster: {
  //   detection: {
  //     performance: true,
  //     browserSupport: true
  //   },
  //   performanceMetrics: {
  //     device: {
  //       hardwareConcurrency: { min: 2, max: 48 },
  //       deviceMemory: { min: 2 }
  //     },
  //     timing: {
  //       fcp: 800,
  //       dcl: 1200
  //     }
  //   },
  //   targetFormats: ['webp', 'avif', 'jpg|jpeg|png|gif'],
  //   lazyOffset: {
  //     component: '0%',
  //     asset: '0%'
  //   }
  // },
  // booster: {
  //   detection: {
  //     performance: true,
  //     browserSupport: true
  //   },
  //   performanceMetrics: {
  //     device: {
  //       hardwareConcurrency: { min: 2, max: 48 },
  //       deviceMemory: { min: 2 }
  //     },
  //     timing: {
  //       fcp: 800,
  //       dcl: 1200
  //     }
  //   },
  //   fonts: [{
  //     family: 'Font A',
  //     locals: ['Font A'],
  //     fallback: ['Arial', 'sans-serif'],
  //     variances: [
  //       {
  //         style: 'normal',
  //         weight: 400,
  //         sources: [
  //           { src: '@/assets/fonts/font-a-regular.woff', type:'woff' },
  //           { src: '@/assets/fonts/font-a-regular.woff2', type:'woff2' }
  //         ]
  //       }, {
  //         style: 'italic',
  //         weight: 400,
  //         sources: [
  //           { src: '@/assets/fonts/font-a-regularItalic.woff', type:'woff' },
  //           { src: '@/assets/fonts/font-a-regularItalic.woff2', type:'woff2' }
  //         ]
  //       }, {
  //         style: 'normal',
  //         weight: 700,
  //         sources: [
  //           { src: '@/assets/fonts/font-a-700.woff', type:'woff' },
  //           { src: '@/assets/fonts/font-a-700.woff2', type:'woff2' }
  //         ]
  //       }
  //     ]
  //   }],
  //   targetFormats: ['webp', 'avif', 'jpg|jpeg|png|gif'],
  //   componentAutoImport: true,
  //   componentPrefix: undefined,
  //   /**
  //    IntersectionObserver rootMargin for Compoennts and Assets
  //
  //   lazyOffset: {
  //     component: '0%',
  //     asset: '0%'
  //   }
  // },
})
