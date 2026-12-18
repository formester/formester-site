// Builds a language's plans and comparison table from the English ones, so prices,
// limits, ticks and links always match the English pricing page. Each language has
// its own constants/plan.<language>.js with the words and the price format.
import * as en from './plan.js'
import { SITE_URL, localizedPath } from '../i18n/routes.js'

// Text is anything with a letter or a "$". Ticks ("Yes"), dashes and numbers carry none.
const isText = (value) => typeof value === 'string' && /\p{L}|\$/u.test(value) && value !== 'Yes'

/**
 * @param {string} url a link from plan.js, or undefined
 * @param {string} locale e.g. "de"
 * @returns {string} the same page in that language if there is one, e.g. "https://formester.com/de/preise/"
 */
export function localizeLink(url, locale) {
  if (!url?.startsWith(SITE_URL)) return url
  const path = url.slice(SITE_URL.length)
  const translated = localizedPath(path, locale)
  return translated === path ? url : SITE_URL + translated
}

/**
 * @param {object} options
 * @param {Record<string, string>} options.words English text to its translation
 * @param {string} options.locale e.g. "de"
 * @param {(price: string) => string} options.price formats an amount, e.g. "$13" to "13 $"
 * @returns {object} the same exports as plan.js
 */
export function translatePlans({ words, locale, price }) {
  const t = (value) => (isText(value) && Object.hasOwn(words, value) ? words[value] : value)

  const plan = (p) => ({
    ...p,
    ...(p.price && { price: price(p.price), prevPrice: p.prevPrice && price(p.prevPrice) }),
    description: t(p.description),
    features: p.features.map(t),
  })

  return {
    free: plan(en.free),
    enterprise: plan(en.enterprise),
    personalMonthly: plan(en.personalMonthly),
    businessMonthly: plan(en.businessMonthly),
    personalYearly: plan(en.personalYearly),
    businessYearly: plan(en.businessYearly),
    comparisonTableFeatures: en.comparisonTableFeatures.map((category) => ({
      category: t(category.category),
      features: category.features.map((f) => ({
        ...f,
        name: t(f.name),
        description: t(f.description),
        free: t(f.free),
        pro: t(f.pro),
        business: t(f.business),
        link: localizeLink(f.link, locale),
      })),
    })),
  }
}

/**
 * @param {Record<string, string>} words
 * @returns {string[]} English strings in plan.js with no translation in words
 */
export function untranslated(words) {
  const plans = [en.free, en.enterprise, en.personalMonthly, en.businessMonthly, en.personalYearly, en.businessYearly]
  const strings = [
    ...plans.flatMap((p) => [p.description, ...p.features]),
    ...en.comparisonTableFeatures.flatMap((c) => [
      c.category,
      ...c.features.flatMap((f) => [f.name, f.description, f.free, f.pro, f.business]),
    ]),
  ]
  return [...new Set(strings.filter((s) => isText(s) && !Object.hasOwn(words, s)))]
}
