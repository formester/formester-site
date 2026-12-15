import { localeFromPath, localizedPath } from '~/i18n/routes.js'

// The current page's locale ('en', 'de', ...), following the route.
export function useLocale() {
  const route = useRoute()
  return computed(() => localeFromPath(route.path))
}

// Turns an English path into the current locale's version of that page, or keeps
// the English path when the page isn't translated yet.
export function useLocalePath() {
  const locale = useLocale()
  return (path) => localizedPath(path, locale.value)
}
