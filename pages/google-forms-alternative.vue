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

    <Trustbadges :title="badgesTitle" class="page-component-item" />

    <CardGrid
      id="why-switch"
      eyebrow="Google Forms limits"
      columns="3"
      :title="whyTitle"
      :description="whyDescription"
      :cards="whyCards"
      class="page-component-item"
    />

    <section id="which-one" class="gfa-pick page-component-item">
      <div class="gfa-inner">
        <SectionHeader
          eyebrow="Which one?"
          :title="pickTitle"
          description="Google Forms is free, simple and built into Google Workspace. Formester is free to start too, so the choice comes down to what your form has to do."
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

    <section id="compare" class="gfa-compare page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Side by side"
          :title="compareTitle"
          description="Checked in December 2026. Formester prices are per month, billed yearly."
        />
        <table class="gfa-table">
          <thead>
            <tr>
              <th scope="col"><span class="gfa-sr">Feature</span></th>
              <th scope="col" class="gfa-us">Formester</th>
              <th scope="col">Google Forms</th>
            </tr>
          </thead>
          <tbody v-for="group in compareGroups" :key="group.title">
            <tr class="gfa-table__group">
              <th colspan="3" scope="rowgroup">{{ group.title }}</th>
            </tr>
            <tr v-for="row in group.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td data-label="Formester" class="gfa-us">{{ row.us }}</td>
              <td data-label="Google Forms">{{ row.google }}</td>
            </tr>
          </tbody>
        </table>
        <p class="gfa-footnote">
          Google Forms details come from Google’s help pages on
          <a href="https://support.google.com/docs/answer/7322334" target="_blank" rel="noopener">question types</a>,
          <a href="https://support.google.com/docs/answer/141062" target="_blank" rel="noopener">sections</a> and
          <a href="https://support.google.com/docs/answer/2839588" target="_blank" rel="noopener">sharing</a>. Comparing
          more tools? See the
          <NuxtLink to="/blog/top-google-forms-alternatives/">best Google Forms alternatives, compared</NuxtLink>.
        </p>
      </div>
    </section>

    <section id="switch" class="gfa-switch page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Switching"
          :title="switchTitle"
          description="You don’t have to rebuild your forms by hand. The importer reads them from your Google account, so they don’t need to be public, and it’s available on every plan."
        />
        <ol class="gfa-steps">
          <li class="gfa-step">
            <h3 class="gfa-step__title">Open the importer</h3>
            <p>
              In your Formester dashboard, click <strong>Create new</strong>, then <strong>Import Form</strong>, and
              choose <strong>Google Forms</strong>. Already have an account?
              <a :href="importUrl">Go straight to the importer</a>.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Pick your forms</h3>
            <p>
              Click <strong>Connect Your Google Account</strong>, sign in, and select one or more forms in Google’s file
              picker. Formester can read only the forms you pick, and it imports all of them in one go.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Check the imported form</h3>
            <p>
              Each form opens in the Formester builder with its questions, required answers, sections, jumps between
              sections, images, YouTube videos and quiz scoring for choice questions. The jumps need the Personal plan
              to run. Read through the form once before you share it.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Add what Google Forms couldn’t do</h3>
            <p>
              Add a <NuxtLink to="/features/online-payments/">payment field</NuxtLink> (Free), or turn on email
              verification and conditional logic (both Personal). Then share the new link or embed the form on your
              site. If your team still works from a spreadsheet,
              <NuxtLink to="/integrations/google-sheets/">connect Google Sheets</NuxtLink> and new responses keep
              arriving there.
            </p>
          </li>
        </ol>
        <div class="gfa-switch__cta">
          <FButton variant="primary" size="lg" :href="importSignUpUrl">Import your Google Forms free</FButton>
        </div>
      </div>
    </section>

    <section id="after-submit" class="gfa-after page-component-item">
      <div class="gfa-inner gfa-after__grid">
        <div class="gfa-after__copy">
          <SectionHeader
            eyebrow="After submit"
            :title="afterTitle"
            align="left"
            description="In Google Forms, a response waits in the Summary tab or a Sheet until someone acts on it. Formester can start the next step for you."
          />
          <ul class="gfa-after__list">
            <li>Send each respondent a custom confirmation email, on the Free plan.</li>
            <li>
              Send each response to an approver by email, and their choice decides which follow-up goes out next.
              <NuxtLink to="/features/workflows/">Workflows</NuxtLink> run on every plan and send email through the
              email account you connect.
            </li>
            <li>
              Turn each response into a
              <NuxtLink to="/features/document-generation/">PDF in your own layout</NuxtLink>, like an order summary or
              a signed intake form. This is part of the Business plan, $45/mo billed yearly.
            </li>
            <li>Send responses to Google Sheets, Slack, Notion or Zapier, or to your own system with a webhook.</li>
          </ul>
        </div>
        <div
          class="gfa-mail"
          role="img"
          aria-label="Example approval email: Maya Torres registered for a workshop, and the approver can click Approve or Reject."
        >
          <p class="gfa-mail__subject">Approve Maya’s workshop registration?</p>
          <p class="gfa-mail__to">To: workshops@example.com</p>
          <dl class="gfa-mail__answers">
            <div>
              <dt>Full name</dt>
              <dd>Maya Torres</dd>
            </div>
            <div>
              <dt>Session</dt>
              <dd>Saturday morning</dd>
            </div>
            <div>
              <dt>Workshop fee</dt>
              <dd>$40.00</dd>
            </div>
          </dl>
          <span class="gfa-mail__btn">Approve</span>
          <span class="gfa-mail__btn gfa-mail__btn--reject">Reject</span>
        </div>
      </div>
    </section>

    <CardGrid
      eyebrow="Advanced fields"
      :title="fieldsTitle"
      description="Google Forms has 12 question types. Formester covers the everyday ones too, and adds fields like these."
      :cards="fieldCards"
      class="page-component-item"
    />

    <TestimonialsV2 :heading="testimonialsHeading" :testimonials="testimonials" class="page-component-item" />

    <FaqSection
      :title="faqTitle"
      description="Questions people ask before they move from Google Forms."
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
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const PAGE_URL = 'https://formester.com/google-forms-alternative/'
const META_TITLE = 'Free Google Forms Alternative for Business | Formester'
const META_DESCRIPTION =
  'Switch from Google Forms to Formester. Take payments, collect files without a Google sign-in, and import your forms. Free plan, unlimited responses.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const signUpUrl = 'https://app.formester.com/users/sign_up'
