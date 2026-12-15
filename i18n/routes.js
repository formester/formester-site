// Translated marketing pages (FMST-2786). One entry per page, mapping each
// language to its path. It drives the hreflang tags in the page head and the
// alternates in the sitemap, so both always agree.
//
// Add a language to an entry in the same PR as its page file, never before:
// hreflang must only point at pages that exist. tests/localized-routes.test.mjs
// checks that every path here has a page file and every file under
// pages/es/ and pages/de/ is listed here.
//
// Slugs locked from the keyword research, for the pages still to come:
//   /                     /es/                        /de/
//   /pricing/             /es/precios/                /de/preise/
//   /ai-form-generator/   /es/formularios-con-ia/     /de/ki-formular-generator/
//   /questionnaire-maker/ /es/crear-encuestas/        /de/fragebogen-erstellen/
//   /test-creator/        /es/generador-de-examenes/  /de/test-erstellen/
//   /ai-survey-generator/ /es/encuestas-con-ia/       /de/umfrage-erstellen/
//   /ai-quiz-maker/       /es/crear-quiz/             /de/quiz-erstellen/

export const SITE_URL = 'https://formester.com'

export const DEFAULT_LOCALE = 'en'

// hreflang is the language only, so one Spanish page serves Mexico and Spain.
export const LOCALES = {
  en: { lang: 'en', hreflang: 'en', ogLocale: 'en_US', name: 'English' },
  es: { lang: 'es', hreflang: 'es', ogLocale: 'es_LA', name: 'Español' },
  de: { lang: 'de', hreflang: 'de', ogLocale: 'de_DE', name: 'Deutsch' },
}

export const TRANSLATIONS = []

/**
 * @param {string} path e.g. "/es/precios" or "/es/precios/"
 * @returns {string} e.g. "/es/precios/"
 */
export function withTrailingSlash(path) {
  return path.endsWith('/') ? path : `${path}/`
}

/**
 * The locale a path belongs to, from its first segment.
 * @param {string} path e.g. "/de/preise/"
 * @returns {string} e.g. "de"; "en" for unprefixed paths
 */
export function localeFromPath(path) {
  const segment = path.split('/')[1]
  return Object.hasOwn(LOCALES, segment) ? segment : DEFAULT_LOCALE
}

/**
 * hreflang links for a page: one per language it exists in, itself included,
 * plus x-default pointing at the English page. Empty when the page has no
 * translation.
 * @param {string} path e.g. "/pricing/"
 * @param {Array<Record<string, string>>} [translations]
 * @returns {Array<{hreflang: string, href: string}>} e.g. [{hreflang: "en", href: "https://formester.com/pricing/"}, ...]
 */
// The `locale` version of an English page path, or `path` unchanged when that page
// has no translation in `locale` (anchors and external URLs never match).
export function localizedPath(path, locale, translations = TRANSLATIONS) {
  if (locale === DEFAULT_LOCALE) return path
  const target = withTrailingSlash(path)
  const entry = translations.find((paths) => paths[DEFAULT_LOCALE] === target)
  return entry?.[locale] ?? path
}

export function alternateLinks(path, translations = TRANSLATIONS) {
  const target = withTrailingSlash(path)
  const entry = translations.find((paths) => Object.values(paths).includes(target))
  if (!entry || Object.keys(entry).length < 2) return []

  const links = Object.entries(entry).map(([locale, localePath]) => ({
    hreflang: LOCALES[locale].hreflang,
    href: SITE_URL + localePath,
  }))
  if (entry[DEFAULT_LOCALE]) {
    links.push({ hreflang: 'x-default', href: SITE_URL + entry[DEFAULT_LOCALE] })
  }
  return links
}
