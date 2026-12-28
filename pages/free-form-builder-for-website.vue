<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Free forever · No credit card · Unlimited forms and responses"
      :mockupHtml="heroMockupHtml"
      class="page-component-item"
    />

    <TrustSeals showTrustBadges class="page-component-item" />

    <StickyStepsSection
      id="how-it-works"
      badge="How it works"
      heading="How to add a form to your website"
      description="No plugin to configure and no server to run. Formester hosts the form, and your site shows it wherever you paste the code."
      :buttons="startButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <CardGrid
      id="platforms"
      eyebrow="Works where your site lives"
      description="If your site builder lets you add an HTML or embed block, the form works there. WordPress and Shopify also have a Formester plugin and app."
      columns="4"
      :title="platformsTitle"
      :cards="platformCards"
      class="page-component-item"
    />

    <CardGrid
      id="embed-modes"
      eyebrow="Six embed modes, all free"
      description="A contact form belongs in the page. A newsletter signup can wait for someone to scroll. Pick how the form appears, then style the button and the form to match your site."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="modesTitle"
      :cards="modeCards"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Free plans, side by side"
      description="The free plans people usually weigh up before putting a form on their website."
      colUs="Formester Free"
      colThem="Google Forms"
      colThem2="Jotform Free"
      :title="compareTitle"
      :rows="compareRows"
      class="page-component-item"
    />

    <CardGrid
      id="templates"
      eyebrow="Templates"
      description="Start from a form that already has the right fields, then change anything in the drag-and-drop builder. Or describe the form and let the AI form generator build it."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <p class="ffb-more">
      Browse all <NuxtLink to="/templates/">form templates</NuxtLink>, or build one from a sentence with the
      <NuxtLink to="/ai-form-generator/">AI form generator</NuxtLink>.
    </p>

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Free forever"
      heading="Put a form on your website today"
      description="Build it, copy the code, and paste it in. Most people have a working form on their site in a few minutes."
      :buttons="startButtons"
      trustText="No credit card · Unlimited forms and responses"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const PAGE_URL = 'https://formester.com/free-form-builder-for-website/'
const META_TITLE = 'Free Form Builder for Website: Embed on Any Site | Formester'
const META_DESCRIPTION =
  'Build a form for your website for free and embed it on WordPress, Wix, Webflow, Squarespace, Shopify, or plain HTML. Unlimited forms and responses, no card.'

const VIOLET = '#6434d0'
const INK = '#101828'
const SOFT = '#697586'
const LINE = '#eaecf0'

// ---------- Small HTML builders for the mockups ----------
const pill = (text, fg = VIOLET, bg = '#f0ebfa') =>
  `<span style='display:inline-block;font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const field = (label, tall = false) =>
  `<div style='display:flex;flex-direction:column;gap:4px;'><span style='font-size:11px;font-weight:500;color:#344054;'>${label}</span><span style='display:block;height:${tall ? 48 : 28}px;border:1px solid #d0d5dd;border-radius:7px;background:#fff;'></span></div>`
const submit = (text) =>
  `<span style='display:block;text-align:center;font-size:12px;font-weight:600;color:#fff;background:${VIOLET};border-radius:8px;padding:8px 0;'>${text}</span>`
const stepCard = (inner) =>
  `<div style='margin-top:16px;background:#fff;border:1px solid ${LINE};border-radius:12px;padding:14px;box-shadow:0 1px 2px rgba(16,24,40,.05);display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const code = (lines) =>
  `<pre style='margin:0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:1.6;color:#d0d5dd;background:#101828;border-radius:10px;padding:12px 14px;white-space:pre-wrap;word-break:break-all;'>${lines}</pre>`
const tag = (t) => `<span style='color:#f97066;'>${t}</span>`
const attr = (a, v) => ` <span style='color:#b692f6;'>${a}</span>=<span style='color:#75e0a7;'>"${v}"</span>`

