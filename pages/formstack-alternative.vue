<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="No credit card needed · PDF documents on Business, from $45/mo billed yearly"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#eff8ff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${USER_COUNT} users worldwide`" showTrustBadges class="page-component-item" />

    <section id="pricing" class="fsa-pricing page-component-item">
      <div class="fsa-pricing__inner">
        <SectionHeader eyebrow="Pricing" :title="pricingTitle" :description="pricingDescription" />
        <table class="fsa-table">
          <thead>
            <tr>
              <th scope="col"><span class="fsa-sr">Plan detail</span></th>
              <th v-for="col in pricingCols" :key="col.key" scope="col" :class="{ 'fsa-us': col.us }">
                <span class="fsa-brand">{{ col.brand }}</span>
                {{ col.plan }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in pricingRows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td
                v-for="(col, i) in pricingCols"
                :key="col.key"
                :data-label="`${col.brand} ${col.plan}`"
                :class="{ 'fsa-us': col.us }"
              >
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
        <p class="fsa-pricing__note">
          Moving from Formstack Suite to Formester Business saves $2,460 a year at list price ($3,000 vs $540, billed
          yearly). Formester Personal, at $12 a month billed yearly, removes our branding and adds advanced logic. See
          <NuxtLink to="/pricing/">Formester pricing</NuxtLink>.
        </p>
      </div>
    </section>

    <CardGrid
      id="why-switch"
      eyebrow="Why teams switch"
      description="Formstack limits forms, submissions and users on each plan. Formester limits far less."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="whyTitle"
      :cards="whyCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="approvals"
      eyebrow="Approvals"
      :title="approvalsTitle"
      :description="approvalsDescription"
      :rows="approvalRows"
      class="page-component-item"
    />

    <AlternatingRows
      id="documents"
      eyebrow="Documents"
      background="var(--gray-25, #fcfcfd)"
      :title="docsTitle"
      :description="docsDescription"
      :rows="docsRows"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Document tools"
      description="Pick Docupilot if you only need documents. Pick Formester if you need the form and the PDF together."
      colUs="Formester"
      colThem="Formstack Documents"
      colThem2="Docupilot"
      :title="docsCompareTitle"
      :rows="docsCompareRows"
      class="page-component-item"
    />

    <CardGrid
      id="move-documents"
      eyebrow="Move your documents"
      description="Formester doesn’t import Formstack Documents templates. You upload each document as a PDF, then place your form fields on it. The PDF Editor is part of Formester Business, at $45 a month billed yearly."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="moveDocsTitle"
      :cards="moveDocsCards"
      class="page-component-item"
    />

    <JotformAlternativeComparisonTable v-bind="featureComparison" class="page-component-item" />

    <CardGrid
      id="integrations"
      eyebrow="Integrations"
      description="Your forms probably feed a spreadsheet, a chat channel or a CRM today. Connect the same tools to Formester before you switch off Formstack."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="integrationsTitle"
      :cards="integrationCards"
      class="page-component-item"
    />

    <JotformAlternativePickGuide v-bind="pickGuide" class="page-component-item" />

    <JotformAlternativeMoveSteps id="switch" v-bind="moveSteps" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Related comparisons"
      description="Still comparing? These guides cover Formstack and its competitors."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="relatedTitle"
      :cards="relatedCards"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Free to start"
      heading="Try Formester before you renew Formstack"
      description="Import one of your Formstack forms and send a test response. You don’t need a credit card."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount'
import { ACCENTS } from '@/constants/workflow-steps'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconFileCheck from '@/components/icons/IconFileCheck.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconListChecks from '@/components/icons/IconListChecks.vue'
import IconUsersPlus from '@/components/icons/IconUsersPlus.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const FORMSTACK_IMPORT_URL = 'https://app.formester.com/forms/create/import/formstack'
const PAGE_URL = 'https://formester.com/formstack-alternative/'
const META_TITLE = 'Free Formstack Alternative with Forms and PDFs | Formester'
const META_DESCRIPTION =
  'Formester is a free Formstack alternative with unlimited forms and built-in approvals. Get auto-filled PDFs for $45/mo, vs $250/mo for Formstack Suite.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/937a2e6fd77f88bf_formstack-alternative-og.jpg'

// Formstack figures: formstack.com/pricing, checked 29 Dec 2026.
// Docupilot figures: docupilot.com/pricing, checked 29 Dec 2026.
// Formester figures: constants/plan.js (formester.com/pricing). Workflow run quotas per plan:
// formester-app db/migrate/20260831090000_add_workflow_plan_gating.rb (Free 100, Personal 1,000, Business 10,000).

// Real product screenshots, injected as raw HTML so they carry width/height and lazy loading.
const shot = (src, w, h, alt, eager = false) =>
  `<img src='${src}' alt='${alt}' width='${w}' height='${h}' ${
    eager ? "loading='eager' fetchpriority='high'" : "loading='lazy'"
  } class='fsa-shot' />`

const heroMockupHtml = `<div class='fsa-hero-shot'>${shot(
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  1280,
  980,
  'Formester PDF Editor with form fields placed on a contract template',
  true,
)}</div>`

const heroBadge = { text: 'Formstack alternative', tag: '', link: null }
const heroTitle = [
  { text: 'The free Formstack alternative with ', highlight: false, color: '#475467', bold: false },
  { text: 'forms and approvals', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Start free with unlimited forms, unlimited responses and email approvals. Formester Business adds PDFs that fill themselves in, for $45 a month with 25 team members. Formstack Suite, the plan with approvals and documents, starts at $250 a month with 3 builder users.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Start free', type: 'Primary', showArrow: true },
  { link: '#switch', text: 'Import your Formstack forms', type: 'Secondary', showArrow: false },
]

// Section: pricing. A one-off four-column table, so it is written inline rather than as a component.
const pricingTitle = [
  { text: 'Formstack pricing vs ', highlight: false, color: '#475467', bold: false },
  { text: 'Formester pricing', highlight: true, color: '#475467', bold: false },
]
const pricingDescription =
  'Formstack has two plans you can buy online. Only Formstack Suite includes approvals and documents.'
const pricingCols = [
  { key: 'fs-forms', brand: 'Formstack', plan: 'Forms' },
  { key: 'fs-suite', brand: 'Formstack', plan: 'Suite' },
  { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
  { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
]
const pricingRows = [
  { label: 'Price per month, billed yearly (monthly)', values: ['$83 ($99)', '$250 ($299)', '$0', '$45 ($49)'] },
  { label: 'Users who can build forms', values: ['1', '3', '1', '25 team members'] },
  { label: 'Forms', values: ['25', '100', 'Unlimited', 'Unlimited'] },
  { label: 'Submissions', values: ['1,000 per form', '5,000 per form', 'Unlimited', 'Unlimited'] },
  { label: 'File storage', values: ['2 GB', '10 GB', '100 MB', '50 GB'] },
  {
    label: 'Approvals',
    values: ['Not included', 'Included', '100 workflow runs/mo', '10,000 workflow runs/mo'],
  },
  {
    label: 'Documents from submissions',
    values: ['Not included', '250 deliveries/mo', 'Not included', 'PDFs, no monthly cap'],
  },
  { label: 'HIPAA', values: ['Paid add-on', 'Paid add-on', 'Not included', 'Enterprise plan only'] },
  { label: 'Try it free', values: ['14-day trial', 'Trial is for Forms', 'Free forever', 'Start on Free'] },
]

// Section: why teams switch. Each card links to the page that proves it.
const whyTitle = [
  { text: 'Why teams switch ', highlight: false, color: '#475467', bold: false },
  { text: 'from Formstack', highlight: true, color: '#475467', bold: false },
]
const whyCards = [
  {
    tag: 'Every plan',
    tagColor: 'violet',
    title: 'No caps on forms or responses',
    body: 'Formstack Forms stops at 25 forms and 1,000 submissions per form. Every Formester plan, including Free, has unlimited forms and responses.',
    link: '/pricing/',
    linkText: 'Compare Formester plans',
  },
  {
    tag: 'Business plan',
    tagColor: 'blue',
    title: 'Room for the whole team',
    body: 'Formstack Forms includes 1 builder user and Suite includes 3. Formester Business includes 25 team members, and they can edit the same form together.',
    link: '/features/collaborative-forms/',
    linkText: 'Real-time collaboration',
  },
  {
    tag: 'Business plan',
    tagColor: 'green',
    title: 'PDF documents for $45, not $250',
    body: 'Formstack puts documents in Suite, at $250 a month. Formester includes a PDF Editor in Business, at $45 a month billed yearly.',
    link: '#documents',
    linkText: 'See how Formester documents work',
  },
  {
    tag: 'Every plan',
    tagColor: 'amber',
    title: 'Approvals on the free plan',
    body: 'Formstack includes approvals from Suite. Formester sends approval requests by email on every plan, with 100 workflow runs a month on Free.',
    link: '#approvals',
    linkText: 'See how Formester approvals work',
  },
]

// Section: approvals. Facts and mockup style from pages/features/approvals.vue.
const approvalsTitle = [
  { text: 'A Formstack approvals alternative, ', highlight: false, color: '#475467', bold: false },
  { text: 'included on every plan', highlight: true, color: '#475467', bold: false },
]
const approvalsDescription =
  'To route a form for approval in Formstack, you need Suite at $250 a month. Formester has an Approval step on every plan, including Free. Free covers 100 workflow runs a month, Personal 1,000 and Business 10,000.'

const mockCard = (inner, maxWidth = 440) => `<div class='fsa-mock' style='max-width:${maxWidth}px;'>${inner}</div>`
const mockRow = (label, value) => `<div class='fsa-mock__row'><span>${label}</span><strong>${value}</strong></div>`
const mockButtons = `<div class='fsa-mock__buttons'><span class='fsa-mock__btn fsa-mock__btn--yes'>Approve</span><span class='fsa-mock__btn fsa-mock__btn--no'>Reject</span></div>`
const mockNode = (accent, label, detail) =>
  `<div class='fsa-mock__node' style='border-left-color:${ACCENTS[accent].fg};'><strong>${label}</strong><span>${detail}</span></div>`
const mockLine = `<div class='fsa-mock__line'></div>`

const approvalRows = [
  {
    kicker: 'Send',
    title: 'Send each request to the right person',
    body: 'When someone submits a purchase request, their manager should get it straight away. In Formester, you add an Approval step to the form’s workflow and list who decides. Everyone on the list gets the email, and the first reply counts.',
    bullets: [
      { text: 'Send requests from your own Gmail, Outlook or SMTP account' },
      { text: 'Put the form answers in the email, so the approver has the details' },
    ],
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>From: finance@yourcompany.com</div><div class='fsa-mock__title'>Approval needed: purchase request from Maya Patel</div>${mockRow('Item', '2 standing desks')}${mockRow('Vendor', 'Office Supply Co.')}${mockRow('Total', '$1,240')}${mockButtons}`,
    ),
    link: '/features/approvals/',
    linkText: 'Form approvals in Formester',
  },
  {
    kicker: 'Decide',
    title: 'Approvers decide from the email',
    body: 'Your approvers don’t need a Formester account. They click a button in the email, then confirm on a web page.',
    bullets: [
      { text: 'Use Approve and Reject, or add your own choice, such as Request changes' },
      { text: 'Make comments optional or required, or turn them off' },
      { text: 'Turn on sign-in when only people in your organization should answer' },
    ],
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>Your response</div><div class='fsa-mock__choices'><span class='fsa-mock__choice fsa-mock__choice--on'>Approve</span><span class='fsa-mock__choice'>Request changes</span><span class='fsa-mock__choice'>Reject</span></div><div class='fsa-mock__meta'>Comment (optional)</div><div class='fsa-mock__input'>Fine, but order from the usual vendor next time.</div>`,
    ),
  },
  {
    kicker: 'Escalate',
    title: 'Add a second approval for bigger requests',
    body: 'A $50 claim may only need a manager. For a $5,000 one, you can send the request to finance after the manager says yes. If anyone rejects it, Formester can email the person who asked, with the reason.',
    bullets: [
      { text: 'Connect Approval steps in the order you need' },
      { text: 'See who decided, when, and what they wrote' },
    ],
    mediaHtml: mockCard(
      [
        mockNode('trigger', 'Form submitted', 'Expense claim'),
        mockNode('approval', 'Approval', 'Manager'),
        mockNode('logic', 'Condition', 'If total is $5,000 or more'),
        mockNode('approval', 'Approval', 'Finance'),
        mockNode('email', 'Send email', 'Tell the person who asked'),
      ].join(mockLine),
      360,
    ),
    link: '/features/workflows/',
    linkText: 'Formester workflows',
  },
]

// Section: documents. Facts from the PDF Editor on formester-app origin/master (Business plan only).
const docsTitle = [
  { text: 'A Formstack Documents (WebMerge) alternative ', highlight: false, color: '#475467', bold: false },
  { text: 'that lives inside your forms', highlight: true, color: '#475467', bold: false },
]
const docsDescription =
  'Formstack Documents used to be called WebMerge. It fills documents with data you collect, and Formstack Suite includes 250 document deliveries a month. In Formester, each form has its own PDF Editor, so you build the form and its PDF in one place. The PDF Editor is part of Formester Business, at $45 a month billed yearly.'
const docsRows = [
  {
    kicker: 'Design',
    title: 'Start from a blank page, your PDF, or AI',
    body: 'Open the PDF Editor on your form and pick how to begin. Upload the contract or letterhead you already use as the base, or describe the document and AI lays out a first draft linked to your fields.',
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/f810e3fb01516ce9_pdf-editor-start-options.webp',
      1280,
      545,
      'PDF Editor start options: start from scratch, upload PDF, or create with AI',
    ),
    link: '/features/document-generation/',
    linkText: 'Auto-generate documents from form submissions',
  },
  {
    kicker: 'Fill',
    title: 'Answers and signatures fill the PDF',
    body: 'Drop form fields onto the page where each answer belongs. Repeater and matrix fields print as tables, and a signature drawn on the form appears in its signature box.',
    bullets: [
      { text: 'Submission ID and date on every document' },
      { text: 'A4, A5 or Letter, with a choice of fonts and a background image' },
      { text: 'Preview with a real submission before it goes out' },
    ],
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp',
      1440,
      755,
      'A blank contract PDF next to the same PDF filled in with a client’s answers and drawn signature',
    ),
    link: '/contract-generator/',
    linkText: 'Try the contract generator',
  },
  {
    kicker: 'Deliver',
    title: 'The PDF goes out on its own',
    body: 'Choose Connected PDF wherever Formester sends a submission. It is attached to your notification or the respondent’s autoresponder, offered on the thank-you page, saved to Google Drive, or sent as a link in a webhook or workflow step. You can also download many at once from Results.',
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/bd22d89e9868cf36_pdf-connected-template.webp',
      800,
      641,
      'Client intake summary PDF generated from one Formester form submission',
    ),
    link: '/features/form-to-pdf/',
    linkText: 'Turn any form into a PDF',
  },
]