const IMPORT_PATH = '/forms/create/import/google-forms'
const importUrl = `https://app.formester.com${IMPORT_PATH}`
// New visitors sign up first; `next` then opens the importer. The plain import URL sends them to sign-in instead.
const importSignUpUrl = `${signUpUrl}?next=${IMPORT_PATH}`

const heroTitle = [
  { id: 1, text: 'The free Google Forms alternative with ', highlight: false },
  { id: 2, text: 'payments, signatures and approvals', highlight: true },
]
const heroDescription =
  'Take payments and collect signatures in the form, then send each response to someone for approval. You can import the Google Forms you already have.'
const heroButtons = [
  { id: 1, link: signUpUrl, text: 'Start free', type: 'Primary', showArrow: true },
  { id: 2, link: importSignUpUrl, text: 'Import your Google Forms', type: 'Secondary' },
]
// Drawn to match how each product renders a published form, so the colors, radii and fonts below are theirs.
const heroMockupHtml = `
<div class='gfa-hero' role='img' aria-label='The same workshop registration form in Google Forms and in Formester. The Formester version also collects a signature and a $40 payment.'>
  <div class='gfa-hero__col gfa-hero__col--google'>
    <span class='gfa-hero__tag'>Google Forms</span>
    <div class='gfa-g'>
      <div class='gfa-g__card gfa-g__card--head'>
        <p class='gfa-g__title'>Workshop registration</p>
        <p class='gfa-g__note'>* Indicates required question</p>
      </div>
      <div class='gfa-g__card'>
        <p class='gfa-g__q'>Full name <i>*</i></p>
        <p class='gfa-g__line'>Your answer</p>
      </div>
      <div class='gfa-g__card'>
        <p class='gfa-g__q'>Which session? <i>*</i></p>
        <p class='gfa-g__radio'>Saturday morning</p>
        <p class='gfa-g__radio'>Sunday morning</p>
      </div>
      <div class='gfa-g__foot'><span class='gfa-g__submit'>Submit</span><span class='gfa-g__clear'>Clear form</span></div>
    </div>
  </div>
  <div class='gfa-hero__col gfa-hero__col--formester'>
    <span class='gfa-hero__tag gfa-hero__tag--us'>Formester</span>
    <div class='gfa-f'>
      <p class='gfa-f__title'>Workshop registration</p>
      <p class='gfa-f__label'>Full name <i>*</i></p>
      <p class='gfa-f__input'>Maya Torres</p>
      <p class='gfa-f__label'>Which session? <i>*</i></p>
      <p class='gfa-f__radio gfa-f__radio--on'>Saturday morning</p>
      <p class='gfa-f__radio'>Sunday morning</p>
      <p class='gfa-f__label'>Signature <i>*</i></p>
      <p class='gfa-f__sign'></p>
      <p class='gfa-f__label'>Workshop fee</p>
      <div class='gfa-f__pay'><p class='gfa-f__input'>USD</p><p class='gfa-f__input'>40</p></div>
      <span class='gfa-f__submit'>Pay and register</span>
    </div>
  </div>
</div>`

