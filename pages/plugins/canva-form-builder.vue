<template>
  <div>
    <HeroV2
      description="Build, customize, and embed powerful forms on your Canva website in minutes. No coding required. Collect leads, feedback, and payments securely with Formester."
      :trustText="`✓ Free Plan · ✓ Higher Submission Limits · ✓ Trusted by ${USER_COUNT} Users`"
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
                <span class="fpl-eyebrow">Why Formester for Canva</span>
                <h2>Why Choose Our Canva Form Builder Plugin?</h2>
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
                  <h4>Create Fillable Forms</h4>
                  <p>
                    Easily add interactive, fillable forms to your Canva website without any coding. Customize colors,
                    fonts, layouts, and fields to match your brand perfectly.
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
                  <h4>Pre-Built Templates</h4>
                  <p>
                    Save time with ready-made form templates for Canva! Choose from contact forms, feedback forms,
                    sign-up forms, event registrations, and more.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" /></svg
                  ></span>
                  <h4>Easy Embedding</h4>
                  <p>
                    Embedding forms in Canva is super easy! Just copy the embed code from Formester and paste it into
                    your Canva website.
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
          <section class="fpl-section fpl-section--grey" id="how">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">How it works</span>
                <h2>How to Add Forms to Your Canva Website in Minutes</h2>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">1</span>
                  <h3>Create a Form in Formester</h3>
                  <p>
                    Use Formester’s drag-and-drop form builder or <a href="/ai-form-generator/">AI Form Generator</a> to
                    design your form in minutes. Choose from <a href="/templates/">pre-made templates</a> or build a
                    custom form from scratch.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_997_615467a3c6.svg"
                    alt="Create a Form in Formester"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">2</span>
                  <h3>Customize to Match Your Canva Website</h3>
                  <p>
                    Adjust layouts, colors, and fonts to blend perfectly with your Canva website. Add smart features
                    like conditional logic, multi-step forms, and
                    <a href="/features/file-upload-forms/">file uploads</a>.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_1002_00ffc80a3e.svg"
                    alt="Customize to Match Your Canva Website"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">3</span>
                  <h3>Embed the Form in Canva</h3>
                  <p>
                    Once your form is ready, open <strong>Canva Apps</strong> and search for <strong>Formester</strong>.
                    Copy your form’s URL from Formester, paste it into the plugin, and select
                    <strong>Add to Design</strong>. Your form will be instantly embedded into your Canva website.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/1_7b50914059.svg"
                    alt="Embed the Form in Canva"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">4</span>
                  <h3>Collect Responses & Analyze Data</h3>
                  <p>
                    Start collecting submissions in real time! Use Formester’s
                    <a href="/features/form-analytics/">built-in form analytics</a> to track responses. Connect your
                    forms to Google Sheets for easy organization and reporting.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_1004_26e69201de.svg"
                    alt="Collect Responses & Analyze Data"
                  />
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
          <section class="fpl-section">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Advanced</span>
                <h2>Advanced Features of Canva form builder</h2>
              </div>
              <div class="fpl-grid">
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <path d="M2 10h20" /></svg
                  ></span>
                  <h4>Secure Payment Collection</h4>
                  <p>
                    Turn your Canva forms into order forms, donation pages, or registration forms by accepting
                    <a href="/features/online-payments/">secure payments via PayPal and Stripe</a>. No extra setup
                    needed, just enable payments and start collecting!
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg
                  ></span>
                  <h4>Email Auto-Responders</h4>
                  <p>
                    Send automatic confirmation emails to users after they submit a form using the
                    <a href="/features/autoresponder-email/">email auto responder</a>. You can customize these emails
                    with personalized messages, attachments, or follow-up instructions.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg
                  ></span>
                  <h4>Spam & Bot Protection</h4>
                  <p>
                    Protect your forms from spam and fake submissions with reCAPTCHA, Turnstile and
                    <a href="/features/spam-protection/">advanced spam protection</a>. Ensure you receive only genuine
                    responses without any hassle.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" /></svg
                  ></span>
                  <h4>GDPR-Compliant Forms</h4>
                  <p>
                    Keep user data secure and comply with privacy regulations. Formester ensures that your forms meet
                    GDPR standards, so you can collect information with confidence.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialWall
      description="Real reviews from teams using Formester to collect data across their sites and apps."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c5_title"
      :pickedReviews="c5_pickedReviews"
      :excludedReviews="c5_excludedReviews"
      class="page-component-item"
    />

    <IntegrationsGrid title="Explore more plugins" :integrations="c6_integrations" class="page-component-item" />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Free to start"
      heading="Add forms to your Canva website today"
      description="Create your first form, embed it on your Canva website, and start collecting leads and payments on the free plan."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT, TEAM_COUNT } from '@/constants/userCount'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_mockupHtml =
  '<img src="https://formester-strapi.s3.ap-south-1.amazonaws.com/an_illustration_of_formester_s_form_plugin_for_canva_website_201e30c38c.svg" alt="Formester form plugin for a Canva website" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto"/>'
