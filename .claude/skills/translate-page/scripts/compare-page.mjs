// Compares translated pages with their English source on the running dev server:
// headings, numbers, links, structured data, leftover English text, dashes and
// search terms.
//
//   node .claude/skills/translate-page/scripts/compare-page.mjs de
//       every German page in i18n/routes.js
//   node .claude/skills/translate-page/scripts/compare-page.mjs de /pricing/
//       one page, by its English path
//   ... --terms "fragebogen erstellen,online fragebogen"
//       also shows where each search term appears
//   ... --text /some/folder
//       also saves the text of both pages, to read them side by side
//
// Every difference is something to check, not always a mistake. No difference
// doesn't mean the page is right either: it can't tell a wrong sentence, a wrong
// unit ("per month" or "per year"), or text that only appears after a click. Nav
// and footer are left out, since they come from i18n/messages.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { LOCALES, SITE_URL, TRANSLATIONS, localizedPath } from '../../../../i18n/routes.js'

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000'
const BLOCKS =
  'div|p|li|ul|ol|section|article|h[1-6]|tr|td|th|table|button|blockquote|figure|figcaption|dt|dd|summary|details|header|a|label|option|br'

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
const decode = (text) =>
  text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (match, code) => {
    if (code[0] !== '#') return ENTITIES[code] ?? match
    return String.fromCodePoint(/^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1)))
  })
const clean = (html) =>
  decode(html.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()

// The page without head, nav, footer, scripts and icons.
function pageBody(html) {
  return html
    .replace(/<!--.*?-->/gs, '')
    .replace(/<(script|style|svg|noscript)\b.*?<\/\1>/gs, '')
    .replace(/<(head|nav|footer)\b.*?<\/\1>/gs, '')
}

// Facts search engines read from the JSON-LD: prices, ratings and FAQ questions.
function readStructuredData(html) {
  const facts = []
  const questions = []
  const walk = (value) => {
    if (Array.isArray(value)) return value.forEach(walk)
    if (!value || typeof value !== 'object') return
    if (value['@type'] === 'Question') questions.push(clean(String(value.name ?? '')))
    for (const [key, child] of Object.entries(value)) {
      const isFact = /^(price|lowPrice|highPrice|priceCurrency|billingIncrement|\w*Rating|\w*Count)$/.test(key)
      if (isFact && typeof child !== 'object')
        facts.push(`${key}: ${Number(child) || Number(child) === 0 ? Number(child) : child}`)
      else walk(child)
    }
  }
  for (const [, json] of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>(.*?)<\/script>/gs))
    walk(JSON.parse(json))
  return { facts, questions }
}

function readPage(html) {
  const body = pageBody(html)
  const attributes = [...body.matchAll(/\s(?:alt|placeholder|aria-label|title)="([^"]+)"/g)].map(([, v]) => decode(v))
  const text = body
    .replace(/<h([1-6])\b[^>]*>/g, '\n[h$1] ')
    .replace(new RegExp(`</?(${BLOCKS})\\b[^>]*>`, 'g'), '\n')
    .split('\n')
    .map(clean)
    .filter((line) => line && !/^\[h\d\]$/.test(line))
  const labels = [...body.matchAll(/<(a|button|label)\b[^>]*>(.*?)<\/\1>/gs)].map(([, , label]) => clean(label))
  return {
    intro: clean(body.match(/<h1\b.*?<p\b[^>]*>(.*?)<\/p>/s)?.[1] ?? ''),
    labels: [...labels, ...attributes].filter(Boolean),
    structured: readStructuredData(html),
    title: clean(html.match(/<title>(.*?)<\/title>/s)?.[1] ?? ''),
    description: decode(html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] ?? ''),
    headings: [...body.matchAll(/<h([1-6])\b[^>]*>(.*?)<\/h\1>/gs)].map(([, level, h]) => ({ level, text: clean(h) })),
    links: [...body.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map(
      ([, href]) => decode(href).replace(SITE_URL, '') || '/',
    ),
    attributes,
    text,
  }
}

