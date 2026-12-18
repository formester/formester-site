import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { DEFAULT_LOCALE, LOCALES, TRANSLATIONS } from '../i18n/routes.js'
import {
  blobHash,
  missingTranslations,
  readRecord,
  recordTranslation,
  staleTranslations,
} from '../scripts/check-translations.mjs'
import { DEMO_WORDS, translateDemo } from '../scripts/translate-motion-demo.mjs'
import { translatedFile } from '../utils/translatedPages.js'

const ROOT = new URL('../', import.meta.url).pathname
const DEMO = `${ROOT}public/ai-form-builder-motion/`

function tempRoot(files) {
  const root = `${mkdtempSync(join(tmpdir(), 'translations-'))}/`
  for (const [file, contents] of Object.entries(files)) {
    mkdirSync(join(root, file, '..'), { recursive: true })
    writeFileSync(join(root, file), contents)
  }
  return root
}

// The English page file behind a route path, e.g. "/pricing/" -> "pages/pricing.vue".
const pageFile = (path) =>
  [`pages${path}index.vue`, `pages${path.slice(0, -1)}.vue`].find((file) => existsSync(`${ROOT}${file}`))

test('blobHash gives the same id as git hash-object', () => {
  assert.equal(blobHash('hello\n'), 'ce013625030ba8dba906f756967f9e9ca394464a')
  assert.equal(blobHash('Größe\n'), blobHash(Buffer.from('Größe\n')))
})

test('a translation goes stale when its English source changes or is deleted', () => {
  const root = tempRoot({
    'pages/index.vue': 'Hello',
    'pages/pricing.vue': 'Pricing',
    'pages/index.de.vue': 'Hallo',
    'pages/pricing.de.vue': 'Preise',
  })
  try {
    recordTranslation('pages/index.de.vue', ['pages/index.vue'], root)
    recordTranslation('pages/pricing.de.vue', ['pages/pricing.vue'], root)
    assert.deepEqual(staleTranslations(readRecord(root), root), [])

    writeFileSync(`${root}pages/index.vue`, 'Hello again')
    unlinkSync(`${root}pages/pricing.vue`)
    const stale = staleTranslations(readRecord(root), root)
    assert.deepEqual(
      stale.map(({ target, source, current }) => [target, source, current]),
      [
        ['pages/index.de.vue', 'pages/index.vue', blobHash('Hello again')],
        ['pages/pricing.de.vue', 'pages/pricing.vue', null],
      ],
    )
    assert.equal(stale[0].recorded, blobHash('Hello'))
  } finally {
    rmSync(root, { recursive: true })
  }
})

test('a deleted translation is reported, not counted as up to date', () => {
  const root = tempRoot({ 'pages/index.vue': 'Hello', 'pages/index.de.vue': 'Hallo' })
  try {
    recordTranslation('pages/index.de.vue', ['pages/index.vue'], root)
    assert.deepEqual(missingTranslations(readRecord(root), root), [])
    unlinkSync(`${root}pages/index.de.vue`)
    assert.deepEqual(missingTranslations(readRecord(root), root), ['pages/index.de.vue'])
  } finally {
    rmSync(root, { recursive: true })
  }
})

test('marking a translation done keeps its sources and refreshes their hashes', () => {
  const root = tempRoot({ 'pages/index.vue': 'Hello', 'i18n/messages/en.js': 'en', 'pages/index.de.vue': 'Hallo' })
  try {
    recordTranslation('pages/index.de.vue', ['pages/index.vue', 'i18n/messages/en.js'], root)
    writeFileSync(`${root}pages/index.vue`, 'Hello again')
    recordTranslation('pages/index.de.vue', [], root)
    assert.deepEqual(readRecord(root), {
      'pages/index.de.vue': { 'pages/index.vue': blobHash('Hello again'), 'i18n/messages/en.js': blobHash('en') },
    })
  } finally {
    rmSync(root, { recursive: true })
  }
})