const c0_title = [
  {
    id: 5278,
    text: 'Canva Form Builder Online for ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5279,
    text: 'High-Converting Websites',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1864,
    link: 'https://app.formester.com/users/sign_up',
    text: 'Get started free',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1865,
    link: '#how',
    text: 'See how it works',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 184,
  text: 'Canva',
  tag: 'Plugins',
  link: '/plugins/',
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c5_title = [
  {
    id: 5274,
    text: 'Loved by Canva ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5275,
    text: 'website creators',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_pickedReviews = []
const c5_excludedReviews = []
const c6_integrations = [
  {
    id: 324,
    name: 'WordPress',
    description: 'Embed forms on your WordPress site',
    link: '/plugins/wordpress/',
  },
  {
    id: 325,
    name: 'Shopify',
    description: 'Add forms to your Shopify store',
    link: '/plugins/shopify-form-builder/',
  },
  {
    id: 326,
    name: 'Wix',
    description: 'Put forms on your Wix site',
    link: '/plugins/wix-forms/',
  },
]
const c7_title = [
  {
    id: 5276,
    text: 'Canva form builder ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5277,
    text: 'FAQs',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2838,
    header: 'Can I create interactive forms in Canva using Formester?',
    body: 'Yes. With Formester’s Canva form builder, you can create interactive and fillable forms for your Canva website without any coding. Setup takes only a few minutes.',
    body_markdown:
      'Yes. With Formester’s Canva form builder, you can create interactive and fillable forms for your Canva website without any coding. Setup takes only a few minutes.',
    list: [],
  },
  {
    id: 2839,
    header: 'How do I connect Canva forms to Google Sheets?',
    body: 'You can connect your Canva forms to Google Sheets using Formester integrations. Once enabled, all form submissions are saved automatically in your spreadsheet.',
    body_markdown:
      'You can connect your Canva forms to Google Sheets using Formester integrations. Once enabled, all form submissions are saved automatically in your spreadsheet.',
    list: [],
  },
  {
    id: 2842,
    header: 'Does Formester support file uploads in Canva forms?',
    body: 'Yes. Your visitors can upload files such as images, resumes, and PDFs directly through your Canva forms using Formester.',
    body_markdown:
      'Yes. Your visitors can upload files such as images, resumes, and PDFs directly through your Canva forms using Formester.',
    list: [],
  },
  {
    id: 2840,
    header: 'Are Formester Canva forms mobile-friendly?',
    body: 'Yes. All forms created with our Canva form builder online work smoothly on desktop, tablet, and mobile devices.',
    body_markdown:
      'Yes. All forms created with our Canva form builder online work smoothly on desktop, tablet, and mobile devices.',
    list: [],
  },
  {
    id: 2841,
    header: 'Do I need coding skills to add forms to my Canva website?',
    body: 'No. You can build your form, copy the embed code, and paste it into your Canva website. No technical skills are required.',
    body_markdown:
      'No. You can build your form, copy the embed code, and paste it into your Canva website. No technical skills are required.',
    list: [],
  },
  {
    id: 2843,
    header: 'How does Formester prevent spam in Canva forms?',
    body: 'Formester protects your Canva forms with built-in tools like reCAPTCHA and Turnstile to block bots and reduce unwanted submissions.',
    body_markdown:
      'Formester protects your Canva forms with built-in tools like reCAPTCHA and Turnstile to block bots and reduce unwanted submissions.',
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1863,
    link: 'https://app.formester.com/users/sign_up',
    text: 'Start free',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1862,
    link: '/pricing/',
    text: 'See pricing',
    type: 'Secondary',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Canva Form Builder Online for Websites | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/plugins/canva-form-builder/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-17T07:13:42.177Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Create and embed forms on your Canva website with the best Canva form builder online. No code, secure, GDPR-ready. Start free today.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Canva Form Builder Online for Websites | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/plugins/canva-form-builder/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Canva Form Builder Online for Websites | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Create and embed forms on your Canva website with the best Canva form builder online. No code, secure, GDPR-ready. Start free today.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester Canva form builder',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/plugins/canva-form-builder/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Canva Form Builder Online for Websites | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Create and embed forms on your Canva website with the best Canva form builder online. No code, secure, GDPR-ready. Start free today.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formester Canva form builder',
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
      content: ['Canva form builder', 'Canva forms', 'embed forms Canva', 'Canva website form', 'no-code forms'],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    type: '{"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Can I create interactive forms in Canva using Formester?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. With Formester\\u2019s Canva form builder, you can create interactive and fillable forms for your Canva website without any coding. Setup takes only a few minutes."}}, {"@type": "Question", "name": "How do I connect Canva forms to Google Sheets?", "acceptedAnswer": {"@type": "Answer", "text": "You can connect your Canva forms to Google Sheets using Formester integrations. Once enabled, all form submissions are saved automatically in your spreadsheet."}}, {"@type": "Question", "name": "Does Formester support file uploads in Canva forms?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. Your visitors can upload files such as images, resumes, and PDFs directly through your Canva forms using Formester."}}, {"@type": "Question", "name": "Are Formester Canva forms mobile-friendly?", "acceptedAnswer": {"@type": "Answer", "text": "Yes. All forms created with our Canva form builder online work smoothly on desktop, tablet, and mobile devices."}}, {"@type": "Question", "name": "Do I need coding skills to add forms to my Canva website?", "acceptedAnswer": {"@type": "Answer", "text": "No. You can build your form, copy the embed code, and paste it into your Canva website. No technical skills are required."}}, {"@type": "Question", "name": "How does Formester prevent spam in Canva forms?", "acceptedAnswer": {"@type": "Answer", "text": "Formester protects your Canva forms with built-in tools like reCAPTCHA and Turnstile to block bots and reduce unwanted submissions."}}]}',
  },
  {
    '@context': 'https://schema.org',
    type: '{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": 1, "name": "Plugins", "item": "https://formester.com/plugins/"}, {"@type": "ListItem", "position": 2, "name": "Canva", "item": "https://formester.com/plugins/canva-form-builder/"}]}',
  },
])
</script>

<style scoped src="../../assets/css/pages/canva-form-builder.css"></style>
