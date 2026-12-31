<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="No credit card needed · Prices are per month, billed yearly"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#eff8ff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${USER_COUNT} users worldwide`" showTrustBadges class="page-component-item" />

    <section id="short-answer" class="fsa-pricing page-component-item">
      <div class="fsa-pricing__inner">
        <SectionHeader
          eyebrow="Short answer"
          title="Is Formester a good Fillout alternative?"
          :description="shortAnswer"
          spacing="none"
        />
      </div>
    </section>

    <JotformAlternativeComparisonTable id="compare" v-bind="featureComparison" class="page-component-item" />

    <section id="pricing" class="fsa-pricing page-component-item">
      <div class="fsa-pricing__inner">
        <SectionHeader eyebrow="Fillout pricing" :title="pricingTitle" :description="pricingDescription" />

        <h3 class="fla-table-title">Fillout pricing by plan</h3>
        <table class="fsa-table">
          <thead>
            <tr>
              <th v-for="col in filloutPlanCols" :key="col" scope="col">{{ col }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in filloutPlanRows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td v-for="(value, i) in row.values" :key="i" :data-label="filloutPlanCols[i + 1]">{{ value }}</td>
            </tr>
          </tbody>
        </table>
        <p class="fsa-pricing__note">
          Fillout keeps collecting responses after you pass your plan’s limit. You can upgrade to a bigger plan or wait
          for the count to reset on the 1st of the next month. If you go over often, Fillout may limit some features until you
          upgrade.
        </p>

        <h3 class="fla-table-title fla-table-title--second">What the same job costs on Fillout and Formester</h3>
        <table class="fsa-table">
          <thead>
            <tr>
              <th scope="col">What you need</th>
              <th scope="col">Fillout</th>
              <th scope="col" class="fsa-us">Formester</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in jobRows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td data-label="Fillout">{{ row.theirs }}</td>
              <td data-label="Formester" class="fsa-us">{{ row.ours }}</td>
            </tr>
          </tbody>
        </table>
        <p class="fsa-pricing__note">
          Prices are in US dollars per month, billed yearly. See
          <NuxtLink to="/pricing/">Formester pricing</NuxtLink>.
        </p>
      </div>
    </section>

    <CardGrid
      id="why-switch"
      eyebrow="Why people switch"
      description="Fillout’s free plan covers a lot. People usually start looking when they need something that sits on a higher plan."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="whyTitle"
      :cards="whyCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="offline"
      eyebrow="Offline forms"
      :title="offlineTitle"
      :description="offlineDescription"
      :rows="offlineRows"
      class="page-component-item"
    />

    <CardGrid
      id="ai-assistants"
      eyebrow="AI assistants"
      :description="assistantDescription"
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="assistantTitle"
      :cards="assistantCards"
      class="page-component-item"
    />

    <JotformAlternativePickGuide v-bind="pickGuide" class="page-component-item" />

    <JotformAlternativeMoveSteps id="switch" v-bind="moveSteps" class="page-component-item" />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <JotformAlternativeOtherAlternatives v-bind="otherAlternatives" class="page-component-item" />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Free to start"
      heading="Try Formester with one of your Fillout forms"
      description="Paste your questions, and Formester’s AI builds the form. You don’t need a credit card."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconDocList from '@/components/icons/IconDocList.vue'
import IconFileCheck from '@/components/icons/IconFileCheck.vue'
import IconIdCard from '@/components/icons/IconIdCard.vue'
import IconListChecks from '@/components/icons/IconListChecks.vue'
import IconTarget from '@/components/icons/IconTarget.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const PAGE_URL = 'https://formester.com/fillout-alternative/'
const META_TITLE = 'Free Fillout Alternative: No Response Limit | Formester'
const META_DESCRIPTION =
  'Compare Formester and Fillout on price, limits and features. Get unlimited free responses, free e-signatures, and no branding from $12 a month.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

// Fillout figures: fillout.com/pricing, /help/team-plan, /help/esignatures and /payments, read 31 Dec 2026.
// Fillout forms over MCP: zite.com/help/platform/workspaces/mcp-and-agents, read 31 Dec 2026.
// Formester figures: constants/plan.js (formester.com/pricing).

const mockCard = (inner, maxWidth = 440) => `<div class='fsa-mock' style='max-width:${maxWidth}px;'>${inner}</div>`
const mockRow = (label, value) => `<div class='fsa-mock__row'><span>${label}</span><strong>${value}</strong></div>`

const heroBadge = { text: 'Fillout alternative', tag: '', link: '#compare' }
const heroTitle = [
  { text: 'The free Fillout alternative with ', highlight: false, color: '#475467', bold: false },
  { text: 'unlimited responses', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Fillout’s free plan covers 1,000 responses a month. Formester’s free plan has no response limit, and it includes conditional logic, signatures, payments and offline forms. Removing our branding costs $12 a month, compared with $40 on Fillout.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Start free', type: 'Primary', showArrow: true },
  { link: '#compare', text: 'Compare Formester and Fillout', type: 'Secondary', showArrow: false },
]
const heroMockupHtml = mockCard(
  `<div class='fsa-mock__meta'>Formester Free plan</div><div class='fsa-mock__title'>What you get for $0</div>${mockRow('Responses', 'Unlimited')}${mockRow('Forms', 'Unlimited')}${mockRow('Conditional logic', 'Included')}${mockRow('Signature field', 'Included')}${mockRow('Stripe and PayPal', 'Included')}${mockRow('Offline forms', 'Included')}`,
  460,
)

const shortAnswer =
  'Yes. Formester is a free Fillout alternative with unlimited forms, unlimited responses, conditional logic and signatures. Pick it if you collect a lot of responses or want your own branding for less. Stay on Fillout if your forms update Airtable or Notion records, or if your team needs to build forms together for free.'

// Section: comparison. Each cell shows the first plan that includes the feature.
const featureComparison = {
  heading: 'Formester vs Fillout: plans and features compared',
  intro:
    'Each cell shows the first plan that includes the feature. Prices are in US dollars per month, billed yearly, as of December 2026. A check mark shows where Formester gives you more or costs less.',
  betterLabel: 'Better here:',
  columns: {
    feature: 'Feature',
    ours: { name: 'Formester', logo: '/img/compare-logos/formester.png' },
    theirs: { name: 'Fillout', logo: '/img/compare-logos/fillout.png' },
  },
  groups: [
    {
      title: 'Plan limits',
      rows: [
        {
          label: 'Paid plans',
          ours: 'Personal $12, Business $45',
          theirs: 'Starter $15, Pro $40, Business $75',
          oursIsBetter: true,
        },
        { label: 'Forms', ours: 'Unlimited on every plan', theirs: 'Unlimited on every plan' },
        {
          label: 'Responses per month',
          ours: 'Unlimited on every plan',
          theirs: '1,000 on Free, 2,000 on Starter, 5,000 on Pro, unlimited on Business',
          oursIsBetter: true,
        },
        {
          label: 'Team members',
          ours: 'From Business, $45, with 25 members. Unlimited on Enterprise',
          theirs: 'Unlimited on every plan',
        },
        {
          label: 'File uploads',
          ours: '100 MB in total on Free, 50 GB on Business',
          theirs: 'No total limit, 20 MB per file up to Pro',
        },
      ],
    },
    {
      title: 'Branding',
      rows: [
        {
          label: 'Remove the form builder’s branding',
          ours: 'Personal, $12',
          theirs: 'Pro, $40',
          oursIsBetter: true,
        },
        { label: 'Add your logo', ours: 'Free', theirs: 'Starter, $15', oursIsBetter: true },
        {
          label: 'Use your own domain',
          ours: [{ text: 'Custom domains', href: '/features/custom-subdomains-for-form-url/' }, ' on Business, $45'],
          theirs: 'Business, $75',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Building forms',
      rows: [
        {
          label: 'AI form builder',
          ours: [{ text: 'AI form generator', href: '/ai-form-generator/' }, ' on Free, 2 forms a day'],
          theirs: 'Free, limited use',
        },
        {
          label: 'Conditional logic (show or hide questions)',
          ours: [
            { text: 'Conditional logic', href: '/features/conditional-logic/' },
            ' on Free. AND/OR rules and page skips from Personal, $12',
          ],
          theirs: 'Free',
        },
        { label: 'Calculations', ours: 'Personal, $12', theirs: 'Free' },
        {
          label: 'Signature field',
          ours: [{ text: 'Signature field', href: '/features/electronic-signature/' }, ' on Free'],
          theirs: 'Starter, $15',
          oursIsBetter: true,
        },
        { label: 'CAPTCHA', ours: 'Free', theirs: 'Starter, $15', oursIsBetter: true },
        { label: 'Appointment booking', ours: 'Business, $45', theirs: 'Free' },
        { label: 'Save and finish later', ours: 'Business, $45', theirs: 'Free' },
      ],
    },
    {
      title: 'After someone submits',
      rows: [
        {
          label: 'Email the person who filled in the form',
          ours: 'Free',
          theirs: 'Starter, $15',
          oursIsBetter: true,
        },
        { label: 'Send people to your own page', ours: 'Free', theirs: 'Starter, $15', oursIsBetter: true },
        {
          label: 'Approvals by email',
          ours: [{ text: 'Approval steps', href: '/features/approvals/' }, ' on Free, 100 workflow runs a month'],
          theirs: 'Free, new accounts must verify first',
        },
        { label: 'Fill in a PDF you upload', ours: 'Business, $45', theirs: 'Free' },
        { label: 'See where people drop off', ours: 'Free', theirs: 'Business, $75', oursIsBetter: true },
        {
          label: 'See unfinished responses',
          ours: [{ text: 'Partial submissions', href: '/features/partial-submissions/' }, ' on Business, $45'],
          theirs: 'Business, $75',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Payments, connections and security',
      rows: [
        {
          label: 'Take payments',
          ours: [
            { text: 'Online payments', href: '/features/online-payments/' },
            ' on Free, with Stripe, PayPal or Authorize.net',
          ],
          theirs: 'Free, with Stripe. PayPal through Zapier',
          oursIsBetter: true,
        },
        {
          label: 'Airtable and Notion',
          ours: [
            { text: 'Airtable', href: '/integrations/airtable/' },
            ' and ',
            { text: 'Notion', href: '/integrations/notion/' },
            ' on Free, adds new records',
          ],
          theirs: 'Free, adds and updates records',
        },
        { label: 'HubSpot', ours: 'Personal, $12', theirs: 'Free' },
        { label: 'Salesforce', ours: 'Business, $45', theirs: 'Team, $250', oursIsBetter: true },
        { label: 'REST API', ours: 'Business, $45', theirs: 'Free' },
        {
          label: 'Build forms from Claude or ChatGPT',
          ours: 'Free',
          theirs: 'Not available for Fillout forms',
          oursIsBetter: true,
        },
        { label: 'SOC 2', ours: 'No', theirs: 'Yes, Type II' },
      ],
    },
  ],
}

// Section: Fillout pricing. Answers "is fillout free" and "fillout pricing".
const pricingTitle = [
  { text: 'Is Fillout free? ', highlight: false, color: '#475467', bold: false },
  { text: 'Fillout pricing and limits', highlight: true, color: '#475467', bold: false },
]
const pricingDescription =
  'Yes, Fillout has a free plan with unlimited forms, unlimited team members and 1,000 responses a month. You need a paid plan to add your logo, collect signatures, remove Fillout’s branding or use your own domain.'
const filloutPlanCols = ['Fillout plan', 'Billed yearly', 'Billed monthly', 'Responses per month', 'What it adds']
const filloutPlanRows = [
  { label: 'Free', values: ['$0', '$0', '1,000', 'Payments, PDFs, approvals, API'] },
  { label: 'Starter', values: ['$15', '$19', '2,000', 'Logo, signatures, emails to respondents, redirects'] },
  { label: 'Pro', values: ['$40', '$49', '5,000', 'No Fillout branding, custom fonts, custom CSS'] },
  { label: 'Business', values: ['$75', '$89', 'Unlimited', 'Your own domain, analytics, unfinished responses'] },
  { label: 'Team', values: ['$250', '$300', 'Unlimited', 'Salesforce, detailed permissions'] },
]
const jobRows = [
  {
    label: '5,000 responses a month without the form builder’s branding',
    theirs: 'Pro, $40',
    ours: 'Personal, $12',
  },
  { label: 'Unlimited responses, branding is fine', theirs: 'Business, $75', ours: 'Free, $0' },
  { label: 'Forms on your own domain', theirs: 'Business, $75', ours: 'Business, $45' },
  { label: 'A signature field on your forms', theirs: 'Starter, $15', ours: 'Free, $0' },
  { label: 'Your answers filled into a PDF you upload', theirs: 'Free, $0', ours: 'Business, $45' },
]

const whyTitle = [
  { text: 'Why people look for ', highlight: false, color: '#475467', bold: false },
  { text: 'a Fillout alternative', highlight: true, color: '#475467', bold: false },
]
const whyCards = [
  {
    tag: 'Every plan',
    tagColor: 'violet',
    title: 'More than 1,000 responses a month',
    body: 'A busy event sign-up can pass Fillout’s free limit in one month. Unlimited responses on Fillout need Business, at $75 a month. Every Formester plan has them.',
    link: '/pricing/',
    linkText: 'Compare Formester plans',
  },
  {
    tag: 'Personal plan',
    tagColor: 'blue',
    title: 'Forms without Fillout’s branding',
    body: 'Fillout removes its branding on Pro, at $40 a month. Formester removes its branding on Personal, at $12 a month.',
  },
  {
    tag: 'Business plan',
    tagColor: 'green',
    title: 'Forms on your own domain',
    body: 'Fillout includes custom domains on Business, at $75 a month. Formester includes them on Business, at $45 a month.',
    link: '/features/custom-subdomains-for-form-url/',
    linkText: 'Custom domains in Formester',
  },
  {
    tag: 'Every plan',
    tagColor: 'amber',
    title: 'Signatures on a free plan',
    body: 'Fillout’s signature field starts on Starter, at $15 a month. Formester has one on Free.',
    link: '/features/electronic-signature/',
    linkText: 'Signatures in Formester',
  },
]

// Section: offline. Steps from help.formester.com/en/article/offline-forms-qby9k1. The app skips offline mode inside
// an iframe (formester-app survey/index.vue, handleOfflineForm), so it only works from the form's own link.
const offlineTitle = [
  { text: 'Collect responses offline ', highlight: false, color: '#475467', bold: false },
  { text: 'with Formester', highlight: true, color: '#475467', bold: false },
]
const offlineDescription =
  'At a trade show or on a building site, the connection can drop while someone is filling in your form. A Formester form can keep working without internet, on a phone, tablet or laptop. Offline forms are on every Formester plan, including Free.'
const offlineRows = [
  {
    kicker: 'Turn on',
    title: 'Turn on offline mode in Formester',
    body: 'Open your form’s settings, go to Navigation and display, and turn on Work offline. Then publish the form.',
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>Form settings</div><div class='fsa-mock__title'>Navigation and display</div>${mockRow('Work offline', 'On')}`,
    ),
  },
  {
    kicker: 'Install',
    title: 'Install the Formester form on your device',
    body: 'Open the form link while you’re online and click Install App. On an iPhone or iPad, tap the share icon, then Add to Home Screen. After that, the form opens without internet.',
    bullets: [{ text: 'Use the form’s own link. Offline mode doesn’t work in a form embedded on your website' }],
    mediaHtml: mockCard(
      `<div class='fsa-mock__title'>Site safety waiver</div><div class='fsa-mock__meta'>Install this form to use it offline.</div><div class='fsa-mock__buttons'><span class='fsa-mock__btn' style='background:#6434d0;'>Install App</span></div>`,
    ),
  },
  {
    kicker: 'Sync',
    title: 'Sync offline responses to Formester',
    body: 'Formester stores offline responses on the device and shows how many are waiting. When the form is back online, it sends them to your results. You can also click the sync icon to send them yourself.',
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>Back online</div>${mockRow('Waiting on this device', '12 responses')}${mockRow('Status', 'Sending to Formester')}`,
    ),
    link: '/features/offline-forms/',
    linkText: 'Formester offline forms',
  },
]

// Section: AI assistants. The app's MCP server has no plan check (formester-app app/controllers/mcp_controller.rb).
const assistantTitle = [
  { text: 'Build Formester forms from ', highlight: false, color: '#475467', bold: false },
  { text: 'Claude or ChatGPT', highlight: true, color: '#475467', bold: false },
]
const assistantDescription =
  'Formester has an MCP server, which is a connection that lets an AI assistant work inside your account. It works on every Formester plan. Fillout’s parent company, Zite, also has an MCP server, but its help page says it doesn’t support creating or editing Fillout forms.'
const assistantCards = [
  {
    title: 'Create a Formester form',
    body: 'Describe the form you want, and the assistant creates it in your Formester account.',
  },
  {
    title: 'Change a Formester form',
    body: 'Ask the assistant to add questions, set up rules or change the design.',
  },
  {
    title: 'Read your Formester responses',
    body: 'Ask what people answered, and the assistant looks through the responses for you.',
  },
]

const pickGuide = {
  heading: 'Formester or Fillout: which should you pick?',
  intro:
    'Pick Formester if you’re paying Fillout for more responses or for forms without its branding. Fillout is the better fit if your work happens in Airtable or Notion.',
  cards: [
    {
      icon: IconTarget,
      title: 'You need a Fillout alternative for lead generation forms',
      paragraphs: [
        'Pick Formester. The free plan has no limit on leads and shows where people leave the form. Personal, at $12 a month, removes our branding and sends leads to HubSpot.',
        [
          'Business, at $45 a month, also saves the answers of people who didn’t finish. Read about ',
          { text: 'partial submissions in Formester', href: '/features/partial-submissions/' },
          '.',
        ],
      ],
    },
    {
      icon: IconChartColumns,
      title: 'You run sign-ups or surveys with many responses',
      paragraphs: [
        'Pick Formester. Every plan has unlimited responses, so a busy month doesn’t move you to a higher plan.',
      ],
    },
    {
      icon: IconIdCard,
      title: 'You collect signed waivers or consent forms',
      paragraphs: ['Pick Formester. The signature field is on the free plan, and the form can work offline.'],
    },
    {
      icon: IconListChecks,
      title: 'You take payments with PayPal',
      paragraphs: [
        [
          'Pick Formester. It takes PayPal, Stripe and Authorize.net on the free plan. Read about ',
          { text: 'online payments in Formester', href: '/features/online-payments/' },
          '.',
        ],
      ],
    },
    {
      icon: IconFileCheck,
      title: 'Your form fills in a PDF',
      paragraphs: [
        'Pick Fillout if cost matters most, because filling in your own PDF is free there. In Formester it starts on Business, at $45 a month.',
      ],
    },
    {
      icon: IconDocList,
      title: 'Your form updates Airtable or Notion records',
      paragraphs: [
        'Pick Fillout. Formester adds a new record for each response, and Fillout can also change records that already exist.',
      ],
    },
  ],
  stay: {
    icon: IconCompass,
    title: 'When to stay on Fillout',
    reasons: [
      'Your forms edit existing records in Airtable or Notion.',
      'You work in a team. Fillout has unlimited team members on every plan. Formester includes 25 on Business, at $45 a month.',
      'You need API access on a free plan. Formester’s API starts on Business, at $45 a month.',
      'You need calculations, booking, or save and finish later without paying.',
      'You need a vendor with SOC 2. Fillout has SOC 2 Type II, and Formester doesn’t have it.',
    ],
  },
}

const moveSteps = {
  badge: 'Switch',
  heading: 'How to move your forms from Fillout to Formester',
  intro:
    'Formester doesn’t have a one-click Fillout import. You give Formester’s AI your questions, and it builds the form for you. The Free plan includes 2 AI forms a day.',
  buttons: [{ id: 'start', text: 'Start free', link: SIGN_UP_URL, type: 'Primary' }],
  steps: [
    {
      title: 'Download your Fillout responses',
      description:
        'Export your submissions from Fillout to a CSV file before you change anything. The new form starts with no responses.',
      visual: { items: [{ text: 'Fillout responses saved as CSV', status: 'Done', done: true }] },
    },
    {
      title: 'Rebuild your Fillout form in Formester',
      description: [
        'Copy your questions from Fillout and paste them into the ',
        { text: 'AI form generator', href: '/ai-form-generator/' },
        '. If you have the form as a PDF, ',
        { text: 'upload the PDF', href: '/features/convert-pdf-to-fillable-form/' },
        ' instead.',
      ],
      visual: {
        fields: [{ label: 'Describe your form', value: 'Event sign-up: name, email, session…' }],
        button: 'Generate Form',
      },
    },
    {
      title: 'Add your rules and connections in Formester',
      description: [
        'Set up your show and hide rules, emails and payments again. Then connect apps such as ',
        { text: 'Airtable', href: '/integrations/airtable/' },
        ', ',
        { text: 'Notion', href: '/integrations/notion/' },
        ' or ',
        { text: 'Google Sheets', href: '/integrations/google-sheets/' },
        '.',
      ],
      visual: {
        items: [
          { text: 'Show and hide rules', status: 'Added', done: true },
          { text: 'Email to respondents', status: 'Added', done: true },
          { text: 'Google Sheets', status: 'To do', done: false },
        ],
      },
    },
    {
      title: 'Test the new form, then replace the Fillout link',
      description:
        'Send a test response and check that it arrives in Formester. Then swap the link or embed on your site, and close the old form in Fillout.',
      visual: {
        items: [
          { text: 'Test response received', status: 'Done', done: true },
          { text: 'New form on your site', status: 'Done', done: true },
          { text: 'Old Fillout form closed', status: 'Done', done: true },
        ],
      },
    },
  ],
}

const testimonialsHeading = [
  { text: 'What teams say about Formester ', highlight: false, color: '#475467', bold: false },
  { text: 'on G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  // Verbatim excerpts from public G2 reviews (g2.com/products/formester/reviews), retrieved 13 Oct 2026.
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment: 'PDF and emailing options are solid and easy to use. Support is second to none!',
  },
  {
    id: 2,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Their support is top notch. They reply quickly for any query and also help in technical queries and troubleshooting.',
  },
  {
    id: 3,
    name: 'Verified user in Hospital & Health Care',
    position: 'Small business (G2 review)',
    comment:
      'Having one place to create different types of forms and collect responses makes this part of my work easier.',
  },
]

// Prices: December 2026 figures from /blog/best-typeform-alternatives/, billed yearly.
const otherAlternatives = {
  heading: 'Other Fillout alternatives',
  intro: 'Formester isn’t the only option. These three are also worth a look.',
  tiles: [
    {
      href: '/tally-forms-alternative/',
      logos: ['/img/compare-logos/tally-forms.png'],
      title: 'Tally',
      text: 'Good for simple forms you write like a document. Free responses are unlimited within fair use, and paid plans start at $24 a month.',
    },
    {
      href: '/typeform-alternative/',
      logos: ['/img/compare-logos/typeform.png'],
      title: 'Typeform',
      text: 'Good for showing one question at a time. The free plan covers 10 responses a month, and paid plans start at $28 a month.',
    },
    {
      href: '/jotform-alternative/',
      logos: ['/img/compare-logos/jotform.png'],
      title: 'Jotform',
      text: 'Good for its large template library. The free plan covers 5 forms and 100 responses a month, and paid plans start at $34 a month.',
    },
  ],
  cta: 'Compare with Formester',
  allLink: { text: 'See all form builder comparisons', href: '/vs/' },
}

const faqTitle = [{ text: 'Fillout alternative questions', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Is Fillout really free?',
    body: 'Yes. Fillout’s free plan has unlimited forms, unlimited team members and 1,000 responses a month. Free forms show a Fillout badge. Removing it takes Fillout Pro, at $40 a month billed yearly.',
  },
  {
    id: 2,
    header: 'What is the best free Fillout alternative?',
    body: 'Formester is a good free Fillout alternative if you need unlimited responses, conditional logic, signatures and payments without paying. Tally also has unlimited free responses and suits simple forms. Google Forms works for basic internal forms.',
  },
  {
    id: 3,
    header: 'What is the best Fillout alternative for lead generation forms?',
    body: 'Formester suits lead generation forms because its free plan has no response limit and shows where people leave the form. HubSpot and email verification start on Formester Personal, at $12 a month billed yearly. Saving unfinished responses starts on Business, at $45 a month.',
  },
  {
    id: 4,
    header: 'Formester vs Fillout: which is better?',
    body: 'Formester is better for unlimited responses, low-cost branding removal and free signatures. Fillout is better for updating Airtable or Notion records, and for team members and API access on a free plan.',
  },
  {
    id: 5,
    header: 'Is Formester cheaper than Fillout?',
    body: 'It depends on what you need. Formester costs less for unlimited responses, removing branding and custom domains. Fillout costs less for teams, API access and filling in PDFs, because those are on its free plan.',
  },
  {
    id: 6,
    header: 'Is Fillout trustworthy?',
    body: 'Yes. Fillout says it is SOC 2 Type II compliant, encrypts your data and keeps daily backups. The company behind Fillout is called Zite.',
  },
  {
    id: 7,
    header: 'Is Fillout shutting down?',
    body: 'No. The company behind Fillout changed its own name to Zite in March 2026, and it says Fillout continues as its own product. You can still sign up for Fillout and buy its paid plans.',
  },
  {
    id: 8,
    header: 'Can I import my Fillout forms into Formester?',
    body: 'Not with one click. You can paste your Fillout questions into Formester’s AI form generator or upload the form as a PDF, and it builds the form for you. Then set up your rules, emails and app connections again.',
  },
  {
    id: 9,
    header: 'Can I collect responses offline with Formester?',
    body: 'Yes. Turn on offline mode in your Formester form’s settings, publish the form and install it on your phone, tablet or laptop while you’re online. Responses stay on the device and are sent when the form is back online. Offline mode works from the form’s link, not in an embedded form. It is on every Formester plan, including Free.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Start free', type: 'Primary', showArrow: true },
  { link: '/pricing/', text: 'See pricing', type: 'White', showArrow: false },
]

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { name: 'keywords', content: 'fillout alternative, free fillout alternative, fillout pricing, formester vs fillout' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { property: 'og:image:alt', content: 'Formester logo' },
    { property: 'article:modified_time', content: '2026-12-31' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: META_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.7', ratingCount: '450' },
    offers: [
      { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Personal, billed yearly', price: '12', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Business, billed yearly', price: '45', priceCurrency: 'USD' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
      { '@type': 'ListItem', position: 2, name: 'Fillout Alternative', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<!-- The tables and mockups use the same styles as the Formstack alternative page. -->
<style src="../assets/css/pages/formstack-alternative.global.css"></style>

<style scoped src="../assets/css/pages/formstack-alternative.css"></style>

<style scoped>
.fla-table-title {
  margin: 0 0 var(--space-4);
  font-size: 20px;
  font-weight: 600;
  color: var(--gray-900, #101828);
}
.fla-table-title--second {
  margin-top: var(--space-12, 48px);
}
</style>
