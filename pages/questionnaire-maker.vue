<template>
  <div>
    <AiHero
      :description="c0_description"
      type="Form"
      :hideIcons="false"
      buttonText="Create free questionnaire"
      placeholder="Describe your questionnaire, paste your questions, or add a PDF or image…"
      suggestionsTitle="Try one of the most asked for"
      templatesUrl="/templates/categories/survey-forms/"
      templatesText="Prefer a ready-made one? Browse questionnaire templates"
      badgeText="TRY IT NOW. NO SIGN-UP REQUIRED."
      :title="c0_title"
      :suggestions="c0_suggestions"
      :footerItems="c0_footerItems"
      class="page-component-item"
    />

    <TrustSeals :title="c1_title" :logos="c1_logos" class="page-component-item" />

    <Trustbadges :title="c2_title" :badges="c2_badges" class="page-component-item" />

    <FeatureShowcase
      :description="c3_description"
      steps
      :title="c3_title"
      :itemList="c3_itemList"
      class="page-component-item"
    />

    <ThreeColBenefits
      :description="c4_description"
      :title="c4_title"
      :itemList="c4_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-question-types" aria-labelledby="fmstr-cmp-question-types-heading">
            <div class="fmstr-cmp-question-types__inner">
              <header class="fmstr-cmp-question-types__header">
                <span class="fmstr-cmp-question-types__eyebrow">Question types</span>
                <h2 id="fmstr-cmp-question-types-heading" class="fmstr-cmp-question-types__heading">
                  Question types, and when to use each
                </h2>
                <p class="fmstr-cmp-question-types__sub">
                  Pick the type that fits the answer you need. The AI can use all of them: short and long text,
                  single and multiple choice, picture choice, dropdown, rating scale, star rating, ranking, matrix
                  grid, number, date, <a href="/features/file-upload-forms/">file upload</a> and <a href="/features/electronic-signature/">signature</a>.
                </p>
              </header>

              <div class="fmstr-cmp-question-types__grid">
                <article class="fmstr-cmp-question-types__card">
                  <span class="fmstr-cmp-question-types__icon fmstr-cmp-question-types__icon--blue" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="3" y1="20" x2="21" y2="20"></line>
                      <rect x="5" y="11" width="3.5" height="9" rx="0.5"></rect>
                      <rect x="10.25" y="6" width="3.5" height="14" rx="0.5"></rect>
                      <rect x="15.5" y="13" width="3.5" height="7" rx="0.5"></rect>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-question-types__title">Rating scale</h3>
                  <p class="fmstr-cmp-question-types__desc">
                    Use it to measure how much someone agrees or how satisfied they are. A 5-point scale is easy to answer. Keep the labels balanced, with as many positive points as negative ones.
                  </p>
                </article>

                <article class="fmstr-cmp-question-types__card">
                  <span class="fmstr-cmp-question-types__icon fmstr-cmp-question-types__icon--green" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="4" y="4" width="16" height="16" rx="2"></rect>
                      <polyline points="9 12 11 14 15 10"></polyline>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-question-types__title">Single and multiple choice</h3>
                  <p class="fmstr-cmp-question-types__desc">
                    Use them for facts and fixed categories, like age group or which features someone uses. They are fast to answer and easy to chart. Keep the list short on phones.
                  </p>
                </article>

                <article class="fmstr-cmp-question-types__card">
                  <span
                    class="fmstr-cmp-question-types__icon fmstr-cmp-question-types__icon--orange"
                    aria-hidden="true"
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 20h9"></path>
                      <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-question-types__title">Open text</h3>
                  <p class="fmstr-cmp-question-types__desc">
                    Use it when you want answers in people's own words, or when you don't know the options yet. Each one takes effort to answer, so use only a few per questionnaire.
                  </p>
                </article>

                <article class="fmstr-cmp-question-types__card">
                  <span
                    class="fmstr-cmp-question-types__icon fmstr-cmp-question-types__icon--violet"
                    aria-hidden="true"
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="3" y1="6" x2="21" y2="6"></line>
                      <line x1="3" y1="12" x2="21" y2="12"></line>
                      <line x1="3" y1="18" x2="21" y2="18"></line>
                      <circle cx="6" cy="6" r="1.5" fill="currentColor"></circle>
                      <circle cx="6" cy="12" r="1.5" fill="currentColor"></circle>
                      <circle cx="6" cy="18" r="1.5" fill="currentColor"></circle>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-question-types__title">Ranking</h3>
                  <p class="fmstr-cmp-question-types__desc">
                    Use it when you need to know what matters most, out of several options. People drag the options into order, so keep the list to about five.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <ThreeColBenefits
      :description="c8_description"
      :title="c8_title"
      :itemList="c8_itemList"
      class="page-component-item"
    />

    <ThreeColBenefits
      :description="c10_description"
      :title="c10_title"
      :itemList="c10_itemList"
      class="page-component-item"
    />

    <TemplateSection
      slug="questionnaire-maker"
      :description="c14_description"
      :title="c14_title"
      :button="c14_button"
      :specificTemplate="c14_specificTemplate"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-who-builds-questionnaires"
            aria-labelledby="fmstr-cmp-who-builds-questionnaires-heading"
          >
            <div class="fmstr-cmp-who-builds-questionnaires__inner">
              <header class="fmstr-cmp-who-builds-questionnaires__header">
                <span class="fmstr-cmp-who-builds-questionnaires__eyebrow">Who builds with Formester</span>
                <h2
                  id="fmstr-cmp-who-builds-questionnaires-heading"
                  class="fmstr-cmp-who-builds-questionnaires__heading"
                >
                  Who builds questionnaires with Formester
                </h2>
                <p class="fmstr-cmp-who-builds-questionnaires__sub">
                  Each card links to a template you can copy and edit.
                </p>
              </header>

              <div class="fmstr-cmp-who-builds-questionnaires__grid">
                <article class="fmstr-cmp-who-builds-questionnaires__card">
                  <span class="fmstr-cmp-who-builds-questionnaires__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M9 3v6"></path>
                      <path d="M15 3v6"></path>
                      <path d="M7 9h10v8a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4V9Z"></path>
                      <path d="M9 3h6"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-who-builds-questionnaires__title">Market researchers</h3>
                  <p class="fmstr-cmp-who-builds-questionnaires__desc">
                    Brand awareness checks, product concept tests and customer segment studies. Use rating scales and matrix grids, then download the answers as a CSV file.
                  </p>
                  <a
                    class="fmstr-cmp-who-builds-questionnaires__cta"
                    href="https://formester.com/templates/market-research-survey-701/"
                  >
                    Market research template
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </a>
                </article>

                <article class="fmstr-cmp-who-builds-questionnaires__card">
                  <span class="fmstr-cmp-who-builds-questionnaires__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="9" cy="8" r="3"></circle>
                      <circle cx="17" cy="9.5" r="2.2"></circle>
                      <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"></path>
                      <path d="M14.5 19c0-2.3 1.6-4 3.5-4s3 1.2 3 3"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-who-builds-questionnaires__title">HR and people teams</h3>
                  <p class="fmstr-cmp-who-builds-questionnaires__desc">
                    Engagement pulses, onboarding check-ins, exit interviews and training feedback. Read the results for each question as answers come in.
                  </p>
                  <a
                    class="fmstr-cmp-who-builds-questionnaires__cta"
                    href="https://formester.com/templates/employee-engagement-survey-template-17645/"
                  >
                    Engagement template
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </a>
                </article>

                <article class="fmstr-cmp-who-builds-questionnaires__card">
                  <span class="fmstr-cmp-who-builds-questionnaires__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-who-builds-questionnaires__title">Customer success</h3>
                  <p class="fmstr-cmp-who-builds-questionnaires__desc">
                    <a href="/blog/how-to-make-a-net-promoter-score-survey/">NPS</a>, CSAT and follow-ups after a support ticket. Send one email to happy customers and another to unhappy ones, based on their score.
                  </p>
                  <a
                    class="fmstr-cmp-who-builds-questionnaires__cta"
                    href="https://formester.com/templates/customer-satisfaction-survey-696/"
                  >
                    CSAT template
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </a>
                </article>

                <article class="fmstr-cmp-who-builds-questionnaires__card">
                  <span class="fmstr-cmp-who-builds-questionnaires__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <circle cx="12" cy="12" r="5"></circle>
                      <circle cx="12" cy="12" r="1.5" fill="currentColor"></circle>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-who-builds-questionnaires__title">Marketing and lead generation</h3>
                  <p class="fmstr-cmp-who-builds-questionnaires__desc">
                    Lead qualification and content preference questionnaires. Add a <a href="/features/calculating-fields/">calculated score</a> to rank leads, and send answers to <a href="/integrations/mailchimp/">Mailchimp</a> or your CRM.
                  </p>
                  <a
                    class="fmstr-cmp-who-builds-questionnaires__cta"
                    href="https://formester.com/templates/categories/lead-generation/"
                  >
                    Lead-gen templates
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </a>
                </article>

                <article class="fmstr-cmp-who-builds-questionnaires__card">
                  <span class="fmstr-cmp-who-builds-questionnaires__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3.5" y="5" width="17" height="15" rx="2"></rect>
                      <path d="M3.5 10h17"></path>
                      <path d="M8 3v4"></path>
                      <path d="M16 3v4"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-who-builds-questionnaires__title">Event and operations teams</h3>
                  <p class="fmstr-cmp-who-builds-questionnaires__desc">
                    Questions before the event, session feedback and surveys after it. Print a QR code so people can answer from their phones at the venue.
                  </p>
                  <a
                    class="fmstr-cmp-who-builds-questionnaires__cta"
                    href="https://formester.com/templates/event-feedback-survey-698/"
                  >
                    Event feedback template
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </a>
                </article>

                <article class="fmstr-cmp-who-builds-questionnaires__card">
                  <span class="fmstr-cmp-who-builds-questionnaires__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 4 2 9l10 5 10-5-10-5Z"></path>
                      <path d="M6 11v4c0 1.5 2.7 3 6 3s6-1.5 6-3v-4"></path>
                      <path d="M22 9v5"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-who-builds-questionnaires__title">Academic and student researchers</h3>
                  <p class="fmstr-cmp-who-builds-questionnaires__desc">
                    Coursework questionnaires, dissertation fieldwork and class feedback. The free plan has no response limit, and answers download as a CSV file for SPSS or R.
                  </p>
                  <a
                    class="fmstr-cmp-who-builds-questionnaires__cta"
                    href="https://formester.com/templates/categories/analysis-and-assessment/"
                  >
                    Assessment templates
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14"></path>
                      <path d="m12 5 7 7-7 7"></path>
                    </svg>
                  </a>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-qm-privacy" aria-labelledby="fmstr-cmp-qm-privacy-heading">
            <div class="fmstr-cmp-qm-privacy__container">
              <div class="fmstr-cmp-qm-privacy__inner">
                <div class="fmstr-cmp-qm-privacy__text">
                  <span class="fmstr-cmp-qm-privacy__eyebrow">Privacy and data ownership</span>
                  <h2 id="fmstr-cmp-qm-privacy-heading" class="fmstr-cmp-qm-privacy__heading">
                    Your questionnaire data is yours. We don't train AI on it.
                  </h2>
                  <div class="fmstr-cmp-qm-privacy__body">
                    <p>
                      Your prompts, files, questions and answers are your data. Our Data Processing Addendum says we
                      don't use them to train AI models, run ads or do marketing.
                    </p>
                    <p>
                      Data is encrypted at rest and sent over TLS. Formester follows GDPR, UK GDPR and CCPA. We are
                      not SOC 2 or ISO 27001 certified yet. For health data, we sign a HIPAA BAA on the
                      <a href="https://formester.com/enterprise/">Enterprise plan</a>.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-qm-privacy__card">
                  <span class="fmstr-cmp-qm-privacy__pill">DPA section 4.4 · January 2026</span>
                  <blockquote class="fmstr-cmp-qm-privacy__quote">
                    "Formester shall not use Customer Data for purposes of analytics, advertising, marketing, or
                    training of artificial intelligence or machine learning models, except as strictly necessary to
                    provide the Services."
                  </blockquote>
                  <hr class="fmstr-cmp-qm-privacy__divider" />
                  <p class="fmstr-cmp-qm-privacy__cite">Formester Data Processing Addendum, effective January 2026.</p>
                  <div class="fmstr-cmp-qm-privacy__links">
                    <a href="https://formester.com/dpa/">Read the DPA →</a>
                    <a href="https://formester.com/security/">Security overview →</a>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      version="home"
      :heading="c16_heading"
      :testimonials="c16_testimonials"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-questionnaire-vs-survey-vs-form"
            aria-labelledby="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
          >
            <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__inner">
              <header class="fmstr-cmp-questionnaire-vs-survey-vs-form__header">
                <span class="fmstr-cmp-questionnaire-vs-survey-vs-form__eyebrow">Questionnaire or survey?</span>
                <h2
                  id="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
                  class="fmstr-cmp-questionnaire-vs-survey-vs-form__heading"
                >
                  Questionnaire, survey or form: what's the difference?
                </h2>
                <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__sub">
                  People often use the three words for the same thing. The difference tells you which template to
                  start from. Read more in
                  <a href="/blog/survey-vs-questionnaire/">survey vs questionnaire</a>, or compare options in our
                  <a href="/blog/best-questionnaire-software/">best questionnaire software</a> guide.
                </p>
              </header>

              <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__table-wrap">
                <table class="fmstr-cmp-questionnaire-vs-survey-vs-form__table">
                  <thead>
                    <tr>
                      <th></th>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__th--us">Questionnaire</th>
                      <th>Survey</th>
                      <th>Form</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">What it is</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">The list of questions.</td>
                      <td>The whole study: who you ask, how many, and what the answers show.</td>
                      <td>A page that collects details for one task.</td>
                    </tr>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">Used for</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">Finding out opinions, habits and facts from people.</td>
                      <td>Drawing conclusions about a larger group.</td>
                      <td>Sign-ups, bookings, applications and payments.</td>
                    </tr>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">Start here</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">
                        <a href="https://formester.com/templates/categories/survey-forms/">Questionnaire templates</a>
                      </td>
                      <td><a href="https://formester.com/ai-survey-generator/">AI Survey Generator</a></td>
                      <td><a href="/ai-form-generator/#ai-form-builder">AI Form Generator</a></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__caption">
                For example, a medical history form is a questionnaire. A study that gives it to 400 patients is a
                survey. A page for booking a doctor's appointment is a form.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection :title="c19_title" :faqList="c19_faqList" class="page-component-item" />

    <CallToActionSection :ctaValue="c17_ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_description =
  'Describe what you want to ask, paste questions you already have, or upload a PDF or image. Our AI questionnaire generator builds a draft you can edit, then share by link, QR code or embed. The free plan has no limit on questionnaires or responses.'
