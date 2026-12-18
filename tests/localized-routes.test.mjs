import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import {
  DEFAULT_LOCALE,
  LOCALES,
  TRANSLATIONS,
  alternateLinks,
  localeFromPath,
  localizedPath,
  pageVersions,
  suggestedVersion,
  versionLink,
} from '../i18n/routes.js'
import { checkRouteMap, isTranslatedFile, placeTranslatedPages, translatedFile } from '../utils/translatedPages.js'
import { verifyHreflang } from '../utils/verifyHreflang.js'

const PAGES_DIR = fileURLToPath(new URL('../pages', import.meta.url))
const PRICING = { en: '/pricing/', es: '/es/precios/', de: '/de/preise/' }

test('locale comes from the first path segment', () => {
  assert.equal(localeFromPath('/'), 'en')
  assert.equal(localeFromPath('/pricing/'), 'en')
  assert.equal(localeFromPath('/es/'), 'es')
  assert.equal(localeFromPath('/es'), 'es')
  assert.equal(localeFromPath('/de/preise/'), 'de')
  assert.equal(localeFromPath('/esports/'), 'en')
  assert.equal(localeFromPath('/constructor/'), 'en')
})

test('every version of a page gets the same hreflang set, x-default included', () => {
  const expected = [
    { hreflang: 'en', href: 'https://formester.com/pricing/' },
    { hreflang: 'es', href: 'https://formester.com/es/precios/' },
    { hreflang: 'de', href: 'https://formester.com/de/preise/' },
    { hreflang: 'x-default', href: 'https://formester.com/pricing/' },
  ]
  assert.deepEqual(alternateLinks('/pricing/', [PRICING]), expected)
  assert.deepEqual(alternateLinks('/es/precios', [PRICING]), expected)
  assert.deepEqual(alternateLinks('/de/preise/', [PRICING]), expected)
})

test('pages without a translation get no hreflang', () => {
  assert.deepEqual(alternateLinks('/poll-maker/', [PRICING]), [])
  assert.deepEqual(alternateLinks('/pricing/', [{ en: '/pricing/' }]), [])
})

test('internal links go to the translated page when there is one', () => {
  assert.equal(localizedPath('/pricing/', 'de', [PRICING]), '/de/preise/')
  assert.equal(localizedPath('/pricing', 'es', [PRICING]), '/es/precios/')
  assert.equal(localizedPath('/pricing/', 'en', [PRICING]), '/pricing/')
  assert.equal(localizedPath('/features/workflows/', 'de', [PRICING]), '/features/workflows/')
  assert.equal(localizedPath('/pricing/', 'de', [{ en: '/pricing/', es: '/es/precios/' }]), '/pricing/')
  assert.equal(localizedPath('#ai-form-builder', 'de', [PRICING]), '#ai-form-builder')
  assert.equal(
    localizedPath('https://app.formester.com/pricing/', 'de', [PRICING]),
    'https://app.formester.com/pricing/',
  )
})

test('internal links keep their query string and hash', () => {
  const HOME = { en: '/', de: '/de/' }
  assert.equal(localizedPath('/pricing/#faq', 'de', [PRICING]), '/de/preise/#faq')
  assert.equal(localizedPath('/pricing?plan=business', 'de', [PRICING]), '/de/preise/?plan=business')
  assert.equal(localizedPath('/', 'de', [HOME]), '/de/')
  assert.equal(localizedPath('/#ai-form-builder', 'de', [HOME]), '/de/#ai-form-builder')
  // A bare anchor stays on the current page, even when the homepage is translated.
  assert.equal(localizedPath('#ai-form-builder', 'de', [HOME]), '#ai-form-builder')
  assert.equal(localizedPath('?ref=nav', 'de', [HOME]), '?ref=nav')
})

test('the language switcher lists every version of a page, in LOCALES order', () => {
  const expected = [
    { locale: 'en', path: '/pricing/' },
    { locale: 'es', path: '/es/precios/' },
    { locale: 'de', path: '/de/preise/' },
  ]
  assert.deepEqual(pageVersions('/de/preise/', [PRICING]), expected)
  assert.deepEqual(pageVersions('/pricing', [PRICING]), expected)
  assert.deepEqual(pageVersions('/poll-maker/', [PRICING]), [])
  assert.deepEqual(pageVersions('/pricing/', [{ en: '/pricing/' }]), [])
})