// ---------- Hero ----------
const heroBadge = { text: 'Free plan', tag: 'Embed forms', link: null }
const heroTitle = [
  { text: 'Free form builder ', highlight: false, color: '#475467', bold: false },
  { text: 'for your website', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Build a form, copy one snippet, and paste it into your site. It works on WordPress, Wix, Webflow, Squarespace, Shopify, or plain HTML. The free plan has no cap on forms or responses, and takes Stripe and PayPal payments.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Start free', type: 'Primary', showArrow: true },
  { link: '#embed-modes', text: 'See the embed modes', type: 'Secondary', showArrow: false },
]

const bar = (w, h = 8, c = '#eaecf0') =>
  `<span style='display:block;width:${w};height:${h}px;border-radius:4px;background:${c};'></span>`
const heroMockupHtml = `<div style='max-width:520px;margin:0 auto;text-align:left;'>
<div style='background:#fff;border:1px solid ${LINE};border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'>
  <div style='display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid ${LINE};'>
    <span style='width:9px;height:9px;border-radius:50%;background:#f97066;'></span><span style='width:9px;height:9px;border-radius:50%;background:#fdb022;'></span><span style='width:9px;height:9px;border-radius:50%;background:#32d583;'></span>
    <span style='margin-left:10px;flex:1;font-size:11px;color:${SOFT};background:#fff;border:1px solid ${LINE};border-radius:6px;padding:4px 10px;'>yourstudio.com/contact</span>
  </div>
  <div style='display:flex;justify-content:space-between;align-items:center;padding:12px 18px;border-bottom:1px solid #f2f4f7;'>
    <span style='font-size:13px;font-weight:700;color:${INK};'>Linden Studio</span>
    <span style='display:flex;gap:14px;font-size:11px;color:${SOFT};'><span>Work</span><span>About</span><span style='color:${INK};font-weight:600;'>Contact</span></span>
  </div>
  <div style='display:grid;grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);gap:18px;padding:20px 18px 22px;'>
    <div style='display:flex;flex-direction:column;gap:8px;'>
      <span style='font-size:17px;font-weight:700;color:${INK};line-height:1.25;'>Tell us about your project</span>
      <span style='font-size:11px;color:${SOFT};line-height:1.5;'>We reply within one business day.</span>
      <div style='display:flex;flex-direction:column;gap:6px;margin-top:6px;'>${bar('90%')}${bar('75%')}${bar('82%')}</div>
    </div>
    <div style='border:1px solid ${LINE};border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:9px;background:#fff;'>
      ${field('Name')}${field('Email')}${field('Budget')}${field('What do you need?', true)}${submit('Send')}
      <span style='text-align:center;font-size:9px;color:#98a2b3;'>Powered by Formester</span>
    </div>
  </div>
</div>
<div style='margin:-18px 18px 0 auto;max-width:340px;position:relative;'>${code(
  `&lt;${tag('script')}${attr('src', '…/widget/standard.js')}&gt;&lt;/${tag('script')}&gt;\n&lt;${tag('formester-standard-form')}${attr('url', '…')}&gt;\n&lt;/${tag('formester-standard-form')}&gt;`,
)}</div>
</div>`

// ---------- How it works ----------
const startButtons = [{ link: SIGN_UP_URL, text: 'Start free', type: 'Primary', showArrow: true }]
const howSteps = [
  {
    title: 'Build the form',
    description:
      'Drag in the fields you need, start from a template, or describe the form in a sentence and let AI build it. File uploads, signatures, ratings, and payment fields are all on the free plan.',
    rawHtml: stepCard(
      `<div style='display:flex;flex-wrap:wrap;gap:6px;'>${pill('Short text')}${pill('Email')}${pill('File upload')}${pill('Signature')}${pill('Payment')}${pill('Rating')}</div>`,
    ),
  },
  {
    title: 'Choose how it appears',
    description:
      'Open Share, then Embed, and pick one of six modes: in the page, a popup, a sidebar, a side tab, a popover, or full screen. The preview shows the form on a sample page as you change the settings.',
    rawHtml: stepCard(
      `<div style='display:flex;flex-wrap:wrap;gap:6px;'>${pill('Standard', '#fff', VIOLET)}${pill('Popup')}${pill('Sidebar')}${pill('Side tab')}${pill('Popover')}${pill('Full screen')}</div>`,
    ),
  },
  {
    title: 'Paste the code into your site',
    description:
      'Copy the snippet and paste it into an HTML or embed block on your site. It loads the form from Formester, so there is nothing to host or update. Change the form later and your site shows the new version.',
    rawHtml: stepCard(
      code(
        `&lt;${tag('script')}${attr('src', 'https://app.formester.com/widget/standard.js')}${attr('type', 'module')}&gt;&lt;/${tag('script')}&gt;\n&lt;${tag('formester-standard-form')}${attr('url', '…')}&gt;&lt;/${tag('formester-standard-form')}&gt;`,
      ),
    ),
  },
  {
    title: 'Get every response',
    description:
      'Each submission lands in your Formester dashboard and in your inbox. Send it on to Google Sheets, Slack, Notion, Mailchimp, or Zapier, all on the free plan.',
    rawHtml: stepCard(
      `<div style='display:flex;justify-content:space-between;font-size:11px;color:${SOFT};'><span>New submission · Contact form</span><span>2 min ago</span></div><div style='font-size:13px;font-weight:600;color:${INK};'>Maya Patel wants a website refresh</div><div style='display:flex;flex-wrap:wrap;gap:6px;'>${pill('Email', '#175cd3', '#eff8ff')}${pill('Google Sheets', '#027a48', '#ecfdf3')}${pill('Slack', '#b54708', '#fffaeb')}</div>`,
    ),
  },
]

// ---------- Platforms ----------
const platformsTitle = [
  { text: 'Add a form to ', highlight: false, color: '#475467', bold: false },
  { text: 'any website builder', highlight: true, color: '#475467', bold: false },
]
const logo = (src, alt) =>
  `<img src='${src}' alt='${alt}' width='28' height='28' loading='lazy' style='display:block;'>`
const letterLogo = (letter, bg = INK) =>
  `<span style='display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:7px;background:${bg};color:#fff;font-size:14px;font-weight:700;'>${letter}</span>`
const platformCards = [
  {
    icon: logo('/integrations/wordpress.svg', 'WordPress'),
    title: 'WordPress',
    body: 'Install the Formester plugin, or paste the code into a Custom HTML block.',
    link: '/plugins/wordpress/',
    linkText: 'WordPress forms',
  },
  {
    icon: logo('/integrations/wix.svg', 'Wix'),
    title: 'Wix',
    body: 'Add an Embed Code element to the page and paste the code into it.',
    link: '/plugins/wix-forms/',
    linkText: 'Wix forms',
  },
  {
    icon: logo('/integrations/webflow.svg', 'Webflow'),
    title: 'Webflow',
    body: 'Drop an Embed element onto the page and paste the code into its settings.',
    link: '/plugins/webflow/',
    linkText: 'Webflow forms',
  },
  {
    icon: logo('/integrations/shopify.svg', 'Shopify'),
    title: 'Shopify',
    body: 'Install Formester from the Shopify App Store, then add the form to any page.',
    link: '/plugins/shopify-form-builder/',
    linkText: 'Shopify forms',
  },
  {
    icon: letterLogo('S'),
    title: 'Squarespace',
    body: 'Add a Code block where the form should go and paste the code into it.',
  },
  {
    icon: logo('/integrations/canva.svg', 'Canva'),
    title: 'Canva websites',
    body: 'Paste the form link into an embed on your Canva site design.',
    link: '/plugins/canva-form-builder/',
    linkText: 'Canva forms',
  },
  {
    icon: logo('/icons/notion.svg', 'Notion'),
    title: 'Notion',
    body: 'Paste the form link into a Notion page and choose Embed.',
  },
  {
    icon: letterLogo('&lt;/&gt;', VIOLET),
    title: 'Plain HTML',
    body: 'Paste the code anywhere inside the body of your page. No build step needed.',
    link: '/features/embed-forms/',
    linkText: 'Embed code details',
  },
]

// ---------- Embed modes ----------
const modesTitle = [
  { text: 'Show the form ', highlight: false, color: '#475467', bold: false },
  { text: 'the way the page needs', highlight: true, color: '#475467', bold: false },
]
const miniForm = (style = '') =>
  `<div style='position:absolute;${style}background:#fff;border:1px solid ${LINE};border-radius:8px;box-shadow:0 6px 16px rgba(16,24,40,.12);padding:8px;display:flex;flex-direction:column;gap:5px;'>${bar('60%', 5, '#d0d5dd')}${bar('100%', 10, '#f2f4f7')}${bar('100%', 10, '#f2f4f7')}${bar('100%', 10, VIOLET)}</div>`
const pageLines = `<div style='position:absolute;left:12px;top:30px;width:48%;display:flex;flex-direction:column;gap:6px;'>${bar('80%', 7)}${bar('100%', 5, '#f2f4f7')}${bar('92%', 5, '#f2f4f7')}${bar('70%', 5, '#f2f4f7')}</div>`
const frame = (inner, withLines = true) =>
  `<div style='position:relative;height:140px;background:#fff;border:1px solid ${LINE};border-radius:10px;overflow:hidden;'><div style='display:flex;gap:4px;padding:7px 9px;border-bottom:1px solid #f2f4f7;'><span style='width:6px;height:6px;border-radius:50%;background:#e4e7ec;'></span><span style='width:6px;height:6px;border-radius:50%;background:#e4e7ec;'></span><span style='width:6px;height:6px;border-radius:50%;background:#e4e7ec;'></span></div>${withLines ? pageLines : ''}${inner}</div>`
const overlay = `<div style='position:absolute;inset:0;background:rgba(16,24,40,.28);'></div>`
const modeCards = [
  {
    title: 'Standard',
    body: 'The form sits in the page like any other section. Turn on auto height and it grows with the form, so there is no inner scrollbar.',
    mockHtml: frame(miniForm('right:12px;top:30px;width:38%;box-shadow:none;')),
  },
  {
    title: 'Popup',
    body: 'A button opens the form over the page. Blur the background, set the size, or open it when someone is about to leave the page.',
    mockHtml: frame(`${overlay}${miniForm('left:50%;top:50%;transform:translate(-50%,-42%);width:46%;')}`),
  },
  {
    title: 'Sidebar',
    body: 'The form slides in from the left or right edge and the page stays in view behind it. Good for quote requests on a pricing page.',
    mockHtml: frame(
      `${overlay}<div style='position:absolute;right:0;top:0;bottom:0;width:42%;background:#fff;border-left:1px solid ${LINE};padding:30px 9px 9px;display:flex;flex-direction:column;gap:6px;'>${bar('60%', 5, '#d0d5dd')}${bar('100%', 10, '#f2f4f7')}${bar('100%', 10, '#f2f4f7')}${bar('100%', 10, '#f2f4f7')}${bar('100%', 10, VIOLET)}</div>`,
    ),
  },
  {
    title: 'Side tab',
    body: 'A small tab stays on the edge of every page and opens the form when clicked. A common home for feedback and support forms.',
    mockHtml: frame(
      `<div style='position:absolute;right:0;top:50%;transform:translateY(-30%);background:${VIOLET};color:#fff;font-size:9px;font-weight:600;padding:8px 4px;border-radius:6px 0 0 6px;writing-mode:vertical-rl;'>Feedback</div>`,
    ),
  },
  {
    title: 'Popover',
    body: 'A round button floats in the corner and opens a compact form above it, like a chat widget. It stays out of the way until someone needs it.',
    mockHtml: frame(
      `${miniForm('right:12px;bottom:46px;width:40%;')}<span style='position:absolute;right:12px;bottom:10px;width:28px;height:28px;border-radius:50%;background:${VIOLET};box-shadow:0 4px 10px rgba(100,52,208,.35);'></span>`,
    ),
  },
  {
    title: 'Full screen',
    body: 'The form takes over the whole window when the button is clicked. Best for longer forms like applications and onboarding.',
    mockHtml: frame(miniForm('left:12%;right:12%;top:30px;bottom:12px;box-shadow:none;border:none;gap:8px;'), false),
  },
]

// ---------- Comparison ----------
const compareTitle = [
  { text: 'How the free plan ', highlight: false, color: '#475467', bold: false },
  { text: 'compares', highlight: true, color: '#475467', bold: false },
]
const compareRows = [
  { feature: 'Forms', us: 'Unlimited', them: 'Unlimited', them2: '5' },
  { feature: 'Responses', us: 'Unlimited', them: 'Unlimited', them2: '100 a month' },
  {
    feature: 'Ways to embed on your site',
    us: '6 modes',
    them: 'Inline frame only',
    them2: 'Several, including lightbox',
  },
  { feature: 'Match your site’s colors and fonts', us: 'Yes', them: 'Limited themes', them2: 'Yes' },
  { feature: 'Collect payments', us: 'Stripe, PayPal and Authorize.Net', them: 'No', them2: '10 payments a month' },
  {
    feature: 'File uploads',
    us: '100 MB storage',
    them: 'Respondents must sign in to Google',
    them2: '100 MB storage',
  },
  {
    feature: 'Spam protection',
    us: 'reCAPTCHA and Cloudflare Turnstile',
    them: 'No setting to add one',
    them2: 'CAPTCHA field',
  },
]

// ---------- Templates ----------
const templatesTitle = [
  { text: 'Forms people put ', highlight: false, color: '#475467', bold: false },
  { text: 'on their websites', highlight: true, color: '#475467', bold: false },
]
const fieldsMock = (items) =>
  `<div style='display:flex;flex-wrap:wrap;gap:6px;'>${items.map((i) => pill(i)).join('')}</div>`
const templateCards = [
  {
    tag: 'Contact',
    tagColor: 'violet',
    title: 'Contact form',
    body: 'Name, email, and message, with an email to you on every submission. Add a reason dropdown to send sales and support questions to different inboxes.',
    mockHtml: fieldsMock(['Name', 'Email', 'Reason', 'Message']),
    link: '/templates/contact-form-template-1660/',
    linkText: 'Contact form template',
  },
  {
    tag: 'Sales',
    tagColor: 'green',
    title: 'Lead generation form',
    body: 'Capture company size, budget, and timeline so you know who to call first. Send each lead to Google Sheets or your CRM through Zapier.',
    mockHtml: fieldsMock(['Company', 'Team size', 'Budget', 'Timeline']),
    link: '/templates/lead-generation-form-700/',
    linkText: 'Lead form template',
  },
  {
    tag: 'Services',
    tagColor: 'blue',
    title: 'Quote request form',
    body: 'Ask for the details you need to price the job, with photo uploads, before anyone gets on a call.',
    mockHtml: fieldsMock(['Service', 'Address', 'Photos', 'Preferred date']),
    link: '/templates/cleaning-quote-form-88504/',
    linkText: 'Quote form template',
  },
  {
    tag: 'Bookings',
    tagColor: 'amber',
    title: 'Appointment request form',
    body: 'Let visitors ask for a time that suits them, and confirm by email. Works well as a popup on a services page.',
    mockHtml: fieldsMock(['Service', 'Preferred date', 'Time', 'Phone']),
    link: '/templates/appointment-request-form-13454/',
    linkText: 'Appointment form template',
  },
  {
    tag: 'Email list',
    tagColor: 'rose',
    title: 'Newsletter signup',
    body: 'A short signup form that adds each subscriber to Mailchimp. Try it as a popover so it sits quietly on every page.',
    mockHtml: fieldsMock(['First name', 'Email', 'Interests']),
    link: '/templates/newsletter-signup-27615/',
    linkText: 'Newsletter template',
  },
  {
    tag: 'Feedback',
    tagColor: 'blue',
    title: 'Customer feedback form',
    body: 'Ratings and open questions about a purchase or visit. Put it in a side tab so customers can find it on any page.',
    mockHtml: fieldsMock(['Rating', 'What went well', 'What to improve']),
    link: '/templates/customer-feedback-form-31840/',
    linkText: 'Feedback form template',
  },
]

// ---------- FAQ ----------
const faqTitle = [{ text: 'Questions about website forms', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Is there a free form builder for websites with no response limit?',
    body: 'Yes. Formester’s free plan has unlimited forms, unlimited responses, and unlimited fields per form, with no time limit and no credit card. The limits that do apply on Free are 100 MB of file upload storage, one Google Sheets connection, one webhook, and 100 workflow runs a month.',
  },
  {
    id: 2,
    header: 'How do I add a form to my website without coding?',
    body: 'Build the form in Formester, open Share, then Embed, and copy the snippet. Paste it into the HTML or embed block your site builder provides: a Custom HTML block in WordPress, an Embed Code element in Wix, an Embed element in Webflow, or a Code block in Squarespace. You don’t need to edit the snippet.',
  },
  {
    id: 3,
    header: 'Does it work with WordPress, Wix, Squarespace, Webflow, and Shopify?',
    body: 'Yes. Any site that lets you add HTML can show a Formester form. WordPress also has a Formester plugin, and Shopify stores can install Formester from the Shopify App Store. Canva websites and Notion pages can embed the form link.',
  },
  {
    id: 4,
    header: 'Will the form show Formester branding?',
    body: 'Yes, a small “Powered by Formester” line shows on forms on the free plan. The Personal plan, from $12 a month billed yearly, removes it from every form and embed mode.',
  },
  {
    id: 5,
    header: 'What isn’t included in the free plan?',
    body: 'Advanced conditional logic such as AND/OR rules and page skips, removing Formester branding, connecting Google Tag Manager or GA4, and editing meta tags need the Personal plan. A custom domain, appointment scheduling, PDF documents from submissions, and team workspaces need the Business plan. Everything else on this page is free.',
  },
  {
    id: 6,
    header: 'Where do the responses go?',
    body: 'Every response is saved in your Formester dashboard, and you get an email for each one. On the free plan you can also send responses to one Google Sheet, Slack, Notion, Mailchimp, Discord, or any app Zapier connects to.',
  },
  {
    id: 7,
    header: 'Can I take payments through a form on my website for free?',
    body: 'Yes. Connect Stripe, PayPal, or Authorize.Net and add a payment field. Payment collection is on the free plan, and the money goes to your own processor account.',
  },
  {
    id: 8,
    header: 'Will the form clash with my site’s design or slow it down?',
    body: 'The form loads as its own element, so your site’s CSS doesn’t change it and its styles don’t leak into your page. Set its colors, fonts, and buttons in the Formester theme editor to match your site. The script loads the form from Formester, so it adds no plugins or database to your site.',
  },
  {
    id: 9,
    header: 'Do the forms work on phones?',
    body: 'Yes. Every embed mode adjusts to the screen it’s shown on, including the popup, sidebar, and full screen modes.',
  },
  {
    id: 10,
    header: 'How do I keep spam out of my website form?',
    body: 'Spam filtering is on by default. You can also turn on Google reCAPTCHA or Cloudflare Turnstile on the free plan. Paid plans add AI spam detection.',
  },
]

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
      { '@type': 'ListItem', position: 2, name: 'Free Form Builder for Website', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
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

<style scoped>
.ffb-more {
  padding: 0 var(--space-6, 24px) var(--space-10, 40px);
  text-align: center;
  font-size: 15px;
  color: #475467;
}
.ffb-more a {
  color: #6434d0;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
</style>
