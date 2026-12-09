import assert from 'node:assert/strict'
import test from 'node:test'
import { withFallbackRelated } from '../utils/getTemplatesAndCategories.js'

const cat = (slug) => ({ slug, name: slug })

function template(slug, categorySlugs, relatedTemplates = []) {
  return {
    id: slug,
    slug,
    name: slug,
    description: `${slug} description`,
    previewImageUrl: `${slug}.png`,
    category: categorySlugs.length ? cat(categorySlugs[0]) : null,
    categories: categorySlugs.map(cat),
    relatedTemplates,
  }
}

const slugsOf = (t) => t.relatedTemplates.map((r) => r.slug)

test('keeps hand-picked related templates', () => {
  const picked = [{ slug: 'b' }]
  const [a] = withFallbackRelated([template('a', ['hr'], picked), template('b', ['hr'])])
  assert.deepEqual(a.relatedTemplates, picked)
})

test('fills from the main category, most shared categories first, never itself, at most 3', () => {
  const templates = [
    template('a', ['hr', 'surveys']),
    template('b', ['hr']),
    template('c', ['hr', 'surveys']),
    template('d', ['hr']),
    template('e', ['hr']),
    template('f', ['surveys']),
  ]
  const [a] = withFallbackRelated(templates)
  assert.equal(a.relatedTemplates.length, 3)
  assert.equal(slugsOf(a)[0], 'c')
  assert.ok(!slugsOf(a).includes('a'))
  assert.ok(!slugsOf(a).includes('f'))
  assert.deepEqual(Object.keys(a.relatedTemplates[0]).sort(), [
    'categories',
    'description',
    'id',
    'name',
    'previewImageUrl',
    'slug',
  ])
})

test('leaves a template with no category alone', () => {
  const [a] = withFallbackRelated([template('a', []), template('b', ['hr'])])
  assert.deepEqual(a.relatedTemplates, [])
})