test('the language bar suggests the first browser language the page exists in', () => {
  const page = { en: '/pricing/', de: '/de/preise/' }
  assert.deepEqual(suggestedVersion('/pricing/', ['de-DE', 'en'], [page]), { locale: 'de', path: '/de/preise/' })
  assert.deepEqual(suggestedVersion('/pricing/', ['fr-FR', 'de'], [page]), { locale: 'de', path: '/de/preise/' })
  assert.deepEqual(suggestedVersion('/de/preise/', ['en-US'], [page]), { locale: 'en', path: '/pricing/' })
  // The visitor already prefers the page's language, or the page isn't in any of theirs.
  assert.equal(suggestedVersion('/pricing/', ['en-GB', 'de'], [page]), null)
  assert.equal(suggestedVersion('/de/preise/', ['de-AT'], [page]), null)
  assert.equal(suggestedVersion('/pricing/', ['es-MX'], [page]), null)
  assert.equal(suggestedVersion('/poll-maker/', ['de'], [page]), null)
  assert.equal(suggestedVersion('/pricing/', undefined, [page]), null)
})

test('switching language keeps the query string and #section', () => {
  assert.equal(versionLink('/de/preise/', '/pricing/'), '/de/preise/')
  assert.equal(versionLink('/de/preise/', '/pricing/?utm_source=mail'), '/de/preise/?utm_source=mail')
  assert.equal(versionLink('/de/preise/', '/pricing/#faq'), '/de/preise/#faq')
  assert.equal(versionLink('/de/preise/', '/pricing/?utm_source=mail#faq'), '/de/preise/?utm_source=mail#faq')
  assert.equal(versionLink('/pricing/', '/de/preise/#a?b'), '/pricing/#a?b')
})

