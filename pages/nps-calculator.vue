<template>
  <div class="if-page">
    <section class="nps-hero page-component-item">
      <SectionHeader
        tag="h1"
        size="xl"
        eyebrow="Free tool"
        :title="heroTitle"
        description="Type how many people gave you a low, middle, or high score. Your Net Promoter Score shows right away, with no sign-up."
      />

      <div class="nps-card">
        <div class="nps-form">
          <div class="nps-tabs">
            <WorkflowPreviewTabs :model-value="mode" id-prefix="nps" :tabs="tabs" @update:model-value="switchTo" />
          </div>
          <div :id="`nps-panel-${mode}`" class="nps-fields" role="tabpanel" :aria-labelledby="`nps-tab-${mode}`">
            <template v-if="mode === 'totals'">
              <label
                v-for="group in resultGroups"
                :key="group.key"
                class="nps-total"
                :style="{ '--group': group.color }"
              >
                <span class="nps-group__name">
                  {{ group.name }} <span>scored {{ group.range }}</span>
                </span>
                <strong class="nps-percent">{{ group.percent }}%</strong>
                <input
                  v-model="totals[group.key]"
                  class="nps-number"
                  type="number"
                  min="0"
                  step="1"
                  inputmode="numeric"
                  placeholder="0"
                />
              </label>
            </template>
            <div v-else class="nps-groups">
              <fieldset
                v-for="group in resultGroups"
                :key="group.key"
                class="nps-group"
                :style="{ '--group': group.color }"
              >
                <legend class="nps-group__name">
                  {{ group.name }} <span>{{ group.count.toLocaleString('en-US') }} ({{ group.percent }}%)</span>
                </legend>
                <div class="nps-group__inputs">
                  <label v-for="score in group.scores" :key="score" class="nps-input">
                    <span class="nps-input__score">{{ score }}</span>
                    <input
                      v-model="counts[score]"
                      class="nps-number"
                      type="number"
                      min="0"
                      step="1"
                      inputmode="numeric"
                      placeholder="0"
                      :aria-label="`Number of people who scored ${score}`"
                      @input="totals = {}"
                    />
                  </label>
                </div>
              </fieldset>
            </div>
            <FButton variant="violet-outline" size="sm" @click="result.total ? clear() : fillExample()">
              {{ result.total ? 'Clear the numbers' : 'Try example numbers' }}
            </FButton>
            <p v-if="result.total" class="nps-note">{{ sizeNote }}</p>
          </div>
        </div>

        <div class="nps-result">
          <div aria-live="polite">
            <p class="nps-result__label">Your NPS</p>
            <p class="nps-result__score">{{ result.total ? result.score : '?' }}</p>
            <div class="nps-scale" aria-hidden="true">
              <div class="nps-scale__bar">
                <span v-if="result.total" class="nps-scale__marker" :style="{ left: `${(result.score + 100) / 2}%` }" />
              </div>
              <div class="nps-scale__labels"><span>-100</span><span>0</span><span>100</span></div>
            </div>
            <p class="nps-result__meaning">{{ meaning }}</p>
            <p v-if="result.total" class="nps-result__next">{{ npsNextStep(result) }}</p>
          </div>
          <FButton :href="TEMPLATE_URL" size="lg" class="nps-result__cta">Create your own NPS survey for free</FButton>
        </div>
      </div>
    </section>

    <AlternatingRows
      id="formula"
      background="var(--bg-grey-25)"
      :title="plain('How to calculate NPS')"
      :rows="formulaRows"
      class="page-component-item"
    />

    <section id="spreadsheet" class="nps-section page-component-item">
      <div class="nps-section__inner">
        <SectionHeader
          align="left"
          title="Calculate NPS in Excel or Google Sheets"
          description="Put every score in column A, one per row. Then paste this formula into any cell in another column."
          spacing="none"
        />
        <div class="nps-section__content">
          <div class="nps-formula">
            <pre><code>{{ SHEET_FORMULA }}</code></pre>
            <FButton variant="violet-outline" size="sm" aria-live="polite" @click="copyFormula">
              <component :is="copied ? IconCheck : Copy" :size="14" />
              {{ copied ? 'Copied' : 'Copy formula' }}
            </FButton>
          </div>
          <p>
            It counts the scores of 9 and 10, takes away the scores of 0 to 6, and divides by the number of answers. If
            you collect answers in Formester, you can
            <NuxtLink to="/integrations/google-sheets/">send them to Google Sheets</NuxtLink> and the score updates with
            each new one.
          </p>
        </div>
      </div>
    </section>

    <section id="good-score" class="nps-section nps-section--grey page-component-item">
      <div class="nps-section__inner">
        <SectionHeader
          align="left"
          title="What is a good NPS score?"
          description="Any score above 0 means you have more promoters than detractors."
          spacing="none"
        />
        <div class="nps-section__content">
          <p>
            How good it is depends on your industry. For example, a score of 50 looks strong, but it’s behind if your
            competitors all score above 60.
          </p>
          <ul>
            <li>Compare your score with businesses like yours, not with every company.</li>
            <li>Compare it with your own last score, and ask the question the same way each time.</li>
            <li>Read the reasons people give, because they tell you what to fix.</li>
          </ul>
        </div>
      </div>
    </section>

    <AlternatingRows
      id="survey"
      :title="plain('Get the answers for your next score')"
      :rows="surveyRows"
      class="page-component-item"
    />

    <TrustSeals :label="`Trusted by ${USER_COUNT} users worldwide`" showTrustBadges class="page-component-item" />

    <FaqSection centered title="NPS calculator questions" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Free to start"
      heading="Send your NPS survey today"
      description="Use our free NPS survey template, add your company name, and share the link with your customers."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { USER_COUNT } from '@/constants/userCount'
