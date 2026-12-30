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

    <CardGrid
      id="why-switch"
      eyebrow="Wufoo limits"
      columns="3"
      :title="whyTitle"
      :description="whyDescription"
      :cards="whyCards"
      class="page-component-item"
    />

    <section id="compare" class="gfa-compare page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Side by side"
          :title="compareTitle"
          description="Prices here are for paying month to month."
        />
        <table class="gfa-table">
          <thead>
            <tr>
              <th scope="col"><span class="gfa-sr">Feature</span></th>
              <th scope="col" class="gfa-us">Formester</th>
              <th scope="col">Wufoo</th>
            </tr>
          </thead>
          <tbody v-for="group in compareGroups" :key="group.title">
            <tr class="gfa-table__group">
              <th colspan="3" scope="rowgroup">{{ group.title }}</th>
            </tr>
            <tr v-for="row in group.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td data-label="Formester" class="gfa-us">{{ row.us }}</td>
              <td data-label="Wufoo">{{ row.wufoo }}</td>
            </tr>
          </tbody>
        </table>
        <p class="gfa-footnote">
          Want more detail on Wufoo itself? Read our
          <NuxtLink to="/blog/wufoo-review/">Wufoo review</NuxtLink>.
        </p>
      </div>
    </section>

    <AlternatingRows
      id="features"
      eyebrow="What you get"
      background="var(--gray-50, #f9fafb)"
      :title="featuresTitle"
      :rows="featureRows"
      class="page-component-item"
    />

    <section id="pricing" class="gfa-compare page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Pricing"
          :title="pricingTitle"
          description="Wufoo’s price goes up with the number of entries you collect. Formester’s price depends on the features you need."
        />
        <table class="gfa-table">
          <thead>
            <tr>
              <th scope="col">Plan</th>
              <th scope="col">Paid monthly</th>
              <th scope="col">Per month, paid yearly</th>
              <th scope="col">Entries a month</th>
            </tr>
          </thead>
          <tbody v-for="tool in pricing" :key="tool.name">
            <tr class="gfa-table__group">
              <th colspan="4" scope="rowgroup">{{ tool.name }}</th>
            </tr>
            <tr v-for="plan in tool.plans" :key="plan.name">
              <th scope="row" :class="{ 'gfa-us': tool.us }">{{ plan.name }}</th>
              <td data-label="Paid monthly" :class="{ 'gfa-us': tool.us }">{{ plan.monthly }}</td>
              <td data-label="Paid yearly" :class="{ 'gfa-us': tool.us }">{{ plan.yearly }}</td>
              <td data-label="Entries a month" :class="{ 'gfa-us': tool.us }">{{ plan.entries }}</td>
            </tr>
          </tbody>
        </table>
        <p class="gfa-footnote">
          For example, 8,000 entries in one month on Wufoo Professional cost $195: $45 for the plan and $150 for the
          3,000 entries over the limit. On Formester, the same 8,000 responses fit in the Free plan. See
          <NuxtLink to="/pricing/">everything in each Formester plan</NuxtLink>.
        </p>
      </div>
    </section>

    <CardGrid
      id="integrations"
      eyebrow="Integrations"
      columns="3"
      background="var(--gray-50, #f9fafb)"
      :title="integrationsTitle"
      :description="integrationsDescription"
      :cards="integrationCards"
      class="page-component-item"
    />

    <section id="switch" class="gfa-compare page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Switching"
          :title="switchTitle"
          description="Formester doesn’t have a Wufoo importer yet, so you rebuild each form with AI. Your old form can stay live while you do it."
        />
        <ol class="gfa-steps">
          <li class="gfa-step">
            <h3 class="gfa-step__title">Export your Wufoo entries</h3>
            <p>
              Open each form’s entries in Wufoo and export them to CSV or Excel. Do this first, so you keep your past
              data after you close the account.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Rebuild the form with AI</h3>
            <p>
              Paste your list of questions into the
              <NuxtLink to="/ai-form-generator/">AI form generator</NuxtLink>, or upload the form as a PDF. It creates
              the fields for you, and you can edit anything after that.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Add your rules, payments and emails</h3>
            <p>
              Set up your <NuxtLink to="/features/conditional-logic/">conditional logic</NuxtLink>, connect Stripe,
              PayPal or Authorize.net, and write the confirmation email people get after they submit.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Test it, then replace the old form</h3>
            <p>
              Submit a test response and check that it reaches you. Then swap the Wufoo code on your website for the
              Formester one, and update any links you’ve shared.
            </p>
          </li>
        </ol>
        <div class="gfa-switch__cta">
          <FButton variant="primary" size="lg" :href="SIGN_UP_URL">Rebuild your first form free</FButton>
        </div>
      </div>
    </section>

    <TestimonialsV2
      background="var(--bg-grey-50)"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <section id="which-one" class="gfa-pick page-component-item">
      <div class="gfa-inner">
        <SectionHeader eyebrow="Which one?" :title="pickTitle" />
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
        <p class="gfa-footnote">
          Looking at other tools too? Compare the
          <NuxtLink to="/blog/wufoo-alternatives/">best Wufoo alternatives</NuxtLink>, or see how Formester compares as
          a <NuxtLink to="/jotform-alternative/">Jotform alternative</NuxtLink> and a
          <NuxtLink to="/google-forms-alternative/">Google Forms alternative</NuxtLink>.
        </p>
      </div>
    </section>

    <FaqSection
      title="Wufoo alternative FAQs"
      description="Questions people ask before they move from Wufoo."
      :faqList="faqList"
      class="page-component-item"
    />

    <CtaDark
      heading="Move your first Wufoo form today"
      description="Start on the Free plan with unlimited forms and responses. You don’t need a credit card."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const PAGE_URL = 'https://formester.com/wufoo-alternative/'