const badgesTitle = [{ id: 1, text: 'Rated by Formester users', highlight: false }]

const whyTitle = [
  { text: 'Why look for a ', highlight: false },
  { text: 'Google Forms alternative?', highlight: true },
]
const whyDescription =
  'Google Forms works well for simple, internal forms. These limits show up when customers, applicants or parents fill out your form.'
const whyCards = [
  {
    title: 'One upload question locks the whole form',
    body: 'Add a file upload to a Google Form and people must sign in to Google before they can see any question. Anyone can open a public Formester form and attach files without an account.',
    link: '/features/file-upload-forms/',
    linkText: 'File upload forms',
  },
  {
    title: 'It can’t take a payment',
    body: 'You need an add-on or a separate payment link for orders and paid events. Formester has Stripe, PayPal and Authorize.net fields on the Free plan.',
    link: '/features/online-payments/',
    linkText: 'Online payments',
  },
  {
    title: 'There’s no signature question',
    body: 'People can only type their name or upload a signed file. Formester has a signature field on the Free plan, so they sign with a mouse or a finger.',
    link: '/features/electronic-signature/',
    linkText: 'E-signatures',
  },
  {
    title: 'Its logic only jumps between sections',
    body: 'Google Forms can send people to a different section based on one answer. Formester has advanced conditional logic: combine several answers to show questions, make them required, skip pages or change a total. It starts on the Personal plan.',
    link: '/features/conditional-logic/',
    linkText: 'Conditional logic',
  },
  {
    title: 'There’s no approval step',
    body: 'Google Forms can email you about a new response, and the rest is up to you. Formester can email it to an approver and send a different follow-up for each decision.',
    link: '/features/workflows/',
    linkText: 'Workflows',
  },
  {
    title: 'You can’t design much',
    body: 'Google Forms lets you change the colors, fonts and header image. Formester also gives you ready-made themes, your logo, page layouts and control over spacing, borders and buttons. Business adds custom CSS and your own domain.',
    link: '/features/branding-kit/',
    linkText: 'Branding kit',
  },
]

const pickTitle = [
  { text: 'Google Forms or ', highlight: false },
  { text: 'Formester?', highlight: true },
]
const pickCards = [
  {
    title: 'Google Forms is still the right pick when',
    points: [
      'Your forms are internal and everyone already signs in to Google Workspace.',
      'You run quizzes inside Google Classroom.',
      'You want responses in a Google Sheet with no setup and no extra account.',
    ],
  },
  {
    title: 'Formester is the better fit when',
    us: true,
    points: [
      'People outside your organization fill out your forms, upload files or pay.',
      'Questions should change based on earlier answers.',
      'Each response should send an email, start an approval or create a PDF.',
      'You want more control over the design than colors, fonts and a header image.',
    ],
  },
]

