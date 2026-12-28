import { APP_URL } from '../constants/urls.js'
import { pdfTemplates } from '../constants/pdf-templates.js'
import fetchWithRetry from './fetchWithRetry.js'
import { adaptTemplateToV2 } from './adaptTemplateToV2.js'
import { toTemplateCard } from './listingData.js'

let cachePromise = null
let categorieRoutesPromise = null

const FALLBACK_RELATED_COUNT = 3

/** Stable pseudo-random order, so ties don't always pick the alphabetically first templates. */
const tieBreak = (text) => [...text].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7)

/** Gives templates with no hand-picked related templates a few from their main category, most shared categories first. */
export function withFallbackRelated(templates) {
  return templates.map((template) => {
    if (template.relatedTemplates?.length || !template.category?.slug) return template

    const ownCategories = new Set((template.categories || []).map((c) => c.slug))
    const relatedTemplates = templates
      .filter((other) => other.slug !== template.slug && other.categories?.some((c) => c.slug === template.category.slug))
      .map((other) => ({ other, shared: other.categories.filter((c) => ownCategories.has(c.slug)).length }))
      .sort(
        (a, b) => b.shared - a.shared || tieBreak(template.slug + a.other.slug) - tieBreak(template.slug + b.other.slug)
      )
      .slice(0, FALLBACK_RELATED_COUNT)
      .map(({ other: { id, slug, name, description, previewImageUrl, categories } }) => ({
        id,
        slug,
        name,
        description,
        previewImageUrl,
        categories,
      }))

    return { ...template, relatedTemplates }
  })
}

async function _fetchTemplatesAndCategories(options = {}) {
  console.log('[getTemplatesAndCategories] Fetching all templates and categories...')
  const cacheBust = options.no_cache ? { no_cache: true } : {}

  let { data: templates } = await fetchWithRetry(`${APP_URL}/templates.json`, {
    params: {
      ...cacheBust,
      with_details: true,
      include_all_categories: true,
      include_related_templates: true,
    },
  })

  const { data: categories } = await fetchWithRetry(`${APP_URL}/template_categories.json`, { params: cacheBust })

  const dummyDescription =
    'Check out this pre-designed template and start customising with just a single click. Personalise with your branding, incorporate electronic signatures for security and add multiple collaborators to make changes simultaneously. Use this template and start getting data driven actionable insights with robust analytics.'

  templates = withFallbackRelated(templates).map((template) =>
    adaptTemplateToV2({
      ...template,
      description: template.description || dummyDescription,
      // The app sends the category's whole landing page here; template pages only name and link it.
      category: template.category && {
        id: template.category.id,
        slug: template.category.slug,
        name: template.category.name,
      },
    })
  )

  const toCardShape = ({ id, slug, name, description, previewImageUrl }) => ({
    id,
    slug,
    name,
    description,
    previewImageUrl,
  })

  const templateRoutes = templates.map((template) => {
    const pdfTemplate = pdfTemplates.find((pt) => pt.slug === template.slug)
    return {
      route: `/templates/${template.slug}`,
      payload: { template, categories, data: pdfTemplate },
    }
  })
  templateRoutes.push({
    route: `/templates`,
    payload: { templates: templates.map(toCardShape), categories },
  })

  const result = { templateRoutes, templates, categories }

  console.log(`[getTemplatesAndCategories] Cached ${templates.length} templates`)
  return result
}

const getTemplatesAndCategories = async (options = {}) => {
  if (options.no_cache || import.meta.dev) {
    return _fetchTemplatesAndCategories(options)
  }
  if (!cachePromise) {
    cachePromise = _fetchTemplatesAndCategories(options)
  }
  return cachePromise
}

export default getTemplatesAndCategories

async function _fetchCategorieRoutes() {
  console.log('[getTemplatesAndCategories] Fetching grouped_by_category...')
  const { categories } = await getTemplatesAndCategories()
  const { data: templatesGroupedByCategory } = await fetchWithRetry(
    `${APP_URL}/template_categories/grouped_by_category.json`
  )
  return templatesGroupedByCategory.map((item) => ({
    route: `/templates/categories/${item.categorySlug}`,
    payload: {
      templates: item.templates,
      categories,
    },
  }))
}

export async function getCategorieRoutes() {
  if (!categorieRoutesPromise || import.meta.dev) {
    categorieRoutesPromise = _fetchCategorieRoutes()
  }
  return categorieRoutesPromise
}

/**
 * Get random templates from the cached data (without making new API calls)
 * @param {number} count - Number of random templates to return (default: 6)
 * @param {string} categorySlug - Optional category slug to filter by
 * @param {Array} specificSlugs - Optional array of specific template slugs to filter by
 * @returns {Array} Array of random templates, with only the fields TemplateCard.vue shows
 */
export const getRandomTemplates = async (count = 6, categorySlug = null, specificSlugs = null) => {
  const { templates } = await getTemplatesAndCategories()

  let filteredTemplates = templates

  // Filter by specific slugs if provided (takes priority)
  if (specificSlugs && specificSlugs.length > 0) {
    return templates.filter((template) => specificSlugs.includes(template.slug)).map(toTemplateCard)
  }

  // Filter by category if provided
  if (categorySlug) {
    filteredTemplates = templates.filter((template) => template.categories?.some((cat) => cat.slug === categorySlug))
  }

  // Return empty array if not enough templates
  if (filteredTemplates.length === 0) {
    return []
  }

  // If requesting more templates than available, return all
  if (count >= filteredTemplates.length) {
    return filteredTemplates.map(toTemplateCard)
  }

  // Get random templates using Fisher-Yates shuffle
  const shuffled = [...filteredTemplates]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  return shuffled.slice(0, count).map(toTemplateCard)
}
