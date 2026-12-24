<template>
  <div class="pm-page">
    <AiHero
      ref="hero"
      type="Form"
      buttonText="Create my poll"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${TEAM_COUNT} teams worldwide`" showTrustBadges class="page-component-item" />

    <section id="ready-polls" class="pm-ready page-component-item">
      <div class="pm-ready__inner">
        <SectionHeader eyebrow="Ready polls" :title="readyTitle" :description="readyDescription" />
        <ul class="pm-ready__list">
          <li v-for="poll in readyPolls" :key="poll.question" class="pm-ready__item">
            <span class="pm-ready__use">{{ poll.use }}</span>
            <h3 class="pm-ready__question">{{ poll.question }}</h3>
            <p class="pm-ready__answers">{{ poll.answers.join(' · ') }}</p>
            <FButton
              variant="secondary"
              size="sm"
              :aria-label="`Use this poll: ${poll.question}`"
              @click="hero.fillPrompt(readyPrompt(poll))"
            >
              Use this poll
            </FButton>
          </li>
        </ul>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="How it works"
      heading="How to create a poll online"
      description="Describe your poll in the box above, or start from a blank form and add the question yourself. Either way, you can edit every word before anyone votes."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <CardGrid
      id="poll-types"
      eyebrow="Poll types"
      description="Use this poll creator for a quick vote between friends, or for a question you send to every customer."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="typesTitle"
      :cards="typeCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="picture-polls"
      eyebrow="Picture polls"
      :title="pictureTitle"
      :rows="pictureRows"
      class="page-component-item"
    />

    <section id="anonymous-polls" class="pm-anon page-component-item">
      <div class="pm-anon__inner">
        <SectionHeader eyebrow="Anonymous polls" :title="anonTitle" :description="anonDescription" />
        <table class="pm-anon__table">
          <thead>
            <tr>
              <th scope="col">Saved with each vote</th>
              <th scope="col">Normal poll</th>
              <th scope="col">Anonymous poll</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in anonRows" :key="row.what">
              <th scope="row">{{ row.what }}</th>
              <td>{{ row.normal }}</td>
              <td>{{ row.anonymous }}</td>
            </tr>
          </tbody>
        </table>
        <p class="pm-anon__note">
          Answers are always saved as people type them. For an anonymous poll, leave out questions that ask for a name
          or an email.
        </p>

        <h3 class="pm-fair__title">How to stop people voting twice</h3>
        <p class="pm-fair__text">
          Open <strong>Settings</strong>, then <strong>Access and scheduling</strong>, and turn on
          <strong>Prevent duplicate submissions</strong>. Then choose what to check:
        </p>
        <ul class="pm-fair__text pm-fair__list">
          <li>
            <strong>IP Address:</strong> one vote per internet connection. People on the same office or school Wi-Fi
            often share one, so only the first of them can vote.
          </li>
          <li>
            <strong>An email question:</strong> one vote per email address. You will see who voted, so tell people
            before they answer.
          </li>
        </ul>
        <p class="pm-fair__text">
          The IP check needs the address that anonymous mode hides, so the two don’t work together. Pick the one that
          matters more for your vote.
        </p>
      </div>
    </section>

    <section id="share" class="pm-share page-component-item">
      <div class="pm-share__inner">
        <SectionHeader eyebrow="Share your poll" :title="shareTitle" :description="shareDescription" />
        <div class="pm-share__grid">
          <ul class="pm-share__list">
            <li v-for="way in shareWays" :key="way.title" class="pm-share__item">
              <span class="pm-share__icon"><LucideIcon :name="way.icon" :size="20" /></span>
              <div>
                <h3 class="pm-share__title">{{ way.title }}</h3>
                <p class="pm-share__text">
                  {{ way.body }}
                  <NuxtLink v-if="way.link" :to="way.link">{{ way.linkText }}</NuxtLink>
                </p>
              </div>
            </li>
          </ul>
          <div class="pm-share__mock" aria-hidden="true">
            <div class="pm-share__bar"><span></span><span></span><span></span></div>
            <div class="pm-share__page">
              <i style="width: 46%"></i>
              <i style="width: 92%"></i>
              <i style="width: 84%"></i>
              <i style="width: 58%"></i>
              <div class="pm-share__poll" v-html="shareMock"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <AlternatingRows
      id="results"
      eyebrow="Poll results"
      background="var(--gray-25, #fcfcfd)"
      :title="resultsTitle"
      :rows="resultsRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="google-forms"
      eyebrow="Formester or Google Forms"
      colThem="Google Forms"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="pm-more">
      Staying with Google? Read
      <NuxtLink to="/blog/how-to-make-a-poll-on-google-forms/">how to make a poll on Google Forms</NuxtLink>. To see
      more tools side by side, read our list of the <NuxtLink to="/blog/best-poll-maker/">best poll makers</NuxtLink>.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Free to start"
      heading="Ask your question and start collecting votes"
      description="Create your poll for free, share one link, and see the votes in one place."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FButton from '@/components/UI/FButton.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import LucideIcon from '@/components/LucideIcon.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up'
const PAGE_URL = 'https://formester.com/poll-maker/'
const META_TITLE = 'Free Online Poll Maker: Create a Poll in Minutes | Formester'
const META_DESCRIPTION =
  'Create a poll for free. Describe it and AI writes the question and answers, then share a link or QR code. Voters don’t need an account.'
const DATE_MODIFIED = '2026-12-24'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const hero = useTemplateRef('hero')

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

// Hero: the live AI form generator. A poll is a form with one choice question.
const heroTitle = [
  { text: 'Free online ', highlight: false, color: '#000000', bold: false },
  { text: 'poll maker', highlight: true, color: '#000000', bold: false },
]
const heroDescription =
  'Describe your poll and AI writes the question and the answers. Share it with a link or a QR code. People can vote on any device, without an account.'
const heroPlaceholder =
  'Describe your poll. Example: Where should the team go for lunch on Friday? Pizza, sushi, tacos, or salad.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Team lunch',
    text: 'Create a one-question poll asking where the team should go for lunch on Friday, with four answers: pizza, sushi, tacos, and salad.',
  },
  {
    id: 2,
    label: 'Next feature',
    text: 'Create a poll asking customers which of five features we should build next. Let them pick up to two, and add an optional question asking why.',
  },
  {
    id: 3,
    label: 'Class check-in',
    text: 'Create a classroom poll asking how well students understood today’s lesson, with four answers from not yet to very well, and an optional box for questions.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Free plan' },
  { id: 2, text: 'No credit card' },
  { id: 3, text: 'Voters don’t need an account' },
]

// Ready polls: a click puts the poll in the box at the top. Nothing is generated until the visitor presses the button.
const readyTitle = plain('Start with a ready poll')
const readyDescription =
  'Pick one and it fills the box at the top of the page. Change the question or the answers, then create it.'
const readyPolls = [
  {
    use: 'Team',
    question: 'What should we do for our next team outing?',
    answers: ['Bowling', 'Escape room', 'Picnic', 'Cooking class'],
  },
  {
    use: 'Work',
    question: 'Which days do you want to work from the office?',
    answers: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    several: true,
  },
  {
    use: 'Customers',
    question: 'How did you hear about us?',
    answers: ['Search', 'Social media', 'A friend', 'An event'],
  },
  {
    use: 'Product',
    question: 'What stops you from using our app more often?',
    answers: ['Price', 'Missing features', 'Hard to use', 'No time'],
  },
  {
    use: 'Classroom',
    question: 'Which topic should we go over again before the test?',
    answers: ['Fractions', 'Decimals', 'Percentages', 'Word problems'],
    several: true,
  },
  {
    use: 'Events',
    question: 'How was the length of today’s event?',
    answers: ['Too short', 'About right', 'Too long'],
  },
  {
    use: 'Community',
    question: 'What should the neighborhood fund pay for first?',
    answers: ['Playground', 'Street lights', 'Community garden', 'Bike racks'],
  },
  {
    use: 'Friends',
    question: 'What are we doing on Saturday night?',
    answers: ['Board games', 'Dinner out', 'Karaoke', 'Staying in'],
  },
]
const readyPrompt = ({ question, answers, several }) =>
  `Create a one-question poll. Question: ${question} Answers: ${answers.join(', ')}. ${
    several ? 'Let people pick more than one answer.' : 'Let people pick one answer.'
  }`

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='pm-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Create a free poll', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Write the question',
    description:
      'Ask one thing, and keep the answers short. The poll generator above drafts both for you. In a blank form, add a Single Choice field and type them in.',
    rawHtml: shot(
      '90a9656ce9b8e681_poll_maker_step_1_question',
      930,
      690,
      'A poll question in the Formester builder asking where to go for lunch on Friday, with the answers pizza, sushi, tacos and salad',
    ),
  },
  {
    id: 2,
    title: 'Choose how people vote',
    description:
      'Let people pick one answer or several. You can cap how many they choose, and mix up the order so the first answer doesn’t get extra votes.',
    rawHtml: shot(
      '19e34bd30451935f_poll_maker_step_2_options',
      790,
      625,
      'Multiple Choice settings in Formester with Randomize Options on and a selection limit of 2',
    ),
  },
  {
    id: 3,
    title: 'Decide when voting ends',
    description:
      'Set a closing date, or close the poll after a number of votes. This is also where you block repeat votes.',
    rawHtml: shot(
      '0369bdebe8d8ab79_poll_maker_step_3_settings',
      650,
      720,
      'Access settings in Formester: form open date, form close date, submission limit, and Prevent duplicate submissions turned on',
    ),
  },
  {
    id: 4,
    title: 'Publish and share the poll',
    description:
      'You need a free account to publish, so your votes are saved. Then open the Share tab to copy the link or make a QR code.',
    rawHtml: shot(
      '69cf7638ebceeb23_poll_maker_step_4_share',
      1040,
      735,
      'The Share tab in Formester with the poll link, a Generate QR Code button, and social share icons',
    ),
  },
]

// Small drawings of a poll, in the app's own field style.
const option = (label, picked, square) =>
  `<div style='display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid ${picked ? '#6434d0' : '#eaecf0'};border-radius:8px;background:${picked ? '#f0ebfa' : '#fff'};font-size:12px;color:#101828;'><span style='flex:none;width:13px;height:13px;border-radius:${square ? '4px' : '50%'};box-sizing:border-box;border:${picked ? '4px solid #6434d0' : '1px solid #d0d5dd'};background:#fff;'></span>${label}</div>`
