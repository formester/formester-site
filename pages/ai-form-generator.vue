<template>
  <div>
    <AiHero
      :description="c0_description"
      type="Form"
      :hideIcons="false"
      buttonText="Generate my form"
      placeholder="Describe the form you need. Example: A customer satisfaction survey with a 5-star rating, an open feedback field, and a follow-up permission toggle"
      :title="c0_title"
      :suggestions="c0_suggestions"
      :footerItems="c0_footerItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section id="editable-form" class="fmstr-cmp-afg-steps" aria-labelledby="fmstr-cmp-afg-steps-h2">
            <div class="fmstr-cmp-afg-steps__container">
              <div class="fmstr-cmp-afg-steps__header">
                <div class="fmstr-cmp-afg-steps__eyebrow">From idea to live form</div>
                <h2 class="fmstr-cmp-afg-steps__h2" id="fmstr-cmp-afg-steps-h2">
                  Your form is real — and fully editable
                </h2>
                <p class="fmstr-cmp-afg-steps__sub">
                  Start with a prompt, PDF, image, or URL. Formester builds a live form you can edit and publish.
                </p>
              </div>
              <div class="fmstr-cmp-afg-steps__grid">
                <div class="fmstr-cmp-afg-steps__list">
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">1</div>
                    <div>
                      <h3>Get editable fields, not a text draft</h3>
                      <p>Review field types, validation, and conditional logic in the Formester editor.</p>
                    </div>
                  </div>
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">2</div>
                    <div>
                      <h3>Publish wherever your work happens</h3>
                      <p>Share a link, embed the form, collect payments, or send responses to your CRM.</p>
                    </div>
                  </div>
                </div>
                <div class="fmstr-cmp-afg-steps__panel">
                  <div class="fmstr-cmp-afg-steps__frame">
                    <img
                      class="fmstr-cmp-afg-steps__media"
                      src="https://formester-strapi.s3.ap-south-1.amazonaws.com/ai_generate_v2_a9ab64f591.gif"
                      alt="Formester AI creating a real editable form from a typed prompt"
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section id="pdf-to-form" class="fmstr-cmp-afg-pdf" aria-labelledby="fmstr-cmp-afg-pdf-h2">
            <div class="fmstr-cmp-afg-pdf__container">
              <div class="fmstr-cmp-afg-pdf__header">
                <div class="fmstr-cmp-afg-pdf__eyebrow">PDF to form</div>
                <h2 class="fmstr-cmp-afg-pdf__h2" id="fmstr-cmp-afg-pdf-h2">Turn any PDF into a fillable form</h2>
                <p class="fmstr-cmp-afg-pdf__sub">
                  Plenty of the forms teams need already exist as PDFs: intake packets, registration sheets, consent
                  forms, applications. Instead of rebuilding them field by field,
                  <a
                    href="/features/convert-pdf-to-fillable-form/"
                    style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                    >upload the file</a
                  >.
                </p>
              </div>
              <div class="fmstr-cmp-afg-pdf__grid">
                <div class="fmstr-cmp-afg-pdf__list">
                  <div class="fmstr-cmp-afg-pdf__step">
                    <div class="fmstr-cmp-afg-pdf__num">1</div>
                    <p>Upload your PDF. It can be a designed document or a scan of a paper form.</p>
                  </div>
                  <div class="fmstr-cmp-afg-pdf__step">
                    <div class="fmstr-cmp-afg-pdf__num">2</div>
                    <p>
                      The AI detects the fields and recreates each one as an interactive input: text boxes, checkboxes,
                      dropdowns.
                    </p>
                  </div>
                  <div class="fmstr-cmp-afg-pdf__step">
                    <div class="fmstr-cmp-afg-pdf__num">3</div>
                    <p>
                      Publish. Respondents fill it out at a link, and submissions land in your dashboard instead of your
                      inbox.
                    </p>
                  </div>
                </div>
                <div class="fmstr-cmp-afg-pdf__panel">
                  <div class="fmstr-cmp-afg-pdf__frame">
                    <img
                      class="fmstr-cmp-afg-pdf__media"
                      src="https://formester-strapi.s3.ap-south-1.amazonaws.com/pdf_to_form_v2_9968415264.gif"
                      alt="Uploading a PDF and Formester AI converting it into a fillable form"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <p class="fmstr-cmp-afg-pdf__note">
                Formester can also send every respondent
                <a
                  href="/features/form-to-pdf/"
                  style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                  >a PDF copy of their submission</a
                >
                automatically, so signed intake forms and applications go back into your document workflow on their own.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section v-if="false" class="fmstr-cmp-afg-3ways" aria-labelledby="fmstr-cmp-afg-3ways-h2">
            <div class="fmstr-cmp-afg-3ways__container">
              <div class="fmstr-cmp-afg-3ways__header">
                <div class="fmstr-cmp-afg-3ways__eyebrow">What you can start with</div>
                <h2 class="fmstr-cmp-afg-3ways__h2" id="fmstr-cmp-afg-3ways-h2">
                  An AI Form Builder that takes you from idea to live form
                </h2>
                <p class="fmstr-cmp-afg-3ways__sub">
                  Start with a prompt, PDF, image, URL, or your existing questions. Formester generates an editable form
                  you can publish as a link, embed, payment form, CRM workflow, or dashboard source.
                </p>
              </div>

              <div class="fmstr-cmp-afg-3ways__grid">
                <div class="fmstr-cmp-afg-3ways__card">
                  <div class="fmstr-cmp-afg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 7h18M3 12h18M3 17h12" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-afg-3ways__title">Prompt</h3>
                  <p class="fmstr-cmp-afg-3ways__body">
                    Describe the outcome you need. The AI drafts the questions, chooses field types, and sets up the
                    form ready for your review.
                  </p>
                  <p class="fmstr-cmp-afg-3ways__example">
                    "Build a 7-question post-event feedback survey with rating scales and one open-ended question."
                  </p>
                </div>

                <div class="fmstr-cmp-afg-3ways__card">
                  <div class="fmstr-cmp-afg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="9" y1="13" x2="15" y2="13" />
                      <line x1="9" y1="17" x2="15" y2="17" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-afg-3ways__title">PDF</h3>
                  <p class="fmstr-cmp-afg-3ways__body">
                    Upload an intake form, application, or consent form. The AI detects the fields, recreates them as
                    interactive inputs, and gives you a fillable URL.
                  </p>
                </div>

                <div class="fmstr-cmp-afg-3ways__card">
                  <div class="fmstr-cmp-afg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-afg-3ways__title">URL or image</h3>
                  <p class="fmstr-cmp-afg-3ways__body">
                    Paste a public URL or upload a screenshot. The AI reads its structure, then rebuilds it as a
                    Formester form you can edit before publishing.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-afg-compare">
            <div class="fmstr-cmp-afg-compare__container">
              <div class="fmstr-cmp-afg-compare__header">
                <div class="fmstr-cmp-afg-compare__eyebrow">Comparison</div>
                <h2 class="fmstr-cmp-afg-compare__h2">How Formester compares to Jotform, Fillout, and Google Forms</h2>
                <p class="fmstr-cmp-afg-compare__sub">Compare current free-plan limits and pricing.</p>
              </div>
              <div class="fmstr-cmp-afg-compare__scroll">
                <table class="fmstr-cmp-afg-compare__table">
                  <thead>
                    <tr>
                      <th scope="col"></th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="https://t3.gstatic.com/faviconV2?client=SOCIAL&amp;type=FAVICON&amp;fallback_opts=TYPE,SIZE,URL&amp;url=https://formester.com&amp;size=64"
                            alt="Formester logo"
                            width="20"
                            height="20"
                            loading="lazy"
                          />Formester</span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="https://t3.gstatic.com/faviconV2?client=SOCIAL&amp;type=FAVICON&amp;fallback_opts=TYPE,SIZE,URL&amp;url=https://www.jotform.com&amp;size=64"
                            alt="Jotform logo"
                            width="20"
                            height="20"
                            loading="lazy"
                          /><a
                            href="/jotform-alternative/"
                            style="
                              color: inherit !important;
                              text-decoration: underline !important;
                              text-underline-offset: 2px;
                            "
                            >Jotform</a
                          ></span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="https://t3.gstatic.com/faviconV2?client=SOCIAL&amp;type=FAVICON&amp;fallback_opts=TYPE,SIZE,URL&amp;url=https://www.fillout.com&amp;size=64"
                            alt="Fillout logo"
                            width="20"
                            height="20"
                            loading="lazy"
                          /><a
                            href="/fillout-alternative/"
                            style="
                              color: inherit !important;
                              text-decoration: underline !important;
                              text-underline-offset: 2px;
                            "
                            >Fillout</a
                          ></span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="https://ssl.gstatic.com/docs/forms/device_home/android_192.png"
                            alt="Google Forms logo"
                            width="20"
                            height="20"
                            loading="lazy"
                          />Google Forms</span
                        >
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Free plan responses</th>
                      <td>Unlimited</td>
                      <td>100 per month</td>
                      <td>1,000 per month</td>
                      <td>No set cap (limited by Drive storage)</td>
                    </tr>
                    <tr>
                      <th scope="row">Free plan forms</th>
                      <td>Unlimited</td>
                      <td>5</td>
                      <td>Unlimited</td>
                      <td>No set limit</td>
                    </tr>
                    <tr>
                      <th scope="row">First paid plan</th>
                      <td>$13/month ($12 on annual)</td>
                      <td>$34/month on annual billing</td>
                      <td>From $15/month on annual billing</td>
                      <td>$6 per user/month (Workspace)</td>
                    </tr>
                    <tr>
                      <th scope="row">What the first paid plan buys</th>
                      <td>Branding removal, advanced conditional logic, GA4 and GTM</td>
                      <td>Higher caps: 1,000 submissions, 25 forms</td>
                      <td>Higher caps: 2,000 responses a month</td>
                      <td>More storage and admin controls</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="fmstr-cmp-afg-compare__note">
                Every Formester plan, including Free, has unlimited forms, responses, and fields. Paid tiers add
                features. On most competitors, paid tiers add volume.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section v-if="false" class="fmstr-cmp-afg-freeplan">
            <div class="fmstr-cmp-afg-freeplan__container">
              <div class="fmstr-cmp-afg-freeplan__panel">
                <div class="fmstr-cmp-afg-freeplan__header">
                  <div class="fmstr-cmp-afg-freeplan__eyebrow">Pricing</div>
                  <h2 class="fmstr-cmp-afg-freeplan__h2">Free forever: unlimited forms, unlimited responses</h2>
                </div>
                <p class="fmstr-cmp-afg-freeplan__body">
                  Build as many forms as you need. There are no caps on forms, responses, or fields. Free includes every
                  field type, quiz auto-scoring,
                  <a
                    href="/features/form-analytics/"
                    style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                    >drop-off analytics</a
                  >, and
                  <a
                    href="/features/online-payments/"
                    style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                    >payment collection</a
                  >. No credit card at signup. Most form builders cap the free tier and sell the caps back; Jotform's
                  free plan stops at 100 submissions a month. Formester's paid plans exist for features instead:
                  Personal ($13/month) removes Formester branding and adds advanced conditional logic, and Business
                  ($49/month) adds API access, PDF exports, and 25 team seats.
                </p>
                <div class="fmstr-cmp-afg-freeplan__cta-row">
                  <a class="fmstr-cmp-afg-freeplan__btn-primary" href="https://app.formester.com/users/sign_up"
                    >Start free</a
                  ><a class="fmstr-cmp-afg-freeplan__btn-ghost" href="/pricing/">See pricing</a>
                </div>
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
            v-if="false"
            class="fmstr-cmp-afg-quality-control"
            aria-labelledby="fmstr-cmp-afg-quality-control-heading"
          >
            <div class="fmstr-cmp-afg-quality-control__container">
              <div class="fmstr-cmp-afg-quality-control__inner">
                <div class="fmstr-cmp-afg-quality-control__text">
                  <span class="fmstr-cmp-afg-quality-control__eyebrow">Quality control</span>
                  <h2 id="fmstr-cmp-afg-quality-control-heading" class="fmstr-cmp-afg-quality-control__heading">
                    Forms that ship with the right field type already chosen, not as a starting point you have to fix.
                  </h2>
                  <div class="fmstr-cmp-afg-quality-control__body">
                    <p>
                      When the AI drafts a form, it picks the right field type for each question. "What's your email?"
                      gets email validation. "How would you rate us?" gets a 1 to 5 rating scale. "Pick the closest
                      match" gets multiple choice. "When can we follow up?" gets a date picker. These are the small
                      calls a form designer normally makes manually for every field.
                    </p>
                    <p>
                      Every draft lands in the Formester editor, never as a frozen output. Change a field type, add
                      validation, make a question conditional, group related fields, or rewrite the labels. The AI
                      handles the obvious 80%; the editor is where the last 20% gets human judgment.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-afg-quality-control__card">
                  <span class="fmstr-cmp-afg-quality-control__pill">What the AI handles automatically</span>
                  <h3 class="fmstr-cmp-afg-quality-control__card-title">Five calls you don't have to make.</h3>
                  <ul class="fmstr-cmp-afg-quality-control__list">
                    <li class="fmstr-cmp-afg-quality-control__item">
                      <svg
                        class="fmstr-cmp-afg-quality-control__check"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-afg-quality-control__item-text"
                        ><strong>Email validation</strong> on every email field, before the response gets to your
                        inbox.</span
                      >
                    </li>
                    <li class="fmstr-cmp-afg-quality-control__item">
                      <svg
                        class="fmstr-cmp-afg-quality-control__check"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-afg-quality-control__item-text"
                        ><strong>Phone formatting</strong> with country codes, no respondent guessing the right
                        format.</span
                      >
                    </li>
                    <li class="fmstr-cmp-afg-quality-control__item">
                      <svg
                        class="fmstr-cmp-afg-quality-control__check"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-afg-quality-control__item-text"
                        ><strong>Date pickers</strong> for date questions, instead of a free-text field that returns
                        "next Tuesday."</span
                      >
                    </li>
                    <li class="fmstr-cmp-afg-quality-control__item">
                      <svg
                        class="fmstr-cmp-afg-quality-control__check"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-afg-quality-control__item-text"
                        ><strong>Required flags</strong> set on the questions a form genuinely needs answered, optional
                        on the rest.</span
                      >
                    </li>
                    <li class="fmstr-cmp-afg-quality-control__item">
                      <svg
                        class="fmstr-cmp-afg-quality-control__check"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-afg-quality-control__item-text"
                        ><strong>Field grouping</strong> so contact info sits together, scoring questions sit together,
                        open-ended sits at the end.</span
                      >
                    </li>
                  </ul>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section v-if="false" class="fmstr-cmp-afg-steps" aria-labelledby="fmstr-cmp-afg-steps-h2">
            <div class="fmstr-cmp-afg-steps__container">
              <div class="fmstr-cmp-afg-steps__header">
                <div class="fmstr-cmp-afg-steps__eyebrow">How it works</div>
                <h2 class="fmstr-cmp-afg-steps__h2" id="fmstr-cmp-afg-steps-h2">
                  How Our <span>AI Form Builder</span> Works
                </h2>
                <p class="fmstr-cmp-afg-steps__sub">
                  Start from a prompt, PDF, image, or URL. Our AI form generator turns it into a shareable form in 30
                  seconds.
                </p>
              </div>
              <div class="fmstr-cmp-afg-steps__grid">
                <div class="fmstr-cmp-afg-steps__list">
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">1</div>
                    <div>
                      <h3>Type a prompt, paste text, or upload a PDF</h3>
                      <p>
                        Describe what you need in plain English. Paste a block of text you want turned into questions.
                        Or upload a PDF or image and watch it become a fillable form.
                      </p>
                    </div>
                  </div>
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">2</div>
                    <div>
                      <h3>Watch your form build, field by field</h3>
                      <p>
                        The AI picks the right question types (short answer, multiple choice, rating scale, file upload)
                        and sets up the
                        <a
                          href="/features/conditional-logic/"
                          style="
                            color: #6941c6 !important;
                            text-decoration: underline !important;
                            text-underline-offset: 2px;
                          "
                          >conditional logic</a
                        >
                        for you.
                      </p>
                    </div>
                  </div>
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">3</div>
                    <div>
                      <h3>Edit with AI, then share</h3>
                      <p>
                        Tweak the wording, add your branding, connect your tools, and publish. Share the link, embed the
                        form, or push it straight into your CRM.
                      </p>
                    </div>
                  </div>
                </div>
                <div class="fmstr-cmp-afg-steps__panel">
                  <div class="fmstr-cmp-afg-steps__frame">
                    <img
                      class="fmstr-cmp-afg-steps__media"
                      src="https://formester-strapi.s3.ap-south-1.amazonaws.com/ai_generate_v2_a9ab64f591.gif"
                      alt="Formester AI generating a consent form from a typed prompt"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section id="templates" class="fmstr-cmp-afg-who-uses" aria-labelledby="fmstr-cmp-afg-who-uses-heading">
            <div class="fmstr-cmp-afg-who-uses__container">
              <header class="fmstr-cmp-afg-who-uses__header">
                <h2 id="fmstr-cmp-afg-who-uses-heading" class="fmstr-cmp-afg-who-uses__heading">
                  Templates for every team. Make yours with AI.
                </h2>
                <p class="fmstr-cmp-afg-who-uses__sub">
                  For marketers, HR teams, educators, and operations teams: choose a proven template, then use AI to
                  adapt the questions, fields, and flow to your workflow.
                </p>
              </header>

              <div class="fmstr-cmp-afg-who-uses__grid">
                <article class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z"></path>
                      <path d="M16 8a4 4 0 0 1 0 8"></path>
                      <path d="M19 5a8 8 0 0 1 0 14"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">Marketers</h3>
                  <p class="fmstr-cmp-afg-who-uses__body">
                    Lead capture, event registration, and campaign feedback. Build a campaign-specific form in the time
                    it takes to write the brief, then push responses straight to your CRM.
                  </p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" href="/templates/categories/lead-generation/"
                    >Browse lead generation templates →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9.5" cy="7" r="3.5"></circle>
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">HR teams</h3>
                  <p class="fmstr-cmp-afg-who-uses__body">
                    Job applications, onboarding surveys, and 360° feedback. Paste the job description and the AI drafts
                    the application form, resume upload and salary dropdown included.
                  </p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" href="/templates/categories/job-application-forms/"
                    >Browse job application templates →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M22 10 12 5 2 10l10 5 10-5z"></path>
                      <path d="M6 12v5c3 2 9 2 12 0v-5"></path>
                      <path d="M22 10v6"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">Teachers</h3>
                  <p class="fmstr-cmp-afg-who-uses__body">
                    Quizzes, assignments, and student feedback. Auto-generate assessments aligned to your curriculum in
                    seconds with the AI Quiz Maker.
                  </p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" href="/templates/categories/quizzes/"
                    >Browse quiz templates →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="6" cy="6" r="3"></circle>
                      <circle cx="18" cy="6" r="3"></circle>
                      <circle cx="12" cy="18" r="3"></circle>
                      <path d="M8.5 8 11 16M15.5 8 13 16"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">Trainers and coaches</h3>
                  <p class="fmstr-cmp-afg-who-uses__body">
                    Training needs assessments, skill-gap diagnostics, and post-session feedback. Turn a syllabus into a
                    pre-assessment in one prompt.
                  </p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" href="/templates/categories/training-forms/"
                    >Browse training templates →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M9 11a4 4 0 1 0-3-7"></path>
                      <path d="M5 21v-4a4 4 0 0 1 4-4h2"></path>
                      <path d="M16 11a4 4 0 1 1 3-7"></path>
                      <path d="M19 21v-4a4 4 0 0 0-4-4h-2"></path>
                      <circle cx="12" cy="14" r="1"></circle>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">Founders</h3>
                  <p class="fmstr-cmp-afg-who-uses__body">
                    Customer interviews, product feedback, and churn surveys. Generate the survey, share the link, and
                    read the drop-off analytics the same day.
                  </p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" href="/templates/categories/feedback-forms/"
                    >Browse feedback templates →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="11" cy="11" r="7"></circle>
                      <path d="M21 21l-4.3-4.3"></path>
                      <path d="M11 8v6M8 11h6"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">Researchers</h3>
                  <p class="fmstr-cmp-afg-who-uses__body">
                    Survey instruments,
                    <a
                      href="/consent-form-generator/"
                      style="
                        color: #6941c6 !important;
                        text-decoration: underline !important;
                        text-underline-offset: 2px;
                      "
                      >consent forms</a
                    >, and participant screening. Pair it with the AI Survey Generator for research-grade question
                    design.
                  </p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" href="/templates/categories/analysis-and-assessment/"
                    >Browse assessment templates →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="5" width="18" height="16" rx="2"></rect>
                      <path d="M3 9h18"></path>
                      <path d="M8 3v4M16 3v4"></path>
                      <path d="M8 14h2M8 17h6"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">Event organizers</h3>
                  <p class="fmstr-cmp-afg-who-uses__body">
                    Registration, speaker submissions, and post-event feedback. Build the whole event stack from three
                    prompts, then watch responses arrive live.
                  </p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" href="/templates/categories/registration-forms/"
                    >Browse event registration templates →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                      ></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">Nonprofits</h3>
                  <p class="fmstr-cmp-afg-who-uses__body">
                    Volunteer signups, donor intake, and grant applications. Generate compliance-ready forms from a
                    funding-requirement PDF in seconds.
                  </p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" href="/templates/categories/donation-forms/"
                    >Browse donation templates →</a
                  >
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
          <section class="fmstr-cmp-afg-api-mcp" aria-labelledby="fmstr-cmp-afg-api-mcp-title">
            <div class="fmstr-cmp-afg-api-mcp__container">
              <header class="fmstr-cmp-afg-api-mcp__header">
                <span class="fmstr-cmp-afg-api-mcp__eyebrow">For developers</span>
                <h2 id="fmstr-cmp-afg-api-mcp-title" class="fmstr-cmp-afg-api-mcp__title">
                  Your form data, ready for the AI you already use.
                </h2>
                <p class="fmstr-cmp-afg-api-mcp__intro">
                  Every Formester form ships with a REST API and an MCP server, so submissions don't stop at a CSV. Pipe
                  leads into your agent. Stream applications into your hiring copilot. Nobody else on this list ships
                  MCP.
                </p>
              </header>

              <div class="fmstr-cmp-afg-api-mcp__grid">
                <article class="fmstr-cmp-afg-api-mcp__card">
                  <span class="fmstr-cmp-afg-api-mcp__icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="6" cy="6" r="2.5"></circle>
                      <circle cx="18" cy="6" r="2.5"></circle>
                      <circle cx="12" cy="18" r="2.5"></circle>
                      <path d="M8 7l3 9M16 7l-3 9"></path>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-afg-api-mcp__badge">MCP server</span>
                  <h3 class="fmstr-cmp-afg-api-mcp__card-title">
                    Plug Formester into Claude, ChatGPT, or any MCP-compatible model.
                  </h3>
                  <div class="fmstr-cmp-afg-api-mcp__chips">
                    <span class="fmstr-cmp-afg-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Custom agents</span>
                  </div>
                  <p class="fmstr-cmp-afg-api-mcp__body">
                    Connect Formester to any MCP-compatible model and let it read your form submissions directly. Ask
                    Claude "which leads from this week's webinar form look highest-fit?", or have a custom agent score
                    job applications against the role brief and flag the top candidates for the recruiter.
                  </p>
                  <a class="fmstr-cmp-afg-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Read the MCP docs →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-api-mcp__card">
                  <span class="fmstr-cmp-afg-api-mcp__icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="16 18 22 12 16 6"></polyline>
                      <polyline points="8 6 2 12 8 18"></polyline>
                      <line x1="13" y1="4" x2="11" y2="20"></line>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-afg-api-mcp__badge fmstr-cmp-afg-api-mcp__badge--alt">REST API v2</span>
                  <h3 class="fmstr-cmp-afg-api-mcp__card-title">Or build directly on the REST API.</h3>
                  <div class="fmstr-cmp-afg-api-mcp__chips">
                    <span class="fmstr-cmp-afg-api-mcp__chip">Self-service token</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Business plan +</span>
                  </div>
                  <p class="fmstr-cmp-afg-api-mcp__body">
                    Pull form submissions into your data warehouse, push pre-filled form URLs back from your CRM, or
                    build a custom enrichment pipeline. Self-service token at app.formester.com/api in two clicks. No
                    support ticket, no waiting.
                  </p>
                  <a class="fmstr-cmp-afg-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Read the API docs →</a
                  >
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
          <section v-if="false" class="fmstr-cmp-afg-engine">
            <div class="fmstr-cmp-afg-engine__container">
              <div class="fmstr-cmp-afg-engine__header">
                <div class="fmstr-cmp-afg-engine__eyebrow">Under the hood</div>
                <h2 class="fmstr-cmp-afg-engine__h2">What powers the AI Form Generator</h2>
              </div>
              <p class="fmstr-cmp-afg-engine__body">
                The generator runs on Google Gemini. When you submit a prompt, a question list, or a PDF, the model maps
                your input against Formester's field library: it writes the questions, picks a field type for each one
                (short answer, multiple choice, rating scale, file upload), and wires conditional logic where the flow
                needs it. A typical form is ready in 30 seconds, and you can edit the result by hand or ask the AI to
                revise it. Your content is never used to train any model, ours or anyone else's.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-privacy-data-ownership" aria-labelledby="fmstr-cmp-privacy-data-ownership-heading">
            <div class="fmstr-cmp-privacy-data-ownership__container">
              <div class="fmstr-cmp-privacy-data-ownership__inner">
                <div class="fmstr-cmp-privacy-data-ownership__text">
                  <span class="fmstr-cmp-privacy-data-ownership__eyebrow">Privacy and data ownership</span>
                  <h2 id="fmstr-cmp-privacy-data-ownership-heading" class="fmstr-cmp-privacy-data-ownership__heading">
                    Your content is not used to train anyone's AI. Yours, ours, or theirs.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-ownership__body">
                    <p>
                      When you upload a PDF, paste a prompt, or generate a form, that content is used to generate your
                      form and nothing else. Per Section 4.4 of our DPA, Formester does not use Customer Data for
                      analytics, advertising, marketing, or product training. The Google Gemini integration we use to
                      power AI features inherits the same boundary.
                    </p>
                    <p>
                      Your form content is encrypted in transit and at rest, with encrypted backups and deletion on
                      request. Formester supports GDPR, UK GDPR, and CCPA compliance, and HIPAA with a signed BAA on the
                      Enterprise plan.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy-data-ownership__card">
                  <span class="fmstr-cmp-privacy-data-ownership__pill">What's in the DPA</span>
                  <blockquote class="fmstr-cmp-privacy-data-ownership__quote">
                    "Formester does not use Customer Data for analytics, advertising, marketing, or product training."
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-ownership__divider" />
                  <p class="fmstr-cmp-privacy-data-ownership__cite">
                    Section 4.4, Formester Data Processing Agreement.
                  </p>
                  <div class="fmstr-cmp-privacy-data-ownership__links">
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-afg-feat" aria-labelledby="fmstr-cmp-afg-feat-h2">
            <div class="fmstr-cmp-afg-feat__container">
              <div class="fmstr-cmp-afg-feat__header">
                <h2 class="fmstr-cmp-afg-feat__h2" id="fmstr-cmp-afg-feat-h2">What the AI handles for you</h2>
              </div>
              <div class="fmstr-cmp-afg-feat__grid">
                <div class="fmstr-cmp-afg-feat__card">
                  <div class="fmstr-cmp-afg-feat__icon" aria-hidden="true">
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
                      <path d="m3 17 2 2 4-4" />
                      <path d="m3 7 2 2 4-4" />
                      <path d="M13 6h8" />
                      <path d="M13 12h8" />
                      <path d="M13 18h8" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-afg-feat__title">AI Quiz Maker</h3>
                  <p class="fmstr-cmp-afg-feat__body">
                    Describe the topic and the AI writes the questions, picks the formats, and sets up auto-scoring. Add
                    pass marks, weighted points, or negative marking without touching a formula.
                  </p>
                  <a class="fmstr-cmp-afg-feat__link" href="/ai-quiz-maker/">Learn more &rarr;</a>
                </div>
                <div class="fmstr-cmp-afg-feat__card">
                  <div class="fmstr-cmp-afg-feat__icon" aria-hidden="true">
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
                      <line x1="6" x2="6" y1="3" y2="15" />
                      <circle cx="18" cy="6" r="3" />
                      <circle cx="6" cy="18" r="3" />
                      <path d="M18 9a9 9 0 0 1-9 9" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-afg-feat__title">AI Conditional Logic</h3>
                  <p class="fmstr-cmp-afg-feat__body">
                    Branching used to mean mapping every path by hand. On Personal and up, tell the AI "if they answer
                    no, skip to the end" and it wires the logic for you, so respondents only see questions that apply to
                    them.
                  </p>
                  <a class="fmstr-cmp-afg-feat__link" href="/build-conditional-logic-forms-with-ai/"
                    >Learn more &rarr;</a
                  >
                </div>
                <div class="fmstr-cmp-afg-feat__card">
                  <div class="fmstr-cmp-afg-feat__icon" aria-hidden="true">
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
                      <path d="m5 8 6 6" />
                      <path d="m4 14 6-6 2-3" />
                      <path d="M2 5h12" />
                      <path d="M7 2h1" />
                      <path d="m22 22-5-10-5 10" />
                      <path d="M14 18h6" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-afg-feat__title">AI Translation</h3>
                  <p class="fmstr-cmp-afg-feat__body">
                    Turn one form into 180+ languages in a click. The AI translates every field, you can hand-edit any
                    string afterward, and you maintain a single form instead of a copy per language.
                  </p>
                  <a class="fmstr-cmp-afg-feat__link" href="/ai-powered-multilingual-forms/">Learn more &rarr;</a>
                </div>
                <div class="fmstr-cmp-afg-feat__card">
                  <div class="fmstr-cmp-afg-feat__icon" aria-hidden="true">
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
                      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                      <path d="m9 15 2 2 4-4" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-afg-feat__title">AI Test Creator</h3>
                  <p class="fmstr-cmp-afg-feat__body">
                    Give it a subject and a difficulty in the prompt and it returns a scored test with questions,
                    options, and feedback. Add a timer and retake limits before you share it.
                  </p>
                  <a class="fmstr-cmp-afg-feat__link" href="/test-creator/">Learn more &rarr;</a>
                </div>
                <div class="fmstr-cmp-afg-feat__card">
                  <div class="fmstr-cmp-afg-feat__icon" aria-hidden="true">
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
                      <path d="M3 3v18h18" />
                      <path d="M18 17V9" />
                      <path d="M13 17V5" />
                      <path d="M8 17v-3" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-afg-feat__title">AI Survey Generator</h3>
                  <p class="fmstr-cmp-afg-feat__body">
                    State the decision you are trying to make and the AI drafts the survey that informs it: question
                    order, scale types, and an open-ended field where it earns its place.
                  </p>
                  <a class="fmstr-cmp-afg-feat__link" href="/ai-survey-generator/">Learn more &rarr;</a>
                </div>
                <div class="fmstr-cmp-afg-feat__card">
                  <div class="fmstr-cmp-afg-feat__icon" aria-hidden="true">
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
                      <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                      <path d="M22 12A10 10 0 0 0 12 2v10z" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-afg-feat__title">AI Poll Maker</h3>
                  <p class="fmstr-cmp-afg-feat__body">
                    Type the question you want settled and get a ready-to-share poll, with summary analytics on the
                    results.
                  </p>
                  <a class="fmstr-cmp-afg-feat__link" href="/poll-maker/">Learn more &rarr;</a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2 :heading="c13_title" :testimonials="c13_testimonials" class="page-component-item" />

    <CallToActionSection :ctaValue="c14_ctaValue" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools" aria-labelledby="fmstr-cmp-more-ai-tools-heading">
            <div class="fmstr-cmp-more-ai-tools__inner">
              <h2 id="fmstr-cmp-more-ai-tools-heading" class="fmstr-cmp-more-ai-tools__heading">
                More AI tools from Formester
              </h2>

              <div class="fmstr-cmp-more-ai-tools__grid">
                <a class="fmstr-cmp-more-ai-tools__card" href="https://formester.com/ai-quiz-maker/">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <path
                        d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.5a2.5 2.5 0 0 0-2 4 2.5 2.5 0 0 0 0 4 2.5 2.5 0 0 0 2 4v.5A2.5 2.5 0 0 0 9.5 20a2.5 2.5 0 0 0 2.5-2.5V4.5A2.5 2.5 0 0 0 9.5 2Z"
                      ></path>
                      <path
                        d="M14.5 2A2.5 2.5 0 0 1 17 4.5v.5a2.5 2.5 0 0 1 2 4 2.5 2.5 0 0 1 0 4 2.5 2.5 0 0 1-2 4v.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5V4.5A2.5 2.5 0 0 1 14.5 2Z"
                      ></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__title">AI Quiz Maker</h3>
                  <p class="fmstr-cmp-more-ai-tools__desc">Generate assessments with answer keys in seconds.</p>
                </a>

                <a class="fmstr-cmp-more-ai-tools__card" href="https://formester.com/ai-survey-generator/">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <line x1="3" y1="20" x2="21" y2="20"></line>
                      <rect x="5" y="11" width="3.5" height="9" rx="0.5"></rect>
                      <rect x="10.25" y="6" width="3.5" height="14" rx="0.5"></rect>
                      <rect x="15.5" y="13" width="3.5" height="7" rx="0.5"></rect>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__title">AI Survey Generator</h3>
                  <p class="fmstr-cmp-more-ai-tools__desc">Research-grade survey instruments from a brief.</p>
                </a>

                <a class="fmstr-cmp-more-ai-tools__card" href="https://formester.com/ai-powered-multilingual-forms/">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <path d="M3 12h18"></path>
                      <path d="M12 3a13.5 13.5 0 0 1 0 18"></path>
                      <path d="M12 3a13.5 13.5 0 0 0 0 18"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__title">AI Multilingual Forms</h3>
                  <p class="fmstr-cmp-more-ai-tools__desc">Auto-translate any form into 50+ languages.</p>
                </a>

                <a class="fmstr-cmp-more-ai-tools__card" href="https://formester.com/features/workflows/">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__title">Workflow Automation</h3>
                  <p class="fmstr-cmp-more-ai-tools__desc">Run AI, emails, and webhooks after every submission.</p>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection :title="c15_title" :faqList="c15_faqList" class="page-component-item" />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_description =
  'Describe the outcome, paste a URL, or upload a PDF or image. Formester generates an editable form in 30 seconds, then you can publish it and collect responses. Free includes unlimited forms and responses.'