// The numbers in a line, with their currency or percent sign. Reads the language's
// own separators, so "$1,000.50" and "1.000,50 $" both give "$1000.50".
function numbers(line, lang) {
  const parts = new Intl.NumberFormat(lang, { useGrouping: 'always' }).formatToParts(12345.6)
  const separator = (type) => parts.find((part) => part.type === type).value.replace(/\s/, ' ')
  const group = separator('group')
  const decimal = separator('decimal')
  const grouped = `\\d{1,3}(?:[${group}]\\d{3})+(?:[${decimal}]\\d+)?(?!\\d)`
  const pattern = new RegExp(`([$€£])?\\s?(${grouped}|\\d+(?:[.,]\\d+)*)(?:\\s?([$€£%])(?!\\d))?`, 'g')
  return [...line.replace(/[\u00a0\u202f]/g, ' ').matchAll(pattern)].map(([, before = '', number, after = '']) => {
    const isGrouped = new RegExp(`^${grouped}$`).test(number)
    const value = (isGrouped ? number.replaceAll(group, '') : number).replace(decimal, '.')
    return after === '%' ? `${before}${value}%` : `${before || after}${value}`
  })
}

// Lines whose numbers have no partner in the other page. Lines are matched in page
// order, so two plans with swapped prices show up even though no number is missing.
function numberDifferences(en, page, lang) {
  const withNumbers = (lines, language) =>
    lines
      .map((text) => ({ text, found: numbers(text.replace(/^\[h\d\] /, ''), language) }))
      .filter(({ found }) => found.length)
  const a = withNumbers(en, 'en')
  const b = withNumbers(page, lang)
  const key = ({ found }) => [...found].sort().join(' ')

  // Longest common run of lines, from the end.
  const size = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      size[i][j] = key(a[i]) === key(b[j]) ? size[i + 1][j + 1] + 1 : Math.max(size[i + 1][j], size[i][j + 1])

  const result = []
  const add = (label, { found, text }) => result.push(`${label} [${found.join(' ')}] ${shorten(text)}`)
  let [i, j] = [0, 0]
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && key(a[i]) === key(b[j])) {
      if (a[i].found.join() !== b[j].found.join()) {
        add('order, English:', a[i])
        add('order, here:   ', b[j])
      }
      i++
      j++
    } else if (j >= b.length || (i < a.length && size[i + 1][j] >= size[i][j + 1])) add('English:', a[i++])
    else add('here:   ', b[j++])
  }
  return result
}

// What is in `a` but not in `b`, counting repeats: ["4.7", "33 (x2)"].
function missingFrom(a, b) {
  const counts = new Map()
  for (const value of a) counts.set(value, (counts.get(value) ?? 0) + 1)
  for (const value of b) counts.set(value, (counts.get(value) ?? 0) - 1)
  return [...counts].filter(([, n]) => n > 0).map(([value, n]) => (n > 1 ? `${value} (x${n})` : value))
}

const url = (href) => new URL(href, SITE_URL)
const isAppAuth = (href) =>
  url(href).hostname === 'app.formester.com' && /^\/users\/sign_(up|in)\/?$/.test(url(href).pathname)
function withoutLocale(href) {
  if (!isAppAuth(href)) return href
  const link = url(href)
  link.searchParams.delete('locale')
  return link.href
}

const shorten = (text) => (text.length > 150 ? `${text.slice(0, 150)}…` : text)

function report(label, values) {
  if (!values.length) return
  console.log(`  ${label}:`)
  for (const value of values) console.log(`    ${value}`)
}