import { npsNextStep, npsScore } from '@/utils/npsScore'
import Copy from '@/components/icons/Copy.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import FButton from '@/components/UI/FButton.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import WorkflowPreviewTabs from '@/components/workflow-template/WorkflowPreviewTabs.vue'

const PAGE_URL = 'https://formester.com/nps-calculator/'
const TEMPLATE_URL = '/templates/net-promoter-score-nps-702/'
const GUIDE_URL = '/blog/how-to-make-a-net-promoter-score-survey/'
const META_TITLE = 'Free NPS Calculator: Get Your Net Promoter Score | Formester'
const META_DESCRIPTION =
  'Type how many promoters, passives, and detractors you have and see your NPS right away. Includes the formula, an Excel version, and what a good score is.'
const DATE_MODIFIED = '2026-12-29'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const IMAGE_BASE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const SHEET_FORMULA = '=100*(COUNTIF(A:A,">=9")-COUNTIF(A:A,"<=6"))/COUNT(A:A)'

const plain = (text) => [{ text, highlight: false }]
const image = (file, height, alt) =>
  `<img src='${IMAGE_BASE}${file}.webp' alt='${alt}' width='1600' height='${height}' loading='lazy' class='if-shot' />`

const heroTitle = [
  { text: 'NPS', highlight: false },
  { text: 'calculator', highlight: true },
]

const groups = [
  { name: 'Detractors', range: '0 to 6', key: 'detractors', color: 'var(--error)', scores: [0, 1, 2, 3, 4, 5, 6] },
  { name: 'Passives', range: '7 or 8', key: 'passives', color: 'var(--warning-500)', scores: [7, 8] },
  { name: 'Promoters', range: '9 or 10', key: 'promoters', color: 'var(--success)', scores: [9, 10] },
]

const EXAMPLE = [1, 0, 1, 2, 2, 4, 5, 8, 12, 25, 40]
const tabs = [
  { id: 'totals', label: '3 totals', icon: 'users' },
  { id: 'scores', label: 'Each score', icon: 'list-ordered' },
]
const mode = ref('totals')
const counts = ref(Array(11).fill(''))
const totals = ref({})
const clear = () => {
  counts.value = Array(11).fill('')
  totals.value = {}
}
const fillExample = () => {
  counts.value = [...EXAMPLE]
  const { detractors, passives, promoters } = npsScore(EXAMPLE)
  totals.value = { detractors, passives, promoters }
}