// Formester plan facts: constants/plan.js and formester.com/pricing (December 2026).
// Google Forms facts: Google's Docs Editors Help pages (December 2026); cells saying Google Forms has no
// built-in signature question, approval step or custom domain come from the product's question types and links.
// See Drive formester-marketing/google-forms-alternative/capability-audit.md.
const compareTitle = [
  { text: 'Formester vs ', highlight: false },
  { text: 'Google Forms', highlight: true },
]
const compareGroups = [
  {
    title: 'Where Formester does more',
    rows: [
      { label: 'Payments', us: 'Stripe, PayPal and Authorize.net fields, Free', google: 'Third-party add-ons only' },
      { label: 'Signatures', us: 'Signature field, Free', google: 'No signature question' },
      { label: 'Approvals', us: 'Every plan. Free includes 100 workflow runs a month', google: 'No approval step' },
      {
        label: 'File uploads',
        us: 'No sign-in on public forms',
        google: 'The whole form asks for a Google sign-in',
      },
      {
        label: 'Conditional logic',
        us: 'Show or hide questions, make them required, skip pages and change totals. Personal, $12/mo',
        google: 'Go to a section based on one answer',
      },
      { label: 'Calculations', us: 'Calculation field, Free', google: 'Not available' },
      {
        label: 'Form design',
        us: 'Themes, logo, page layouts, fonts, colors, spacing and borders',
        google: 'Colors, fonts and a header image',
      },
      {
        label: 'Verify a respondent’s email',
        us: 'A code sent to any inbox. Personal, $12/mo',
        google: 'Needs a Google sign-in',
      },
      { label: 'PDF of each response', us: 'Automatic, in your layout. Business, $45/mo', google: 'Print it yourself' },
      { label: 'Custom domain', us: 'Business, $45/mo', google: 'Google links only' },
    ],
  },
  {
    title: 'About the same',
    rows: [
      { label: 'Price to start', us: '$0', google: '$0 for personal use' },
      { label: 'Quizzes', us: 'Auto-scoring and instant feedback, Free', google: 'Answer keys, points and feedback' },
      { label: 'Close at a date or response count', us: 'Included', google: 'Included' },
    ],
  },
  {
    title: 'Where Google Forms gives you more for free',
    rows: [
      {
        label: 'Upload storage',
        us: '100 MB in total on Free',
        google: '1 GB per form by default, in your Google Drive',
      },
      { label: 'Saving a half-finished answer', us: 'Business, $45/mo', google: 'Saved for 30 days when signed in' },
      { label: 'Emailing people a copy of their answers', us: 'Personal, $12/mo', google: 'Included' },
      { label: 'Editing a form with teammates', us: 'Business, $45/mo', google: 'Included' },
      { label: 'Google Sheets', us: '1 connected sheet on Free, unlimited on Personal', google: 'Built in' },
    ],
  },
]
const switchTitle = [
  { text: 'How to switch from ', highlight: false },
  { text: 'Google Forms', highlight: true },
]
const afterTitle = [
  { text: 'What happens ', highlight: false },
  { text: 'after someone submits', highlight: true },
]

const fieldsTitle = [
  { text: 'Fields you won’t find ', highlight: false },
  { text: 'in Google Forms', highlight: true },
]
// Field list and limits: formester-app app/javascript/components/builder/form-initials.json.
const fieldCards = [
  {
    tag: 'Free plan',
    title: 'Repeater',
    body: 'People add another row for each child, guest or past job, so you don’t have to guess how many to allow.',
  },
  {
    tag: 'Free plan',
    title: 'Matrix with mixed columns',
    body: 'Google Forms grids take one or more ticks per row. Here each column can also be text, a number or a dropdown.',
  },
  {
    tag: 'Free plan',
    title: 'Auto unique ID',
    body: 'Give every response its own number, with a prefix you choose, for invoices, tickets or applications.',
    link: '/features/auto-unique-id/',
    linkText: 'See auto unique ID',
  },
  {
    tag: 'Free plan',
    title: 'Calculation',
    body: 'Add up prices, scores or quantities while people fill out the form.',
    link: '/features/calculating-fields/',
    linkText: 'See calculations',
  },
  {
    tag: 'Free plan',
    title: 'Product catalogue',
    body: 'Show products with prices, options and quantities, and take the order in one form.',
    link: '/features/product-order-form/',
    linkText: 'See order forms',
  },
  {
    tag: 'Business plan',
    title: 'Appointment scheduler',
    body: 'Let people pick an open time slot and book it in the form.',
    link: '/features/appointment-scheduler/',
    linkText: 'See the scheduler',
  },
  {
    tag: 'Free plan',
    title: 'Ranking',
    body: 'People drag options into order, so you learn what matters most to them.',
  },
  {
    tag: 'Free plan',
    title: 'Location',
    body: 'Record where someone is from their phone’s GPS, for site visits, inspections and deliveries.',
  },
  {
    tag: 'Free plan',
    title: 'Answer review',
    body: 'Show people all their answers before they submit, so they can fix mistakes first.',
  },
]

