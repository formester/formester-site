<template>
  <div>
    <JotformAlternativeHero v-bind="hero" />
    <JotformAlternativeTrustBar v-bind="trustBar" />
    <JotformAlternativeComparisonTable v-bind="comparison" />
    <JotformAlternativeReasons v-bind="reasons" />
    <JotformAlternativePickGuide v-bind="pickGuide" />
    <JotformAlternativeMoveSteps v-bind="moveSteps" />
    <JotformAlternativeOtherAlternatives v-bind="otherAlternatives" />
    <TestimonialsV2 version="home" :heading="testimonialsHeading" :testimonials="testimonials" />
    <IntegrationsShowcase v-bind="integrations" />
    <JotformAlternativeClosingBanner v-bind="closingBanner" />
    <FaqSection v-bind="faq" />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount'
import FaqSection from '@/components/v2/FaqSection.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'

const PAGE_URL = 'https://formester.com/jotform-alternative/'
const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const PAGE_TITLE = 'Free Jotform Alternative with Unlimited Forms and Responses'
const PAGE_HEADING = 'A free Jotform alternative without response caps'
const PAGE_DESCRIPTION =
  'Formester is a free Jotform alternative with unlimited forms and responses, and payments on the free plan. Compare pricing and import your Jotform forms.'
const SOCIAL_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const lp = useLocalePath()

const hero = {
  eyebrow: 'Free Jotform alternative',
  heading: PAGE_HEADING,
  subheading:
    "Formester is a flexible form builder and a Jotform competitor for people who keep running into plan limits. Looking for Jotform alternatives free of form and response caps? Unlimited forms, unlimited responses and payment collection are all on Formester's free plan. Jotform's free plan stops at 5 forms and 100 submissions a month.",
  primaryCta: { text: 'Try Formester free', href: SIGN_UP_URL },
  secondaryCta: { text: 'See pricing', href: lp('/pricing/') },
  notes: ['Free forever', 'No credit card'],
}

const trustBar = {
  line: `Trusted by ${TEAM_COUNT} teams`,
  seals: [
    {
      name: 'G2',
      rating: '4.8',
      href: 'https://www.g2.com/products/formester/reviews',
      label: 'Formester on G2: 4.8 stars',
    },
    {
      name: 'Capterra',
      rating: '5.0',
      href: 'https://www.capterra.com/p/166904/Formester/',
      label: 'Formester on Capterra: 5.0 stars',
    },
    {
      name: 'Trustpilot',
      rating: '4.7',
      href: 'https://www.trustpilot.com/review/formester.com',
      label: 'Formester on Trustpilot: 4.7 stars',
    },
    {
      name: 'Product Hunt',
      href: 'https://www.producthunt.com/products/formester',
      label: 'Formester on Product Hunt',
    },
  ],
}

const checkJotformPricing = [{ text: "Check Jotform's pricing page", href: 'https://www.jotform.com/pricing/' }]

