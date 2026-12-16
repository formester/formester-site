import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import test from 'node:test'
import { BLOG_CATEGORIES, getBlogCategory } from '../constants/blogCategories.js'

const BLOG_DIR = new URL('../content/blog/', import.meta.url)

// Frontmatter is `key: <JSON value>` per line, the format utils/getRoutes.js reads.
async function readFrontmatter(file) {
  const text = await readFile(new URL(file, BLOG_DIR), 'utf8')
  const fields = {}
  for (const line of text.split('\n---\n')[0].split('\n').slice(1)) {
    const idx = line.indexOf(': ')
    if (idx === -1) continue
    try {
      fields[line.slice(0, idx)] = JSON.parse(line.slice(idx + 2))
    } catch {}
  }
  return fields
}

test('every blog post has a known category, and a known subcategory where its category has them', async () => {
  const files = (await readdir(BLOG_DIR)).filter((f) => f.endsWith('.md'))
  const problems = []
  for (const file of files) {
    const { category, subcategory } = await readFrontmatter(file)
    const cat = getBlogCategory(category)
    if (!cat) {
      problems.push(`${file}: category ${JSON.stringify(category)} is not in constants/blogCategories.js`)
      continue
    }
    const subs = cat.subcategories || []
    if (subs.length && !subs.some((s) => s.slug === subcategory)) {
      problems.push(`${file}: ${category} needs a subcategory (${subs.map((s) => s.slug).join(', ')})`)
    }
    if (!subs.length && subcategory) {
      problems.push(`${file}: ${category} has no subcategories, remove subcategory ${JSON.stringify(subcategory)}`)
    }
  }
  assert.deepEqual(problems, [])
})

test('category and subcategory slugs are unique and URL-safe', () => {
  const slugs = BLOG_CATEGORIES.map((c) => c.slug)
  assert.equal(new Set(slugs).size, slugs.length)
  for (const c of BLOG_CATEGORIES) {
    assert.match(c.slug, /^[a-z0-9-]+$/)
    assert.ok(c.metaTitle && c.metaDescription && c.intro?.length, `${c.slug} needs meta and intro`)
    for (const s of c.subcategories || []) {
      assert.match(s.slug, /^[a-z0-9-]+$/)
      assert.notEqual(s.slug, 'page', 'page is reserved for pagination')
      assert.ok(s.metaTitle && s.metaDescription && s.intro?.length, `${c.slug}/${s.slug} needs meta and intro`)
    }
  }
})

test('no post body ships its own BreadcrumbList (the post page generates one with the category)', async () => {
  const files = (await readdir(BLOG_DIR)).filter((f) => f.endsWith('.md'))
  const offenders = []
  for (const file of files) {
    const text = await readFile(new URL(file, BLOG_DIR), 'utf8')
    const body = text.slice(text.indexOf('\n---\n', 4) + 5)
    for (const [, json] of body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      if (json.includes('BreadcrumbList')) offenders.push(file)
    }
  }
  assert.deepEqual(offenders, [])
})
