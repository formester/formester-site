import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import en from '../i18n/messages/en.js'

// The layout serves every language; the English wording is in its text file.
const layout = await readFile(new URL('../pages/ai-form-generator.vue', import.meta.url), 'utf8')
const text = await readFile(new URL('../i18n/pages/ai-form-generator/en.js', import.meta.url), 'utf8')
const page = layout + text
const hero = await readFile(new URL('../components/features/AiHero.vue', import.meta.url), 'utf8')
const faq = await readFile(new URL('../components/v2/FaqSection.vue', import.meta.url), 'utf8')
const cta = await readFile(new URL('../components/CallToActionSection.vue', import.meta.url), 'utf8')
const testimonials = await readFile(
  new URL('../components/v2/testimonials/TestimonialsV2.vue', import.meta.url),
  'utf8',
)

test('AI form builder page leads with proof and does not market a daily AI limit', () => {
  assert.match(text, /Free AI Form Builder & Generator \| Formester/)
  assert.match(text, /Create a live form in 30 seconds from a prompt, PDF, image, or URL\./)
  assert.match(text, /Trusted by \$\{TEAM_COUNT\} teams/)
  assert.match(text, /Free forever/)
  assert.doesNotMatch(page, /2 AI generations/)
  assert.doesNotMatch(page, /about 30 seconds/)
  assert.match(text, /\*\*AI Form Builder\*\* — create, edit, and publish a form in 30 seconds/)
  assert.match(text, /Compare current free-plan limits and pricing\./)
})

test('hero takes a prompt, files or both and gives the live builder full width', () => {
  assert.match(hero, /m\.aiHero\.attach/)
  assert.match(hero, /m\.aiHero\.limits\(MAX_FILES, MAX_SIZE_MB\)/)
  assert.equal(en.aiHero.attach, 'Add PDF or image')
  assert.match(hero, /prompt\.value\.trim\(\) !== '' \|\| readyFiles\.value\.length > 0/)
  assert.match(hero, /grid-template-columns: 1fr/)
  assert.doesNotMatch(hero, /AI drafts the form\. You edit every field before publishing\./)
})

test('trust proof comes before workflow and the PDF proof follows it', () => {
  const trust = layout.indexOf('<TrustSeals')
  const workflow = layout.indexOf('fmstr-cmp-afg-steps')
  const pdf = layout.indexOf('fmstr-cmp-afg-pdf')
  assert.ok(trust < workflow)
  assert.ok(workflow < pdf)
})

test('workflow follows trust proof', () => {
  assert.ok(layout.indexOf('<TrustSeals') < layout.indexOf('fmstr-cmp-afg-steps'))
})

test('generated-form result gives visitors a save path, not only an edit path', () => {
  assert.match(hero, /m\.aiHero\.saveCta/)
  assert.match(hero, /m\.aiHero\.saveNote/)
  assert.match(en.aiHero.saveCta, /Save this form free/)
  assert.equal(en.aiHero.saveNote, 'No account yet? Save your form and keep editing it free.')
})

test('the lower CTA returns visitors to the live generator', () => {
  assert.match(hero, /id="ai-form-builder"/)
  assert.match(layout, /link: '#ai-form-builder'/)
  assert.match(layout, /text: t\.cta\.button/)
  assert.match(text, /button: 'Generate a form'/)
  assert.match(cta, /primaryButton\.link/)
  assert.match(cta, /primaryButton\.text/)
})

test('page keeps one visible workflow and uses linked template use cases', () => {
  assert.equal(layout.match(/class="fmstr-cmp-afg-steps"/g).length, 1)
  for (const removed of ['3ways', 'freeplan', 'quality-control', 'engine']) {
    assert.doesNotMatch(layout, new RegExp(`fmstr-cmp-afg-${removed}`))
  }
  assert.match(text, /Templates for every team\. Make yours with AI\./)
  assert.match(text, /For marketers, HR teams, educators, and operations teams/)
  for (const category of [
    'lead-generation',
    'job-application-forms',
    'quizzes',
    'training-forms',
    'feedback-forms',
    'analysis-and-assessment',
    'registration-forms',
    'donation-forms',
  ]) {
    assert.match(layout, new RegExp(`/templates/categories/${category}/`))
  }
  assert.doesNotMatch(page, /TestimonialWall/)
  assert.match(layout, /<TestimonialsV2/)
  assert.match(text, /The AI form builder makes things a breeze to set up/)
  assert.match(testimonials, /const COMMENT_LIMIT/)
})

test('privacy copy is clear and avoids unsupported certification claims', () => {
  assert.match(
    text,
    /Your form content is encrypted in transit and at rest, with encrypted backups and deletion on request\./,
  )
  assert.doesNotMatch(page, /We are not SOC 2 or ISO 27001 certified yet/)
})

test('FAQs answer live SERP questions and render plain text', () => {
  for (const question of [
    'Is an AI form builder free?',
    'Which AI is best for creating forms?',
    'Can ChatGPT make a form?',
    'Can I turn a PDF, image, or URL into a form?',
  ]) {
    assert.match(text, new RegExp(question.replace(/[?]/g, '\\?')))
  }
  assert.doesNotMatch(page, /Is the AI Form Generator easy to use\?/)
  assert.match(faq, /toPlainText/)
  assert.match(faq, /answer: toPlainText\(faq\.answer \|\| faq\.body\)/)
})