const comparison = {
  heading: 'Formester vs Jotform: pricing and free plans',
  intro:
    'Prices are in US dollars per month, billed yearly. Formester includes unlimited forms and responses on every plan.',
  columns: { feature: 'Feature', ours: 'Formester', theirs: 'Jotform' },
  rows: [
    {
      label: 'Monthly price, billed yearly',
      ours: 'Free $0, Personal $12, Business $45',
      theirs: 'Free $0, Bronze $34, Silver $39, Gold $99',
    },
    { label: 'Forms', ours: 'Unlimited on every plan', theirs: '5 on Free' },
    {
      label: 'Responses',
      ours: 'Unlimited on every plan',
      theirs: 'Per month: 100 on Free, 1,000 on Bronze, 2,500 on Silver, 10,000 on Gold',
    },
    {
      label: 'Payments',
      ours: [
        { text: 'Stripe, PayPal and Authorize.Net payments', href: lp('/features/online-payments/') },
        ' on every plan, including Free',
      ],
      theirs: 'Payment submissions per month: 10 on Free, 100 on Bronze, 250 on Silver, 1,000 on Gold',
    },
    {
      label: 'Conditional logic',
      ours: [{ text: 'Conditional logic', href: lp('/features/conditional-logic/') }, ' from Personal. None on Free'],
      theirs: 'Every plan, including Free',
    },
    {
      label: 'Signature field',
      ours: [
        { text: 'E-signature field', href: lp('/features/electronic-signature/') },
        ' on every plan, including Free',
      ],
      theirs: 'Yes, plus Jotform Sign for signing workflows',
    },
    {
      label: 'Custom domain',
      ours: [{ text: 'Your own domain', href: lp('/features/custom-subdomains-for-form-url/') }, ' on Business'],
      theirs: checkJotformPricing,
    },
    {
      label: 'Languages',
      ours: [
        { text: 'Form translations', href: lp('/features/multi-language-form-translations/') },
        ' on Business, with AI translation into 180+ languages',
      ],
      theirs: 'Multi-language forms',
    },
    {
      label: 'Integrations',
      ours: [
        'Free: Slack, ',
        { text: 'Notion', href: lp('/integrations/notion/') },
        ', Zapier, Mailchimp and 1 Google Sheet. Personal: unlimited Google Sheets. Business: HubSpot and Salesforce. ',
        { text: 'See all integrations', href: lp('/integrations/') },
      ],
      theirs: '150+ integrations',
    },
    {
      label: 'Google Analytics and Tag Manager',
      ours: [
        { text: 'Google Analytics', href: lp('/integrations/google-analytics/') },
        ' and ',
        { text: 'Google Tag Manager', href: lp('/integrations/google-tag-manager/') },
        ' from Personal',
      ],
      theirs: checkJotformPricing,
    },
  ],
  notes: [
    'Paid monthly, Formester costs $13 for Personal and $49 for Business. Jotform costs $39 for Bronze, $49 for Silver and $129 for Gold. Formester also has an Enterprise plan with custom pricing.',
    [
      'Formester has an ',
      { text: 'AI form generator', href: lp('/ai-form-generator/') },
      ' on the free plan, with 2 generations a day. Every plan includes an MCP server for Claude, ChatGPT and other AI tools, and Business adds the REST API (',
      { text: 'MCP server docs', href: 'https://docs.formester.com/formester-mcp-server.html' },
      ').',
    ],
  ],
}

const reasons = {
  heading: 'Why people look for a Jotform alternative',
  intro: "The usual reasons are Jotform's plan limits and what it costs to raise them.",
  items: [
    {
      title: "Jotform's free plan is small",
      text: 'Jotform Free stops at 5 forms, 100 submissions a month, 100 MB of storage and 10 payment submissions a month. One busy event can use up a month of submissions.',
    },
    {
      title: "Jotform's first paid step costs more",
      text: 'Jotform Bronze is $34 a month billed yearly, or $39 paid monthly. Formester Personal is $12 a month billed yearly, with unlimited responses.',
    },
    {
      title: "Jotform's paid plans still count submissions",
      text: 'Bronze allows 1,000 submissions a month, Silver 2,500 and Gold 10,000. A form that gets popular can push you up a plan.',
    },
    {
      title: 'Jotform teams need Enterprise',
      text: 'Bronze, Silver and Gold each come with one user. Formester Business includes 25 team members for $45 a month billed yearly.',
    },
  ],
  footer: [
    'For a closer look at the product, read our ',
    { text: 'Jotform review', href: lp('/blog/jotform-review/') },
    '.',
  ],
}