const c0_title = [
  {
    id: 5963,
    text: 'Free ',
    highlight: false,
    color: '#000000',
    bold: false,
  },
  {
    id: 5962,
    text: 'AI Form Builder',
    highlight: true,
    color: '#000000',
    bold: false,
  },
  {
    id: 5961,
    text: ' — create, edit, and publish a form in 30 seconds',
    highlight: false,
    color: '#000000',
    bold: false,
  },
]
const c0_suggestions = [
  {
    id: 139,
    text: 'Create Job application form for a senior React developer with résumé upload, salary dropdown.',
    label: 'Job application form',
  },
  {
    id: 140,
    text: 'Create 5-question churn survey for B2B SaaS users who cancelled this month.',
    label: 'Churn survey',
  },
  {
    id: 141,
    text: 'Create Post-event feedback form with star ratings for each session and a "what should we cut" box.',
    label: 'Event feedback form',
  },
]
const c0_footerItems = [
  {
    id: 3588,
    text: `Trusted by ${TEAM_COUNT} teams`,
  },
  {
    id: 3589,
    text: 'Rated 4.7/5 on G2',
  },
  {
    id: 3591,
    text: 'Free forever',
  },
  {
    id: 3590,
    text: 'No credit card required',
  },
]

const c13_title = [
  {
    id: 5961,
    text: 'What teams are saying about Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c13_testimonials = [
  {
    id: 1,
    name: 'Shawn',
    position: 'Trustpilot reviewer · April 2026',
    comment:
      "The AI form builder makes things a breeze to set up and completed 75% of my build and then another 25% tweaking. Combined with the AI agent workflow automation after forms are submitted, it's one amazing package.",
  },
  {
    id: 2,
    name: 'Natasha',
    position: 'Trustpilot reviewer · June 2026',
    comment:
      'Figured out a creative solution for making my form look and function exactly as I intended. Very quick to respond too and so helpful!',
  },
  {
    id: 3,
    name: 'Heléne Jordaan',
    position: 'Trustpilot reviewer · August 2025',
    comment: "The free plan is the best out of all the options I've compared. The AI is also very helpful.",
  },
]
const c14_ctaValue = {
  id: 67,
  description:
    'Start with a generated form, make it yours, then publish it when it is ready. Free includes unlimited forms and responses.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: 'Need a form? Generate it now.',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,
      link: '#ai-form-builder',
      text: 'Generate a form',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}
const c15_title = [
  {
    id: 5960,
    text: 'FAQs',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c15_faqList = [
  {
    id: 3826,
    header: 'What is an AI Form Generator?',
    body: '<p>An AI form generator turns a plain-English description, a PDF, an image, or a block of text into a structured, fillable form. Instead of dragging fields onto a canvas, you describe the form you need ("a job application form for a frontend developer with resume upload and a LinkedIn field") and the AI builds the questions and picks the field types. On Personal and up, it can also write the conditional logic for you.</p>',
    body_markdown: null,
    list: [],
  },
  {
    id: 3833,
    header: 'How does the AI Form Generator work?',
    body: '<p>You give it an input: a written description, a list of questions you already have, or a PDF. The AI reads it, writes the fields, picks the right question type for each, and assembles a live form. From there you can edit any field, restyle the form, or ask the AI to make the changes for you. Most generations finish in 30 seconds.</p>',
    body_markdown: null,
    list: [],
  },
  {
    id: 3828,
    header: 'Is an AI form builder free?',
    body: '<p>Yes. No credit card at signup, and the free plan has no caps on forms or responses. Paid plans add custom branding, advanced conditional logic, and API access. See pricing for plan details.</p>',
    body_markdown: null,
    list: [],
  },
  {
    id: 3827,
    header: 'Can I edit a generated form?',
    body: '<p>Yes. You describe the form and the generator returns a working version, so there is nothing to learn before you start. Editing afterward is drag and drop, and if you would rather not touch the editor, you can tell the AI what to change instead.</p>',
    body_markdown: null,
    list: [],
  },
  {
    id: 3830,
    header: 'Can I customize the forms generated by the AI?',
    body: '<p>Yes. Every generated form opens in the standard editor, where you can add or remove fields, change layouts, apply your branding kit, and adjust the design down to custom CSS.</p>',
    body_markdown: null,
    list: [],
  },
  {
    id: 3829,
    header: 'Can ChatGPT make a form?',
    body: '<p>ChatGPT can draft form questions and field labels, but it cannot host a live, fillable form you can share with respondents, collect answers in, or connect to your CRM. An AI form generator like Formester does both halves. It generates the questions and deploys them as a live form at a shareable URL with a backend that stores responses.</p>',
    body_markdown: null,
    list: [],
  },
  {
    id: 3835,
    header: 'Can I turn a PDF, image, or URL into a form?',
    body: "<p>Yes. Upload a non-fillable PDF, for example a scanned tax form or a printable registration sheet, and Formester's AI detects the fields, recreates them as interactive inputs, and publishes the result as a fillable online form. No manual rebuilding.</p>",
    body_markdown: null,
    list: [],
  },
  {
    id: 3834,
    header: 'Which AI is best for creating forms?',
    body: '<p>Tools built specifically for AI form generation include Formester, Jotform, Fillout, Makeform, Weavely, and Typeform. General-purpose assistants like ChatGPT and Gemini can suggest form content but do not publish live forms. When choosing, look for free generation without sign-up, support for multiple input sources (prompt, PDF, image, URL), and a direct connection to your CRM and automation tools.</p>',
    body_markdown: null,
    list: [],
  },
  {
    id: 3831,
    header: 'Can AI fill out a form for me?',
    body: "<p>Formester's AI generates the form. Filling it out is a separate workflow. If your goal is to auto-populate a form from source data (for example, auto-filling a shipping address from a CRM record), you can connect Formester to your CRM via our integrations. For respondent-facing forms, the person completing the form enters their own answers.</p>",
    body_markdown: null,
    list: [],
  },
  {
    id: 3832,
    header: 'How much does the AI form generator cost?',
    body: '<p>Nothing to start. The free plan is $0 forever with unlimited forms and unlimited responses. Personal is $13 per month and removes Formester branding, Business is $49 per month and adds API access and PDF exports. No plan charges per form or per response.</p>',
    body_markdown: null,
    list: [],
  },
  {
    id: 3839,
    header: "How is Formester different from Jotform's AI form generator?",
    body: "<p>Both generate forms from a prompt. The difference shows up on the free tier: Jotform's free plan allows 5 forms and 100 submissions a month, while Formester's free plan has no caps on either. Jotform counters with a much larger template and integration catalog, which matters for complex enterprise workflows. If you are choosing on what you get without paying, Formester is the stronger option.</p>",
    body_markdown: null,
    list: [],
  },
  {
    id: 3836,
    header: 'What inputs can I use to generate a form?',
    body: '<p>A plain-English prompt, a list of questions you already have, a PDF, an image, or a public URL. PDFs can be designed documents or scans of paper forms; the AI reads the structure either way and rebuilds it as interactive fields.</p>',
    body_markdown: null,
    list: [],
  },
  {
    id: 3837,
    header: 'Does Formester train AI models on my form data?',
    body: "<p>No. Customer data is not used for analytics, advertising, or model training, whether ours or a third party's. That covers your prompts, your form content, and your respondents' submissions. Data is encrypted in transit and at rest, and Formester is GDPR, UK GDPR, and CCPA compliant.</p>",
    body_markdown: null,
    list: [],
  },
  {
    id: 3838,
    header: 'Do respondents need an account to fill out my form?',
    body: '<p>No. You share a link, a QR code, or an embed, and anyone can complete the form in their browser. Anonymous submissions are supported if you prefer not to collect identity at all.</p>',
    body_markdown: null,
    list: [],
  },
]

useLocalizedHead()

useHead({
  title: 'Free AI Form Builder & Generator | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/ai-form-generator/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-09-04T03:53:34Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: `Create a live form in 30 seconds from a prompt, PDF, image, or URL. Edit every field, publish it, and collect unlimited responses on the free plan. Trusted by ${TEAM_COUNT} teams.`,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Free AI Form Builder & Generator | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/ai-form-generator/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Free AI Form Builder & Generator | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: `Create a live form in 30 seconds from a prompt, PDF, image, or URL. Edit every field, publish it, and collect unlimited responses on the free plan. Trusted by ${TEAM_COUNT} teams.`,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester Logo',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/ai-form-generator/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Free AI Form Builder & Generator | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: `Create a live form in 30 seconds from a prompt, PDF, image, or URL. Edit every field, publish it, and collect unlimited responses on the free plan. Trusted by ${TEAM_COUNT} teams.`,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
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
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'ai form generator free online',
        'ai form generator',
        'ai form',
        'ai form builder',
        'ai form tool',
        'ai form fill assistance',
        'ai html form generator',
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
        email: 'support@formester.com',
        sameAs: [
          'https://www.linkedin.com/company/formester-inc/',
          'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
          'https://www.instagram.com/_formester_',
          'https://www.facebook.com/formester',
          'https://x.com/_Formester_',
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '49D, Jugsalai',
          addressCountry: 'IN',
          addressLocality: 'Jamshedpur',
        },
      },
      {
        '@id': 'https://formester.com/ai-form-generator/#webpage',
        url: 'https://formester.com/ai-form-generator/',
        name: 'Free AI Form Builder & Generator | Formester',
        '@type': 'WebPage',
        headline: 'Free AI Form Builder: create, edit, and publish a form in 30 seconds',
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': 'https://formester.com/ai-form-generator/#breadcrumb',
        },
        inLanguage: 'en-US',
        description: `Create a live form in 30 seconds from a prompt, PDF, image, or URL. Edit every field, publish it, and collect unlimited responses on the free plan. Trusted by ${TEAM_COUNT} teams.`,
        dateModified: '2026-09-04',
        datePublished: '2024-07-12',
        primaryImageOfPage: {
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
          '@type': 'ImageObject',
        },
      },
      {
        '@id': 'https://formester.com/ai-form-generator/#breadcrumb',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/',
            name: 'Home',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: 'https://formester.com/ai-form-generator/',
            name: 'AI Form Generator',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': 'https://formester.com/ai-form-generator/#software',
        url: 'https://formester.com/ai-form-generator/',
        name: 'Formester AI Form Generator',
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
          },
          {
            url: 'https://formester.com/pricing/',
            name: 'Business',
            '@type': 'Offer',
            price: '49',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description:
          "Formester's AI form builder turns a prompt, PDF, URL, or image into an editable, live form in 30 seconds. The Free plan includes unlimited forms and responses.",
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingCount: '450',
          ratingValue: '4.7',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': 'https://formester.com/ai-form-generator/#faq',
        '@type': 'FAQPage',
        mainEntity: [
          {
            name: 'What is an AI Form Generator?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'An AI form generator turns a plain-English description, a PDF, an image, or a block of text into a structured, fillable form. Instead of dragging fields onto a canvas, you describe the form you need ("a job application form for a frontend developer with resume upload and a LinkedIn field") and the AI builds the questions and picks the field types. On Personal and up, it can also write the conditional logic for you.',
              '@type': 'Answer',
            },
          },
          {
            name: 'How does the AI Form Generator work?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'You give it an input: a written description, a list of questions you already have, or a PDF. The AI reads it, writes the fields, picks the right question type for each, and assembles a live form. From there you can edit any field, restyle the form, or ask the AI to make the changes for you. Most generations finish in 30 seconds.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Is an AI form builder free?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. No credit card at signup, and the free plan has no caps on forms or responses. Paid plans add custom branding, advanced conditional logic, and API access. See pricing for plan details.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I edit a generated form?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. You describe the form and the generator returns a working version, so there is nothing to learn before you start. Editing afterward is drag and drop, and if you would rather not touch the editor, you can tell the AI what to change instead.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I customize the forms generated by the AI?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Every generated form opens in the standard editor, where you can add or remove fields, change layouts, apply your branding kit, and adjust the design down to custom CSS.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can ChatGPT make a form?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'ChatGPT can draft form questions and field labels, but it cannot host a live, fillable form you can share with respondents, collect answers in, or connect to your CRM. An AI form generator like Formester does both halves. It generates the questions and deploys them as a live form at a shareable URL with a backend that stores responses.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I turn a PDF, image, or URL into a form?',
            '@type': 'Question',
            acceptedAnswer: {
              text: "Yes. Upload a non-fillable PDF, for example a scanned tax form or a printable registration sheet, and Formester's AI detects the fields, recreates them as interactive inputs, and publishes the result as a fillable online form. No manual rebuilding.",
              '@type': 'Answer',
            },
          },
          {
            name: 'Which AI is best for creating forms?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Tools built specifically for AI form generation include Formester, Jotform, Fillout, Makeform, Weavely, and Typeform. General-purpose assistants like ChatGPT and Gemini can suggest form content but do not publish live forms. When choosing, look for free generation without sign-up, support for multiple input sources (prompt, PDF, image, URL), and a direct connection to your CRM and automation tools.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Can AI fill out a form for me?',
            '@type': 'Question',
            acceptedAnswer: {
              text: "Formester's AI generates the form. Filling it out is a separate workflow. If your goal is to auto-populate a form from source data (for example, auto-filling a shipping address from a CRM record), you can connect Formester to your CRM via our integrations. For respondent-facing forms, the person completing the form enters their own answers.",
              '@type': 'Answer',
            },
          },
          {
            name: 'How much does the AI form generator cost?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Nothing to start. The free plan is $0 forever with unlimited forms and unlimited responses. Personal is $13 per month and removes Formester branding, Business is $49 per month and adds API access and PDF exports. No plan charges per form or per response.',
              '@type': 'Answer',
            },
          },
          {
            name: "How is Formester different from Jotform's AI form generator?",
            '@type': 'Question',
            acceptedAnswer: {
              text: "Both generate forms from a prompt. The difference shows up on the free tier: Jotform's free plan allows 5 forms and 100 submissions a month, while Formester's free plan has no caps on either. Jotform counters with a much larger template and integration catalog, which matters for complex enterprise workflows. If you are choosing on what you get without paying, Formester is the stronger option.",
              '@type': 'Answer',
            },
          },
          {
            name: 'What inputs can I use to generate a form?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'A plain-English prompt, a list of questions you already have, a PDF, an image, or a public URL. PDFs can be designed documents or scans of paper forms; the AI reads the structure either way and rebuilds it as interactive fields.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Does Formester train AI models on my form data?',
            '@type': 'Question',
            acceptedAnswer: {
              text: "No. Customer data is not used for analytics, advertising, or model training, whether ours or a third party's. That covers your prompts, your form content, and your respondents' submissions. Data is encrypted in transit and at rest, and Formester is GDPR, UK GDPR, and CCPA compliant.",
              '@type': 'Answer',
            },
          },
          {
            name: 'Do respondents need an account to fill out my form?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'No. You share a link, a QR code, or an embed, and anyone can complete the form in their browser. Anonymous submissions are supported if you prefer not to collect identity at all.',
              '@type': 'Answer',
            },
          },
        ],
      },
      {
        '@id': 'https://formester.com/ai-form-generator/#howto-pdf',
        name: 'How to turn a PDF into a fillable form',
        step: [
          {
            name: 'Upload your PDF',
            text: 'Upload your PDF. It can be a designed document or a scan of a paper form.',
            '@type': 'HowToStep',
            position: 1,
          },
          {
            name: 'AI detects the fields',
            text: 'The AI detects the fields and recreates each one as an interactive input: text boxes, checkboxes, dropdowns.',
            '@type': 'HowToStep',
            position: 2,
          },
          {
            name: 'Publish',
            text: 'Publish. Respondents fill it out at a link, and submissions land in your dashboard instead of your inbox.',
            '@type': 'HowToStep',
            position: 3,
          },
        ],
        '@type': 'HowTo',
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
</style>

<!-- Shared with the translated copies (pages/ai-form-generator.<lang>.vue). -->
<style scoped src="../assets/css/pages/ai-form-generator.css"></style>
