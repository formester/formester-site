// Lists translated files whose English source changed after they were
// translated, so an English edit never leaves an old German page behind
// without anyone noticing.
//
// i18n/translated-from.json maps each translated file to the English files it
// was translated from, with the git blob hash each one had at the time.
//
//   node scripts/check-translations.mjs
//       lists the stale translations, with a command that shows what changed
//   node scripts/check-translations.mjs --done i18n/pages/home/de.js
//       marks a translation as caught up with its English sources
//   node scripts/check-translations.mjs --done i18n/pages/pricing/de.js i18n/pages/pricing/en.js
//       records a new translation and the English files it came from
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('../', import.meta.url))
const RECORD = 'i18n/translated-from.json'

// Same id git gives the file's contents, so `git cat-file -p <id>` prints the
// English source as it was when it was translated.
export function blobHash(contents) {
  const bytes = Buffer.from(contents)
  return createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex')
}

export function readRecord(root = ROOT) {
  return JSON.parse(readFileSync(`${root}${RECORD}`, 'utf8'))
}

const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile() ?? false

function currentHash(root, file) {
  return isFile(`${root}${file}`) ? blobHash(readFileSync(`${root}${file}`)) : null
}

/**
 * @returns {{ target: string, source: string, recorded: string, current: string | null }[]}
 *   one entry per English source that changed (current is null when it was deleted)
 */
export function staleTranslations(record, root = ROOT) {
  return Object.entries(record).flatMap(([target, sources]) =>
    Object.entries(sources)
      .map(([source, recorded]) => ({ target, source, recorded, current: currentHash(root, source) }))
      .filter(({ recorded, current }) => recorded !== current),
  )
}

/** Translated files listed in the record that no longer exist. */
export function missingTranslations(record, root = ROOT) {
  return Object.keys(record).filter((target) => !isFile(`${root}${target}`))
}

export function recordTranslation(target, sources = [], root = ROOT) {
  if (!isFile(`${root}${target}`)) throw new Error(`${target} is not a file`)
  const record = existsSync(`${root}${RECORD}`) ? readRecord(root) : {}
  const files = sources.length ? sources : Object.keys(record[target] ?? {})
  if (!files.length) throw new Error(`${target} has no English sources recorded yet; name them after it`)

  record[target] = Object.fromEntries(
    files.map((source) => {
      const hash = currentHash(root, source)
      if (!hash) throw new Error(`${source} is not a file`)
      return [source, hash]
    }),
  )
  const sorted = Object.fromEntries(Object.entries(record).sort(([a], [b]) => a.localeCompare(b)))
  mkdirSync(dirname(`${root}${RECORD}`), { recursive: true })
  writeFileSync(`${root}${RECORD}`, `${JSON.stringify(sorted, null, 2)}\n`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [flag, target, ...sources] = process.argv.slice(2)
  const args = process.argv.slice(2)
  if (args.length && flag !== '--done') {
    console.error('Usage: node scripts/check-translations.mjs [--done <translated file> [english files]]')
    process.exit(2)
  }

  if (flag === '--done') {
    if (!target) throw new Error('Usage: --done <translated file> [english files]')
    recordTranslation(target, sources)
    console.log(`${target} is up to date with ${RECORD}`)
  } else {
    const record = readRecord()
    const missing = missingTranslations(record)
    const stale = staleTranslations(record)
    for (const target of missing) console.log(`${target} is in ${RECORD} but no longer exists. Remove it from there.\n`)
    if (missing.length) process.exitCode = 1

    if (!stale.length) {
      if (!missing.length) console.log('All translations are up to date.')
    } else {
      console.log('These translations are behind their English source:\n')
      for (const { target, source, recorded, current } of stale) {
        console.log(`  ${target}`)
        console.log(
          current
            ? `    ${source} changed: git cat-file -p ${recorded} | diff -u - ${source}`
            : `    ${source} was deleted`,
        )
      }
      console.log('\nUpdate the translation, then run: node scripts/check-translations.mjs --done <translated file>')
      process.exitCode = 1
    }
  }
}