test('marking a translation done fails for a missing file or an unknown source', () => {
  const root = tempRoot({ 'pages/index.vue': 'Hello', 'pages/pricing.de.vue': 'Preise' })
  try {
    // A typo in the translated file's path.
    assert.throws(
      () => recordTranslation('pages/indx.de.vue', ['pages/index.vue'], root),
      /indx\.de\.vue is not a file/,
    )
    assert.throws(() => recordTranslation('pages/pricing.de.vue', [], root), /no English sources/)
    assert.throws(
      () => recordTranslation('pages/pricing.de.vue', ['pages/pricing.vue'], root),
      /pricing\.vue is not a file/,
    )
    // A folder is not a translated file.
    assert.throws(() => recordTranslation('pages', ['pages/index.vue'], root), /is not a file/)
    assert.ok(!existsSync(`${root}i18n/translated-from.json`), 'a failed call still wrote the record')
  } finally {
    rmSync(root, { recursive: true })
  }
})

test('every translated page records the English page it came from', () => {
  const record = readRecord()
  for (const entry of TRANSLATIONS) {
    const english = pageFile(entry[DEFAULT_LOCALE])
    assert.ok(english, `no page file for ${entry[DEFAULT_LOCALE]}`)
    for (const [locale, path] of Object.entries(entry)) {
      if (locale === DEFAULT_LOCALE) continue
      const file = translatedFile(english, locale)
      assert.ok(existsSync(`${ROOT}${file}`), `no page file for ${path}`)
      assert.ok(
        record[file]?.[english],
        `i18n/translated-from.json doesn't record ${file} as translated from ${english}`,
      )
    }
  }
  assert.deepEqual(missingTranslations(record), [])
})

test('every translated shared file records the English file it came from', () => {
  const record = readRecord()
  const copies = {
    'i18n/messages/en.js': (code) => `i18n/messages/${code}.js`,
    'constants/plan.js': (code) => `constants/plan.${code}.js`,
    'public/ai-form-builder-motion/index.html': (code) => `public/ai-form-builder-motion/index.${code}.html`,
  }
  for (const code of Object.keys(LOCALES).filter((locale) => locale !== DEFAULT_LOCALE)) {
    for (const [english, copy] of Object.entries(copies)) {
      const file = copy(code)
      if (!existsSync(`${ROOT}${file}`)) continue
      assert.ok(
        record[file]?.[english],
        `i18n/translated-from.json doesn't record ${file} as translated from ${english}`,
      )
    }
  }
})

test('no translation is behind its English source', () => {
  const stale = staleTranslations(readRecord()).map(({ target, source }) => `${target} (${source} changed)`)
  assert.deepEqual(stale, [], 'update these, then run node scripts/check-translations.mjs --done <file>')
})

test('the translated AI builder demos are built from the current English demo', () => {
  for (const locale of Object.keys(DEMO_WORDS)) {
    const file = `index.${locale}.html`
    const built = translateDemo(readFileSync(`${DEMO}index.html`, 'utf8'), locale)
    assert.ok(
      built === readFileSync(`${DEMO}${file}`, 'utf8'),
      `${file} is out of date: run node scripts/translate-motion-demo.mjs`,
    )
    assert.match(built, new RegExp(`<html lang="${locale}">`))
  }
})

test('the demo build stops on English text it has no translation for', () => {
  const html = readFileSync(`${DEMO}index.html`, 'utf8')
  const untranslated = (changed, text) =>
    assert.throws(() => translateDemo(changed, 'de'), new RegExp(`no translation \\(de\\) yet:\n {2}${text}`))

  // One of two copies of a label changed, in the markup and in the script.
  untranslated(
    html.replace('Drop files or browse · PDF, DOCX, PNG', 'Drag files or browse · PDF, DOCX, PNG'),
    'Drag files',
  )
  untranslated(html.replace("'Ready to publish'", "'Saving draft'"), 'Saving draft')
  // A lowercase one-word label.
  untranslated(html.replace("'waiting on you'", "'pending'"), 'pending')
  // New labels: an aria-label, a single-quoted title, and markup after the animation script.
  untranslated(html.replace('<html>', '<html><div aria-label="Close panel"></div>'), 'Close panel')
  untranslated(html.replace('<html>', "<html><div title='Open menu'></div>"), 'Open menu')
  untranslated(html.replace('</body>', '<button>Close</button></body>'), 'Close')

  // Code strings pass: a new CSS size is fine.
  assert.doesNotThrow(() => translateDemo(html.replace("'transparent'", "'1px 2px'"), 'de'))
  assert.throws(() => translateDemo(`${html}<script data-x type="text/x-dc"></script>`, 'de'), /found 2/)
})
