// Checks deployed pages: is the content in the static HTML, are the SEO tags right, does the page
// render on desktop and phone.
//
//   node page-check.mjs <base url> [/path/ ...]     these pages; none = one of each kind from the sitemap
//     --compare https://formester.com               also compare with the same pages there
//     --shots <folder>                              save desktop and phone screenshots
//
// Exits 1 if anything failed. A warning is something to look at, not always a mistake.
// Needs Playwright. If it isn't installed here, set PLAYWRIGHT to a folder that has it in node_modules.
import { mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

const SITE = 'https://formester.com'
const VIEWPORTS = { desktop: { width: 1280, height: 900 }, phone: { width: 390, height: 844 } }
const MAX_TITLE = 60
const MAX_DESCRIPTION = 160
// Share of the main content's words that must already be in the HTML. Under 100% because some widgets fill in
// later. The navbar and cookie banner are left out: their menus and text are added by JavaScript on every page.
const MIN_STATIC_TEXT = 0.95
const TIMEOUT = 60_000

const { values: options, positionals } = parseArgs({
  allowPositionals: true,
  options: { compare: { type: 'string' }, shots: { type: 'string' } },
})
const [baseUrl, ...givenPaths] = positionals
if (!baseUrl) {
  console.error('Usage: node page-check.mjs <base url> [/path/ ...] [--compare <url>] [--shots <folder>]')
  process.exit(2)
}
const base = new URL(baseUrl).origin
const { chromium } = createRequire(resolve(process.env.PLAYWRIGHT || '.', 'index.js'))('playwright')

// Runs in the page. Works with JavaScript off too, so both versions are read the same way.
function readPage() {
  const all = (selector) => [...document.querySelectorAll(selector)]
  const attr = (selector, name) => document.querySelector(selector)?.getAttribute(name)?.trim() || ''
  const meta = (name) => attr(`meta[property="${name}"], meta[name="${name}"]`, 'content')
  const body = (document.querySelector('main') || document.body).cloneNode(true)
  // .art-toc and .toc-accordion are a blog post's "On this page" list, which JavaScript builds from the headings.
  body
    .querySelectorAll('script, style, noscript, svg, template, iframe, .art-toc, .toc-accordion')
    .forEach((node) => node.remove())
  // A space after each element, or "Name</h2><p>Text" reads as one word.
  body.querySelectorAll('*').forEach((node) => node.after(' '))
  const types = []
  let badJsonLd = 0
  const walk = (value) => {
    if (Array.isArray(value)) return value.forEach(walk)
    if (!value || typeof value !== 'object') return
    if (value['@type']) types.push(...[value['@type']].flat())
    Object.values(value).forEach(walk)
  }
  for (const script of all('script[type="application/ld+json"]')) {
    try {
      walk(JSON.parse(script.textContent))
    } catch {
      badJsonLd++
    }
  }
  return {
    title: document.title.trim(),
    titles: all('head title').length,
    description: meta('description'),
    robots: meta('robots'),
    canonical: attr('link[rel="canonical"]', 'href'),
    canonicals: all('link[rel="canonical"]').length,
    lang: document.documentElement.lang,
    viewport: meta('viewport'),
    ogTitle: meta('og:title'),
    ogDescription: meta('og:description'),
    ogUrl: meta('og:url'),
    ogImage: meta('og:image'),
    twitterCard: meta('twitter:card'),
    alternates: all('link[rel="alternate"][hreflang]')
      .map((link) => `${link.hreflang} ${link.href}`)
      .sort(),
    h1: all('h1').map((node) => node.textContent.replace(/\s+/g, ' ').trim()),
    jsonLd: [...new Set(types)].sort(),
    badJsonLd,
    missingAlt: all('img:not([alt])').map((img) => img.getAttribute('src')),
    links: [...new Set(all('a[href^="/"]').map((a) => a.getAttribute('href').replace(/[?#].*$/, '')))].filter(
      (href) => href && !href.startsWith('//'),
    ),
    words: body.textContent.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [],
  }
}

// How much of `words` is also in `source`, counting repeats: 1 = all of it.
function coverage(words, source) {
  const left = new Map()
  for (const word of source) left.set(word, (left.get(word) || 0) + 1)
  let found = 0
  for (const word of words) {
    if (!left.get(word)) continue
    left.set(word, left.get(word) - 1)
    found++
  }
  return words.length ? found / words.length : 0
}

const percent = (share) => `${(share * 100).toFixed(1)}%`

const statuses = new Map()
function status(url) {
  if (!statuses.has(url)) {
    const request = (method) => fetch(url, { method, signal: AbortSignal.timeout(TIMEOUT) }).then((res) => res.status)
    // Some servers refuse HEAD, so a bad answer is checked again with GET.
    const answer = request('HEAD').then((code) => (code < 400 ? code : request('GET')))
    statuses.set(
      url,
      answer.catch((error) => error.message),
    )
  }
  return statuses.get(url)
}

async function sitemapPaths() {
  const response = await fetch(`${base}/sitemap.xml`)
  if (!response.ok) return []
  return [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)
}

// Each list page, plus one random page of each kind.
function samplePaths(paths) {
  const lists = ['/', '/blog/', '/templates/', '/workflow-templates/']
  const kinds = [
    /^\/blog\/[^/]+\/$/,
    /^\/blog\/category\/[^/]+\/$/,
    /^\/templates\/[^/]+\/$/,
    /^\/templates\/categories\/[^/]+\/$/,
    /^\/workflow-templates\/[^/]+\/$/,
    /^\/workflow-templates\/categories\/[^/]+\/$/,
    /^\/features\/[^/]+\/$/,
    /^\/integrations\/[^/]+\/$/,
    /^\/(de|es|fr|pt)\/[^/]+\/$/,
  ]
  const random = kinds.map((kind) => {
    const matches = paths.filter((path) => kind.test(path))
    return matches[Math.floor(Math.random() * matches.length)]
  })
  return [...lists, ...random].filter(Boolean)
}

async function readStatic(browser, url) {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: VIEWPORTS.desktop })
  try {
    const page = await context.newPage()
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: TIMEOUT })
    return { response, finalUrl: page.url(), headers: response.headers(), page: await page.evaluate(readPage) }
  } finally {
    await context.close()
  }
}

async function readRendered(browser, url, device, shot) {
  const context = await browser.newContext({
    viewport: VIEWPORTS[device],
    isMobile: device === 'phone',
    hasTouch: device === 'phone',
    deviceScaleFactor: shot ? 2 : 1,
    reducedMotion: 'reduce',
  })
  try {
    const page = await context.newPage()
    const errors = []
    const failed = []
    page.on('pageerror', (error) => errors.push(error.message.split('\n')[0]))
    page.on('console', (message) => {
      if (message.type() === 'error' && /hydration/i.test(message.text())) errors.push(message.text().slice(0, 200))
    })
    page.on('response', (response) => {
      if (response.url().startsWith(base) && response.status() >= 400)
        failed.push(`${response.status()} ${new URL(response.url()).pathname}`)
    })
    await page.goto(url, { waitUntil: 'load', timeout: TIMEOUT })
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {}) // Chat widgets can keep it busy.
    // Scroll through once, so images that load late do load.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
        scrollTo(0, y)
        await new Promise((done) => setTimeout(done, 100))
      }
      scrollTo(0, 0)
    })
    await page.waitForTimeout(1000)
    const layout = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      brokenImages: [...document.images]
        .filter((img) => img.complete && !img.naturalWidth && img.currentSrc && img.offsetParent)
        .map((img) => img.currentSrc),
      h1Visible: [...document.querySelectorAll('h1')].some((h1) => h1.getBoundingClientRect().height > 0),
    }))
    if (shot) await page.screenshot({ path: shot })
    return {
      page: await page.evaluate(readPage),
      errors: [...new Set(errors)],
      failed: [...new Set(failed)],
      ...layout,
    }
  } finally {
    await context.close()
  }
}