const c0_title = [
  {
    id: 3953,
    text: 'Free Online Questionnaire Maker',
    highlight: false,
    color: '#000000',
    bold: true,
  },
]
// Examples built from the most common questionnaire prompts people typed into the AI builder.
const c0_suggestions = [
  {
    id: 9,
    icon: 'graduation-cap',
    label: 'Student feedback on this term',
    text: 'Create a student feedback questionnaire about this term, with rating scales and one open question.',
  },
  {
    id: 10,
    icon: 'stethoscope',
    label: 'Patient intake with medical history',
    text: 'Create a patient intake questionnaire with symptoms, medical history and contact details.',
  },
  {
    id: 8,
    icon: 'flask-conical',
    label: 'Anonymous research with consent',
    text: 'Create an anonymous questionnaire for my research project, with a consent question and Likert-scale items.',
  },
  {
    id: 11,
    icon: 'users',
    label: 'Employee workload and support',
    text: 'Create an anonymous employee survey about workload, team support and growth, with rating scales.',
  },
  {
    id: 12,
    icon: 'shopping-bag',
    label: 'Market research for a new product',
    text: 'Create a market research questionnaire about a new product: who buys it, how often, and what price feels fair.',
  },
  {
    id: 13,
    icon: 'smile',
    label: 'Customer satisfaction, 0 to 10',
    text: 'Create a customer satisfaction survey with a 0 to 10 recommend question and one open comment box.',
  },
]
const c0_footerItems = [
  {
    id: 2241,
    text: 'Free plan, no credit card needed',
  },
  {
    id: 2239,
    text: 'No coding required',
  },
  {
    id: 2240,
    text: `✓   Trusted by ${USER_COUNT} users`,
  },
]
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 3955,
    text: `Trusted by ${USER_COUNT} businesses worldwide`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_description =
  'Start from a prompt, a file, a template or a blank questionnaire. Then follow these four steps.'
