---
name: translate-page
description: Translate a Formester marketing page into another language, or bring a translated page back in line after its English page changed. Covers keyword research for the target country, writing the title, H1, meta and URL for local searches, translating by meaning with every fact kept the same, the i18n wiring, and the checks before handover. Use when asked to translate or localize a page, add a language, update German (or other) pages, or when `check-translations` lists a stale page. Not for blog posts.
---

# Translate a page

A translated page says exactly what the English page says, in words people in that country use
and search for. Translate the meaning, not word by word.

Three rules come before everything else:

1. **Facts don't change.** Same sections, numbers, prices, limits, claims, reviews, steps and
   FAQs as the English page. Don't drop, soften or improve a claim. If an English claim looks
   wrong, translate it as it is and tell the user, so it gets fixed in both languages.
2. **Search text is written, not translated.** The URL, title, H1 and meta description come from
   what people search for in that language.
3. **Paid lookups need a yes.** State the cost before any paid API call and wait for the answer.

Then pick your starting point:

- **New page in a language we have:** read the language file, then steps 1 to 5:
  [German](references/de.md), [Spanish](references/es.md), [Portuguese](references/pt.md),
  [French](references/fr.md).
- **First page in a new language:** "Adding a language" below, then steps 1 to 5.
- **The English page changed:** "When an English page changes" below.

A page goes out in every language we have, not one at a time. The translation tracker (linked at
the top of `i18n/routes.js`) has the list of pages and their order.

## 1. Look at what exists

- Read the whole English page, its `useHead`, its JSON-LD, and every component it uses.
- Look at a finished pair as the pattern, for example `pages/questionnaire-maker.vue` and
  `pages/questionnaire-maker.de.vue`. For pricing: `pages/pricing.vue` and `pages/pricing.de.vue`.
  Copy how they're built. The facts always come from the English page, not from another
  translation.
- Run `node scripts/check-translations.mjs` to see if anything is already out of date.
- Check the tracker for a planned URL and use it. If there isn't one, suggest a URL in step 2 and
  let the user confirm it.

### Sections written into the page

Each translation is a full copy of the English page file. Some English pages are mostly shared
components (`<TemplateSection>`, `<FaqSection>` and the like), so a copy is short. Others have
whole sections written out as HTML and CSS in the page file, so every copy repeats them, and a
later design change to one section has to be made in every language's file.

If the English page has sections like that, move them into components before the first
translation:

1. Move each section's markup and CSS into a component in `components/`, with its text passed in
   as props. Use a slot when a sentence has a link or formatting inside it.
2. Use the new components in the English page. It has to look and read exactly the same: check
   it at the widths in step 5.
3. Put this in its own PR, before the translations.

Each translated copy then uses the same components with its own text, and can still drop, add or
reorder sections. Small one-off bits can stay in the page. A page that's already built from
shared components needs none of this.

## 2. Keyword research

Look for saved results in `.claude/content-ops/translations/` first. The folder isn't in git, so
it may be missing on your machine: ask the user for it. If the page's terms are there, reuse them.

If not, tell the user what you'll look up and what it costs, and wait for a yes. Then make one
batched call, not one per keyword: DataForSEO
`/v3/dataforseo_labs/google/keyword_overview/live`, with `language_code` and `location_code`.

| Language | `language_code` | `location_code` |
| --- | --- | --- |
| German | `de` | 2276 (Germany) |
| Spanish | `es` | 2724 (Spain) and 2484 (Mexico), one call each |
| French | `fr` | 2250 (France) |
| Portuguese | `pt` | 2076 (Brazil) |

Think of 10 to 20 terms a local would type, not translations of the English keywords. "Survey
maker" is `umfrage erstellen` in German, not "Umfragemacher". Save each response in its own file,
`.claude/content-ops/translations/<language>-<COUNTRY>-<page>.json`. Don't overwrite an older one.

Pick one main term and 3 to 6 others, using:

- **Volume:** how many people search for it each month.
- **Difficulty:** 0 to 100. A lower number is easier to rank for. A smaller, easy term often
  beats a big one we can't reach.
- **Intent:** what the person wants, which has to match the page. The AI and questionnaire pages
  are for people who want to make something now. Pricing is for people comparing costs or looking
  for Formester itself. When unsure, look at the Google results in that country: are they the same
  kind of page as ours?

Each page needs its own main term. Two pages on the same term compete with each other.

Show the user the URL, title, H1, meta description and terms before translating the page.

**The repo is public.** The terms a live page uses are visible anyway, so those can go in the
language file. Volumes, difficulty, unused ideas and gaps stay in the local folder, never in code,
comments, commit messages or PRs.

## 3. Translate

Work section by section, with the English page open next to it.

- Read the whole section, then write it the way a local would say it. Split or join sentences
  when it reads better. Keep every fact.
- Aim for the main term in the title, H1, meta description, first paragraph and one subheading.
  Other word forms and word orders count. Use the other terms where they fit. If a term makes a
  sentence awkward, leave it out.
- Aim for a title up to 60 characters and a meta description up to 160.
- Check the H1 on a phone. If one more search term makes it long, put that term in a subheading.
- Use the same words for buttons and features on every page. They're in the language file's word
  list.
- Translate the hidden text too: image `alt`, `aria-label`, placeholders, JSON-LD, Open Graph
  and Twitter tags, AI prompt suggestions.
- JSON-LD FAQs must match the FAQs on the page.
- Reviews: translate the quote, keep the person's name, company and job title in English, and
  add the "translated from English" note.
- Links to pages that only exist in English get a short label saying so, like "(Englisch)".
- Extra FAQs for local questions are fine, for example about privacy law. They can only use facts
  we already state elsewhere. Tell the user which ones you added.

