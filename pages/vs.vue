<template>
  <div>
    <HeroV2
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      class="page-component-item"
    />

    <section id="at-a-glance" class="vsh-glance page-component-item">
      <div class="vsh-glance__inner">
        <SectionHeader eyebrow="At a glance" :title="glanceTitle" :description="glanceDescription" />

        <div class="vsh-scroll">
          <table class="vsh-table">
            <thead>
              <tr>
                <th scope="col">Form builder</th>
                <th scope="col">Good for</th>
                <th scope="col">Where teams start looking elsewhere</th>
                <th scope="col"><span class="vsh-sr">Full comparison</span></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in glanceRows" :key="row.tool" :class="{ 'vsh-us': row.us }">
                <th scope="row">{{ row.tool }}</th>
                <td data-label="Good for">{{ row.goodFor }}</td>
                <td data-label="Where teams start looking elsewhere">{{ row.watchFor }}</td>
                <td class="vsh-table__link">
                  <NuxtLink :to="row.link">{{ row.linkText }}</NuxtLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p class="vsh-glance__note">
          Need plan-by-plan detail? The
          <NuxtLink to="/comparison-tool/">form builder comparison tool</NuxtLink>
          puts up to four tools side by side. For Formester's plans, see
          <NuxtLink to="/pricing/">pricing</NuxtLink>.
        </p>
      </div>
    </section>

    <CardGrid
      id="switching-from"
      eyebrow="Switching from"
      :title="switchTitle"
      description="Each page compares Formester with one tool: features, pricing, and how to move your forms over."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :cards="switchCards"
      class="page-component-item"
    />

    <CardGrid
      id="head-to-head"
      eyebrow="Head to head"
      :title="headToHeadTitle"
      description="These pages put two tools side by side and show where each one wins."
      columns="3"
      :cards="headToHeadCards"
      class="page-component-item"
    />

    <CardGrid
      id="guides"
      eyebrow="Tools and guides"
      :title="guidesTitle"
      description="Deep dives on single tools, roundups from our blog, and a side-by-side comparison tool."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :cards="guideCards"
      class="page-component-item"
    />

    <TestimonialWall
      :title="testimonialTitle"
      description="Reviews from G2, Trustpilot, Capterra, and Product Hunt."
      class="page-component-item"
    />

    <FaqSection
      :title="faqTitle"
      :faqList="faqList"
      description="Common questions from people comparing form builders."
      class="page-component-item"
    />

    <CtaDark
      badge="Free to start"
      heading="Try Formester with your own form"
      description="Import a form from Typeform, Google Forms, Jotform, or Formstack, or describe one and let AI build it. Then compare it with what you use today."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import {
  allComparisonPages,
  alternativePages,
  comparisonGuides,
  headToHeadPages,
} from '@/constants/comparisons.js'

const PAGE_URL = 'https://formester.com/vs/'
const SITE_URL = 'https://formester.com'
const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const META_TITLE = 'Formester Alternatives: Compare Form Builders'
const META_DESCRIPTION =
  'Compare Formester with Typeform, Jotform, Google Forms, Tally, Fillout, and more. See where each form builder fits, then open the full comparison.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

// Hero
const heroBadge = { text: 'Compare up to four tools side by side', tag: 'Tool', link: '/comparison-tool/' }
const heroTitle = [{ id: 1, text: 'Compare form builders: Formester vs the alternatives', highlight: false }]
const heroDescription =
  'See what Formester and the most popular alternatives are each good at, then open the full comparison for the tool you use today.'
const heroButtons = [
  { id: 1, link: '#switching-from', text: 'Find your current tool', type: 'Primary', showArrow: false },
  { id: 2, link: SIGN_UP_URL, text: 'Start free', type: 'Secondary', showArrow: true },
]

// At a glance. A one-off table (the shared ComparisonTable only fits two tools), so it is written inline.
const glanceTitle = [
  { text: 'Formester vs the', highlight: false },
  { text: 'most popular form builders', highlight: true },
]
const glanceDescription =
  'What each tool does well, and the limits that send people looking for something else. Open a comparison for the full feature and pricing breakdown.'
