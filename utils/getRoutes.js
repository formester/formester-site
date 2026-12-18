import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import getTemplatesAndCategories from './getTemplatesAndCategories.js'
import { DEFAULT_LOCALE, TRANSLATIONS } from '../i18n/routes.js'
import { isTranslatedFile } from './translatedPages.js'
import { BLOG_CATEGORIES, blogCategoryPath } from '../constants/blogCategories.js'
import getWorkflowTemplatesAndCategories, { WORKFLOW_TEMPLATES_PATH, workflowCategoryUrl, workflowTemplateUrl } from './getWorkflowTemplates.js'

// import.meta.dirname isn't reliably preserved once Vite/Rollup bundles a
// module into a Nitro server chunk (evaluates to undefined at runtime,
// breaking path.resolve) — import.meta.url is a required, spec-compliant
// ESM feature bundlers must rewrite correctly, so use that instead. This
// file happens to load unbundled today (only imported from nuxt.config.js),
// but keep it consistent with getTemplatesAndCategories.js, which hit this
// exact bug once imported from a .vue page.
const CONTENT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../content')
const PAGES_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../pages')

// content/pages is fully migrated too — read slugs straight off pages/**/*.vue
// instead. Excludes subdirectories that aren't backed 1:1 by a .vue file per
// route (blog/ is markdown content, templates/ comes from a live API) or
// aren't content pages at all (__TOOLS__/), plus the handful of top-level
// system/tool pages that aren't part of the content-driven "pages" set and
// are handled elsewhere (ignored by nitro.prerender, excluded from the
// sitemap, or just always linked from nav/footer).
const PAGE_SKIP_DIRS = new Set(['blog', 'templates', 'workflow-templates', '__TOOLS__'])
const PAGE_SKIP_FILES = new Set([
  'index', 'preview', 'design-preview', 'template-preview', 'comparison-tool',
  'contact', 'pricing', 'security', 'terms-of-service', 'jotform-101', 'typeform-101',
])
// Listing pages seeded separately (not through this walker) even though they
// live as an index.vue alongside their per-slug siblings.
const INDEX_SKIP_DIRS = new Set(['features'])

function listPageSlugsFromDisk() {
  const slugs = []
  const walk = (dir, isRoot) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (isRoot && PAGE_SKIP_DIRS.has(entry.name)) continue
        walk(path.join(dir, entry.name), false)
      } else if (entry.name.endsWith('.vue') && !entry.name.startsWith('[')) {
        // pages/pricing.de.vue isn't served at its file name; getPageRoutes
        // adds its path from i18n/routes.js instead.
        if (isTranslatedFile(entry.name)) continue
        if (!isRoot && entry.name === 'index.vue') {
          // pages/foo/index.vue routes to /foo/, not /foo/index/
          // if (INDEX_SKIP_DIRS.has(path.basename(dir))) continue
          slugs.push(path.relative(PAGES_DIR, dir))
          continue
        }
        const slug = path.relative(PAGES_DIR, path.join(dir, entry.name)).replace(/\.vue$/, '')
        if (isRoot && PAGE_SKIP_FILES.has(slug)) continue
        slugs.push(slug)
      }
    }
  }
  walk(PAGES_DIR, true)
  return slugs
}

// Blog posts are markdown with YAML frontmatter, and route generation needs
// more than just the slug (updatedAt/featured/publishedAt for lastmod +
// pagination math) — so read each file's frontmatter directly instead of
// going through queryCollection('blog') at all. This mirrors the exact frontmatter format
// scripts/generate-pages-from-content.mjs and getAllBlogs.js's
// stripFrontmatter already assume: `---\nkey: <JSON value>\n...\n---\n<body>`.
function readBlogFrontmatter(filePath) {
  const content = fs.readFileSync(filePath, 'utf8')
  const closeIdx = content.startsWith('---\n') ? content.indexOf('\n---\n', 4) : -1
  const frontmatter = closeIdx === -1 ? '' : content.slice(4, closeIdx)
  const fields = {}
  for (const line of frontmatter.split('\n')) {
    const idx = line.indexOf(': ')
    if (idx === -1) continue
    try {
      fields[line.slice(0, idx)] = JSON.parse(line.slice(idx + 2))
    } catch {
      // skip unparsable lines
    }
  }
  return fields
}

function listBlogEntriesFromDisk() {
  const root = path.join(CONTENT_DIR, 'blog')
  if (!fs.existsSync(root)) return []
  return fs
    .readdirSync(root)
    .filter((f) => f.endsWith('.md'))
    .map((f) => readBlogFrontmatter(path.join(root, f)))
    .filter((entry) => entry.slug)
}

export default async () => {
  const entries = listBlogEntriesFromDisk()
  entries.sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''))

  const articles = entries.map((entry) => ({
    url: `/blog/${entry.slug}/`,
    lastmod: entry.updatedAt
  }))

  const totalArticles = entries.filter((entry) => !entry.featured).length
  const itemsPerPage = 9
  const totalPages = Math.ceil(totalArticles / itemsPerPage)
  const paginationUrls = []

  // Use the most recently published blog's updatedAt for pagination pages
  const mostRecentUpdate = entries.length > 0 ? entries[0].updatedAt : new Date().toISOString()

  paginationUrls.push({
    url: '/blog/',
    lastmod: mostRecentUpdate
  })

  for (let i = 2; i <= totalPages; i++) {
    paginationUrls.push({
      url: `/blog/page/${i}/`,
      lastmod: mostRecentUpdate
    })
  }

  return [...articles, ...paginationUrls, ...blogCategoryUrls(entries)]
}

