<template>
  <div>
    <!-- HERO -->
    <section class="art-hero">
      <div class="art-hero__inner">
        <BlogCategoryNav :active="blogData.category" class="art-catnav" />
        <nav class="art-crumbs" aria-label="Breadcrumb">
          <NuxtLink to="/blog/">Blog</NuxtLink>
          <template v-for="crumb in categoryCrumbs" :key="crumb.path">
            <span aria-hidden="true">›</span>
            <NuxtLink :to="crumb.path">{{ crumb.name }}</NuxtLink>
          </template>
        </nav>
        <h1 class="art-title">{{ blogData.title }}</h1>
        <div class="art-byline">
          <div v-if="blogData.author" class="art-author">
            <img
              v-if="blogData.authorImage"
              :src="blogData.authorImage"
              :alt="blogData.author"
              class="art-avatar art-avatar--img"
              width="42"
              height="42"
              loading="lazy"
            />
            <span v-else class="art-avatar" aria-hidden="true">{{ authorInitials }}</span>
            <a
              v-if="blogData.authorProfile"
              :href="blogData.authorProfile"
              target="_blank"
              rel="noopener"
              class="art-author__name"
            >{{ blogData.author }}</a>
            <span v-else class="art-author__name">{{ blogData.author }}</span>
          </div>
          <template v-if="blogData.publishedAt">
            <span class="art-byline__dot"></span>
            <span class="art-byline__meta">{{ formatDate(blogData.publishedAt) }}</span>
          </template>
          <template v-if="showUpdated">
            <span class="art-byline__dot"></span>
            <span class="art-byline__meta">Updated {{ formatDate(blogData.updatedAt) }}</span>
          </template>
          <template v-if="blogData.readingStats">
            <span class="art-byline__dot"></span>
            <span class="art-byline__meta">{{ blogData.readingStats.text }}</span>
          </template>
        </div>
      </div>
    </section>

    <!-- BODY: TOC rail · article · share rail -->
    <section class="art-section">
      <div class="art-layout">
        <aside v-if="tableOfContents.length" class="art-toc" aria-label="Table of contents">
          <p class="art-toc__title">On this page</p>
          <ul>
            <li v-for="link of tableOfContents" :key="link.id">
              <NuxtLink
                :to="`#${link.id}`"
                :class="[`toc-l${link.level}`, { active: activeId === link.id }]"
                :title="link.text"
              >
                {{ link.text }}
              </NuxtLink>
            </li>
          </ul>
        </aside>
        <div v-else></div>

        <article class="art-body">
          <!-- Mobile/tablet TOC accordion -->
          <details v-if="tableOfContents.length" class="toc-accordion">
            <summary>On this page</summary>
            <ul>
              <li v-for="link of tableOfContents" :key="link.id">
                <NuxtLink :to="`#${link.id}`" :class="`toc-l${link.level}`">{{ link.text }}</NuxtLink>
              </li>
            </ul>
          </details>

          <div class="blog__content" ref="blogContent">
            <div class="nuxt-content" v-html="processedBody" />

            <div class="popup__img" :style="{ display: showPopup ? 'block' : 'none' }">
              <span class="image-preview-close" @click="closePopup">&times;</span>
              <img :src="popupImageSrc" :alt="popupImageAlt" @click="closePopup" />
            </div>
          </div>

          <!-- Inline share: shown only when the side rail is hidden (≤1080px) -->
          <div v-if="$slots.actions" class="art-share-inline" aria-label="Share this article">
            <span class="art-share-inline__label">Share this article</span>
            <slot name="actions" />
          </div>
        </article>

        <aside v-if="$slots.actions" class="art-share" aria-label="Share this article">
          <span class="art-share__label">Share</span>
          <slot name="actions" />
        </aside>
      </div>
    </section>

    <!-- FAQ: pulled out of the article body, rendered via the shared component -->
    <FaqSection
      v-if="faq.list.length"
      :title="faq.title || 'Frequently asked questions'"
      :description="faq.description"
      :descriptionFallback="false"
      :faqList="faq.list"
      :centered="!blogData.faqSplit"
    />

    <!-- Optional per-post conversion card, opted into from frontmatter -->
    <PromoPopup v-if="blogData.promoPopup && blogData.promoPopup.enabled" :promo="blogData.promoPopup" />
  </div>
