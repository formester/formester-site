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
} from '../i18n/routes.js'
import { verifyHreflang } from '../utils/verifyHreflang.js'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const PAGES_DIR = join(ROOT, 'pages')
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

test('every translated path has a page or text file and every localized page file is listed', () => {
  const listed = TRANSLATIONS.flatMap((entry) => Object.values(entry))
  for (const entry of TRANSLATIONS) {
    const english = pageFile(entry[DEFAULT_LOCALE])
    assert.ok(english, `${entry[DEFAULT_LOCALE]} is in i18n/routes.js but has no page file`)

    for (const [locale, path] of Object.entries(entry)) {
      assert.ok(LOCALES[locale], `unknown locale "${locale}"`)
      const own = pageFile(path)
      if (own) {
        assert.match(readFileSync(own, 'utf8'), /use(LocalizedHead|PageHead)\(/, `${path} must set its language head`)
        continue
      }
      // Without its own file the path shows the English page, so that page must read its text per language.
      const text = `i18n/pages/${textFolder(entry[DEFAULT_LOCALE])}`
      assert.ok(existsSync(join(ROOT, text, `${locale}.js`)), `${path} has no page file and no ${text}/${locale}.js`)
      assert.ok(readFileSync(english, 'utf8').includes(`~/${text}/*.js`), `${english} doesn't read ${text}`)
    }
  }

  for (const locale of Object.keys(LOCALES).filter((code) => code !== DEFAULT_LOCALE)) {
    for (const path of pagePaths(join(PAGES_DIR, locale))) {
      assert.ok(listed.includes(path), `${path} has a page file but isn't in i18n/routes.js`)
    }
  }
})

test('the build check passes matching pages and names each broken one', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'formester-hreflang-'))
  const head = (lang, path, hreflangs, title = `Title ${lang}`) =>
    `<!DOCTYPE html><html lang="${lang}"><head><title>${title}</title>` +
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

    await write('/es/precios/', head('es', '/es/precios/', all, 'Title en'))
    await assert.rejects(verifyHreflang(dir, translations), /\/es\/precios\/: has the English title/)

    await write('/es/precios/', head('es', '/es/precios/', all))
    await write('/pricing/', head('en', '/pricing/', []))
    await assert.rejects(verifyHreflang(dir, translations), /\/pricing\/: hreflang is \[\]/)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

// The i18n/pages folder for an English path, e.g. "/questionnaire-maker/" -> "questionnaire-maker".
function textFolder(path) {
  return path.slice(1, -1) || 'home'
}

function pageFile(path) {
  const base = join(PAGES_DIR, path)
  return [join(base, 'index.vue'), `${base.replace(/\/$/, '')}.vue`].find((file) => existsSync(file))
}

function pagePaths(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) return pagePaths(full)
    if (!entry.name.endsWith('.vue')) return []
    const route = relative(PAGES_DIR, full)
      .replace(/(^|\/)index\.vue$/, '')
      .replace(/\.vue$/, '')
    return [`/${route}/`.replace(/\/+/g, '/')]
  })
}
