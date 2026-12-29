<template>
  <div class="if-page">
    <AiHero
      type="Form"
      buttonText="Create my form"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${USER_COUNT} users worldwide`" showTrustBadges class="page-component-item" />

    <CardGrid
      id="templates"
      eyebrow="Templates"
      description="Pick the one closest to what people write to you about, then change the questions, colors, and logo."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      See all <NuxtLink to="/templates/categories/contact-forms/">contact form templates</NuxtLink>, or look at
      <NuxtLink to="/blog/contact-form-design-tips-best-practices-and-examples/">contact form examples</NuxtLink> for
      design ideas.
    </p>

    <StickyStepsSection
      id="how-it-works"
      badge="How it works"
      heading="How to create a contact form for your website"
      description="Start with the box at the top of this page or with a template. Then set up who gets the responses and add the form to your site."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <CardGrid
      id="websites"
      eyebrow="Works with your website"
      description="Copy the code from the Embed tab and paste it into your page. The form adjusts to phones and computers."
      columns="3"
      :title="websitesTitle"
      :cards="websiteCards"
      class="page-component-item"
    />
    <p class="if-note">
      Do you write your own HTML? Compare the other ways to
      <NuxtLink to="/blog/how-to-create-a-contact-form/">create a contact form</NuxtLink>.
    </p>

    <AlternatingRows
      id="responses"
      eyebrow="After someone writes to you"
      background="var(--gray-25, #fcfcfd)"
      :title="responsesTitle"
      :rows="responsesRows"
      class="page-component-item"
    />
    <p class="if-note cfg-note">
      On the Business plan, you can also send
      <a href="/integrations/asana/#capabilities">project requests to Asana</a> as new tasks.
    </p>

    <ComparisonTable
      id="compare"
      eyebrow="Compare"
      colThem="Jotform"
      colThem2="Contact Form 7"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      See the full comparison of <NuxtLink to="/jotform-alternative/">Formester and Jotform</NuxtLink>, or compare
      <NuxtLink to="/blog/best-contact-form-plugins-for-wordpress/">contact form plugins for WordPress</NuxtLink>.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Free to start"
      heading="Add a contact form to your website today"
      description="Create your form for free, choose who gets the responses, and paste it into your page."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const PAGE_URL = 'https://formester.com/contact-form-generator/'
const META_TITLE = 'Free Online Contact Form Generator for Websites | Formester'
const META_DESCRIPTION =
  'Create an online contact form for your website for free. Describe what you need, choose who gets each response, and add it to WordPress, Wix, or any site.'
const DATE_MODIFIED = '2026-12-29'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const IMAGE_BASE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]
const image = (file, width, height, alt, className = 'if-shot') =>
  `<img src='${IMAGE_BASE}${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='${className}' />`

const heroTitle = [
  { text: 'Create an online ', highlight: false, color: '#000000', bold: false },
  { text: 'contact form', highlight: true, color: '#000000', bold: false },
  { text: ' for your website', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Say what people contact you about, and AI builds the form. Add it to your website for free, and get an email when someone writes to you.'
const heroPlaceholder =
  'Describe your contact form. Example: A contact form for a plumbing company. Ask for a name, phone number, address, and what needs fixing.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Business website',
    text: 'Create a contact form for a small business website. Ask for name, email, and phone number (optional). Add a question for the topic with Sales, Support, and Something else. End with a message box and a button that says Send message.',
  },
  {
    id: 2,
    label: 'Quote request',
    text: 'Create a quote request form for a home renovation company. Ask for name, email, phone number, the service needed, a budget range, and when the work should start. Add a box for project details and a file upload for photos.',
  },
  {
    id: 3,
    label: 'Customer support',
    text: 'Create a support contact form for an online shop. Ask for name, email, order number, and the type of problem: Delivery, Return, Damaged item, or Something else. Add a message box and a file upload for photos.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Free plan' },
  { id: 2, text: 'No credit card' },
  { id: 3, text: 'No coding' },
]

