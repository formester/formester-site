<template>
  <div>
    <HeroV2
      description="Whether you need a form plugin for WordPress, Webflow, Wix, Shopify, Squarespace, or Canva, we’ve got you covered. No coding. No confusion."
      trustText="✓ Build Trust · ✓ Boost Brand Recognition · ✓ Embed in Minutes"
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
      :label="`Trusted by ${TEAM_COUNT} teams collecting data on the web`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Why Formester</span>
                <h2>One form builder for every website</h2>
              </div>
              <div class="fpl-grid fpl-grid--3">
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <circle cx="9" cy="6" r="1" />
                      <circle cx="9" cy="12" r="1" />
                      <circle cx="9" cy="18" r="1" />
                      <circle cx="15" cy="6" r="1" />
                      <circle cx="15" cy="12" r="1" />
                      <circle cx="15" cy="18" r="1" /></svg
                  ></span>
                  <h4>Launch Forms in Minutes</h4>
                  <p>
                    Set up forms fast without needing tech skills or dev support. Save time and go live in just a few
                    clicks.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" /></svg
                  ></span>
                  <h4>Fits Right Into Your Website</h4>
                  <p>
                    Works smoothly with WordPress, Webflow, Shopify and more. No need to rebuild or switch platforms.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M6 3v7a6 6 0 0 0 12 0V3" />
                      <path d="M6 3H3v7a9 9 0 0 0 18 0V3h-3" /></svg
                  ></span>
                  <h4>Turn Visitors Into Leads</h4>
                  <p>
                    Mobile-ready, fast-loading forms help boost submissions and capture more leads without drop-offs.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section fpl-section--grey" id="directory">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Plugins</span>
                <h2>Easily Add Smart, Responsive Forms</h2>
                <p>Pick your platform and embed a Formester form in minutes — no coding required.</p>
              </div>
              <div class="fpl-plug-grid">
                <a class="fpl-plug" href="/plugins/wordpress/"
                  ><span class="fpl-plug-logo"
                    ><img src="/integrations/wordpress.svg" alt="WordPress Form Plugin"
                  /></span>
                  <h3>WordPress Form Plugin</h3>
                  <p>
                    Add responsive forms to any WordPress post or page. Perfect if you're looking for a contact form
                    plugin or custom form builder.
                  </p>
                  <span class="fpl-plug-link">Learn more &rarr;</span></a
                ><a class="fpl-plug" href="/plugins/wix-forms/"
                  ><span class="fpl-plug-logo"><img src="/integrations/wix.svg" alt="Wix Form Plugin" /></span>
                  <h3>Wix Form Plugin</h3>
                  <p>Add smart forms directly to your Wix site. Drag, drop, and collect responses in real time.</p>
                  <span class="fpl-plug-link">Learn more &rarr;</span></a
                ><a class="fpl-plug" href="/plugins/webflow/"
                  ><span class="fpl-plug-logo"><img src="/integrations/webflow.svg" alt="Webflow Form Plugin" /></span>
                  <h3>Webflow Form Plugin</h3>
                  <p>
                    Embed any form that matches your Webflow design. Capture feedback, signups, and more without extra
                    steps.
                  </p>
                  <span class="fpl-plug-link">Learn more &rarr;</span></a
                ><a class="fpl-plug" href="/plugins/shopify-form-builder/"
                  ><span class="fpl-plug-logo"><img src="/integrations/shopify.svg" alt="Shopify Form Plugin" /></span>
                  <h3>Shopify Form Plugin</h3>
                  <p>
                    Create forms for product feedback, support requests, or order details, right inside your Shopify
                    store.
                  </p>
                  <span class="fpl-plug-link">Learn more &rarr;</span></a
                ><a class="fpl-plug" href="/plugins/canva-form-builder/"
                  ><span class="fpl-plug-logo"><img src="/integrations/canva.svg" alt="Canva Form Plugin" /></span>
                  <h3>Canva Form Plugin</h3>
                  <p>Embed forms into your Canva website. Perfect for lead magnets, surveys, or quizzes.</p>
                  <span class="fpl-plug-link">Learn more &rarr;</span></a
                ><a class="fpl-plug" href="/plugins/slack-forms/"
                  ><span class="fpl-plug-logo"><img src="/integrations/slack.png" alt="Slack Forms" /></span>
                  <h3>Slack Forms</h3>
                  <p>Build forms, surveys, and approvals right inside Slack.</p>
                  <span class="fpl-plug-link">Learn more &rarr;</span></a
                >
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialWall
      description="Real reviews from teams using Formester to collect data across their websites and apps."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c4_title"
      :pickedReviews="c4_pickedReviews"
      :excludedReviews="c4_excludedReviews"
      class="page-component-item"
    />

    <FaqSection centered :title="c5_title" :faqList="c5_faqList" class="page-component-item" />

    <CtaDark
      badge="Free to start"
      heading="Add Formester to your website today"
      description="Pick your platform, embed your first form, and start collecting responses on the free plan."
      :buttons="c6_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_mockupHtml =
  '\u003Cstyle>\n.fmh{position:relative;width:100%;max-width:430px;margin:0 auto;aspect-ratio:1}\n.fmh-ring{position:absolute;inset:7%;border:1.5px dashed #d6c7f5;border-radius:50%;animation:fmh-spin 44s linear infinite}\n.fmh-ring2{position:absolute;inset:24%;border:1px dashed #ebe2fc;border-radius:50%;animation:fmh-spin 60s linear infinite reverse}\n@keyframes fmh-spin{to{transform:rotate(360deg)}}\n.fmh::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(100,52,208,.10),transparent 62%)}\n.fmh-center{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:24%;aspect-ratio:1;background:#fff;border:1px solid #eaecf0;border-radius:22px;box-shadow:0 14px 34px -8px rgba(100,52,208,.38);display:flex;align-items:center;justify-content:center;z-index:2}\n.fmh-center img{width:60%;height:auto}\n.fmh-node{position:absolute;width:18%;aspect-ratio:1;transform:translate(-50%,-50%);background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 8px 20px -6px rgba(16,24,40,.16);display:flex;align-items:center;justify-content:center;z-index:1}\n.fmh-node img{max-width:58%;max-height:48%;height:auto}\n\u003C/style>\n<div class="fmh"><div class="fmh-ring"></div><div class="fmh-ring2"></div>\n<div class="fmh-center"><img src="/formester-icon.svg" alt="Formester"/></div>\n<div class="fmh-node" style="left:50%;top:9%"><img src="/integrations/wordpress.svg" alt="WordPress"/></div>\n<div class="fmh-node" style="left:85%;top:30%"><img src="/integrations/shopify.svg" alt="Shopify"/></div>\n<div class="fmh-node" style="left:85%;top:70%"><img src="/integrations/wix.svg" alt="Wix"/></div>\n<div class="fmh-node" style="left:50%;top:91%"><img src="/integrations/canva.svg" alt="Canva"/></div>\n<div class="fmh-node" style="left:15%;top:70%"><img src="/integrations/slack.png" alt="Slack"/></div>\n<div class="fmh-node" style="left:15%;top:30%"><img src="/integrations/webflow.svg" alt="Webflow"/></div>\n</div>'
