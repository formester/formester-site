<template>
  <div>
    <HeroV2
      description="Add Google reCAPTCHA to any form and stop bots before they submit — your results stay clean and your real users keep moving."
      trustText="✓ One field, instant protection · ✓ Keeps real users moving · ✓ No code required"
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
      description="Protect your forms without slowing down the people you actually want to hear from."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="How it works"
      heading="Add reCAPTCHA in 3 steps"
      description="It's a form element — add it, publish, and you're protected."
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
      heading="Keep the bots out of your data"
      description="Add reCAPTCHA to your forms in minutes and collect only real responses."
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

const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='/integrations/recaptcha.svg' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>Form preview · reCAPTCHA</span></div><div style='padding:14px;'><div style='border:1px solid #eaecf0;border-radius:9px;padding:10px 12px;display:flex;align-items:center;gap:9px;margin-bottom:9px;'><span class='iw__anim' style='width:24px;height:24px;border-radius:7px;background:#ecfdf3;display:inline-flex;align-items:center;justify-content:center;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#11c15b' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-size:11.5px;font-weight:600;color:#101828;'>reCAPTCHA verified — human</span></div><div style='display:flex;justify-content:space-between;font-size:10.5px;color:#697586;'><span>Spam blocked this week</span><b style='color:#101828;'>37 attempts</b></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Spam blocked<small>this week · 37 attempts</small></span></div></div></div>"
const c0_title = [
  {
    id: 5228,
    text: 'Stop spam submissions with ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5229,
    text: 'reCAPTCHA',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1830,
    link: 'https://help.formester.com/en/article/recaptcha-69gwfq/',
    text: 'Read the setup guide',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1831,
    link: 'https://app.formester.com/users/sign_up',
    text: 'Start free',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 177,
  text: 'reCAPTCHA',
  tag: 'Integrations',
  link: '/integrations/',
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5226,
    text: 'Clean data, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5224,
    text: 'zero bots',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 903,
    tag: 'Protection',
    tagColor: 'violet',
    title: 'Bots bounce off',
    body: 'Automated spam submissions are verified away before they ever reach your results.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 904,
    tag: 'Data quality',
    tagColor: 'blue',
    title: 'Trustworthy results',
    body: 'No junk rows polluting your analytics, integrations, and follow-ups.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 905,
    tag: 'Experience',
    tagColor: 'green',
    title: 'Real users barely notice',
    body: 'Legitimate respondents pass through quickly — protection without friction.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 906,
    tag: 'Simplicity',
    tagColor: 'amber',
    title: 'One element, done',
    body: "Add the reCAPTCHA element to your form and publish. That's the whole setup.",
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 333,
    title: 'Add the reCAPTCHA element',
    description: 'Open your form, click Add Elements, and select reCAPTCHA from the available options.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:8px;'>Add Elements</div><div style='font-size:9.5px;font-weight:700;color:#697586;text-transform:uppercase;letter-spacing:.04em;margin-bottom:6px;'>Security</div><div style='display:flex;align-items:center;gap:8px;border:1px solid #6434d0;background:#faf8ff;border-radius:8px;padding:8px 11px;font-size:11px;color:#101828;font-weight:600;margin-bottom:5px;'>reCAPTCHA<span style='margin-left:auto;color:#6434d0;font-weight:700;'>+</span></div><div style='display:flex;align-items:center;gap:8px;border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:11px;color:#697586;'>Cloudflare Turnstile</div></div></div></div>",
    image: null,
  },
  {
    id: 332,
    title: 'Publish your form',
    description: 'Click Publish to save the change — protection is active immediately.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Publish changes</div><div style='display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#101828;margin:7px 0;'>reCAPTCHA enabled<span style='width:26px;height:15px;border-radius:999px;background:#6434d0;position:relative;display:inline-block;'><span style='position:absolute;top:2px;right:2px;width:11px;height:11px;border-radius:50%;background:#fff;'></span></span></div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Publish</span></div></div></div></div>",
    image: null,
  },
  {
    id: 334,
    title: 'Test in preview',
    description: 'Open the form in preview mode and submit a test response to confirm verification works.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:7px 13px;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg>Verification passed ✓</div></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 5225,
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
    id: 283,
    name: 'Cloudflare Turnstile',
    description: 'Block spam while keeping forms fast and user friendly.',
    link: '/integrations/cloudflare-turnstile/',
  },
  {
    id: 282,
    name: 'Trustedform',
    description: 'Certify and validate your leads automatically with TrustedForm.',
    link: '/integrations/trustedform/',
  },
  {
    id: 284,
    name: 'Google Sheets',
    description: 'Sync every form submission to Google Sheets in real time.',
    link: '/integrations/google-sheets/',
  },
  {
    id: 285,
    name: 'Webhook',
    description: 'Send form data to any tool instantly using webhooks.',
    link: '/integrations/webhook/',
  },
  {
    id: 286,
    name: 'Slack',
    description: 'Get instant Slack alerts when a new form is submitted.',
    link: '/integrations/slack/',
  },
  {
    id: 287,
    name: 'Zapier',
    description: 'Connect your forms to 8,000+ apps using Zapier.',
    link: '/integrations/zapier/',
  },
]
const c6_title = [
  {
    id: 5227,
    text: 'reCAPTCHA integration FAQs',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2798,
    header: 'What does the reCAPTCHA integration do?',
    body: 'It verifies that submissions come from real people, blocking automated bot and spam entries so your form data stays clean and reliable.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2802,
    header: 'How do I add reCAPTCHA to a form?',
    body: 'Click Add Elements in the form builder, select reCAPTCHA, and publish. Test it by submitting in preview mode.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2799,
    header: 'Will it annoy my real users?',
    body: "Most legitimate users pass the verification quickly — it's a small step that saves you from wading through spam.",
    body_markdown: '',
    list: [],
  },
  {
    id: 2800,
    header: 'Does it work on surveys and quizzes too?',
    body: 'Yes — the protection works on forms, surveys, and quizzes alike.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2801,
    header: 'What is Formester?',
    body: 'Formester is an online form builder for creating forms, surveys, and quizzes with a drag-and-drop editor or AI. It connects with the tools your team already uses — Google Sheets, Slack, HubSpot, Zapier, and more — so your form data flows wherever you need it.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1828,
    link: 'https://app.formester.com/users/sign_up',
    text: 'Start free',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1829,
    link: '/pricing/',
    text: 'See pricing',
    type: 'White',
    showArrow: false,
  },
]

