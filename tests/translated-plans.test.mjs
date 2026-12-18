import assert from 'node:assert/strict'
import test from 'node:test'
import * as en from '../constants/plan.js'
import * as de from '../constants/plan.de.js'
import * as es from '../constants/plan.es.js'
import * as pt from '../constants/plan.pt.js'
import * as fr from '../constants/plan.fr.js'
import { localizeLink, untranslated } from '../constants/translatePlans.js'
import { SITE_URL, localizedPath } from '../i18n/routes.js'

const PLANS = ['free', 'enterprise', 'personalMonthly', 'businessMonthly', 'personalYearly', 'businessYearly']

// price(13) is how the language writes $13.
const LANGUAGES = {
  de: {
    plans: de,
    price: (amount) => `${amount} $`,
    informal: /\bdu\b|\bdein/i,
  },
  es: {
    plans: es,
    price: (amount) => `US$${amount}`,
    formal: /\busted(es)?\b/i,
  },
  pt: {
    plans: pt,
    // A no-break space, as in constants/plan.pt.js.
    price: (amount) => `US$ ${amount}`,
    // Brazil says "você"; "tu" and its forms read as Portugal or regional.
    informal: /\b(tu|teus?|tuas?)\b/i,
  },
  fr: {
    plans: fr,
    // No-break spaces, as in constants/plan.fr.js.
    price: (amount) => `${amount}\u00a0$`,
    // French pages say "vous"; "tu" and its forms are too casual for a product page.
    informal: /\b(tu|toi|ton|tes)\b/i,
  },
}

for (const [locale, { plans, price, informal, formal }] of Object.entries(LANGUAGES)) {
  test(`${locale}: every English plan and comparison string is translated`, () => {
    assert.deepEqual(untranslated(plans.WORDS), [], `add these to WORDS in constants/plan.${locale}.js`)
  })

  test(`${locale}: plans keep the English ids, prices and number of features`, () => {
    for (const name of PLANS) {
      assert.equal(plans[name].id, en[name].id, name)
      assert.equal(plans[name].features.length, en[name].features.length, name)
      for (const key of ['price', 'prevPrice'])
        assert.equal(plans[name][key], en[name][key] && price(en[name][key].slice(1)), `${name}.${key}`)
    }
  })

  test(`${locale}: the comparison table has the same rows, ticks and limits`, () => {
    assert.equal(plans.comparisonTableFeatures.length, en.comparisonTableFeatures.length)
    en.comparisonTableFeatures.forEach((category, i) => {
      const translated = plans.comparisonTableFeatures[i]
      assert.equal(translated.features.length, category.features.length, category.category)
      category.features.forEach((feature, j) => {
        for (const plan of ['free', 'pro', 'business']) {
          const value = feature[plan]
          // Ticks, dashes and numbers pass through, so PricingTable still draws the tick.
          if (value === 'Yes' || value === '-' || typeof value === 'number')
            assert.equal(translated.features[j][plan], value, `${feature.name}.${plan}`)
        }
      })
    })
  })

  test(`${locale}: numbers in the text match English`, () => {
    // "5000+", "1,000", "1.000" and French "1 000" (no-break space) all become their digits.
    const digits = (text) => (text.replace(/(\d)[.,\u00a0](?=\d)/g, '$1').match(/\d+/g) ?? []).join(' ')
    for (const [english, translated] of Object.entries(plans.WORDS)) assert.equal(digits(translated), digits(english))
  })

  test(`${locale}: the text follows the house style`, () => {
    for (const text of Object.values(plans.WORDS)) {
      assert.doesNotMatch(text, /[–—]/, `dash in "${text}"`)
      if (informal) assert.doesNotMatch(text, informal, `informal address in "${text}"`)
      if (formal) assert.doesNotMatch(text, formal, `formal address in "${text}"`)
    }
  })

  test(`${locale}: comparison links point to the translated page when there is one`, () => {
    en.comparisonTableFeatures.forEach((category, i) => {
      category.features.forEach((feature, j) => {
        const { link } = plans.comparisonTableFeatures[i].features[j]
        if (!feature.link) return assert.equal(link, feature.link, feature.name)
        const path = feature.link.startsWith(SITE_URL) ? feature.link.slice(SITE_URL.length) : null
        const translated = path && localizedPath(path, locale)
        assert.equal(link, translated && translated !== path ? SITE_URL + translated : feature.link, feature.name)
      })
    })
  })
}

test('localizeLink swaps translated pages and leaves the rest alone', () => {
  assert.equal(localizeLink(`${SITE_URL}/pricing/`, 'de'), `${SITE_URL}/de/preise/`)
  assert.equal(localizeLink(`${SITE_URL}/`, 'de'), `${SITE_URL}/de/`)
  assert.equal(localizeLink(`${SITE_URL}/features/conditional-logic/`, 'de'), `${SITE_URL}/features/conditional-logic/`)
  assert.equal(localizeLink('https://example.com/pricing/', 'de'), 'https://example.com/pricing/')
  assert.equal(localizeLink(undefined, 'de'), undefined)
})
