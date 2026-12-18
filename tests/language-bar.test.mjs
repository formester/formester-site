import assert from 'node:assert/strict'
import test from 'node:test'
import { useLanguageBar } from '../composables/useLanguageBar.js'

test('picking the current language in the switcher still closes the language bar', () => {
  // The switcher and the bar each call useLanguageBar(); no route change happens
  // when the visitor picks the language they're already on.
  const switcher = useLanguageBar()
  const bar = useLanguageBar()
  assert.equal(bar.dismissed.value, false)
  switcher.dismiss()
  assert.equal(bar.dismissed.value, true)
})
