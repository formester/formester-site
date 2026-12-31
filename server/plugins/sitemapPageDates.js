import { withTrailingSlash } from '~/i18n/routes.js'
import { getPageDates } from '~/utils/pageDates.js'

// The sitemap module dates a page from its article:modified_time tag, which is typed by hand and
// often old or missing. Use the date the page's file last changed instead.
export default defineNitroPlugin((nitroApp) => {
  let dates
  nitroApp.hooks.hook('sitemap:resolved', ({ urls }) => {
    dates ??= getPageDates()
    for (const entry of urls) {
      const date = dates[withTrailingSlash(new URL(entry.loc, 'https://formester.com').pathname)]
      if (date) entry.lastmod = date
    }
  })
})
