import assert from 'node:assert/strict'
import test from 'node:test'
import { setFlagsFromString } from 'node:v8'
import { createPrerenderPool } from '../scripts/build/prerenderPool.mjs'

// Stands in for the built renderer: /crash stops the worker, every other page answers with its heap limit in MB.
const RENDERER = `data:text/javascript,${encodeURIComponent(`
  import { getHeapStatistics } from 'node:v8'
  export async function localFetch(url) {
    if (url === '/crash') process.exit(1)
    return new Response(String(getHeapStatistics().heap_size_limit / 1024 / 1024))
  }
`)}`
const startPool = () => createPrerenderPool({ closePrerenderer: async () => {} }, RENDERER, 2)

test('a build whose workers all finish closes cleanly', async () => {
  const pool = startPool()
  assert.equal((await pool.localFetch('/pricing/')).status, 200)
  await pool.closePrerenderer()
})

test('a crashed worker fails the build', async () => {
  const pool = startPool()
  await assert.rejects(pool.localFetch('/crash'), /exit code 1/)
  await assert.rejects(pool.closePrerenderer(), /A prerender worker crashed/)
})

test("workers keep their own heap limit when the build sets the main thread's", async () => {
  setFlagsFromString('--max-old-space-size=3072') // As NODE_OPTIONS does in amplify.yml.
  const pool = startPool()
  const heapLimit = Number(await (await pool.localFetch('/pricing/')).text())
  await pool.closePrerenderer()
  assert.ok(heapLimit < 1024, `worker heap limit is ${heapLimit} MB`)
})