const testimonialsHeading = [
  { text: 'What our users say ', highlight: false },
  { text: 'about Formester', highlight: true },
]
// Verbatim excerpts. Trustpilot (trustpilot.com/review/formester.com) read 11 Dec 2026, G2 (g2.com/products/formester/reviews) read 13 Oct 2026.
const testimonials = [
  {
    id: 1,
    name: 'Ye Qi Lai',
    position: 'Singapore (Trustpilot review)',
    comment:
      'Formester has everything I want in a form creator. … Formester is certainly a viable alternative to Google Forms.',
  },
  {
    id: 2,
    name: 'Heléne Jordaan',
    position: 'Trustpilot review',
    comment: 'The free plan is the best out of all the options I’ve compared. The AI is also very helpful.',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'The submission results page is nicely laid out as a table of entries … PDF and emailing options are solid and easy to use.',
  },
  {
    id: 4,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Their support is top notch. They reply quickly for any query and also help in technical queries and troubleshooting.',
  },
]

const faqTitle = 'Frequently asked questions'
// The visible FAQ and the FAQPage JSON-LD both read from this list, so they always match.
const faqList = [
  {
    id: 1,
    header: 'Is there a better option than Google Forms?',
    body: 'It depends on the job. For quick internal forms and Google Classroom quizzes, Google Forms works well and costs nothing. If you need payments, file uploads without a Google sign-in, advanced conditional logic, or an approval or PDF after each response, Formester is a better fit, and its Free plan already covers payments and uploads.',
  },
  {
    id: 2,
    header: 'Is there a free Google Forms alternative with unlimited responses?',
    body: 'Yes. Formester’s Free plan includes unlimited forms and unlimited responses, plus Stripe, PayPal and Authorize.net payments, file uploads, quiz auto-scoring and drop-off analysis. Free forms show a small Made with Formester badge, which you can remove on the Personal plan for $12/mo billed yearly ($13 monthly).',
  },
  {
    id: 3,
    header: 'Can I import my Google Forms into Formester?',
    body: 'Yes, on every plan. Click Create new, then Import Form, choose Google Forms, connect your Google account and pick the forms in Google’s file picker. Formester rebuilds the questions, sections, jumps between sections, images, YouTube videos and quiz scoring for choice questions. Section jumps are conditional logic, so they start working once you’re on the Personal plan. Your existing responses stay in Google Forms and Google Sheets.',
  },
  {
    id: 4,
    header: 'Do respondents need a Google account to fill out a Formester form?',
    body: 'No. Anyone with the link to a public form can answer every question, including file uploads, without signing in. In Google Forms, file upload questions, Limit to 1 response and verified email collection all ask respondents to sign in to Google. If you need to confirm who is answering, Formester’s email verification sends a code to the respondent’s inbox on the Personal plan.',
  },
  {
    id: 5,
    header: 'Can I keep sending responses to Google Sheets?',
    body: 'Yes. Connect a Google Sheet and new responses are added to it as they come in. The Free plan includes one connected sheet, and Personal and Business remove that limit.',
  },
  {
    id: 6,
    header: 'Is Formester secure, and where is my data stored?',
    body: 'Formester is hosted on AWS, encrypts data in transit with TLS, and stores data in the US. It follows GDPR. Every plan includes spam protection with reCAPTCHA and Cloudflare Turnstile, and paid plans add AI spam filtering.',
  },
]

