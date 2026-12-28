import assert from 'node:assert/strict'
import test from 'node:test'
import { setFlagsFromString } from 'node:v8'
import { createPrerenderPool } from '../scripts/build/prerenderPool.mjs'

// Stands in for the built renderer: /crash stops the worker, /rate-limited fails after a refused request, and every
// other page answers with its heap limit in MB.
const renderer = (crashPage) =>
  `data:text/javascript,${encodeURIComponent(`
  import { getHeapStatistics } from 'node:v8'
  export async function localFetch(url) {
    if (url === '${crashPage}') process.exit(1)
    if (url === '/rate-limited') {
      globalThis.__rateLimitedRequests = ['https://example.com/templates.json']
      throw new Error('no templates')
    }
    return new Response(String(getHeapStatistics().heap_size_limit / 1024 / 1024))
  }
`)}`
const startPool = (crashPage = '/crash') =>
  createPrerenderPool({ closePrerenderer: async () => {} }, renderer(crashPage), 2)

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

test('a crash during warm-up fails the build and stops the other workers', async (t) => {
  const running = new Set()
  const track = (worker) => {
    running.add(worker)
    worker.on('exit', () => running.delete(worker))
  }
  process.on('worker', track)
  t.after(() => process.off('worker', track))

  const pool = startPool('/blog/') // The page the pool renders first.
  await assert.rejects(pool.localFetch('/pricing/'), /exit code 1/)
  assert.equal(running.size, 1)
  await assert.rejects(pool.closePrerenderer(), /A prerender worker crashed/)
  assert.equal(running.size, 0)
})

test('a rate-limited request is reported even when its page fails to render', async (t) => {
  t.after(() => delete globalThis.__rateLimitedRequests)
  const pool = startPool()
  await assert.rejects(pool.localFetch('/rate-limited'), /no templates/)
  await pool.closePrerenderer()
  assert.deepEqual(globalThis.__rateLimitedRequests, ['https://example.com/templates.json'])
})

test("workers keep their own heap limit when the build sets the main thread's", async () => {
  setFlagsFromString('--max-old-space-size=3072') // As NODE_OPTIONS does in amplify.yml.
  const pool = startPool()
  const heapLimit = Number(await (await pool.localFetch('/pricing/')).text())
  await pool.closePrerenderer()
  assert.ok(heapLimit < 1024, `worker heap limit is ${heapLimit} MB`)
})
