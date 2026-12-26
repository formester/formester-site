import { writeFile } from 'node:fs/promises'
import { availableParallelism } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineNuxtModule } from '@nuxt/kit'
import { getCategorieRoutes } from '../../utils/getTemplatesAndCategories.js'
import getWorkflowTemplatesAndCategories from '../../utils/getWorkflowTemplates.js'

// Keeps `nuxt build` fast and small now that the site is ~1,600 pages:
//  - renders pages in worker threads, since one page render keeps one core busy;
//  - fetches the template lists while Vite bundles, since the slowest takes ~13s;
//  - frees memory the build tools would otherwise hold until the build ends.
// Imported and passed to `modules` in nuxt.config.js as a function, not placed in modules/: Nuxt makes Nitro
// bundle the whole package a module file belongs to, and utils/getRoutes.js can't find pages/ once bundled.
// PRERENDER_WORKERS sets the number of threads; 1 renders in the main thread, as Nitro does by itself.

const MAX_DEFAULT_WORKERS = 4
const POOL_ENTRY = 'prerender-pool.mjs'
const POOL_FILE = fileURLToPath(new URL('./prerenderPool.mjs', import.meta.url))

// One core stays free for the main thread, which writes the files and follows their links.
const workerCount = () =>
  Number(process.env.PRERENDER_WORKERS) || Math.min(MAX_DEFAULT_WORKERS, Math.max(1, availableParallelism() - 1))

export default defineNuxtModule({
  meta: { name: 'fast-build' },
  setup(_options, nuxt) {
    if (nuxt.options.dev) return

    nuxt.hook('build:before', fetchTemplateLists)
    nuxt.hook('nitro:config', (config) => skipImportTraceSourceMaps(config.rollupConfig?.plugins))

    nuxt.hook('nitro:init', (nitro) => {
      nitro.hooks.hook('prerender:init', (renderer) => {
        renderer.hooks.hook('compiled', async () => {
          // Failed lookups are cached as Errors, and their stack traces keep the whole Rollup build (1 GB) in memory.
          globalThis.__EXSOLVE_CACHE__?.clear()

          const workers = workerCount()
          if (workers > 1) await useWorkerPool(renderer, workers)
        })
      })
      nitro.hooks.hook('prerender:route', detachSitemapEntry)
    })
  },
})

// Not awaited: the build carries on, and whatever needs a list waits for it. If a request still fails after its
// retries, the main thread keeps that failure (cachePromise in getTemplatesAndCategories.js) and the build fails.
function fetchTemplateLists() {
  globalThis.__buildResponses = new Map()
  // getCategorieRoutes fetches the templates and categories too.
  Promise.allSettled([getCategorieRoutes(), getWorkflowTemplatesAndCategories()])
}

// Nitro imports the built renderer by this file name and calls its `localFetch` for every route.
async function useWorkerPool(renderer, workers) {
  const source = [
    `import * as app from './index.mjs'`,
    `import { createPrerenderPool } from ${JSON.stringify(POOL_FILE)}`,
    `export const { localFetch, closePrerenderer } =`,
    `  createPrerenderPool(app, new URL('./index.mjs', import.meta.url).href, ${workers})`,
  ].join('\n')
  await writeFile(join(renderer.options.output.serverDir, POOL_ENTRY), source)

  renderer.options.rollupConfig ||= {}
  renderer.options.rollupConfig.output = { ...renderer.options.rollupConfig.output, entryFileNames: POOL_ENTRY }
}

// The sitemap module's image URLs are slices of the page's HTML, and a slice keeps the whole page in
// memory. A copy doesn't.
function detachSitemapEntry(route) {
  if (route._sitemap) route._sitemap = JSON.parse(JSON.stringify(route._sitemap))
}

// Nuxt's import check builds a source map per module, only to point at the original line when it
// reports a forbidden import. Without the map it still reports the import, from the compiled line.
function skipImportTraceSourceMaps(plugins = []) {
  for (const plugin of plugins.flat()) {
    if (plugin?.name !== 'impound:trace' || typeof plugin.transform !== 'function') continue
    const { transform } = plugin
    plugin.transform = (code, id) => transform.call({}, code, id)
  }
}
