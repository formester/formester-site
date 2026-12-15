<template>
  <div>
    <AiHero
      :description="c0_description"
      type="Form"
      :hideIcons="false"
      buttonText="Create free questionnaire"
      placeholder="Describe the questionnaire you need…"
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
          <section
            class="fmstr-cmp-questionnaire-vs-survey-vs-form"
            aria-labelledby="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
          >
            <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__inner">
              <header class="fmstr-cmp-questionnaire-vs-survey-vs-form__header">
                <span class="fmstr-cmp-questionnaire-vs-survey-vs-form__eyebrow">Pick the right tool</span>
                <h2
                  id="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
                  class="fmstr-cmp-questionnaire-vs-survey-vs-form__heading"
                >
                  Questionnaire vs survey vs form. Pick the right tool for the job.
                </h2>
                <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__sub">
                  The three terms get used interchangeably. They are not the same thing. The choice changes how you
                  design questions, how you analyze data, and which Formester template you should start from.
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
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">
                        The instrument. A structured set of questions.
                      </td>
                      <td>The whole research process: design, sample, distribute, analyze.</td>
                      <td>A data-capture interface for one-off transactions.</td>
                    </tr>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">Used for</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">
                        Measuring attitudes, opinions, behaviors. Research-grade work.
                      </td>
                      <td>Generalizing findings to a population. Statistical analysis.</td>
                      <td>Booking, signing up, applying, paying, contacting.</td>
                    </tr>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">Sample size</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">Often small and purposive.</td>
                      <td>Large enough for inference (typically 100+).</td>
                      <td>One respondent per submission.</td>
                    </tr>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">Question types</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">
                        Likert, rating, ranking, open-ended, multiple choice.
                      </td>
                      <td>Same as questionnaire, plus screeners and quotas.</td>
                      <td>Short answer, dropdown, file upload. Logic optional.</td>
                    </tr>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">Time to complete</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">5 to 12 minutes.</td>
                      <td>Same range as the questionnaire it uses.</td>
                      <td>Under 2 minutes is the goal.</td>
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
                A medical history form is a questionnaire. A clinical study using it across 400 patients is a survey. A
                doctor's appointment booking page is a form. Same input field types, three different jobs.
              </p>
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
                  Pick the question type that matches the data you actually need. Wrong type, wrong analysis.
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
                  <h3 class="fmstr-cmp-question-types__title">Likert scale</h3>
                  <p class="fmstr-cmp-question-types__desc">
                    Use when measuring intensity of an attitude or opinion. Five-point or seven-point. Keep wording
                    balanced. Don't ask "how strongly do you agree" if you also want neutrals.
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
                  <h3 class="fmstr-cmp-question-types__title">Multiple choice</h3>
                  <p class="fmstr-cmp-question-types__desc">
                    Use for demographic data, factual answers, or pre-defined categories. Easy to analyze, fast to
                    answer. Limit to 5 to 7 options on mobile. Add "Other" only if you'll read open-ended replies.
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
                  <h3 class="fmstr-cmp-question-types__title">Open-ended</h3>
                  <p class="fmstr-cmp-question-types__desc">
                    Use when exploring something you don't know yet, or capturing the language respondents use in their
                    own words. Costs completion rate. Keep to three or fewer per questionnaire.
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
                    Use when you need a hierarchy of preferences across more than three options. Avoid on mobile
                    (drag-and-drop is finicky). Use forced-choice pairs if respondents are on phones.
                  </p>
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
                  Six teams that ship questionnaires regularly. Each tile links to a template you can clone in seconds.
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
                    Brand awareness questionnaires, product concept tests, segmentation studies. Skip logic for screener
                    questions, calculated fields for rolling NPS, pilot-testing before fielding to a panel.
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
                    Engagement pulses, onboarding check-ins, exit interviews, training feedback. Anonymous submissions,
                    scheduled distribution, completion-rate dashboards by team.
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
                    NPS, CSAT, post-support follow-ups, churn-risk diagnostics. Conditional autoresponder for promoters
                    vs detractors, integration with HubSpot, partial-submission recovery.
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
                    Lead-qualification questionnaires, gated-content scoring, content preference surveys. Calculated
                    fields for lead score, branching for persona routing, native HubSpot push.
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
                    Pre-event registrations, in-event polling, post-event satisfaction. QR-code distribution, partial
                    submission recovery for offline mode, multi-language for global events.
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
                    Coursework questionnaires, dissertation fieldwork, classroom feedback, university-wide pulse
                    studies. Anonymous submissions, AI-assisted question drafting, CSV export for SPSS or R.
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

    <TemplateSection
      :description="c14_description"
      :title="c14_title"
      :button="c14_button"
      :specificTemplate="c14_specificTemplate"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-qm-privacy" aria-labelledby="fmstr-cmp-qm-privacy-heading">
            <div class="fmstr-cmp-qm-privacy__container">
              <div class="fmstr-cmp-qm-privacy__inner">
                <div class="fmstr-cmp-qm-privacy__text">
                  <span class="fmstr-cmp-qm-privacy__eyebrow">Privacy and data ownership</span>
                  <h2 id="fmstr-cmp-qm-privacy-heading" class="fmstr-cmp-qm-privacy__heading">
                    Your questionnaire data is yours. We don't train on it.
                  </h2>
                  <div class="fmstr-cmp-qm-privacy__body">
                    <p>
                      The brief you write to describe the questionnaire, the AI-generated items, and the responses
                      participants submit are all Customer Data. Per Section 4.4 of our Data Processing Addendum,
                      Formester does not use Customer Data to train AI models, run advertising, run analytics, or feed
                      marketing. The Google Gemini integration that drafts the items inherits the same boundary.
                    </p>
                    <p>
                      Your account is encrypted at rest, responses move over TLS, and payment data carries an additional
                      AES-256 layer through Stripe. We are GDPR, UK GDPR, and CCPA compliant. We are not SOC 2 or ISO
                      27001 certified yet, and we say so on the security page rather than implying otherwise. For HIPAA
                      workloads, we sign a BAA on the <a href="https://formester.com/enterprise/">Enterprise plan</a>.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-qm-privacy__card">
                  <span class="fmstr-cmp-qm-privacy__pill">DPA §4.4 · January 2026</span>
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

    <CallToActionSection :ctaValue="c17_ctaValue" class="page-component-item" />

    <FaqSection :title="c19_title" :faqList="c19_faqList" class="page-component-item" />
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
  'Describe what you want to ask, paste questions you already have, or upload a PDF or image. The AI builds a draft questionnaire that you can edit, then share by link, QR code or embed. The free plan has no limit on questionnaires or responses.'