const c3_title = [
  {
    id: 324,
    text: 'How to Make a Free Online Questionnaire',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c3_itemList = [
  {
    id: 493,
    title: 'Start with AI or a template',
    description:
      'Describe your questionnaire, paste questions you already have, or upload a PDF or image. The AI writes a draft with fitting question types, such as rating scales for opinions and choices for facts. You can also pick a template or start blank.',
    description_markdown: 'Describe your questionnaire, paste questions you already have, or [upload a PDF](/features/convert-pdf-to-fillable-form/) or image. The AI writes a draft with fitting question types, such as rating scales for opinions and choices for facts. You can also pick a template or start blank.',
    icon: null,
    cardImage: {
      id: 669,
      imageAlt: 'Navigate to “Create with AI” Tab',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2346,
        name: "a screenshot of formester's ai quiz maker.png",
        alternativeText: "a screenshot of formester's ai quiz maker",
        caption: "a screenshot of formester's ai quiz maker",
        width: 682,
        height: 521,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_934_f8fc4b4797.png',
            hash: 'small_Component_934_f8fc4b4797',
            mime: 'image/png',
            name: 'small_Component 934.png',
            path: null,
            size: 50.58,
            width: 500,
            height: 382,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_934_f8fc4b4797.png',
            hash: 'thumbnail_Component_934_f8fc4b4797',
            mime: 'image/png',
            name: 'thumbnail_Component 934.png',
            path: null,
            size: 12.97,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_934_f8fc4b4797',
        ext: '.png',
        mime: 'image/png',
        size: 15.52,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_934_f8fc4b4797.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-06T16:11:33.944Z',
        updatedAt: '2025-03-04T03:28:47.981Z',
      },
    },
  },
  {
    id: 491,
    title: 'Edit the questions',
    description:
      'Reword, reorder or delete any question. Add the types the draft missed, like a ranking question or a matrix grid. Then add your logo and pick a theme so the questionnaire looks like your brand.',
    description_markdown: 'Reword, reorder or delete any question. Add the types the draft missed, like a ranking question or a matrix grid. Then [add your logo and pick a theme](/features/branding-kit/) so the questionnaire looks like your brand.',
    icon: null,
    cardImage: {
      id: 671,
      imageAlt: 'Describe your Form',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2382,
        name: "a screenshot of formester's custom branding.svg",
        alternativeText: "a screenshot of formester's custom branding",
        caption: "a screenshot of formester's custom branding",
        width: 682,
        height: 521,
        formats: null,
        hash: 'a_screenshot_of_formester_s_custom_branding_fa5fdd549d',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 404.25,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-11T03:27:24.259Z',
        updatedAt: '2024-11-11T03:27:24.259Z',
      },
    },
  },
  {
    id: 498,
    title: 'Preview and test it',
    description:
      'Open the preview and answer it yourself, on a phone and a laptop. Mark the questions people must answer. You can also limit the number of responses or set a closing date.',
    description_markdown: 'Open the preview and answer it yourself, on a phone and a laptop. Mark the questions people must answer. You can also [limit the number of responses or set a closing date](/features/form-limiter/).',
    icon: null,
    cardImage: {
      id: 679,
      imageAlt: 'Add Your Questions (Optional)',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2336,
        name: 'Component 942.png',
        alternativeText: null,
        caption: null,
        width: 682,
        height: 521,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_942_1cfab7e277.png',
            hash: 'small_Component_942_1cfab7e277',
            mime: 'image/png',
            name: 'small_Component 942.png',
            path: null,
            size: 32.92,
            width: 500,
            height: 382,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_942_1cfab7e277.png',
            hash: 'thumbnail_Component_942_1cfab7e277',
            mime: 'image/png',
            name: 'thumbnail_Component 942.png',
            path: null,
            size: 9.36,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_942_1cfab7e277',
        ext: '.png',
        mime: 'image/png',
        size: 11.22,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_942_1cfab7e277.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T19:02:15.599Z',
        updatedAt: '2024-11-05T19:02:15.599Z',
      },
    },
  },
  {
    id: 492,
    title: 'Share it and read the answers',
    description:
      'Publish, then share the link, print the QR code, or embed the questionnaire on your website. Answers show up in your dashboard as people submit them, with a chart for each question.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 672,
      imageAlt: 'Customize Your Form',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2335,
        name: 'Component 931.png',
        alternativeText: 'a screenshot of formester publish ui',
        caption: 'a screenshot of formester publish ui',
        width: 682,
        height: 521,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_931_6d1d4e253f.png',
            hash: 'small_Component_931_6d1d4e253f',
            mime: 'image/png',
            name: 'small_Component 931.png',
            path: null,
            size: 45.05,
            width: 500,
            height: 382,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_931_6d1d4e253f.png',
            hash: 'thumbnail_Component_931_6d1d4e253f',
            mime: 'image/png',
            name: 'thumbnail_Component 931.png',
            path: null,
            size: 12.17,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_931_6d1d4e253f',
        ext: '.png',
        mime: 'image/png',
        size: 13.69,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_931_6d1d4e253f.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T19:02:06.083Z',
        updatedAt: '2024-12-11T03:44:03.282Z',
      },
    },
  },
]
const c4_description =
  'You can make, share and analyze a questionnaire without paying. Here is what the free plan covers, and what costs extra.'
const c4_title = [
  {
    id: 9000,
    text: "What's Free in Formester's Questionnaire Maker",
    highlight: false,
    color: null,
    bold: null,
  },
]
const c4_itemList = [
  {
    id: 9001,
    title: 'Unlimited questionnaires and responses',
    icon: 'infinity',
    description: 'Make as many questionnaires as you need and collect as many answers as you get. There is no cap on questions per questionnaire either.',
    description_markdown: '',
  },
  {
    id: 9002,
    title: 'AI that reads your files',
    icon: 'scan-text',
    description: 'Build 2 questionnaires a day with AI. Upload a PDF or an image (PNG, JPG, GIF or WebP) up to 10 MB, and the AI turns it into questions.',
    description_markdown: '',
  },
  {
    id: 9003,
    title: 'Every question type',
    icon: 'list-checks',
    description: 'Rating scales, ranking, matrix grids, picture choice, file uploads and signatures are all on the free plan.',
    description_markdown: '',
  },
  {
    id: 9004,
    title: 'Sharing and reports',
    icon: 'share-2',
    description: 'Share by link, QR code or embed. See a chart for each question, where people drop off, and download the answers as a CSV file.',
    description_markdown: '',
  },
  {
    id: 9005,
    title: 'Integrations',
    icon: 'blocks',
    title_url: '/integrations/',
    description: 'Send answers to one Google Sheet, and to Slack, Notion, Mailchimp or Zapier.',
    description_markdown: 'Send answers to one Google Sheet, and to [Slack](/integrations/slack/), [Notion](/integrations/notion/), Mailchimp or Zapier.',
  },
  {
    id: 9006,
    title: 'What needs a paid plan',
    icon: 'crown',
    description: 'Logic that shows or skips questions, and removing Formester branding, start on the Personal plan. Seeing unfinished answers and PDF exports are on Business.',
    description_markdown: 'Logic that shows or skips questions, and removing Formester branding, start on the [Personal plan](/pricing/). [Seeing unfinished answers](/features/partial-submissions/) and PDF exports are on Business.',
  }
]
const c8_description =
  'Make the questionnaire fit the people answering it, then put it where they are.'