const docsCompareTitle = [
  { text: 'Formstack Documents vs ', highlight: false, color: '#475467', bold: false },
  { text: 'Docupilot vs Formester', highlight: true, color: '#475467', bold: false },
]
const docsCompareRows = [
  {
    feature: 'Price per month',
    us: '$45 billed yearly, on Business',
    them: '$250 billed yearly, in Suite',
    them2: 'From $29, 14-day free trial',
  },
  { feature: 'Documents per month', us: 'No monthly cap', them: '250', them2: '100 on the $29 plan' },
  {
    feature: 'Creates',
    us: 'PDF',
    them: 'PDF, Word, Excel, PowerPoint, HTML, XML and JPG',
    them2: 'PDF, Word, PowerPoint, HTML and PNG',
  },
  {
    feature: 'Form builder included',
    us: 'Yes, unlimited forms',
    them: 'Yes, 100 forms in Suite',
    them2: 'Yes, basic forms to fill in its templates',
  },
]

// Section: move documents. Formstack template types: formstack.com/products/documents, checked 29 Dec 2026.
const moveDocsTitle = [
  { text: 'Move your WebMerge templates ', highlight: false, color: '#475467', bold: false },
  { text: 'to Formester', highlight: true, color: '#475467', bold: false },
]
const moveDocsCards = [
  {
    tag: 'Step 1',
    title: 'Find your original Formstack Documents files',
    body: 'Formstack Documents, once called WebMerge, works with Word, PowerPoint, PDF and CSV templates. Find the original file for each one. Start with the document you send most often.',
  },
  {
    tag: 'Step 2',
    title: 'Save each WebMerge template as a PDF',
    body: 'Formester’s PDF Editor starts from a PDF. Open your Word or PowerPoint file, delete the old merge fields, such as {$FirstName}, and save it as a PDF.',
  },
  {
    tag: 'Step 3',
    title: 'Place your Formester form fields on the PDF',
    body: 'Open the PDF Editor on your Formester form and upload the PDF. Drop each form field where the answer belongs. Merge fields from Formstack Documents don’t carry over.',
    link: '/features/document-generation/',
    linkText: 'Document generation in Formester',
  },
  {
    tag: 'Step 4',
    title: 'Choose where Formester sends the PDF',
    body: 'Email the finished PDF, offer it as a download or save it to Google Drive. Send a test response and compare the result with your old document before you cancel Formstack.',
    link: '/features/form-to-pdf/',
    linkText: 'Form to PDF in Formester',
  },
]

