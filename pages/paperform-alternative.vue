<template>
  <div>
    <HeroTabShowcase
      description="The better alternative to Paperform with free plans, advanced features, and full control over customization and automation."
      hideIcons
      :title="c0_title"
      :button="c0_button"
      :clickTriggers="c0_clickTriggers"
      :tabCardContent="c0_tabCardContent"
      class="page-component-item"
    />

    <TrustSeals :title="c1_title" :logos="c1_logos" class="page-component-item" />

    <Trustbadges :title="c2_title" :badges="c2_badges" class="page-component-item" />

    <FaqSection :title="c3_title" :faqList="c3_faqList" class="page-component-item" />

    <StandoutFeatureDetail :title="c4_title" :itemList="c4_itemList" class="page-component-item" />

    <section v-for="tbl in compareTables" :id="tbl.id" :key="tbl.id" class="pfa-compare page-component-item">
      <div class="pfa-compare__inner">
        <SectionHeader :eyebrow="tbl.eyebrow" :title="tbl.title" :description="tbl.description" />
        <table class="pfa-table">
          <thead>
            <tr>
              <th scope="col"><span class="pfa-sr">Feature</span></th>
              <th v-for="col in tbl.cols" :key="col.label" scope="col" :class="{ 'pfa-us': col.us }">
                {{ col.label }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in tbl.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td v-for="(col, i) in tbl.cols" :key="col.label" :data-label="col.label" :class="{ 'pfa-us': col.us }">
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <MostUsedFeatures :itemList="c8_itemList" :heading="c8_heading" class="page-component-item" />

    <SimpleStepsCreate :title="c9_title" :itemList="c9_itemList" class="page-component-item" />

    <TemplateSection
      description="Get started with free forms, surveys, &amp; quiz template!"
      :title="c10_title"
      :button="c10_button"
      :specificTemplate="c10_specificTemplate"
      class="page-component-item"
    />

    <TestimonialsV2
      description="See why teams choose Formester for their forms."
      version="home"
      :heading="c11_heading"
      :testimonials="c11_testimonials"
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="Automate your workflows with zero coding."
      :title="c12_title"
      class="page-component-item"
    />

    <Usecase
      description="Get more done with Formester."
      :title="c13_title"
      :usecase="c13_usecase"
      class="page-component-item"
    />

    <FaqSection :title="c14_title" :faqList="c14_faqList" class="page-component-item" />

    <CallToActionSection :ctaValue="c15_ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroTabShowcase from '@/components/home/HeroTabShowcase/HeroTabShowcase.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import MostUsedFeatures from '@/components/home/MostUsedFeatures.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import SimpleStepsCreate from '@/components/features/SimpleStepsCreate.vue'
import StandoutFeatureDetail from '@/components/features/StandoutFeatureDetail.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import Usecase from '@/components/home/Usecases/Usecase.vue'

const c0_title = [
  {
    id: 2667,
    text: 'Formester, a Paperform alternative that can do more! ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = []
const c0_clickTriggers = [
  {
    id: 1765,
    text: 'Free forever',
  },
  {
    id: 1767,
    text: 'No credit card',
  },
  {
    id: 1766,
    text: 'Secure storage',
  },
]
const c0_tabCardContent = [
  {
    id: 90,
    navTitle: 'Builder',
    title: 'No limits on essential fields',
    image: {
      id: 3127,
      imageAlt: 'form builder',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3999,
        name: 'AINative.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'AI_Native_c17f4ed1fa',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 424.42,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/AI_Native_c17f4ed1fa.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:44.541Z',
        updatedAt: '2025-09-19T02:23:44.541Z',
      },
    },
    feature: [
      {
        id: 137,
        featureTitle:
          'Collect payments and accept file uploads on the Free plan. Basic show/hide logic is free too, and advanced logic starts on the Personal plan.',
        icon: {
          id: 3206,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 138,
        featureTitle: 'Access all field types without hidden costs.',
        icon: {
          id: 3207,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 134,
        featureTitle: 'Get advanced tools without upgrading.',
        icon: {
          id: 3208,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 87,
    navTitle: 'Design',
    title: 'Design the way you want',
    image: {
      id: 3129,
      imageAlt: "a screenshot of Formester's Form Building UI",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3993,
        name: '3_2 screen mockup.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '3_2_screen_mockup_18b37388a3',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1206.8,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_2_screen_mockup_18b37388a3.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:21.027Z',
        updatedAt: '2025-09-19T02:23:21.027Z',
      },
    },
    feature: [
      {
        id: 128,
        featureTitle: 'Choose card-style or single page layouts.',
        icon: {
          id: 3197,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 127,
        featureTitle: 'Embed forms seamlessly into any website.',
        icon: {
          id: 3198,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 130,
        featureTitle: 'Match fonts, colors, and logos with ease.',
        icon: {
          id: 3199,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 88,
    navTitle: 'Analytics',
    title: 'Track and improve with analytics',
    image: {
      id: 3128,
      imageAlt: 'analytics',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3994,
        name: 'CustomPDFs.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Custom_PD_Fs_14c4ded17e',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1312.3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Custom_PD_Fs_14c4ded17e.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:21.115Z',
        updatedAt: '2025-09-19T02:23:21.115Z',
      },
    },
    feature: [
      {
        id: 131,
        featureTitle: 'Spot where users drop off instantly.',
        icon: {
          id: 3200,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 133,
        featureTitle: 'View every response in a submission table.',
        icon: {
          id: 3203,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 136,
        featureTitle: 'Export data for deeper analysis anytime.',
        icon: {
          id: 3205,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 89,
    navTitle: 'Automate',
    title: 'Connect your tools with ease',
    image: {
      id: 3130,
      imageAlt: 'automations',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3991,
        name: 'Automations.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Automations_a701cf46ed',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1074.86,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Automations_a701cf46ed.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:19.856Z',
        updatedAt: '2025-09-19T02:23:19.856Z',
      },
    },
    feature: [
      {
        id: 132,
        featureTitle: 'Use powerful integrations with Slack, Sheets, Zapier.',
        icon: {
          id: 3201,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 135,
        featureTitle: 'Automate tasks and save hours of work.',
        icon: {
          id: 3204,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 129,
        featureTitle: 'Stay efficient with simple, smart triggers.',
        icon: {
          id: 3202,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
]
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 2660,
    text: `Used by ${USER_COUNT} global users`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 2915,
    text: 'Why look for a Paperform alternative?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1271,
    header: 'A free plan with unlimited responses',
    body: 'Paperform’s free plan takes 30 submissions a month. Formester’s free plan has no response cap, so you can collect responses and test workflows before you pay.',
    body_markdown:
      'Paperform’s free plan takes 30 submissions a month. Formester’s free plan has no response cap, so you can collect responses and test workflows before you pay.',
    list: [],
  },
  {
    id: 1286,
    header: 'Paid features for less',
    body: 'Removing branding costs $12/mo on Formester Personal and $49/mo on Paperform Pro. Formester Business, at $45/mo billed yearly, adds custom PDFs, partial submissions and API access.',
    body_markdown:
      'Removing branding costs $12/mo on Formester Personal and $49/mo on Paperform Pro. Formester Business, at $45/mo billed yearly, adds custom PDFs, partial submissions and API access.',
    list: [],
  },
  {
    id: 1284,
    header: 'Powerful analytics',
    body: 'Formester provides deeper insights and reporting, helping you track user behavior, measure engagement, and optimize forms for better results.',
    body_markdown:
      'Formester provides deeper insights and reporting, helping you track user behavior, measure engagement, and optimize forms for better results.',
    list: [],
  },
  {
    id: 1285,
    header: 'Full branding and customization',
    body: 'Design fully on-brand forms with flexible layouts, themes, and styling, so your forms always reflect your business identity.',
    body_markdown:
      'Design fully on-brand forms with flexible layouts, themes, and styling, so your forms always reflect your business identity.',
    list: [],
  },
  {
    id: 1287,
    header: 'Seamless integrations and automation',
    body: 'Connect to third-party tools, automate workflows, and schedule forms easily with Formester, all without needing costly upgrades or workarounds.',
    body_markdown:
      'Connect to third-party tools, automate workflows, and schedule forms easily with Formester, all without needing costly upgrades or workarounds.',
    list: [],
  },
]
const c4_title = [
  {
    id: 2711,
    text: 'Formester Vs Paperform',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c4_itemList = [
  {
    id: 2127,
    title: 'Formester',
    description:
      'Formester is a smart alternative to Paperform. Build forms, surveys, and quizzes quickly with advanced logic, AI suggestions, real-time team collaboration, and seamless integrations—all without high costs or complex setups.',
    description_markdown:
      'Formester is a smart alternative to Paperform. Build forms, surveys, and quizzes quickly with advanced logic, AI suggestions, real-time team collaboration, and seamless integrations—all without high costs or complex setups.',
    icon: null,
    cardImage: {
      id: 3210,
      imageAlt: 'a screenshot of formester form builder',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Landing_Page_d9ed9426b5.svg',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2128,
    title: 'Paperform',
    description:
      'Paperform lets you build forms and surveys with a flexible design editor, and every plan includes e-signatures and workflows. Its free plan takes 30 submissions a month, and paid plans start at $49/mo billed yearly.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 3211,
      imageAlt: 'a screenshot of paperform',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3951,
        name: 'image 558.png',
        alternativeText: null,
        caption: null,
        width: 1710,
        height: 1422,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_image_558_3c457a7243.png',
            hash: 'large_image_558_3c457a7243',
            mime: 'image/png',
            name: 'large_image 558.png',
            path: null,
            size: 214.55,
            width: 1000,
            height: 832,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_image_558_3c457a7243.png',
            hash: 'small_image_558_3c457a7243',
            mime: 'image/png',
            name: 'small_image 558.png',
            path: null,
            size: 72.09,
            width: 500,
            height: 416,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_image_558_3c457a7243.png',
            hash: 'medium_image_558_3c457a7243',
            mime: 'image/png',
            name: 'medium_image 558.png',
            path: null,
            size: 134.57,
            width: 750,
            height: 624,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_image_558_3c457a7243.png',
            hash: 'thumbnail_image_558_3c457a7243',
            mime: 'image/png',
            name: 'thumbnail_image 558.png',
            path: null,
            size: 17.54,
            width: 188,
            height: 156,
          },
        },
        hash: 'image_558_3c457a7243',
        ext: '.png',
        mime: 'image/png',
        size: 129.55,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/image_558_3c457a7243.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-12T04:39:58.020Z',
        updatedAt: '2025-09-12T04:39:58.020Z',
      },
    },
  },
]
// Comparison tables. Paperform figures from paperform.co/pricing (plans and the feature
// comparison table), checked in October 2026 with the Monthly/Yearly toggle.
// Formester figures from constants/plan.js and formester.com/pricing.
const compareTables = [
  {
    id: 'pricing',
    eyebrow: 'Pricing',
    title: [
      { text: 'Formester vs Paperform ', highlight: false },
      { text: 'pricing', highlight: true },
    ],
    description: 'List prices in USD per month.',
    cols: [{ label: 'Formester', us: true }, { label: 'Paperform' }],
    rows: [
      {
        label: 'Free plan',
        values: ['Unlimited forms and responses', 'Unlimited forms, 30 submissions a month'],
      },
      {
        label: 'First paid plan',
        values: ['Personal: $12 billed yearly, $13 monthly', 'Pro: $49 billed yearly, $59 monthly'],
      },
      {
        label: 'Business plan',
        values: ['$45 billed yearly, $49 monthly', '$124 billed yearly, $149 monthly'],
      },
      {
        label: 'Team members',
        values: ['25 on Business', 'Unlimited users on every plan'],
      },
    ],
  },
  {
    id: 'free-plan',
    eyebrow: 'Free plans',
    title: [
      { text: 'What each ', highlight: false },
      { text: 'free plan', highlight: true },
      { text: ' includes', highlight: false },
    ],
    description: 'Paperform features from its pricing page.',
    cols: [{ label: 'Formester Free', us: true }, { label: 'Paperform Free' }],
    rows: [
      { label: 'Forms', values: ['Unlimited', 'Unlimited'] },
      { label: 'Responses', values: ['Unlimited', '30 a month'] },
      { label: 'AI form creation', values: ['Included, 2 forms a day', 'Included'] },
      { label: 'Conditional logic', values: ['Show or hide questions', 'Included'] },
      { label: 'Signature field', values: ['Included', 'Included'] },
      { label: 'Payments', values: ['Stripe, PayPal and Authorize.Net', 'Stripe, PayPal, Square and Braintree'] },
      { label: 'File upload storage', values: ['100 MB', '100 MB'] },
      { label: 'Emails to respondents', values: ['Included', 'Pro plan, $49/mo'] },
      { label: 'Quiz scoring', values: ['Included', 'Pro plan, $49/mo'] },
      { label: 'Drop-off analytics', values: ['Included', 'Pro plan, $49/mo'] },
      { label: 'Close a form at a response limit or date', values: ['Included', 'Pro plan, $49/mo'] },
      { label: 'Webhooks', values: ['1 webhook', 'Pro plan, $49/mo'] },
      { label: 'Save and resume for respondents', values: ['Business plan, $45/mo', 'Included'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Paid features',
    title: [
      { text: 'Which plan you need for ', highlight: false },
      { text: 'advanced features', highlight: true },
    ],
    description: 'Prices per month, billed yearly.',
    cols: [{ label: 'Formester', us: true }, { label: 'Paperform' }],
    rows: [
      { label: 'Remove branding', values: ['Personal, $12/mo', 'Pro, $49/mo'] },
      {
        label: 'Analytics tracking',
        values: ['Personal, $12/mo (GA4 and Google Tag Manager)', 'Pro, $49/mo (Google Analytics and Meta Pixel)'],
      },
      { label: 'Custom PDF from each submission', values: ['Business, $45/mo', 'Pro, $49/mo'] },
      { label: 'Partial submissions', values: ['Business, $45/mo', 'Pro, $49/mo'] },
      { label: 'API access', values: ['Business, $45/mo', 'Pro, $49/mo'] },
      {
        label: 'Custom domain',
        values: ['Business, $45/mo', 'Pro plus a $20/mo add-on, or included on Business, $124/mo'],
      },
      {
        label: 'Address autocomplete',
        values: ['Business, $45/mo', 'Pro plus a $10/mo add-on, or included on Business, $124/mo'],
      },
      { label: 'Appointment booking', values: ['Business, $45/mo', 'Every plan, including Free'] },
      {
        label: 'File upload storage',
        values: ['1 GB on Personal, 50 GB on Business', '10 GB on Pro, 100 GB on Business'],
      },
    ],
  },
]
const c8_itemList = [
  {
    id: 2126,
    title: 'Custom domains',
    description: 'Host forms on your own domain for a fully branded experience.',
    description_markdown: null,
    icon: {
      id: 3120,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3782,
        name: '25785696.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '25785696_afa4df307a',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.95,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/25785696_afa4df307a.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:14:10.776Z',
        updatedAt: '2025-08-04T18:14:10.776Z',
      },
    },
    cardImage: {
      id: 3142,
      imageAlt: 'custom domain',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3926,
        name: '3_2 screen mockup (1).png',
        alternativeText: null,
        caption: null,
        width: 1174,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'large_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'large_3_2 screen mockup (1).png',
            path: null,
            size: 479.58,
            width: 1000,
            height: 991,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'small_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'small_3_2 screen mockup (1).png',
            path: null,
            size: 157.26,
            width: 500,
            height: 496,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'medium_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'medium_3_2 screen mockup (1).png',
            path: null,
            size: 304.74,
            width: 750,
            height: 744,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'thumbnail_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'thumbnail_3_2 screen mockup (1).png',
            path: null,
            size: 25.86,
            width: 157,
            height: 156,
          },
        },
        hash: '3_2_screen_mockup_1_8fdc29c7b2',
        ext: '.png',
        mime: 'image/png',
        size: 152.74,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_2_screen_mockup_1_8fdc29c7b2.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:06.467Z',
        updatedAt: '2025-09-03T01:29:06.467Z',
      },
    },
  },
  {
    id: 2124,
    title: 'Easy embeds',
    description: 'Add forms to any website with just a copy-paste snippet.',
    description_markdown: null,
    icon: {
      id: 3118,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3780,
        name: '2.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '2_a478ca0bb9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3.27,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_a478ca0bb9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T17:58:22.034Z',
        updatedAt: '2025-08-04T17:58:22.034Z',
      },
    },
    cardImage: {
      id: 3126,
      imageAlt: 'embed',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3917,
        name: '3.png',
        alternativeText: null,
        caption: null,
        width: 593,
        height: 582,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_3_decaab2d39.png',
            hash: 'small_3_decaab2d39',
            mime: 'image/png',
            name: 'small_3.png',
            path: null,
            size: 150.95,
            width: 500,
            height: 491,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_3_decaab2d39.png',
            hash: 'thumbnail_3_decaab2d39',
            mime: 'image/png',
            name: 'thumbnail_3.png',
            path: null,
            size: 21.23,
            width: 159,
            height: 156,
          },
        },
        hash: '3_decaab2d39',
        ext: '.png',
        mime: 'image/png',
        size: 37.79,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_decaab2d39.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:33.473Z',
        updatedAt: '2025-09-03T01:28:33.473Z',
      },
    },
  },
  {
    id: 2125,
    title: 'Submission table',
    description: 'Manage all responses in one simple, organized dashboard.',
    description_markdown: null,
    icon: {
      id: 3119,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3785,
        name: '25785680.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '25785680_52367487a0',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.78,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/25785680_52367487a0.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:17:52.340Z',
        updatedAt: '2025-08-04T18:17:52.340Z',
      },
    },
    cardImage: {
      id: 3131,
      imageAlt: 'form submissions',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3918,
        name: '2.png',
        alternativeText: null,
        caption: null,
        width: 593,
        height: 582,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_2_fd98de152d.png',
            hash: 'small_2_fd98de152d',
            mime: 'image/png',
            name: 'small_2.png',
            path: null,
            size: 128.28,
            width: 500,
            height: 491,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_2_fd98de152d.png',
            hash: 'thumbnail_2_fd98de152d',
            mime: 'image/png',
            name: 'thumbnail_2.png',
            path: null,
            size: 21.94,
            width: 159,
            height: 156,
          },
        },
        hash: '2_fd98de152d',
        ext: '.png',
        mime: 'image/png',
        size: 32.84,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_fd98de152d.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:35.734Z',
        updatedAt: '2025-09-03T01:28:35.734Z',
      },
    },
  },
  {
    id: 2120,
    title: 'Logic without limits',
    description: 'Build smarter forms with branching, skips, and conditional flows.',
    description_markdown: null,
    icon: {
      id: 3117,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3791,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '3_1533ef9e10',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 2.16,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_1533ef9e10.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:40:03.187Z',
        updatedAt: '2025-08-04T18:40:03.187Z',
      },
    },
    cardImage: {
      id: 3122,
      imageAlt: 'dynamic forms',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3927,
        name: 'Frame 1171277235 (1).png',
        alternativeText: null,
        caption: null,
        width: 1186,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Frame_1171277235_1_c16d2e459b.png',
            hash: 'large_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'large_Frame 1171277235 (1).png',
            path: null,
            size: 467.48,
            width: 1000,
            height: 981,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Frame_1171277235_1_c16d2e459b.png',
            hash: 'small_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'small_Frame 1171277235 (1).png',
            path: null,
            size: 134.14,
            width: 500,
            height: 491,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Frame_1171277235_1_c16d2e459b.png',
            hash: 'medium_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'medium_Frame 1171277235 (1).png',
            path: null,
            size: 275.66,
            width: 750,
            height: 736,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Frame_1171277235_1_c16d2e459b.png',
            hash: 'thumbnail_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'thumbnail_Frame 1171277235 (1).png',
            path: null,
            size: 21.74,
            width: 159,
            height: 156,
          },
        },
        hash: 'Frame_1171277235_1_c16d2e459b',
        ext: '.png',
        mime: 'image/png',
        size: 135.6,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Frame_1171277235_1_c16d2e459b.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:07.487Z',
        updatedAt: '2025-09-03T01:29:07.487Z',
      },
    },
  },
  {
    id: 2119,
    title: 'Scales with your team',
    description: 'Collaborate, share access, and grow without hitting usage caps.',
    description_markdown: null,
    icon: {
      id: 3116,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3781,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '3_a6e59b0281',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3.45,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_a6e59b0281.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T17:59:10.101Z',
        updatedAt: '2025-08-04T17:59:10.101Z',
      },
    },
    cardImage: {
      id: 3121,
      imageAlt: 'team collaboration',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3925,
        name: 'Frame 1171277237 (2).png',
        alternativeText: null,
        caption: null,
        width: 1186,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Frame_1171277237_2_a21405b429.png',
            hash: 'large_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'large_Frame 1171277237 (2).png',
            path: null,
            size: 466.87,
            width: 1000,
            height: 981,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Frame_1171277237_2_a21405b429.png',
            hash: 'small_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'small_Frame 1171277237 (2).png',
            path: null,
            size: 140.42,
            width: 500,
            height: 491,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Frame_1171277237_2_a21405b429.png',
            hash: 'medium_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'medium_Frame 1171277237 (2).png',
            path: null,
            size: 281.6,
            width: 750,
            height: 736,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Frame_1171277237_2_a21405b429.png',
            hash: 'thumbnail_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'thumbnail_Frame 1171277237 (2).png',
            path: null,
            size: 23.54,
            width: 159,
            height: 156,
          },
        },
        hash: 'Frame_1171277237_2_a21405b429',
        ext: '.png',
        mime: 'image/png',
        size: 109.78,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Frame_1171277237_2_a21405b429.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:06.157Z',
        updatedAt: '2025-09-03T01:29:06.157Z',
      },
    },
  },
]
const c8_heading = [
  {
    id: 2710,
    text: 'Why choose Formester?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_title = [
  {
    id: 2665,
    text: 'How to switch?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_itemList = [
  {
    id: 2122,
    title: 'Create',
    description: 'Use AI to create complete forms and surveys by describing what you need.',
    description_markdown: 'Use AI to create complete forms and surveys by describing what you need.',
    icon: null,
    cardImage: {
      id: 3125,
      imageAlt: "a screenshot of Formester's form builder",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3913,
        name: 'Group 105.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_105_5b6d5586e0.png',
            hash: 'large_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'large_Group 105.png',
            path: null,
            size: 72.08,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_105_5b6d5586e0.png',
            hash: 'small_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'small_Group 105.png',
            path: null,
            size: 27.9,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_105_5b6d5586e0.png',
            hash: 'medium_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'medium_Group 105.png',
            path: null,
            size: 49.34,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_105_5b6d5586e0.png',
            hash: 'thumbnail_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'thumbnail_Group 105.png',
            path: null,
            size: 8.93,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_105_5b6d5586e0',
        ext: '.png',
        mime: 'image/png',
        size: 18.97,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_105_5b6d5586e0.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:30.672Z',
        updatedAt: '2025-09-03T01:28:30.672Z',
      },
    },
  },
  {
    id: 2121,
    title: 'Customize',
    description: 'Add logos, fonts, and colors, or host on your domain. Make every form reflect your brand identity.',
    description_markdown:
      'Add logos, fonts, and colors, or host on your domain. Make every form reflect your brand identity.',
    icon: null,
    cardImage: {
      id: 3124,
      imageAlt: "a screenshot of Formester's form builder",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3919,
        name: 'Group 103.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_103_fbf4745295.png',
            hash: 'large_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'large_Group 103.png',
            path: null,
            size: 206.49,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_103_fbf4745295.png',
            hash: 'small_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'small_Group 103.png',
            path: null,
            size: 68.18,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_103_fbf4745295.png',
            hash: 'medium_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'medium_Group 103.png',
            path: null,
            size: 129.6,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_103_fbf4745295.png',
            hash: 'thumbnail_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'thumbnail_Group 103.png',
            path: null,
            size: 19.27,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_103_fbf4745295',
        ext: '.png',
        mime: 'image/png',
        size: 57.98,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_103_fbf4745295.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:38.635Z',
        updatedAt: '2025-09-03T01:28:38.635Z',
      },
    },
  },
  {
    id: 2123,
    title: 'Embed',
    description:
      'Share links, embed on your site, or send by email. Track responses and connect with your favorite apps.',
    description_markdown:
      'Share links, embed on your site, or send by email. Track responses and connect with your favorite apps.',
    icon: null,
    cardImage: {
      id: 3123,
      imageAlt: "a screenshot of Formester's form builder",
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3915,
        name: 'Group 104.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_104_2494059987.png',
            hash: 'large_Group_104_2494059987',
            mime: 'image/png',
            name: 'large_Group 104.png',
            path: null,
            size: 102.29,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_104_2494059987.png',
            hash: 'small_Group_104_2494059987',
            mime: 'image/png',
            name: 'small_Group 104.png',
            path: null,
            size: 37.21,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_104_2494059987.png',
            hash: 'medium_Group_104_2494059987',
            mime: 'image/png',
            name: 'medium_Group 104.png',
            path: null,
            size: 67,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_104_2494059987.png',
            hash: 'thumbnail_Group_104_2494059987',
            mime: 'image/png',
            name: 'thumbnail_Group 104.png',
            path: null,
            size: 10.96,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_104_2494059987',
        ext: '.png',
        mime: 'image/png',
        size: 24.85,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_104_2494059987.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:32.911Z',
        updatedAt: '2025-09-03T01:28:32.911Z',
      },
    },
  },
]
const c10_title = [
  {
    id: 2668,
    text: '500+ free templates',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c10_button = {
  id: 1097,
  link: '/templates/',
  text: 'Explore more...',
  type: 'Primary',
  showArrow: null,
}
const c10_specificTemplate = [
  {
    id: 1746,
    text: 'general-job-application-form-17390',
  },
  {
    id: 1744,
    text: 'customer-feedback-form-31840',
  },
  {
    id: 1745,
    text: 'art-class-registration-form-29336',
  },
]
const c11_heading = [
  {
    id: 2661,
    text: 'User stories',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c11_testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      "Tried like 4 quiz tools for our lead gen funnel before this and honestly this is the only one I didn't end up hating. AI did most of the work and the customization actually works.",
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logo of orion',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4092,
        name: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x.png',
        alternativeText: null,
        caption: null,
        width: 200,
        height: 86,
        formats: null,
        hash: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd',
        ext: '.png',
        mime: 'image/png',
        size: 3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-29T17:02:25.502Z',
        updatedAt: '2025-10-29T17:02:25.502Z',
      },
    },
  },
  {
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      "Formester's AI form generator transformed how quickly we build forms. The drag-and-drop builder paired with AI-generated templates means I can spin up a survey or poll in minutes, not hours. Conditional logic, file uploads, and seamless integrations make it incredibly versatile and the customization options let every form match our branding perfectly. Their support team is exceptional too. It's the only form and survey tool we recommend",
    createdAt: '2025-06-29T23:23:10.541Z',
    updatedAt: '2026-05-03T09:30:00.533Z',
    publishedAt: '2026-05-03T09:30:00.530Z',
    companyLogo: {
      id: 3652,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 38,
    name: 'Bob',
    position: 'Senior Web Developer',
    organization: 'PixelWorks Innovations',
    comment:
      'We have been in business for over thirty years and were never happy with our forms until we found Formester. Now, we have clients actually enjoying completing and submitting online forms. If you are looking for a platform to create online forms... look no further – Formester is the best. Your clients will thank you!',
    createdAt: '2025-06-29T23:31:21.818Z',
    updatedAt: '2025-10-31T04:02:08.868Z',
    publishedAt: '2025-06-29T23:31:27.535Z',
    companyLogo: {
      id: 3651,
      imageAlt: 'pixelworks-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4093,
        name: 'pixelworks-logo.png',
        alternativeText: 'pixelworks-logo',
        caption: 'pixelworks-logo',
        width: 200,
        height: 35,
        formats: null,
        hash: 'pixelworks_logo_4c4b983d1f',
        ext: '.png',
        mime: 'image/png',
        size: 1.31,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/pixelworks_logo_4c4b983d1f.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.709Z',
        updatedAt: '2025-10-31T04:00:11.709Z',
      },
    },
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Very intuitive and the surveys look genuinely professional out of the box. Most importantly, I requested a custom rating scale and they shipped it within hours. Stellar support that is hands-down better than the Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'summit-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'summit-logo',
        caption: 'summit-logo',
        width: 200,
        height: 26,
        formats: null,
        hash: 'summit_logo_f5bfb8ce29',
        ext: '.png',
        mime: 'image/png',
        size: 1.42,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/summit_logo_f5bfb8ce29.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.826Z',
        updatedAt: '2025-10-31T04:00:11.826Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      "Formester is simple enough for non-developers and sophisticated enough for developers. I'd say being able to choose between simplicity and complexity is one of this product's strengths. In addition, the founder is available to answer questions and doubts, which does not happen every day.",
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'wato-coding-hub-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'wato-coding-hub-logo',
        caption: 'wato-coding-hub-logo',
        width: 80,
        height: 81,
        formats: null,
        hash: 'wato_coding_hub_e054f0ea9d',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.88,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/wato_coding_hub_e054f0ea9d.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.738Z',
        updatedAt: '2024-12-01T07:49:13.371Z',
      },
    },
  },
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'I was searching for a long time for a product I could use to send newsletters and surveys to my database. I tried so many different types of software and I found many of them difficult to use and slow to learn how to operate. But Formester was super easy to set up, and the usability is seamless! I highly recommend!',
    createdAt: '2024-06-18T03:52:39.354Z',
    updatedAt: '2025-01-22T02:57:47.756Z',
    publishedAt: '2024-06-18T03:52:43.800Z',
    companyLogo: {
      id: 226,
      imageAlt: 'suggesterfy-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1683,
        name: 'suggesterfy_logo.webp',
        alternativeText: 'suggesterfy-logo',
        caption: 'suggesterfy-logo',
        width: 100,
        height: 50,
        formats: null,
        hash: 'suggesterfy_logo_d1d7f996b9',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.91,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/suggesterfy_logo_d1d7f996b9.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.921Z',
        updatedAt: '2024-12-01T07:49:52.459Z',
      },
    },
  },
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester is one of the best underrated survey tools out there… It’s extremely customizable… Their support is awesome… I absolutely recommend this to anyone looking for an alternative to the usual form creators.',
    createdAt: '2025-06-29T23:30:04.374Z',
    updatedAt: '2025-10-31T04:00:30.746Z',
    publishedAt: '2025-06-29T23:30:06.260Z',
    companyLogo: {
      id: 3648,
      imageAlt: 'eastview-logo-header',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4097,
        name: 'eastview-logo-header-300x120 1.png',
        alternativeText: 'eastview-logo-header',
        caption: 'eastview-logo-header',
        width: 200,
        height: 80,
        formats: null,
        hash: 'eastview_logo_header_300x120_1_d9c231e93b',
        ext: '.png',
        mime: 'image/png',
        size: 3.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/eastview_logo_header_300x120_1_d9c231e93b.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.854Z',
        updatedAt: '2025-10-31T04:00:11.854Z',
      },
    },
  },
]
const c12_title = [
  {
    id: 2662,
    text: 'Integrate with powerful apps!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c13_title = [
  {
    id: 2664,
    text: 'Built for every task!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c13_usecase = [
  {
    id: 104,
    title: 'Feedback collection',
    description: 'Collect feedback both online and offline. Summarize responses, and make better decisions.',
    image: {
      id: 3934,
      name: '1 1.png',
      alternativeText: null,
      caption: null,
      width: 682,
      height: 521,
      formats: {
        small: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_1_1_ac7717b4d8.png',
          hash: 'small_1_1_ac7717b4d8',
          mime: 'image/png',
          name: 'small_1 1.png',
          path: null,
          size: 351.25,
          width: 500,
          height: 382,
        },
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_1_1_ac7717b4d8.png',
          hash: 'thumbnail_1_1_ac7717b4d8',
          mime: 'image/png',
          name: 'thumbnail_1 1.png',
          path: null,
          size: 73.19,
          width: 204,
          height: 156,
        },
      },
      hash: '1_1_ac7717b4d8',
      ext: '.png',
      mime: 'image/png',
      size: 128.17,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_1_ac7717b4d8.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-03T01:40:08.609Z',
      updatedAt: '2025-09-03T01:40:08.609Z',
    },
  },
  {
    id: 107,
    title: 'Online assessment',
    description: 'Create advanced quizzes or tests with auto scoring to automate the assessment.',
    image: {
      id: 3936,
      name: '6 1.png',
      alternativeText: null,
      caption: null,
      width: 682,
      height: 521,
      formats: {
        small: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_6_1_a1ce314aef.png',
          hash: 'small_6_1_a1ce314aef',
          mime: 'image/png',
          name: 'small_6 1.png',
          path: null,
          size: 445.28,
          width: 500,
          height: 382,
        },
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_6_1_a1ce314aef.png',
          hash: 'thumbnail_6_1_a1ce314aef',
          mime: 'image/png',
          name: 'thumbnail_6 1.png',
          path: null,
          size: 87.96,
          width: 204,
          height: 156,
        },
      },
      hash: '6_1_a1ce314aef',
      ext: '.png',
      mime: 'image/png',
      size: 178.77,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/6_1_a1ce314aef.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-03T01:40:08.983Z',
      updatedAt: '2025-09-03T01:40:08.983Z',
    },
  },
  {
    id: 105,
    title: 'Collect applications',
    description: 'Collect documents and files. Use logic to filter and categorize applicants in the form.',
    image: {
      id: 3521,
      name: 'amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
      alternativeText: null,
      caption: null,
      width: 5472,
      height: 3648,
      formats: {
        large: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'large_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'large_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 107.44,
          width: 1000,
          height: 667,
        },
        small: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'small_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'small_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 35.32,
          width: 500,
          height: 333,
        },
        medium: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'medium_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'medium_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 68.62,
          width: 750,
          height: 500,
        },
        thumbnail: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'thumbnail_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'thumbnail_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 9.96,
          width: 234,
          height: 156,
        },
      },
      hash: 'amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
      ext: '.jpg',
      mime: 'image/jpeg',
      size: 5795.68,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-06-11T11:09:51.434Z',
      updatedAt: '2025-06-11T11:09:51.434Z',
    },
  },
  {
    id: 106,
    title: 'Receive payments',
    description:
      'Accept secure payments through your forms, track transactions, and manage orders without extra tools.',
    image: {
      id: 3899,
      name: 'online payments.png',
      alternativeText: 'online payments',
      caption: 'online payments',
      width: 500,
      height: 333,
      formats: {
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_online_payments_dee4f23b6e.png',
          hash: 'thumbnail_online_payments_dee4f23b6e',
          mime: 'image/png',
          name: 'thumbnail_online payments.png',
          path: null,
          size: 64.16,
          width: 234,
          height: 156,
        },
      },
      hash: 'online_payments_dee4f23b6e',
      ext: '.png',
      mime: 'image/png',
      size: 58.3,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/online_payments_dee4f23b6e.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-01T03:13:33.239Z',
      updatedAt: '2025-09-01T03:13:33.239Z',
    },
  },
]
const c14_title = [
  {
    id: 2666,
    text: 'FAQs',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c14_faqList = [
  {
    id: 1245,
    header: 'Why switch from Paperform to Formester?',
    body: 'Formester is faster, easier, and more flexible. You get advanced logic, AI suggestions, submission controls, and seamless integrations without the complexity.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1248,
    header: 'Can Formester handle complex forms and workflows?',
    body: 'Yes. Build multi-step forms, calculations, approvals, and dynamic workflows effortlessly in one platform.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1247,
    header: 'Does Formester support payments natively?',
    body: 'Absolutely. Collect payments securely within your forms without extra integrations or tools.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1246,
    header: 'How easy is collaboration with Formester?',
    body: 'Your team can edit and manage forms in real time with role management, making collaboration smooth and efficient.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1249,
    header: 'Is Formester more cost-effective than Paperform?',
    body: 'Yes. You get advanced features, AI-powered suggestions, and seamless integrations at a lower cost, with no hidden fees.',
    body_markdown: null,
    list: [],
  },
]
const c15_ctaValue = {
  id: 67,
  description: 'Get access to advanced AI, unlimited forms & more. See pricing for more details.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: 'Ready to build your perfect form?',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,
      link: 'https://app.formester.com/users/sign_up',
      text: 'Get Started–It’s Free!',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}

useHead({
  title: 'Formester: a free Paperform alternative! (Get more for less)',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/paperform-alternative/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2025-09-24T02:56:08.518Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Formester is a free alternative to Paperform that offers AI powered creation, full control over design, custom domains, no paywalls on field types and more... ',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formester: a free Paperform alternative! (Get more for less)',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/paperform-alternative/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formester: a free Paperform alternative! (Get more for less)',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Formester is a free alternative to Paperform that offers AI powered creation, full control over design, custom domains, no paywalls on field types and more... ',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester Logo',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/paperform-alternative/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formester: a free Paperform alternative! (Get more for less)',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Formester is a free alternative to Paperform that offers AI powered creation, full control over design, custom domains, no paywalls on field types and more... ',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formester Logo',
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
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: ['paperform', 'paperform alternative', 'alternative to paperform'],
    },
  ],
})
</script>