// Totals go in as one score from each group.
const totalsAsCounts = computed(() => {
  const list = Array(11).fill(0)
  groups.forEach(({ key, scores }) => (list[scores[0]] = totals.value[key]))
  return list
})
const result = computed(() => npsScore(mode.value === 'scores' ? counts.value : totalsAsCounts.value))
// Scores add up to totals, but totals can't be split back into scores. So scores that no longer match the totals are cleared.
// Editing a score clears the totals, so an old total never comes back.
const switchTo = (next) => {
  if (next === mode.value) return
  const { total, detractors, passives, promoters } = npsScore(counts.value)
  if (next === 'totals') {
    if (total) totals.value = { detractors, passives, promoters }
  } else if (groups.some(({ key }) => result.value[key] !== npsScore(counts.value)[key])) {
    counts.value = Array(11).fill('')
  }
  mode.value = next
}
const oneDecimal = (value) => Number(value.toFixed(1))
const resultGroups = computed(() =>
  groups.map((group) => ({
    ...group,
    count: result.value[group.key],
    percent: result.value.total ? oneDecimal((result.value[group.key] / result.value.total) * 100) : 0,
  })),
)
const meaning = computed(() => {
  const { total, promoters, detractors } = result.value
  if (!total) return 'Add your numbers to see your score.'
  if (promoters === detractors) return 'You have as many promoters as detractors.'
  return promoters > detractors
    ? 'You have more promoters than detractors.'
    : 'You have more detractors than promoters.'
})
// One person moving from promoter to detractor changes the score by two people's share.
const sizeNote = computed(() => {
  const { total } = result.value
  const points = oneDecimal(200 / total)
  if (total === 1) return 'This score comes from 1 answer. Ask more people before you rely on it.'
  const change = points < 0.1 ? 'less than 0.1 points' : `${points} ${points === 1 ? 'point' : 'points'}`
  return `With ${total.toLocaleString('en-US')} answers, one promoter becoming a detractor would lower your score by ${change}.`
})

const copied = ref(false)
const copyFormula = async () => {
  await navigator.clipboard.writeText(SHEET_FORMULA)
  copied.value = true
  setTimeout(() => (copied.value = false), 2500)
}

const formulaRows = [
  {
    title: 'NPS = % promoters minus % detractors',
    body: 'Sort your answers into three groups, then turn each group into a percentage of all your answers.',
    bullets: [
      { text: 'Promoters gave you a 9 or 10.' },
      { text: 'Passives gave you a 7 or 8. They count in the total, but you don’t subtract them.' },
      { text: 'Detractors gave you a 0 to 6.' },
      { text: 'With 60% promoters and 15% detractors, your NPS is 45.' },
    ],
    mediaHtml: image(
      'dce7172fd31ea20a_nps-score-groups',
      782,
      'NPS groups: detractors score 0 to 6, passives 7 or 8, promoters 9 or 10. 60% promoters minus 15% detractors is an NPS of 45',
    ),
  },
]

const surveyRows = [
  {
    title: 'Ask one question, then ask why',
    body: 'Our free NPS survey template asks how likely people are to recommend you, then asks for the main reason behind the score.',
    bullets: [
      { text: 'Send it as a link, or add it to your website.' },
      { text: 'Show a different follow-up question for each score.' },
      { text: 'Get unlimited responses on the free plan.' },
    ],
    link: TEMPLATE_URL,
    linkText: 'Use the NPS survey template',
    mediaHtml: image(
      '1e73d83a2e577f05_nps-survey-question',
      980,
      'NPS survey that asks how likely you are to recommend us, with a 0 to 10 scale and a follow-up question',
    ),
  },
]

