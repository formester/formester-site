<template>
  <div>
    <HeroV2
      layout="split"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Unlimited forms and responses on the Free plan"
      :mockupHtml="heroMockupHtml"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <section id="export" class="gfa-switch page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Do this first"
          :title="exportTitle"
          description="Zapier Forms stops working on March 15, 2027, and Zapier deletes the project data on April 15, 2027. Export your responses before you move anything else."
        />
        <ol class="gfa-steps">
          <li v-for="step in exportSteps" :key="step.title" class="gfa-step">
            <h3 class="gfa-step__title">{{ step.title }}</h3>
            <p>{{ step.body }}</p>
          </li>
        </ol>
        <p class="gfa-footnote">
          Steps and dates come from
          <a :href="ZAPIER_NOTICE_URL" target="_blank" rel="noopener">Zapier’s shutdown notice</a>.
        </p>
      </div>
    </section>

    <section id="move" class="gfa-after page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Then move"
          :title="moveTitle"
          description="Your Zap can stay. You swap the form that starts it. Formester has no one-click import for Zapier Forms, so you rebuild the form first."
        />
        <ol class="gfa-steps">
          <li class="gfa-step">
            <h3 class="gfa-step__title">Rebuild the form in Formester</h3>
            <p>
              Copy your questions into the
              <NuxtLink to="/ai-form-generator/">AI form generator</NuxtLink> and it drafts the form for you. The Free
              plan includes 2 AI generations a day, and you can also build by hand. Check required fields and logic
              before you share it.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Swap the trigger in your Zap</h3>
            <p>
              Open the Zap in Zapier, replace the Zapier Forms trigger with Formester’s <strong>New submission</strong>
              trigger and pick your new form. See the
              <NuxtLink to="/integrations/zapier/">Formester Zapier integration</NuxtLink>.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Map the fields again</h3>
            <p>
              Send one test response, then point each later step in the Zap at the new fields. If your answers go into a
              Zapier Tables table, the same Zap can keep adding rows to it.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Replace your links and embeds</h3>
            <p>
              Publish the Zap, then swap the old Zapier form link wherever you shared it. To keep the form on your own
              website, <NuxtLink to="/features/embed-forms/">embed the Formester form</NuxtLink> in the same spot.
            </p>
          </li>
        </ol>
        <div class="gfa-switch__cta">
          <FButton variant="primary" size="lg" :href="signUpUrl">Rebuild your form free</FButton>
        </div>
      </div>
    </section>

    <section id="compare" class="gfa-compare page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="What replaces what"
          :title="mapTitle"
          description="Formester prices are per month, billed yearly."
        />
        <table class="gfa-table">
          <thead>
            <tr>
              <th scope="col">What you use in Zapier Forms</th>
              <th scope="col" class="gfa-us">In Formester</th>
              <th scope="col">Plan</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in mapRows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td data-label="In Formester" class="gfa-us">{{ row.us }}</td>
              <td data-label="Plan">{{ row.plan }}</td>
            </tr>
          </tbody>
        </table>
        <p class="gfa-footnote">
          See every limit on the <NuxtLink to="/pricing/">pricing page</NuxtLink>.
        </p>
      </div>
    </section>

    <section id="which-one" class="gfa-pick page-component-item">
      <div class="gfa-inner">
        <SectionHeader
          eyebrow="Is it a fit?"
          :title="pickTitle"
          description="Zapier Forms did more than forms. Formester replaces the form part, not portals or dashboards."
        />
        <div class="gfa-pick__grid">
          <div
            v-for="card in pickCards"
            :key="card.title"
            class="gfa-pick__card"
            :class="{ 'gfa-pick__card--us': card.us }"
          >
            <h3 class="gfa-pick__title">{{ card.title }}</h3>
            <ul class="gfa-pick__list">
              <li v-for="point in card.points" :key="point">{{ point }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <CardGrid
      eyebrow="After the move"
      columns="3"
      :title="extraTitle"
      description="Some follow-up work can run inside the form builder, so you need fewer Zap steps."
      :cards="extraCards"
      class="page-component-item"
    />

    <Trustbadges :title="badgesTitle" class="page-component-item" />

    <FaqSection
      :title="faqTitle"
      description="Questions about the Zapier Forms shutdown and moving to Formester."
      :faqList="faqList"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const PAGE_URL = 'https://formester.com/zapier-forms-alternative/'
const META_TITLE = 'Zapier Forms Alternative Before the Shutdown | Formester'
const META_DESCRIPTION =
  'Zapier Forms shuts down on March 15, 2027. Export your responses, rebuild your form in Formester and keep your Zaps running. Free plan available.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const ZAPIER_NOTICE_URL = 'https://help.zapier.com/hc/en-us/articles/50639824478733'
const signUpUrl = 'https://app.formester.com/users/sign_up'

const heroTitle = [{ id: 1, text: 'The Zapier Forms alternative that keeps your Zaps running', highlight: false }]
const heroDescription =
  'Zapier Forms shuts down on March 15, 2027. Rebuild your form in Formester, swap the trigger in your Zap, and keep the rest of your automation.'
const heroButtons = [
  { id: 1, link: signUpUrl, text: 'Start free', type: 'Primary', showArrow: true },
  { id: 2, link: '#export', text: 'Export your data first', type: 'Secondary' },
]
const heroMockupHtml = `
<div style='border:1px solid #eaecf0;border-radius:16px;background:#fff;padding:28px;text-align:left;box-shadow:0 12px 40px rgba(15,14,26,.1)'>
  <p style='font-weight:600;font-size:18px;color:#101828;margin:0 0 16px'>Zapier Forms shutdown dates</p>
  <dl style='margin:0'>
    <div style='border-left:3px solid #6434d0;padding:0 0 16px 16px'><dt style='color:#6434d0'>December 8, 2026</dt><dd style='margin:0;color:#344054'>Zapier announced the shutdown</dd></div>
    <div style='border-left:3px solid #dc2626;padding:0 0 16px 16px'><dt style='color:#dc2626'>March 15, 2027</dt><dd style='margin:0;color:#344054'>Forms stop working and exports close</dd></div>
    <div style='border-left:3px solid #d0d5dd;padding:0 0 0 16px'><dt style='color:#475467'>April 15, 2027</dt><dd style='margin:0;color:#344054'>Project data is deleted</dd></div>
  </dl>
</div>`

const exportTitle = [
  { text: 'How to export your ', highlight: false },
  { text: 'Zapier Forms data', highlight: true },
]
const exportSteps = [
  {
    title: 'Open your Zapier Forms projects',
    body: 'In Zapier, go to Automations, then Forms. You need to be the project creator or have edit access.',
  },
  {
    title: 'Export the projects',
    body: 'Click Export projects in the top banner for all of them, or tick up to 25 and click Export selected. Accept the file link warning, click Export and keep the window open until the ZIP downloads.',
  },
  {
    title: 'Download the uploaded files too',
    body: 'The ZIP holds project files in JSON and responses in CSV. File uploads are listed as download links, so save the files themselves before March 15, 2027. Anyone with a link can open the file, so store the export somewhere private.',
  },
]

const moveTitle = [
  { text: 'How to move from Zapier Forms ', highlight: false },
  { text: 'to Formester', highlight: true },
]

// Formester plan facts: constants/plan.js (December 2026).
// Zapier Forms facts: help.zapier.com article 50639824478733, updated 17 December 2026.
const mapTitle = [
  { text: 'Zapier Forms features ', highlight: false },
  { text: 'and their Formester match', highlight: true },
]
const mapRows = [
  { label: 'Public intake forms', us: 'Unlimited forms and responses', plan: 'Free' },
  { label: 'Zap triggers', us: 'Zapier integration with a New submission trigger', plan: 'Free' },
  { label: 'Payments', us: 'Stripe, PayPal and Authorize.net fields', plan: 'Free' },
  { label: 'File uploads', us: '100 MB of storage, 1 GB on Personal, 50 GB on Business', plan: 'Free' },
  { label: 'Password-protected forms', us: 'One password for the form, not separate user logins', plan: 'Free' },
  { label: 'Conditional logic', us: 'Show, hide, require and skip based on answers', plan: 'Personal, $12/mo' },
  { label: 'Your own domain', us: 'Forms on a custom domain', plan: 'Business, $45/mo' },
  { label: 'Client portals and dashboards', us: 'Not available', plan: 'Use a portal tool' },
]

const pickTitle = [
  { text: 'Is Formester the right ', highlight: false },
  { text: 'Zapier Forms replacement?', highlight: true },
]
const pickCards = [
  {
    title: 'Formester fits when',
    us: true,
    points: [
      'You collect leads, requests, applications, registrations or orders.',
      'A Zap runs after each response and you want it to keep running.',
      'People pay or upload files in the form.',
    ],
  },
  {
    title: 'Pick a different tool when',
    points: [
      'Clients or members log in to their own portal.',
      'You need a public directory, a tracker or an internal dashboard. A shared Zapier Tables view may be enough.',
      'You built link pages or content pages, which are not forms.',
    ],
  },
]

const extraTitle = [
  { text: 'What Formester does ', highlight: false },
  { text: 'after someone submits', highlight: true },
]
const extraCards = [
  {
    tag: 'Free plan',
    title: 'Approvals and follow-ups',
    body: 'Send each response to an approver and send a different email for each decision. Free includes 100 workflow runs a month.',
    link: '/features/workflows/',
    linkText: 'See workflows',
  },
  {
    tag: 'Free plan',
    title: 'Confirmation emails',
    body: 'Send the person who filled out your form a custom email, without adding a Zap step for it.',
    link: '/features/autoresponder-email/',
    linkText: 'See autoresponder emails',
  },
  {
    tag: 'Business plan',
    title: 'PDF of each response',
    body: 'Turn each response into a PDF in your own layout, like an order summary or a signed intake form.',
    link: '/features/document-generation/',
    linkText: 'See document generation',
  },
]

const badgesTitle = [{ id: 1, text: 'Rated by Formester users', highlight: false }]

const faqTitle = 'Zapier Forms shutdown questions'
// The visible FAQ and the FAQPage JSON-LD both read from this list, so they always match.
const faqList = [
  {
    id: 1,
    header: 'When is Zapier Forms shutting down?',
    body: 'Zapier Forms, including the older Zapier Interfaces, shuts down on March 15, 2027. Live forms, pages and portals stop working that day. Zapier deletes the project data on April 15, 2027.',
  },
  {
    id: 2,
    header: 'Will my Zaps stop working when Zapier Forms shuts down?',
    body: 'A Zap that starts with a Zapier Forms trigger stops receiving new responses. To keep the Zap, rebuild the form in another tool, replace the trigger, map the fields again, test it and publish.',
  },
  {
    id: 3,
    header: 'Can I import my Zapier Forms export into Formester?',
    body: 'No. Formester has no Zapier Forms importer. You rebuild each form in Formester, for example by copying your questions into the AI form generator. Keep the Zapier CSV export as the record of your old responses.',
  },
  {
    id: 4,
    header: 'Is there a free Zapier Forms alternative?',
    body: 'Yes. Formester’s Free plan includes unlimited forms and responses, payment fields and the Zapier integration. It comes with 100 MB of file storage and a small Made with Formester badge. Your Zapier plan is billed separately by Zapier.',
  },
  {
    id: 5,
    header: 'Does Formester replace Zapier Interfaces client portals?',
    body: 'No. Formester builds forms and can put a password on one, but it does not give each client or member their own login. Choose a portal tool if you need that.',
  },
]

const ctaValue = {
  description: 'Rebuild your form, test your Zap and switch your links before March 15, 2027.',
  title: [{ id: 1, text: 'Move off Zapier Forms this week', highlight: false }],
  buttons: [{ id: 1, link: signUpUrl, text: 'Get started, it’s free', type: 'Primary' }],
}

useLocalizedHead()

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
      content: ['zapier forms alternative', 'zapier forms shutting down', 'zapier interfaces alternative'],
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        '@type': 'WebPage',
        url: PAGE_URL,
        name: META_TITLE,
        description: META_DESCRIPTION,
        inLanguage: 'en-US',
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        dateModified: '2026-12-30',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
          { '@type': 'ListItem', position: 2, name: 'Comparisons', item: 'https://formester.com/vs/' },
          { '@type': 'ListItem', position: 3, name: 'Zapier Forms Alternative', item: PAGE_URL },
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

<style scoped src="../assets/css/pages/google-forms-alternative.css"></style>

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
