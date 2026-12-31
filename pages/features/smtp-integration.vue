<template>
  <div class="fm-page">
    <HeroV2
      :title="heroTitle"
      description="Connect Gmail, Outlook, SendGrid, Mailgun, Amazon SES, Brevo, or any other SMTP service. Your form’s notifications and replies then come from your address, not from no-reply@formester.com."
      :mockupHtml="heroMockupHtml"
      layout="split"
      :badge="{ text: 'SMTP integration' }"
      :buttons="heroButtons"
      trustText="Included in the free plan."
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${TEAM_COUNT} teams worldwide`" showTrustBadges class="page-component-item" />

    <CardGrid
      eyebrow="Why it matters"
      :title="plain('Why send form emails from your own address')"
      columns="3"
      :cards="reasons"
      class="page-component-item"
    />

    <section id="providers" class="smtp page-component-item">
      <div class="smtp__inner">
        <SectionHeader
          eyebrow="Email services"
          :title="plain('Connect your forms to SendGrid, Mailgun, Brevo, and more')"
          description="Your form’s notifications and autoresponders are then sent through that service. Pick yours, open its guide to get your SMTP credentials, and enter them in Formester."
        />
        <nav class="smtp__nav" aria-label="Email services">
          <a v-for="s in services" :key="s.id" :href="`#${s.id}`">{{ s.name }}</a>
        </nav>
        <div class="smtp__grid">
          <article v-for="s in services" :id="s.id" :key="s.id" class="smtp__card">
            <h3>{{ s.name }} form integration</h3>
            <h4>{{ s.heading || `${s.name} SMTP settings` }}</h4>
            <dl>
              <div>
                <dt>SMTP server</dt>
                <dd>
                  <code>{{ s.server }}</code>
                </dd>
              </div>
              <div>
                <dt>Port</dt>
                <dd>
                  <code>{{ s.port || '587' }}</code>
                </dd>
              </div>
              <div>
                <dt>Username</dt>
                <dd>{{ s.username }}</dd>
              </div>
              <div>
                <dt>Password</dt>
                <dd>{{ s.password }}</dd>
              </div>
            </dl>
            <p>{{ s.find }}</p>
            <p v-if="s.note">{{ s.note }}</p>
            <p class="smtp__links">
              <a :href="s.providerGuide" target="_blank" rel="noopener">{{ s.name }} guide</a>
              <a v-if="s.guide" :href="s.guide" target="_blank" rel="noopener">Formester setup guide</a>
            </p>
          </article>
        </div>
        <p class="smtp__note">
          Using <NuxtLink to="/integrations/gmail/">Gmail</NuxtLink> or
          <NuxtLink to="/integrations/outlook/">Outlook</NuxtLink>? You don’t need any of these. Sign in to your account
          and Formester connects it for you. If your service isn’t here, choose Other in Formester and enter the details
          it gives you.
        </p>
      </div>
    </section>

    <StickyStepsSection
      badge="Set it up"
      heading="How to connect your email service"
      description="You do this once. After that, every form can use the account."
      background="var(--bg-primary)"
      :steps="steps"
      :buttons="[]"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="plain('What people say about Formester')"
      :testimonials="testimonials"
      background="var(--bg-grey-50)"
      class="page-component-item"
    />

    <FaqSection centered :title="plain('SMTP integration FAQs')" :faqList="faqList" class="page-component-item" />

    <CtaDark
      heading="Send form emails from your own domain"
      description="Connect your email service, choose it as the sender, and send yourself a test."
      :buttons="[{ id: 1, text: 'Get started free', link: SIGN_UP, type: 'Primary' }]"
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

const PAGE_URL = 'https://formester.com/features/smtp-integration/'
const SIGN_UP = 'https://app.formester.com/users/sign_up'
const HELP = 'https://help.formester.com/en/article/'
const META_TITLE = 'SMTP Integration for Forms: SendGrid, Mailgun, Brevo & More'
const META_DESCRIPTION =
  'Send form emails from your own domain. Get the SMTP settings for SendGrid, Mailgun, Amazon SES, Brevo, Zoho, and more, and where to find your credentials.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const plain = (text) => [{ id: 1, text, highlight: false }]