</template>

<script setup>
import { marked } from 'marked'
import FaqSection from '@/components/v2/FaqSection.vue'
import PromoPopup from '@/components/blog/PromoPopup.vue'
import { getBlogCategory, getBlogSubcategory, blogCategoryPath } from '@/constants/blogCategories'

const props = defineProps({
  blogData: {
    type: Object,
    required: true,
  },
})

// Blog › Category › Subcategory, matching the BreadcrumbList schema on the page.
const categoryCrumbs = computed(() => {
  const { category, subcategory } = props.blogData
  const cat = getBlogCategory(category)
  if (!cat) return []
  const sub = getBlogSubcategory(category, subcategory)
  return [
    { name: cat.name, path: blogCategoryPath(cat.slug) },
    ...(sub ? [{ name: sub.name, path: blogCategoryPath(cat.slug, sub.slug) }] : []),
  ]
})

const authorInitials = computed(() =>
  (props.blogData?.author || '')
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
)

// Only surface an Updated date when it differs from the published day, so a
// post that has never been revised does not read "Published X - Updated X".
const showUpdated = computed(() => {
  const u = props.blogData?.updatedAt
  const p = props.blogData?.publishedAt
  if (!u) return false
  if (!p) return true
  return new Date(u).toDateString() !== new Date(p).toDateString()
})

const formatDate = (date) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return new Date(date).toLocaleDateString('en', options)
}

const showPopup = ref(false)
const popupImageSrc = ref('')
const popupImageAlt = ref('')
const blogContent = ref(null)
const activeId = ref('')

const slugifyHeading = (text) =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .replace(/^-+|-+$/g, '')

// Extract the body's FAQ section so it renders via FaqSection; drop it from the body.
const decodeEntities = (s) =>
  (s || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;|&rsquo;/g, "'")
    .replace(/&nbsp;/g, ' ')
const stripTags = (s) => decodeEntities((s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())

const faq = computed(() => {
  const html = props.blogData?.body || ''
  const sec = html.match(/<section\b[^>]*class="[^"]*\bfaq\b[^"]*"[^>]*>[\s\S]*?<\/section>/i)
  if (!sec) return { body: html, list: [], title: '', description: '' }
  const inner = sec[0]
  const title = stripTags(inner.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i)?.[1] || '')
  const description = stripTags(inner.match(/class="[^"]*-faq__intro[^"]*"[^>]*>([\s\S]*?)<\/[a-z]+>/i)?.[1] || '')
  const list = []
  const re = /<details\b[\s\S]*?<summary[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi
  let m
  while ((m = re.exec(inner))) {
    const q = stripTags(m[1])
    const a = stripTags(m[2])
    if (q) list.push({ question: q, answer: a })
  }
  return { body: html.replace(sec[0], ''), list, title, description }
})

const processedBody = computed(() => {
  const renderer = new marked.Renderer()

  renderer.link = function (href, title, text) {
    let processedHref = href
    const isInternal = href.startsWith('/') || href.includes('formester.com')
    if (isInternal && href) {
      const hasTrailingSlash = href.endsWith('/')
      const hasFileExtension = /\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0])
      const hasHashOrQuery = href.includes('#') || href.includes('?')
      if (!hasTrailingSlash && !hasFileExtension && !hasHashOrQuery) {
        processedHref = href + '/'
      }
    }
    const titleAttr = title ? ` title="${title}"` : ''
    return `<a href="${processedHref}"${titleAttr}>${text}</a>`
  }

  const raw = faq.value.body
  // Bodies with embedded <style> render raw — marked mangles the inline CSS.
  if ((props.blogData?.body || '').includes('design-preview')) return raw
  return marked(raw, { renderer })
})