const faqList = [
  {
    id: 1,
    header: 'What is a Net Promoter Score (NPS)?',
    body: 'A Net Promoter Score shows how likely your customers are to recommend you. It comes from one question, answered on a scale from 0 to 10, and it goes from -100 to 100.',
  },
  {
    id: 2,
    header: 'Is NPS a percentage?',
    body: 'No. You work it out from two percentages, but the result is a plain number. Write it as 50, not 50%.',
  },
  {
    id: 3,
    header: 'Can an NPS be negative?',
    body: 'Yes. It’s negative when you have more detractors than promoters. If 20% are promoters and 35% are detractors, your NPS is -15.',
  },
  {
    id: 4,
    header: 'Why don’t passives change my NPS?',
    body: 'You don’t add or subtract them, but they still count in the total number of answers. More passives means a smaller percentage of promoters and detractors, so your score moves closer to 0.',
  },
  {
    id: 5,
    header: 'How many answers do I need to calculate my NPS?',
    body: 'You can calculate it with any number, but small groups swing a lot. With 40 answers, one promoter becoming a detractor lowers your score by 5 points. With 400 answers, it’s half a point.',
  },
  {
    id: 6,
    header: 'What should I ask in an NPS survey?',
    body: 'Start with how likely people are to recommend you, from 0 to 10, then ask for the main reason.',
    linkText: 'See 48 NPS survey questions',
    linkUrl: GUIDE_URL,
  },
  {
    id: 7,
    header: 'Is this NPS calculator free?',
    body: 'Yes. You don’t need an account, and the numbers you type stay in your browser.',
    linkText: 'See our other free tools.',
    linkUrl: '/tools/',
  },
]

const ctaButtons = [{ id: 1, link: TEMPLATE_URL, text: 'Use the NPS survey template', type: 'Primary' }]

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
    '@type': 'WebApplication',
    name: 'Formester NPS Calculator',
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
      { '@type': 'ListItem', position: 2, name: 'NPS Calculator', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: [faq.body, faq.linkText].filter(Boolean).join(' ') },
    })),
  },
])
</script>

