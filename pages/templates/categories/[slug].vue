<template>
  <Templates :activeCategory="activeCategory" :templates="templates" :templateCategories="categories" />
</template>

<script setup>
import Templates from '@/components/template/Templates.vue'
import getSiteMeta from '@/utils/getSiteMeta'
import getTemplatesAndCategories, { getCategorieRoutes } from '@/utils/getTemplatesAndCategories'
import fetchWithRetry from '@/utils/fetchWithRetry'
import { APP_URL } from '@/constants/urls'
import { rewriteRedirectedLinks } from '@/utils/rewriteRedirectedLinks'
import { slimTemplateCategories, toTemplateCard } from '@/utils/listingData'

const route = useRoute()

const slug = computed(() => route.params.slug)

const { data } = await useAsyncData(`template-category-${slug.value}`, async () => {
  const [result, categorieRoutes, richRes] = await Promise.all([
    getTemplatesAndCategories(),
    getCategorieRoutes(),
    // Rich landing payload: sub-categories (with templates), featured, faqs, html blocks.
    // Optional — falls back gracefully to the flat category if it fails.
    fetchWithRetry(`${APP_URL}/template_categories/${slug.value}.json`).catch(() => null),
  ])
  const categoryRoute = categorieRoutes?.find((cate) => cate.route === `/templates/categories/${slug.value}`)
  // Fall back to the category from the grouped list when its landing endpoint is unavailable.
  const flatCategory = Object.values(result.categories).flat().find((category) => category.slug === slug.value)
  return {
    templates: (categoryRoute?.payload?.templates || []).map(toTemplateCard),
    categories: slimTemplateCategories(result.categories),
    activeCategory: rewriteRedirectedLinks(richRes?.data?.category || null) || flatCategory,
  }
})

const categories = computed(() => data.value?.categories || {})
const templates = computed(() => data.value?.templates || [])
const activeCategory = computed(() => data.value?.activeCategory)

const currentCategory = computed(() => activeCategory.value || {})

const currentCategoryName = computed(() => currentCategory.value.name || '')

const metaTitle = computed(
  () => currentCategory.value.metaTitle || `${currentCategoryName.value} Templates | Formester`
)

const metaDescription = computed(() => {
  const description = `Find the perfect template for ${currentCategoryName.value} with Formester's comprehensive library. Choose from a variety of customizable designs and create a professional look in no time.`
  return currentCategory.value.metaDescription || currentCategory.value.description || description
})

const meta = computed(() => {
  const metaData = {
    type: 'website',
    url: `https://formester.com/templates/categories/${slug.value}/`,
    title: metaTitle.value,
    description: metaDescription.value,
    mainImage: 'https://formester.com/formester-logo-meta-image.png',
    mainImageAlt: 'Formester Logo',
  }
  return getSiteMeta(metaData)
})

const listItems = computed(() => {
  return templates.value.map((template, index) => {
    return {
      '@type': 'ListItem',
      position: index + 1,
      url: `https://formester.com/templates/${template.slug}`,
      name: template.name,
      image: template.previewImageUrl,
      description: template.description,
    }
  })
})

const faqsSchema = computed(() => {
  const mainEntity = (currentCategory.value.faqs || [])
    .filter((faq) => faq.question && faq.answer)
    .map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    }))
  return mainEntity.length > 0 ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity } : null
})

useHead(() => ({
  title: metaTitle.value,
  meta: meta.value,
  link: [
    {
      rel: 'canonical',
      href: `https://formester.com/templates/categories/${slug.value}/`,
    },
  ],
}))

useJsonld(() => {
  // Custom schema, when set, fully replaces the auto-generated blocks.
  if (currentCategory.value.schemaMarkup) return currentCategory.value.schemaMarkup
  const jsonldData = [
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: metaTitle.value,
      description: metaDescription.value,
      itemListElement: listItems.value,
    },
  ]
  if (faqsSchema.value) {
    jsonldData.push(faqsSchema.value)
  }
  return jsonldData
})
</script>

<style scoped></style>