const tableOfContents = ref([])

// Walk the rendered headings, give each a stable id (keep existing, else slug),
// and build the TOC from the actual DOM — robust against v-html hydration.
const buildToc = () => {
  nextTick(() => {
    if (!blogContent.value) return
    const toc = []
    const used = new Set()
    blogContent.value
      .querySelectorAll('.nuxt-content h2, .nuxt-content h3')
      .forEach((el) => {
        const text = el.textContent.trim()
        if (!text) return
        let id = el.id
        if (!id) {
          id = slugifyHeading(text) || 'section'
          let base = id, n = 2
          while (used.has(id)) id = `${base}-${n++}`
          el.id = id
        }
        used.add(id)
        el.style.scrollMarginTop = '96px'
        toc.push({ id, text, level: el.tagName === 'H3' ? 3 : 2 })
      })
    tableOfContents.value = toc
  })
}

const openPopup = (src, alt) => {
  popupImageSrc.value = src
  popupImageAlt.value = alt
  showPopup.value = true
}

const closePopup = () => {
  showPopup.value = false
  popupImageSrc.value = ''
  popupImageAlt.value = ''
}

const setupImageClickHandlers = () => {
  nextTick(() => {
    if (blogContent.value) {
      blogContent.value.querySelectorAll('.nuxt-content img').forEach((img) => {
        img.addEventListener('click', () => openPopup(img.src, img.alt))
      })
    }
  })
}

// Scrollspy: highlight the TOC item for the heading currently in view
let headingObserver = null
const setupScrollspy = () => {
  nextTick(() => {
    if (!blogContent.value || !tableOfContents.value.length) return
    headingObserver?.disconnect()
    headingObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeId.value = entry.target.id
          }
        }
      },
      { rootMargin: '-90px 0px -70% 0px', threshold: 0 }
    )
    blogContent.value
      .querySelectorAll('.nuxt-content h2[id], .nuxt-content h3[id]')
      .forEach((h) => headingObserver.observe(h))
  })
}

const keyHandler = (evt) => {
  if (evt.key === 'Escape') closePopup()
}

onMounted(() => {
  setupImageClickHandlers()
  buildToc()
  setupScrollspy()
  document.addEventListener('keydown', keyHandler)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', keyHandler)
  headingObserver?.disconnect()
})

watch(() => props.blogData?.body, () => {
  setupImageClickHandlers()
  buildToc()
  setupScrollspy()
})
</script>

<style scoped>
/* ─── Hero ─────────────────────────────────────────────── */
.art-hero {
  background: linear-gradient(180deg, var(--violet-25), #fff 78%);
  border-bottom: 1px solid var(--border-light);
  padding: 122px var(--space-6) 40px;
}

.art-hero__inner {
  max-width: 1140px;
  margin: 0 auto;
}

.art-catnav {
  margin-bottom: 28px;
}

.art-crumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 13.5px;
  font-weight: var(--fw-semibold);
  color: var(--fg-muted);
  margin-bottom: 18px;
}

.art-crumbs a {
  color: var(--fg-3);
  text-decoration: none;
  transition: color 150ms ease;
}

.art-crumbs a:hover {
  color: var(--violet-600);
}

.art-title {
  font-size: clamp(30px, 4vw, 46px);
  font-weight: var(--fw-bold);
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: var(--fg-1);
  margin: 0 0 22px;
  max-width: 900px;
  text-wrap: balance;
}

.art-byline {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
}

.art-author {
  display: flex;
  align-items: center;
  gap: 11px;
}

.art-avatar--img {
  object-fit: cover;
  display: block;
  background: transparent;
}
.art-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--violet-50);
  color: var(--violet-600);
  font-size: 14px;
  font-weight: var(--fw-bold);
  letter-spacing: 0.02em;
  flex-shrink: 0;
}

.art-author__name {
  font-size: 14.5px;
  font-weight: var(--fw-semibold);
  color: var(--fg-1);
  line-height: 1.3;
  text-decoration: none;
}

