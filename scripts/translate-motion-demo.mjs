// Builds the translated copies of the AI form builder demo that the home page embeds
// (public/ai-form-builder-motion/index.html -> index.de.html, index.es.html, ...).
//
// The demo is an exported animation with its text inline, so a translation is a
// list of exact replacements, one file per language in i18n/motion-demo/. Run this
// again after the English demo or a translation changes; it stops and names any
// English text it can no longer find or has no translation for.
//
//   node scripts/translate-motion-demo.mjs
//
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import * as de from '../i18n/motion-demo/de.js'
import * as es from '../i18n/motion-demo/es.js'
import * as fr from '../i18n/motion-demo/fr.js'
import * as pt from '../i18n/motion-demo/pt.js'
import { recordTranslation } from './check-translations.mjs'

export const DEMO_WORDS = { de, es, pt, fr }

const DIR = fileURLToPath(new URL('../public/ai-form-builder-motion/', import.meta.url))
const SOURCE = 'public/ai-form-builder-motion/index.html'

// Script strings that are code, not text: field types, CSS keywords and the
// reduced-motion query. CSS colours, variables and sizes are recognised below.
const CODE = new Set([
  'function',
  '(prefers-reduced-motion: reduce)',
  'text',
  'choice',
  'long',
  'file',
  'check',
  'flex',
  'none',
  'transparent',
])
const CSS_VALUE = /^(var\(--[\w-]+\)|#[\da-f]{3,8}|(-?[\d.]+(px|s|ms|%|em|rem)?\s*)+)$/i

const DEMO_SCRIPT = /<script\b[^>]*\btype=["']text\/x-dc["'][^>]*>[\s\S]*?<\/script>/gi
// Stands in for the animation script while the markup around it is translated.
const HOLE = '\u0000\u0000'

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Text a visitor sees: text between tags, and labels in attributes.
const markupText = (markup) => {
  const body = markup.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<script[\s\S]*?<\/script>/g, '')
  return [
    ...[...body.matchAll(/>([^<]+)</g)].map((m) => m[1]),
    ...[...body.matchAll(/\s(?:aria-label|title|placeholder|alt)=(["'])(.*?)\1/g)].map((m) => m[2]),
  ]
    .map((text) => text.replace(/\{\{[^}]*\}\}/g, '').trim())
    .filter((text) => /\p{L}/u.test(text))
}

// Every string literal in the script with a letter in it, except code.
const scriptText = (script) =>
  [...script.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`([^`]*)`/g)]
    .map((m) => (m[1] ?? m[2] ?? m[3].replace(/\$\{[^}]*\}/g, '')).replace(/\\(.)/g, '$1').trim())
    .filter((text) => /\p{L}/u.test(text) && !CODE.has(text) && !CSS_VALUE.test(text))

/**
 * @param {string} html the English demo
 * @param {string} locale a language in DEMO_WORDS, e.g. "de"
 * @returns {string} the demo in that language
 * @throws {Error} naming English text that's gone from the demo or has no translation
 */
export function translateDemo(html, locale) {
  const { TEXT, SCRIPT, KEEP } = DEMO_WORDS[locale]
  const missing = []
  const scripts = html.match(DEMO_SCRIPT) ?? []
  if (scripts.length !== 1) throw new Error(`Expected one text/x-dc script in the demo, found ${scripts.length}`)
  if (!html.includes('<html>')) throw new Error('The demo no longer starts with a plain <html> tag')

  let [script] = scripts
  let markup = html.replace(script, HOLE).replace('<html>', `<html lang="${locale}">`)
  for (const [en, translated] of TEXT) {
    const re = new RegExp(`>(\\s*)${escape(en)}(\\s*)<`, 'g')
    if (!re.test(markup)) missing.push(en)
    markup = markup.replace(re, (_, before, after) => `>${before}${translated}${after}<`)
  }

  for (const [en, translated] of SCRIPT) {
    const quoted = [`'${en}'`, `"${en}"`].filter((q) => script.includes(q))
    if (!quoted.length) missing.push(en)
    for (const q of quoted) script = script.replaceAll(q, q[0] + translated.replaceAll(q[0], `\\${q[0]}`) + q[0])
  }
  if (missing.length) throw new Error(`English text not found in the demo:\n  ${missing.join('\n  ')}`)

  // Anything left that isn't a translation is new or changed English text.
  const known = new Set([...KEEP, ...[...TEXT, ...SCRIPT].map(([, translated]) => translated)])
  const scriptBody = script.slice(script.indexOf('>') + 1, script.lastIndexOf('</script>'))
  const untranslated = [...new Set([...markupText(markup), ...scriptText(scriptBody)])].filter(
    (text) => !known.has(text),
  )
  if (untranslated.length)
    throw new Error(`Text in the demo has no translation (${locale}) yet:\n  ${untranslated.join('\n  ')}`)

  return markup.replace(HOLE, () => script)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const locale of Object.keys(DEMO_WORDS)) {
    const file = `index.${locale}.html`
    writeFileSync(`${DIR}${file}`, translateDemo(readFileSync(`${DIR}index.html`, 'utf8'), locale))
    recordTranslation(`public/ai-form-builder-motion/${file}`, [SOURCE])
    console.log(`Wrote ${file}`)
  }
}