const ctaValue = {
  description: 'Start free with unlimited forms and responses, and bring your Google Forms with you.',
  title: [{ id: 1, text: 'Ready to move on from Google Forms?', highlight: false }],
  buttons: [{ id: 1, link: signUpUrl, text: 'Get started, it’s free', type: 'Primary' }],
}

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
      content: [
        'google forms alternative',
        'alternative to google forms',
        'free google forms alternative',
        'google form alternative',
        'google forms limitations',
        'better than google forms',
      ],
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
        dateModified: '2026-12-11',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
          { '@type': 'ListItem', position: 2, name: 'Comparisons', item: 'https://formester.com/vs/' },
          { '@type': 'ListItem', position: 3, name: 'Google Forms Alternative', item: PAGE_URL },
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
.gfa-inner {
  max-width: 1080px;
  margin: 0 auto;
}
.gfa-inner--narrow {
  max-width: 960px;
}

/* Which one */
.gfa-pick {
  background: #fff;
  padding: var(--space-16) var(--space-6);
}
.gfa-pick__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6);
}
.gfa-pick__card {
  border: 1px solid var(--gray-200, #eaecf0);
  border-radius: 16px;
  padding: var(--space-8);
  background: #fff;
}
.gfa-pick__card--us {
  border-color: #d9ccf5;
  background: #faf7ff;
}
.gfa-pick__title {
  font-size: 20px;
  font-weight: 600;
  color: var(--gray-900, #101828);
  margin-bottom: var(--space-4);
}
.gfa-pick__list {
  margin: 0;
  padding-left: 1.2em;
  color: var(--gray-700, #344054);
  font-size: 16px;
  line-height: 1.6;
}
.gfa-pick__list li + li {
  margin-top: var(--space-2);
}

/* Comparison tables */
.gfa-compare {
  background: #fff;
  padding: var(--space-16) var(--space-6);
}
.gfa-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
.gfa-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--gray-200, #eaecf0);
  border-radius: 12px;
  overflow: hidden;
  font-size: 15px;
}
.gfa-table th,
.gfa-table td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid var(--gray-200, #eaecf0);
  color: var(--gray-700, #344054);
  vertical-align: top;
}
.gfa-table tbody tr:last-child th,
.gfa-table tbody tr:last-child td {
  border-bottom: 0;
}
.gfa-table thead th {
  background: var(--gray-50, #f9fafb);
  font-weight: 600;
  color: var(--gray-900, #101828);
}
.gfa-table tbody th {
  font-weight: 500;
  color: var(--gray-900, #101828);
  width: 32%;
}
.gfa-table .gfa-us {
  background: #faf7ff;
}
.gfa-table thead .gfa-us {
  background: #f0ebfa;
  color: #6434d0;
}
.gfa-table .gfa-table__group th {
  padding: 20px 16px 10px;
  font-weight: 600;
  background: var(--gray-50, #f9fafb);
}
.gfa-mail {
  padding: 28px;
  font-size: 15px;
  line-height: 1.5;
  color: var(--gray-900, #101828);
  border: 1px solid var(--gray-200, #eaecf0);
  border-radius: 14px;
  box-shadow: 0 12px 40px rgba(15, 14, 26, 0.1);
}
.gfa-mail p {
  margin: 0;
}
.gfa-mail__subject {
  font-size: 18px;
  font-weight: 600;
}
.gfa-mail .gfa-mail__to {
  margin-top: 4px;
  font-size: 14px;
  color: var(--gray-500);
}
.gfa-mail__answers {
  margin: 20px 0;
  border-top: 1px solid var(--gray-200, #eaecf0);
}
.gfa-mail__answers div {
  display: grid;
  grid-template-columns: 120px 1fr;
  padding: 10px 0;
  border-bottom: 1px solid var(--gray-200, #eaecf0);
}
.gfa-mail__answers dt {
  font-weight: 400;
  color: var(--gray-500);
}
.gfa-mail__answers dd {
  margin: 0;
}
.gfa-mail__btn {
  display: inline-block;
  min-width: 96px;
  margin-right: 8px;
  padding: 11px 24px;
  font-weight: 600;
  text-align: center;
  color: #fff;
  background: #067647;
  border-radius: 8px;
}
.gfa-mail__btn--reject {
  background: #dc2626;
}
.gfa-footnote {
  margin-top: var(--space-6);
  text-align: center;
  color: var(--gray-700, #344054);
  font-size: 16px;
}
.gfa-footnote a,
.gfa-step a,
.gfa-after__list a {
  color: #6434d0;
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* How to switch */
.gfa-switch {
  background: var(--gray-50, #f9fafb);
  padding: var(--space-16) var(--space-6);
}
.gfa-steps {
  list-style: none;
  counter-reset: gfa-step;
  margin: 0;
  padding: 0;
}
.gfa-step {
  counter-increment: gfa-step;
  position: relative;
  padding-left: 56px;
  margin-bottom: var(--space-10, 40px);
  color: var(--gray-700, #344054);
  font-size: 16px;
  line-height: 1.6;
}
.gfa-step::before {
  content: counter(gfa-step);
  position: absolute;
  left: 0;
  top: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #6434d0;
  color: #fff;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}
.gfa-step__title {
  font-size: 20px;
  font-weight: 600;
  color: var(--gray-900, #101828);
  margin: 4px 0 var(--space-2);
}
.gfa-step p {
  margin: 0;
}
.gfa-switch__cta {
  display: flex;
  justify-content: center;
}

/* After submit */
.gfa-after {
  background: #fff;
  padding: var(--space-16) var(--space-6);
}
.gfa-after__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-8);
  align-items: center;
}
@media (min-width: 992px) {
  .gfa-after__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
}
.gfa-after__list {
  margin: 0;
  padding-left: 1.2em;
  color: var(--gray-700, #344054);
  font-size: 16px;
  line-height: 1.6;
}
.gfa-after__list li + li {
  margin-top: var(--space-3, 12px);
}

@media (max-width: 720px) {
  .gfa-pick,
  .gfa-compare,
  .gfa-switch,
  .gfa-after {
    padding: var(--space-12) var(--space-4);
  }
  .gfa-pick__grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .gfa-pick__card {
    padding: var(--space-6);
  }
  .gfa-step {
    padding-left: 48px;
  }
  .gfa-table,
  .gfa-table tbody,
  .gfa-table tr,
  .gfa-table th,
  .gfa-table td {
    display: block;
    width: 100%;
  }
  .gfa-table {
    border: 0;
    border-radius: 0;
  }
  .gfa-table thead {
    display: none;
  }
  .gfa-table tbody tr {
    border: 1px solid var(--gray-200, #eaecf0);
    border-radius: 12px;
    margin-bottom: 12px;
    overflow: hidden;
  }
  .gfa-table tbody th {
    width: 100%;
    background: var(--gray-50, #f9fafb);
    padding: 10px 14px;
  }
  .gfa-table td {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 14px;
    text-align: right;
  }
  .gfa-table td::before {
    content: attr(data-label);
    color: var(--gray-500, #697586);
    text-align: left;
    flex-shrink: 0;
  }
  .gfa-table tbody tr:last-child td {
    border-bottom: 1px solid var(--gray-200, #eaecf0);
  }
  .gfa-table tbody tr td:last-child {
    border-bottom: 0;
  }
}
</style>

<!-- HeroV2 renders the mockup with v-html, so scoped styles can't reach it. -->
<style>
.hero-v2__media:has(.gfa-hero) {
  min-width: 0;
}
.gfa-hero {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  text-align: left;
}
.gfa-hero p {
  margin: 0;
}
.gfa-hero i {
  font-style: normal;
  color: #d93025;
}
.gfa-hero__col {
  grid-row: 1;
  min-width: 0;
}
.gfa-hero__col--google {
  grid-column: 1 / 8;
}
.gfa-hero__col--formester {
  grid-column: 6 / 13;
  margin-top: 64px;
  z-index: 1;
}
.gfa-hero__tag {
  display: inline-block;
  margin-bottom: 10px;
  font-size: 13px;
  font-weight: 600;
  color: var(--gray-500);
}
.gfa-hero__tag--us {
  display: block;
  margin-bottom: 0;
  padding: 10px 20px;
  color: #fff;
  background: var(--violet-500);
  border-radius: 14px 14px 0 0;
}

.gfa-g {
  padding: 12px;
  font-family: Roboto, Arial, sans-serif;
  color: #202124;
  background: #ededfb;
  border-radius: 14px;
  box-shadow: 0 12px 40px rgba(15, 14, 26, 0.1);
}
.gfa-g__card {
  margin-bottom: 10px;
  padding: 16px;
  background: #fff;
  border: 1px solid #dadce0;
  border-radius: 8px;
}
.gfa-g__card--head {
  border-top: 8px solid #5747e0;
}
.gfa-g__title {
  font-size: 20px;
  line-height: 1.3;
}
.gfa-hero .gfa-g__note {
  margin-top: 8px;
  font-size: 11px;
  color: #d93025;
}
.gfa-g__q {
  font-size: 14px;
}
.gfa-hero .gfa-g__line {
  width: 60%;
  margin-top: 16px;
  padding-bottom: 5px;
  font-size: 13px;
  color: #70757a;
  border-bottom: 1px solid #dadce0;
}
.gfa-hero .gfa-g__radio {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 12px;
  font-size: 13px;
}
.gfa-g__radio::before {
  content: '';
  flex: none;
  width: 18px;
  height: 18px;
  border: 2px solid #5f6368;
  border-radius: 50%;
}
.gfa-g__foot {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 4px 0;
  font-size: 13px;
  font-weight: 500;
}
.gfa-g__submit {
  padding: 8px 20px;
  color: #fff;
  background: #5747e0;
  border-radius: 4px;
}
.gfa-g__clear {
  color: #5747e0;
}

.gfa-f {
  padding: 20px;
  color: #101828;
  background: #fff;
  border-radius: 0 0 14px 14px;
  box-shadow:
    0 24px 80px rgba(15, 14, 26, 0.18),
    0 8px 24px rgba(15, 14, 26, 0.08);
}
.gfa-f__title {
  font-size: 20px;
  font-weight: 700;
}
.gfa-hero .gfa-f__label {
  margin: 14px 0 6px;
  font-size: 14px;
  font-weight: 500;
}
.gfa-f__input,
.gfa-f__radio,
.gfa-f__sign {
  font-size: 14px;
  border: 1px solid #d0d5dd;
  border-radius: 4px;
}
.gfa-f__input {
  padding: 8px 12px;
}
.gfa-f__radio {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  color: #344054;
}
.gfa-hero .gfa-f__radio + .gfa-f__radio {
  margin-top: 6px;
}
.gfa-f__radio::before {
  content: '';
  flex: none;
  width: 18px;
  height: 18px;
  border: 1px solid #d0d5dd;
  border-radius: 50%;
}
.gfa-f__radio--on::before {
  border: 5px solid var(--violet-500);
}
.gfa-f__sign {
  height: 72px;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 190 60' fill='none' stroke='%23101828' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 46C18 30 23 16 28 13c4-2 2 14 3 25 5-12 11-24 16-25 4 0-1 19 0 29 1 4 5 1 8-4 3-6 9-9 12-6-5-2-12 4-11 9 2 4 9-2 11-8-1 5 0 9 3 8 4-1 7-7 9-10-1 5 0 9 4 8 4-2 8-8 9-11-1 8-5 22-11 22-5-1 4-12 13-16 5-2 8-6 11-6-4-1-10 4-9 9 2 4 9-2 11-8-1 5 0 9 4 8 7-2 12-12 16-27m-10 9c8-2 18-3 27-3'/%3E%3Cpath d='M20 54c45-5 95-7 150-5' stroke-width='1.4'/%3E%3C/svg%3E")
    12px center / auto 54px no-repeat;
}
.gfa-f__pay {
  display: grid;
  grid-template-columns: 72px 1fr;
  gap: 8px;
}
.gfa-f__submit {
  display: inline-block;
  margin-top: 16px;
  padding: 9px 17px;
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  background: var(--violet-500);
  border-radius: 3px;
}

@media (max-width: 480px) {
  .gfa-hero__col--google {
    grid-column: 1 / 11;
  }
  .gfa-hero__col--formester {
    grid-row: 2;
    grid-column: 2 / 13;
    margin-top: -150px;
  }
}
</style>
