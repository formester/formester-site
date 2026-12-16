<template>
  <div class="container upper-margin">
    <BlogCategoryNav :active="category.slug" class="bcl-nav" />

    <header class="bcl-head">
      <nav class="bcl-crumbs" aria-label="Breadcrumb">
        <NuxtLink to="/blog/">Blog</NuxtLink>
        <template v-if="subcategory">
          <span aria-hidden="true">›</span>
          <NuxtLink :to="blogCategoryPath(category.slug)">{{ category.name }}</NuxtLink>
        </template>
      </nav>
      <h1 class="bcl-title">{{ heading }}</h1>
      <template v-if="currentPage === 1">
        <p v-for="(paragraph, i) in intro" :key="i" class="bcl-intro">{{ paragraph }}</p>
      </template>

      <ul v-if="category.subcategories?.length" class="bcl-subs" aria-label="Subcategories">
        <li v-for="sub in category.subcategories" :key="sub.slug">
          <NuxtLink
            :to="blogCategoryPath(category.slug, sub.slug)"
            class="bcl-sub"
            :class="{ active: subcategory?.slug === sub.slug }"
            :aria-current="subcategory?.slug === sub.slug ? 'page' : null"
          >
            {{ sub.name }} <span class="bcl-sub__count">{{ countFor(sub.slug) }}</span>
          </NuxtLink>
        </li>
      </ul>
    </header>

    <div class="blog-grid">
      <BlogCard v-for="article in pageArticles" :key="article.slug" :article="article" />
    </div>

    <BlogPagination :current-page="currentPage" :total-pages="totalPages" :base-path="basePath" />
  </div>
</template>

<script setup>
import getSiteMeta from '@/utils/getSiteMeta'
import { getPaginatedArticles } from '@/composables/useBlogData'
import { getBlogCategory, getBlogSubcategory, blogCategoryPath } from '@/constants/blogCategories'

const props = defineProps({
  categorySlug: { type: String, required: true },
  subcategorySlug: { type: String, default: '' },
  page: { type: [String, Number], default: 1 },
})

const SITE = 'https://formester.com'
const ITEMS_PER_PAGE = 12

const notFound = () => {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const category = getBlogCategory(props.categorySlug)
if (!category) notFound()
const subcategory = props.subcategorySlug ? getBlogSubcategory(props.categorySlug, props.subcategorySlug) : null
if (props.subcategorySlug && !subcategory) notFound()
if (!/^[1-9]\d*$/.test(String(props.page))) notFound()

const currentPage = Number(props.page)
const basePath = blogCategoryPath(category.slug, subcategory?.slug)

if (currentPage === 1 && String(useRoute().path).includes('/page/')) {
  await navigateTo(basePath, { redirectCode: 301 })
}

// Category pages list every post in the category, featured ones included.
const { articles, heroArticles } = await useBlogData()
const inCategory = computed(() =>
  [...heroArticles.value, ...articles.value]
    .filter((a) => a.category === category.slug)
    .sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''))
)
const listed = computed(() =>
  subcategory ? inCategory.value.filter((a) => a.subcategory === subcategory.slug) : inCategory.value
)
const countFor = (subSlug) => inCategory.value.filter((a) => a.subcategory === subSlug).length

const totalPages = Math.max(1, Math.ceil(listed.value.length / ITEMS_PER_PAGE))
if (currentPage > totalPages) notFound()

const pageArticles = computed(() => getPaginatedArticles(listed.value, currentPage, ITEMS_PER_PAGE))

const source = subcategory || category
const heading = subcategory ? `${category.name}: ${subcategory.name}` : category.name
const intro = source.intro || []

const pageUrl = (n) => `${SITE}${basePath}${n > 1 ? `page/${n}/` : ''}`
const canonical = pageUrl(currentPage)
const title = currentPage > 1 ? `${source.metaTitle} (Page ${currentPage})` : source.metaTitle

useHead({
  title,
  meta: getSiteMeta({
    type: 'website',
    url: canonical,
    title,
    description: source.metaDescription,
    mainImage: `${SITE}/formester-logo-meta-image.png`,
    mainImageAlt: 'Formester Logo',
  }),
  link: [
    { rel: 'canonical', href: canonical },
    ...(currentPage > 1 ? [{ rel: 'prev', href: pageUrl(currentPage - 1) }] : []),
    ...(currentPage < totalPages ? [{ rel: 'next', href: pageUrl(currentPage + 1) }] : []),
  ],
})

const crumbs = [
  { name: 'Home', item: `${SITE}/` },
  { name: 'Blog', item: `${SITE}/blog/` },
  { name: category.name, item: `${SITE}${blogCategoryPath(category.slug)}` },
  ...(subcategory ? [{ name: subcategory.name, item: `${SITE}${basePath}` }] : []),
]

useJsonld(() => [
  {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${canonical}#collection`,
    name: heading,
    description: source.metaDescription,
    url: canonical,
    isPartOf: { '@type': 'Blog', '@id': `${SITE}/blog/`, name: 'Formester Blog' },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: pageArticles.value.map((a, i) => ({
        '@type': 'ListItem',
        position: (currentPage - 1) * ITEMS_PER_PAGE + i + 1,
        url: `${SITE}/blog/${a.slug}/`,
        name: a.title,
      })),
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })),
  },
])
</script>

<style scoped>
.upper-margin {
  margin-top: 8em;
}

@media only screen and (max-width: 768px) {
  .upper-margin {
    margin-top: 5em;
  }
}

.bcl-nav {
  margin-top: 32px;
}

.bcl-head {
  max-width: 760px;
  margin: 40px 0 32px;
}

.bcl-crumbs {
  display: flex;
  gap: 8px;
  font-size: 13.5px;
  font-weight: var(--fw-semibold);
  color: var(--fg-muted);
  margin-bottom: 10px;
}

.bcl-crumbs a {
  color: var(--fg-3);
  text-decoration: none;
}

.bcl-crumbs a:hover {
  color: var(--violet-600);
}

.bcl-title {
  font-size: clamp(28px, 3.4vw, 40px);
  font-weight: var(--fw-bold);
  letter-spacing: -0.02em;
  line-height: 1.15;
  color: var(--fg-1);
  margin: 0 0 16px;
}

.bcl-intro {
  font-size: var(--fs-md, 17px);
  line-height: 1.65;
  color: var(--fg-2);
  margin: 0 0 12px;
}

.bcl-subs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  list-style: none;
  padding: 0;
  margin: 20px 0 0;
}

.bcl-sub {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 0 14px;
  border: 1px solid var(--border-light);
  border-radius: var(--r-full);
  background: #fff;
  font-size: 14px;
  font-weight: var(--fw-semibold);
  color: var(--fg-2);
  text-decoration: none;
}

.bcl-sub:hover {
  border-color: var(--violet-300);
  color: var(--violet-600);
}

.bcl-sub.active {
  background: var(--bg-violet-50);
  border-color: var(--violet-300);
  color: var(--violet-600);
}

.bcl-sub__count {
  font-weight: var(--fw-medium);
  opacity: 0.75;
}

.blog-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
  margin-bottom: var(--space-8);
}

@media (max-width: 991px) {
  .blog-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .blog-grid {
    grid-template-columns: 1fr;
  }
}
</style>