a.art-author__name:hover {
  color: var(--violet-600);
}

.art-byline__dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--fg-muted);
}

.art-byline__meta {
  font-size: 13.5px;
  color: var(--fg-3);
}

/* ─── Layout: TOC rail · body · share rail ─────────────── */
.art-section {
  background: #fff;
  padding: 48px var(--space-6) 24px;
}

.art-layout {
  display: grid;
  grid-template-columns: 232px minmax(0, 720px) 64px;
  gap: 48px;
  max-width: 1140px;
  margin: 0 auto;
  justify-content: center;
}

.art-toc {
  position: sticky;
  top: 104px;
  align-self: start;
  max-height: calc(100vh - 130px);
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--gray-300) transparent;
}

.art-toc__title {
  font-size: 11px;
  font-weight: var(--fw-bold);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--fg-muted);
  margin: 0 0 14px;
}

.art-toc ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  border-left: 2px solid var(--border-light);
}

.art-toc a {
  display: block;
  font-size: 13.5px;
  line-height: 1.4;
  color: var(--fg-3);
  text-decoration: none;
  padding: 7px 0 7px 16px;
  margin-left: -2px;
  border-left: 2px solid transparent;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 140ms ease, border-color 140ms ease;
}

.art-toc a.toc-l3 {
  padding-left: 30px;
  font-size: 12.5px;
}

.art-toc a:hover {
  color: var(--violet-600);
}

.art-toc a.active {
  color: var(--violet-600);
  font-weight: var(--fw-semibold);
  border-left-color: var(--violet-500);
}