const templatesTitle = plain('Free contact forms for your website')
const template = (title, body, slug, file, height, alt) => ({
  title,
  body,
  mockHtml: image(file, 1600, height, alt, 'cfg-form'),
  link: `/templates/${slug}/`,
  linkText: 'View template',
})
const templateCards = [
  template(
    'Simple contact form',
    'For any website where one person reads the responses.',
    'contact-form-template-1660',
    '698042a27e8319c3_simple-contact-form',
    1300,
    'Simple contact form with name, email, phone, a question, and a box for details',
  ),
  template(
    'Contact form with topics',
    'For teams that answer sales, support, and press questions.',
    'contact-form',
    'ec90f31e48f9eee7_contact-form-with-topics',
    1302,
    'Contact form with a topic list, so the right person reads the response',
  ),
  template(
    'Inquiry form',
    'For businesses with several departments or branches.',
    'inquiry-form',
    '4149e7e78acc3602_inquiry-form-by-department',
    1318,
    'Inquiry form where the visitor picks a department and a branch',
  ),
  template(
    'Quote request form',
    'For services where the price depends on the job.',
    'quote-form',
    '0b4f6fa6f6808fae_quote-request-form',
    1368,
    'Quote request form with the service, budget, timing, and project details',
  ),
  template(
    'Call back form',
    'For visitors who would rather talk on the phone.',
    'call-back-form-template',
    '862940cce2646a4a_callback-request-form',
    1076,
    'Call back form with a phone number, a date, and a time to call',
  ),
  template(
    'Support form',
    'For product problems, with room for a photo.',
    'technical-support-form-3069',
    'c0b542378806f771_support-contact-form',
    1450,
    'Technical support form with the product, the version, the problem, and a photo',
  ),
]

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Create a free contact form', type: 'Primary' }]
// Real screenshots from the Formester app (demo data).
const howSteps = [
  {
    id: 1,
    title: 'Check the questions',
    description:
      'Name, email, and message are enough for most websites. Add a topic question if different people reply to sales and support.',
    rawHtml: image(
      'c533c5f4d2f661a6_step-1-questions',
      1300,
      760,
      'A contact form in the Formester builder, with the settings for the topic question open',
    ),
  },
  {
    id: 2,
    title: 'Choose who gets the responses',
    description:
      'You get an email for each new response. To send it to teammates too, open Automate, then Email Notifications, and add their addresses.',
    rawHtml: image(
      '52599de590344ea1_step-2-emails',
      1300,
      400,
      'Email Notifications in Formester with one person who gets every response right away',
    ),
  },
  {
    id: 3,
    title: 'Write an automatic reply',
    description:
      'An autoresponder tells people that you got their message and when you’ll reply. It’s sent from your own email account, so connect that first.',
    rawHtml: image(
      '3f9142df199bd5bf_step-3-reply',
      1300,
      1009,
      'An autoresponder in Formester that thanks the visitor and says they will get a reply within one business day',
    ),
  },
  {
    id: 4,
    title: 'Add it to your website',
    description:
      'Publish the form and open the Embed tab. Show it on the page, or as a popup or sidebar, then click View code and copy it.',
    rawHtml: image(
      'cbc1fcf1adc41f8b_step-4-embed',
      1300,
      760,
      'The Embed tab in Formester with a preview of the contact form and a list of website builders',
    ),
  },
]

const websitesTitle = plain('Add a contact form to any website')
const websiteCards = [
  {
    title: 'WordPress',
    body: 'Install the Formester plugin, or paste the code into a page.',
    link: '/blog/how-to-add-a-wordpress-contact-form-without-a-plugin/',
    linkText: 'WordPress guide',
  },
  {
    title: 'Wix',
    body: 'Use the Formester app for Wix, or paste the code.',
    link: '/blog/how-to-embed-online-forms-in-wix-website/',
    linkText: 'Wix guide',
  },
  {
    title: 'Shopify',
    body: 'Paste the code into a Custom Liquid section of your store.',
    link: '/blog/how-to-add-custom-forms-in-shopify/',
    linkText: 'Shopify guide',
  },
  {
    title: 'Webflow',
    body: 'Drag an Embed element onto the page and paste the code.',
    link: '/blog/how-to-add-a-form-to-webflow/',
    linkText: 'Webflow guide',
  },
  {
    title: 'Canva',
    body: 'Choose Embed under Elements and paste the code.',
    link: '/blog/how-to-add-a-contact-us-form-to-canva-website/',
    linkText: 'Canva guide',
  },
  {
    title: 'Any other website',
    body: 'Paste the code anywhere your website accepts HTML, or share a link to the form.',
    link: '/features/embed-forms/',
    linkText: 'See the ways to embed a form',
  },
]

