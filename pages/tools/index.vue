<template>
  <div class="tools">
    <section class="tools__hero page-component-item">
      <SectionHeader
        tag="h1"
        size="xl"
        eyebrow="Free tools"
        :title="[{ text: 'Free form, survey, and PDF tools' }]"
        description="Make a form, quiz, or poll with AI, turn a PDF into one people can fill in, or work out your NPS. Each tool is free to start."
        spacing="none"
      />
    </section>
    <section v-for="group in groups" :key="group.title" class="tools__group page-component-item">
      <h2>{{ group.title }}</h2>
      <p>{{ group.body }}</p>
      <div class="tools__grid" :style="{ '--cols': group.tools.length === 4 ? 4 : 3 }">
        <NuxtLink v-for="t in group.tools" :key="t.href" :to="t.href" class="tools__card">
          <span class="tools__icon"><component :is="t.icon" :size="20" /></span>
          <h3>{{ t.title }}</h3>
          <p>{{ t.body }}</p>
          <span class="tools__cta">{{ t.cta }} <ArrowRight :size="16" /></span>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  ChartColumn,
  ClipboardCheck,
  ClipboardList,
  FileSignature,
  FileText,
  GraduationCap,
  ListChecks,
  Mail,
  MessageSquareText,
  Scale,
  Sparkles,
} from '@lucide/vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'

const groups = [
  {
    title: 'AI form, survey, and quiz makers',
    body: 'Describe what you need or upload a PDF. AI writes the first version, and you change anything you like.',
    tools: [
      {
        href: '/ai-form-generator/',
        title: 'AI form generator',
        body: 'Turn a prompt, PDF, image, or link into a form you can edit and share.',
        cta: 'Make a form',
        icon: Sparkles,
      },
      {
        href: '/ai-survey-generator/',
        title: 'AI survey generator',
        body: 'Get survey questions with rating scales and answer choices, ready to send.',
        cta: 'Make a survey',
        icon: MessageSquareText,
      },
      {
        href: '/ai-quiz-maker/',
        title: 'AI quiz maker',
        body: 'Make a quiz that gives each person a score or a result.',
        cta: 'Make a quiz',
        icon: ListChecks,
      },
      {
        href: '/questionnaire-maker/',
        title: 'Questionnaire maker',
        body: 'Write a longer set of questions for customers, patients, or staff.',
        cta: 'Make a questionnaire',
        icon: ClipboardList,
      },
      {
        href: '/poll-maker/',
        title: 'Poll maker',
        body: 'Ask one question and share it by link or QR code. Voters don’t need an account.',
        cta: 'Make a poll',
        icon: ChartColumn,
      },
      {
        href: '/test-creator/',
        title: 'Test maker',
        body: 'Turn your notes or a PDF into a test with an answer key and automatic grading.',
        cta: 'Make a test',
        icon: GraduationCap,
      },
    ],
  },
  {
    title: 'Form makers for your business',
    body: 'Start from a form made for the job, then add your logo, colors, and questions.',
    tools: [
      {
        href: '/contact-form-generator/',
        title: 'Contact form generator',
        body: 'Add a contact form to WordPress, Wix, or any other website.',
        cta: 'Make a contact form',
        icon: Mail,
      },
      {
        href: '/consent-form-generator/',
        title: 'Consent form generator',
        body: 'Collect consent with a signature drawn on a phone, tablet, or computer.',
        cta: 'Make a consent form',
        icon: BadgeCheck,
      },
      {
        href: '/contract-generator/',
        title: 'Contract maker',
        body: 'Build a contract from a template or a prompt, and collect signatures online.',
        cta: 'Make a contract',
        icon: FileSignature,
      },
      {
        href: '/inspection-form-builder/',
        title: 'Inspection form builder',
        body: 'Add checklists, photos, and signatures, and fill it in without internet.',
        cta: 'Make an inspection form',
        icon: ClipboardCheck,
      },
    ],
  },
  {
    title: 'PDF tool, calculator, and comparison',
    body: 'Use these right in your browser, with no account.',
    tools: [
      {
        href: '/tools/fillable-pdf-creator/',
        title: 'Fillable PDF creator',
        body: 'Add text fields, checkboxes, dropdowns, and signature boxes to any PDF, with no watermark.',
        cta: 'Make a PDF fillable',
        icon: FileText,
      },
      {
        href: '/nps-calculator/',
        title: 'NPS calculator',
        body: 'Type how many promoters, passives, and detractors you have and see your Net Promoter Score.',
        cta: 'Work out your NPS',
        icon: Calculator,
      },
      {
        href: '/comparison-tool/',
        title: 'Form builder comparison',
        body: 'Compare the prices and features of popular form builders side by side.',
        cta: 'Compare form builders',
        icon: Scale,
      },
    ],
  },
]

const pageUrl = 'https://formester.com/tools/'
const title = 'Free Form, Survey and PDF Tools | Formester'
const description =
  'Free tools from Formester: make forms, surveys, quizzes, and polls with AI, create fillable PDFs, calculate your NPS, and compare form builders.'

useHead({
  title,
  meta: [
    { hid: 'description', name: 'description', content: description },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: pageUrl },
    { hid: 'og:title', property: 'og:title', content: title },
    { hid: 'og:description', property: 'og:description', content: description },
  ],
  link: [{ hid: 'canonical', rel: 'canonical', href: pageUrl }],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Free tools from Formester',
    itemListElement: groups
      .flatMap((group) => group.tools)
      .map((tool, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: tool.title,
        url: `https://formester.com${tool.href}`,
      })),
  },
])
</script>

<style scoped>
.tools__hero {
  padding: calc(var(--space-20) + var(--space-12)) var(--space-6) var(--space-10);
}
.tools__hero :deep(h1) {
  text-wrap: balance;
}
.tools__group {
  max-width: 1168px;
  margin: 0 auto;
  padding: var(--space-8) var(--space-6);
}
.tools__group:last-child {
  padding-bottom: var(--space-20);
}
.tools__group > h2 {
  margin: 0 0 var(--space-2);
  font-size: var(--fs-2xl);
  font-weight: var(--fw-bold);
  color: var(--fg-1);
}
.tools__group > p {
  margin: 0 0 var(--space-6);
  font-size: var(--fs-md);
  color: var(--fg-2);
}
.tools__grid {
  display: grid;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  gap: var(--space-4);
}
.tools__card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: var(--space-6);
  background: var(--bg-primary);
  border: 1px solid var(--gray-200);
  border-radius: var(--r-xl);
  box-shadow: var(--shadow-sm);
  text-decoration: none;
  color: inherit;
  transition:
    box-shadow 160ms ease,
    border-color 160ms ease;
}
.tools__card:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--border-violet);
}
.tools__icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--bg-violet-50);
  color: var(--violet-500);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.tools__card h3 {
  margin: 0;
  font-size: var(--fs-lg);
  font-weight: var(--fw-semibold);
  color: var(--fg-1);
}
.tools__card p {
  margin: 0;
  font-size: var(--fs-md);
  line-height: 1.55;
  color: var(--fg-2);
}
.tools__cta {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--fs-sm);
  font-weight: var(--fw-semibold);
  color: var(--violet-600);
}
@media (max-width: 1000px) {
  .tools__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 600px) {
  .tools__grid {
    grid-template-columns: 1fr;
  }
}
</style>
