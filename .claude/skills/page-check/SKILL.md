---
name: page-check
description: Check deployed pages after publishing. Confirms the content is in the static HTML (not loaded at runtime), the SEO tags are present and correct, and the page renders on desktop and phone. Run whenever a page, blog post or template is published or changed, on the deploy preview before merging and on formester.com after the deploy, and after any Nuxt, build or layout change. Use when asked to "check the page", "page check", "is it static", or "is the SEO right".
---

# Page check (after a page is published)

The site is static: every page's content and SEO tags must already be in the HTML the server sends,
before any JavaScript runs. This checks that, plus the tags and the rendering, on the deployed page.
`content-review` checks the draft; this checks the result.

## Run it

```bash
S=.claude/skills/page-check/scripts/page-check.mjs

# A new or changed page: on the preview before merging, then on the live site after the deploy
node $S https://<deploy-preview-url> /blog/my-post/ --shots /tmp/page-check
node $S https://formester.com /blog/my-post/ --shots /tmp/page-check

# A build, Nuxt or layout change: a sample of every kind of page, compared with the live site
node $S https://<deploy-preview-url> --compare https://formester.com --shots /tmp/page-check
```

- Check the list pages that show the new page too: `/blog/`, `/templates/` or `/workflow-templates/`,
  and its category page.
- With no paths, it checks the home page, the three lists, and one random blog post, blog category,
  template, template category, workflow template, workflow category, feature, integration and
  translated page.
- Use a deployed URL. The dev server doesn't serve the static files.
- It needs Playwright, which isn't a dependency of this repo. Set `PLAYWRIGHT` to a folder whose
  `node_modules` has it, for example a formester-app checkout.

## What it checks

**Static HTML**

- With JavaScript off, the main content has at least 95% of the words a browser ends up showing.
- JavaScript doesn't change the title, description, canonical, H1 or structured data.

**SEO**

- Status 200, no redirect, listed in `sitemap.xml`, not `noindex`.
- One title, a meta description, and one canonical that points to the page's own formester.com URL.
- An H1, the right `html lang`, `og:` and `twitter:` tags, and an `og:image` that loads.
- Structured data is present and parses; blog posts have `BlogPosting` or `Article`.
- Warnings: long title or description, several H1s, images without alt text, broken internal links.

**Rendering, at 1280px and 390px**

- H1 visible, no sideways scrolling, no broken images.
- Warnings: JavaScript errors, failed requests.

## Then look at it yourself

Open the screenshots. The script can't tell whether a page looks wrong: overlapping text, a missing
section, the wrong image. Also check by eye that the title and description describe this page, not a
default or another page's.

## Report

Say whether the pages passed, then list each failure with its fix. Fix failures before merging, or
straight away if the page is live. Mention a warning only if this change caused it or it needs a
decision.

These warnings appear on every page and aren't caused by a new one:

- JavaScript changes `robots` to "index, follow".
- About 90 internal links are only added by JavaScript: the navbar's dropdown menus.
- Blog posts and blog categories: `Hydration completed but contains mismatches`. The date on a card is
  written in the build's time zone and changes to the visitor's.