// Section: features. Formester plans from constants/plan.js. Formstack: formstack.com/pricing, /features and
// /integrations, checked 29 Dec 2026. Rows Formstack doesn't state publicly are left out.
const featureComparison = {
  heading: 'Formester vs Formstack: features compared',
  intro:
    'Prices are in US dollars per month, billed yearly. A check mark shows where Formester gives you more or costs less.',
  betterLabel: 'Better here:',
  columns: {
    feature: 'Feature',
    ours: { name: 'Formester', logo: '/img/compare-logos/formester.png' },
    theirs: { name: 'Formstack', logo: '/img/compare-logos/formstack.png' },
  },
  groups: [
    {
      title: 'Building forms',
      rows: [
        {
          label: 'Conditional logic',
          ours: [
            { text: 'Conditional logic', href: '/features/conditional-logic/' },
            ' on every plan. Page skips and AND/OR rules from Personal, $12',
          ],
          theirs: 'Show or hide fields',
        },
        {
          label: 'AI form builder',
          ours: [{ text: 'AI form generator', href: '/ai-form-generator/' }, ' on every plan, 2 forms a day on Free'],
          theirs: 'Yes',
        },
        {
          label: 'Payments',
          ours: [
            { text: 'Online payments', href: '/features/online-payments/' },
            ' on every plan, with Stripe, PayPal and Authorize.Net',
          ],
          theirs: 'Stripe, PayPal, Authorize.Net, Braintree and others',
        },
        {
          label: 'Signatures',
          ours: [
            { text: 'Signature field', href: '/features/electronic-signature/' },
            ' on every plan, including Free',
          ],
          theirs: 'Unlimited eSignatures in Suite, $250',
        },
        {
          label: 'Save and continue',
          ours: [{ text: 'Save and continue', href: '/features/save-and-continue/' }, ' on Business, $45'],
          theirs: 'Yes',
        },
        {
          label: 'Partial submissions',
          ours: [{ text: 'Partial submissions', href: '/features/partial-submissions/' }, ' on Business, $45'],
          theirs: 'Yes',
        },
      ],
    },
    {
      title: 'After someone submits',
      rows: [
        {
          label: 'Approvals',
          ours: [{ text: 'Approval steps', href: '/features/approvals/' }, ' on every plan, including Free'],
          theirs: 'From Suite, $250',
          oursIsBetter: true,
        },
        {
          label: 'PDF documents',
          ours: [
            { text: 'PDF Editor', href: '/features/document-generation/' },
            ' on Business, $45, with no monthly cap',
          ],
          theirs: 'From Suite, $250, with 250 deliveries a month',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Connections, security and support',
      rows: [
        {
          label: 'Integrations',
          ours: [
            'Slack, Gmail, Notion, Zapier and 1 Google Sheet on Free. HubSpot on Personal. Salesforce on Business. ',
            { text: 'See all integrations', href: '/integrations/' },
          ],
          theirs: '300+ integrations',
        },
        {
          label: 'Salesforce',
          ours: 'Sends answers to Salesforce, on Business, $45',
          theirs: 'Integration, plus separate products built inside Salesforce',
        },
        {
          label: 'API access',
          ours: 'Business, $45',
          theirs: 'Paid add-on, or Enterprise with custom pricing',
        },
        {
          label: 'HIPAA',
          ours: [{ text: 'HIPAA forms', href: '/hipaa-compliant-form-builder/' }, ' on Enterprise, with a signed BAA'],
          theirs: 'Paid add-on for Forms and Suite',
        },
        {
          label: 'Support',
          ours: 'Chat support on every plan, including Free',
          theirs: 'AI assistant 24/7. Live agents Monday to Friday, 8 a.m. to 4 p.m. ET',
        },
      ],
    },
  ],
  notes: [
    [
      'Formester also has ',
      { text: 'offline forms', href: '/features/offline-forms/' },
      ' and ',
      { text: 'pre-filled fields', href: '/features/pre-fill-fields/' },
      ' on every plan, and ',
      { text: 'form translations', href: '/features/multi-language-form-translations/' },
      ' on Business.',
    ],
  ],
}

// Section: integrations. Each card links to a page that already shows up for "formstack <tool> integration" searches.
const integrationsTitle = [
  { text: 'Replace your Formstack integrations ', highlight: false, color: '#475467', bold: false },
  { text: 'with Formester', highlight: true, color: '#475467', bold: false },
]
const integrationCards = [
  {
    tag: 'Free plan',
    tagColor: 'violet',
    title: 'Google Sheets',
    body: 'Add each Formester response to a spreadsheet as a new row. Free connects 1 sheet, and paid plans have no limit.',
    link: '/integrations/google-sheets/',
    linkText: 'Google Sheets integration',
  },
  {
    tag: 'Free plan',
    tagColor: 'violet',
    title: 'Slack',
    body: 'Post new Formester responses to a Slack channel, so your team sees them without opening another app.',
    link: '/integrations/slack/',
    linkText: 'Slack integration',
  },
  {
    tag: 'Free plan',
    tagColor: 'violet',
    title: 'Gmail',
    body: 'Send Formester emails from your own Gmail address, including approval requests.',
    link: '/integrations/gmail/',
    linkText: 'Gmail integration',
  },
  {
    tag: 'Business plan',
    tagColor: 'green',
    title: 'Salesforce',
    body: 'Create a lead, contact or other Salesforce record from each Formester response.',
    link: '/integrations/salesforce/',
    linkText: 'Salesforce integration',
  },
  {
    tag: 'Business plan',
    tagColor: 'green',
    title: 'Asana',
    body: 'Create an Asana task from each Formester response, with the answers filled in.',
    link: '/integrations/asana/',
    linkText: 'Asana integration',
  },
  {
    tag: 'Free plan',
    tagColor: 'violet',
    title: 'Webhooks and Zapier',
    body: 'Send Formester responses to your own system with a webhook, or to thousands of apps through Zapier. Free includes 1 webhook.',
    link: '/integrations/webhook/',
    linkText: 'Webhook integration',
  },
]

// Section: which to pick.
const pickGuide = {
  heading: 'Formester or Formstack: which should you pick?',
  intro:
    'Pick Formester if you want forms, approvals and PDFs without paying for Suite. Formstack is the better fit if your team works inside Salesforce or needs a signing product.',
  cards: [
    {
      icon: IconListChecks,
      title: 'You need approvals on a small budget',
      paragraphs: [
        'Pick Formester. Approvals are on every plan, starting with 100 workflow runs a month on Free. Formstack includes approvals from Suite, at $250 a month.',
      ],
    },
    {
      icon: IconFileCheck,
      title: 'You turn submissions into PDFs',
      paragraphs: [
        'Pick Formester Business, at $45 a month billed yearly. A client fills in your intake form, and Formester emails them the finished agreement as a PDF. There is no monthly cap on PDFs.',
      ],
    },
    {
      icon: IconUsersPlus,
      title: 'More than three people build forms',
      paragraphs: [
        'Pick Formester Business, which includes 25 team members. Formstack Suite includes 3 builder users, and you can pay to add more.',
      ],
    },
    {
      icon: IconHeart,
      title: 'You collect health data',
      paragraphs: [
        [
          'Both can work. Formstack sells HIPAA as an add-on to Forms and Suite. Formester signs a Business Associate Agreement (BAA) on Enterprise, which has custom pricing. Read about ',
          { text: 'Formester HIPAA forms', href: '/hipaa-compliant-form-builder/' },
          '.',
        ],
      ],
    },
  ],
  stay: {
    icon: IconCompass,
    title: 'When to stay on Formstack',
    reasons: [
      'You need a vendor with SOC 2 or ISO 27001. Formester doesn’t have either yet.',
      'Your team builds and manages forms inside Salesforce. Formester Business can send answers to Salesforce, but you build the forms in Formester.',
      'You need finished documents as Word files. Formester creates PDFs only.',
      'You send contracts out to be signed. Suite includes Formstack Sign with unlimited eSignatures. Formester has a signature field inside the form.',
    ],
  },
}

// Section: switch. Steps match the app's import screen (import-form-layout.vue) and lib/migrator/formstack.rb.
const moveSteps = {
  badge: 'Switch',
  heading: 'Move your Formstack forms to Formester',
  intro:
    'You don’t have to rebuild your Formstack forms by hand. Formester copies the questions, pages and logic, one form at a time.',
  buttons: [{ id: 'start', text: 'Start free', link: SIGN_UP_URL, type: 'Primary' }],
  steps: [
    {
      title: 'Choose Import from Formstack',
      description: [
        'In Formester, create a new form, click ',
        { strong: 'Import Form' },
        ', then ',
        { strong: 'Import from Formstack' },
        '. You can also go straight to the ',
        { text: 'Formstack import page', href: FORMSTACK_IMPORT_URL, newTab: true },
        '.',
      ],
      visual: { button: 'Import from Formstack' },
    },
    {
      title: 'Paste your Formstack access token and pick a form',
      description: [
        'Your Formstack plan needs API access for this. Formester uses the token for the import and never stores it. Pick your form from the list and click ',
        { strong: 'Generate Form' },
        '. No API access? Upload your form as a PDF or describe it, and ',
        { text: 'AI builds it for you', href: '/ai-form-generator/' },
        '.',
      ],
      visual: {
        fields: [
          { label: 'Formstack Personal Access Token', value: '••••••••••••7c1e' },
          { label: 'Select a Form', value: 'Client intake', select: true },
        ],
        button: 'Generate Form',
      },
    },
    {
      title: 'Check your new Formester form',
      description:
        'Formester copies your questions, page breaks, required fields and show or hide rules. Signature, rating, matrix, table and file upload fields come across too. Add payment and product fields again, then update any rules that use them. Rules that use AND or OR run from Formester Personal, at $12 a month billed yearly.',
      visual: {
        items: [
          { text: 'Questions and pages', status: 'Imported', done: true },
          { text: 'Show or hide rules', status: 'Imported', done: true },
          { text: 'Payment and product fields', status: 'Add again', done: false },
        ],
      },
    },
    {
      title: 'Share the new Formester form',
      description:
        'Set up your approvals and PDFs in Formester, then send a test response. Download your old submissions from Formstack before you cancel, because the import copies the form only. Then replace the Formstack link or embed on your site.',
      visual: {
        items: [
          { text: 'Test response received', status: 'Done', done: true },
          { text: 'Old submissions downloaded', status: 'Done', done: true },
          { text: 'New form on your site', status: 'Done', done: true },
        ],
      },
    },
  ],
}

const testimonialsHeading = [
  { text: 'What teams say ', highlight: false, color: '#475467', bold: false },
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

const relatedTitle = [
  { text: 'Compare Formstack competitors ', highlight: false, color: '#475467', bold: false },
  { text: 'and alternatives', highlight: true, color: '#475467', bold: false },
]
const relatedCards = [
  {
    title: 'Jotform vs Formstack',
    body: 'Both tools side by side, with Formester as a third option.',
    link: '/jotform-vs-formstack/',
    linkText: 'Read the comparison',
  },
  {
    title: 'Best Formstack alternatives',
    body: 'Formstack alternatives compared on price and features.',
    link: '/blog/best-formstack-alternatives/',
    linkText: 'See the list',
  },
  {
    title: 'Cognito Forms alternative',
    body: 'How Formester compares with Cognito Forms.',
    link: '/cognito-forms-alternative/',
    linkText: 'Compare',
  },
  {
    title: 'Jotform alternative',
    body: 'How Formester compares with Jotform.',
    link: '/jotform-alternative/',
    linkText: 'Compare',
  },
]

const faqTitle = [{ text: 'Formstack alternative questions', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Is there a free Formstack alternative?',
    body: 'Yes. Formester has a free plan with unlimited forms and responses, a signature field, and payments with Stripe, PayPal or Authorize.Net. It also includes the AI form builder and 100 workflow runs a month for approvals. PDF documents are on Formester Business, at $45 a month billed yearly.',
  },
  {
    id: 2,
    header: 'What is the best Formstack alternative?',
    body: 'It depends on what you use Formstack for. Formester fits teams that need forms, approvals and auto-filled PDFs in one plan, at $45 a month billed yearly. Docupilot fits teams that only need documents. FormAssembly is worth a look if your team works in Salesforce.',
  },
  {
    id: 3,
    header: 'How much does Formstack cost?',
    body: 'Formstack Forms costs $83 a month billed yearly, or $99 paid monthly. Formstack Suite costs $250 a month billed yearly, or $299 paid monthly. Formstack has no free plan, but it offers a 14-day free trial of Formstack Forms.',
  },
  {
    id: 4,
    header: 'What is Formstack called now? Is Formstack the same as Intellistack?',
    body: 'Intellistack is the company behind Formstack. It changed its name from Formstack in June 2025. Its products still use the Formstack name, including Formstack Forms, Formstack Documents and Formstack Sign.',
  },
  {
    id: 5,
    header: 'What are the downsides of Formstack?',
    body: 'The main downsides of Formstack are its price and plan limits. Formstack has no free plan. Formstack Forms allows 1 builder user, 25 forms and 1,000 submissions per form. Approvals and documents need Suite, at $250 a month billed yearly.',
  },
  {
    id: 6,
    header: 'Can I move my forms from Formstack to Formester?',
    body: 'Yes. In Formester, choose Import Form, then Import from Formstack, paste your Formstack access token and pick a form. Your Formstack plan needs API access for the token. Without it, upload your form as a PDF and Formester’s AI builds it for you. The Free plan includes 2 AI forms a day.',
  },
  {
    id: 7,
    header: 'Does Formester have approvals like Formstack?',
    body: 'Yes. Formester has an Approval step that emails each approver, and approvers don’t need an account. You can add several levels, such as a manager and then finance. Approvals are on every Formester plan, with 100 workflow runs a month on Free and 10,000 on Business.',
  },
  {
    id: 8,
    header: 'What is a good Formstack Documents (WebMerge) alternative?',
    body: 'Formester is a good Formstack Documents alternative if you create PDFs from form answers. You upload your own PDF or design one, then place the form fields on it. Each submission fills in the PDF, and Formester emails it, saves it to Google Drive or offers it as a download. It is part of Formester Business, at $45 a month billed yearly.',
  },
  {
    id: 9,
    header: 'Is Formester HIPAA compliant like Formstack?',
    body: 'Yes, on the Formester Enterprise plan, which includes a signed Business Associate Agreement (BAA). Formstack sells HIPAA as an add-on to its Forms and Suite plans.',
  },
  {
    id: 10,
    header: 'Which is better, Formstack or Jotform?',
    body: 'Jotform is better if you want a free plan or a large template library. Formstack is better if your team works inside Salesforce or needs finished documents as Word files.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Start free', type: 'Primary', showArrow: true },
  { link: '/pricing/', text: 'See pricing', type: 'White', showArrow: false },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    {
      name: 'keywords',
      content: 'formstack alternative, formstack competitors, formstack documents alternative, webmerge alternative',
    },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'A contract PDF before and after a Formester form submission fills it in' },
    { property: 'article:modified_time', content: '2026-12-29' },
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
    offers: [
      { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Business, billed yearly', price: '45', priceCurrency: 'USD' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
      { '@type': 'ListItem', position: 2, name: 'Formstack Alternative', item: PAGE_URL },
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

<style src="../assets/css/pages/formstack-alternative.global.css"></style>

<style scoped src="../assets/css/pages/formstack-alternative.css"></style>
