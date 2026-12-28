import getTemplatesAndCategories, { getCategorieRoutes } from '@/utils/getTemplatesAndCategories'
import { slimTemplateCategories, toTemplateCard } from '@/utils/listingData'

const POPULAR_CATEGORY_ROUTE = '/templates/categories/popular'

/** Templates of the Popular category first, in the order saved in the app; the rest keep their alphabetical order. */
const popularFirst = (templates, categoryRoutes) => {
  const popular = categoryRoutes.find(({ route }) => route === POPULAR_CATEGORY_ROUTE)?.payload.templates || []
  const rank = new Map(popular.map(({ id }, index) => [id, index]))
  const rankOf = ({ id }) => rank.get(id) ?? popular.length
  return [...templates].sort((a, b) => rankOf(a) - rankOf(b))
}

export const useTemplateData = async () => {
  const itemsPerPage = 12

  // Fetch all template data once and cache it
  const { data: templateData, error: fetchError } = await useAsyncData('templates-global', async () => {
    try {
      const { templates: allTemplates, categories } = await getTemplatesAndCategories()
      const templates = popularFirst(allTemplates, await getCategorieRoutes().catch(() => []))

      const totalTemplates = templates.length
      const totalPages = Math.ceil(totalTemplates / itemsPerPage)

      return {
        templates: templates.map(toTemplateCard),
        categories: slimTemplateCategories(categories),
        totalPages,
        itemsPerPage,
      }
    } catch (error) {
      console.error('Error fetching templates:', error)
      return {
        templates: [],
        categories: [],
        totalPages: 1,
        itemsPerPage,
      }
    }
  })

  if (fetchError.value) {
    console.error('Template fetch error:', fetchError.value)
  }

  return {
    templates: computed(() => templateData.value?.templates || []),
    categories: computed(() => templateData.value?.categories || []),
    totalPages: computed(() => templateData.value?.totalPages || 1),
    itemsPerPage,
  }
}

export const getPaginatedTemplates = (templates, page, itemsPerPage) => {
  const start = (page - 1) * itemsPerPage
  return templates.slice(start, start + itemsPerPage)
}