test('the route map only takes paths in their own language folder, each listed once', () => {
  assert.doesNotThrow(() => checkRouteMap())
  assert.doesNotThrow(() => checkRouteMap([{ en: '/esports/', de: '/de/esports/' }]))
  assert.throws(
    () => checkRouteMap([{ en: '/pricing/', es: '/fr/precios/' }]),
    /\/fr\/precios\/: the "es" path must start with \/es\//,
  )
  assert.throws(
    () => checkRouteMap([{ en: '/de/pricing/', de: '/de/preise/' }]),
    /\/de\/pricing\/: the English path can't be in a language folder/,
  )
  assert.throws(() => checkRouteMap([PRICING, { en: '/plans/', de: '/de/preise/' }]), /\/de\/preise\/ is listed twice/)
  assert.throws(() => checkRouteMap([{ de: '/de/preise/' }]), /has no en path/)
  assert.throws(() => checkRouteMap([{ en: '/pricing', de: '/de/preise/' }]), /\/pricing must start and end with \//)
  assert.throws(() => checkRouteMap([{ en: '/pricing/', it: '/it/prezzi/' }]), /"it" isn't in LOCALES/)
})

test('every translated path has a page file and every translated page file is listed', () => {
  for (const entry of TRANSLATIONS) {
    for (const locale of Object.keys(entry)) assert.ok(LOCALES[locale], `unknown locale "${locale}"`)
  }

  const listed = new Set()
  for (const entry of TRANSLATIONS) {
    const english = pageFile(entry[DEFAULT_LOCALE])
    assert.ok(english, `${entry[DEFAULT_LOCALE]} is in i18n/routes.js but has no page file`)
    for (const [locale, path] of Object.entries(entry)) {
      const file = locale === DEFAULT_LOCALE ? english : translatedFile(english, locale)
      assert.ok(existsSync(file), `${path} is in i18n/routes.js but ${relative(PAGES_DIR, file)} doesn't exist`)
      assert.match(readFileSync(file, 'utf8'), /useLocalizedHead\(\)/, `${path} must call useLocalizedHead()`)
      listed.add(file)
    }
  }

  for (const file of vueFiles(PAGES_DIR).filter(isTranslatedFile)) {
    assert.ok(listed.has(file), `${relative(PAGES_DIR, file)} has no path in i18n/routes.js`)
  }
})

test('a translated copy is served at its path from i18n/routes.js', () => {
  const page = (name, path, file) => ({ name, path, file: `/site/pages/${file}` })
  const translations = [PRICING, { en: '/', de: '/de/' }]
  const pages = [
    page('index', '/', 'index.vue'),
    page('index.de', '/index.de', 'index.de.vue'),
    page('pricing', '/pricing', 'pricing.vue'),
    page('pricing.es', '/pricing.es', 'pricing.es.vue'),
    page('pricing.de', '/pricing.de', 'pricing.de.vue'),
    page('poll-maker', '/poll-maker', 'poll-maker.vue'),
  ]
  placeTranslatedPages(pages, translations)
  assert.deepEqual(
    pages.map(({ name, path }) => [name, path]),
    [
      ['index', '/'],
      ['index-de', '/de'],
      ['pricing', '/pricing'],
      ['pricing-es', '/es/precios'],
      ['pricing-de', '/de/preise'],
      ['poll-maker', '/poll-maker'],
    ],
  )

  // pricing.de.vue is listed, but the file is missing.
  assert.throws(
    () =>
      placeTranslatedPages(
        [page('pricing', '/pricing', 'pricing.vue'), page('pricing.es', '/pricing.es', 'pricing.es.vue')],
        [PRICING],
      ),
    /\/de\/preise\/ is in i18n\/routes.js but \/site\/pages\/pricing\.de\.vue doesn't exist/,
  )
  // poll-maker.de.vue exists, but has no path.
  assert.throws(
    () =>
      placeTranslatedPages(
        [
          page('poll-maker', '/poll-maker', 'poll-maker.vue'),
          page('poll-maker.de', '/poll-maker.de', 'poll-maker.de.vue'),
        ],
        [],
      ),
    /poll-maker\.de\.vue has no path in i18n\/routes.js/,
  )
  // A language that isn't set up would otherwise be served at /pricing.it.
  assert.throws(
    () =>
      placeTranslatedPages(
        [page('pricing', '/pricing', 'pricing.vue'), page('pricing.it', '/pricing.it', 'pricing.it.vue')],
        [],
      ),
    /pricing\.it\.vue ends in a language code that isn't in LOCALES/,
  )
})

test('the build check passes matching pages and names each broken one', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'formester-hreflang-'))
  const head = (lang, path, hreflangs) =>
    `<!DOCTYPE html><html lang="${lang}"><head>` +
    `<link rel="canonical" href="https://formester.com${path}">` +
    hreflangs
      .map(([code, href]) => `<link rel="alternate" hreflang="${code}" href="https://formester.com${href}">`)
      .join('') +
    '</head><body></body></html>'
  const all = [
    ['en', '/pricing/'],
    ['es', '/es/precios/'],
    ['x-default', '/pricing/'],
  ]
  const write = async (path, html) => {
    await mkdir(join(dir, path), { recursive: true })
    await writeFile(join(dir, path, 'index.html'), html)
  }
  const translations = [{ en: '/pricing/', es: '/es/precios/' }]

  try {
    await write('/pricing/', head('en', '/pricing/', all))
    await assert.rejects(verifyHreflang(dir, translations), /\/es\/precios\/: page was not prerendered/)

    await write('/es/precios/', head('es', '/es/precios/', all))
    await verifyHreflang(dir, translations)

    await write('/es/precios/', head('en', '/es/precios/', all))
    await assert.rejects(verifyHreflang(dir, translations), /html lang is "en", expected "es"/)

    await write('/es/precios/', head('es', '/pricing/', all))
    await assert.rejects(verifyHreflang(dir, translations), /canonical is https:\/\/formester.com\/pricing\//)

    await write('/es/precios/', head('es', '/es/precios/', all))
    await write('/pricing/', head('en', '/pricing/', []))
    await assert.rejects(verifyHreflang(dir, translations), /\/pricing\/: hreflang is \[\]/)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

function pageFile(path) {
  const base = join(PAGES_DIR, path)
  return [join(base, 'index.vue'), `${base.replace(/\/$/, '')}.vue`].find((file) => existsSync(file))
}

function vueFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) return vueFiles(full)
    return entry.name.endsWith('.vue') ? [full] : []
  })
}