const pollMock = (question, answers, picked, square = false) =>
  `<div style='display:grid;gap:6px;text-align:left;'><div style='font-size:12.5px;font-weight:600;color:#101828;'>${question}</div>${answers.map((a, i) => option(a, picked.includes(i), square)).join('')}</div>`

const typesTitle = plain('Make a poll for any kind of vote')
const typeCards = [
  {
    title: 'Pick one answer',
    body: 'Everyone gets one choice, and the answer with the most votes wins.',
    mockHtml: pollMock('Which day works for the picnic?', ['Saturday', 'Sunday', 'Either day'], [1]),
  },
  {
    title: 'Pick several answers',
    body: 'Let people choose more than one, and set the most they can pick. It works well for long lists.',
    mockHtml: pollMock('Pick up to two features', ['Dark mode', 'Mobile app', 'Calendar sync'], [0, 2], true),
  },
  {
    title: 'Classroom polls',
    body: 'Check if students followed the lesson. They open the link on a phone or laptop and answer without signing up.',
    mockHtml: pollMock('How well did you understand today’s lesson?', ['Not yet', 'Mostly', 'Very well'], [1]),
  },
  {
    title: 'Event polls',
    body: 'Put the poll’s QR code on a slide or a poster. People scan it with their phone camera and vote.',
    mockHtml: pollMock('Which topic should we cover next?', ['Pricing', 'Hiring', 'Marketing'], [2]),
    link: '/features/qr-code-generator/',
    linkText: 'QR codes for forms',
  },
  {
    title: 'Team votes',
    body: 'Settle a decision without another meeting. Send the link in chat and close the vote on a set date.',
    mockHtml: pollMock('Move the weekly meeting to Tuesday?', ['Yes', 'No', 'Either is fine'], [0]),
    link: '/features/form-limiter/',
    linkText: 'Set a closing date',
  },
  {
    title: 'Polls with a follow-up',
    body: 'A vote tells you what people chose. Add a text question below it to find out why.',
    mockHtml: `${pollMock('Would you come again?', ['Yes', 'No'], [0])}<div style='margin-top:8px;padding:9px 10px;border:1px solid #eaecf0;border-radius:8px;background:#fff;font-size:12px;color:#697586;text-align:left;'>What did you like most?</div>`,
    link: '/ai-survey-generator/',
    linkText: 'Need a full survey?',
  },
]