const META_TITLE = 'Free Wufoo Alternative With Unlimited Entries | Formester'
const META_DESCRIPTION =
  'Looking for a Wufoo alternative? Formester has unlimited forms and entries, payments and AI on its free plan. Compare features, prices and how to switch.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { id: 1, text: 'The free Wufoo alternative with ', highlight: false },
  { id: 2, text: 'unlimited entries', highlight: true },
]
const heroDescription =
  'Wufoo limits entries on every plan and charges $0.05 for each one past the limit on paid accounts. Formester has no entry limit and no extra charges on any plan, and you can start for free.'
const heroButtons = [
  { id: 1, link: SIGN_UP_URL, text: 'Try Formester free', type: 'Primary', showArrow: true },
  { id: 2, link: '/pricing/', text: 'See pricing', type: 'Secondary' },
]
const heroMockupHtml = `
<div class='gfa-hero wuf-hero-form' role='img' aria-label='A filled-in catering order form made with Formester, with a menu choice, a signature and a $180 payment.'>
  <div class='gfa-hero__col gfa-hero__col--formester'>
    <span class='gfa-hero__tag gfa-hero__tag--us'>Formester</span>
    <div class='gfa-f'>
      <p class='gfa-f__title'>Catering order</p>
      <p class='gfa-f__label'>Full name <i>*</i></p>
      <p class='gfa-f__input'>Maya Torres</p>
      <p class='gfa-f__label'>Which menu? <i>*</i></p>
      <p class='gfa-f__radio gfa-f__radio--on'>Lunch for 12</p>
      <p class='gfa-f__radio'>Lunch for 24</p>
      <p class='gfa-f__label'>Signature <i>*</i></p>
      <p class='gfa-f__sign'></p>
      <p class='gfa-f__label'>Order total</p>
      <div class='gfa-f__pay'><p class='gfa-f__input'>USD</p><p class='gfa-f__input'>180</p></div>
      <span class='gfa-f__submit'>Pay and order</span>
    </div>
  </div>
</div>`

const whyTitle = [
  { text: 'Why look for a ', highlight: false },
  { text: 'Wufoo alternative?', highlight: false },
]
const whyDescription =
  'Wufoo is quick to learn and it still works. These are the reasons people move to another form builder.'
