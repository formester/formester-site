import { DEFAULT_LOCALE, LOCALES, TRANSLATIONS, withTrailingSlash } from '../i18n/routes.js'

// A translated page sits next to its English page, with the language code
// before .vue: pages/pricing.de.vue is the German copy of pages/pricing.vue.
// Nuxt would serve that file at /pricing.de, so placeTranslatedPages moves it
// to the path i18n/routes.js gives it (/de/preise/).

const TRANSLATED_FILE = new RegExp(
  `\\.(${Object.keys(LOCALES)
    .filter((code) => code !== DEFAULT_LOCALE)
    .join('|')})\\.vue$`,
)

/**
 * The copy of an English page file in another language.
 * @param {string} englishFile e.g. pages/pricing.vue
 * @param {string} locale e.g. de
 * @returns {string} e.g. pages/pricing.de.vue
 */
export function translatedFile(englishFile, locale) {
  return englishFile.replace(/\.vue$/, `.${locale}.vue`)
}

/**
 * True for a translated copy such as pages/pricing.de.vue.
 * @param {string} file
 */
export function isTranslatedFile(file) {
  return TRANSLATED_FILE.test(file)
}

/**
 * Checks the route map in i18n/routes.js: every entry has an English path,
 * every other path starts with its own language folder (/de/...), and no
 * path is listed twice.
 * @param {Array<Record<string, string>>} [translations]
 * @throws {Error} listing every problem
 */
export function checkRouteMap(translations = TRANSLATIONS) {
  const others = Object.keys(LOCALES).filter((code) => code !== DEFAULT_LOCALE)
  const problems = []
  const seen = new Set()

  for (const entry of translations) {
    if (!entry[DEFAULT_LOCALE]) problems.push(`${JSON.stringify(entry)} has no ${DEFAULT_LOCALE} path`)
    for (const [locale, path] of Object.entries(entry)) {
      if (seen.has(path)) problems.push(`${path} is listed twice`)
      seen.add(path)
      if (!/^\/(.*\/)?$/.test(path)) problems.push(`${path} must start and end with /`)
      if (!LOCALES[locale]) {
        problems.push(`${path}: "${locale}" isn't in LOCALES`)
        continue
      }
      const folder = others.find((code) => path.startsWith(`/${code}/`))
      if (locale === DEFAULT_LOCALE && folder) problems.push(`${path}: the English path can't be in a language folder`)
      if (locale !== DEFAULT_LOCALE && folder !== locale) {
        problems.push(`${path}: the "${locale}" path must start with /${locale}/`)
      }
    }
  }

  if (problems.length) throw new Error(`i18n/routes.js: ${problems.join('; ')}`)
}

/**
 * Serves each translated copy at its path from i18n/routes.js.
 * @param {Array<{name: string, path: string, file: string}>} pages Nuxt's page list, changed in place
 * @param {Array<Record<string, string>>} [translations]
 * @throws {Error} when the route map is malformed, a path in it has no file, or a
 *   translated file (or a file with an unknown language code, like pricing.it.vue) isn't in it
 */
export function placeTranslatedPages(pages, translations = TRANSLATIONS) {
  checkRouteMap(translations)
  const placed = new Set()

  for (const entry of translations) {
    const english = pages.find((page) => withTrailingSlash(page.path) === entry[DEFAULT_LOCALE])
    if (!english) throw new Error(`${entry[DEFAULT_LOCALE]} is in i18n/routes.js but has no page file`)

    for (const [locale, path] of Object.entries(entry)) {
      if (locale === DEFAULT_LOCALE) continue
      const file = translatedFile(english.file, locale)
      const page = pages.find((candidate) => candidate.file === file)
      if (!page) throw new Error(`${path} is in i18n/routes.js but ${file} doesn't exist`)
      page.path = path.replace(/(.)\/$/, '$1')
      page.name = `${english.name}-${locale}`
      placed.add(page)
    }
  }

  const stray = pages.find((page) => isTranslatedFile(page.file) && !placed.has(page))
  if (stray) throw new Error(`${stray.file} has no path in i18n/routes.js`)

  const unknown = pages.find((page) => /\.[a-z]{2}\.vue$/.test(page.file) && !isTranslatedFile(page.file))
  if (unknown) throw new Error(`${unknown.file} ends in a language code that isn't in LOCALES in i18n/routes.js`)
}