.art-share {
  position: sticky;
  top: 104px;
  align-self: start;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.art-share__label {
  font-size: 10px;
  font-weight: var(--fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--fg-muted);
  margin-bottom: 2px;
}

.art-body {
  min-width: 0;
}

/* ─── Mobile TOC accordion ─────────────────────────────── */
.toc-accordion {
  display: none;
  border: 1px solid var(--border-light);
  border-radius: var(--r-xl);
  background: var(--gray-25);
  padding: var(--space-3) var(--space-4);
  margin-bottom: var(--space-5);
}

.toc-accordion summary {
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  color: var(--fg-1);
  cursor: pointer;
}

.toc-accordion ul {
  list-style: none;
  margin: var(--space-3) 0 0;
  padding: 0;
}

.toc-accordion a {
  display: block;
  padding: 6px 0;
  font-size: var(--fs-sm);
  color: var(--fg-2);
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.toc-accordion a.toc-l3 {
  padding-left: var(--space-4);
  color: var(--fg-3);
}

.toc-accordion a:hover {
  color: var(--violet-600);
}

.art-share-inline {
  display: none;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: var(--space-8);
  padding-top: var(--space-5);
  border-top: 1px solid var(--border-light);
}

.art-share-inline__label {
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  color: var(--fg-2);
  margin-right: 4px;
}

.art-share-inline :deep(.social__links) {
  flex-direction: row;
}

@media (max-width: 1080px) {
  .art-layout {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 40px;
  }

  .art-share {
    display: none;
  }

  .art-share-inline {
    display: flex;
  }
}

@media (max-width: 900px) {
  .art-layout {
    grid-template-columns: 1fr;
    gap: 0;
    max-width: 720px;
  }

  .art-toc {
    display: none;
  }

  .toc-accordion {
    display: block;
  }

  .art-hero {
    padding: 100px var(--space-4) 32px;
  }
}

.blog__content :deep(img) {
  cursor: zoom-in;
}

/* ─── Image popup ──────────────────────────────────────── */
.popup__img {
  position: fixed;
  top: 0;
  left: 0;
  background: rgba(90, 90, 90, 0.96);
  height: 100%;
  width: 100%;
  z-index: 99999;
  display: none;
}

.popup__img span {
  position: absolute;
  top: 0;
  right: 10px;
  font-size: 30px;
  font-weight: bolder;
  color: #fff;
  cursor: pointer;
  z-index: 1;
}

.popup__img img {
  cursor: zoom-out;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  /* Fit inside the window at natural size or smaller, so tall screenshots aren't cut off or blurred */
  width: auto;
  height: auto;
  max-width: 90vw;
  max-height: 90vh;
  object-fit: contain;
}
</style>

<style>
/* Article body typography (CKEditor/markdown output) */
.nuxt-content {
  font-size: 17px;
  line-height: 1.75;
  color: var(--fg-2);
}

.nuxt-content > p:first-of-type {
  color: var(--fg-1);
}

.nuxt-content p {
  margin-bottom: 18px;
}

.nuxt-content h2 {
  font-size: 26px;
  font-weight: var(--fw-bold);
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: var(--fg-1);
  margin-top: 44px;
  margin-bottom: 16px;
  scroll-margin-top: 96px;
}

.nuxt-content h3 {
  font-size: 19px;
  font-weight: var(--fw-semibold);
  line-height: 1.35;
  letter-spacing: -0.01em;
  color: var(--fg-1);
  margin-top: 30px;
  margin-bottom: 12px;
  scroll-margin-top: 96px;
}

.nuxt-content strong {
  color: var(--fg-1);
  font-weight: var(--fw-semibold);
}

.nuxt-content a {
  color: var(--violet-500);
  font-weight: var(--fw-medium);
  text-decoration: none;
  border-bottom: 1px solid var(--violet-100);
  transition: border-color 150ms ease, color 150ms ease;
}

.nuxt-content a:hover {
  color: var(--violet-700);
  border-color: var(--violet-300);
}

.nuxt-content img {
  height: auto;
  width: 100%;
  margin: var(--space-2) 0 var(--space-4);
  border-radius: var(--r-xl);
  border: 1px solid var(--border-light);
  box-shadow: var(--shadow-xs);
}

.nuxt-content ul li,
.nuxt-content ol li {
  margin-bottom: 12px;
}

.nuxt-content blockquote {
  border-left: 3px solid var(--violet-300);
  padding: 6px 0 6px 22px;
  margin: 26px 0;
  font-size: 18px;
  line-height: 1.6;
  color: var(--fg-1);
  font-style: italic;
}

.nuxt-content blockquote p:last-child {
  margin-bottom: 0;
}

.nuxt-content table {
  width: 100%;
  border-collapse: collapse;
  margin: var(--space-6) 0;
  font-size: var(--fs-sm);
}

.nuxt-content table th {
  background: var(--gray-50);
  color: var(--fg-1);
  font-weight: var(--fw-semibold);
  text-align: left;
}

.nuxt-content table th,
.nuxt-content table td {
  border: 1px solid var(--border-light);
  padding: 10px 14px;
}

.nuxt-content code {
  background: var(--gray-100);
  border-radius: var(--r);
  padding: 2px 6px;
  font-size: 14px;
  color: var(--violet-600);
}

.nuxt-content pre {
  background: var(--gray-900);
  color: #e4e7ec;
  border-radius: var(--r-xl);
  padding: var(--space-4) var(--space-5);
  overflow-x: auto;
  margin: var(--space-6) 0;
}

.nuxt-content pre code {
  background: none;
  color: inherit;
  padding: 0;
}

.nuxt-content hr {
  border: 0;
  border-top: 1px solid var(--border-light);
  margin: var(--space-8) 0;
}

/* FAQ / collapsibles (native <details> once bespoke styling is stripped) */
.nuxt-content details {
  border: 1px solid var(--border-light);
  border-radius: var(--r-xl);
  padding: 4px 18px;
  margin: 12px 0;
}

.nuxt-content summary {
  cursor: pointer;
  font-weight: var(--fw-semibold);
  color: var(--fg-1);
  padding: 12px 0;
  list-style: none;
}

.nuxt-content summary::-webkit-details-marker {
  display: none;
}

.nuxt-content details[open] summary {
  border-bottom: 1px solid var(--border-light);
  margin-bottom: 12px;
}

/* Stripped layout wrappers shouldn't add stray gaps */
.nuxt-content section,
.nuxt-content article,
.nuxt-content div {
  margin: 0;
}

@media only screen and (max-width: 768px) {
  .nuxt-content h2 {
    margin-top: 32px;
  }

  .nuxt-content h3 {
    margin-top: 24px;
  }
}

/* CMS-authored content blocks. Un-prefixed classes (fmstr- is for external bundles);
   plain semantic HTML needs no class. Contract: docs/blog-authoring-prompt.md */

/* TL;DR card; first child is the label */
.nuxt-content .tldr {
  background: var(--gray-50);
  border: 1px solid var(--border-light);
  border-radius: var(--r-xl);
  padding: 20px 22px;
  margin: 28px 0;
}
.nuxt-content .tldr > :first-child {
  color: var(--violet-500);
  font-weight: var(--fw-bold);
  font-size: 12px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin: 0 0 12px;
}
.nuxt-content .tldr ul {
  margin: 0;
}

/* Callout / note (also the listicle "Best for:" tagline) */
.nuxt-content .note {
  border-left: 3px solid var(--violet-500);
  background: #faf8ff;
  border-radius: 0 8px 8px 0;
  padding: 12px 18px;
  margin: 22px 0;
  color: var(--fg-2);
}
.nuxt-content .note > :last-child {
  margin-bottom: 0;
}
.nuxt-content .note--warn {
  border-left-color: #f79009;
  background: #fffaf0;
}

/* Inline CTA */
.nuxt-content .cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  border: 1px solid var(--border-light);
  border-radius: var(--r-xl);
  background: var(--gray-50);
  padding: 18px 22px;
  margin: 28px 0;
}
.nuxt-content .cta > :first-child {
  margin: 0;
  font-weight: var(--fw-medium);
  color: var(--fg-1);
}
.nuxt-content .cta a,
.nuxt-content .better .btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--violet-500);
  color: #fff;
  border: 0;
  border-radius: 999px;
  padding: 10px 20px;
  font-weight: var(--fw-semibold);
  white-space: nowrap;
}
.nuxt-content .cta a:hover,
.nuxt-content .better .btn:hover,
.nuxt-content .better .btn:focus {
  background: var(--violet-700);
  color: #fff;
}