const whyCards = [
  {
    title: 'You pay for extra entries',
    body: 'Every Wufoo plan has a monthly entry limit. Go over it on a paid plan and each extra entry costs $0.05. On the Free plan, your forms stop working at 100 entries.',
  },
  {
    title: 'You need a paid plan for the basics',
    body: 'Wufoo’s Free plan has 5 forms, 10 fields per form and no file uploads. To take a payment, you need the Professional plan at $45 a month.',
  },
  {
    title: 'It looks and feels old',
    body: 'People who review Wufoo often say its design looks dated. Its own release notes stop in August 2020, and its features page doesn’t mention an AI form builder.',
  },
]

// Wufoo facts: wufoo.com/pricing and help.surveymonkey.com (30 December 2026).
// Formester plan facts: constants/plan.js.
const compareTitle = [
  { text: 'Formester vs ', highlight: false },
  { text: 'Wufoo', highlight: true },
]
const compareGroups = [
  {
    title: 'Where Formester gives you more',
    rows: [
      { label: 'Forms on Free', us: 'Unlimited', wufoo: '5' },
      { label: 'Entries on Free', us: 'Unlimited', wufoo: '100 a month' },
      { label: 'Fields on Free', us: 'Unlimited', wufoo: '10 per form' },
      { label: 'Extra entries', us: 'No charge on any plan', wufoo: '$0.05 each on paid plans' },
      { label: 'Payments', us: 'Free', wufoo: 'Professional, $45 a month' },
      { label: 'File uploads', us: 'Free, 100 MB in total', wufoo: 'Starter, $22 a month, 1 GB in total' },
      { label: 'AI form builder', us: 'Free', wufoo: 'Not listed' },
      { label: 'Team members', us: '25 on Business, $49 a month', wufoo: '5 on Professional, $45 a month' },
      { label: 'HIPAA', us: 'Enterprise, with a signed BAA', wufoo: 'Not listed on any plan' },
    ],
  },
  {
    title: 'Where Wufoo gives you more',
    rows: [
      {
        label: 'Payment companies',
        us: 'Stripe, PayPal and Authorize.net',
        wufoo: 'Those three, plus others such as Square, Braintree and USA ePay',
      },
      { label: 'Reports', us: 'Summaries and drop-off analysis', wufoo: 'Custom reports on every plan' },
      { label: 'API', us: 'Business, $49 a month', wufoo: 'Every plan, 100 requests a day on Free' },
    ],
  },
]

