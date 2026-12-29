import test from 'node:test'
import assert from 'node:assert/strict'
import { npsScore } from '../utils/npsScore.js'

const counts = (byScore) => Array.from({ length: 11 }, (_, i) => byScore[i] ?? '')

test('matches the examples in the NPS guide', () => {
  assert.equal(npsScore(counts({ 10: 65, 7: 20, 3: 15 })).score, 50)
  assert.equal(npsScore(counts({ 9: 300, 8: 100, 6: 100 })).score, 40)
  assert.equal(npsScore(counts({ 10: 14, 8: 8, 0: 18 })).score, -10)
})

test('puts every score in the right group', () => {
  const { detractors, passives, promoters, total } = npsScore([1, 1, 1, 1, 1, 1, 1, 10, 10, 100, 100])
  assert.deepEqual([detractors, passives, promoters, total], [7, 20, 200, 227])
})

test('goes from -100 to 100, and has no score without answers', () => {
  assert.equal(npsScore(counts({ 10: 3 })).score, 100)
  assert.equal(npsScore(counts({ 6: 3 })).score, -100)
  assert.equal(npsScore(counts({})).score, null)
  assert.ok(Object.is(npsScore(counts({ 9: 500, 6: 501 })).score, 0))
})

test('ignores values that are not a number of people', () => {
  assert.equal(npsScore(counts({ 10: 5, 9: -4, 3: 'abc', 0: 2.9 })).total, 7)
})