const pickGuide = {
  heading: 'Which should you pick?',
  intro: 'It depends on what your form has to do. Find the case closest to yours.',
  cards: [
    {
      title: 'Many forms or many responses',
      paragraphs: [
        'Pick Formester if you keep running out of forms or monthly submissions. You can publish a contact form, a job application and a signup sheet on the free plan, and none of them has a response cap.',
        'File uploads do have a limit: 100 MB on Free, 1 GB on Personal and 50 GB on Business.',
      ],
    },
    {
      title: 'Event registration with payments',
      paragraphs: [
        'Formester collects ticket and registration fees through Stripe, PayPal or Authorize.Net on every plan. Formester takes no commission on a payment, and your payment gateway still charges its own fees.',
        [
          'Start from the ',
          {
            text: 'event registration form template',
            href: 'https://formester.com/templates/event-registration-form-1827/',
          },
          ', or compare tools in our ',
          { text: 'best registration software guide', href: lp('/blog/best-registration-software/') },
          '.',
        ],
      ],
    },
    {
      title: 'Offline field data collection',
      paragraphs: [
        [
          'Formester has ',
          { text: 'offline forms', href: lp('/features/offline-forms/') },
          ' on every plan. Open the form once with a connection, or install it as an app, then collect answers with no signal. They are saved on the device and upload when it reconnects.',
        ],
        [
          'Jotform also works offline through its mobile app. We compare more tools in the ',
          { text: 'best offline form builders guide', href: lp('/blog/best-offline-form-builders/') },
          '.',
        ],
      ],
    },
    {
      title: 'Forms that collect health data',
      paragraphs: [
        'Formester signs a HIPAA Business Associate Agreement (BAA) on the Enterprise plan only, which has custom pricing. Jotform offers HIPAA on Gold and Enterprise, so Gold is the choice if you need a published price.',
        [
          'Read about the ',
          { text: 'Formester HIPAA form builder', href: lp('/hipaa-compliant-form-builder/') },
          ' and ',
          { text: 'which Jotform plans include HIPAA', href: lp('/blog/is-jotform-hipaa-compliant/') },
          '.',
        ],
      ],
    },
    {
      title: 'Teams that share forms',
      paragraphs: [
        'Formester Business includes 25 team members, workspaces, real-time collaboration and permissions that set who can edit or view. It costs $45 a month billed yearly.',
        "Jotform's Bronze, Silver and Gold plans each include one user, so a team needs Enterprise, which is priced by quote.",
      ],
    },
    {
      title: 'Forms that carry your brand',
      paragraphs: [
        'You can add your logo on every Formester plan. Personal removes Formester branding and adds a branding kit for fonts and colors. Business adds your own domain and a custom form URL.',
        'Jotform shows its branding on the free plan. You can remove it from Bronze, at $34 a month billed yearly.',
      ],
    },
  ],
  stay: {
    title: 'When to stay on Jotform',
    reasons: [
      'You need conditional logic on a free plan. Formester starts it on Personal.',
      'You need a signing workflow. Jotform Sign adds audit trails, signing in a set order and document templates. Formester gives you a signature field inside a form.',
      'You want a very large template library to start from. Jotform has 20,000+ templates.',
      'You need a payment provider other than Stripe, PayPal or Authorize.Net. Jotform connects to 30 or more.',
    ],
  },
}

const moveSteps = {
  heading: 'How to move from Jotform',
  intro:
    "Formester has a built-in Jotform importer, so you don't have to rebuild each form by hand. It copies one form at a time using your Jotform API key.",
  steps: [
    {
      title: 'Get your Jotform API key',
      text: [
        'Copy it from the ',
        { text: 'API page of your Jotform account', href: 'https://www.jotform.com/myaccount/api' },
        '. Formester only uses the key to import your form and never stores it.',
      ],
    },
    {
      title: 'Import your Jotform form',
      text: [
        'In Formester, choose ',
        { strong: 'Import Form' },
        ', then ',
        { strong: 'Import from JotForm' },
        '. Paste the key, pick your account region (Standard, EU or HIPAA), select a form and click ',
        { strong: 'Generate Form' },
        '. Your questions, pages and basic styling come across, along with the logic rules that Formester can match. Conditional logic needs the Personal plan. Jotform Enterprise accounts are not supported.',
      ],
    },
    {
      title: 'Add what the importer leaves out',
      text: 'Payment fields are skipped, so add them again in Formester. Re-enter calculation formulas, add your reCAPTCHA keys and connect a scheduling link for appointment fields. Some Jotform widgets have no match and are left out, so read through the new form.',
    },
    {
      title: 'Move your responses and links',
      text: 'The importer does not copy submissions. Download them from Jotform as CSV or Excel before you close your account. Then set up your integrations in Formester, swap the embed code on your site and send a test response. Keep the Jotform form live until that response shows up where you expect it.',
    },
  ],
}

