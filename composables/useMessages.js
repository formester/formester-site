import { MESSAGES } from '~/i18n/messages/index.js'
import { DEFAULT_LOCALE } from '~/i18n/routes.js'

// Component text for the current page's locale, falling back to English for a
// locale without a messages file yet. Returns a computed so components that stay
// mounted across navigations (layout, nav) follow the route.
export function useMessages() {
  const locale = useLocale()
  return computed(() => MESSAGES[locale.value] ?? MESSAGES[DEFAULT_LOCALE])
}