<style scoped src="../assets/css/pages/intake-form.css"></style>
<style scoped>
.nps-hero {
  padding: var(--space-30) var(--space-6) var(--space-20);
  background: linear-gradient(var(--bg-violet-25), var(--bg-primary));
}
.nps-card {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  max-width: 1100px;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  background: var(--bg-primary);
  box-shadow: var(--shadow-lg);
}
.nps-tabs {
  height: 52px;
  padding: 0 var(--space-6);
  border-bottom: 1px solid var(--border-light);
  background: var(--bg-grey-25);
  --tab-surface: var(--bg-primary);
}
.nps-fields,
.nps-result {
  padding: var(--space-8);
}
.nps-group {
  min-width: 0;
  margin: 0 0 var(--space-6);
  padding: 0;
  border: 0;
}
.nps-group__name {
  float: none;
  width: auto;
  margin: 0 0 var(--space-2);
  padding-left: var(--space-3);
  border-left: 4px solid var(--group);
  font-size: var(--fs-md);
  font-weight: var(--fw-semibold);
  line-height: 1.3;
  color: var(--fg-1);
}
.nps-group__name span {
  margin-left: var(--space-1);
  font-weight: var(--fw-regular);
  color: var(--fg-2);
}
.nps-groups {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: var(--space-8);
}
.nps-group:first-child {
  grid-column: 1 / -1;
}
.nps-group__inputs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-2);
}
.nps-group:first-child .nps-group__inputs {
  grid-template-columns: repeat(7, minmax(0, 1fr));
}
.nps-input {
  text-align: center;
}
.nps-input__score {
  display: block;
  margin-bottom: var(--space-1);
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  color: var(--fg-2);
}
.nps-number {
  box-sizing: border-box;
  width: 100%;
  height: 44px;
  padding: 0 var(--space-1);
  border: 1px solid var(--border-dark);
  border-radius: var(--r-lg);
  background: var(--bg-primary);
  font-size: var(--fs-md);
  text-align: center;
  color: var(--fg-1);
  appearance: textfield;
}
.nps-number::-webkit-inner-spin-button,
.nps-number::-webkit-outer-spin-button {
  margin: 0;
  appearance: none;
}
.nps-number:focus {
  border-color: var(--violet-500);
  outline: none;
  box-shadow: var(--focus-ring-primary);
}
.nps-total {
  display: grid;
  grid-template-columns: 1fr auto 120px;
  gap: var(--space-4);
  align-items: center;
  padding: 0 0 var(--space-5);
  margin: 0 0 var(--space-5);
  border-bottom: 1px solid var(--border-light);
}
.nps-percent {
  color: var(--fg-2);
}
.nps-total .nps-group__name {
  margin: 0;
}
.nps-total .nps-group__name span {
  display: block;
  margin: var(--space-1) 0 0;
  font-size: var(--fs-sm);
}
.nps-result {
  background: var(--bg-violet-25);
}
.nps-result p {
  margin: 0;
}
.nps-result__label {
  font-size: var(--fs-md);
  font-weight: var(--fw-semibold);
  color: var(--fg-2);
}
.nps-result__score {
  font-size: 80px;
  font-weight: var(--fw-bold);
  line-height: 1.1;
  color: var(--violet-500);
}
.nps-result__meaning {
  font-size: var(--fs-md);
  font-weight: var(--fw-semibold);
  line-height: 1.5;
  color: var(--fg-1);
}
.nps-scale {
  margin: var(--space-3) 0 var(--space-5);
}
.nps-scale__bar {
  position: relative;
  height: 12px;
  border-radius: var(--r-full);
  background: linear-gradient(to right, var(--error), var(--warning-400) 50%, var(--success));
}
.nps-scale__marker {
  position: absolute;
  top: 50%;
  width: 24px;
  height: 24px;
  border: 5px solid var(--violet-500);
  border-radius: var(--r-half);
  background: var(--bg-primary);
  transform: translate(-50%, -50%);
  transition: left 200ms ease;
}
.nps-scale__labels {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: var(--space-2);
  font-size: var(--fs-sm);
  color: var(--fg-2);
}
.nps-scale__labels span:nth-child(2) {
  text-align: center;
}
.nps-scale__labels span:last-child {
  text-align: right;
}
.nps-result .nps-result__next {
  text-wrap: balance;
  margin-top: var(--space-1);
  font-size: var(--fs-md);
  line-height: 1.5;
  color: var(--fg-2);
}
.nps-result__cta {
  width: 100%;
  margin-top: var(--space-6);
}
.nps-note {
  text-wrap: balance;
  margin: var(--space-4) 0 0;
  font-size: var(--fs-sm);
  line-height: 1.6;
  color: var(--fg-2);
}

.nps-section {
  padding: var(--space-16) var(--space-6);
}
.nps-section--grey {
  background: var(--bg-grey-25);
}
.nps-section__inner {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: var(--space-12);
  align-items: center;
  max-width: 1120px;
  margin: 0 auto;
}
.nps-section__content {
  display: grid;
  gap: var(--space-5);
  min-width: 0;
  font-size: var(--fs-md);
  line-height: 1.6;
  color: var(--fg-2);
}
.nps-section__content p,
.nps-section__content ul {
  margin: 0;
}
.nps-section__content ul {
  display: grid;
  gap: var(--space-2);
  padding-left: var(--space-5);
}
.nps-section__content p a {
  color: var(--violet-500);
  font-weight: var(--fw-semibold);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.nps-formula {
  display: grid;
  gap: var(--space-4);
  justify-items: start;
  padding: var(--space-5);
  border: 1px solid var(--border-light);
  border-radius: var(--r-xl);
  background: var(--bg-violet-25);
}
.nps-formula pre {
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--fs-md);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  color: var(--fg-1);
}
.nps-formula code {
  color: inherit;
  font-size: inherit;
}

@media (max-width: 800px) {
  .nps-hero {
    padding: var(--space-24) var(--space-4) var(--space-14);
  }
  .nps-card {
    grid-template-columns: minmax(0, 1fr);
  }
  .nps-fields,
  .nps-result {
    padding: var(--space-5);
  }
  .nps-tabs {
    padding: 0 var(--space-3);
  }
  .nps-section__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-6);
  }
}
@media (max-width: 480px) {
  .nps-groups {
    column-gap: var(--space-4);
  }
  .nps-group:first-child .nps-group__inputs {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
</style>
