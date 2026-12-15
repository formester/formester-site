<template>
  <div>
    <HeroV2
      description="Automate tasks whenever someone submits, updates, or deletes a form response — Pabbly Connect moves the data to your other platforms automatically."
      trustText="✓ No code required · ✓ Fires in real time · ✓ Minutes to set up"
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
      description="Any submission event you choose can start a Pabbly Connect workflow."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="How it works"
      heading="Connect Pabbly Connect in 4 steps"
      description="Set up once — every future submission triggers your workflow automatically."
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
      heading="Put your form data to work in Pabbly Connect"
      description="Connect once and every submission becomes the start of a workflow."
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
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='/integrations/pabbly.png' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>Workflow · Pabbly Connect</span></div><div style='padding:16px 14px;'><div style='display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:12px;'><span style='width:34px;height:34px;border-radius:9px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;'><img src='/formester-icon.svg' alt='' style='width:19px;'/></span><svg width='26' height='10' viewBox='0 0 26 10'><path d='M0 5 H20' stroke='#9777e0' stroke-width='2' stroke-dasharray='4 4' fill='none'/><path d='M19 1 L26 5 L19 9 Z' fill='#9777e0'/></svg><span style='width:34px;height:34px;border-radius:9px;background:#fff;border:1px solid #eaecf0;display:inline-flex;align-items:center;justify-content:center;'><img src='/integrations/pabbly.png' alt='' style='width:20px;height:20px;object-fit:contain;'/></span><svg width='26' height='10' viewBox='0 0 26 10'><path d='M0 5 H20' stroke='#9777e0' stroke-width='2' stroke-dasharray='4 4' fill='none'/><path d='M19 1 L26 5 L19 9 Z' fill='#9777e0'/></svg><span style='display:inline-flex;gap:6px;'><span style='width:30px;height:30px;border-radius:8px;background:#fff;border:1px solid #eaecf0;display:inline-flex;align-items:center;justify-content:center;'><img src='/integrations/google-sheets.png' alt='' style='width:17px;height:17px;object-fit:contain;'/></span><span style='width:30px;height:30px;border-radius:8px;background:#fff;border:1px solid #eaecf0;display:inline-flex;align-items:center;justify-content:center;'><img src='/integrations/mailchimp.svg' alt='' style='width:17px;height:17px;object-fit:contain;'/></span><span style='width:30px;height:30px;border-radius:8px;background:#fff;border:1px solid #eaecf0;display:inline-flex;align-items:center;justify-content:center;'><img src='/integrations/hubspot.png' alt='' style='width:17px;height:17px;object-fit:contain;'/></span></span></div><div class='iw__anim' style='display:flex;justify-content:space-between;align-items:center;border:1px solid #eaecf0;border-radius:8px;padding:9px 12px;font-size:11px;'><span style='color:#101828;font-weight:600;'>New submission → Pabbly Connect workflow</span><span style='display:inline-flex;font-size:9.5px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;line-height:1;'>Ran · success</span></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Workflow ran<small>just now · success</small></span></div></div></div>"
const c0_title = [
  {
    id: 5216,
    text: 'Automate form workflows with ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5217,
    text: 'Pabbly Connect',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1822,
    link: 'https://help.formester.com/en/article/pabbly-connect-po2q6f/',
    text: 'Read the setup guide',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1823,
    link: 'https://app.formester.com/users/sign_up',
    text: 'Start free',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 175,
  text: 'Pabbly Connect',
  tag: 'Integrations',
  link: '/integrations/',
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5213,
    text: 'Your forms, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5212,
    text: 'wired into Pabbly Connect',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 895,
    tag: 'Automation',
    tagColor: 'violet',
    title: 'Workflows on every event',
    body: 'Trigger Pabbly Connect on the submission events you choose — and let the workflow take it from there.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 896,
    tag: 'Reach',
    tagColor: 'blue',
    title: 'Connect your whole stack',
    body: 'Route form data through Pabbly Connect to the apps and services your team already runs.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 897,
    tag: 'Mapping',
    tagColor: 'green',
    title: 'Fields where they belong',
    body: 'Map Formester fields to each downstream action inside Pabbly Connect.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 898,
    tag: 'No code',
    tagColor: 'amber',
    title: 'Build visually',
    body: 'Design, test, and run the whole automation in Pabbly Connect — no custom code needed.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 325,
    title: 'Create a workflow in Pabbly Connect',
    description:
      'In Pabbly Connect, create a workflow, click Add Trigger and select Formester, pick the event you want, and copy the webhook URL it provides.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Pabbly Connect workflow</div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Trigger</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>Formester — Submission created</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Webhook URL</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>https://hooks.pabblyconnect.io/abc123</div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Copy URL</span></div></div></div></div>",
    image: null,
  },
  {
    id: 328,
    title: 'Add the webhook in Formester',
    description:
      'Open your form, go to Automate → Webhooks → Add Webhook, paste the copied URL, tick the same event you chose, and save.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Add Webhook</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Endpoint Url<span style='color:#e02b2b;'>*</span></div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>https://hooks.pabblyconnect.io/abc123</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:9px 0 5px;'>Select Event To Listen To</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#101828;margin:5px 0;'><span style='width:13px;height:13px;border-radius:4px;background:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span>Created [Submission.Created]</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#475467;margin:5px 0;'><span style='width:13px;height:13px;border-radius:4px;border:1.5px solid #cdd5df;flex-shrink:0;'></span>Updated [Submission.Updated]</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#475467;margin:5px 0;'><span style='width:13px;height:13px;border-radius:4px;border:1.5px solid #cdd5df;flex-shrink:0;'></span>Deleted [Submission.Deleted]</div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Add Webhook</span></div></div></div></div>",
    image: null,
  },
  {
    id: 327,
    title: 'Build your actions in Pabbly Connect',
    description:
      'Back in Pabbly Connect, add the apps or services you want to connect as the next steps and map the incoming Formester fields to each action.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Pabbly Connect actions</div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Full name</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>CRM — Lead name</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Work email</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>CRM — Email</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>Plan</span><span style='color:#9777e0;'>→</span><span style='color:#475467;'>Sheet — Column C</span></div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Save workflow</span></div></div></div></div>",
    image: null,
  },
  {
    id: 326,
    title: 'Test the integration',
    description:
      'Submit a test entry on your form, confirm the Pabbly Connect workflow runs, and verify the data reaches your connected apps.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:7px 13px;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg>Pabbly Connect workflow ran · success</div></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 5214,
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
    id: 270,
    name: 'Zapier',
    description: 'Connect your forms to 8,000+ apps using Zapier.',
    link: '/integrations/zapier/',
  },
  {
    id: 271,
    name: 'Webhook',
    description: 'Send form data to any tool instantly using webhooks.',
    link: '/integrations/webhook/',
  },
  {
    id: 272,
    name: 'n8n',
    description: 'Control how your form data moves between apps with full flexibility.',
    link: '/integrations/n8n/',
  },
  {
    id: 273,
    name: 'Ottokit (Formerly SureTriggers)',
    description: 'Automate your form workflows using Ottokit.',
    link: '/integrations/ottokit/',
  },
  {
    id: 274,
    name: 'Google Sheets',
    description: 'Sync every form submission to Google Sheets in real time.',
    link: '/integrations/google-sheets/',
  },
  {
    id: 275,
    name: 'Slack',
    description: 'Get instant Slack alerts when a new form is submitted.',
    link: '/integrations/slack/',
  },
]
const c6_title = [
  {
    id: 5215,
    text: 'Pabbly Connect integration FAQs',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2788,
    header: 'What does the Pabbly Connect integration do?',
    body: 'It connects your forms to Pabbly Connect via webhooks, so submission events — created, updated, or deleted — trigger automated workflows in your other apps.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2789,
    header: 'How do I connect Pabbly Connect?',
    body: "Create a workflow in Pabbly Connect with Formester as the trigger and copy its webhook URL, then paste it into your form's Automate → Webhook with the matching event type.",
    body_markdown: '',
    list: [],
  },
  {
    id: 2791,
    header: 'Which events can trigger workflows?',
    body: 'Submission Created, Submission Updated, and Submission Deleted — choose the one your workflow needs.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2792,
    header: 'What if the workflow stops running?',
    body: "Check the workflow's run history in Pabbly Connect and confirm the webhook is saved and published in Formester. Submissions always stay stored in Formester.",
    body_markdown: '',
    list: [],
  },
  {
    id: 2790,
    header: 'What is Formester?',
    body: 'Formester is an online form builder for creating forms, surveys, and quizzes with a drag-and-drop editor or AI. It connects with the tools your team already uses — Google Sheets, Slack, HubSpot, Zapier, and more — so your form data flows wherever you need it.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1820,
    link: 'https://app.formester.com/users/sign_up',
    text: 'Start free',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1821,
    link: '/pricing/',
    text: 'See pricing',
    type: 'White',
    showArrow: false,
  },
]

