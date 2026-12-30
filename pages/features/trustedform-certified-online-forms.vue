<template>
  <div>
    <HeroV2
      layout="split"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Included in every plan, Free too"
      :image="{
        url: `${PICS}2ff82b5b7b12d34b_trustedform-insurance-quote-form.webp`,
        alternativeText: 'Insurance quote form made in Formester, with a consent checkbox above the submit button',
      }"
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${TEAM_COUNT} teams`" showTrustBadges class="page-component-item" />

    <CardGrid
      eyebrow="What is TrustedForm?"
      columns="3"
      :title="aboutTitle"
      :description="aboutDescription"
      :cards="aboutCards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="How to set it up"
      heading="Add TrustedForm to your form"
      description="You don’t paste any script. Formester adds TrustedForm to your form when you turn the switch on."
      background="var(--bg-grey-50)"
      :steps="steps"
      class="page-component-item"
    >
      <template #visual="{ step }">
        <img
          v-if="step.pic"
          :src="`${PICS}${step.pic}`"
          :alt="step.alt"
          :width="step.width"
          :height="step.height"
          loading="lazy"
          class="tf-step-pic"
        />
      </template>
    </StickyStepsSection>

    <section id="certificate-link" class="tf-section page-component-item">
      <div class="tf-inner tf-split">
        <div>
          <SectionHeader
            eyebrow="After submit"
            title="Where the TrustedForm certificate link goes"
            align="left"
            description="Lead buyers usually want the certificate link together with the lead. Formester saves it with the response and sends it on with the answers."
          />
          <ul class="tf-list">
            <li>Your results table and CSV export, in a column called TrustedForm Cert URL.</li>
            <li><NuxtLink to="/integrations/google-sheets/">Google Sheets</NuxtLink>, in its own column.</li>
            <li><NuxtLink to="/integrations/slack/">Slack</NuxtLink>, in the message for each new response.</li>
            <li>
              <NuxtLink to="/integrations/zapier/">Zapier</NuxtLink>, so you can pass it to a CRM that Zapier connects
              to.
            </li>
            <li>
              A <NuxtLink to="/integrations/webhook/">webhook</NuxtLink>, if your lead buyer or your own system takes
              leads that way. The Free plan includes one.
            </li>
          </ul>
        </div>
        <figure class="tf-code">
          <figcaption>Part of a webhook for one lead</figcaption>
          <pre><code>{{ webhookSample }}</code></pre>
        </figure>
      </div>
    </section>

    <section id="keep-certificate" class="tf-section tf-section--grey page-component-item">
      <div class="tf-inner tf-inner--narrow">
        <SectionHeader
          eyebrow="Before it expires"
          title="Who has to keep the TrustedForm certificate"
          description="Formester saves the link. The certificate itself stays with ActiveProspect, and it’s deleted after about 3 days, or about 90 days if TrustedForm detects that the form was submitted. To keep it longer, someone with an ActiveProspect account has to save it. ActiveProspect calls this retaining the certificate."
        />
        <dl class="tf-keep">
          <div v-for="row in keepRows" :key="row.who">
            <dt>{{ row.who }}</dt>
            <dd>{{ row.what }}</dd>
          </div>
        </dl>
        <p class="tf-note">
          TrustedForm can miss a submission, so don’t count on the 90 days. Retain the certificates you need within 3
          days. You can compare free and paid plans on the
          <a href="https://activeprospect.com/pricing/" target="_blank" rel="noopener">ActiveProspect pricing page</a>.
        </p>
      </div>
    </section>

    <section id="consent-wording" class="tf-section page-component-item">
      <div class="tf-inner tf-inner--narrow">
        <SectionHeader
          eyebrow="Consent wording"
          title="What to write next to your TrustedForm consent checkbox"
          description="The certificate shows the words your visitor saw. If those words are vague, the certificate won’t help you much."
        />
        <ul class="tf-list">
          <li>Name the company that will contact them. If you sell the lead, name the buyers too.</li>
          <li>Say how you’ll contact them, such as calls or texts, and if you use automated technology.</li>
          <li>Say what it’s about, like quotes for the insurance they picked.</li>
          <li>Tell them they don’t have to agree in order to buy.</li>
          <li>Keep the checkbox right above the submit button, where people see it before they send the form.</li>
          <li>
            Mention TrustedForm in your privacy policy. ActiveProspect’s agreement asks for this and gives you the text.
          </li>
        </ul>
        <p class="tf-note">
          This isn’t legal advice. Ask a lawyer to check your form and wording before you collect leads or call them.
        </p>
      </div>
    </section>

    <section id="compare" class="tf-section tf-section--grey page-component-item">
      <div class="tf-inner tf-inner--narrow">
        <SectionHeader
          eyebrow="Side by side"
          title="Form builders with TrustedForm compared"
          description="Plans and prices as of December 2026. Growform’s price is for paying monthly."
        />
        <div class="tf-table-wrap" tabindex="0" role="region" aria-label="Form builders with TrustedForm compared">
          <table class="tf-table">
            <thead>
              <tr>
                <th scope="col">Form builder</th>
                <th scope="col">TrustedForm built in</th>
                <th scope="col">Lowest plan that has it</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in compareRows" :key="row.name">
                <th scope="row">{{ row.name }}</th>
                <td>{{ row.builtIn }}</td>
                <td>{{ row.plan }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <FaqSection centered title="Questions about TrustedForm" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Free to start"
      heading="Make your first form with TrustedForm"
      description="Create the form, add your consent checkbox and turn TrustedForm on. You can do all of it on the Free plan."
      :buttons="ctaButtons"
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
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const PAGE_URL = 'https://formester.com/features/trustedform-certified-online-forms/'
const META_TITLE = 'Form Builder with TrustedForm Built In | Formester'
const META_DESCRIPTION =
  'Turn on TrustedForm with one switch, on any plan. Send the certificate link to Google Sheets, Slack, Zapier or your lead buyer along with each lead.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'
const PICS = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const signUpUrl = 'https://app.formester.com/users/sign_up'

const heroTitle = [
  { id: 1, text: 'Form builder with ', highlight: false },
  { id: 2, text: 'TrustedForm built in', highlight: true },
]
const heroDescription =
  'Do you call your leads or sell them? Then you may have to show that each person agreed to be contacted. Turn on TrustedForm in Formester, and new responses come in with a link to their certificate.'
const heroButtons = [
  { id: 1, link: signUpUrl, text: 'Start free', type: 'Primary', showArrow: true },
  { id: 2, link: 'https://youtu.be/DX_un96fkro', text: 'Watch demo', type: 'Secondary' },
]

const aboutTitle = [{ id: 1, text: 'How TrustedForm records each lead' }]
const aboutDescription =
  'TrustedForm is a service from ActiveProspect. It runs inside your form and makes a certificate for each visit. Insurance, solar and home service companies use it when they buy or sell leads.'
const aboutCards = [
  {
    id: 1,
    title: 'What TrustedForm records',
    body: 'The page, the date and time, the IP address and the browser. It also saves a replay of what the person saw, clicked and typed.',
  },
  {
    id: 2,
    title: 'How TrustedForm helps you',
    body: 'If someone says they never asked for your call, you can look up the visit and see the consent text that was on the form when they sent it.',
  },
  {
    id: 3,
    title: 'What TrustedForm can’t do',
    body: 'It doesn’t make your form follow the law by itself. Rules like the TCPA in the US depend on your consent wording and on how you contact people.',
  },
]

const steps = [
  {
    id: 1,
    title: 'Add a consent checkbox',
    description:
      'In the form builder, add the Terms & Conditions field above your submit button. Replace its text with your own consent wording.',
    pic: 'd201130eb3d2cd54_trustedform-consent-checkbox.webp',
    alt: 'Checked consent box above the submit button, agreeing to calls and texts from Example Insurance about quotes',
    width: 1452,
    height: 330,
  },
  {
    id: 2,
    title: 'Turn on TrustedForm',
    description: 'Open Automate, then Integrations. Search for TrustedForm and turn the switch on.',
    pic: 'a868e93d0a6c778a_trustedform-switch.webp',
    alt: 'TrustedForm in the Formester integrations list with its switch turned on',
    width: 860,
    height: 540,
  },
  {
    id: 3,
    title: 'Send a test lead',
    description:
      'Publish the form and fill it in once yourself. In Results, your response has a link in the TrustedForm Cert URL column. It works the same when the form is embedded on your website.',
    pic: 'de08dd3fec6e1ccd_trustedform-certificate-link.webp',
    alt: 'Results table in Formester with the consent box checked and a cert.trustedform.com link in the TrustedForm Cert URL column',
    width: 1200,
    height: 208,
  },
]

const webhookSample = `"submission": {
  "What do you want to insure?": "Home",
  "Full name": "Dana Whitfield",
  "Phone": "+1-4155550142",
  "Email": "dana@example.com",
  "TrustedForm Cert URL":
    "https://cert.trustedform.com/a240be49…"
}`

const keepRows = [
  {
    who: 'You call the leads yourself',
    what: 'Sign in to ActiveProspect and retain the certificate within about 3 days. ActiveProspect then keeps it for up to 5 years.',
  },
  {
    who: 'You sell the leads',
    what: 'Send the certificate link with the lead right away, so the buyer has time to retain it in their own account.',
  },
  {
    who: 'Nobody retains it',
    what: 'ActiveProspect deletes the certificate for good. The link in your results stays, but it no longer opens the record.',
  },
]

const compareRows = [
  { name: 'Formester', builtIn: 'Yes', plan: 'Free' },
  { name: 'Growform', builtIn: 'Yes', plan: 'Professional, $139 a month' },
  { name: 'Heyflow', builtIn: 'Yes', plan: 'Scale' },
  { name: 'Jotform', builtIn: 'No, according to its support team in July 2025', plan: 'None' },
]

const testimonialsHeading = [
  {
    id: 4897,
    text: 'Teams trust Formester with their leads',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const testimonials = [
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
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester is really easy to use and an exceptional alternative for Typeform. We use it for call for papers, lead registrations, feedback and surveys and it cannot be simpler.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'photo-of-vue-conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'photo-of-vue-conference',
        caption: 'photo-of-vue-conference',
        width: 80,
        height: 80,
        formats: null,
        hash: 'vueconf_1bc3dc0827',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.07,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vueconf_1bc3dc0827.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.731Z',
        updatedAt: '2024-12-01T07:47:11.024Z',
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
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'I really enjoy Formester. It’s clean and straight-forward and it does well, what it is supposed to do.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'tedx-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'tedx-logo',
        caption: 'tedx-logo',
        width: 109,
        height: 38,
        formats: null,
        hash: 'tedx_2fce0eee2e',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.09,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_2fce0eee2e.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.941Z',
        updatedAt: '2024-12-01T07:50:31.505Z',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'I use Formester for my form-building needs and I’m thoroughly impressed. The platform is rich with features… What really sets them apart is their exceptional customer service (responses typically within 10 minutes). The pricing is also very reasonable… Highly recommended!\n',
    createdAt: '2025-06-29T23:29:19.225Z',
    updatedAt: '2025-10-31T04:00:58.697Z',
    publishedAt: '2025-06-29T23:29:21.134Z',
    companyLogo: {
      id: 3649,
      imageAlt: 'brightpath-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4094,
        name: 'brightpath-logo.png',
        alternativeText: 'brightpath-logo',
        caption: 'brightpath-logo',
        width: 200,
        height: 49,
        formats: null,
        hash: 'brightpath_logo_6ef0922a60',
        ext: '.png',
        mime: 'image/png',
        size: 2.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/brightpath_logo_6ef0922a60.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.712Z',
        updatedAt: '2025-10-31T04:00:11.712Z',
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
const faqList = [
  {
    id: 1,
    header: 'Do I need an ActiveProspect account to use TrustedForm?',
    body: 'You need one to keep certificates. Formester creates the certificate link without an account, and anyone with the link can view the certificate until it expires. ActiveProspect has a free plan for creating certificates and charges for keeping them.',
  },
  {
    id: 2,
    header: 'How long does a TrustedForm certificate last?',
    body: 'About 3 days, or about 90 days if TrustedForm detects that the form was submitted. If you retain the certificate, ActiveProspect keeps it for up to 5 years.',
  },
  {
    id: 3,
    header: 'Does TrustedForm work on an embedded form?',
    body: 'Yes. TrustedForm runs inside the form, so it works on the form’s own link and on a form you embed on your website.',
  },
  {
    id: 4,
    header: 'Can I send the TrustedForm certificate link to my CRM?',
    body: 'Yes, if your CRM connects to Zapier or accepts webhooks. The link is sent with the answers as TrustedForm Cert URL.',
  },
  {
    id: 5,
    header: 'Why does a response have no TrustedForm certificate link?',
    body: 'TrustedForm has to load in the visitor’s browser. An ad blocker or a weak connection can stop it. Formester still saves the response, so you don’t lose the lead.',
  },
  {
    id: 6,
    header: 'Does Formester work with Jornaya?',
    body: 'Formester has a built-in switch for TrustedForm only. Ask your lead buyer which one they accept before you set up your form.',
  },
  {
    id: 7,
    header: 'Is TrustedForm free in Formester?',
    body: 'Yes. You can turn it on in any Formester plan, including Free. ActiveProspect charges separately for keeping certificates.',
  },
]

const ctaButtons = [
  { id: 1, link: signUpUrl, text: 'Start free', type: 'Primary', showArrow: true },
  { id: 2, link: '/pricing/', text: 'See pricing', type: 'White', showArrow: false },
]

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
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Formester Logo' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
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
    '@type': 'Organization',
    url: 'https://formester.com',
    logo: 'https://formester.com/logo.svg',
    name: 'Formester',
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
.tf-section {
  padding: var(--space-20) var(--space-6);
  background: var(--bg-primary);
}
.tf-section--grey {
  background: var(--bg-grey-50);
}
.tf-inner {
  max-width: 1120px;
  margin: 0 auto;
}
.tf-inner--narrow {
  max-width: 800px;
}
.tf-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-12);
  align-items: center;
}
.tf-list {
  margin: var(--space-6) 0 0;
  padding-left: var(--space-5);
  color: var(--fg-2);
  line-height: 1.6;
}
.tf-list li + li {
  margin-top: var(--space-3);
}
.tf-section a {
  color: var(--violet-500);
  text-decoration: underline;
}
.tf-section a:hover {
  color: var(--violet-600);
}
.tf-step-pic {
  display: block;
  width: 100%;
  height: auto;
  margin-top: var(--space-4);
  border: 1px solid var(--border-light);
  border-radius: var(--r-xl);
}
.tf-code {
  min-width: 0;
  margin: 0;
  overflow: hidden;
  background: var(--bg-violet-25);
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
}
.tf-code figcaption {
  padding: var(--space-3) var(--space-5);
  color: var(--fg-3);
  font-size: 0.875rem;
  border-bottom: 1px solid var(--border-light);
}
.tf-code pre {
  margin: 0;
  padding: var(--space-5);
  overflow-x: auto;
  color: var(--fg-1);
  font-size: 0.8125rem;
  line-height: 1.7;
}
.tf-keep {
  margin: var(--space-8) 0 0;
}
.tf-keep > div {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: var(--space-6);
  padding: var(--space-5) 0;
  border-top: 1px solid var(--border-light);
}
.tf-keep dt {
  color: var(--fg-1);
  font-weight: 600;
}
.tf-keep dd {
  margin: 0;
  color: var(--fg-2);
}
.tf-note {
  margin: var(--space-6) 0 0;
  color: var(--fg-3);
  font-size: 0.875rem;
}
.tf-table-wrap {
  margin-top: var(--space-8);
  overflow-x: auto;
  background: var(--bg-primary);
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
}
.tf-table {
  width: 100%;
  border-collapse: collapse;
  color: var(--fg-2);
  text-align: left;
}
.tf-table th,
.tf-table td {
  padding: var(--space-4) var(--space-5);
  vertical-align: top;
}
.tf-table th {
  color: var(--fg-1);
  font-weight: 600;
}
.tf-table tbody tr {
  border-top: 1px solid var(--border-light);
}
.tf-table tbody tr:first-child {
  background: var(--bg-violet-25);
}
@media (max-width: 768px) {
  .tf-section {
    padding: var(--space-12) var(--space-4);
  }
  .tf-split {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-8);
  }
  .tf-keep > div {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }
  .tf-table th,
  .tf-table td {
    padding: var(--space-3);
    font-size: 0.875rem;
  }
}
</style>