const c0_title = [
  {
    id: 3953,
    text: 'Free Online Questionnaire Maker',
    highlight: false,
    color: '#000000',
    bold: true,
  },
]
const c0_suggestions = [
  {
    id: 9,
    text: 'Create a UX research questionnaire with 8 questions and rating scales.',
    label: null,
  },
  {
    id: 10,
    text: 'Create an employee engagement questionnaire with 10 Likert questions and NPS scoring.',
    label: null,
  },
  {
    id: 8,
    text: 'Create a customer satisfaction questionnaire with NPS, CSAT, and an open feedback box.',
    label: null,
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
    description_markdown: '',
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
    description_markdown: '',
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
    description_markdown: '',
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
    description: 'Make as many questionnaires as you need and collect as many answers as you get. There is no cap on questions per questionnaire either.',
    description_markdown: '',
  },
  {
    id: 9002,
    title: 'AI that reads your files',
    description: 'Build 2 questionnaires a day with AI. Upload a PDF or an image (PNG, JPG, GIF or WebP) up to 10 MB, and the AI turns it into questions.',
    description_markdown: '',
  },
  {
    id: 9003,
    title: 'Every question type',
    description: 'Rating scales, ranking, matrix grids, picture choice, file uploads and signatures are all on the free plan.',
    description_markdown: '',
  },
  {
    id: 9004,
    title: 'Sharing and reports',
    description: 'Share by link, QR code or embed. See a chart for each question, where people drop off, and download the answers as a CSV file.',
    description_markdown: '',
  },
  {
    id: 9005,
    title: 'Integrations',
    description: 'Send answers to one Google Sheet, and to Slack, Notion, Mailchimp or Zapier.',
    description_markdown: '',
  },
  {
    id: 9006,
    title: 'What needs a paid plan',
    description: 'Logic that shows or skips questions, and removing Formester branding, start on the Personal plan. Seeing unfinished answers and PDF exports are on Business.',
    description_markdown: '',
  }
]
const c8_description =
  'Create, customize, and share professional questionnaires and surveys in seconds. It helps you collect better responses, automate workflows, partial-submission recovery, drop-off analytics, and analyze results without any coding.'