/* Brand variant, for the one CTA on a page that should carry weight */
.nuxt-content .cta--brand {
  background: var(--violet-25);
  border-color: var(--border-violet);
}

/* Editorial product CTA: calm, useful and distinct from article prose */
.nuxt-content .article-product-cta {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 180px;
  gap: 28px;
  align-items: center;
  overflow: hidden;
  margin: 40px 0;
  padding: 34px 36px;
  border: 1px solid #d9ccf7;
  border-radius: 20px;
  background: linear-gradient(135deg, #fbfaff 0%, #f3eeff 100%);
  box-shadow: 0 14px 35px rgba(74, 45, 135, 0.08);
}
.nuxt-content .article-product-cta::after {
  content: '';
  position: absolute;
  width: 210px;
  height: 210px;
  right: -126px;
  top: -132px;
  border-radius: 50%;
  background: rgba(100, 52, 208, 0.08);
}
.nuxt-content .article-product-cta__copy {
  position: relative;
  z-index: 1;
}
.nuxt-content .article-product-cta__eyebrow {
  margin: 0 0 10px;
  color: var(--violet-600);
  font-size: 11px;
  line-height: 1.2;
  font-weight: var(--fw-bold);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.nuxt-content .article-product-cta__title {
  max-width: 470px;
  margin: 0 0 12px;
  color: #241544;
  font-size: 24px;
  line-height: 1.2;
  font-weight: var(--fw-bold);
  letter-spacing: -0.02em;
}
.nuxt-content .article-product-cta__body {
  max-width: 500px;
  margin: 0 0 22px;
  color: var(--fg-2);
  font-size: 16px;
  line-height: 1.65;
}
.nuxt-content .article-product-cta__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 11px;
}
.nuxt-content .article-product-cta__actions a {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 11px 18px;
  border-radius: 9px;
  background: var(--violet-500);
  color: #fff;
  font-size: 14px;
  font-weight: var(--fw-semibold);
  text-decoration: none;
  box-shadow: 0 4px 10px rgba(100, 52, 208, 0.16);
  transition: background 0.18s ease, transform 0.18s ease;
}
.nuxt-content .article-product-cta__actions a:hover,
.nuxt-content .article-product-cta__actions a:focus {
  background: var(--violet-700);
  color: #fff;
  transform: translateY(-1px);
}
.nuxt-content .article-product-cta__actions > span {
  color: #57486f;
  font-size: 13px;
  font-weight: var(--fw-medium);
}
.nuxt-content .article-product-cta__preview {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  min-height: 184px;
}
.nuxt-content .article-product-cta__preview::before {
  content: '';
  position: absolute;
  width: 152px;
  height: 186px;
  border-radius: 12px;
  background: #d9ccf7;
  transform: rotate(7deg) translate(8px, 4px);
}
.nuxt-content .article-product-cta__sheet {
  position: relative;
  width: 156px;
  height: 194px;
  padding: 24px 20px;
  border: 1px solid rgba(83, 56, 158, 0.12);
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 14px 24px rgba(53, 32, 102, 0.13);
  transform: rotate(-3deg);
}
.nuxt-content .article-product-cta--picture {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}
.nuxt-content .article-product-cta__picture {
  position: relative;
  z-index: 1;
  width: 100%;
  height: auto;
  margin: 0;
  border-radius: 12px;
}
.nuxt-content .article-product-cta__line,
.nuxt-content .article-product-cta__field,
.nuxt-content .article-product-cta__choice {
  display: block;
}
.nuxt-content .article-product-cta__line {
  width: 82px;
  height: 5px;
  margin-bottom: 11px;
  border-radius: 4px;
  background: #d8d0e5;
}
.nuxt-content .article-product-cta__line--title {
  width: 70px;
  height: 8px;
  margin-bottom: 18px;
  background: #35245f;
}
.nuxt-content .article-product-cta__line--short {
  width: 50px;
  margin-top: 16px;
}
.nuxt-content .article-product-cta__field {
  width: 104px;
  height: 27px;
  margin-top: 8px;
  border: 1.5px solid #9877df;
  border-radius: 5px;
  background: #faf8ff;
}
.nuxt-content .article-product-cta__choice {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 9px;
}
.nuxt-content .article-product-cta__choice i {
  width: 10px;
  height: 10px;
  border: 1.5px solid #9877df;
  border-radius: 3px;
}
.nuxt-content .article-product-cta__choice b {
  width: 48px;
  height: 4px;
  border-radius: 4px;
  background: #d8d0e5;
}

@media (max-width: 640px) {
  .nuxt-content .article-product-cta,
  .nuxt-content .article-product-cta--picture {
    grid-template-columns: 1fr;
    gap: 22px;
    padding: 28px 24px;
  }
  .nuxt-content .article-product-cta__title {
    font-size: 23px;
  }
  .nuxt-content .article-product-cta__preview {
    min-height: 150px;
    order: -1;
    transform: scale(0.88);
  }
  .nuxt-content .article-product-cta__actions {
    align-items: flex-start;
    flex-direction: column;
  }
}

/* "Why Formester's X is the better choice" block: centred title and CTA,
   left-aligned reasons in between. */
.nuxt-content .better {
  background: var(--violet-25);
  border: 1px solid var(--border-violet);
  border-radius: var(--r-xl);
  padding: 24px 26px;
  margin: 28px 0;
}
.nuxt-content .better > h5 {
  margin: 0 0 10px;
  text-align: center;
  font-size: var(--fs-lg);
  font-weight: var(--fw-semibold);
  color: var(--violet-600);
}
.nuxt-content .better > p {
  margin: 0 0 14px;
}
.nuxt-content .better ul {
  margin: 0 0 20px;
  padding-left: 1.25em;
}
.nuxt-content .better li {
  margin: 0 0 8px;
}
.nuxt-content .better li:last-child {
  margin-bottom: 0;
}
.nuxt-content .better > p:last-child {
  margin: 0;
  text-align: center;
}

@media (max-width: 576px) {
  .nuxt-content .better {
    padding: 20px 18px;
  }
  .nuxt-content .better .btn {
    display: block;
    text-align: center;
    white-space: normal;
  }
}

/* Auto-numbered steps */
.nuxt-content ol.steps {
  list-style: none;
  counter-reset: step;
  padding: 0;
  margin: 24px 0;
}
.nuxt-content .steps > li {
  counter-increment: step;
  position: relative;
  padding-left: 52px;
  margin: 0 0 26px;
}
.nuxt-content .steps > li::before {
  content: counter(step);
  position: absolute;
  left: 0;
  top: 0;
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #f2ecff;
  color: var(--violet-500);
  font-weight: var(--fw-bold);
  border-radius: 8px;
}
.nuxt-content .steps h3 {
  margin-top: 2px;
}

/* Ranked listicle entry */
.nuxt-content .rank {
  padding-top: 40px;
  margin-top: 40px;
  border-top: 1px solid var(--border-light);
}
.nuxt-content .rank:first-of-type {
  padding-top: 0;
  margin-top: 24px;
  border-top: 0;
}
.nuxt-content .rank-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  background: #f2ecff;
  color: var(--violet-500);
  font-weight: var(--fw-bold);
  font-size: 13px;
  margin-bottom: 6px;
}
.nuxt-content .rank h3 {
  margin-top: 4px;
}
.nuxt-content .rank-badge {
  display: inline-block;
  margin-left: 8px;
  vertical-align: middle;
  border: 1px solid var(--violet-500);
  color: var(--violet-500);
  font-size: 10px;
  font-weight: var(--fw-bold);
  border-radius: 999px;
  padding: 2px 9px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.nuxt-content .rank h4 {
  font-size: 13px;
  font-weight: var(--fw-bold);
  color: #697586;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 20px 0 8px;
}

/* Pros & cons */
.nuxt-content .proscons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  margin: 20px 0 4px;
  padding-top: 20px;
  border-top: 1px solid var(--border-light);
}
.nuxt-content .pros > strong,
.nuxt-content .cons > strong {
  display: block;
  font-size: 11px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-bottom: 7px;
}
.nuxt-content .pros > strong {
  color: #0f9d58;
}
.nuxt-content .cons > strong {
  color: #b42318;
}
.nuxt-content .pros ul,
.nuxt-content .cons ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.nuxt-content .pros li,
.nuxt-content .cons li {
  position: relative;
  padding-left: 22px;
  margin: 6px 0;
}
.nuxt-content .pros li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #0f9d58;
  font-weight: 700;
}
.nuxt-content .cons li::before {
  content: '✕';
  position: absolute;
  left: 0;
  color: #b42318;
  font-weight: 700;
}

/* Comparison table; scrolls within its card */
.nuxt-content .table-wrap {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border: 1px solid var(--border-light);
  border-radius: var(--r-xl);
  margin: 24px 0;
}
.nuxt-content .table-wrap table {
  margin: 0;
  width: auto;
  min-width: 100%;
  font-size: var(--fs-sm);
}
.nuxt-content .table-wrap th {
  white-space: nowrap;
}
.nuxt-content .table-wrap th,
.nuxt-content .table-wrap td {
  border: 0;
  border-bottom: 1px solid var(--border-light);
}
.nuxt-content .table-wrap tr:last-child td {
  border-bottom: 0;
}
.nuxt-content .table-wrap tbody tr:nth-child(even) td {
  background: var(--gray-50);
}

@media (max-width: 640px) {
  .nuxt-content .proscons {
    grid-template-columns: 1fr;
    gap: 16px;
  }
}
</style>