<style scoped>
.pfa-compare {
  background: #fff;
  padding: var(--space-16) var(--space-6);
}
.pfa-compare__inner {
  max-width: 960px;
  margin: 0 auto;
}
.pfa-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
.pfa-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--gray-200, #eaecf0);
  border-radius: 12px;
  overflow: hidden;
  font-size: 15px;
}
.pfa-table th,
.pfa-table td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid var(--gray-200, #eaecf0);
  color: var(--gray-700, #344054);
  vertical-align: top;
}
.pfa-table tbody tr:last-child th,
.pfa-table tbody tr:last-child td {
  border-bottom: 0;
}
.pfa-table thead th {
  background: var(--gray-50, #f9fafb);
  font-weight: 600;
  color: var(--gray-900, #101828);
}
.pfa-table tbody th {
  font-weight: 500;
  color: var(--gray-900, #101828);
  width: 32%;
}
.pfa-table .pfa-us {
  background: #faf7ff;
}
.pfa-table thead .pfa-us {
  background: #f0ebfa;
  color: #6434d0;
}

@media (max-width: 720px) {
  .pfa-compare {
    padding: var(--space-12) var(--space-4);
  }
  .pfa-table,
  .pfa-table tbody,
  .pfa-table tr,
  .pfa-table th,
  .pfa-table td {
    display: block;
    width: 100%;
  }
  .pfa-table {
    border: 0;
    border-radius: 0;
  }
  .pfa-table thead {
    display: none;
  }
  .pfa-table tbody tr {
    border: 1px solid var(--gray-200, #eaecf0);
    border-radius: 12px;
    margin-bottom: 12px;
    overflow: hidden;
  }
  .pfa-table tbody th {
    width: 100%;
    background: var(--gray-50, #f9fafb);
    padding: 10px 14px;
  }
  .pfa-table td {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 8px 14px;
    text-align: right;
  }
  .pfa-table td::before {
    content: attr(data-label);
    color: var(--gray-500, #697586);
    text-align: left;
    flex-shrink: 0;
  }
  .pfa-table tbody tr:last-child td {
    border-bottom: 1px solid var(--gray-200, #eaecf0);
  }
  .pfa-table tbody tr td:last-child {
    border-bottom: 0;
  }
}
</style>