const heroTitle = [
  { id: 1, text: 'SMTP integration: send form emails ', highlight: false },
  { id: 2, text: 'from your own domain', highlight: true },
]
const heroButtons = [
  { id: 1, text: 'Get started free', link: SIGN_UP, type: 'Primary', showArrow: true },
  { id: 2, text: 'See SMTP settings', link: '#providers', type: 'Secondary' },
]

const field = (label, value) => `<div class='fm-field'><span>${label}</span><b>${value}</b></div>`
const heroMockupHtml = `<div class='fm-stack' role='img' aria-label='SMTP account details in Formester, and a form email sent from forms@brightlane.co'>
  <div class='fm-form'>
    <p class='fm-title'>Add SMTP account</p>
    <div class='fm-pair'>${field('SMTP server', 'smtp.sendgrid.net')}${field('Port', '587')}</div>
    <div class='fm-pair'>${field('From name', 'Bright Lane')}${field('From address', 'forms@brightlane.co')}</div>
    <div class='fm-button'>Add account</div>
  </div>
  <div class='fm-mail'>
    <div class='fm-mail__head'><b>We got your booking request</b><span>From Bright Lane, forms@brightlane.co</span></div>
    <div class='fm-mail__foot'>Hi Maya, thanks for your request. We’ll confirm your table today.</div>
  </div>
</div>`

const reasons = [
  {
    title: 'People know who it’s from',
    body: 'A confirmation from forms@yourcompany.com is easier to recognize than one from a form tool.',
  },
  {
    title: 'You write the email',
    body: 'With your own account connected, you can change the subject and text of your form notifications and add answers from the form.',
  },
  {
    title: 'You keep your email service',
    body: 'Sending limits, reports, and domain settings stay in the account you already use. Formester only sends through it.',
  },
]