const featuresTitle = [{ text: 'What you get with Formester', highlight: false }]
const featureRows = [
  {
    kicker: 'Free plan',
    title: 'Take payments and signatures',
    body: 'On Wufoo, payments start on the Professional plan. In Formester, you can add a payment field and a signature field to the same form on the Free plan. You only pay the usual fees from Stripe, PayPal or Authorize.net.',
    link: '/features/online-payments/',
    linkText: 'See online payments',
    mediaHtml: `
<div class='wuf-pic' role='img' aria-label='Example checkout in a Formester form: lunch for 12 and delivery, $195 in total, with a card payment button.'>
  <p class='wuf-pic__title'>Your order</p>
  <p class='wuf-pic__line'><span>Lunch for 12</span><span>$180.00</span></p>
  <p class='wuf-pic__line'><span>Delivery</span><span>$15.00</span></p>
  <p class='wuf-pic__line wuf-pic__line--total'><span>Total</span><span>$195.00</span></p>
  <p class='wuf-pic__label'>Card number</p>
  <p class='wuf-pic__input'><span>•••• •••• •••• 4242</span><span>12/28</span></p>
  <span class='wuf-pic__btn'>Pay $195.00</span>
</div>`,
  },
  {
    kicker: 'Free plan',
    title: 'Create a form with AI',
    body: 'Describe the form you need, paste your questions or upload a PDF. Formester creates the fields, pages and design, and you can change anything in the builder.',
    link: '/ai-form-generator/',
    linkText: 'See the AI form generator',
    mediaHtml:
      "<img class='wuf-shot' src='/wufoo-alternative/ai-form-builder.webp' alt='An event feedback form created with AI, open in the Formester builder' width='840' height='415' loading='lazy' />",
  },
  {
    kicker: 'Free and Personal plans',
    title: 'Show each person the right questions',
    body: 'Tell the AI which questions should appear and when, then accept the rules it suggests. Showing and hiding fields is free. Rules that combine conditions or skip pages need the Personal plan, $13 a month.',
    link: '/features/conditional-logic/',
    linkText: 'See conditional logic',
    mediaHtml:
      "<img class='wuf-shot' src='/wufoo-alternative/conditional-logic.webp' alt='Conditional logic rules suggested by AI in Formester, with Accept and Reject buttons' width='628' height='386' loading='lazy' />",
  },
  {
    kicker: 'Every plan',
    title: 'Get each request approved by email',
    body: 'Send a response to the right person, and let them approve or reject it from the email. Their choice decides what happens next, such as which email the customer gets. The Free plan includes 100 workflow runs a month.',
    link: '/features/approvals/',
    linkText: 'See approvals',
    mediaHtml: `
<div class='wuf-pic' role='img' aria-label='Example approval email for a $195 catering order, with Approve and Reject buttons.'>
  <p class='wuf-pic__title'>Approve this catering order?</p>
  <p class='wuf-pic__to'>To: kitchen@example.com</p>
  <p class='wuf-pic__line'><span>Customer</span><span>Maya Torres</span></p>
  <p class='wuf-pic__line'><span>Menu</span><span>Lunch for 12</span></p>
  <p class='wuf-pic__line'><span>Total</span><span>$195.00</span></p>
  <span class='wuf-pic__btn wuf-pic__btn--yes'>Approve</span>
  <span class='wuf-pic__btn wuf-pic__btn--no'>Reject</span>
</div>`,
  },
]

const pricingTitle = [
  { text: 'Wufoo vs Formester ', highlight: false },
  { text: 'pricing', highlight: false },
]
const pricing = [
  {
    name: 'Formester',
    us: true,
    plans: [
      { name: 'Free', monthly: '$0', yearly: '$0', entries: 'Unlimited' },
      { name: 'Personal', monthly: '$13', yearly: '$12', entries: 'Unlimited' },
      { name: 'Business', monthly: '$49', yearly: '$45', entries: 'Unlimited' },
    ],
  },
  {
    name: 'Wufoo',
    plans: [
      { name: 'Free', monthly: '$0', yearly: '$0', entries: '100' },
      { name: 'Starter', monthly: '$22', yearly: '$16.25', entries: '1,000' },
      { name: 'Professional', monthly: '$45', yearly: '$33.25', entries: '5,000' },
      { name: 'Advanced', monthly: '$113', yearly: '$83.25', entries: '25,000' },
      { name: 'Ultimate', monthly: '$286', yearly: '$210.25', entries: '200,000' },
    ],
  },
]

const integrationsTitle = [
  { text: 'Wufoo vs Formester ', highlight: false },
  { text: 'integrations', highlight: false },
]
const integrationsDescription =
  'On Wufoo, integrations start on the Starter plan. In Formester, many of them work on the Free plan.'
const integrationCards = [
  {
    tag: 'Free plan',
    title: 'Google Sheets',
    body: 'Add each new response to a spreadsheet. Free includes one connected sheet, and paid plans have no limit.',
    link: '/integrations/google-sheets/',
    linkText: 'Connect Google Sheets',
  },
  {
    tag: 'Free plan',
    title: 'Slack',
    body: 'Post a message in a channel when someone submits your form, so your team can reply sooner.',
    link: '/integrations/slack/',
    linkText: 'Connect Slack',
  },
  {
    tag: 'Free plan',
    title: 'Mailchimp',
    body: 'Add people who fill out your form to a Mailchimp list.',
    link: '/integrations/mailchimp/',
    linkText: 'Connect Mailchimp',
  },
  {
    tag: 'Free plan',
    title: 'Zapier',
    body: 'Send responses to thousands of other apps, including ones Formester doesn’t connect to directly.',
    link: '/integrations/zapier/',
    linkText: 'Connect Zapier',
  },
  {
    tag: 'Personal plan',
    title: 'HubSpot',
    body: 'Send new leads and their answers to your HubSpot CRM.',
    link: '/integrations/hubspot/',
    linkText: 'Connect HubSpot',
  },
  {
    tag: 'Business plan',
    title: 'Salesforce',
    body: 'Send form responses to Salesforce, so your sales team doesn’t have to type them in.',
    link: '/integrations/salesforce/',
    linkText: 'Connect Salesforce',
  },
]

