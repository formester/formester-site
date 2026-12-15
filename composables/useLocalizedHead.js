import { LOCALES, alternateLinks, localeFromPath } from '~/i18n/routes.js'

/**
 * Sets the page's language, og:locale and hreflang links from i18n/routes.js.
 * Call it on every page listed there, English ones included: Google ignores
 * hreflang unless each version links back to the others.
 * The self canonical comes from app.vue.
 * @returns {{locale: string}} e.g. {locale: "es"}
 */
export function useLocalizedHead() {
  const { path } = useRoute()
  const locale = localeFromPath(path)

  useHead({
    htmlAttrs: { lang: LOCALES[locale].lang },
    link: alternateLinks(path).map(({ hreflang, href }) => ({ rel: 'alternate', hreflang, href })),
    meta: [{ property: 'og:locale', content: LOCALES[locale].ogLocale }],
  })

  return { locale }
}
