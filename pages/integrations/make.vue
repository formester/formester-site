<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="✓ 3,500+ apps · ✓ No code · ✓ No webhook URL to copy"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      :mockupHtml="c0_mockupHtml"
      layout="split"
      :title="c0_title"
      :buttons="c0_buttons"
      :badge="c0_badge"
      :tabCardContent="c0_tabCardContent"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Trusted by ${TEAM_COUNT} teams worldwide`"
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Why connect them"
      description="A new submission starts your Make scenario, and Make sends the answers wherever you need them."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="How it works"
      heading="Connect Formester to Make in 4 steps"
      description="You set everything up in Make. There's nothing to turn on in Formester."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <TestimonialWall
      description="Real reviews from G2, Trustpilot, Product Hunt, and Capterra."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c4_title"
      :pickedReviews="c4_pickedReviews"
      :excludedReviews="c4_excludedReviews"
      class="page-component-item"
    />

    <IntegrationsGrid title="Explore more integrations" :integrations="c5_integrations" class="page-component-item" />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Free to start"
      heading="Send your next submission to Make"
      description="Build a form, connect it to Make, and pass each new submission to the apps you use."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_description =
  'Find the Formester app in Make, pick a form, and every new submission starts your scenario. Send the answers to your CRM, spreadsheet, email tool or any of 3,500+ apps, with no code.'
const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_make_logo_acdfd09214.png?updatedAt=2026-07-21T19%3A05%3A09.378Z' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>Workflow · Make</span></div><div style='padding:16px 14px;'><div style='display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:12px;'><span style='width:34px;height:34px;border-radius:9px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;'><img src='/formester-icon.svg' alt='' style='width:19px;'/></span><svg width='26' height='10' viewBox='0 0 26 10'><path d='M0 5 H20' stroke='#9777e0' stroke-width='2' stroke-dasharray='4 4' fill='none'/><path d='M19 1 L26 5 L19 9 Z' fill='#9777e0'/></svg><span style='width:34px;height:34px;border-radius:9px;background:#fff;border:1px solid #eaecf0;display:inline-flex;align-items:center;justify-content:center;'><img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_make_logo_acdfd09214.png?updatedAt=2026-07-21T19%3A05%3A09.378Z' alt='' style='width:20px;height:20px;object-fit:contain;'/></span><svg width='26' height='10' viewBox='0 0 26 10'><path d='M0 5 H20' stroke='#9777e0' stroke-width='2' stroke-dasharray='4 4' fill='none'/><path d='M19 1 L26 5 L19 9 Z' fill='#9777e0'/></svg><span style='display:inline-flex;gap:6px;'><span style='width:30px;height:30px;border-radius:8px;background:#fff;border:1px solid #eaecf0;display:inline-flex;align-items:center;justify-content:center;'><img src='/integrations/salesforce.png' alt='' style='width:17px;height:17px;object-fit:contain;'/></span><span style='width:30px;height:30px;border-radius:8px;background:#fff;border:1px solid #eaecf0;display:inline-flex;align-items:center;justify-content:center;'><img src='/integrations/notion.png' alt='' style='width:17px;height:17px;object-fit:contain;'/></span><span style='width:30px;height:30px;border-radius:8px;background:#fff;border:1px solid #eaecf0;display:inline-flex;align-items:center;justify-content:center;'><img src='/integrations/mailchimp.svg' alt='' style='width:17px;height:17px;object-fit:contain;'/></span></span></div><div class='iw__anim' style='display:flex;justify-content:space-between;align-items:center;border:1px solid #eaecf0;border-radius:8px;padding:9px 12px;font-size:11px;'><span style='color:#101828;font-weight:600;'>New submission → Make workflow</span><span style='display:inline-flex;font-size:9.5px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;line-height:1;'>Ran · success</span></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Workflow ran<small>just now · success</small></span></div></div></div>"
const c0_title = [
  {
    id: 5788,
    text: 'Connect your forms to 3,500+ apps with ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5787,
    text: 'Make',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 2020,
    link: 'https://help.formester.com/en/article/how-to-connect-formester-forms-to-makecom-1aiw521/',
    text: 'Read the setup guide',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 2021,
    link: 'https://app.formester.com/users/sign_up',
    text: 'Start free',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 233,
  text: 'Make',
  tag: 'Integrations',
  link: '/integrations/',
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5783,
    text: 'If an app exists, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5784,
    text: 'you can probably reach it',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 995,
    tag: 'Reach',
    tagColor: 'violet',
    title: '3,500+ apps',
    body: 'Send submissions to Salesforce, Notion, Airtable, monday.com, HubSpot and the other apps on Make.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 996,
    tag: 'Mapping',
    tagColor: 'blue',
    title: 'Fields where you want them',
    body: 'Your form’s questions show up in Make once you pick the form, so you can match each one to a field in the next app.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 998,
    tag: 'Multi-step',
    tagColor: 'green',
    title: 'Chain modules together',
    body: 'One submission can create a CRM lead, post to Slack and add a spreadsheet row in the same scenario.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 997,
    tag: 'Easy setup',
    tagColor: 'amber',
    title: 'No API keys or webhook URLs',
    body: 'Sign in to Formester from Make and approve access. Make sets up the connection for you.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 400,
    title: 'Add Formester to a scenario',
    description:
      'In Make, create a scenario and click the plus button. Search for Formester, then choose Watch New Submissions.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:10.5px;color:#475467;border:1px solid #d0d5dd;border-radius:8px;padding:7px 10px;'>Formester</div><div style='display:flex;align-items:center;gap:8px;padding:11px 2px 7px;'><img src='/formester-icon.svg' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Formester</span></div><div style='font-size:10.5px;font-weight:600;color:#6434d0;background:#f5f2fd;border:1px solid #d9ccf5;border-radius:8px;padding:7px 10px;margin:5px 0;'>Watch New Submissions</div><div style='font-size:10.5px;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;padding:7px 10px;'>List Forms</div></div></div></div>",
    image: null,
  },
  {
    id: 401,
    title: 'Connect your account and pick a form',
    description:
      'Create a connection and approve access to your Formester account. Then choose the form you want to use.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Watch New Submissions</div><div style='font-size:10px;font-weight:600;color:#344054;margin:9px 0 4px;'>Connection</div><div style='font-size:10.5px;color:#475467;border:1px solid #d0d5dd;border-radius:8px;padding:7px 10px;'>Formester submissions</div><div style='font-size:10px;font-weight:600;color:#344054;margin:9px 0 4px;'>Form</div><div style='font-size:10.5px;color:#475467;border:1px solid #d0d5dd;border-radius:8px;padding:7px 10px;'>Contact form</div></div></div></div>",
    image: null,
  },
  {
    id: 402,
    title: 'Add the next app and match the fields',
    description:
      'Add the app that should get the data, such as Google Sheets or Salesforce, and choose which answer goes in which field.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Salesforce: create a lead</div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Full name</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>Lead name</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Email</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>Lead email</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Company</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>Lead company</span></div></div></div></div>",
    image: null,
  },
  {
    id: 403,
    title: 'Test it, then turn it on',
    description:
      'Click Run once in Make and submit a test entry on your form. If the data arrives, turn the scenario on.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:7px 13px;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg>Scenario is on</div></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 5785,
    text: 'What teams say about Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c4_pickedReviews = []
const c4_excludedReviews = []
const c5_integrations = [
  {
    id: 436,
    name: 'Webhook',
    description: 'Send form data to any tool instantly using webhooks.',
    link: '/integrations/webhook/',
  },
  {
    id: 437,
    name: 'n8n',
    description: 'Control how your form data moves between apps with full flexibility.',
    link: '/integrations/n8n/',
  },
  {
    id: 438,
    name: 'Pabbly Connect',
    description: 'Automate tasks and move form data without doing it manually.',
    link: '/integrations/pabbly-connect/',
  },
  {
    id: 439,
    name: 'Ottokit (Formerly SureTriggers)',
    description: 'Automate your form workflows using Ottokit.',
    link: '/integrations/ottokit/',
  },
  {
    id: 440,
    name: 'Google Sheets',
    description: 'Sync every form submission to Google Sheets in real time.',
    link: '/integrations/google-sheets/',
  },
  {
    id: 441,
    name: 'Slack',
    description: 'Get instant Slack alerts when a new form is submitted.',
    link: '/integrations/slack/',
  },
]
const c6_title = [
  {
    id: 5786,
    text: 'Make integration FAQs',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 3504,
    header: 'What does the Make integration do?',
    body: 'It starts a Make scenario each time someone submits your form. The scenario can then send the answers to any of the 3,500+ apps on Make, such as a CRM, a spreadsheet or an email tool.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3505,
    header: 'How do I connect Formester to Make?',
    body: 'In Make, create a scenario, search for Formester and choose Watch New Submissions. Approve access to your Formester account, pick a form, add the app that should get the data, then test the scenario and turn it on.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3509,
    header: 'Do I need to set anything up in Formester?',
    body: 'No. You need a published form, and the rest happens in Make. There is no webhook URL or API key to copy.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3508,
    header: 'Can one submission trigger multiple actions?',
    body: 'Yes. One scenario can create a lead, send an email and add a spreadsheet row from the same submission.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3507,
    header: 'What if my scenario stops running?',
    body: 'Check that the scenario is on, then look at its history in Make for errors. If the Formester connection has stopped working, delete it and create a new one. Your submissions stay saved in Formester either way.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3506,
    header: 'What is Formester?',
    body: 'Formester is an online form builder for forms, surveys and quizzes. You can build one with drag and drop or with AI, and send the answers to tools like Google Sheets, Slack, HubSpot and Make.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 2019,
    link: 'https://app.formester.com/users/sign_up',
    text: 'Start free',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 2018,
    link: '/pricing/',
    text: 'See pricing',
    type: 'White',
    showArrow: false,
  },
]

useHead({
  title: 'Make.com Form Integration: Connect 3,500+ Apps | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/integrations/make/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-12-31T00:00:00.000Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Start a Make scenario from every form submission and send the answers to 3,500+ apps. Connect Formester in 4 steps, with no code or webhook URLs.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Make.com Form Integration: Connect 3,500+ Apps | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/integrations/make/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Make.com Form Integration: Connect 3,500+ Apps | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Start a Make scenario from every form submission and send the answers to 3,500+ apps. Connect Formester in 4 steps, with no code or webhook URLs.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester Make integration',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/integrations/make/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Make.com Form Integration: Connect 3,500+ Apps | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Start a Make scenario from every form submission and send the answers to 3,500+ apps. Connect Formester in 4 steps, with no code or webhook URLs.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formester Make integration',
    },
    {
      hid: 'twitter:card',
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      hid: 'apple-mobile-web-app-title',
      name: 'apple-mobile-web-app-title',
      content: 'Formester',
    },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'make form integration',
        'form submission make trigger',
        'connect form to apps',
        'formester make',
        'make.com integration',
      ],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c6_faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
      { '@type': 'ListItem', position: 2, name: 'Integrations', item: 'https://formester.com/integrations/' },
      { '@type': 'ListItem', position: 3, name: 'Make', item: 'https://formester.com/integrations/make/' },
    ],
  },
])
</script>
