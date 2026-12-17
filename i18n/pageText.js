import { localizedPath } from './routes.js'

// Helpers for the page text in i18n/pages/<page>/<language>.js. Links in that
// text are Markdown with the English path, e.g. [pricing](/pricing/).

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g

/**
 * Points every Markdown link in a page's text at the `locale` version of its
 * target, so a text file never needs editing when another page gets translated.
 * @param {*} text a string, or an object or array of them
 * @param {string} locale e.g. "de"
 * @param {Array<Record<string, string>>} [translations]
 * @returns {*} a copy, e.g. "[Preise](/pricing/)" becomes "[Preise](/de/preise/)"
 */
export function localizeLinks(text, locale, translations) {
  if (typeof text === 'string') {
    return text.replace(LINK, (_, label, href) => `[${label}](${localizedPath(href, locale, translations)})`)
  }
  if (Array.isArray(text)) return text.map((item) => localizeLinks(item, locale, translations))
  if (text && typeof text === 'object') {
    return Object.fromEntries(
      Object.entries(text).map(([key, value]) => [key, localizeLinks(value, locale, translations)]),
    )
  }
  return text
}

/**
 * Splits text at its Markdown links.
 * @param {string} text e.g. "See [pricing](/pricing/)."
 * @returns {Array<{text: string, href?: string}>} e.g. [{text: "See "}, {text: "pricing", href: "/pricing/"}, {text: "."}]
 */
export function splitLinks(text) {
  const parts = []
  let end = 0
  for (const match of text.matchAll(LINK)) {
    if (match.index > end) parts.push({ text: text.slice(end, match.index) })
    parts.push({ text: match[1], href: match[2] })
    end = match.index + match[0].length
  }
  if (end < text.length) parts.push({ text: text.slice(end) })
  return parts
}

/**
 * Splits a title into the parts the heading components take. Words between **
 * are highlighted.
 * @param {string} title e.g. "Make a **free survey**"
 * @param {object} [options] added to every part, e.g. { color: '#000000' }
 * @returns {Array<{text: string, highlight: boolean}>}
 *   e.g. [{text: "Make a ", highlight: false}, {text: "free survey", highlight: true}]
 */
export function heading(title, options) {
  return title
    .split('**')
    .map((text, index) => ({ text, highlight: index % 2 === 1, ...options }))
    .filter(({ text }) => text)
}