const pictureTitle = plain('Create a poll with pictures')
const pictureRows = [
  {
    title: 'Let people vote on what they see',
    body: 'Some choices are hard to describe in words, like two logos or three cake designs. Use a Picture Choice field and add an image to each answer.',
    bullets: [
      { text: 'Compare logos, product photos, outfits, or room layouts.' },
      { text: 'Add a short label under each picture.' },
      { text: 'Let people pick one picture or several.' },
    ],
    mediaHtml: shot(
      '43796169bcd5604c_poll_maker_picture_poll',
      1420,
      660,
      'A picture poll made in Formester asking which of three café logos to use, with the oak leaf logo selected',
    ),
  },
]

// Checked in the app: anonymous mode saves N/A for the IP address, browser and referrer.
const anonTitle = plain('Run an anonymous poll')
const anonDescription =
  'Use one when people may hold back if their vote can be traced to them. Turn on Anonymous submission in the General settings, and Formester stops saving the details that point to a voter.'
const anonRows = [
  { what: 'IP address', normal: 'Yes', anonymous: 'No' },
  { what: 'Browser and device', normal: 'Yes', anonymous: 'No' },
  { what: 'Page they came from', normal: 'Yes', anonymous: 'No' },
  { what: 'Time of the vote', normal: 'Yes', anonymous: 'Yes' },
  { what: 'Their answers', normal: 'Yes', anonymous: 'Yes' },
]

