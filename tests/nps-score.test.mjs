import test from 'node:test'
import assert from 'node:assert/strict'
import { npsNextStep, npsScore } from '../utils/npsScore.js'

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

test('suggests a next step for the group that matters most', () => {
  const step = (detractors, passives, promoters) =>
    npsNextStep(npsScore(counts({ 0: detractors, 7: passives, 9: promoters })))
  assert.equal(step(0, 0, 0), '')
  assert.match(step(65, 20, 15), /scored 0 to 6 first/)
  assert.match(step(10, 5, 10), /scored 0 to 6 first/)
  assert.match(step(0, 5, 0), /7s and 8s/)
  assert.match(step(17, 24, 21), /7s and 8s/)
  assert.match(step(15, 20, 65), /detractors what went wrong/)
  assert.doesNotMatch(step(0, 20, 65), /detractors/)
})