const c0_title = [
  {
    id: 5285,
    text: 'The Smartest Form Plugin for ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5284,
    text: 'Every Website',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1868,
    link: 'https://app.formester.com/users/sign_up',
    text: 'Get started free',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1869,
    link: '#directory',
    text: 'Browse plugins',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 185,
  text: 'Plugins',
  tag: 'Formester',
  link: '/plugins/',
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c4_title = [
  {
    id: 5282,
    text: 'Loved by teams on ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5280,
    text: 'every platform',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_pickedReviews = []
const c4_excludedReviews = []
const c5_title = [
  {
    id: 5281,
    text: 'Form plugin ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5283,
    text: 'FAQs',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_faqList = [
  {
    id: 2844,
    header: 'Is this a contact form plugin?',
    body: 'Yes. You can use Formester to create contact forms, feedback forms, registration forms, and more.',
    body_markdown: 'Yes. You can use Formester to create contact forms, feedback forms, registration forms, and more.',
    list: [],
  },
  {
    id: 2848,
    header: 'Is there a form plugin for WordPress?',
    body: "Yes. Formester offers a dedicated form plugin for WordPress. It's beginner-friendly and takes just minutes to set up.",
    body_markdown:
      "Yes. Formester offers a dedicated form plugin for WordPress. It's beginner-friendly and takes just minutes to set up.",
    list: [],
  },
  {
    id: 2845,
    header: 'Can I customize the form design?',
    body: 'Absolutely. You can style your form to match your website—change colors, fields, fonts, and more.',
    body_markdown: 'Absolutely. You can style your form to match your website—change colors, fields, fonts, and more.',
    list: [],
  },
  {
    id: 2846,
    header: 'Are forms mobile-ready?',
    body: 'Yes. All Formester forms are fully responsive and work great on phones and tablets.',
    body_markdown: 'Yes. All Formester forms are fully responsive and work great on phones and tablets.',
    list: [],
  },
  {
    id: 2847,
    header: 'Do I need to know how to code?',
    body: 'No. Every plugin is designed for non-tech users. Setup takes just a few clicks.',
    body_markdown: 'No. Every plugin is designed for non-tech users. Setup takes just a few clicks.',
    list: [],
  },
]
const c6_buttons = [
  {
    id: 1867,
    link: 'https://app.formester.com/users/sign_up',
    text: 'Start free',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1866,
    link: '/pricing/',
    text: 'See pricing',
    type: 'Secondary',
    showArrow: false,
  },
]

useHead({
  title: 'The Best Form Plugin for Any Website',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/plugins/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-17T07:13:44.323Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Use Formester on WordPress, Webflow, Wix, Shopify, Squarespace, or Canva. Set up fast with zero coding or hassle.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'The Best Form Plugin for Any Website',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/plugins/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'The Best Form Plugin for Any Website',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Use Formester on WordPress, Webflow, Wix, Shopify, Squarespace, or Canva. Set up fast with zero coding or hassle.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester form plugins',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/plugins/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'The Best Form Plugin for Any Website',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Use Formester on WordPress, Webflow, Wix, Shopify, Squarespace, or Canva. Set up fast with zero coding or hassle.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formester form plugins',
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
        'form plugin',
        'website form builder',
        'WordPress form plugin',
        'Wix form plugin',
        'Webflow form plugin',
        'no-code forms',
      ],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    type: '{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Is this a contact form plugin?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. You can use Formester to create contact forms, feedback forms, registration forms, and more."}}, {"@type": "Question", "name": "Is there a form plugin for WordPress?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Formester offers a dedicated form plugin for WordPress. It\'s beginner-friendly and takes just minutes to set up."}}, {"@type": "Question", "name": "Can I customize the form design?", "acceptedAnswer": {"@type": "Answer", "text": "Absolutely. You can style your form to match your website\\u2014change colors, fields, fonts, and more."}}, {"@type": "Question", "name": "Are forms mobile-ready?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. All Formester forms are fully responsive and work great on phones and tablets."}}, {"@type": "Question", "name": "Do I need to know how to code?", "acceptedAnswer": {"@type": "Answer", "text": "No. Every plugin is designed for non-tech users. Setup takes just a few clicks."}}]}',
  },
])
</script>

<style scoped>
.fpl {
  --fpl-font: 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
  --fpl-fg1: #101828;
  --fpl-fg2: #475467;
  --fpl-fg3: #697586;
  --fpl-bg: #fff;
  --fpl-grey25: #fcfcfd;
  --fpl-grey50: #f9fafb;
  --fpl-grey100: #f2f4f7;
  --fpl-violet25: #f7f3ff;
  --fpl-violet50: #f0ebfa;
  --fpl-violet100: #f4ebff;
  --fpl-violet500: #7f56d9;
  --fpl-violet600: #6434d0;
  --fpl-violet700: #53389e;
  --fpl-border: #eaecf0;
  --fpl-border-dk: #d0d5dd;
  --fpl-r: 8px;
  --fpl-r-lg: 12px;
  --fpl-r-xl: 16px;
  --fpl-r-full: 9999px;
  --fpl-shadow-xs: 0 1px 2px 0 rgba(16, 24, 40, 0.05);
  --fpl-shadow-lg: 0 8px 24px -4px rgba(16, 24, 40, 0.08), 0 4px 8px -2px rgba(16, 24, 40, 0.04);
  --fpl-accent: #21759b;
}
.fpl,
.fpl * {
  box-sizing: border-box;
}
.fpl {
  font-family: var(--fpl-font);
  color: var(--fpl-fg1);
  font-size: 16px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.fpl h1,
.fpl h2,
.fpl h3,
.fpl h4 {
  color: var(--fpl-fg1);
  margin: 0 0 12px;
  letter-spacing: -0.02em;
  font-weight: 600;
  line-height: 1.2;
}
.fpl h2 {
  font-size: clamp(26px, 3.2vw, 34px);
}
.fpl h3 {
  font-size: 20px;
}
.fpl h4 {
  font-size: 17px;
}
.fpl p {
  color: var(--fpl-fg2);
  margin: 0 0 16px;
  font-size: 16px;
  line-height: 1.7;
}
.fpl a {
  color: var(--fpl-violet600);
  text-decoration: none;
}
.fpl a:hover {
  color: var(--fpl-violet700);
}
.fpl-container {
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
}
.fpl-section {
  padding: 72px 0;
}
.fpl-section--grey {
  background: var(--fpl-grey50);
  border-top: 1px solid var(--fpl-border);
  border-bottom: 1px solid var(--fpl-border);
}
.fpl-head {
  max-width: 680px;
  margin: 0 auto 44px;
  text-align: center;
}
.fpl-head p {
  font-size: 17px;
}
.fpl-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--fpl-violet600);
  margin-bottom: 14px;
}
.fpl-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 15px;
  padding: 12px 22px;
  border-radius: var(--fpl-r);
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.14s ease;
}
.fpl-btn--primary {
  background: var(--fpl-violet600);
  color: #fff;
}
.fpl-btn--primary:hover {
  background: var(--fpl-violet700);
  color: #fff;
}
.fpl-btn--secondary {
  background: #fff;
  color: var(--fpl-fg1);
  border-color: var(--fpl-border-dk);
  box-shadow: var(--fpl-shadow-xs);
}
.fpl-btn--secondary:hover {
  background: var(--fpl-grey50);
}
/* hero */
.fpl-hero {
  position: relative;
  overflow: hidden;
  padding: 80px 0 56px;
}
.fpl-hero::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 560px;
  background:
    radial-gradient(ellipse 680px 320px at 82% 8%, rgba(33, 117, 155, 0.07), transparent 70%),
    linear-gradient(180deg, var(--fpl-violet25), rgba(247, 243, 255, 0));
  pointer-events: none;
}
.fpl-hero-inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: 52px;
  align-items: center;
}
.fpl-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #fff;
  border: 1px solid var(--fpl-border);
  box-shadow: var(--fpl-shadow-xs);
  border-radius: var(--fpl-r-full);
  padding: 5px 14px 5px 6px;
  font-size: 13px;
  font-weight: 500;
  color: #344054;
  margin-bottom: 20px;
}
.fpl-pill img {
  width: 18px;
  height: 18px;
}
.fpl-hero h1 {
  font-size: clamp(36px, 4.6vw, 52px);
  line-height: 1.08;
  margin-bottom: 18px;
  text-wrap: balance;
}
.fpl-hero h1 i {
  font-style: normal;
  color: var(--fpl-violet600);
}
.fpl-lede {
  font-size: 18px;
  line-height: 1.6;
  color: var(--fpl-fg2);
  margin-bottom: 26px;
  max-width: 540px;
}
.fpl-hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 22px;
}
.fpl-hero-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 14px;
  color: var(--fpl-fg3);
}
.fpl-hero-meta strong {
  color: var(--fpl-fg1);
}
.fpl-hero-art {
  display: flex;
  justify-content: center;
}
.fpl-hero-art img {
  width: 100%;
  max-width: 440px;
  height: auto;
}
/* split content rows */
.fpl-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: center;
}
.fpl-split--rev .fpl-split-media {
  order: 2;
}
.fpl-split-media img {
  width: 100%;
  max-width: 460px;
  height: auto;
  display: block;
  margin: 0 auto;
}
.fpl-split-body h2 {
  margin-bottom: 16px;
}
/* steps */
.fpl-steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}
.fpl-step {
  background: #fff;
  border: 1px solid var(--fpl-border);
  border-radius: var(--fpl-r-xl);
  overflow: hidden;
  box-shadow: var(--fpl-shadow-xs);
}
.fpl-step-img {
  background: var(--fpl-grey50);
  border-bottom: 1px solid var(--fpl-border);
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 150px;
}
.fpl-step-img img {
  max-width: 100%;
  max-height: 150px;
  height: auto;
}
.fpl-step-body {
  padding: 20px 22px 24px;
}
.fpl-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: var(--fpl-violet50);
  color: var(--fpl-violet600);
  font-weight: 700;
  font-size: 14px;
  margin-bottom: 12px;
}
/* card grids */
.fpl-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
.fpl-grid--3 {
  grid-template-columns: repeat(3, 1fr);
}
.fpl-card {
  background: #fff;
  border: 1px solid var(--fpl-border);
  border-radius: var(--fpl-r-xl);
  padding: 24px;
}
.fpl-ic {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  background: var(--fpl-violet50);
  color: var(--fpl-violet600);
  margin-bottom: 14px;
}
.fpl-ic svg {
  width: 22px;
  height: 22px;
}
.fpl-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}
.fpl-tag {
  font-size: 12px;
  font-weight: 600;
  color: var(--fpl-violet700);
  background: var(--fpl-violet50);
  border-radius: var(--fpl-r-full);
  padding: 3px 10px;
}
@media (max-width: 860px) {
  .fpl-hero-inner,
  .fpl-split {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .fpl-hero-art {
    order: -1;
  }
  .fpl-split--rev .fpl-split-media {
    order: -1;
  }
  .fpl-steps,
  .fpl-grid,
  .fpl-grid--3 {
    grid-template-columns: 1fr;
  }
  .fpl-section {
    padding: 52px 0;
  }
  .fpl-hero {
    padding: 48px 0 36px;
  }
}

.fpl-plug-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
.fpl-plug {
  display: block;
  background: #fff;
  border: 1px solid var(--fpl-border);
  border-radius: var(--fpl-r-xl);
  padding: 26px;
  text-decoration: none;
  transition:
    border-color 0.15s,
    box-shadow 0.15s,
    transform 0.15s;
}
.fpl-plug:hover {
  border-color: #c8b3f0;
  box-shadow: 0 8px 24px -8px rgba(100, 52, 208, 0.25);
  transform: translateY(-2px);
}
.fpl-plug-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: var(--fpl-grey50);
  border: 1px solid var(--fpl-border);
  margin-bottom: 16px;
}
.fpl-plug-logo img {
  max-width: 38px;
  max-height: 30px;
  height: auto;
}
.fpl-plug h3 {
  font-size: 18px;
  margin: 0 0 8px;
  color: var(--fpl-fg1);
}
.fpl-plug p {
  margin: 0 0 14px;
  font-size: 14.5px;
  color: var(--fpl-fg2);
  line-height: 1.6;
}
.fpl-plug-link {
  font-size: 14px;
  font-weight: 600;
  color: var(--fpl-violet600);
}
@media (max-width: 860px) {
  .fpl-plug-grid {
    grid-template-columns: 1fr;
  }
}
</style>
