import assert from 'node:assert/strict'
import test from 'node:test'
import { DEFAULT_LOCALE, LOCALES, TRANSLATIONS } from '../i18n/routes.js'
import { MESSAGES } from '../i18n/messages/index.js'
import * as plans from '../constants/plan.js'

// Lists every leaf as "path: type", so two locales compare by shape, not by text.
function shape(value, path = '') {
  if (typeof value === 'string') return [`${path}: string`]
  if (typeof value === 'function') return [`${path}: function`]
  if (Array.isArray(value))
    return [`${path}: array(${value.length})`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))]
  return Object.keys(value)
    .sort()
    .flatMap((key) => shape(value[key], path ? `${path}.${key}` : key))
}

test('every locale with messages has exactly the English keys', () => {
  const english = shape(MESSAGES.en)
  for (const [locale, messages] of Object.entries(MESSAGES)) {
    assert.ok(Object.hasOwn(LOCALES, locale), `${locale} is not in LOCALES`)
    assert.deepEqual(shape(messages), english, `${locale} messages differ from English`)
  }
})

test('every locale with translated pages has messages', () => {
  const used = new Set(TRANSLATIONS.flatMap((entry) => Object.keys(entry)))
  for (const locale of used) {
    if (locale !== DEFAULT_LOCALE)
      assert.ok(MESSAGES[locale], `${locale} pages exist but i18n/messages has no ${locale}`)
  }
})

test('no message is empty and every function uses its value', () => {
  for (const [locale, messages] of Object.entries(MESSAGES)) {
    const walk = (value, path) => {
      if (typeof value === 'string') assert.ok(value.trim(), `${locale}.${path} is empty`)
      else if (typeof value === 'function') {
        const result = value(37)
        assert.equal(typeof result, 'string', `${locale}.${path} doesn't return a string`)
        assert.match(result, /37/, `${locale}.${path} drops its value`)
      } else for (const [key, v] of Object.entries(value)) walk(v, `${path}.${key}`)
    }
    walk(messages, 'root')
  }
})

test('sign-up and log-in links open the app in the page language', () => {
  assert.ok(MESSAGES.de, 'German messages are not registered in i18n/messages/index.js')
  assert.equal(MESSAGES.en.links.signup, 'https://app.formester.com/users/sign_up')
  assert.equal(MESSAGES.en.links.login, 'https://app.formester.com/users/sign_in')
  for (const [locale, messages] of Object.entries(MESSAGES)) {
    if (locale === DEFAULT_LOCALE) continue
    for (const key of ['signup', 'login']) {
      const expected = `${MESSAGES.en.links[key]}?locale=${LOCALES[locale].lang}`
      assert.equal(messages.links[key], expected, `${locale}.links.${key}`)
    }
  }
})

test('every plan has the right id, since PricingCard picks its button by id', () => {
  const expected = {
    free: 'free',
    personalMonthly: 'personal',
    personalYearly: 'personal',
    businessMonthly: 'business',
    businessYearly: 'business',
    enterprise: 'enterprise',
  }
  const exported = Object.keys(plans).filter((name) => name !== 'comparisonTableFeatures')
  assert.deepEqual(exported.sort(), Object.keys(expected).sort())
  for (const [name, id] of Object.entries(expected)) assert.equal(plans[name].id, id, name)
})