const switchTitle = [
  { text: 'How to switch from ', highlight: false },
  { text: 'Wufoo', highlight: false },
]

const pickTitle = [
  { text: 'Should you ', highlight: false },
  { text: 'switch from Wufoo?', highlight: false },
]
const pickCards = [
  {
    title: 'Stay with Wufoo when',
    points: [
      'You take payments through Square, Braintree or USA ePay.',
      'You build custom reports from your entries every week.',
      'Your forms already work and you stay under the entry limit.',
    ],
  },
  {
    title: 'Switch to Formester when',
    us: true,
    points: [
      'You go over your entry limit, or your busy months are hard to predict.',
      'You want payments, file uploads and signatures without paying for a plan first.',
      'Someone has to approve each request, order or application.',
      'You need HIPAA with a signed BAA.',
    ],
  },
]

const testimonialsHeading = [
  { id: 1, text: 'What our users say ', highlight: false },
  { id: 2, text: 'about Formester', highlight: false },
]
// Verbatim excerpts, the same ones as on /google-forms-alternative/.
const testimonials = [
  {
    id: 1,
    name: 'Heléne Jordaan',
    position: 'Trustpilot review',
    comment: 'The free plan is the best out of all the options I’ve compared. The AI is also very helpful.',
  },
  {
    id: 2,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'The submission results page is nicely laid out as a table of entries … PDF and emailing options are solid and easy to use.',
  },
  {
    id: 3,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Their support is top notch. They reply quickly for any query and also help in technical queries and troubleshooting.',
  },
]

// The visible FAQ and the FAQPage JSON-LD both read from this list, so they always match.
const faqList = [
  {
    id: 1,
    header: 'What is Wufoo?',
    body: 'Wufoo is an online form builder for contact forms, registrations, surveys and orders. It started in 2006, and SurveyMonkey bought it in 2011. It has a Free plan and four paid plans, and each one limits how many entries you can collect in a month.',
  },
  {
    id: 2,
    header: 'What is the best free alternative to Wufoo?',
    body: 'If entry limits are your problem, choose one with unlimited responses on its free plan. Formester’s Free plan has unlimited forms, responses and fields, plus payments, file uploads and signatures. Google Forms is also free and works well for simple internal forms, but it has no built-in payments or signature field.',
  },
  {
    id: 3,
    header: 'What happens when you go over the Wufoo entry limit?',
    body: 'On a paid plan, Wufoo charges $0.05 for each entry over your monthly limit and adds it at the end of the billing period. On the Free plan, your forms are deactivated when they reach 100 entries.',
  },
  {
    id: 4,
    header: 'Can I import my Wufoo forms into Formester?',
    body: 'Not in one click. You can paste your questions into the AI form generator, or upload the form as a PDF, and it creates a new form for you. Export your past entries from Wufoo to CSV or Excel before you close your account.',
  },
  {
    id: 5,
    header: 'Does Wufoo have conditional logic?',
    body: 'Yes. Its Free plan allows up to three field or page rules per form, and rules that run after someone submits start on the Starter plan. Formester’s Free plan has no limit on rules that show or hide a field, with one condition each. Rules with AND/OR conditions or page skips need the Personal plan, $13 a month.',
  },
  {
    id: 6,
    header: 'Is Wufoo HIPAA compliant?',
    body: 'Wufoo doesn’t list HIPAA on any of its plans, so don’t collect patient information with it unless Wufoo confirms it in writing. Formester signs a Business Associate Agreement (BAA) on its Enterprise plan.',
    linkText: 'See HIPAA compliant forms',
    linkUrl: '/hipaa-compliant-form-builder/',
  },
  {
    id: 7,
    header: 'Is my data safe with Formester?',
    body: 'Your data is encrypted while it’s sent and while it’s stored. Formester follows GDPR, and our Data Processing Addendum says we can’t use your form data for advertising or to train AI models. We don’t have SOC 2 or ISO 27001 certification.',
    linkText: 'Read the security page',
    linkUrl: '/security/',
  },
  {
    id: 8,
    header: 'Is Formester really free?',
    body: 'Yes. The Free plan has unlimited forms and responses, and you don’t need a credit card. Free forms show a small Formester badge. You can remove it on the Personal plan, $13 a month or $12 a month billed yearly.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Try Formester free', type: 'Primary' }]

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
          { '@type': 'ListItem', position: 3, name: 'Wufoo Alternative', item: PAGE_URL },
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