useHead({
  title: 'Pabbly Connect Integration for Online Forms | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/integrations/pabbly-connect/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-14T15:17:03.322Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Trigger Pabbly Connect workflows from form submissions. Created/updated/deleted events, field mapping, no code — connected in minutes.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Pabbly Connect Integration for Online Forms | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/integrations/pabbly-connect/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Pabbly Connect Integration for Online Forms | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Trigger Pabbly Connect workflows from form submissions. Created/updated/deleted events, field mapping, no code — connected in minutes.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester Pabbly Connect integration',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/integrations/pabbly-connect/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Pabbly Connect Integration for Online Forms | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Trigger Pabbly Connect workflows from form submissions. Created/updated/deleted events, field mapping, no code — connected in minutes.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formester Pabbly Connect integration',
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
        'pabbly connect form integration',
        'pabbly formester workflow',
        'form automation pabbly',
        'formester pabbly connect',
      ],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    type: '{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "What does the Pabbly Connect integration do?", "acceptedAnswer": {"@type": "Answer", "text": "It connects your forms to Pabbly Connect via webhooks, so submission events — created, updated, or deleted — trigger automated workflows in your other apps."}}, {"@type": "Question", "name": "How do I connect Pabbly Connect?", "acceptedAnswer": {"@type": "Answer", "text": "Create a workflow in Pabbly Connect with Formester as the trigger and copy its webhook URL, then paste it into your form\'s Automate → Webhook with the matching event type."}}, {"@type": "Question", "name": "Which events can trigger workflows?", "acceptedAnswer": {"@type": "Answer", "text": "Submission Created, Submission Updated, and Submission Deleted — choose the one your workflow needs."}}, {"@type": "Question", "name": "What if the workflow stops running?", "acceptedAnswer": {"@type": "Answer", "text": "Check the workflow\'s run history in Pabbly Connect and confirm the webhook is saved and published in Formester. Submissions always stay stored in Formester."}}, {"@type": "Question", "name": "What is Formester?", "acceptedAnswer": {"@type": "Answer", "text": "Formester is an online form builder for creating forms, surveys, and quizzes with a drag-and-drop editor or AI. It connects with the tools your team already uses — Google Sheets, Slack, HubSpot, Zapier, and more — so your form data flows wherever you need it."}}]}',
  },
  {
    '@context': 'https://schema.org',
    type: '{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://formester.com/"}, {"@type": "ListItem", "position": 2, "name": "Integrations", "item": "https://formester.com/integrations/"}, {"@type": "ListItem", "position": 3, "name": "Pabbly Connect", "item": "https://formester.com/integrations/pabbly-connect/"}]}',
  },
])
</script>
