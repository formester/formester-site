import { DEFAULT_LOCALE, TRANSLATIONS, withTrailingSlash } from '../i18n/routes.js'

/**
 * Adds a route for every translated path in i18n/routes.js, served by the
 * English page's file. The page picks its text with usePageText(). Pages that
 * still have their own file under pages/<language>/ keep it.
 * @param {Array<{name: string, path: string, file: string}>} pages Nuxt's page list, changed in place
 * @param {Array<Record<string, string>>} [translations]
 * @throws {Error} when an English path has no page file
 */
export function addTranslatedPages(pages, translations = TRANSLATIONS) {
  const find = (path) => pages.find((page) => withTrailingSlash(page.path) === path)

  for (const entry of translations) {
    const english = find(entry[DEFAULT_LOCALE])
    if (!english) throw new Error(`${entry[DEFAULT_LOCALE]} is in i18n/routes.js but has no page file`)

    for (const [locale, path] of Object.entries(entry)) {
      if (find(path)) continue
      pages.push({ ...english, name: `${english.name}-${locale}`, path: path.replace(/(.)\/$/, '$1') })
    }
  }
}