const c8_title = [
  {
    id: 321,
    text: 'Use Our AI Questionnaire Maker that Built For Actual Research',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c8_itemList = [
  {
    id: 500,
    title: 'Templates that fit real research',
    description:
      'Pick from market-research questionnaires, employee engagement, customer satisfaction, NPS, Likert-scale assessments, course evaluations, and event feedback. Every template ships with question logic and scoring already wired up. You change the words; the structure stays the same.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 678,
      imageAlt: 'rocket icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2130,
        name: 'flexible.svg',
        alternativeText: null,
        caption: null,
        width: 69,
        height: 69,
        formats: null,
        hash: 'flexible_289850105c',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 0.9,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/flexible_289850105c.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-30T07:55:34.441Z',
        updatedAt: '2024-09-30T07:55:34.441Z',
      },
    },
  },
  {
    id: 497,
    title: 'AI Generated Questions that takes a PDF, a list, or a prompt',
    description:
      'Paste a research brief and get a full questionnaire back. Upload a PDF (study protocol, training deck, course outline) and the AI builds questions grounded in the source. Or paste your existing question list and let the AI structure it, score it, and apply skip logic.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 670,
      imageAlt: 'star icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2129,
        name: 'payment-processing.svg',
        alternativeText: 'star icon',
        caption: 'star icon',
        width: 68,
        height: 68,
        formats: null,
        hash: 'payment_processing_3f1b353410',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.2,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/payment_processing_3f1b353410.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-30T07:55:34.424Z',
        updatedAt: '2024-10-21T05:56:20.012Z',
      },
    },
  },
  {
    id: 496,
    title: 'Custom Branding',
    description: 'Add your logo, colors, fonts, and a custom domain. Match the questionnaire to a campaign or a study.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 673,
      imageAlt: 'workflow icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1623,
        name: 'legal-document-signatures.svg',
        alternativeText: 'signature icon',
        caption: 'signature icon',
        width: 69,
        height: 69,
        formats: null,
        hash: 'legal_document_signatures_3d7c2e2658',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3.59,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/legal_document_signatures_3d7c2e2658.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-07-31T17:26:39.621Z',
        updatedAt: '2024-10-21T05:56:01.247Z',
      },
    },
  },
  {
    id: 499,
    title: 'Smart Logic and Personalization',
    description:
      'Show, hide, or branch questions based on previous answers. Skip whole sections for respondents they don\'t apply to. Pipe earlier answers into later questions for context. Set up branching in plain English ("if role is contractor, hide salary section") and Formester converts it.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 676,
      imageAlt: 'data flow icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1613,
        name: 'integrations.svg',
        alternativeText: 'security icon',
        caption: 'security icon',
        width: 69,
        height: 69,
        formats: null,
        hash: 'integrations_f083da9aaf',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3.3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/integrations_f083da9aaf.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-07-31T16:42:03.856Z',
        updatedAt: '2024-10-21T05:56:12.217Z',
      },
    },
  },
  {
    id: 495,
    title: '1,000+ integrations, plus webhooks and an MCP server',
    description:
      'Native connections to HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, GA4, n8n, Pabbly Connect, Mailgun, SendGrid, and Outlook. Add Zapier for the long tail. For developers, Formester ships a public REST API and an MCP server, so Claude or ChatGPT can read responses directly.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 677,
      imageAlt: 'rocket icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1674,
        name: 'connected.svg',
        alternativeText: 'connected icon',
        caption: 'connected icon',
        width: 69,
        height: 69,
        formats: null,
        hash: 'connected_cefd076a47',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 2.7,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/connected_cefd076a47.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T07:45:49.427Z',
        updatedAt: '2024-10-21T05:56:37.557Z',
      },
    },
  },
  {
    id: 501,
    title: 'Real-Time Reports and Insights',
    description:
      "Watch responses land in real time. The dashboard shows completion rate, drop-off rate by page, average time spent, and a per-question breakdown for choice and rating fields. Partial Submissions captures answers from respondents who never reached the submit button, so you don't lose insight to incomplete sessions.",
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 675,
      imageAlt: 'analytics icon',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1886,
        name: 'analytics icon.svg',
        alternativeText: 'analytics icon',
        caption: 'analytics icon',
        width: 69,
        height: 68,
        formats: null,
        hash: 'robust_analytics_cd40e12719',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.04,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/robust_analytics_cd40e12719.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-05T04:56:59.983Z',
        updatedAt: '2024-09-05T05:03:59.073Z',
      },
    },
  },
]
const c14_description =
  'Forty-plus questionnaire templates across research, HR, customer feedback, and academic use. Every one ships with question logic, scoring, and a sensible default field order. You change the words; the structure works.'