const responsesTitle = plain('Keep every response in one place')
const responsesRows = [
  {
    title: 'Find any response later',
    body: 'Emails get buried. Formester also saves each response in a table, so your whole team can see who wrote and what they asked.',
    bullets: [
      { text: 'Search for a name, or filter by topic.' },
      { text: 'Download the list as a CSV file.' },
      { text: 'Turn on reCAPTCHA or Cloudflare Turnstile to block spam, on the free plan too.' },
    ],
    link: '/features/spam-protection/',
    linkText: 'See how to block spam',
    mediaHtml: image(
      'a32d9a98aef9b6f9_results',
      1300,
      450,
      'Responses to a contact form in Formester, with the name, email, topic, and message in each row',
    ),
  },
  {
    title: 'Send responses to the tools you use',
    body: 'Connect the form once, and each new response is added for you. You don’t have to copy names and email addresses by hand.',
    bullets: [
      { text: 'Google Sheets, Slack, Notion, and Mailchimp work on the free plan.' },
      { text: 'HubSpot is included in the paid plans.' },
      { text: 'Use Zapier to connect other apps.' },
    ],
    link: '/blog/how-to-send-contact-form-data-to-google-sheets-free/',
    linkText: 'Send responses to Google Sheets',
    mediaHtml: image(
      '20443b22c6b5f96e_integrations',
      1300,
      760,
      'The Integrations tab in Formester with Airtable, Asana, Google Drive, Google Sheets, and HubSpot',
    ),
  },
]

const compareTitle = plain('Formester, Jotform, or Contact Form 7?')
const compareDescription =
  'Jotform has a free plan with monthly limits. Contact Form 7 is a free plugin if your website runs on WordPress.'
const compareRows = [
  {
    feature: 'Where it works',
    us: 'Any website, or as a link',
    them: 'Any website, or as a link',
    them2: 'WordPress websites',
  },
  {
    feature: 'Forms on the free plan',
    us: 'Unlimited',
    them: '5',
    them2: 'No plans, the plugin is free',
  },
  {
    feature: 'Responses on the free plan',
    us: 'Unlimited',
    them: '100 a month',
    them2: 'Sent to your email',
  },
  {
    feature: 'Automatic reply',
    us: 'Your own message',
    them: 'Your own message',
    them2: 'Your own message',
  },
  {
    feature: 'Where responses are saved',
    us: 'A table you can search and filter',
    them: 'In your account, up to 500 on the free plan',
    them2: 'Needs another plugin, such as Flamingo',
  },
]

const testimonialsHeading = plain('What people say about Formester')
const testimonials = [
  {
    id: 1,
    name: 'Mark J.',
    position: 'Webmaster, small business (G2 review)',
    comment:
      'Formester is a single, drop-in, full-service form-to-email solution that provides all the functions my website requires.',
  },
  {
    id: 2,
    name: 'Dr. Michele Ross',
    position: 'Founder, Infused Health',
    comment:
      'I’ve already replaced Paperform form embeds & popups on my sites & my husband’s websites with Formester forms',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'I finally found Formester, and I’m glad I did. In terms of form layout and flexibility, Formester was better than all of them.',
  },
]

const faqTitle = plain('Online contact form questions')
const faqList = [
  {
    id: 1,
    header: 'What is an online contact form?',
    body: 'An online contact form is a short form on your website that lets people send you a message. You don’t have to show your email address, and you choose what they need to tell you.',
  },
  {
    id: 2,
    header: 'Is Formester’s contact form generator free?',
    body: 'Yes. Formester’s free plan includes unlimited forms, unlimited responses, email notifications, and the AI form creator. Free forms show a small Made with Formester badge, which you can remove on a paid plan.',
  },
  {
    id: 3,
    header: 'Can I create a website contact form without coding?',
    body: 'Yes. Describe the form or pick a template in Formester, then change it by clicking on the questions. To add it to your website, you copy one piece of code and paste it into your page.',
  },
  {
    id: 4,
    header: 'Where do responses to my Formester contact form go?',
    body: 'Formester emails you each new response and saves it in your results. You can add more people to the emails, or send responses to Google Sheets, Slack, and other tools.',
  },
  {
    id: 5,
    header: 'How do I stop spam on my contact form?',
    body: 'Add reCAPTCHA or Cloudflare Turnstile to your Formester form. Both are on the free plan. Paid plans also have AI spam protection, which checks what the message says.',
  },
  {
    id: 6,
    header: 'Can people attach a file to a Formester contact form?',
    body: 'Yes. Add a File Upload question for photos, screenshots, or documents. The free plan includes 100 MB of file storage.',
  },
  {
    id: 7,
    header: 'Can I use a contact form without a website?',
    body: 'Yes. Every Formester form has its own link and QR code. Put the link in your email signature or social media profile, and print the QR code on a poster or a business card.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Create a free contact form', type: 'Primary', showArrow: true }]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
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
    name: 'Formester Contact Form Generator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
      { '@type': 'ListItem', position: 2, name: 'Contact Form Generator', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped src="../assets/css/pages/intake-form.css"></style>
<style scoped>
/* Same height for every form picture, whatever the length of the form. */
.if-page :deep(.cfg-form) {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 5 / 4;
  object-fit: cover;
  object-position: top;
  border-radius: 12px;
}
.cfg-note {
  max-width: none;
  background: var(--gray-25, #fcfcfd);
}
</style>