// Settings come from each provider's own guide, linked in providerGuide (checked 30 Dec 2026).
const services = [
  {
    id: 'sendgrid',
    name: 'SendGrid',
    server: 'smtp.sendgrid.net',
    username: 'The word apikey',
    password: 'Your SendGrid API key',
    find: 'In SendGrid, go to Settings, then API Keys, and create a key that is allowed to send mail. SendGrid shows the key only once, so copy it right away.',
    providerGuide: 'https://www.twilio.com/docs/sendgrid/for-developers/sending-email/integrating-with-the-smtp-api',
    guide: `${HELP}sendgrid-integration-1ny64j6/`,
  },
  {
    id: 'mailgun',
    name: 'Mailgun',
    server: 'smtp.mailgun.org',
    username: 'The full address of your SMTP user',
    password: 'The password for that SMTP user',
    find: 'In Mailgun, go to Sending, then Domain Settings. Choose your domain and open the SMTP Credentials tab.',
    note: 'If your domain is in Mailgun’s EU region, the server is smtp.eu.mailgun.org.',
    providerGuide: 'https://documentation.mailgun.com/docs/mailgun/user-manual/sending-messages/send-smtp',
    guide: `${HELP}mailgun-integration-u3twqq/`,
  },
  {
    id: 'amazon-ses',
    name: 'Amazon SES',
    server: 'email-smtp.us-east-1.amazonaws.com',
    username: 'Your SES SMTP username',
    password: 'Your SES SMTP password, not your AWS keys',
    find: 'In the SES console, open SMTP settings and choose Create SMTP Credentials. Replace us-east-1 in the server name with your own AWS region.',
    note: 'New SES accounts can only email verified addresses until AWS gives you production access.',
    providerGuide: 'https://docs.aws.amazon.com/ses/latest/dg/smtp-credentials.html',
    guide: `${HELP}amazon-ses-integration-1lkthw1/`,
  },
  {
    id: 'brevo',
    name: 'Brevo',
    server: 'smtp-relay.brevo.com',
    username: 'Your Brevo SMTP login',
    password: 'Your SMTP key, not an API key',
    find: 'Both are on the SMTP & API page in Brevo. Save the key when you create it, because Brevo later shows only its last few characters.',
    providerGuide: 'https://help.brevo.com/hc/en-us/articles/7924908994450-Send-transactional-emails-using-Brevo-SMTP',
  },
  {
    id: 'zoho-mail',
    name: 'Zoho Mail',
    server: 'smtppro.zoho.com',
    username: 'Your full email address',
    password: 'Your Zoho password, or an app password if you use two-factor sign-in',
    find: 'This server is for paid accounts with their own domain. Free and personal accounts use smtp.zoho.com. Your Zoho Mail settings show the exact one for your account.',
    note: 'Set the from address in Formester to the same address you sign in with, or one of its aliases.',
    providerGuide: 'https://www.zoho.com/mail/help/zoho-smtp.html',
  },
  {
    id: 'resend',
    name: 'Resend',
    server: 'smtp.resend.com',
    username: 'The word resend',
    password: 'Your Resend API key',
    find: 'Verify your domain in Resend first, then create an API key and use it as the password.',
    providerGuide: 'https://resend.com/docs/send-with-smtp',
  },
  {
    id: 'smtp2go',
    name: 'SMTP2GO',
    heading: 'SMTP2GO settings',
    server: 'mail.smtp2go.com',
    port: '2525',
    username: 'Your SMTP username',
    password: 'Your SMTP password',
    find: 'In SMTP2GO, go to Sending, then SMTP Users, to see both. If port 2525 doesn’t work, use 587.',
    providerGuide: 'https://support.smtp2go.com/hc/en-gb/articles/223087627-SMTP-Settings',
  },
  {
    id: 'postmark',
    name: 'Postmark',
    server: 'smtp.postmarkapp.com',
    username: 'Your Server API token',
    password: 'The same Server API token',
    find: 'In Postmark, open your server, then a message stream, then Settings to find the token. Check that SMTP is turned on for that server.',
    providerGuide: 'https://postmarkapp.com/developer/user-guide/send-email-with-smtp',
  },
  {
    id: 'mailjet',
    name: 'Mailjet',
    server: 'in-v3.mailjet.com',
    username: 'Your Mailjet API key',
    password: 'Your Mailjet secret key',
    find: 'Both are on the SMTP settings page in Mailjet. The secret key is shown only once, when you create it.',
    providerGuide:
      'https://documentation.mailjet.com/hc/en-us/articles/360043229473-How-can-I-configure-my-SMTP-parameters',
  },
]

const steps = [
  {
    id: 1,
    title: 'Add an integration',
    description:
      'In Formester, open Integrations and choose Gmail, Outlook, or Custom SMTP. For Custom SMTP, pick your service from the list or enter your own server.',
  },
  {
    id: 2,
    title: 'Enter your details',
    description:
      'Type the username, password, port, and SMTP server, then the name and address your emails should come from. Formester tests the connection before it saves the account.',
  },
  {
    id: 3,
    title: 'Choose it as the sender',
    description:
      'Open the email notifications or autoresponder of your form and pick the account under SMTP Integration. Submit a test to see the email.',
  },
]

// Verbatim excerpts, the same ones as on /google-forms-alternative/.
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'The submission results page is nicely laid out as a table of entries … PDF and emailing options are solid and easy to use.',
  },
  {
    id: 2,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Their support is top notch. They reply quickly for any query and also help in technical queries and troubleshooting.',
  },
  {
    id: 3,
    name: 'Heléne Jordaan',
    position: 'Trustpilot review',
    comment: 'The free plan is the best out of all the options I’ve compared. The AI is also very helpful.',
  },
]