const glanceRows = [
  {
    tool: 'Formester',
    us: true,
    goodFor:
      'Teams that need more than a form: payments, approvals, auto-filled PDF documents, and offline forms in one tool.',
    watchFor: 'A smaller template library than Jotform.',
    link: '/pricing/',
    linkText: 'See plans',
  },
  {
    tool: 'Typeform',
    goodFor: 'Polished forms that show one question at a time.',
    watchFor: 'Plans cap monthly responses, so the cost grows with your volume.',
    link: '/typeform-alternative/',
    linkText: 'Formester vs Typeform',
  },
  {
    tool: 'Jotform',
    goodFor: 'A very large library of templates and widgets.',
    watchFor: 'Plans cap monthly submissions, and free forms carry Jotform branding.',
    link: '/jotform-alternative/',
    linkText: 'Formester vs Jotform',
  },
  {
    tool: 'Google Forms',
    goodFor: 'Free, quick surveys and quizzes inside Google Workspace.',
    watchFor: 'No built-in payments, basic design, and file uploads need respondents to sign in to Google.',
    link: '/google-forms-alternative/',
    linkText: 'Formester vs Google Forms',
  },
  {
    tool: 'Tally',
    goodFor: 'A generous free plan and an editor that feels like writing a doc.',
    watchFor: 'Custom domains, removing Tally branding, and team members need the paid Pro plan.',
    link: '/tally-forms-alternative/',
    linkText: 'Formester vs Tally',
  },
  {
    tool: 'Fillout',
    goodFor: 'Forms that read and write data in Airtable, Notion, and similar databases.',
    watchFor: 'Plans cap monthly responses, and there is no offline mode for field work.',
    link: '/fillout-alternative/',
    linkText: 'Formester vs Fillout',
  },
]

// Hub grids, all driven by constants/comparisons.js.
const switchTitle = [
  { text: 'Switching from', highlight: false },
  { text: 'another form builder?', highlight: true },
]
const switchCards = alternativePages.map((page) => ({
  title: page.tool,
  body: page.summary,
  link: page.path,
  linkText: `Formester vs ${page.tool}`,
}))

const headToHeadTitle = [
  { text: 'Comparing two', highlight: false },
  { text: 'other tools?', highlight: true },
]
const headToHeadCards = headToHeadPages.map((page) => ({
  title: page.title,
  body: page.summary,
  link: page.path,
  linkText: 'Read the comparison',
}))

const guidesTitle = [
  { text: 'More ways to', highlight: false },
  { text: 'compare', highlight: true },
]
const TAG_COLORS = { Tool: 'green', Guide: 'blue', Blog: 'violet' }
const guideCards = comparisonGuides.map((page) => ({
  tag: page.tag,
  tagColor: TAG_COLORS[page.tag],
  title: page.title,
  body: page.summary,
  link: page.path,
  linkText: page.tag === 'Tool' ? 'Open the tool' : 'Read it',
}))

const testimonialTitle = [
  { text: 'What Formester', highlight: false },
  { text: 'users say', highlight: true },
]

// The visible FAQ and the FAQPage JSON-LD both read from this list, so they always match.
const faqTitle = 'Questions about comparing form builders'
const faqList = [
  {
    id: 1,
    header: 'How do I choose the right form builder?',
    body: 'Start with what has to happen after someone submits the form. Do you need to take a payment, collect files, get a manager to approve it, or send a filled PDF? Do people fill it in without internet? Write down those must-haves, then compare two or three tools on just those. The form builder comparison tool puts up to four tools side by side.',
  },
  {
    id: 2,
    header: 'What are the best Formester alternatives?',
    body: 'It depends on the job. Typeform is a good pick for one-question-at-a-time forms with a polished look. Jotform has the largest template library. Google Forms is free and fine for simple surveys inside Google Workspace. Tally has a generous free plan and a doc-style editor. Each one has its own comparison page above.',
  },
  {
    id: 3,
    header: 'Can I import my forms from another form builder?',
    body: 'Yes. In Formester, click Create New Form, then Import Form. You can import from Typeform by pasting the form link, from Google Forms by connecting your Google account, from Jotform with your Jotform API key, and from Formstack with a Formstack personal access token. For other tools, describe the form to the AI form generator or upload a PDF version and convert it into a form.',
  },
  {
    id: 4,
    header: 'Which form builder is cheapest for my use case?',
    body: 'Prices change often, so check each vendor before you decide. Compare plans on the limits you will actually hit: monthly responses, team members, and the features you need, like payments or PDF documents. A cheap plan that caps responses can cost more later. Formester plans are on the pricing page, and the comparison tool shows other tools plan by plan.',
  },
  {
    id: 5,
    header: 'Is there a free plan to try Formester?',
    body: 'Yes. You can sign up and build forms for free, with no credit card. The pricing page lists what each plan includes.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Start free', type: 'Primary', showArrow: true },
  { link: '/pricing/', text: 'See pricing', type: 'White', showArrow: false },
]

