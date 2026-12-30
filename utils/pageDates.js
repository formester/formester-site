import { execFileSync } from 'node:child_process'
import { DEFAULT_LOCALE, TRANSLATIONS, withTrailingSlash } from '../i18n/routes.js'

// Blog, template and workflow template listings take their date from their newest entry (utils/getRoutes.js).
const PAGE_FILE = /^pages\/(?!(?:blog|templates|workflow-templates|__TOOLS__)\/)([^[\]]+?)(?:\.([a-z]{2}))?\.vue$/

/**
 * @param {string} file e.g. "pages/features/index.vue" or "pages/pricing.de.vue"
 * @returns {string|undefined} e.g. "/features/" or "/de/preise/"; nothing for listings and dynamic pages
 */
export function routeForPageFile(file) {
  const [, name, locale] = file.match(PAGE_FILE) || []
  if (!name) return undefined
  const route = withTrailingSlash(`/${name.replace(/(^|\/)index$/, '')}`)
  if (!locale) return route
  return TRANSLATIONS.find((entry) => entry[DEFAULT_LOCALE] === route)?.[locale]
}

/**
 * @param {string} log output of the git log command in getPageDates, newest commit first
 * @returns {Record<string, string>} e.g. {"/pricing/": "2026-12-29T17:02:11+05:30"}
 */
export function parsePageDates(log) {
  const dates = {}
  let date
  for (const line of log.split('\n')) {
    if (line.startsWith('@')) date = line.slice(1)
    else if (line) {
      const route = routeForPageFile(line)
      if (route) dates[route] ??= date
    }
  }
  return dates
}

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })

/**
 * The date each page's own file last changed, by URL. On master that is the date its pull request
 * was merged, so the day it went live. A shallow clone has no history and would
 * date every page to the latest commit, so it returns nothing there.
 * @returns {Record<string, string>}
 */
export function getPageDates() {
  try {
    if (git('rev-parse', '--is-shallow-repository').trim() !== 'false') throw new Error('the git history is not here')
    return parsePageDates(
      git('log', '--first-parent', '-m', '--format=@%cI', '--name-only', '--no-renames', '--', 'pages'),
    )
  } catch (error) {
    console.warn(`[sitemap] Page dates not updated: ${error.message}`)
    return {}
  }
}
