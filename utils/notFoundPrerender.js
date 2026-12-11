// Static hosting serves `404.html` for missing keys, but Nuxt always
// prerenders `/404.html` as an empty SPA shell (no SSR), so crawlers and
// no-JS visitors get a blank page with the default title. Instead we
// prerender a path that matches no page — Nuxt SSR-renders error.vue for it
// with a 404 — and write that HTML to `404.html` in place of the shell.
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const NOT_FOUND_PRERENDER_ROUTE = '/__formester-404'

// Root object of the inline Nuxt payload: `"key":index` pairs only, so no commas or braces inside.
const PAYLOAD_ROOT_RE = /(id="__NUXT_DATA__"[^>]*>\[\{)([^}]*)(\})/

// Nuxt's router moves the address bar to the payload's `path` when it differs from the
// visitor's URL, so without this every missing page ends up showing /__formester-404.
function dropPayloadPath(html) {
  return html.replace(PAYLOAD_ROOT_RE, (_, open, keys, close) =>
    open + keys.split(',').filter((pair) => !pair.startsWith('"path":')).join(',') + close
  )
}

// Nitro `prerender:generate` hook body.
export function applyNotFoundFallback(route) {
  if (route.route === '/404.html') {
    route.skip = true
    return
  }
  if (route.route === NOT_FOUND_PRERENDER_ROUTE && route.error?.statusCode === 404) {
    delete route.error
    route.fileName = '404.html'
    route.contents = dropPayloadPath(route.contents)
  }
}

// failOnError is intentionally false for CMS-backed routes; fail explicitly
// when the one artifact needed for every missing URL is absent or malformed.
export async function verifyNotFoundFallback({ prerenderedRoutes }, publicDir) {
  const fallback = prerenderedRoutes.find((route) =>
    route.route === NOT_FOUND_PRERENDER_ROUTE && route.fileName === '404.html'
  )
  if (!fallback) throw new Error('Missing prerendered 404.html fallback')

  const html = await readFile(join(publicDir, '404.html'), 'utf8')
  if (!/<title>Page not found \| Formester<\/title>/.test(html) ||
      !/<meta[^>]*name="robots"[^>]*content="noindex, follow"/.test(html) ||
      !/<h1[^>]*>\s*Page not found/.test(html)) {
    throw new Error('Prerendered 404.html lacks the 404 title, noindex, or page content')
  }
  const payloadRoot = html.match(PAYLOAD_ROOT_RE)?.[2]
  if (payloadRoot === undefined || payloadRoot.includes('"path":')) {
    throw new Error('Prerendered 404.html payload still has a path, so visitors would see /__formester-404')
  }
}