// Category and subcategory listing pages, plus their /page/N/ pages.
// Must match ITEMS_PER_PAGE in components/blog/BlogCategoryListing.vue.
const CATEGORY_ITEMS_PER_PAGE = 12

function blogCategoryUrls(entries) {
  const urls = []
  const addListing = (basePath, posts) => {
    if (!posts.length) return
    const lastmod = posts.map((p) => p.updatedAt || '').sort().pop()
    urls.push({ url: basePath, lastmod })
    const pages = Math.ceil(posts.length / CATEGORY_ITEMS_PER_PAGE)
    for (let i = 2; i <= pages; i++) urls.push({ url: `${basePath}page/${i}/`, lastmod })
  }
  for (const category of BLOG_CATEGORIES) {
    const posts = entries.filter((e) => e.category === category.slug)
    addListing(blogCategoryPath(category.slug), posts)
    for (const sub of category.subcategories || []) {
      addListing(
        blogCategoryPath(category.slug, sub.slug),
        posts.filter((e) => e.subcategory === sub.slug)
      )
    }
  }
  return urls
}

export const getPageRoutes = async () => {
  const translated = TRANSLATIONS.flatMap((entry) =>
    Object.entries(entry)
      .filter(([locale]) => locale !== DEFAULT_LOCALE)
      .map(([, path]) => ({ url: path })),
  )
  return [...listPageSlugsFromDisk().map((slug) => ({ url: `/${slug}/` })), ...translated]
}

export const getTemplateRoutes = async () => {
  const result = await getTemplatesAndCategories()
  const templates = result.templates
  const categories = result.categories

  const templateUrls = templates.map(t => ({
    url: `/templates/${t.slug}/`,
    lastmod: t?.updatedAt
  }))

  // Flatten all category arrays (department, industry, etc.)
  const allCategories = Object.values(categories).flat()

  const categoryUrls = allCategories.map(c => ({
    url: `/templates/categories/${c.slug}/`,
    lastmod: c.updatedAt
  }))

  // Use most recent template update for /templates index page
  const mostRecentTemplateUpdate = templates.length > 0
    ? templates[0].updatedAt
    : new Date().toISOString()

  // Add pagination URLs
  const totalTemplates = templates.length
  const itemsPerPage = 12
  const totalPages = Math.ceil(totalTemplates / itemsPerPage)
  const paginationUrls = [{ url: '/templates/', lastmod: mostRecentTemplateUpdate }]

  for (let i = 2; i <= totalPages; i++) {
    paginationUrls.push({ url: `/templates/page/${i}/`, lastmod: mostRecentTemplateUpdate })
  }


  return [
    ...templateUrls,
    ...categoryUrls,
    ...paginationUrls
  ]
}

const WORKFLOW_TEMPLATES_PER_PAGE = 12

/**
 * The workflow template listing and category pages, each `lastmod` from its most recently updated template.
 * @param {Array<{updatedAt: string, categories: Array<{slug: string}>}>} templates
 * @param {Array<{slug: string, templatesCount: number}>} categories
 * @returns {Array<{url: string, lastmod: string}>} e.g. [{url: "/workflow-templates/", lastmod: "2026-11-24T10:22:50.920Z"}, {url: "/workflow-templates/categories/approvals/", ...}]
 */
export function buildWorkflowTemplateRoutes(templates, categories = []) {
  const lastmod = latestUpdate(templates)
  const totalPages = Math.max(1, Math.ceil(templates.length / WORKFLOW_TEMPLATES_PER_PAGE))
  const routes = [{ url: `${WORKFLOW_TEMPLATES_PATH}/`, lastmod }]

  for (let page = 2; page <= totalPages; page++) {
    routes.push({ url: `${WORKFLOW_TEMPLATES_PATH}/page/${page}/`, lastmod })
  }
  for (const category of categories.filter(({ templatesCount }) => templatesCount > 0)) {
    const categoryTemplates = templates.filter((template) => template.categories.some(({ slug }) => slug === category.slug))
    routes.push({ url: workflowCategoryUrl(category.slug), lastmod: latestUpdate(categoryTemplates) })
  }
  for (const template of templates) {
    routes.push({ url: workflowTemplateUrl(template.slug), lastmod: template.updatedAt })
  }
  return routes
}

/**
 * @param {Array<{updatedAt: string}>} templates
 * @returns {string} e.g. "2026-11-24T10:22:50.920Z", or now when there are none
 */
function latestUpdate(templates) {
  return templates.map((template) => template.updatedAt).sort().at(-1) || new Date().toISOString()
}

/**
 * Workflow template routes to prerender and list in the sitemap; none when the API can't be reached.
 * @returns {Promise<Array<{url: string, lastmod: string}>>}
 */
export async function getWorkflowTemplateRoutes() {
  try {
    const { templates, categories } = await getWorkflowTemplatesAndCategories()
    return buildWorkflowTemplateRoutes(templates, categories)
  } catch (error) {
    console.error('[getWorkflowTemplateRoutes] Error fetching workflow templates:', error.message)
    return []
  }
}