const c8_title = [
  {
    id: 9100,
    text: 'Logic, Design and Sharing',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c8_itemList = [
  {
    id: 9101,
    title: 'Logic that skips questions',
    description: 'Show or skip questions based on earlier answers, so people only see what applies to them. Logic starts on the Personal plan. There, you can also ask the AI to add the rules for you.',
    description_markdown: '[Show or skip questions](/features/conditional-logic/) based on earlier answers, so people only see what applies to them. Logic starts on the Personal plan. There, you can also ask the AI to add the rules for you.',
    cardImage: { imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/flexible_289850105c.svg', imageAlt: 'logic icon' },
  },
  {
    id: 9102,
    title: 'Your brand, on any plan',
    description: 'Add your logo and pick a theme. Show one question at a time with card-style questionnaires, which are easy to answer on a phone. Removing Formester branding starts on Personal.',
    description_markdown: '',
    cardImage: { imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/legal_document_signatures_3d7c2e2658.svg', imageAlt: 'brand icon' },
  },
  {
    id: 9103,
    title: 'Share it where people are',
    description: 'Share a link, print a QR code for a room or a flyer, or embed the questionnaire on your website. Close it on a set date or after a set number of answers.',
    description_markdown: 'Share a link, [print a QR code](/features/qr-code-generator/) for a room or a flyer, or [embed the questionnaire](/features/embed-forms/) on your website. Close it on a set date or after a set number of answers.',
    cardImage: { imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/connected_cefd076a47.svg', imageAlt: 'sharing icon' },
  }
]
const c10_description =
  'Every answer is stored in your Formester account. Read it there, or send it to the tools you already use.'
const c10_title = [
  {
    id: 9200,
    text: 'See and Use the Answers',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c10_itemList = [
  {
    id: 9201,
    title: 'A chart for every question',
    description: 'Each question gets its own chart, so you see how people answered at a glance. Drop-off data shows the question where people stop.',
    description_markdown: 'Each question gets [its own chart](/features/form-analytics/), so you see how people answered at a glance. Drop-off data shows the question where people stop.',
    cardImage: { imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/robust_analytics_cd40e12719.svg', imageAlt: 'chart icon' },
  },
  {
    id: 9202,
    title: 'Download or sync the answers',
    description: 'Download every answer as a CSV file for Excel, SPSS or R. Or send new answers to Google Sheets as they come in.',
    description_markdown: 'Download every answer as a CSV file for Excel, SPSS or R. Or send new answers to [Google Sheets](/integrations/google-sheets/) as they come in.',
    cardImage: { imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/integrations_f083da9aaf.svg', imageAlt: 'download icon' },
  },
  {
    id: 9203,
    title: 'Act on each answer',
    description: 'Get an email when someone submits, post answers to Slack, or start a workflow. Zapier and webhooks connect Formester to thousands of other apps.',
    description_markdown: '[Get an email when someone submits](/features/email-notification-for-form-submission/), post answers to Slack, or [start a workflow](/features/workflows/). [Zapier](/integrations/zapier/) and webhooks connect Formester to thousands of other apps.',
    cardImage: { imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/payment_processing_3f1b353410.svg', imageAlt: 'automation icon' },
  }
]
const c14_description =
  'Start from one of more than 70 free survey and questionnaire templates, then change the questions to fit.'
const c14_title = [
  {
    id: 325,
    text: 'Free Questionnaire Templates',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c14_button = {
  id: 305,
  link: '/templates/categories/survey-forms/',
  text: 'More templates',
  type: 'Primary',
  showArrow: null,
}
const c14_specificTemplate = [
  { id: 9301, text: 'client-onboarding-questionnaire' },
  { id: 9302, text: 'interview-questionnaire-form-31420' },
  { id: 9303, text: 'medical-questionnaire-25366' },
]
const c16_heading = [
  {
    id: 323,
    text: 'What Formester Customers Say',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c16_testimonials = [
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
]
const c17_ctaValue = {
  id: 100,
  description:
    'The free plan has unlimited questionnaires and responses, every question type and the AI builder. No credit card needed.',
  type: 'Questionnaire CTA',
  createdAt: '2026-04-28T10:47:37.393Z',
  updatedAt: '2026-05-07T18:23:42.339Z',
  publishedAt: '2026-04-29T03:25:16.733Z',
  locale: 'en',
  title: [
    {
      id: 3863,
      text: 'Make Your Free Questionnaire',
      highlight: false,
      color: '#475467',
      bold: false,
    },
  ],
  buttons: [
    {
      id: 1222,
      link: 'https://app.formester.com/users/sign_up',
      text: 'Start for free',
      type: 'Primary',
      showArrow: null,
    },
    {
      id: 1223,
      link: 'https://formester.com/templates/categories/survey-forms/',
      text: 'See questionnaire templates',
      type: 'Secondary',
      showArrow: null,
    },
  ],
  localizations: [],
}
const c19_title = [
  {
    id: 326,
    text: 'FAQs',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c19_faqList = [
  {
    id: 9401,
    header: "How can I create my own questionnaire for free?",
    body: "Type what you want to ask in the box at the top of this page, or add a PDF or image of questions you already have. The AI builds a draft you can edit, or you can start from a template. Formester's free plan has unlimited questionnaires and responses, and you don't need a credit card. When it's ready, share it as a link, a QR code or an embed.",
    body_markdown: null,
    list: [],
  },
  {
    id: 9403,
    header: "Can an AI questionnaire generator create a questionnaire from my topic or PDF?",
    body: "Yes. Describe the topic and who will answer, and Formester's AI questionnaire generator writes the questions and picks a type for each one. You can also upload a PDF or a photo of a paper questionnaire, and the AI turns it into an online one. Read the draft and edit it before you share it.",
    body_markdown: null,
    list: [],
  },
  {
    id: 9404,
    header: "Can ChatGPT create a survey?",
    body: "ChatGPT can write survey questions as text, but it can't put them online or collect answers. Paste those questions into Formester's AI box and it turns them into a questionnaire people can fill in.",
    body_markdown: null,
    list: [],
  },
  {
    id: 9405,
    header: "What app can I use to create a questionnaire?",
    body: "You can use Formester in your web browser, so there's nothing to install. People can answer on any phone or computer. Other online form builders work too, such as Google Forms or Typeform.",
    body_markdown: null,
    list: [],
  },
  {
    id: 9406,
    header: "Does Formester have skip logic?",
    body: "Yes, on the Personal plan and up. Logic shows or skips questions based on earlier answers, so people only see what applies to them.",
    body_markdown: null,
    list: [],
  },
  {
    id: 9407,
    header: "What is the difference between a questionnaire and a survey?",
    body: "A questionnaire is the list of questions. A survey is the whole study that uses it: who you ask, how many people, and what the answers show. A medical history form is a questionnaire, and a study that gives it to 400 patients is a survey.",
    body_markdown: null,
    list: [],
  },
  {
    id: 9408,
    header: "Is my data used to train AI?",
    body: "No. Our Data Processing Addendum says we don't use your questions or answers to train AI models, run ads or do marketing.",
    body_markdown: null,
    list: [],
  }
]

useHead({
  title: 'Free Online Questionnaire Maker with AI | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/questionnaire-maker/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-07-13T04:48:31.834Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Make a questionnaire for free. Describe it or upload a PDF, and the AI writes the questions. Unlimited questionnaires and responses on the free plan.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Free Online Questionnaire Maker with AI | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/questionnaire-maker/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Free Online Questionnaire Maker with AI | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Make a questionnaire for free. Describe it or upload a PDF, and the AI writes the questions. Unlimited questionnaires and responses on the free plan.',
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
      content: 'https://formester.com/questionnaire-maker/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Free Online Questionnaire Maker with AI | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Make a questionnaire for free. Describe it or upload a PDF, and the AI writes the questions. Unlimited questionnaires and responses on the free plan.',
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
      content: [
        'questionnaire maker',
        'team building questionnaire',
        'how make questionnaire',
        'Online questionnaire ',
        'free questionnaire builder',
        'how to make likert scale questionnaire',
        'ai questionnaire',
        'online questionnaire maker',
        'free online questionnaire',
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
        sameAs: [
          'https://www.linkedin.com/company/formester-inc/',
          'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
          'https://www.instagram.com/_formester_',
          'https://www.facebook.com/formester',
          'https://x.com/_Formester_',
        ],
        address: [
          {
            '@type': 'PostalAddress',
            streetAddress: '49D, Jugsalai',
            addressCountry: 'India',
            addressLocality: 'Jamshedpur',
          },
          {
            '@type': 'PostalAddress',
            addressRegion: 'Delaware',
            streetAddress: '2035 Sunset Lake',
            addressCountry: 'United States',
          },
        ],
        contactPoint: {
          url: 'https://formester.com/contact',
          '@type': 'ContactPoint',
          email: 'support@formester.com',
          contactType: 'customer support',
        },
      },
      {
        '@id': 'https://formester.com/questionnaire-maker/#webpage',
        url: 'https://formester.com/questionnaire-maker/',
        name: 'Free Online Questionnaire Maker with AI | Formester',
        '@type': 'WebPage',
        headline: 'Free Online Questionnaire Maker',
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': 'https://formester.com/questionnaire-maker/#breadcrumb',
        },
        inLanguage: 'en-US',
        description:
          'Make a questionnaire for free. Describe it or upload a PDF, and the AI writes the questions. Unlimited questionnaires and responses on the free plan.',
        dateModified: '2026-12-15',
        datePublished: '2024-06-07',
      },
      {
        '@id': 'https://formester.com/questionnaire-maker/#breadcrumb',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/',
            name: 'Home',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: 'https://formester.com/questionnaire-maker/',
            name: 'Questionnaire Maker',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': 'https://formester.com/questionnaire-maker/#software',
        url: 'https://formester.com/questionnaire-maker/',
        name: 'Formester Questionnaire Maker',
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
            price: '13',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '13',
              priceCurrency: 'USD',
              billingIncrement: 'P1M',
            },
          },
          {
            url: 'https://formester.com/pricing/',
            name: 'Business',
            '@type': 'Offer',
            price: '49',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: '49',
              priceCurrency: 'USD',
              billingIncrement: 'P1M',
            },
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description:
          'Online questionnaire maker with AI, templates and response reports. The free plan has unlimited questionnaires, unlimited responses and every question type. Logic starts on the Personal plan.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingValue: '4.7',
          reviewCount: '33',
          worstRating: '1',
        },
        operatingSystem: 'Web-based',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': 'https://formester.com/questionnaire-maker/#faq',
        '@type': 'FAQPage',
        mainEntity: c19_faqList.map((faq) => ({
          name: faq.header,
          '@type': 'Question',
          acceptedAnswer: { text: faq.body, '@type': 'Answer' },
        })),
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped>
/* Links inside body text: violet and underlined, like the card links (MarkdownContent). */
.fmstr-cmp-question-types__sub a,
.fmstr-cmp-who-builds-questionnaires__desc a,
.fmstr-cmp-qm-privacy__text p a {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.fmstr-cmp-question-types__sub a:hover,
.fmstr-cmp-who-builds-questionnaires__desc a:hover {
  color: var(--violet-500);
}

/* The privacy card is dark, so its link hovers to a light violet. */
.fmstr-cmp-qm-privacy__text p a:hover {
  color: var(--violet-300);
}


.fmstr-cmp-questionnaire-vs-survey-vs-form {
  --fmstr-cmp-questionnaire-vs-survey-vs-form-bg-section: #f9fafb;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-bg-card: #ffffff;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-bg-row-alt: #fcfcfd;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-bg-violet-25: #f7f3ff;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-bg-violet-100: #f4ebff;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-fg-1: #101828;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-fg-2: #475467;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-fg-3: #697586;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-violet-600: #6941c6;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-violet-700: #53389e;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-border-light: #eaecf0;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-shadow-xs: 0 1px 2px 0 rgba(16, 24, 40, 0.05);
  --fmstr-cmp-questionnaire-vs-survey-vs-form-fs-xs: 12px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-fs-sm: 14px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-fs-md: 16px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-fs-2xl: 24px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-fs-3xl: 36px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-fw-semibold: 600;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-fw-bold: 700;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-lh-md: 24px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-lh-2xl: 32px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-space-1: 4px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-space-3: 12px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-space-4: 16px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-space-5: 20px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-space-6: 24px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-space-8: 32px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-space-10: 40px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-space-12: 48px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-space-16: 64px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-r-2xl: 16px;
  --fmstr-cmp-questionnaire-vs-survey-vs-form-r-full: 9999px;

  background: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-bg-section);
  padding: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-16)
    var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-questionnaire-vs-survey-vs-form *,
.fmstr-cmp-questionnaire-vs-survey-vs-form *::before,
.fmstr-cmp-questionnaire-vs-survey-vs-form *::after {
  box-sizing: border-box;
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__inner {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__header {
  margin: 0 auto var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-10);
  max-width: 760px;
  text-align: center;
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__eyebrow {
  display: inline-block;
  padding: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-1)
    var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-3);
  background: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-bg-violet-100);
  color: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-violet-600);
  border-radius: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-r-full);
  font-size: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fs-xs);
  font-weight: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-4);
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__heading {
  font-size: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fw-bold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fg-1);
  margin: 0 0 var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-3);
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__sub {
  font-size: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fs-md);
  line-height: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-lh-md);
  color: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fg-3);
  margin: 0;
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__table-wrap {
  background: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-bg-card);
  border: 1px solid var(--fmstr-cmp-questionnaire-vs-survey-vs-form-border-light);
  border-radius: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-r-2xl);
  box-shadow: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-shadow-xs);
  overflow: hidden;
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fs-sm);
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__table thead th {
  text-align: left;
  padding: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-5)
    var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-6);
  background: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-bg-row-alt);
  border-bottom: 1px solid var(--fmstr-cmp-questionnaire-vs-survey-vs-form-border-light);
  font-size: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fs-xs);
  font-weight: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fw-bold);
  color: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fg-3);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__table thead th.fmstr-cmp-questionnaire-vs-survey-vs-form__th--us {
  background: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-bg-violet-25);
  color: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-violet-700);
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__table tbody td,
.fmstr-cmp-questionnaire-vs-survey-vs-form__table tbody th {
  padding: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-4)
    var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-6);
  border-bottom: 1px solid var(--fmstr-cmp-questionnaire-vs-survey-vs-form-border-light);
  color: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fg-2);
  line-height: 1.5;
  vertical-align: top;
  text-align: left;
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__table tbody tr:last-child td,
.fmstr-cmp-questionnaire-vs-survey-vs-form__table tbody tr:last-child th {
  border-bottom: 0;
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__row-label {
  font-weight: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fw-semibold);
  color: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fg-1);
  width: 24%;
  background: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-bg-row-alt);
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell {
  background: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-bg-violet-25);
  color: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fg-1);
  font-weight: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fw-semibold);
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__table a {
  color: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-violet-600);
  font-weight: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fw-semibold);
  text-decoration: none;
}
.fmstr-cmp-questionnaire-vs-survey-vs-form__table a:hover {
  color: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-violet-700);
  text-decoration: underline;
}

