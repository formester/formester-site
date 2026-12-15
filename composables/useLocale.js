import { DEFAULT_LOCALE, localeFromPath, localizedPath } from '~/i18n/routes.js'

// The current page's locale ('en', 'de', ...), following the route. Error pages
// are English: the host serves the one static 404.html for every missing path,
// /de/... included, so the nav and footer must hydrate to match it.
export function useLocale() {
  const route = useRoute()
  const error = useError()
  return computed(() => (error.value ? DEFAULT_LOCALE : localeFromPath(route.path)))
}

// Turns an English path into the current locale's version of that page, or keeps
// the English path when the page isn't translated yet.
export function useLocalePath() {
  const locale = useLocale()
  return (path) => localizedPath(path, locale.value)
}
