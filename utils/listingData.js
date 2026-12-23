// Whatever a page's useAsyncData returns is written into that page's _payload.json. Listing
// pages return whole lists, so they return only what the cards show: full templates and blog
// posts made every listing page carry a 7 MB payload.

const TEMPLATE_CARD_FIELDS = ['id', 'slug', 'name', 'description', 'previewImageUrl', 'surveyUrl']
const SIDEBAR_CATEGORY_FIELDS = ['id', 'slug', 'name', 'icon', 'templateCount']
const BLOG_CARD_FIELDS = [
  'slug',
  'title',
  'description',
  'coverImgAlt',
  'category',
  'subcategory',
  'featured',
  'publishedAt',
]

const pick = (object, keys) =>
  Object.fromEntries(keys.filter((key) => object[key] !== undefined).map((key) => [key, object[key]]))

/**
 * The fields TemplateCard.vue shows.
 * @param {Object} template a template from the app
 * @returns {Object} e.g. {id: 1, slug: "leave-form", name: "Leave form", ..., category: {name: "HR"}}
 */
export function toTemplateCard(template) {
  const name = template.category?.name || template.categories?.[0]?.name
  return { ...pick(template, TEMPLATE_CARD_FIELDS), ...(name && { category: { name } }) }
}

/**
 * The fields TemplateCategories.vue shows, still grouped by kind.
 * @param {Object<string, Array<Object>>} categories e.g. {purpose: [{id, slug, name, description, faqs, ...}]}
 * @returns {Object<string, Array<Object>>} e.g. {purpose: [{id, slug, name, icon, templateCount}]}
 */
export function slimTemplateCategories(categories) {
  return Object.fromEntries(
    Object.entries(categories || {}).map(([kind, items]) => [
      kind,
      items.map((category) => pick(category, SIDEBAR_CATEGORY_FIELDS)),
    ]),
  )
}

/**
 * The fields BlogCard.vue, BlogFeatured.vue and RelatedArticleCard.vue show.
 * @param {{id: string, attributes: Object}} blog a post from getAllBlogs()
 * @param {(body: string) => {text: string}} readingTime
 * @returns {Object} e.g. {id, slug, title, coverImg: "https://...", readingStats: {text: "4 min read"}}
 */
export function toBlogCard({ id, attributes }, readingTime) {
  const cover = attributes.coverImg
  return {
    id,
    ...pick(attributes, BLOG_CARD_FIELDS),
    coverImg: cover?.url || '',
    coverImgWidth: cover?.width || 1200,
    coverImgHeight: cover?.height || 630,
    readingStats: readingTime(attributes.body || ''),
  }
}