function comparePages(en, page, locale) {
  const { lang } = LOCALES[locale]
  console.log(`  title (${page.title.length}): ${page.title}`)
  console.log(`  description (${page.description.length}): ${page.description}`)

  const levels = (p) => [1, 2, 3, 4].map((n) => p.headings.filter((h) => Number(h.level) === n).length).join('/')
  const same = levels(en) === levels(page)
  console.log(`  h1/h2/h3/h4: ${levels(en)} in English, ${levels(page)} here${same ? '' : '  <-- different'}`)

  report('Lines with different numbers', numberDifferences(en.text, page.text, lang))
  report('Structured data only in English', missingFrom(en.structured.facts, page.structured.facts))
  report('Structured data only here', missingFrom(page.structured.facts, en.structured.facts))
  const pageText = page.text.join('\n')
  report(
    'FAQ questions in the structured data but not on the page',
    page.structured.questions.filter((question) => !pageText.includes(question)),
  )

  // "4.7" where the language writes "4,7". Section and version numbers ("4.4") are fine.
  const usesDecimalComma = (1.5).toLocaleString(lang).includes(',')
  report(
    'English number format? (section and version numbers are fine)',
    usesDecimalComma ? page.text.flatMap((line) => line.match(/.{0,40}\d\.\d{1,2}(?![\d.]).{0,20}/g) ?? []) : [],
  )

  const expected = en.links.map((href) => withoutLocale(localizedPath(href, locale)))
  const actual = page.links.map(withoutLocale)
  report('Links missing here', missingFrom(expected, actual))
  report('Links only here', missingFrom(actual, expected))
  report(
    `App links without ?locale=${lang}`,
    [...new Set(page.links)].filter((href) => isAppAuth(href) && url(href).searchParams.get('locale') !== lang),
  )

  const enLines = new Set([...en.text, ...en.attributes])
  const lines = [...new Set([...page.text, ...page.attributes])]
  const words = (line) => (line.match(/\p{L}{2,}/gu) ?? []).length
  report(
    'Same text as English (names and CMS template cards are fine)',
    lines.filter((line) => enLines.has(line) && words(line) >= 3).map(shorten),
  )
  const short = [...new Set(page.labels)].filter((label) => en.labels.includes(label) && [1, 2].includes(words(label)))
  report('Short labels same as English (names are fine)', short.length ? [short.join(' | ')] : [])
  report('Dashes', [page.title, page.description, ...lines].filter((line) => /[–—]/.test(line)).map(shorten))
}

// Counts whole words only: "daten" is not found in "Datenschutz".
function showTerms(page, terms) {
  const normal = (text) =>
    ` ${
      text
        .toLowerCase()
        .match(/[\p{L}\d]+/gu)
        ?.join(' ') ?? ''
    } `
  const headings = (isH1) => page.headings.filter((h) => (h.level === '1') === isH1).map((h) => h.text)
  const places = {
    title: [page.title],
    description: [page.description],
    h1: headings(true),
    'first paragraph': [page.intro],
    subheading: headings(false),
  }
  const text = normal(page.text.join(' '))
  console.log('  Search terms (exact words; other word forms are not counted):')
  for (const term of terms.map(normal)) {
    const found = Object.entries(places).flatMap(([place, values]) => {
      if (values.some((value) => normal(value).includes(term))) return place
      const hasWords = (value) =>
        term
          .trim()
          .split(' ')
          .every((word) => normal(value).includes(` ${word} `))
      return values.some(hasWords) ? `${place} (words apart)` : []
    })
    const count = text.split(term.trimEnd()).filter((_, i, all) => i && /^( |$)/.test(all[i])).length
    console.log(`    ${term.trim()}: ${found.join(', ') || 'not in title or headings'}; ${count}x in the text`)
  }
}

async function getPage(path) {
  const response = await fetch(BASE_URL + path)
  if (!response.ok) throw new Error(`${path} returned ${response.status}`)
  return readPage(await response.text())
}

function parseArgs(args) {
  const options = { terms: [], positional: [] }
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--terms') options.terms = (args[++i] ?? '').split(',').filter((term) => term.trim())
    else if (args[i] === '--text') options.textDir = args[++i]
    else options.positional.push(args[i])
  }
  return options
}

const { positional, terms, textDir } = parseArgs(process.argv.slice(2))
const [locale, englishPath] = positional
const entries = TRANSLATIONS.filter((entry) => entry[locale] && (!englishPath || entry.en === englishPath))
if (!locale || locale === 'en' || !entries.length) {
  console.error('Usage: compare-page.mjs <language> [english path] [--terms "a,b"] [--text folder]')
  console.error('The page must be in TRANSLATIONS in i18n/routes.js.')
  process.exit(2)
}

for (const entry of entries) {
  console.log(`\n${entry.en} -> ${entry[locale]}`)
  const [en, page] = await Promise.all([getPage(entry.en), getPage(entry[locale])])
  comparePages(en, page, locale)
  if (terms.length) showTerms(page, terms)
  if (textDir) {
    mkdirSync(textDir, { recursive: true })
    const name = entry.en.replaceAll('/', '') || 'home'
    writeFileSync(join(textDir, `${name}.en.txt`), en.text.join('\n'))
    writeFileSync(join(textDir, `${name}.${locale}.txt`), page.text.join('\n'))
  }
}
