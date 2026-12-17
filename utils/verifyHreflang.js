import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { DEFAULT_LOCALE, LOCALES, SITE_URL, TRANSLATIONS, alternateLinks, localeFromPath } from '../i18n/routes.js'

// Google drops hreflang for a page when any version is missing or doesn't link
// back, and a translated page that copies an English canonical never gets
// indexed. So every page in i18n/routes.js is checked in the built HTML.

/**
 * Throws when a translated page wasn't written, its html lang, canonical or
 * hreflang links don't match i18n/routes.js, or it has the English page's title.
 * @param {string} outputDir e.g. ".output/public"
 * @param {Array<Record<string, string>>} [translations]
 * @throws {Error} e.g. "hreflang check failed: /es/: html lang is "en", expected "es""
 */
export async function verifyHreflang(outputDir, translations = TRANSLATIONS) {
  const problems = []
  const titles = {}

  for (const path of translations.flatMap((entry) => Object.values(entry))) {
    let html
    try {
      html = await readFile(join(outputDir, path, 'index.html'), 'utf8')
    } catch {
      problems.push(`${path}: page was not prerendered`)
      continue
    }

    titles[path] = html.match(/<title>([^<]*)/)?.[1]
    const lang = html.match(/<html[^>]*\slang="([^"]*)"/)?.[1]
    const expectedLang = LOCALES[localeFromPath(path)].lang
    if (lang !== expectedLang) problems.push(`${path}: html lang is "${lang}", expected "${expectedLang}"`)

    const links = [...html.matchAll(/<link\b[^>]*>/g)].map(([tag]) => attributes(tag))
    const canonical = links.filter((link) => link.rel === 'canonical').map((link) => link.href)
    if (canonical.length !== 1 || canonical[0] !== SITE_URL + path) {
      problems.push(`${path}: canonical is ${canonical.join(', ') || 'missing'}, expected ${SITE_URL + path}`)
    }

    const found = links
      .filter((link) => link.rel === 'alternate' && link.hreflang)
      .map((link) => `${link.hreflang} ${link.href}`)
      .sort()
    const expected = alternateLinks(path, translations)
      .map((link) => `${link.hreflang} ${link.href}`)
      .sort()
    if (found.join('\n') !== expected.join('\n')) {
      problems.push(`${path}: hreflang is [${found.join(', ')}], expected [${expected.join(', ')}]`)
    }
  }

  // One page file serves every language, so a mistake there can put the English text on every URL.
  for (const { [DEFAULT_LOCALE]: english, ...others } of translations) {
    for (const path of Object.values(others)) {
      if (titles[path] && titles[path] === titles[english]) problems.push(`${path}: has the English title`)
    }
  }

  if (problems.length > 0) {
    throw new Error(`hreflang check failed:\n${problems.join('\n')}`)
  }
}

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]))
}