.fmstr-cmp-questionnaire-vs-survey-vs-form__caption {
  margin: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-5) 0 0;
  font-size: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fs-sm);
  line-height: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-lh-md);
  color: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fg-3);
  font-style: italic;
  text-align: center;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 760px) {
  .fmstr-cmp-questionnaire-vs-survey-vs-form {
    padding: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-12)
      var(--fmstr-cmp-questionnaire-vs-survey-vs-form-space-4);
  }
  .fmstr-cmp-questionnaire-vs-survey-vs-form__heading {
    font-size: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-fs-2xl);
    line-height: var(--fmstr-cmp-questionnaire-vs-survey-vs-form-lh-2xl);
  }
  .fmstr-cmp-questionnaire-vs-survey-vs-form__table-wrap {
    overflow-x: auto;
  }
  .fmstr-cmp-questionnaire-vs-survey-vs-form__table {
    min-width: 720px;
  }

}

.fmstr-cmp-question-types {
  --fmstr-cmp-question-types-bg-section: #ffffff;
  --fmstr-cmp-question-types-bg-card: #ffffff;
  --fmstr-cmp-question-types-bg-violet-100: #f4ebff;
  --fmstr-cmp-question-types-fg-1: #101828;
  --fmstr-cmp-question-types-fg-2: #475467;
  --fmstr-cmp-question-types-fg-3: #697586;
  --fmstr-cmp-question-types-violet-600: #6941c6;
  --fmstr-cmp-question-types-border-light: #eaecf0;
  --fmstr-cmp-question-types-shadow-xs: 0 1px 2px 0 rgba(16, 24, 40, 0.05);
  --fmstr-cmp-question-types-shadow-tile: 0 4px 10px -2px rgba(16, 24, 40, 0.15);
  --fmstr-cmp-question-types-fs-xs: 12px;
  --fmstr-cmp-question-types-fs-sm: 14px;
  --fmstr-cmp-question-types-fs-md: 16px;
  --fmstr-cmp-question-types-fs-lg: 18px;
  --fmstr-cmp-question-types-fs-2xl: 24px;
  --fmstr-cmp-question-types-fs-3xl: 36px;
  --fmstr-cmp-question-types-fw-semibold: 600;
  --fmstr-cmp-question-types-fw-bold: 700;
  --fmstr-cmp-question-types-lh-md: 24px;
  --fmstr-cmp-question-types-lh-lg: 28px;
  --fmstr-cmp-question-types-lh-2xl: 32px;
  --fmstr-cmp-question-types-space-1: 4px;
  --fmstr-cmp-question-types-space-3: 12px;
  --fmstr-cmp-question-types-space-4: 16px;
  --fmstr-cmp-question-types-space-6: 24px;
  --fmstr-cmp-question-types-space-8: 32px;
  --fmstr-cmp-question-types-space-10: 40px;
  --fmstr-cmp-question-types-space-12: 48px;
  --fmstr-cmp-question-types-space-16: 64px;
  --fmstr-cmp-question-types-r-lg: 12px;
  --fmstr-cmp-question-types-r-2xl: 16px;
  --fmstr-cmp-question-types-r-full: 9999px;

  background: var(--fmstr-cmp-question-types-bg-section);
  padding: var(--fmstr-cmp-question-types-space-16) var(--fmstr-cmp-question-types-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-question-types *,
.fmstr-cmp-question-types *::before,
.fmstr-cmp-question-types *::after {
  box-sizing: border-box;
}

.fmstr-cmp-question-types__inner {
  max-width: 1180px;
  margin: 0 auto;
}
.fmstr-cmp-question-types__header {
  margin: 0 auto var(--fmstr-cmp-question-types-space-10);
  max-width: 760px;
  text-align: center;
}

.fmstr-cmp-question-types__eyebrow {
  display: inline-block;
  padding: var(--fmstr-cmp-question-types-space-1) var(--fmstr-cmp-question-types-space-3);
  background: var(--fmstr-cmp-question-types-bg-violet-100);
  color: var(--fmstr-cmp-question-types-violet-600);
  border-radius: var(--fmstr-cmp-question-types-r-full);
  font-size: var(--fmstr-cmp-question-types-fs-xs);
  font-weight: var(--fmstr-cmp-question-types-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-question-types-space-4);
}

.fmstr-cmp-question-types__heading {
  font-size: var(--fmstr-cmp-question-types-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-question-types-fw-bold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-question-types-fg-1);
  margin: 0 0 var(--fmstr-cmp-question-types-space-3);
}

.fmstr-cmp-question-types__sub {
  font-size: var(--fmstr-cmp-question-types-fs-md);
  line-height: var(--fmstr-cmp-question-types-lh-md);
  color: var(--fmstr-cmp-question-types-fg-3);
  margin: 0;
}

.fmstr-cmp-question-types__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: stretch;
  gap: var(--fmstr-cmp-question-types-space-6);
}

.fmstr-cmp-question-types__card {
  display: flex;
  flex-direction: column;
  gap: var(--fmstr-cmp-question-types-space-4);
  padding: var(--fmstr-cmp-question-types-space-8);
  background: var(--fmstr-cmp-question-types-bg-card);
  border: 1px solid var(--fmstr-cmp-question-types-border-light);
  border-radius: var(--fmstr-cmp-question-types-r-2xl);
  box-shadow: var(--fmstr-cmp-question-types-shadow-xs);
}

.fmstr-cmp-question-types__icon {
  width: 52px;
  height: 52px;
  border-radius: var(--fmstr-cmp-question-types-r-lg);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  box-shadow: var(--fmstr-cmp-question-types-shadow-tile);
}
.fmstr-cmp-question-types__icon--blue {
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
}
.fmstr-cmp-question-types__icon--green {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}
.fmstr-cmp-question-types__icon--orange {
  background: linear-gradient(135deg, #f59e0b 0%, #f97316 100%);
}
.fmstr-cmp-question-types__icon--violet {
  background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);
}

.fmstr-cmp-question-types__title {
  font-size: var(--fmstr-cmp-question-types-fs-lg);
  line-height: var(--fmstr-cmp-question-types-lh-lg);
  font-weight: var(--fmstr-cmp-question-types-fw-bold);
  color: var(--fmstr-cmp-question-types-fg-1);
  margin: 0;
}

.fmstr-cmp-question-types__desc {
  font-size: var(--fmstr-cmp-question-types-fs-sm);
  line-height: 22px;
  color: var(--fmstr-cmp-question-types-fg-2);
  margin: 0;
}

@media (max-width: 1100px) {
  .fmstr-cmp-question-types__grid {
    grid-template-columns: repeat(2, 1fr);
  }

}

@media (max-width: 760px) {
  .fmstr-cmp-question-types {
    padding: var(--fmstr-cmp-question-types-space-12) var(--fmstr-cmp-question-types-space-4);
  }
  .fmstr-cmp-question-types__heading {
    font-size: var(--fmstr-cmp-question-types-fs-2xl);
    line-height: var(--fmstr-cmp-question-types-lh-2xl);
  }
  .fmstr-cmp-question-types__grid {
    grid-template-columns: 1fr;
  }

}

.fmstr-cmp-who-builds-questionnaires {
  --fmstr-cmp-who-builds-questionnaires-bg-section: #f9fafb;
  --fmstr-cmp-who-builds-questionnaires-bg-card: #ffffff;
  --fmstr-cmp-who-builds-questionnaires-bg-violet-25: #f7f3ff;
  --fmstr-cmp-who-builds-questionnaires-bg-violet-100: #f4ebff;
  --fmstr-cmp-who-builds-questionnaires-fg-1: #101828;
  --fmstr-cmp-who-builds-questionnaires-fg-2: #475467;
  --fmstr-cmp-who-builds-questionnaires-fg-3: #697586;
  --fmstr-cmp-who-builds-questionnaires-violet-600: #6941c6;
  --fmstr-cmp-who-builds-questionnaires-violet-700: #53389e;
  --fmstr-cmp-who-builds-questionnaires-border-light: #eaecf0;
  --fmstr-cmp-who-builds-questionnaires-shadow-xs: 0 1px 2px 0 rgba(16, 24, 40, 0.05);
  --fmstr-cmp-who-builds-questionnaires-fs-xs: 12px;
  --fmstr-cmp-who-builds-questionnaires-fs-sm: 14px;
  --fmstr-cmp-who-builds-questionnaires-fs-md: 16px;
  --fmstr-cmp-who-builds-questionnaires-fs-lg: 18px;
  --fmstr-cmp-who-builds-questionnaires-fs-2xl: 24px;
  --fmstr-cmp-who-builds-questionnaires-fs-3xl: 36px;
  --fmstr-cmp-who-builds-questionnaires-fw-semibold: 600;
  --fmstr-cmp-who-builds-questionnaires-fw-bold: 700;
  --fmstr-cmp-who-builds-questionnaires-lh-md: 24px;
  --fmstr-cmp-who-builds-questionnaires-lh-lg: 28px;
  --fmstr-cmp-who-builds-questionnaires-lh-2xl: 32px;
  --fmstr-cmp-who-builds-questionnaires-space-1: 4px;
  --fmstr-cmp-who-builds-questionnaires-space-2: 8px;
  --fmstr-cmp-who-builds-questionnaires-space-3: 12px;
  --fmstr-cmp-who-builds-questionnaires-space-4: 16px;
  --fmstr-cmp-who-builds-questionnaires-space-5: 20px;
  --fmstr-cmp-who-builds-questionnaires-space-6: 24px;
  --fmstr-cmp-who-builds-questionnaires-space-8: 32px;
  --fmstr-cmp-who-builds-questionnaires-space-10: 40px;
  --fmstr-cmp-who-builds-questionnaires-space-12: 48px;
  --fmstr-cmp-who-builds-questionnaires-space-16: 64px;
  --fmstr-cmp-who-builds-questionnaires-r-lg: 8px;
  --fmstr-cmp-who-builds-questionnaires-r-2xl: 16px;
  --fmstr-cmp-who-builds-questionnaires-r-full: 9999px;

  background: var(--fmstr-cmp-who-builds-questionnaires-bg-section);
  padding: var(--fmstr-cmp-who-builds-questionnaires-space-16) var(--fmstr-cmp-who-builds-questionnaires-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-who-builds-questionnaires *,
.fmstr-cmp-who-builds-questionnaires *::before,
.fmstr-cmp-who-builds-questionnaires *::after {
  box-sizing: border-box;
}

.fmstr-cmp-who-builds-questionnaires__inner {
  max-width: 1180px;
  margin: 0 auto;
}
.fmstr-cmp-who-builds-questionnaires__header {
  margin: 0 auto var(--fmstr-cmp-who-builds-questionnaires-space-10);
  max-width: 760px;
  text-align: center;
}

.fmstr-cmp-who-builds-questionnaires__eyebrow {
  display: inline-block;
  padding: var(--fmstr-cmp-who-builds-questionnaires-space-1) var(--fmstr-cmp-who-builds-questionnaires-space-3);
  background: var(--fmstr-cmp-who-builds-questionnaires-bg-violet-100);
  color: var(--fmstr-cmp-who-builds-questionnaires-violet-600);
  border-radius: var(--fmstr-cmp-who-builds-questionnaires-r-full);
  font-size: var(--fmstr-cmp-who-builds-questionnaires-fs-xs);
  font-weight: var(--fmstr-cmp-who-builds-questionnaires-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-who-builds-questionnaires-space-4);
}

.fmstr-cmp-who-builds-questionnaires__heading {
  font-size: var(--fmstr-cmp-who-builds-questionnaires-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-who-builds-questionnaires-fw-bold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-who-builds-questionnaires-fg-1);
  margin: 0 0 var(--fmstr-cmp-who-builds-questionnaires-space-3);
}

.fmstr-cmp-who-builds-questionnaires__sub {
  font-size: var(--fmstr-cmp-who-builds-questionnaires-fs-md);
  line-height: var(--fmstr-cmp-who-builds-questionnaires-lh-md);
  color: var(--fmstr-cmp-who-builds-questionnaires-fg-3);
  margin: 0;
}

.fmstr-cmp-who-builds-questionnaires__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: stretch;
  column-gap: var(--fmstr-cmp-who-builds-questionnaires-space-6);
  row-gap: var(--fmstr-cmp-who-builds-questionnaires-space-6);
}

.fmstr-cmp-who-builds-questionnaires__card {
  display: flex;
  flex-direction: column;
  padding: var(--fmstr-cmp-who-builds-questionnaires-space-8);
  background: var(--fmstr-cmp-who-builds-questionnaires-bg-card);
  border: 1px solid var(--fmstr-cmp-who-builds-questionnaires-border-light);
  border-radius: var(--fmstr-cmp-who-builds-questionnaires-r-2xl);
  box-shadow: var(--fmstr-cmp-who-builds-questionnaires-shadow-xs);
}

.fmstr-cmp-who-builds-questionnaires__icon {
  width: 40px;
  height: 40px;
  border-radius: var(--fmstr-cmp-who-builds-questionnaires-r-lg);
  background: var(--fmstr-cmp-who-builds-questionnaires-bg-violet-25);
  color: var(--fmstr-cmp-who-builds-questionnaires-violet-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--fmstr-cmp-who-builds-questionnaires-space-5);
}

.fmstr-cmp-who-builds-questionnaires__title {
  font-size: var(--fmstr-cmp-who-builds-questionnaires-fs-lg);
  line-height: var(--fmstr-cmp-who-builds-questionnaires-lh-lg);
  font-weight: var(--fmstr-cmp-who-builds-questionnaires-fw-bold);
  color: var(--fmstr-cmp-who-builds-questionnaires-fg-1);
  margin: 0 0 var(--fmstr-cmp-who-builds-questionnaires-space-3);
}

.fmstr-cmp-who-builds-questionnaires__desc {
  font-size: var(--fmstr-cmp-who-builds-questionnaires-fs-sm);
  line-height: 22px;
  color: var(--fmstr-cmp-who-builds-questionnaires-fg-2);
  margin: 0;
}

.fmstr-cmp-who-builds-questionnaires__cta {
  display: flex;
  align-items: center;
  gap: var(--fmstr-cmp-who-builds-questionnaires-space-2);
  margin-top: auto;
  padding-top: var(--fmstr-cmp-who-builds-questionnaires-space-5);
  border-top: 1px solid var(--fmstr-cmp-who-builds-questionnaires-border-light);
  color: var(--fmstr-cmp-who-builds-questionnaires-violet-600);
  font-size: var(--fmstr-cmp-who-builds-questionnaires-fs-sm);
  font-weight: var(--fmstr-cmp-who-builds-questionnaires-fw-semibold);
  text-decoration: none;
  transition: color 120ms ease;
}

.fmstr-cmp-who-builds-questionnaires__cta:hover {
  color: var(--fmstr-cmp-who-builds-questionnaires-violet-700);
  text-decoration: underline;
}

.fmstr-cmp-who-builds-questionnaires__cta svg {
  transition: transform 160ms ease;
}
.fmstr-cmp-who-builds-questionnaires__cta:hover svg {
  transform: translateX(2px);
}

/* Push CTA to bottom of card so all CTAs align even with varying description lengths */
.fmstr-cmp-who-builds-questionnaires__card {
  /* margin-top: auto on CTA needs descendants in flex column; that's already set */
}

@media (max-width: 760px) {
  .fmstr-cmp-who-builds-questionnaires {
    padding: var(--fmstr-cmp-who-builds-questionnaires-space-12) var(--fmstr-cmp-who-builds-questionnaires-space-4);
  }
  .fmstr-cmp-who-builds-questionnaires__heading {
    font-size: var(--fmstr-cmp-who-builds-questionnaires-fs-2xl);
    line-height: var(--fmstr-cmp-who-builds-questionnaires-lh-2xl);
  }
  .fmstr-cmp-who-builds-questionnaires__grid {
    grid-template-columns: 1fr;
    gap: var(--fmstr-cmp-who-builds-questionnaires-space-3);
  }

}

.fmstr-cmp-qm-privacy {
  --fmstr-cmp-qm-privacy-bg-section: #0f0921;
  --fmstr-cmp-qm-privacy-bg-glow: radial-gradient(
    ellipse 900px 600px at 95% 0%,
    rgba(127, 86, 217, 0.45) 0%,
    rgba(100, 52, 208, 0.15) 30%,
    transparent 65%
  );
  --fmstr-cmp-qm-privacy-bg-card: rgba(255, 255, 255, 0.04);
  --fmstr-cmp-qm-privacy-bg-card-glow: radial-gradient(
    ellipse 500px 400px at 90% 5%,
    rgba(127, 86, 217, 0.3) 0%,
    transparent 60%
  );
  --fmstr-cmp-qm-privacy-bg-pill: rgba(255, 255, 255, 0.08);
  --fmstr-cmp-qm-privacy-fg-eyebrow: #bda6ff;
  --fmstr-cmp-qm-privacy-fg-link: #d9c7ff;
  --fmstr-cmp-qm-privacy-fg-link-hover: #ffffff;
  --fmstr-cmp-qm-privacy-fs-xs: 12px;
  --fmstr-cmp-qm-privacy-fs-sm: 14px;
  --fmstr-cmp-qm-privacy-fs-md: 16px;
  --fmstr-cmp-qm-privacy-fs-lg: 18px;
  --fmstr-cmp-qm-privacy-fs-2xl: 24px;
  --fmstr-cmp-qm-privacy-fs-3xl: 32px;
  --fmstr-cmp-qm-privacy-fw-semibold: 600;
  --fmstr-cmp-qm-privacy-fw-bold: 700;
  --fmstr-cmp-qm-privacy-lh-md: 24px;
  --fmstr-cmp-qm-privacy-lh-lg: 28px;
  --fmstr-cmp-qm-privacy-lh-2xl: 32px;
  --fmstr-cmp-qm-privacy-space-2: 8px;
  --fmstr-cmp-qm-privacy-space-3: 12px;
  --fmstr-cmp-qm-privacy-space-4: 16px;
  --fmstr-cmp-qm-privacy-space-5: 20px;
  --fmstr-cmp-qm-privacy-space-6: 24px;
  --fmstr-cmp-qm-privacy-space-7: 28px;
  --fmstr-cmp-qm-privacy-space-8: 32px;
  --fmstr-cmp-qm-privacy-space-12: 48px;
  --fmstr-cmp-qm-privacy-r-2xl: 16px;
  --fmstr-cmp-qm-privacy-r-full: 9999px;

  background: transparent;
  padding: var(--fmstr-cmp-qm-privacy-space-12) var(--fmstr-cmp-qm-privacy-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-qm-privacy *,
.fmstr-cmp-qm-privacy *::before,
.fmstr-cmp-qm-privacy *::after {
  box-sizing: border-box;
}

.fmstr-cmp-qm-privacy__container {
  position: relative;
  max-width: 1180px;
  margin: 0 auto;
  background-color: var(--fmstr-cmp-qm-privacy-bg-section);
  background-image: var(--fmstr-cmp-qm-privacy-bg-glow);
  border-radius: 28px;
  padding: var(--fmstr-cmp-qm-privacy-space-12);
  overflow: hidden;
}

.fmstr-cmp-qm-privacy__inner {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: var(--fmstr-cmp-qm-privacy-space-12);
  align-items: center;
}

.fmstr-cmp-qm-privacy__eyebrow {
  display: inline-block;
  padding: var(--fmstr-cmp-qm-privacy-space-2) var(--fmstr-cmp-qm-privacy-space-4);
  background: var(--fmstr-cmp-qm-privacy-bg-pill);
  color: var(--fmstr-cmp-qm-privacy-fg-eyebrow);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--fmstr-cmp-qm-privacy-r-full);
  font-size: var(--fmstr-cmp-qm-privacy-fs-xs);
  font-weight: var(--fmstr-cmp-qm-privacy-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-qm-privacy-space-5);
}

.fmstr-cmp-qm-privacy__heading {
  font-size: var(--fmstr-cmp-qm-privacy-fs-3xl);
  line-height: 40px;
  font-weight: var(--fmstr-cmp-qm-privacy-fw-bold);
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 var(--fmstr-cmp-qm-privacy-space-6);
}

.fmstr-cmp-qm-privacy__body p {
  font-size: var(--fmstr-cmp-qm-privacy-fs-md);
  line-height: var(--fmstr-cmp-qm-privacy-lh-md);
  color: rgba(255, 255, 255, 0.78);
  margin: 0 0 var(--fmstr-cmp-qm-privacy-space-4);
}
.fmstr-cmp-qm-privacy__body p:last-child {
  margin-bottom: 0;
}

.fmstr-cmp-qm-privacy__card {
  background-color: var(--fmstr-cmp-qm-privacy-bg-card);
  background-image: var(--fmstr-cmp-qm-privacy-bg-card-glow);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--fmstr-cmp-qm-privacy-r-2xl);
  padding: var(--fmstr-cmp-qm-privacy-space-7);
  backdrop-filter: blur(8px);
}

.fmstr-cmp-qm-privacy__pill {
  display: inline-block;
  padding: var(--fmstr-cmp-qm-privacy-space-2) var(--fmstr-cmp-qm-privacy-space-4);
  background: var(--fmstr-cmp-qm-privacy-bg-pill);
  color: var(--fmstr-cmp-qm-privacy-fg-eyebrow);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--fmstr-cmp-qm-privacy-r-full);
  font-size: var(--fmstr-cmp-qm-privacy-fs-xs);
  font-weight: var(--fmstr-cmp-qm-privacy-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-qm-privacy-space-5);
}

.fmstr-cmp-qm-privacy__quote {
  font-size: var(--fmstr-cmp-qm-privacy-fs-lg);
  line-height: var(--fmstr-cmp-qm-privacy-lh-lg);
  font-weight: var(--fmstr-cmp-qm-privacy-fw-semibold);
  font-style: italic;
  color: #ffffff;
  margin: 0 0 var(--fmstr-cmp-qm-privacy-space-5);
}

.fmstr-cmp-qm-privacy__divider {
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  margin: 0 0 var(--fmstr-cmp-qm-privacy-space-5);
}

.fmstr-cmp-qm-privacy__cite {
  font-size: var(--fmstr-cmp-qm-privacy-fs-sm);
  line-height: var(--fmstr-cmp-qm-privacy-lh-md);
  color: rgba(255, 255, 255, 0.7);
  margin: 0 0 var(--fmstr-cmp-qm-privacy-space-3);
}

.fmstr-cmp-qm-privacy__links {
  display: flex;
  gap: var(--fmstr-cmp-qm-privacy-space-4);
  flex-wrap: wrap;
}

.fmstr-cmp-qm-privacy__links a {
  color: var(--fmstr-cmp-qm-privacy-fg-link);
  font-weight: var(--fmstr-cmp-qm-privacy-fw-semibold);
  font-size: var(--fmstr-cmp-qm-privacy-fs-sm);
  text-decoration: none;
}
.fmstr-cmp-qm-privacy__links a:hover {
  color: var(--fmstr-cmp-qm-privacy-fg-link-hover);
  text-decoration: underline;
}

@media (max-width: 760px) {
  .fmstr-cmp-qm-privacy {
    padding: var(--fmstr-cmp-qm-privacy-space-8) var(--fmstr-cmp-qm-privacy-space-4);
  }
  .fmstr-cmp-qm-privacy__container {
    padding: var(--fmstr-cmp-qm-privacy-space-7);
    border-radius: 20px;
  }
  .fmstr-cmp-qm-privacy__inner {
    grid-template-columns: 1fr;
    gap: var(--fmstr-cmp-qm-privacy-space-8);
  }
  .fmstr-cmp-qm-privacy__heading {
    font-size: var(--fmstr-cmp-qm-privacy-fs-2xl);
    line-height: var(--fmstr-cmp-qm-privacy-lh-2xl);
  }
  .fmstr-cmp-qm-privacy__quote {
    font-size: var(--fmstr-cmp-qm-privacy-fs-md);
    line-height: var(--fmstr-cmp-qm-privacy-lh-md);
  }
  .fmstr-cmp-qm-privacy__card {
    padding: var(--fmstr-cmp-qm-privacy-space-6);
  }

}

</style>