const faqList = [
  {
    id: 1,
    header: 'What is SMTP integration?',
    body: 'SMTP is the standard way to send email from one system through another. With SMTP integration, Formester sends your form emails through your own email service, so they come from your address.',
  },
  {
    id: 2,
    header: 'Which email services can I connect?',
    body: 'You can sign in with Gmail or Outlook, or use Custom SMTP for SendGrid, Mailgun, Amazon SES, Brevo, Zoho Mail, Resend, SMTP2GO, Postmark, Mailjet, your company’s mail server, and any other service that gives you SMTP details.',
  },
  {
    id: 3,
    header: 'What are SMTP credentials?',
    body: 'They are the username and password a system needs to send email through your email service. Some services give you a separate SMTP username and password. Others, such as SendGrid and Resend, use an API key as the password.',
  },
  {
    id: 4,
    header: 'Which SMTP port should I use?',
    body: 'Start with 587. It works with most email services. If your service asks for SSL, use 465. If your service offers port 2525, you can try it when 587 is blocked.',
  },
  {
    id: 5,
    header: 'Can I send Google Forms emails through Mailgun?',
    body: 'Google Forms has no setting for Mailgun or another SMTP service. In Formester you can import your Google Form, connect Mailgun, and send its emails from your own domain.',
  },
  {
    id: 6,
    header: 'Which form emails use my account?',
    body: 'The ones you choose it for. You can pick it as the sender for notifications to your team and for autoresponders to the people who fill in your form.',
  },
  {
    id: 7,
    header: 'Is SMTP integration free?',
    body: 'Yes. It is included in Formester’s free plan. Your email service may charge you for the emails you send.',
  },
]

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
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
      { '@type': 'ListItem', position: 2, name: 'Features', item: 'https://formester.com/features/' },
      { '@type': 'ListItem', position: 3, name: 'SMTP Integration', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: [faq.body, faq.linkText].filter(Boolean).join(' ') },
    })),
  },
])
</script>

<style scoped src="@/assets/css/pages/form-mockups.css"></style>
<style scoped>
.smtp {
  padding: var(--space-16) var(--space-6);
  background: var(--bg-grey-50);
}
.smtp__inner {
  max-width: 1120px;
  margin: 0 auto;
}
.smtp__nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: var(--space-8);
}
.smtp__nav a {
  padding: 8px 16px;
  border: 1px solid var(--border-violet);
  border-radius: var(--r-full);
  background: var(--bg-primary);
  font-size: var(--fs-md);
  font-weight: var(--fw-medium);
  color: var(--violet-600);
  text-decoration: none;
}
.smtp__nav a:hover {
  background: var(--bg-violet-50);
}
.smtp__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-6);
}
.smtp__card {
  display: flex;
  flex-direction: column;
  padding: var(--space-6);
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  background: var(--bg-primary);
  scroll-margin-top: 120px;
}
.smtp__card:target {
  border-color: var(--violet-500);
}
.smtp__card h4 {
  margin: 0 0 10px;
  font-size: var(--fs-md);
  font-weight: var(--fw-medium);
  color: var(--fg-2);
}
.smtp__card h3 {
  margin: 0 0 6px;
  font-size: var(--fs-lg);
  font-weight: var(--fw-bold);
  color: var(--fg-1);
}
.smtp__card dl {
  margin: 0 0 var(--space-4);
}
.smtp__card dl > div {
  padding: 10px 0;
  border-top: 1px solid var(--border-light);
}
.smtp__card dt {
  font-size: var(--fs-sm);
  font-weight: var(--fw-medium);
  color: var(--fg-2);
}
.smtp__card dd {
  margin: 2px 0 0;
  font-size: var(--fs-md);
  color: var(--fg-1);
}
.smtp__card code {
  font-size: 15px;
  color: var(--fg-1);
  overflow-wrap: anywhere;
}
.smtp__card p {
  margin: 0 0 12px;
  font-size: var(--fs-md);
  color: var(--fg-2);
}
.smtp__card .smtp__links {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 20px;
  margin: auto 0 0;
}
.smtp__links a {
  font-weight: var(--fw-semibold);
  color: var(--violet-600);
}
.smtp__note {
  margin: var(--space-6) 0 0;
  font-size: var(--fs-md);
  text-align: center;
  color: var(--fg-2);
}
.smtp__note a {
  color: var(--violet-600);
}
@media (max-width: 1000px) {
  .smtp__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 680px) {
  .smtp__grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .smtp__card dl > div {
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr);
    align-items: baseline;
    gap: 12px;
  }
}
</style>