## 4. Wire it up

| What | Where |
| --- | --- |
| Page file | a copy of the English file with the language before `.vue`: `pages/pricing.de.vue`, `pages/tools/fillable-pdf-creator.es.vue`. Never a language folder |
| URL, language links, sitemap, switcher | add the path to the page's entry in `TRANSLATIONS`, `i18n/routes.js`. `utils/translatedPages.js` serves the copy there |
| `lang`, hreflang, `og:locale` | `useLocalizedHead()` on the new page **and** its English page |
| Internal links | `const lp = useLocalePath()`, then `lp('/pricing/')` with the English path |
| Text inside shared components | `i18n/messages/<language>.js`, same keys as `en.js`, read with `useMessages()` |
| Our prices and plans | `constants/plan.<language>.js`, built from `plan.js`. Don't type our prices by hand |
| User and team counts | `constants/userCount.<language>.js`. Don't type them by hand |
| Page CSS | one file in `assets/css/pages/`, used by the English page and every copy with `<style scoped src>`. A few lines can stay in the page |

- Competitor prices are copied from the English page, same amount and same billing period.
- If a shared component has English text in it, move the text to `en.js` and add the
  translation. Don't copy the component.
- The canonical URL is the page's own URL, never the English one.
- CLAUDE.md rules still apply: `<script setup>`, icon components, `FButton`.

## 5. Check

Start the dev server, then:

```bash
node .claude/skills/translate-page/scripts/compare-page.mjs de /questionnaire-maker/ \
  --terms "fragebogen erstellen,fragebogen online erstellen" --text /tmp/compare
```

It compares the page with its English source: headings, numbers and prices line by line, links,
prices and FAQs in the structured data, text left in English, dashes, and where the search terms
appear. `--text` saves both texts so you can read them side by side. Look at every difference.
Names, job titles and template cards from the CMS stay English, so those are expected.

A clean result doesn't mean the page is right. The script can't judge a sentence, a unit or a
billing period.

Then:

1. **Read it top to bottom** next to the English page. Check each plan's name, price, billing
   period and limits by hand, also in the meta description and JSON-LD. Read the nav, footer,
   cookie banner and AI box too, since their text comes from shared components.
2. **Check the layout** at 360, 576, 640, 768 and 1440 px wide. Translated text is often longer,
   so look at buttons, the AI box, the nav, pricing cards and tables. In the browser console:

   ```js
   ({
     sideways: document.documentElement.scrollWidth - innerWidth,
     clipped: [...document.querySelectorAll('a, button, h1, h2, h3, h4, p, span, td')]
       .filter((el) => el.clientWidth && el.scrollWidth > el.clientWidth + 1)
       .map((el) => el.textContent.trim().slice(0, 60)),
   })
   ```

   `sideways` should be 0 and `clipped` empty. Open the mobile menu, the FAQs and any tabs too.
   The AI box at 768 px and the mobile nav at 360 px have broken before.
   Fix long labels in the component so every language benefits, and check the English page after.
3. **Click the links.** Sign-up and log-in links need `?locale=<language>`.
4. **Record what you translated**, then check nothing is out of date. The second command should
   say everything is up to date:

   ```bash
   node scripts/check-translations.mjs --done pages/questionnaire-maker.de.vue pages/questionnaire-maker.vue
   node scripts/check-translations.mjs
   ```

5. **Run the tests:** `npm run test:i18n`, the same tests the Translations check runs on every
   PR. Run Prettier on the files you changed.
6. **The full build has to pass** (`npm run generate`). It's heavy, so ask the user to run it. It
   fails if a path in `i18n/routes.js` has no page file, a translated page file has no path, or a
   page's language links or canonical are wrong.

## When an English page changes

The Translations check on every PR fails when a translation is behind its English source. So
after editing an English page, `constants/plan.js` or `i18n/messages/en.js`, and after merging
master:

1. Run `node scripts/check-translations.mjs`. For each file that's behind, it prints a command that
   shows what changed in English.
2. Go through every change, not only the visible text. A new FAQ also goes in the JSON-LD, a new
   component may have English text in it (step 4), and new links need `lp()`.
3. If the English title, H1 or purpose changed, check that the search terms still fit (step 2).
   Otherwise leave the URL, title and H1 alone.
4. Do step 5. There, record only the files you updated, for example
   `--done pages/questionnaire-maker.de.vue`. Recording a file you didn't update hides the change
   from the next person.

Update the translation in the same PR as the English change if you can.

## Adding a language

Before the first page:

1. Write `references/<language>.md` with the same sections as `de.md`. Settle the open questions
   with the user first: how to address people, which country's wording and number format to use,
   and which words stay English.
2. Add it to `LOCALES` in `i18n/routes.js` if it isn't there.
3. Add `i18n/messages/<language>.js` and register it in `i18n/messages/index.js`.

When a page needs them:

- `constants/plan.<language>.js` for prices. Add the language to `LANGUAGES` in
  `tests/translated-plans.test.mjs`, with its price format.
- `constants/userCount.<language>.js` for user and team counts.
- Home page only: the animated form builder demo. Its text is in
  `i18n/motion-demo/<language>.js`, not in the page. Add that file, import it and add it to
  `DEMO_WORDS` in `scripts/translate-motion-demo.mjs`, then run the script to make the translated
  copy.

Record each shared file too, or nobody will notice when its English version changes:

```bash
node scripts/check-translations.mjs --done i18n/messages/es.js i18n/messages/en.js
node scripts/check-translations.mjs --done constants/plan.es.js constants/plan.js
```

Only translate the pages you were asked for. Links to the rest fall back to English. If the user
asks where to start, suggest home and pricing, since every other page links to them.
