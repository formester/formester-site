import getRoutes, { getPageRoutes, getTemplateRoutes, getWorkflowTemplateRoutes } from '~/utils/getRoutes.js'
import { TRANSLATIONS, alternateLinks } from '~/i18n/routes.js'

// Cache for sitemap data
let sitemapCache = null

export default defineEventHandler(async () => {
  try {
    // Return cached sitemap if available
    if (sitemapCache) {
      return sitemapCache
    }

    // Get other routes (includes blog articles and pagination)
    const blogs = await getRoutes()
    const pages = await getPageRoutes()
    const templates = await getTemplateRoutes()
    const workflowTemplates = await getWorkflowTemplateRoutes()

    const filteredPages = pages.filter(
      item => !item.url?.startsWith('/status')
    )

    // Combine all routes
    const result = [
      ...filteredPages.map(item => ({ loc: item.url, lastmod: item.lastmod })),
      ...blogs.map(item => ({ loc: item.url, lastmod: item.lastmod })),
      ...templates.map(item => ({ loc: item.url, lastmod: item.lastmod })),
      ...workflowTemplates.map(item => ({ loc: item.url, lastmod: item.lastmod }))
    ]

    // Every language version of a translated page lists all of them as
    // xhtml:link alternates. Home and pricing aren't in the page walk, so
    // they're added here and merged with the module's own entries by URL.
    for (const path of TRANSLATIONS.flatMap(entry => Object.values(entry))) {
      if (!result.some(item => item.loc === path)) result.push({ loc: path })
    }
    for (const item of result) {
      const alternatives = alternateLinks(item.loc)
      if (alternatives.length) item.alternatives = alternatives
    }

    // Cache the result
    sitemapCache = result

    return result
  } catch (error) {
    console.error('Error generating sitemap URLs:', error)
    return []
  }
})
