import assert from 'node:assert/strict'
import test from 'node:test'
import * as en from '../constants/plan.js'
import * as de from '../constants/plan.de.js'
import { SITE_URL, localizedPath } from '../i18n/routes.js'

const PLANS = ['free', 'enterprise', 'personalMonthly', 'businessMonthly', 'personalYearly', 'businessYearly']

test('every English plan and comparison string has a German version', () => {
  assert.deepEqual(de.untranslated(), [], 'add these to DE in constants/plan.de.js')
})

test('German plans keep the English ids, prices and number of features', () => {
  for (const name of PLANS) {
    assert.equal(de[name].id, en[name].id, name)
    assert.equal(de[name].features.length, en[name].features.length, name)
    // "$13" becomes "13 $": the same amount.
    if (en[name].price) assert.equal(de[name].price, `${en[name].price.slice(1)} $`, name)
  }
})

test('the German comparison table has the same rows, ticks and limits', () => {
  assert.equal(de.comparisonTableFeatures.length, en.comparisonTableFeatures.length)
  en.comparisonTableFeatures.forEach((category, i) => {
    const german = de.comparisonTableFeatures[i]
    assert.equal(german.features.length, category.features.length, category.category)
    category.features.forEach((feature, j) => {
      for (const plan of ['free', 'pro', 'business']) {
        const value = feature[plan]
        // Ticks, dashes and numbers pass through, so PricingTable still draws the tick.
        if (value === 'Yes' || value === '-' || typeof value === 'number')
          assert.equal(german.features[j][plan], value, `${feature.name}.${plan}`)
      }
    })
  })
})

test('the German plan text follows the house style', () => {
  for (const text of Object.values(de.DE)) {
    assert.doesNotMatch(text, /[–—]/, `dash in "${text}"`)
    assert.doesNotMatch(text, /\bdu\b|\bdein/i, `informal address in "${text}"`)
  }
})

test('comparison links point to the German page when there is one', () => {
  en.comparisonTableFeatures.forEach((category, i) => {
    category.features.forEach((feature, j) => {
      const link = de.comparisonTableFeatures[i].features[j].link
      if (!feature.link) return assert.equal(link, feature.link, feature.name)
      const path = feature.link.startsWith(SITE_URL) ? feature.link.slice(SITE_URL.length) : null
      const german = path && localizedPath(path, 'de')
      assert.equal(link, german && german !== path ? SITE_URL + german : feature.link, feature.name)
    })
  })
})

test('localizeLink swaps translated pages and leaves the rest alone', () => {
  assert.equal(de.localizeLink(`${SITE_URL}/pricing/`), `${SITE_URL}/de/preise/`)
  assert.equal(de.localizeLink(`${SITE_URL}/`), `${SITE_URL}/de/`)
  assert.equal(de.localizeLink(`${SITE_URL}/features/conditional-logic/`), `${SITE_URL}/features/conditional-logic/`)
  assert.equal(de.localizeLink('https://example.com/pricing/'), 'https://example.com/pricing/')
  assert.equal(de.localizeLink(undefined), undefined)
})