const shareTitle = plain('Share your poll where people already are')
const shareDescription =
  'More people vote when the poll is easy to reach. After you publish, you can use any of these, or all of them.'
const shareWays = [
  {
    icon: 'link',
    title: 'Send the link',
    body: 'Copy it from the Share tab and paste it in a group chat, a text, or a calendar invite.',
  },
  {
    icon: 'qr-code',
    title: 'Print or show a QR code',
    body: 'Download it and add it to a poster, a table card, or your last slide.',
    link: '/features/qr-code-generator/',
    linkText: 'Make a QR code',
  },
  {
    icon: 'app-window',
    title: 'Add it to your website',
    body: 'Place the poll inside a page, or open it as a popup or a side panel.',
    link: '/features/embed-forms/',
    linkText: 'See the embed options',
  },
  {
    icon: 'mail',
    title: 'Put the question in an email',
    body: 'Paste the code into an email tool like Mailchimp. Readers click an answer, and the poll opens with it already picked.',
    link: '/features/embed-form-in-email/',
    linkText: 'Embed a form in email',
  },
  {
    icon: 'share-2',
    title: 'Post it on social media',
    body: 'The Share tab has buttons for Facebook, X, and LinkedIn.',
  },
]
const shareMock = pollMock('Which topic should we write about next?', ['Recipes', 'Travel', 'Home projects'], [1])

const resultsTitle = plain('See the results, and choose who else can')
const resultsRows = [
  {
    title: 'You get a chart for every choice question',
    body: 'Open the Summary tab in your poll’s results. The chart shows the number of votes and the share for every answer.',
    bullets: [
      { text: 'Filter the summary to look at one group of votes.' },
      { text: 'Download a chart as an image, or the full summary as a PDF.' },
    ],
    mediaHtml: shot(
      '119815a9a9dd23c8_poll_maker_results_owner',
      1660,
      890,
      'Poll results in Formester: sushi 36%, tacos 31%, pizza 23% and salad 10% of 39 votes',
    ),
  },
  {
    title: 'Voters can see the results too',
    body: 'This is off until you want it. Turn on Show Results Button on the thank-you page, and people can open the results after they vote.',
    bullets: [
      { text: 'The button appears once 5 people have voted. You can change that number.' },
      { text: 'Keep it off when early results could sway later votes.' },
    ],
    mediaHtml: shot(
      'b1ee57be6893a6e7_poll_maker_results_voter',
      1360,
      1020,
      'The results page a voter sees in Formester, with their own answer, tacos, marked in a darker bar',
    ),
  },
]

