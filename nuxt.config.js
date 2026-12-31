// https://nuxt.com/docs/api/configuration/nuxt-config
import getBlogRoutes, { getPageRoutes, getTemplateRoutes, getWorkflowTemplateRoutes } from './utils/getRoutes.js'
import { NOT_FOUND_PRERENDER_ROUTE, applyNotFoundFallback, verifyNotFoundFallback } from './utils/notFoundPrerender.js'
import { STRAPI_URL, APP_URL } from './constants/urls'
import { verifyPrerenderedPages } from './utils/verifyPrerenderedPages.js'
import { verifyHreflang } from './utils/verifyHreflang.js'
import { placeTranslatedPages } from './utils/translatedPages.js'
import { verifyNoRateLimitedRequests } from './utils/fetchWithRetry.js'
import fastBuild from './scripts/build/fastBuild.js'

// Workflow template routes from the API, checked once the build is done.
let requiredWorkflowTemplateRoutes = []

// Vercel sets DEPLOY_ENV to 'production' only for the prod deployment/domain;
// preview/test deploys (plain `vercel`, no --prod) get 'preview' or 'development'.
const isProductionDeploy = process.env?.DEPLOY_ENV !== 'DEVELOPMENT'

export default defineNuxtConfig({
  // Global page headers
  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      title: 'No-Code Online Form Builder - Formester',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'robots',
          content: isProductionDeploy ? 'index, follow' : 'noindex, nofollow',
        },
        { name: 'format-detection', content: 'telephone=no' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192x192.png' },
        // Default per-route canonical lives in app.vue (a static href here
        // would canonicalize every page without its own tag to the homepage).
      ],
      script: [
        {
          src: 'https://affonso.io/js/pixel.min.js',
          defer: true,
          async: true,
          'data-affonso': 'cmgks3gcz001h7prj3pe2h62f',
          'data-cookie_duration': '30'
        }
      ]
    }
  },

  // Robots configuration
  robots: isProductionDeploy
    ? {
        UserAgent: '*',
        Disallow: ['/_nuxt/static/', '/status/', '/api/'],
        Sitemap: 'https://formester.com/sitemap.xml'
      }
    : {
        UserAgent: '*',
        Disallow: ['/']
      },

  site: {
    url: 'https://formester.com/',
    trailingSlash: true
  },

  sitemap: {
    // No stylesheet: Chrome no longer runs XSLT
    xsl: false,
    // Don't copy each page's hreflang links into the sitemap. They stay in the
    // page head, and xhtml:link entries make Chrome show the sitemap as plain text.
    autoI18n: false,
    trailingSlash: true,
    sources: [
      '/api/__sitemap__/urls'
    ],
    exclude: ['/status/**', '/design-preview', NOT_FOUND_PRERENDER_ROUTE]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ['~/assets/css/design-tokens.css', '~/assets/css/bootstrap.min.css', '~/assets/css/main.css'],

  // Vite already minifies the CSS (lightningcss); cssnano did the same work again, for ~15s a build.
  postcss: { plugins: { cssnano: false } },

  // Plugins to run before rendering page
  plugins: [
    '~/plugins/jsonld',
    '~/plugins/notifications-client',
    '~/plugins/crisp.client.js',
    '~/plugins/consent.client.js',
    '~/plugins/bootstrap.client.js'
  ],

  // pages/pricing.de.vue is served at /de/preise/, the path i18n/routes.js gives it.
  hooks: {
    'pages:extend': (pages) => placeTranslatedPages(pages),
  },

  // Auto import components
  components: true,

  // Modules
  modules: [
    '@nuxtjs/robots',
    '@nuxtjs/sitemap',
    '@nuxt/content',
    'nuxt-gtag',
    '@vite-pwa/nuxt',
    '@nuxt/image',
    'nuxt-jsonld',
    fastBuild
  ],

  // GTM/Gtag configuration
  gtag: {
    enabled: false, // Will be enabled after cookie consent
    id: 'GTM-5GX7R49B'
  },

  // PWA module configuration
  pwa: {
    manifest: {
      lang: 'en'
    },
    workbox: {
      maximumFileSizeToCacheInBytes: 50 * 1024 * 1024, // 50 MB to handle large SVGs
      globPatterns: [],
      globIgnores: ['**/_payload.json', '**/_ipx/**'],
      navigateFallback: null
    }
  },

  // Output directory configuration
  dir: {
    public: 'public'
  },

  routeRules: {
    // Add-on post became a how-to guide and moved to the SERP slug (Dec 2026).
    // Static output only emits a meta-refresh; Amplify holds the real 301.
    '/blog/form-limiter-add-on-for-google-forms/': {
      redirect: { to: '/blog/how-to-limit-responses-in-google-forms/', statusCode: 301 },
    },
    // 2023 listicle refreshed and moved to the SERP slug (Dec 2026).
    // Static output only emits a meta-refresh; Amplify holds the real 301.
    '/blog/top-5-web-forms-with-conditional-logic-to-integrate-with-your-website-in-2023/': {
      redirect: { to: '/blog/best-form-builders-with-conditional-logic/', statusCode: 301 },
    },
    // Old 2023 URL of the Google Forms alternatives listicle; still linked from Reddit (Dec 2026).
    // Static output only emits a meta-refresh; Amplify holds the real 301.
    '/blog/top-google-forms-alternatives-in-2023/': {
      redirect: { to: '/blog/top-google-forms-alternatives/', statusCode: 301 },
    },
    // Thin pitch post merged into the Google Forms alternative landing page (Dec 2026).
    // Static output only emits a meta-refresh; Amplify holds the real 301.
    '/blog/why-formester-is-the-best-google-forms-alternative/': {
      redirect: { to: '/google-forms-alternative/', statusCode: 301 },
    },
    // Thin integration page merged into the TrustedForm feature page (Dec 2026).
    // Static output only emits a meta-refresh; Amplify holds the real 301.
    '/integrations/trustedform/': {
      redirect: { to: '/features/trustedform-certified-online-forms/', statusCode: 301 },
    },
    // Older NPS overview merged into the NPS survey guide (Dec 2026).
    // Static output only emits a meta-refresh; Amplify holds the real 301.
    '/blog/net-promoter-score-survey/': {
      redirect: { to: '/blog/how-to-make-a-net-promoter-score-survey/', statusCode: 301 },
    },
    // Our HIPAA Trust Center is hosted by Accountable. Static output only emits a meta-refresh;
    // the real redirect must be an Amplify custom rule.
    '/trust/': {
      redirect: { to: 'https://app.accountablehq.com/trust/formester', statusCode: 302 },
    },
    // Retired comparison guide: preserve its accumulated discovery signals by
    // sending file-output visitors to the working free PDF editor.
    '/blog/how-to-convert-pdf-to-fillable-form/': {
      redirect: { to: '/tools/fillable-pdf-creator/', statusCode: 301 },
    },
    // Merged into the full Workflows page when the builder was revamped (Sep 2026).
    // Static output only emits a meta-refresh; the real 301 is an Amplify custom rule.
    '/features/ai-workflows/': {
      redirect: { to: '/features/workflows/', statusCode: 301 },
    },
    // Renamed to target "form to PDF" searches (Oct 2026). Static output only emits a meta-refresh;
    // the real 301 must be a host redirect rule.
    '/features/export-form-submission-pdf/': {
      redirect: { to: '/features/form-to-pdf/', statusCode: 301 },
    },
    // Merged into the Document Generation page (Oct 2026). Amplify holds the real 301 (live).
    '/features/create-fillable-pdf-forms/': {
      redirect: { to: '/features/document-generation/', statusCode: 301 },
    },
    // Old slug variant that picked up a few impressions (Oct 2026). Amplify holds the real 301.
    '/blog/how-to-save-google-forms-as-pdf-all-5-routes/': {
      redirect: { to: '/blog/how-to-save-google-forms-as-pdf/', statusCode: 301 },
    },
    // Evergreen slug for the workflow tools list (2026 refresh). Amplify holds the real 301.
    '/blog/10-best-workflow-automation-tools-in-2024/': {
      redirect: { to: '/blog/best-workflow-automation-tools/', statusCode: 301 },
    },
    // Rewritten under the SERP slug (Dec 2026). Static output only emits a meta-refresh;
    // Amplify holds the real 301.
    '/blog/top-10-jotform-alternatives-or-sme-and-budget-friendly/': {
      redirect: { to: '/blog/best-jotform-alternatives/', statusCode: 301 },
    },
    // Rewritten under the SERP slug (Dec 2026). Amplify holds the real 301.
    '/blog/top-5-typeform-alternatives/': {
      redirect: { to: '/blog/best-typeform-alternatives/', statusCode: 301 },
    },
    // Duplicate slug of /integrations/hubspot/ (identical page, different URL).
    // The page itself canonicalized there but the URL stayed in the sitemap and
    // served a second copy. Amplify holds the real 301.
    '/integrations/hubspot-crm/': {
      redirect: { to: '/integrations/hubspot/', statusCode: 301 },
    },
    // Retired Nov 2026: 13 clicks in 90 days (1 non-brand) and overlapped the AI Survey Generator,
    // which owns survey intent and converts best. Static output only emits a meta-refresh;
    // Amplify holds the real 301.
    '/online-survey-maker/': {
      redirect: { to: '/ai-survey-generator/', statusCode: 301 },
    },
    // Retired Nov 2026: unlinked landing pages with zero Google impressions and no ad traffic in
    // their first three weeks. Static output only emits a meta-refresh; Amplify holds the real 301.
    '/workflow-management-software/': {
      redirect: { to: '/features/workflows/', statusCode: 301 },
    },
    '/client-intake-management/': {
      redirect: { to: '/use-case/client-onboarding/', statusCode: 301 },
    },
    '/lead-capture-software/': {
      redirect: { to: '/blog/best-lead-capture-software/', statusCode: 301 },
    },
    '/mobile-forms-automation/': {
      redirect: { to: '/features/offline-forms/', statusCode: 301 },
    },
    '/field-service-management/': {
      redirect: { to: '/inspection-form-builder/', statusCode: 301 },
    },
    // Product page merged into the software comparison post (Dec 2026).
    // Static output only emits a meta-refresh; Amplify holds the real 301.
    '/form-management-software/': {
      redirect: { to: '/blog/best-form-management-software/', statusCode: 301 },
    },
    // Retired Dec 2026: no visitors, and the template categories cover both topics.
    // Static output only emits a meta-refresh; Amplify holds the real 301.
    '/use-case/human-resource/': {
      redirect: { to: '/templates/categories/human-resources-hr/', statusCode: 301 },
    },
    '/use-case/formester-for-finance/': {
      redirect: { to: '/templates/categories/banking-and-finance/', statusCode: 301 },
    },
    // Retired Dec 2026: a near-copy of the homepage competing with it for the same queries.
    // Static output only emits a meta-refresh; Amplify holds the real 301.
    '/forms/': {
      redirect: { to: '/', statusCode: 301 },
    },
    // Retired Dec 2026: thin GoDaddy-specific page; /free-form-builder-for-website/ covers GoDaddy embeds.
    // Static output only emits a meta-refresh; Amplify holds the real 301.
    '/godaddy-form-builder/': {
      redirect: { to: '/free-form-builder-for-website/', statusCode: 301 },
    },
  },

  // Nitro configuration
  nitro: {
    preset: 'static', // Force static generation instead of Netlify Functions
    sourceMap: false,
    minify: false, // Disable minification to save memory
    prerender: {
      crawlLinks: true,
      // Pages nothing links to yet are listed explicitly, so crawlLinks alone
      // would never reach them.
      // NOT_FOUND_PRERENDER_ROUTE becomes the SSR-rendered 404.html (see
      // utils/notFoundPrerender.js and the prerender:generate hook below).
      routes: [
        '/',
        '/sitemap.xml',
        '/state-of-online-forms',
        '/ai-grading-software',
        NOT_FOUND_PRERENDER_ROUTE,
      ],
      ignore: ['/api'],
      // Lower via PRERENDER_CONCURRENCY on memory-constrained machines —
      // e.g. a 6.7GB-RAM local dev box OOM'd at the default 16 with
      // --max-old-space-size=4096 (needed for the full blog+templates
      // build); each concurrent render holds its own fetched/rendered data,
      // so fewer in flight at once directly lowers peak memory.
      // Set PRERENDER_CONCURRENCY=4 locally; leave unset in CI (more RAM).
      concurrency: Number(process.env.PRERENDER_CONCURRENCY) || 16,
      interval: 0,
      failOnError: false
    },
    // Nitro's prerender payload cache (internal:nuxt:prerender:payload) has no
    // default disk mount, so it falls back to the in-memory storage driver and
    // retains EVERY prerendered route's payload for the whole build with no
    // eviction — a known Nitro issue (unjs/nitro#1480/#1535) that shows up as
    // heap climbing linearly with route count on large static builds. Mounting
    // it to fs spills that cache to disk instead of RAM.
    storage: {
      'internal:nuxt:prerender:payload': { driver: 'fs', base: '.data/prerender-payload-cache' }
    },
    hooks: {
      async 'prerender:routes'(routes) {
        const pages = await getPageRoutes()
        const blogs = await getBlogRoutes()
        const templates = await getTemplateRoutes()
        const workflowTemplates = await getWorkflowTemplateRoutes()

        const pageUrls = pages.map(item => item.url)
        const blogUrls = blogs.map(item => item.url)
        const templateUrls = templates.map(item => item.url)
        const workflowTemplateUrls = workflowTemplates.map(item => item.url)
        requiredWorkflowTemplateRoutes = workflowTemplateUrls

        const allRoutes = [
          ...pageUrls,
          ...blogUrls,
          ...templateUrls,
          ...workflowTemplateUrls
        ].filter(Boolean)

        for (const route of allRoutes) {
          routes.add(route)
        }
      },
      'prerender:generate'(route) {
        applyNotFoundFallback(route)
      },
      async 'prerender:done'(result) {
        await verifyNotFoundFallback(result, '.output/public')
        await verifyHreflang('.output/public')
        verifyPrerenderedPages(result, requiredWorkflowTemplateRoutes)
        verifyNoRateLimitedRequests()
      }
    }
  },
  // Nuxt Image
  image: {
    provider: 'none',  // Serve images directly from public/
    domains: [
      'formester-strapi.s3.ap-south-1.amazonaws.com',
      'img.youtube.com'
    ]
  },

  // Runtime config (replaces env)
  runtimeConfig: {
    public: {
      // Production default: blog share URLs (pages/blog/[slug].vue) embed
      // this base in server-rendered anchor hrefs. Defaulting to localhost
      // leaked `http://localhost:3000/...` into the live HTML whenever
      // NUXT_PUBLIC_BASE_URL was not set at build time.
      baseUrl: process.env.NUXT_PUBLIC_BASE_URL || 'https://formester.com',
      strapiUrl: STRAPI_URL,
      appUrl: APP_URL,
      clarityId: 'emw9o333qb'
    }
  },

  // Disable sourcemaps to lower memory usage
  sourcemap: false,

  // Vite build tuning
  // vite: {
  //   build: {
  //     sourcemap: false,
  //     minify: false, // Disable minification to save memory
  //     chunkSizeWarningLimit: 1000, // Increase to reduce warnings
  //     rollupOptions: {
  //       output: {
  //         manualChunks: undefined // Disable manual chunking to reduce complexity
  //       }
  //     }
  //   },
  //   css: {
  //     devSourcemap: false
  //   }
  // },

  // Compatibility
  compatibilityDate: '2024-10-22',

  // Load a linked page's files on hover, not when the link comes into view.
  // Google sees every link at once, so it was fetching data for all of them.
  experimental: {
    defaults: {
      nuxtLink: { prefetchOn: { visibility: false, interaction: true } },
    },
  },

  $development: {
    experimental: {
      defaults: {
        useAsyncData: {
          getCachedData: () => undefined,
        },
      },
    },
  },
})