useHead({
  title: 'reCAPTCHA Integration for Online Forms | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/integrations/recaptcha/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-14T15:17:05.875Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Block spam and bot submissions with reCAPTCHA. One form element, no code — protect your forms in minutes.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'reCAPTCHA Integration for Online Forms | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/integrations/recaptcha/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'reCAPTCHA Integration for Online Forms | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Block spam and bot submissions with reCAPTCHA. One form element, no code — protect your forms in minutes.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester reCAPTCHA integration',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/integrations/recaptcha/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'reCAPTCHA Integration for Online Forms | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Block spam and bot submissions with reCAPTCHA. One form element, no code — protect your forms in minutes.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formester reCAPTCHA integration',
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
      content: ['recaptcha form integration', 'stop form spam', 'bot protection forms', 'formester recaptcha'],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    type: '{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What does the reCAPTCHA integration do?", "acceptedAnswer": {"@type": "Answer", "text": "It verifies that submissions come from real people, blocking automated bot and spam entries so your form data stays clean and reliable."}}, {"@type": "Question", "name": "How do I add reCAPTCHA to a form?", "acceptedAnswer": {"@type": "Answer", "text": "Click Add Elements in the form builder, select reCAPTCHA, and publish. Test it by submitting in preview mode."}}, {"@type": "Question", "name": "Will it annoy my real users?", "acceptedAnswer": {"@type": "Answer", "text": "Most legitimate users pass the verification quickly — it\'s a small step that saves you from wading through spam."}}, {"@type": "Question", "name": "Does it work on surveys and quizzes too?", "acceptedAnswer": {"@type": "Answer", "text": "Yes — the protection works on forms, surveys, and quizzes alike."}}, {"@type": "Question", "name": "What is Formester?", "acceptedAnswer": {"@type": "Answer", "text": "Formester is an online form builder for creating forms, surveys, and quizzes with a drag-and-drop editor or AI. It connects with the tools your team already uses — Google Sheets, Slack, HubSpot, Zapier, and more — so your form data flows wherever you need it."}}]}',
  },
  {
    '@context': 'https://schema.org',
    type: '{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://formester.com/"}, {"@type": "ListItem", "position": 2, "name": "Integrations", "item": "https://formester.com/integrations/"}, {"@type": "ListItem", "position": 3, "name": "reCAPTCHA", "item": "https://formester.com/integrations/recaptcha/"}]}',
  },
])
</script>
