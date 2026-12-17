import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import test from 'node:test'
import { DEFAULT_LOCALE } from '../i18n/routes.js'
import { heading, localizeLinks, splitLinks } from '../i18n/pageText.js'
import { addTranslatedPages } from '../utils/translatedPages.js'

const TEXT_DIR = fileURLToPath(new URL('../i18n/pages/', import.meta.url))
const PRICING = { en: '/pricing/', de: '/de/preise/' }

const linkTargets = (text) => splitLinks(text).flatMap((part) => part.href ?? [])
const strings = (text) => (typeof text === 'string' ? [text] : Object.values(text ?? {}).flatMap(strings))
const kind = (value) => (Array.isArray(value) ? 'list' : value === null ? 'null' : typeof value)

/**
 * What's wrong with one language's text compared with the English one.
 * @returns {string[]} e.g. ["faq.items.2.answer is undefined, English has string"]
 */
function textProblems(text, english, path = '') {
  if (kind(text) !== kind(english)) return [`${path} is ${kind(text)}, English has ${kind(english)}`]
  if (typeof text === 'string') {
    if (!text.trim() && english) return [`${path} is empty`]
    // Link syntax TextWithLinks can't read, e.g. a space or a bracket in the address.
    const unread = splitLinks(text).some((part) => (part.href ? part.href.includes('(') : part.text.includes('](')))
    return unread ? [`${path} has a broken link: ${text}`] : []
  }
  if (Array.isArray(text)) {
    // Only the FAQ may differ in length: a language can answer its own searches there.
    const length = path !== 'faq.items' && text.length !== english.length
    return [
      ...(length ? [`${path} has ${text.length} items, English has ${english.length}`] : []),
      ...text.flatMap((item, i) => textProblems(item, english[i] ?? english[0], `${path}.${i}`)),
    ]
  }
  if (text && typeof text === 'object') {
    const keys = new Set([...Object.keys(english), ...Object.keys(text)])
    return [...keys].flatMap((key) => textProblems(text[key], english[key], path ? `${path}.${key}` : key))
  }
  return []
}

// Every folder with text files, e.g. "questionnaire-maker" or "features/conditional-logic".
const folders = new Map()
for (const file of readdirSync(TEXT_DIR, { recursive: true }).filter((name) => name.endsWith('.js'))) {
  folders.set(dirname(file), [...(folders.get(dirname(file)) ?? []), file])
}

for (const [folder, files] of folders) {
  test(`every language of ${folder} has the same text and links as English`, async () => {
    const read = async (file) => (await import(join(TEXT_DIR, file))).default
    const english = await read(join(folder, `${DEFAULT_LOCALE}.js`))
    const links = (text) => [...new Set(strings(text).flatMap(linkTargets))].sort()
    for (const file of files) {
      const text = await read(file)
      assert.deepEqual(textProblems(text, english), [], file)
      assert.deepEqual(links(text), links(english), `${file} links to other pages than English`)
    }
  })
}

test('a language with missing text or a broken link is named', () => {
  const english = { title: 'A', list: ['a', 'b'], faq: { items: [{ question: 'q', answer: 'a' }] } }
  const german = (changes) => textProblems({ ...structuredClone(english), ...changes }, english)
  const faq = { question: 'q', answer: 'a' }

  assert.deepEqual(german({}), [])
  assert.deepEqual(german({ faq: { items: [faq, faq] } }), [])
  assert.deepEqual(german({ faq: { items: [faq, { question: 'q' }] } }), [
    'faq.items.1.answer is undefined, English has string',
  ])
  assert.deepEqual(german({ list: ['a'] }), ['list has 1 items, English has 2'])
  assert.deepEqual(german({ title: ' ' }), ['title is empty'])
  assert.deepEqual(german({ extra: 'x' }), ['extra is string, English has undefined'])
  assert.match(german({ title: '[a](/b?c=(d))' })[0], /title has a broken link/)
  assert.match(german({ title: '[a](/b c/)' })[0], /title has a broken link/)
})

test('links in page text go to the translated page when there is one', () => {
  const text = { intro: 'Siehe [Preise](/pricing/) und [Hilfe](/help/).', list: ['[Preise](/pricing/#faq)'], count: 3 }
  assert.deepEqual(localizeLinks(text, 'de', [PRICING]), {
    intro: 'Siehe [Preise](/de/preise/) und [Hilfe](/help/).',
    list: ['[Preise](/de/preise/#faq)'],
    count: 3,
  })
  assert.deepEqual(localizeLinks(text, 'en', [PRICING]), text)
})

test('text is split at its links', () => {
  assert.deepEqual(splitLinks('See [pricing](/pricing/).'), [
    { text: 'See ' },
    { text: 'pricing', href: '/pricing/' },
    { text: '.' },
  ])
  assert.deepEqual(splitLinks('[A](/a/) [B](/b/)'), [
    { text: 'A', href: '/a/' },
    { text: ' ' },
    { text: 'B', href: '/b/' },
  ])
  assert.deepEqual(splitLinks('No links (here) [or here].'), [{ text: 'No links (here) [or here].' }])
})

test('words between ** are highlighted in a title', () => {
  assert.deepEqual(heading('Make a **free survey** now'), [
    { text: 'Make a ', highlight: false },
    { text: 'free survey', highlight: true },
    { text: ' now', highlight: false },
  ])
  assert.deepEqual(heading('**Free** surveys', { color: '#000000' }), [
    { text: 'Free', highlight: true, color: '#000000' },
    { text: ' surveys', highlight: false, color: '#000000' },
  ])
})

test('a translated path uses the English page file', () => {
  const pages = [
    { name: 'index', path: '/', file: 'pages/index.vue' },
    { name: 'pricing', path: '/pricing', file: 'pages/pricing.vue' },
  ]
  addTranslatedPages(pages, [{ en: '/', de: '/de/', fr: '/fr/' }, PRICING])
  assert.deepEqual(pages.slice(2), [
    { name: 'index-de', path: '/de', file: 'pages/index.vue' },
    { name: 'index-fr', path: '/fr', file: 'pages/index.vue' },
    { name: 'pricing-de', path: '/de/preise', file: 'pages/pricing.vue' },
  ])
  assert.throws(() => addTranslatedPages([], [PRICING]), /\/pricing\/ is in i18n\/routes\.js but has no page file/)
  assert.throws(() => addTranslatedPages(pages, [PRICING]), /\/de\/preise\/ has its own page file/)
})
