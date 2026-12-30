import assert from 'node:assert/strict'
import test from 'node:test'
import { parsePageDates, routeForPageFile } from '../utils/pageDates.js'

test('page files map to the URL they are served at', () => {
  assert.equal(routeForPageFile('pages/index.vue'), '/')
  assert.equal(routeForPageFile('pages/pricing.vue'), '/pricing/')
  assert.equal(routeForPageFile('pages/features/index.vue'), '/features/')
  assert.equal(routeForPageFile('pages/index.de.vue'), '/de/')
  assert.equal(routeForPageFile('pages/pricing.de.vue'), '/de/preise/')
})

test('listings, dynamic pages and other files have no date of their own', () => {
  for (const file of [
    'pages/blog/index.vue',
    'pages/templates/[slug].vue',
    'pages/[slug].vue',
    'pages/about.xx.vue',
    'components/Nav.vue',
  ]) {
    assert.equal(routeForPageFile(file), undefined, file)
  }
})

test('each page gets the date of its newest commit', () => {
  const log =
    '@2026-12-29T10:00:00+05:30\n\npages/pricing.vue\n@2026-11-01T10:00:00+05:30\n\npages/pricing.vue\npages/nps-calculator.vue\n'
  assert.deepEqual(parsePageDates(log), {
    '/pricing/': '2026-12-29T10:00:00+05:30',
    '/nps-calculator/': '2026-11-01T10:00:00+05:30',
  })
})
