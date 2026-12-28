import { setFlagsFromString } from 'node:v8'
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads'

// Renders pages in worker threads. Each worker loads its own copy of the built renderer; the main
// thread keeps Nitro's queue, link crawling and file writing.

const WORKER_HEAP_MB = 768
// Fills the Nuxt Content database, which the threads share, before several of them open it at once.
const WARM_UP_ROUTE = '/blog/'

/**
 * A `localFetch` with the shape Nitro's prerenderer expects, backed by worker threads.
 * @param {{closePrerenderer: () => Promise<void>}} app the built renderer, loaded in this thread
 * @param {string} entry the renderer's file URL
 * @param {number} size how many workers to start, e.g. 4
 * @returns {{localFetch: (url: string, options: {headers: Object}) => Promise<Response>, closePrerenderer: () => Promise<void>}}
 */
export function createPrerenderPool(app, entry, size) {
  let workers = []
  const ready = start()

  async function start() {
    const responses = await settledResponses()
    // Set as a flag because --max-old-space-size in NODE_OPTIONS overrides a worker's resourceLimits. It only
    // affects threads started from here on, so the main thread keeps its own limit.
    setFlagsFromString(`--max-old-space-size=${WORKER_HEAP_MB}`)
    workers = Array.from({ length: size }, () => startWorker(entry, responses))
    await workers[0].render(WARM_UP_ROUTE, {})
  }

  return {
    async localFetch(url, { headers } = {}) {
      await ready
      return oneAtATime(pageOf(url), () => {
        const worker = workers.reduce((a, b) => (b.pending.size < a.pending.size ? b : a))
        return worker.render(url, headers)
      })
    },
    async closePrerenderer() {
      // Nitro only logs a page that throws, so a crashed worker has to fail the build here or its pages go missing.
      const startError = await ready.then(
        () => null,
        (error) => error,
      )
      const crash = workers.map((worker) => worker.failure()).find(Boolean)
      await Promise.all(workers.map((worker) => worker.stop()))
      if (crash) throw new Error(`A prerender worker crashed: ${crash.message}`, { cause: crash })
      if (startError) throw startError
      await app.closePrerenderer()
    },
  }
}

// "/pricing", "/pricing/" and "/pricing/_payload.json?_b=1" all read or write the same cached payload file.
const pageOf = (url) =>
  url
    .replace(/\?.*$/, '')
    .replace(/\/_payload\.json$/, '')
    .replace(/\/$/, '')

// Runs tasks with the same key in order, so one never reads the payload file while another writes it.
const lastTask = new Map()
function oneAtATime(key, task) {
  const result = (lastTask.get(key) || Promise.resolve()).then(task)
  lastTask.set(
    key,
    // Resolves to nothing, so the map doesn't keep every page's response until the build ends.
    result.then(
      () => {},
      () => {},
    ),
  )
  return result
}

// The API data fetched so far (see utils/fetchWithRetry.js), so the workers don't each request it again.
async function settledResponses() {
  const responses = []
  for (const [key, response] of globalThis.__buildResponses || []) {
    const settled = await response.catch(() => null)
    if (settled) responses.push([key, settled])
  }
  return responses
}

function startWorker(entry, responses) {
  const worker = new Worker(new URL(import.meta.url), {
    workerData: { prerenderEntry: entry, responses },
  })
  const pending = new Map()
  let nextId = 0
  let failure = null

  const fail = (error) => {
    failure ||= error
    for (const { reject } of pending.values()) reject(failure)
    pending.clear()
  }
  worker.on('error', fail)
  worker.on('exit', (code) => fail(new Error(`Prerender worker stopped with exit code ${code}`)))
  worker.on('message', ({ id, error, rateLimited, body, ...init }) => {
    const request = pending.get(id)
    pending.delete(id)
    // verifyNoRateLimitedRequests reads this list in the main thread.
    if (rateLimited?.length) (globalThis.__rateLimitedRequests ||= []).push(...rateLimited)
    if (error) request.reject(error)
    else request.resolve(new Response(body, init))
  })

  return {
    pending,
    render(url, headers) {
      if (failure) return Promise.reject(failure)
      return new Promise((resolve, reject) => {
        const id = nextId++
        pending.set(id, { resolve, reject })
        worker.postMessage({ id, url, headers })
      })
    },
    failure: () => failure,
    stop: () => worker.terminate(),
  }
}

async function serveRenders() {
  globalThis.__buildResponses = new Map(workerData.responses.map(([key, response]) => [key, Promise.resolve(response)]))
  const { localFetch } = await import(workerData.prerenderEntry)

  parentPort.on('message', async ({ id, url, headers }) => {
    try {
      const response = await localFetch(url, { headers })
      const body = await response.arrayBuffer()
      parentPort.postMessage(
        {
          id,
          body,
          status: response.status,
          statusText: response.statusText,
          headers: [...response.headers],
          rateLimited: globalThis.__rateLimitedRequests?.splice(0),
        },
        [body],
      )
    } catch (error) {
      parentPort.postMessage({
        id,
        error: new Error(`${url}: ${error?.message || error}`),
        rateLimited: globalThis.__rateLimitedRequests?.splice(0),
      })
    }
  })
}

if (!isMainThread && workerData?.prerenderEntry) await serveRenders()