const c14_title = [
  {
    id: 325,
    text: 'Questionnaire Templates with the Structure already Built',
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
const c14_specificTemplate = []
const c16_heading = [
  {
    id: 323,
    text: 'What customers say after they shipped Questionnaires',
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
    'Free plan: unlimited questionnaires and responses, AI generator, all field types, drop-off analytics. No credit card required to start',
  type: 'Questionnaire CTA',
  createdAt: '2026-04-28T10:47:37.393Z',
  updatedAt: '2026-05-07T18:23:42.339Z',
  publishedAt: '2026-04-29T03:25:16.733Z',
  locale: 'en',
  title: [
    {
      id: 3863,
      text: 'Build a Questionnaire that Respondents Actually Finish',
      highlight: false,
      color: '#475467',
      bold: false,
    },
  ],
  buttons: [
    {
      id: 1222,
      link: 'https://app.formester.com/users/sign_up',
      text: 'Get Started For Free Today!',
      type: 'Primary',
      showArrow: null,
    },
    {
      id: 1223,
      link: 'https://formester.com/templates/categories/survey-forms/',
      text: 'See all questionnaire templates → ',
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
    id: 193,
    header: 'What is a questionnaire maker?',
    body: 'A questionnaire maker is a tool that helps you create and share questionnaires online. It lets you add questions, customize the design, and collect responses in one place without technical skills.',
    body_markdown: null,
    list: [],
  },
  {
    id: 188,
    header: 'Is Formester free to use?',
    body: 'Yes. The free plan includes unlimited questionnaires, unlimited responses, all field types, the AI questionnaire generator, drop-off analytics, payment collection, and templates. Conditional logic and PDF export start at the Personal plan ($13/month). Branded URLs and team seats start at Business ($49/month). No credit card to start.',
    body_markdown: null,
    list: [],
  },
  {
    id: 191,
    header: 'How do I create an online questionnaire?',
    body: 'Three ways: pick a template from the questionnaire category, paste a brief and let the AI generator build the structure, or upload a PDF (study protocol, training deck, course outline) for the AI to ground questions in your source. Edit, apply branding, set skip logic, and ship by link, QR, or embed.',
    body_markdown: null,
    list: [],
  },
  {
    id: 190,
    header: 'How does the AI questionnaire generator work?',
    body: 'You describe the questionnaire ("post-event satisfaction for a B2B conference, 12 questions, mostly Likert"), upload a PDF for grounding, or paste a list of questions for the AI to format and score. The AI returns a full draft with field types, skip logic, and scoring already wired up. You edit before publishing. Per our DPA, your prompts and uploads are not used to train the AI or to advertise to you.',
    body_markdown: null,
    list: [],
  },
  {
    id: 189,
    header: 'What question types can I use? ',
    body: 'Single choice, multiple choice, dropdown, rating, Likert scale, matrix, picture choice, short answer, paragraph, file upload, and signature. The AI generator auto-creates single, multiple, dropdown, and true/false out of the box. You add the rest manually after the AI builds the structure.',
    body_markdown: null,
    list: [],
  },
  {
    id: 192,
    header: 'What is question branching?',
    body: 'Question branching shows different questions based on a person’s previous answer. This keeps questionnaires relevant and helps you collect more accurate responses.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1505,
    header: 'Can I collect responses if someone doesn’t finish the questionnaire?',
    body: 'Yes. Partial submission recovery allows you to capture responses even if a user leaves before completing the questionnaire.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1506,
    header: 'How can I share my questionnaire with others?',
    body: 'You can share your questionnaire using a direct link, email, QR code, or by embedding it on your website. This makes it easy for anyone to respond from any device.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1721,
    header: 'What is the difference between a questionnaire and a survey?',
    body: 'A questionnaire is the instrument: a structured set of written questions designed to collect specific information. A survey is the entire research process that uses the questionnaire, including sampling, distribution, and analysis. A medical history form is a questionnaire; a study using it across 400 patients is a survey. Formester helps you build the questionnaire and run the survey end to end.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1722,
    header: 'How long should a questionnaire be? ',
    body: "For most use cases, 10-15 questions and under 10 minutes. The Drag'nSurvey study shows completion rates above 80 percent for surveys under 10 minutes vs about 20 percent for long surveys. If you need more depth, split into a screener (under 5 questions) and a follow-up sent only to qualified respondents.",
    body_markdown: null,
    list: [],
  },
  {
    id: 1723,
    header: 'Is my respondent data used to train AI or sold to advertisers? ',
    body: 'No. Per the Formester DPA, customer data is not used for analytics, advertising, marketing, or product training. Encryption in transit (TLS) and at rest. Annual third-party penetration testing. Compliant with GDPR,; the security page lists current compliance status.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1724,
    header: 'Can I run an academic research questionnaire on Formester? ',
    body: 'Yes. The free plan supports unlimited responses and includes anonymous submissions, partial submission recovery, all field types, and CSV export for SPSS or R. The AI generator can draft questions from a study protocol PDF.',
    body_markdown: null,
    list: [],
  },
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
        mainEntity: [
          {
            name: 'What is a questionnaire maker?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'A questionnaire maker is a tool that helps you create and share questionnaires online. It lets you add questions, customize the design, and collect responses in one place without technical skills.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Is Formester free to use?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. The free plan includes unlimited questionnaires, unlimited responses, all field types, the AI questionnaire generator, drop-off analytics, payment collection, and templates. Conditional logic and PDF export start at the Personal plan ($13/month). Branded URLs and team seats start at Business ($49/month). No credit card to start.',
              '@type': 'Answer',
            },
          },
          {
            name: 'How do I create an online questionnaire?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Three ways: pick a template from the questionnaire category, paste a brief and let the AI generator build the structure, or upload a PDF (study protocol, training deck, course outline) for the AI to ground questions in your source. Edit, apply branding, set skip logic, and ship by link, QR, or embed.',
              '@type': 'Answer',
            },
          },
          {
            name: 'How does the AI questionnaire generator work?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'You describe the questionnaire ("post-event satisfaction for a B2B conference, 12 questions, mostly Likert"), upload a PDF for grounding, or paste a list of questions for the AI to format and score. The AI returns a full draft with field types, skip logic, and scoring already wired up. You edit before publishing. Per our DPA, your prompts and uploads are not used to train the AI or to advertise to you.',
              '@type': 'Answer',
            },
          },
          {
            name: 'What question types can I use?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Single choice, multiple choice, dropdown, rating, Likert scale, matrix, picture choice, short answer, paragraph, file upload, and signature. The AI generator auto-creates single, multiple, dropdown, and true/false out of the box. You add the rest manually after the AI builds the structure.',
              '@type': 'Answer',
            },
          },
          {
            name: 'What is question branching?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Question branching shows different questions based on a person’s previous answer. This keeps questionnaires relevant and helps you collect more accurate responses.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I collect responses if someone doesn’t finish the questionnaire?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Partial submission recovery allows you to capture responses even if a user leaves before completing the questionnaire.',
              '@type': 'Answer',
            },
          },
          {
            name: 'How can I share my questionnaire with others?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'You can share your questionnaire using a direct link, email, QR code, or by embedding it on your website. This makes it easy for anyone to respond from any device.',
              '@type': 'Answer',
            },
          },
          {
            name: 'What is the difference between a questionnaire and a survey?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'A questionnaire is the instrument: a structured set of written questions designed to collect specific information. A survey is the entire research process that uses the questionnaire, including sampling, distribution, and analysis. A medical history form is a questionnaire; a study using it across 400 patients is a survey. Formester helps you build the questionnaire and run the survey end to end.',
              '@type': 'Answer',
            },
          },
          {
            name: 'How long should a questionnaire be?',
            '@type': 'Question',
            acceptedAnswer: {
              text: "For most use cases, 10-15 questions and under 10 minutes. The Drag'nSurvey study shows completion rates above 80 percent for surveys under 10 minutes vs about 20 percent for long surveys. If you need more depth, split into a screener (under 5 questions) and a follow-up sent only to qualified respondents.",
              '@type': 'Answer',
            },
          },
          {
            name: 'Is my respondent data used to train AI or sold to advertisers?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'No. Per the Formester DPA, customer data is not used for analytics, advertising, marketing, or product training. Encryption in transit (TLS) and at rest. Annual third-party penetration testing. Compliant with GDPR,; the security page lists current compliance status.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I run an academic research questionnaire on Formester?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. The free plan supports unlimited responses and includes anonymous submissions, partial submission recovery, all field types, and CSV export for SPSS or R. The AI generator can draft questions from a study protocol PDF.',
              '@type': 'Answer',
            },
          },
        ],
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped>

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
