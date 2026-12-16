<template>
  <div class="container upper-margin">
    <BlogCategoryNav class="blog-cat-nav" />
    <div>
      <h1 class="section__heading">Featured Blog</h1>
      <BlogFeatured v-for="article in heroArticles" :key="article.slug" :article="article" class="my-4" />
    </div>

    <div class="row mt-4">
      <h2 class="section__heading" id="all-blogs">All Blogs</h2>
      <div class="blog-container-wrapper">
        <div class="blog-container">
          <transition-group name="fade" tag="div" class="blog-grid" mode="out-in">
            <BlogCard v-for="article in paginatedArticles" :key="article.slug" :article="article" />
          </transition-group>
        </div>
        <ClientOnly>
          <div v-if="isLoading" class="blog-loading">
            <div class="loading-spinner"></div>
          </div>
        </ClientOnly>
      </div>
    </div>
    <BlogPagination :current-page="currentPage" :total-pages="totalPages" base-path="/blog/" />
  </div>
</template>

<script setup>
import BlogCard from '../../components/blog/BlogCard.vue'
import BlogFeatured from '../../components/blog/BlogFeatured.vue'
import getSiteMeta from '../../utils/getSiteMeta'
import { getPaginatedArticles } from '../../composables/useBlogData'

const route = useRoute()
const isLoading = ref(false)

// Fetch blog data using shared composable
const { articles, heroArticles, totalPages, itemsPerPage } = await useBlogData()

// Always show page 1 on index
const currentPage = 1

const paginatedArticles = computed(() => {
  return getPaginatedArticles(articles.value, currentPage, itemsPerPage)
})

// Redirect old query param URLs to new structure
if (route.query.page) {
  const pageNum = parseInt(route.query.page)
  if (pageNum > 1) {
    await navigateTo(`/blog/page/${pageNum}/`, { redirectCode: 301 })
  }
}

const meta = computed(() => {
  const metaData = {
    type: 'website',
    url: 'https://formester.com/blog/',
    title: 'Latest form Builder Software in 2023 | Best Online Form Builder to Use in 2023 - Formester',
    description:
      "Best Online, No-Code Form Builder Software in 2023 - Formester's Blog Resource | Discover trending content related to all things form-building.",
    mainImage: 'https://formester.com/formester-logo-meta-image.png',
    mainImageAlt: 'Formester Logo',
  }
  return getSiteMeta(metaData)
})

// SEO Meta tags
useHead({
  title: 'Form Builder Blog | Latest Articles & Resources - Formester',
  meta: meta.value,
  link: [
    {
      rel: 'canonical',
      href: 'https://formester.com/blog/',
    },
    ...(totalPages.value > 1
      ? [
          {
            rel: 'next',
            href: 'https://formester.com/blog/page/2/',
          },
        ]
      : []),
  ],
})

// JSON-LD Schema
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'Corporation',
    '@id': 'https://acornglobus.com',
    name: 'Formester',
    description:
      "Best Online, No-Code Form Builder Software in 2023 - Formester's Blog Resource | Discover trending content related to all things form-building.",
    logo: 'https://formester.com/logo.png',
    url: 'https://formester.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Delaware',
      addressCountry: 'United States',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': 'https://acornglobus.com',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://formester.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: 'https://formester.com/blog',
      },
    ],
  },
])
</script>

<style scoped>
.upper-margin {
  margin-top: 8em;
}
.blog-cat-nav {
  margin-top: 32px;
}
@media only screen and (max-width: 768px) {
  .upper-margin {
    margin-top: 5em;
  }
}
.section__heading {
  font-size: clamp(22px, 2.4vw, 28px);
  margin-top: 48px;
  margin-bottom: 24px;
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
@media (max-width: 600px) {
  .section__heading {
    margin-top: 24px;
  }
}
.blog-container-wrapper {
  position: relative;
  min-height: 600px; /* Adjust based on your content */
}

.blog-container {
  width: 100%;
}

.blog-loading {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(255, 255, 255, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid var(--clr-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* Transition effects */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