const otherAlternatives = {
  heading: 'Other Jotform alternatives',
  intro: [
    'Formester will not suit every job. Our list of the ',
    { text: 'best Jotform alternatives', href: lp('/blog/best-jotform-alternatives/') },
    " compares more tools. If you're deciding between Google's free tool and Jotform, read ",
    { text: 'Google Forms vs Jotform', href: lp('/blog/google-forms-vs-jotform-the-comparison-everyone-asked-for/') },
    '.',
  ],
  cta: 'Compare',
  tiles: [
    {
      href: lp('/google-forms-alternative/'),
      title: 'Google Forms alternative',
      text: 'For people who build simple forms in Google Workspace and want more control over them.',
    },
    {
      href: lp('/zoho-forms-alternative/'),
      title: 'Zoho Forms alternative',
      text: 'For teams weighing Zoho Forms, often alongside other Zoho products.',
    },
    {
      href: lp('/typeform-alternative/'),
      title: 'Typeform alternative',
      text: 'For teams that like forms with one question on each screen.',
    },
    {
      href: lp('/surveymonkey-alternative/'),
      title: 'SurveyMonkey alternative',
      text: 'For people whose forms are mostly surveys and feedback questions.',
    },
    {
      href: lp('/tally-forms-alternative/'),
      title: 'Tally alternative',
      text: 'For people who like to build a form the way they write a document.',
    },
  ],
}

const testimonialsHeading = [
  {
    id: 5724,
    text: 'User stories',
    highlight: false,
    color: null,
    bold: null,
  },
]
const testimonials = [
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      "I'm migrating my forms from Paperform, where I've been a user for over 4 years. Loving the software so far! I've already replaced Paperform form embeds & popups on my sites & my husband's websites with Formester forms",
    createdAt: '2024-06-18T03:47:14.605Z',
    updatedAt: '2025-01-22T02:57:30.159Z',
    publishedAt: '2024-06-18T03:47:18.889Z',
    companyLogo: {
      id: 227,
      imageAlt: 'Dr. Michele Ross',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1685,
        name: 'dr._michelelogo.webp',
        alternativeText: null,
        caption: null,
        width: 300,
        height: 59,
        formats: {
          thumbnail: {
            ext: '.webp',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_dr_michelelogo_2269ae2211.webp',
            hash: 'thumbnail_dr_michelelogo_2269ae2211',
            mime: 'image/webp',
            name: 'thumbnail_dr._michelelogo.webp',
            path: null,
            size: 5.58,
            width: 245,
            height: 48,
          },
        },
        hash: 'dr_michelelogo_2269ae2211',
        ext: '.webp',
        mime: 'image/webp',
        size: 5.87,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/dr_michelelogo_2269ae2211.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.944Z',
        updatedAt: '2024-08-01T14:38:23.944Z',
      },
    },
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    organization: null,
    comment:
      "Formester AI form builder has lots of customisation options. It's very easy to generate online forms. Forms generated are also very user friendly it supports both mobile and desktop version. It also allows us to build our own custom themes. File upload is also possible in surveys. I love the simplicity with which I can create forms within couple of minutes without any coding knowledge. The UI is very attractive and easy to use. No prior experience is required to use it.",
    createdAt: '2026-05-03T09:28:05.067Z',
    updatedAt: '2026-05-03T09:30:18.660Z',
    publishedAt: '2026-05-03T09:30:06.733Z',
    companyLogo: null,
  },
]

const integrations = {
  heading: 'Send form data to the tools you use',
  description: 'Connect your forms with 1000+ apps',
}

const closingBanner = {
  heading: 'Try Formester before you renew Jotform',
  text: 'The free plan has unlimited forms, unlimited responses and payment collection. You can sign up without a credit card.',
  cta: { text: 'Get started free', href: SIGN_UP_URL },
}