const compareTitle = plain('Formester vs Google Forms for polls')
const compareDescription =
  'Google Forms works well when everyone voting already has a Google account. The biggest difference is how each tool stops repeat votes.'
const compareRows = [
  {
    feature: 'Limit repeat votes',
    us: 'By IP address or by email, with no sign-in',
    them: 'One response per person, and voters must sign in to Google',
  },
  {
    feature: 'Pictures as answers',
    us: 'Picture Choice field',
    them: 'An image on each option',
  },
  {
    feature: 'Show results to voters',
    us: 'A button after they vote, once enough people have voted',
    them: 'A link to the summary after they vote',
  },
  {
    feature: 'Look and feel',
    us: 'Your own colors, fonts, and logo',
    them: 'Header image, theme color, and fonts',
  },
]

const testimonialsHeading = plain('What people say about Formester')
const testimonials = [
  {
    id: 1,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester is really easy to use and an exceptional alternative for Typeform. We use it for call for papers, lead registrations, feedback and surveys and it cannot be simpler.',
  },
  {
    id: 2,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    comment:
      'I was searching for a long time for a product I could use to send newsletters and surveys to my database. I tried so many different types of software and I found many of them difficult to use and slow to learn how to operate. But Formester was super easy to set up, and the usability is seamless! I highly recommend!',
  },
  {
    id: 3,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment: 'I really enjoy Formester. It’s clean and straight-forward and it does well, what it is supposed to do.',
  },
]

const faqTitle = plain('Poll maker questions')
const faqList = [
  {
    id: 1,
    header: 'Is Formester’s poll maker free?',
    body: 'Yes. Formester’s free plan includes unlimited polls, unlimited responses, and every question type. Free polls show a small Made with Formester badge, which you can remove on a paid plan.',
  },
  {
    id: 2,
    header: 'Can I create a poll on Formester without signing up?',
    body: 'You can build and preview a poll on Formester’s poll maker page without an account. To publish it and collect votes, you need a free account. You don’t need a credit card.',
  },
  {
    id: 3,
    header: 'Do voters need a Formester account?',
    body: 'No. Anyone with the link or QR code can vote in a Formester poll from a phone or a computer, without signing in or installing an app.',
  },
  {
    id: 4,
    header: 'Can I make a straw poll?',
    body: 'Yes. A straw poll is a quick, informal vote that shows what a group thinks before a real decision. Ask one question, add a few answers, and share the link.',
  },
  {
    id: 5,
    header: 'Can I use Formester for polls during a live talk?',
    body: 'Yes, Formester works well if you want people to vote from a link or QR code and look at the results afterwards. If you want the results to appear on your slides while people vote, use a presentation tool like Slido or Mentimeter.',
  },
  {
    id: 6,
    header: 'Can I use Formester for an official election?',
    body: 'Formester works as an online voting tool for informal decisions, like a team vote or a club survey. It doesn’t check who each voter is, so use a dedicated election service for a legal or official vote.',
  },
  {
    id: 7,
    header: 'How does the AI poll maker work?',
    body: 'You describe the poll in a sentence, and AI builds a form with your question and answers. You can change the wording, add or remove answers, and pick your own colors before you share it.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Create a free poll', type: 'Primary', showArrow: true }]

useLocalizedHead()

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
    '@type': 'SoftwareApplication',
    name: 'Formester Poll Maker',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://formester.com/' },
      { '@type': 'ListItem', position: 2, name: 'Poll Maker', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped src="../assets/css/pages/poll-maker.css"></style>