async function checkPage(browser, path, inSitemap) {
  const url = base + path
  const fails = []
  const warnings = []
  const failIf = (bad, text) => bad && fails.push(text)
  const warnIf = (bad, text) => bad && warnings.push(text)

  const { response, finalUrl, headers, page: html } = await readStatic(browser, url)
  if (response.status() !== 200) return { path, fails: [`status ${response.status()}`], warnings }
  failIf(new URL(finalUrl).pathname !== path, `redirects to ${finalUrl}`)

  // Search tags, read from the HTML before any JavaScript runs.
  const expected = SITE + path
  failIf(!html.title, 'no title')
  failIf(html.titles > 1, `${html.titles} title tags`)
  warnIf(html.title.length > MAX_TITLE, `title is ${html.title.length} characters`)
  failIf(!html.description, 'no meta description')
  warnIf(html.description.length > MAX_DESCRIPTION, `description is ${html.description.length} characters`)
  failIf(html.canonicals !== 1, `${html.canonicals} canonical links`)
  failIf(html.canonicals === 1 && html.canonical !== expected, `canonical is ${html.canonical}`)
  failIf(/noindex/i.test(html.robots), `robots tag says ${html.robots}`)
  failIf(base === SITE && /noindex/i.test(headers['x-robots-tag'] || ''), 'x-robots-tag header says noindex')
  const lang = path.match(/^\/(de|es|fr|pt)\//)?.[1] || 'en'
  failIf(!html.lang.startsWith(lang), `html lang is "${html.lang}", expected "${lang}"`)
  failIf(!html.viewport, 'no viewport tag')
  failIf(html.h1.length === 0, 'no h1')
  warnIf(html.h1.length > 1, `${html.h1.length} h1 headings`)
  for (const tag of ['ogTitle', 'ogDescription', 'ogImage', 'twitterCard']) failIf(!html[tag], `no ${tag}`)
  warnIf(html.ogUrl !== expected, `og:url is ${html.ogUrl || 'missing'}`)
  failIf(html.badJsonLd > 0, `${html.badJsonLd} JSON-LD blocks don't parse`)
  failIf(html.jsonLd.length === 0, 'no JSON-LD')
  if (/^\/blog\/(?!category\/|page\/)[^/]+\/$/.test(path))
    failIf(!html.jsonLd.some((type) => /^(BlogPosting|Article)$/.test(type)), 'no BlogPosting JSON-LD')
  warnIf(html.missingAlt.length > 0, `${html.missingAlt.length} images without alt: ${html.missingAlt.slice(0, 3)}`)
  failIf(!inSitemap, 'not in sitemap.xml')
  if (html.ogImage) {
    const code = await status(new URL(html.ogImage, base).href)
    failIf(code !== 200, `og:image answers ${code}`)
  }
  // /users/ is the app, which only the live site forwards to.
  const links = html.links.filter((href) => base === SITE || !href.startsWith('/users/'))
  const linkStatuses = await Promise.all(links.map(async (href) => [href, await status(base + href)]))
  for (const [href, code] of linkStatuses) warnIf(code !== 200, `link to ${href} answers ${code}`)

  // The same page with JavaScript, on both screen sizes.
  let staticText = 1
  for (const device of Object.keys(VIEWPORTS)) {
    const name = path.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home'
    const shot = options.shots && join(options.shots, `${name}-${device}.png`)
    const live = await readRendered(browser, url, device, shot)
    const share = coverage(live.page.words, html.words)
    staticText = Math.min(staticText, share)
    failIf(share < MIN_STATIC_TEXT, `${device}: only ${percent(share)} of the main text is in the HTML`)
    for (const key of ['title', 'description', 'canonical', 'h1', 'jsonLd'])
      failIf(String(live.page[key]) !== String(html[key]), `${device}: JavaScript changes the ${key}`)
    failIf(/noindex/i.test(live.page.robots), `${device}: JavaScript sets robots to ${live.page.robots}`)
    if (device === 'desktop') {
      warnIf(live.page.robots !== html.robots, `JavaScript changes robots to "${live.page.robots}"`)
      const added = live.page.links.filter((href) => !html.links.includes(href)).length
      warnIf(added > 0, `${added} internal links are only added by JavaScript`)
    }
    failIf(!live.h1Visible, `${device}: h1 isn't visible`)
    failIf(live.overflow > 1, `${device}: scrolls sideways by ${live.overflow}px`)
    for (const image of live.brokenImages) fails.push(`${device}: image doesn't load: ${image}`)
    for (const request of live.failed) warnings.push(`${device}: request failed: ${request}`)
    for (const error of live.errors) warnings.push(`${device}: JavaScript error: ${error}`)
  }

  let compared = ''
  if (options.compare) {
    const other = await readStatic(browser, new URL(options.compare).origin + path)
    if (other.response.status() !== 200) warnings.push(`compare: that page answers ${other.response.status()}`)
    else {
      for (const key of [
        'title',
        'description',
        'canonical',
        'robots',
        'lang',
        'h1',
        'jsonLd',
        'alternates',
        'ogImage',
      ])
        failIf(String(other.page[key]) !== String(html[key]), `compare: ${key} is different`)
      const share = Math.min(coverage(other.page.words, html.words), coverage(html.words, other.page.words))
      warnIf(share < MIN_STATIC_TEXT, `compare: only ${percent(share)} of the text matches`)
      compared = `, ${percent(share)} same text as ${new URL(options.compare).host}`
    }
  }
  const summary = `${html.words.length} words of main text in the HTML, ${percent(staticText)} of what a browser shows${compared}; ${html.jsonLd.join(', ')}`
  return { path, fails, warnings, summary }
}

if (options.shots) mkdirSync(options.shots, { recursive: true })
const inSitemap = await sitemapPaths()
if (!inSitemap.length) console.log(`No sitemap.xml at ${base}`)
const paths = givenPaths.length ? givenPaths : samplePaths(inSitemap)
const browser = await chromium.launch()
let failures = 0
for (const path of paths) {
  const result = await checkPage(browser, path, inSitemap.includes(path)).catch((error) => ({
    fails: [`could not check: ${error.message.split('\n')[0]}`],
    warnings: [],
  }))
  if (result.fails.length) failures++
  console.log(`\n${result.fails.length ? 'FAIL' : 'PASS'} ${path}`)
  if (result.summary) console.log(`  ${result.summary}`)
  for (const text of result.fails) console.log(`  FAIL ${text}`)
  for (const text of result.warnings) console.log(`  warn ${text}`)
}
await browser.close()
console.log(`\n${paths.length - failures} of ${paths.length} pages passed`)
process.exit(failures || !paths.length ? 1 : 0)