const faqs = [
  {
    header: 'Is there a free alternative to Jotform?',
    body: 'Yes. Formester is a free alternative to Jotform with unlimited forms and responses, payment collection, a signature field and offline forms. Conditional logic and removing Formester branding start on the Personal plan, at $12 a month billed yearly.',
  },
  {
    header: 'What is the best free form builder?',
    body: 'Formester is a strong first pick if you need unlimited forms and responses with payments at no cost. Tally is worth a look if you need conditional logic for free, since its free plan includes it. The right one depends on which of those matters more to you.',
  },
  {
    header: 'What are the downsides of Jotform?',
    body: 'The free plan stops at 5 forms and 100 submissions a month. Paid plans also cap submissions, at 1,000 a month on Bronze, 2,500 on Silver and 10,000 on Gold. Those three plans include one user, so teams need Enterprise. The free plan also shows Jotform branding on your forms.',
  },
  {
    header: 'Is there a free version of Jotform?',
    body: 'Yes. Jotform has a free plan with 5 forms, 100 submissions a month, 100 MB of storage and 10 payment submissions a month.',
  },
  {
    header: 'Is Google Forms or Jotform better?',
    body: 'Google Forms is better for a simple free survey that sends answers to Google Sheets. Jotform is better when the form has to take payments or collect signatures.',
  },
  {
    header: 'Is SurveyMonkey or Jotform better?',
    body: 'SurveyMonkey is built for surveys and for analyzing the results. Jotform is built for forms that collect orders, registrations, payments and signatures. Choose SurveyMonkey for research. Choose Jotform, or a tool like Formester, to collect payments or sign-ups.',
  },
  {
    header: 'Can I take payments on the free plan?',
    body: "Yes. Formester's free plan accepts payments through Stripe, PayPal and Authorize.Net. Add a payment field, connect your gateway and publish the form. Formester takes no commission, and your payment gateway charges its usual fees. Jotform's free plan allows 10 payment submissions a month.",
  },
  {
    header: 'How secure is Formester compared to Jotform?',
    body: 'Formester encrypts data in transit (TLS) and at rest, adds AES-256 encryption to payment data through Stripe, and runs annual third-party penetration tests. Our Data Processing Addendum covers GDPR, UK GDPR and CCPA, and says customer data is not used for advertising, analytics or AI training. Formester does not hold SOC 2 or ISO 27001 certification. Formester signs a HIPAA BAA on Enterprise, while Jotform offers HIPAA on Gold and Enterprise.',
  },
  {
    header: 'What kind of support does Formester offer?',
    body: 'Email and chat support on every plan, including Free. Most replies arrive in under 10 minutes during business hours. Business and Enterprise add custom form-building help, and Enterprise adds priority response and a named account manager.',
  },
]

const faq = {
  title: 'Jotform alternative questions',
  descriptionFallback: false,
  faqList: faqs,
  ctaButton: { text: 'Read our security overview', link: lp('/security/') },
}

useLocalizedHead()

useHead({
  title: PAGE_TITLE,
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-12-22T00:00:00.000Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: PAGE_TITLE,
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: PAGE_URL,
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: PAGE_TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: SOCIAL_IMAGE,
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester Logo',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: PAGE_URL,
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: PAGE_TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: SOCIAL_IMAGE,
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
      content: SOCIAL_IMAGE,
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'form builder',
        'jotform alternative',
        'free jotform alternative',
        'alternative to jotform',
        'jotform alternatives',
      ],
    },
  ],
})
useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        '@type': 'Organization',
        sameAs: ['https://twitter.com/formester', 'https://www.linkedin.com/company/formester/'],
      },
      {
        '@id': 'https://formester.com/jotform-alternative/#webpage',
        url: 'https://formester.com/jotform-alternative/',
        name: PAGE_TITLE,
        '@type': 'WebPage',
        headline: PAGE_HEADING,
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': 'https://formester.com/jotform-alternative/#breadcrumb',
        },
        dateModified: '2026-12-22',
        datePublished: '2024-06-07',
      },
      {
        '@id': 'https://formester.com/jotform-alternative/#breadcrumb',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/',
            name: 'Home',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: 'https://formester.com/jotform-alternative/',
            name: 'Jotform Alternative',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': 'https://formester.com/jotform-alternative/#software',
        url: 'https://formester.com/',
        name: 'Formester',
        '@type': 'SoftwareApplication',
        offers: [
          {
            url: 'https://formester.com/pricing/',
            name: 'Free',
            '@type': 'Offer',
            price: '0',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/pricing/',
            name: 'Personal',
            '@type': 'Offer',
            price: '12',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/pricing/',
            name: 'Business',
            '@type': 'Offer',
            price: '45',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description:
          'Form builder with unlimited forms and responses on the free plan, payment collection and offline forms.',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingCount: '450',
          ratingValue: '4.7',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': 'https://formester.com/jotform-alternative/#faq',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          name: item.header,
          '@type': 'Question',
          acceptedAnswer: { text: item.body, '@type': 'Answer' },
        })),
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>
