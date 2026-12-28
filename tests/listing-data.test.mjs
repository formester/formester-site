import assert from 'node:assert/strict'
import test from 'node:test'
import { slimTemplateCategories, toBlogCard, toTemplateCard } from '../utils/listingData.js'

test('a template card keeps what the card shows and drops the page content', () => {
  const card = toTemplateCard({
    id: 1,
    slug: 'leave-form',
    name: 'Leave form',
    surveyUrl: 'https://app.formester.com/f/1',
    tabs: [{ id: 'overview' }],
    category: { name: 'HR', description: '<p>Long landing page</p>' },
  })
  assert.deepEqual(card, {
    id: 1,
    slug: 'leave-form',
    name: 'Leave form',
    surveyUrl: 'https://app.formester.com/f/1',
    category: { name: 'HR' },
  })
})

test('a template without a main category is labelled with its first one', () => {
  assert.equal(toTemplateCard({ slug: 'a', categories: [{ name: 'Surveys' }] }).category.name, 'Surveys')
  assert.equal(toTemplateCard({ slug: 'a' }).category, undefined)
})

test('sidebar categories stay grouped by kind', () => {
  const categories = { purpose: [{ id: 1, slug: 'hr', name: 'HR', icon: 'users', templateCount: 4, faqs: [] }] }
  assert.deepEqual(slimTemplateCategories(categories), {
    purpose: [{ id: 1, slug: 'hr', name: 'HR', icon: 'users', templateCount: 4 }],
  })
})

test('a blog card has the reading time but not the body', () => {
  const attributes = { slug: 'post', title: 'Post', body: 'one two', jsonld: [{}], coverImg: { url: '/a.png' } }
  const card = toBlogCard({ id: 'x', attributes }, (body) => ({ text: `${body.length} chars` }))
  assert.equal(card.readingStats.text, '7 chars')
  assert.equal(card.coverImg, '/a.png')
  assert.equal(card.coverImgWidth, 1200)
  assert.equal('body' in card || 'jsonld' in card, false)
})