<style src="../assets/css/pages/google-forms-alternative.global.css"></style>

<!-- Not scoped: HeroV2 and AlternatingRows render these pictures with v-html. -->
<style>
.wuf-hero-form .gfa-hero__col--formester {
  grid-column: 2 / 12;
  grid-row: 1;
  margin-top: 0;
}
.wuf-shot {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--gray-200);
  border-radius: var(--r-xl);
  box-shadow: 0 12px 40px rgba(15, 14, 26, 0.1);
}
.wuf-pic {
  max-width: 460px;
  margin: 0 auto;
  padding: 28px;
  font-size: 15px;
  line-height: 1.5;
  color: var(--gray-900, #101828);
  background: #fff;
  border: 1px solid var(--gray-200);
  border-radius: 14px;
  box-shadow: 0 12px 40px rgba(15, 14, 26, 0.1);
}
.wuf-pic p {
  margin: 0;
}
.wuf-pic__title {
  font-size: 18px;
  font-weight: 600;
}
.wuf-pic .wuf-pic__to {
  margin-bottom: 10px;
  font-size: 14px;
  color: var(--gray-500);
}
.wuf-pic__line,
.wuf-pic__input {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.wuf-pic__line {
  padding: 11px 0;
  border-bottom: 1px solid var(--gray-200);
}
.wuf-pic__line span:first-child {
  color: var(--gray-500);
}
.wuf-pic__line--total span {
  font-size: 18px;
  font-weight: 700;
}
.wuf-pic__line--total span:last-child {
  color: var(--violet-500);
}
.wuf-pic .wuf-pic__label {
  margin: 16px 0 6px;
  font-size: 14px;
  font-weight: 500;
}
.wuf-pic__input {
  padding: 10px 12px;
  border: 1px solid #d0d5dd;
  border-radius: 6px;
}
.wuf-pic__btn {
  display: inline-block;
  min-width: 108px;
  margin: 20px 8px 0 0;
  padding: 11px 24px;
  font-weight: 600;
  text-align: center;
  color: #fff;
  background: var(--violet-500);
  border-radius: 8px;
}
.wuf-pic__btn--yes {
  background: #067647;
}
.wuf-pic__btn--no {
  background: #dc2626;
}
#compare .gfa-table td {
  width: 34%;
}

/* These cells are short, so keep real tables on phones. The shared CSS turns each row into a card. */
@media (max-width: 720px) {
  :is(#compare, #pricing) .gfa-table {
    display: table;
    font-size: 14px;
    border: 1px solid var(--gray-200);
    border-radius: 12px;
  }
  :is(#compare, #pricing) .gfa-table thead {
    display: table-header-group;
  }
  :is(#compare, #pricing) .gfa-table tbody {
    display: table-row-group;
  }
  :is(#compare, #pricing) .gfa-table tr {
    display: table-row;
  }
  :is(#compare, #pricing) .gfa-table :is(th, td) {
    display: table-cell;
    width: auto;
    padding: 10px 8px;
    text-align: left;
    border-bottom: 1px solid var(--gray-200);
  }
  :is(#compare, #pricing) .gfa-table td::before {
    content: none;
  }
}
</style>
