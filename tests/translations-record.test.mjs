import assert from 'node:assert/strict'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { DEFAULT_LOCALE, TRANSLATIONS } from '../i18n/routes.js'
import {
  blobHash,
  missingTranslations,
  readRecord,
  recordTranslation,
  staleTranslations,
} from '../scripts/check-translations.mjs'
import { translateDemo } from '../scripts/translate-motion-demo.mjs'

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

// The page file behind a route path, e.g. "/de/" -> "pages/de/index.vue".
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
    'pages/de/index.vue': 'Hallo',
    'pages/de/preise.vue': 'Preise',
  })
  try {
    recordTranslation('pages/de/index.vue', ['pages/index.vue'], root)
    recordTranslation('pages/de/preise.vue', ['pages/pricing.vue'], root)
    assert.deepEqual(staleTranslations(readRecord(root), root), [])

    writeFileSync(`${root}pages/index.vue`, 'Hello again')
    unlinkSync(`${root}pages/pricing.vue`)
    const stale = staleTranslations(readRecord(root), root)
    assert.deepEqual(
      stale.map(({ target, source, current }) => [target, source, current]),
      [
        ['pages/de/index.vue', 'pages/index.vue', blobHash('Hello again')],
        ['pages/de/preise.vue', 'pages/pricing.vue', null],
      ],
    )
    assert.equal(stale[0].recorded, blobHash('Hello'))
  } finally {
    rmSync(root, { recursive: true })
  }
})

test('a deleted translation is reported, not counted as up to date', () => {
  const root = tempRoot({ 'pages/index.vue': 'Hello', 'pages/de/index.vue': 'Hallo' })
  try {
    recordTranslation('pages/de/index.vue', ['pages/index.vue'], root)
    assert.deepEqual(missingTranslations(readRecord(root), root), [])
    unlinkSync(`${root}pages/de/index.vue`)
    assert.deepEqual(missingTranslations(readRecord(root), root), ['pages/de/index.vue'])
  } finally {
    rmSync(root, { recursive: true })
  }
})

test('marking a translation done keeps its sources and refreshes their hashes', () => {
  const root = tempRoot({ 'pages/index.vue': 'Hello', 'i18n/messages/en.js': 'en', 'pages/de/index.vue': 'Hallo' })
  try {
    recordTranslation('pages/de/index.vue', ['pages/index.vue', 'i18n/messages/en.js'], root)
    writeFileSync(`${root}pages/index.vue`, 'Hello again')
    recordTranslation('pages/de/index.vue', [], root)
    assert.deepEqual(readRecord(root), {
      'pages/de/index.vue': { 'pages/index.vue': blobHash('Hello again'), 'i18n/messages/en.js': blobHash('en') },
    })
  } finally {
    rmSync(root, { recursive: true })
  }
})

test('marking a translation done fails for a missing file or an unknown source', () => {
  const root = tempRoot({ 'pages/index.vue': 'Hello', 'pages/de/preise.vue': 'Preise' })
  try {
    // A typo in the translated file's path.
    assert.throws(() => recordTranslation('pages/de/indx.vue', ['pages/index.vue'], root), /indx\.vue is not a file/)
    assert.throws(() => recordTranslation('pages/de/preise.vue', [], root), /no English sources/)
    assert.throws(
      () => recordTranslation('pages/de/preise.vue', ['pages/pricing.vue'], root),
      /pricing\.vue is not a file/,
    )
    // A folder is not a translated file.
    assert.throws(() => recordTranslation('pages/de', ['pages/index.vue'], root), /is not a file/)
    assert.ok(!existsSync(`${root}i18n/translated-from.json`), 'a failed call still wrote the record')
  } finally {
    rmSync(root, { recursive: true })
  }
})

test('every translation records the English file it came from and is up to date with it', () => {
  const record = readRecord()
  for (const entry of TRANSLATIONS) {
    // Pages with one layout for every language keep their text in i18n/pages/<page>/.
    const text = `i18n/pages/${entry[DEFAULT_LOCALE].slice(1, -1) || 'home'}/`
    const shared = existsSync(`${ROOT}${text}`)
    const english = shared ? `${text}${DEFAULT_LOCALE}.js` : pageFile(entry[DEFAULT_LOCALE])
    assert.ok(english, `no page file for ${entry[DEFAULT_LOCALE]}`)
    for (const [locale, path] of Object.entries(entry)) {
      if (locale === DEFAULT_LOCALE) continue
      const file = shared ? `${text}${locale}.js` : pageFile(path)
      assert.ok(file, `no page file for ${path}`)
      assert.ok(
        record[file]?.[english],
        `i18n/translated-from.json doesn't record ${file} as translated from ${english}`,
      )
    }
  }
  assert.deepEqual(missingTranslations(record), [])
  assert.deepEqual(staleTranslations(record), [], 'run node scripts/check-translations.mjs to see what changed')
})

test('the German AI builder demo is built from the current English demo', () => {
  const built = translateDemo(readFileSync(`${DEMO}index.html`, 'utf8'))
  assert.ok(
    built === readFileSync(`${DEMO}index.de.html`, 'utf8'),
    'index.de.html is out of date: run node scripts/translate-motion-demo.mjs',
  )
  assert.match(built, /<html lang="de">/)
})

test('the demo build stops on English text it has no German for', () => {
  const html = readFileSync(`${DEMO}index.html`, 'utf8')
  const untranslated = (changed, text) =>
    assert.throws(() => translateDemo(changed), new RegExp(`no German version yet:\n {2}${text}`))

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
  assert.doesNotThrow(() => translateDemo(html.replace("'transparent'", "'1px 2px'")))
  assert.throws(() => translateDemo(`${html}<script data-x type="text/x-dc"></script>`), /found 2/)
})