useHead({
  title: META_TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Formester Logo' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formester Logo' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content: ['compare form builders', 'form builder comparison', 'formester alternatives', 'formester vs'],
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        '@type': 'CollectionPage',
        url: PAGE_URL,
        name: META_TITLE,
        description: META_DESCRIPTION,
        inLanguage: 'en-US',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        mainEntity: { '@id': `${PAGE_URL}#comparisons` },
      },
      {
        '@id': `${PAGE_URL}#comparisons`,
        '@type': 'ItemList',
        name: 'Form builder comparisons',
        numberOfItems: allComparisonPages.length,
        itemListElement: allComparisonPages.map((page, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: page.title,
          url: `${SITE_URL}${page.path}`,
        })),
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Comparisons', item: PAGE_URL },
        ],
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: faqList.map((faq) => ({
          '@type': 'Question',
          name: faq.header,
          acceptedAnswer: { '@type': 'Answer', text: faq.body },
        })),
      },
    ],
  },
])
</script>

<style scoped>
.vsh-glance {
  padding: var(--space-16) var(--space-6);
}

.vsh-glance__inner {
  max-width: 1100px;
  margin: 0 auto;
}

.vsh-scroll {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.vsh-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  background: #fff;
  border: 1px solid var(--gray-200);
  border-radius: var(--r-xl);
  overflow: hidden;
  font-size: var(--fs-sm);
  line-height: 1.55;
}

.vsh-table th,
.vsh-table td {
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--gray-200);
  text-align: left;
  vertical-align: top;
}

.vsh-table thead th {
  font-weight: var(--fw-semibold);
  color: var(--fg-2);
  background: var(--gray-25, #fcfcfd);
}

.vsh-table tbody th {
  font-weight: var(--fw-semibold);
  color: var(--fg-1);
  white-space: nowrap;
}

.vsh-table td {
  color: var(--fg-2);
}

.vsh-table tbody tr:last-child th,
.vsh-table tbody tr:last-child td {
  border-bottom: none;
}

.vsh-us th,
.vsh-us td {
  background: var(--violet-50);
}

.vsh-us th {
  color: var(--violet-600);
}

.vsh-table__link {
  white-space: nowrap;
}

.vsh-table__link a,
.vsh-glance__note a {
  font-weight: var(--fw-semibold);
  color: var(--violet-600);
  text-decoration: none;
}

.vsh-table__link a:hover,
.vsh-glance__note a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.vsh-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

.vsh-glance__note {
  margin: var(--space-5) 0 0;
  font-size: var(--fs-sm);
  color: var(--fg-2);
  text-align: center;
}

/* Stack each tool into a card on small screens instead of a wide scrolling table. */
@media (max-width: 760px) {
  .vsh-table,
  .vsh-table tbody,
  .vsh-table tr,
  .vsh-table th,
  .vsh-table td {
    display: block;
    width: 100%;
  }

  .vsh-table thead {
    display: none;
  }

  .vsh-table tr {
    border-bottom: 1px solid var(--gray-200);
  }

  .vsh-table tbody tr:last-child {
    border-bottom: none;
  }

  .vsh-table th,
  .vsh-table td {
    border-bottom: none;
    padding: var(--space-2) var(--space-4);
  }

  .vsh-table tbody th {
    padding-top: var(--space-4);
    font-size: var(--fs-md);
  }

  .vsh-table td[data-label]::before {
    content: attr(data-label);
    display: block;
    font-size: var(--fs-xs);
    font-weight: var(--fw-semibold);
    color: var(--fg-muted);
    margin-bottom: 2px;
  }

  .vsh-table__link {
    padding-bottom: var(--space-4) !important;
  }
}
</style>

<style scoped>
/* Headings stay one plain font and color on this page, without the accent words. */
:deep(h2 .sh__hl) {
  color: inherit;
  background: none;
  -webkit-text-fill-color: currentColor;
  font-family: inherit;
  font-style: normal;
  font-weight: inherit;
  font-size: inherit;
  letter-spacing: inherit;
}
</style>
