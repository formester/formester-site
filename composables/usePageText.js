import { localizeLinks } from '~/i18n/pageText.js'
import { localeFromPath } from '~/i18n/routes.js'

/**
 * The page's text in the language of the current path. One page file serves
 * every language, and visitors download only the language they're reading.
 * @param {Record<string, () => Promise<object>>} files
 *   import.meta.glob('~/i18n/pages/<page>/*.js', { import: 'default' })
 * @returns {Promise<object>} the default export of i18n/pages/<page>/<language>.js
 */
export async function usePageText(files) {
  const locale = localeFromPath(useRoute().path)
  const { ssrContext } = useNuxtApp()
  const file = Object.keys(files).find((path) => path.endsWith(`/${locale}.js`))
  if (!file) throw new Error(`No ${locale} text among ${Object.keys(files).join(', ')}`)

  // Adds the text to the page's preloads, or the browser would only find it after running the page.
  ssrContext?.modules?.add(file.replace(/^\//, ''))

  return localizeLinks(await files[file](), locale)
}
