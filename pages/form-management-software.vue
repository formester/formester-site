<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-fmg-hero3" aria-labelledby="fmstr-cmp-fmg-hero3-h1">
          <div class="fmstr-cmp-fmg-hero3__inner">
            <div class="fmstr-cmp-fmg-hero3__grid">
              <div class="fmstr-cmp-fmg-hero3__left">
                <div class="fmstr-cmp-fmg-hero3__badge">Try it now. No sign-up required.</div>
                <h1 class="fmstr-cmp-fmg-hero3__h1" id="fmstr-cmp-fmg-hero3-h1">
                  Form Management Software Your Team
                  <span class="fmstr-cmp-fmg-hero3__accent">Actually Wants to Use</span>
                </h1>
                <p class="fmstr-cmp-fmg-hero3__desc">
                  Centralize your form library, set team roles, route submissions with workflow rules, and expose
                  everything via REST API and MCP. Describe a form, paste a URL, or upload a paper PDF. The AI ships it
                  in seconds. Unlimited forms + responses on the free plan.
                </p>
                <div class="fmstr-cmp-fmg-hero3__ctas">
                  <a
                    href="https://app.formester.com/users/sign_up"
                    class="fmstr-cmp-fmg-hero3__btn fmstr-cmp-fmg-hero3__btn--primary"
                    >Start free</a
                  >
                  <a
                    href="https://formester.com/pricing/"
                    class="fmstr-cmp-fmg-hero3__btn fmstr-cmp-fmg-hero3__btn--ghost"
                    >See pricing</a
                  >
                </div>
                <div class="fmstr-cmp-fmg-hero3__meta">
                  <span>Trusted by {{ TEAM_COUNT }} teams</span>
                  <span class="fmstr-cmp-fmg-hero3__meta-dot"></span>
                  <span>Unlimited forms and responses</span>
                  <span class="fmstr-cmp-fmg-hero3__meta-dot"></span>
                  <span>REST API + MCP</span>
                </div>
              </div>

              <div class="fmstr-cmp-fmg-hero3__panel">
                <div class="fmstr-cmp-fmg-hero3__state fmstr-cmp-fmg-hero3__state--prompt">
                  <div class="fmstr-cmp-fmg-hero3__prompt-head">
                    <div class="fmstr-cmp-fmg-hero3__prompt-icon">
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
                        <path
                          d="m12 3-1.9 5.8a2 2 0 0 1-1.287 1.288L3 12l5.8 1.9a2 2 0 0 1 1.288 1.287L12 21l1.9-5.8a2 2 0 0 1 1.287-1.288L21 12l-5.8-1.9a2 2 0 0 1-1.288-1.287Z"
                        />
                      </svg>
                    </div>
                    <div class="fmstr-cmp-fmg-hero3__prompt-label">Describe the form your team needs</div>
                  </div>
                  <div class="fmstr-cmp-fmg-hero3__prompt-box">
                    <div class="fmstr-cmp-fmg-hero3__line fmstr-cmp-fmg-hero3__line--1">
                      <span class="fmstr-cmp-fmg-hero3__line-fill">IT request form with issue type, priority,</span
                      ><span class="fmstr-cmp-fmg-hero3__cursor--1"></span>
                    </div>
                    <div class="fmstr-cmp-fmg-hero3__line fmstr-cmp-fmg-hero3__line--2">
                      <span class="fmstr-cmp-fmg-hero3__line-fill">screenshot upload, and autoresponder.</span
                      ><span class="fmstr-cmp-fmg-hero3__cursor--2"></span>
                    </div>
                  </div>
                  <div class="fmstr-cmp-fmg-hero3__prompt-below">
                    <div class="fmstr-cmp-fmg-hero3__prompt-hint">Prompt, URL, or PDF upload</div>
                    <a class="fmstr-cmp-fmg-hero3__gen-btn" href="https://app.formester.com/users/sign_up">
                      <span class="fmstr-cmp-fmg-hero3__spinner" aria-hidden="true"></span>
                      <span>Generate my form</span>
                    </a>
                  </div>
                </div>

                <div class="fmstr-cmp-fmg-hero3__state fmstr-cmp-fmg-hero3__state--form">
                  <a class="fmstr-cmp-fmg-hero3__form-link" href="https://app.formester.com/users/sign_up">
                    <div class="fmstr-cmp-fmg-hero3__form-head">
                      <h3 class="fmstr-cmp-fmg-hero3__form-title">IT Request Form</h3>
                      <div class="fmstr-cmp-fmg-hero3__form-status">Generated</div>
                    </div>
                    <div class="fmstr-cmp-fmg-hero3__form-body">
                      <div class="fmstr-cmp-fmg-hero3__field fmstr-cmp-fmg-hero3__field--1">
                        <div class="fmstr-cmp-fmg-hero3__field-label">Requester</div>
                        <div class="fmstr-cmp-fmg-hero3__field-row">
                          <div class="fmstr-cmp-fmg-hero3__field-input">Full name</div>
                          <div class="fmstr-cmp-fmg-hero3__field-input">Work email</div>
                        </div>
                      </div>
                      <div class="fmstr-cmp-fmg-hero3__field fmstr-cmp-fmg-hero3__field--2">
                        <div class="fmstr-cmp-fmg-hero3__field-label">Department</div>
                        <div class="fmstr-cmp-fmg-hero3__field-input">Engineering, Marketing, Sales, HR...</div>
                      </div>
                      <div class="fmstr-cmp-fmg-hero3__field fmstr-cmp-fmg-hero3__field--3">
                        <div class="fmstr-cmp-fmg-hero3__field-label">Issue type + priority</div>
                        <div class="fmstr-cmp-fmg-hero3__field-row">
                          <div class="fmstr-cmp-fmg-hero3__field-input">Bug, Access, Setup...</div>
                          <div class="fmstr-cmp-fmg-hero3__field-input">Low / Medium / High</div>
                        </div>
                      </div>
                      <div class="fmstr-cmp-fmg-hero3__field fmstr-cmp-fmg-hero3__field--4">
                        <div class="fmstr-cmp-fmg-hero3__field-label">Describe the issue</div>
                        <div class="fmstr-cmp-fmg-hero3__field-textarea">
                          Steps to reproduce, expected vs actual behavior, any error messages...
                        </div>
                      </div>
                      <div class="fmstr-cmp-fmg-hero3__field fmstr-cmp-fmg-hero3__field--5">
                        <div class="fmstr-cmp-fmg-hero3__field-label">When did this start</div>
                        <div class="fmstr-cmp-fmg-hero3__field-input">MM / DD / YYYY</div>
                      </div>
                      <div class="fmstr-cmp-fmg-hero3__field fmstr-cmp-fmg-hero3__field--6">
                        <div class="fmstr-cmp-fmg-hero3__field-label">Attach screenshot or file</div>
                        <div class="fmstr-cmp-fmg-hero3__field-upload">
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
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" y1="3" x2="12" y2="15" />
                          </svg>
                          Drag a file or click to upload
                        </div>
                      </div>
                      <div class="fmstr-cmp-fmg-hero3__submit">Submit request</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-fmg-3ways" aria-labelledby="fmstr-cmp-fmg-3ways-h2">
            <div class="fmstr-cmp-fmg-3ways__container">
              <div class="fmstr-cmp-fmg-3ways__header">
                <div class="fmstr-cmp-fmg-3ways__eyebrow">How it works</div>
                <h2 class="fmstr-cmp-fmg-3ways__h2" id="fmstr-cmp-fmg-3ways-h2">
                  Three ways to build any form your team needs
                </h2>
                <p class="fmstr-cmp-fmg-3ways__sub">
                  From IT tickets to vendor NDAs to customer feedback. Every route ends in a shareable form that plugs
                  into your workflow and your stack.
                </p>
              </div>

              <div class="fmstr-cmp-fmg-3ways__grid">
                <div class="fmstr-cmp-fmg-3ways__card">
                  <div class="fmstr-cmp-fmg-3ways__icon" aria-hidden="true">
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
                  <h3 class="fmstr-cmp-fmg-3ways__title">Start from a template</h3>
                  <p class="fmstr-cmp-fmg-3ways__body">
                    Pick from 500+ templates: contact, intake, feedback, event registration, employee request, vendor
                    NDA, and more. Edit and publish in minutes.
                  </p>
                  <p class="fmstr-cmp-fmg-3ways__example">
                    Best when the shape is standard and you need something team-ready fast.
                  </p>
                </div>

                <div class="fmstr-cmp-fmg-3ways__card">
                  <div class="fmstr-cmp-fmg-3ways__icon" aria-hidden="true">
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
                  <h3 class="fmstr-cmp-fmg-3ways__title">Generate with AI</h3>
                  <p class="fmstr-cmp-fmg-3ways__body">
                    Prompt: "An IT request form that captures issue type, priority, affected department, and screenshot
                    upload with autoresponder." Or paste your own paragraph. The AI picks the field types, wires the
                    routing, and ships in 30 seconds.
                  </p>
                </div>

                <div class="fmstr-cmp-fmg-3ways__card">
                  <div class="fmstr-cmp-fmg-3ways__icon" aria-hidden="true">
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
                  <h3 class="fmstr-cmp-fmg-3ways__title">Digitize your paper PDF</h3>
                  <p class="fmstr-cmp-fmg-3ways__body">
                    Upload any paper form your team is currently emailing around. The AI reads the PDF, extracts every
                    field, and rebuilds it as a shareable web form ready for centralized management. Two clicks to
                    modernize a paper process.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TrustSeals
      label="Trusted by leading organisations"
      :showTrustBadges="false"
      :title="c2_title"
      :logos="c2_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-fmg-quality-control" aria-labelledby="fmstr-cmp-fmg-quality-control-heading">
          <div class="fmstr-cmp-fmg-quality-control__container">
            <div class="fmstr-cmp-fmg-quality-control__inner">
              <div class="fmstr-cmp-fmg-quality-control__text">
                <span class="fmstr-cmp-fmg-quality-control__eyebrow">Signature validity</span>
                <h2 id="fmstr-cmp-fmg-quality-control-heading" class="fmstr-cmp-fmg-quality-control__heading">
                  Every submission stays organized, auditable, and connected
                </h2>
                <div class="fmstr-cmp-fmg-quality-control__body">
                  <p>
                    A form submission that lives in a spreadsheet is a form submission you'll lose track of. Form
                    management software fixes that: centralized library, role-based access, workflow rules that route
                    submissions to the right owner, and an audit trail on every response.
                  </p>
                  <p>
                    Formester centralizes every form in Workspaces, gives you admin/editor/viewer roles, and stamps
                    every submission with IP, timestamp, user-agent, and submitter identity. Available as a CSV, JSON,
                    or PDF export on Business. GDPR, UK GDPR, and CCPA compliant.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-fmg-quality-control__card">
                <span class="fmstr-cmp-fmg-quality-control__pill">What gets captured on every submission</span>
                <h3 class="fmstr-cmp-fmg-quality-control__card-title">Five layers of proof, on by default</h3>
                <ul class="fmstr-cmp-fmg-quality-control__list">
                  <li class="fmstr-cmp-fmg-quality-control__item">
                    <svg
                      class="fmstr-cmp-fmg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-fmg-quality-control__item-text"
                      ><strong>Native e-signature</strong> drawn or typed, stored as a vector alongside the raw
                      signature image.</span
                    >
                  </li>
                  <li class="fmstr-cmp-fmg-quality-control__item">
                    <svg
                      class="fmstr-cmp-fmg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-fmg-quality-control__item-text"
                      ><strong>Signer identity</strong> captured alongside the signature: full name, email, and any
                      other fields you added.</span
                    >
                  </li>
                  <li class="fmstr-cmp-fmg-quality-control__item">
                    <svg
                      class="fmstr-cmp-fmg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-fmg-quality-control__item-text"
                      ><strong>Exact timestamp</strong> down to the second, in UTC, on every signature.</span
                    >
                  </li>
                  <li class="fmstr-cmp-fmg-quality-control__item">
                    <svg
                      class="fmstr-cmp-fmg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-fmg-quality-control__item-text"
                      ><strong>PDF export</strong> of every signed consent, on Business and above, so records can be
                      shared with legal, HR, or a client.</span
                    >
                  </li>
                  <li class="fmstr-cmp-fmg-quality-control__item">
                    <svg
                      class="fmstr-cmp-fmg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-fmg-quality-control__item-text"
                      ><strong>GDPR, UK GDPR, CCPA compliant</strong> storage. Encryption at rest and in transit. We
                      never share or train on your consent data (DPA §4.4).</span
                    >
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <SimpleStepsCreate
      description="Three-step setup that turns a scattered form situation into a managed platform in one afternoon."
      :title="c4_title"
      :itemList="c4_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-fmg-videos" aria-labelledby="fmstr-cmp-fmg-videos-h2">
          <div class="fmstr-cmp-fmg-videos__container">
            <div class="fmstr-cmp-fmg-videos__header">
              <div class="fmstr-cmp-fmg-videos__eyebrow">See it in action</div>
              <h2 class="fmstr-cmp-fmg-videos__h2" id="fmstr-cmp-fmg-videos-h2">
                Formester's form management platform, actually working
              </h2>
              <p class="fmstr-cmp-fmg-videos__sub">
                Real product screens. No mockups, no fake data. Every clip is from app.formester.com.
              </p>
            </div>
            <div class="fmstr-cmp-fmg-videos__grid">
              <div class="fmstr-cmp-fmg-videos__card">
                <div class="fmstr-cmp-fmg-videos__frame">
                  <img
                    class="fmstr-cmp-fmg-videos__media"
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/05_six_ways_20e599e04f.gif"
                    alt="Six ways to create a form"
                    loading="lazy"
                  />
                </div>
                <h3 class="fmstr-cmp-fmg-videos__title">Six ways to create a form</h3>
                <p class="fmstr-cmp-fmg-videos__body">
                  AI prompt, template, scratch, PDF import, backend form, or import from another platform. Pick the
                  shape that fits how you work.
                </p>
              </div>
              <div class="fmstr-cmp-fmg-videos__card">
                <div class="fmstr-cmp-fmg-videos__frame">
                  <img
                    class="fmstr-cmp-fmg-videos__media"
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/02_form_builder_d3fdc8cd3c.gif"
                    alt="Form builder with live design controls"
                    loading="lazy"
                  />
                </div>
                <h3 class="fmstr-cmp-fmg-videos__title">Form builder with live design controls</h3>
                <p class="fmstr-cmp-fmg-videos__body">
                  Drag and drop fields onto the canvas. Change theme, colors, and typography from the right panel. Every
                  change shows on the form in real time.
                </p>
              </div>
              <div class="fmstr-cmp-fmg-videos__card">
                <div class="fmstr-cmp-fmg-videos__frame">
                  <img
                    class="fmstr-cmp-fmg-videos__media"
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/03_template_library_504794b3be.gif"
                    alt="Ready-made template library"
                    loading="lazy"
                  />
                </div>
                <h3 class="fmstr-cmp-fmg-videos__title">Ready-made template library</h3>
                <p class="fmstr-cmp-fmg-videos__body">
                  Start from IT request, feedback, onboarding, vendor NDA, or any of 500+ templates. Search, filter,
                  publish in minutes.
                </p>
              </div>
              <div class="fmstr-cmp-fmg-videos__card">
                <div class="fmstr-cmp-fmg-videos__frame">
                  <img
                    class="fmstr-cmp-fmg-videos__media"
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/04_pdf_export_37e8c1bca4.gif"
                    alt="Form-to-PDF export"
                    loading="lazy"
                  />
                </div>
                <h3 class="fmstr-cmp-fmg-videos__title">Form-to-PDF export</h3>
                <p class="fmstr-cmp-fmg-videos__body">
                  Every submission renders to a downloadable PDF. Push to Google Drive, Slack, or any DMS via API and
                  webhooks.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-fmg-who-uses" aria-labelledby="fmstr-cmp-fmg-who-uses-heading">
          <div class="fmstr-cmp-fmg-who-uses__container">
            <header class="fmstr-cmp-fmg-who-uses__header">
              <h2 id="fmstr-cmp-fmg-who-uses-heading" class="fmstr-cmp-fmg-who-uses__heading">
                The form layer for every team in your company
              </h2>
              <p class="fmstr-cmp-fmg-who-uses__sub">
                HR, Ops, Finance, Support, Compliance, Product, Marketing. One platform, one form library, one
                integration per system.
              </p>
            </header>

            <div class="fmstr-cmp-fmg-who-uses__grid">
              <article class="fmstr-cmp-fmg-who-uses__card">
                <span class="fmstr-cmp-fmg-who-uses__icon" aria-hidden="true">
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
                    <path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z" />
                    <path d="M16 8a4 4 0 0 1 0 8" />
                    <path d="M19 5a8 8 0 0 1 0 14" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-fmg-who-uses__title">HR and People Ops</h3>
                <p class="fmstr-cmp-fmg-who-uses__body">
                  Onboarding, benefits enrolment, PTO requests, exit interviews. Route by department, hide fields by
                  role.
                </p>
              </article>

              <article class="fmstr-cmp-fmg-who-uses__card">
                <span class="fmstr-cmp-fmg-who-uses__icon" aria-hidden="true">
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
                    <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
                    <circle cx="9.5" cy="7" r="3.5" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-fmg-who-uses__title">Operations</h3>
                <p class="fmstr-cmp-fmg-who-uses__body">
                  Vendor intake, purchase requests, facility tickets, project intake. Rule-based routing to the right
                  owner.
                </p>
                <hr class="fmstr-cmp-fmg-who-uses__divider" />
                <a class="fmstr-cmp-fmg-who-uses__cta" href="/integrations/asana/#capabilities"
                  >Turn submissions into Asana tasks &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-fmg-who-uses__card">
                <span class="fmstr-cmp-fmg-who-uses__icon" aria-hidden="true">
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
                    <path d="M22 10 12 5 2 10l10 5 10-5z" />
                    <path d="M6 12v5c3 2 9 2 12 0v-5" />
                    <path d="M22 10v6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-fmg-who-uses__title">Finance</h3>
                <p class="fmstr-cmp-fmg-who-uses__body">
                  Expense claims, reimbursement requests, budget approvals, vendor payment setup. Threshold-based
                  approval routing to the right approver.
                </p>
                <hr class="fmstr-cmp-fmg-who-uses__divider" />
                <a class="fmstr-cmp-fmg-who-uses__cta" href="https://formester.com/ai-quiz-maker/"
                  >Generate Quizzes in Seconds &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-fmg-who-uses__card">
                <span class="fmstr-cmp-fmg-who-uses__icon" aria-hidden="true">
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
                    <circle cx="6" cy="6" r="3" />
                    <circle cx="18" cy="6" r="3" />
                    <circle cx="12" cy="18" r="3" />
                    <path d="M8.5 8 11 16M15.5 8 13 16" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-fmg-who-uses__title">Customer Support</h3>
                <p class="fmstr-cmp-fmg-who-uses__body">
                  Bug reports, feature requests, VIP escalations. Route by priority or customer tier to the right queue
                  with SLA rules.
                </p>
              </article>

              <article class="fmstr-cmp-fmg-who-uses__card">
                <span class="fmstr-cmp-fmg-who-uses__icon" aria-hidden="true">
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
                    <path d="M9 11a4 4 0 1 0-3-7" />
                    <path d="M5 21v-4a4 4 0 0 1 4-4h2" />
                    <path d="M16 11a4 4 0 1 1 3-7" />
                    <path d="M19 21v-4a4 4 0 0 0-4-4h-2" />
                    <circle cx="12" cy="14" r="1" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-fmg-who-uses__title">Researchers</h3>
                <p class="fmstr-cmp-fmg-who-uses__body">
                  Participant informed-consent for survey studies, user interviews, and product research. Capture the
                  signed consent alongside the study screener in one submission.
                </p>
                <hr class="fmstr-cmp-fmg-who-uses__divider" />
                <a class="fmstr-cmp-fmg-who-uses__cta" href="https://formester.com/ai-survey-generator/"
                  >Analyze Customer Feedback &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-fmg-who-uses__card">
                <span class="fmstr-cmp-fmg-who-uses__icon" aria-hidden="true">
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
                    <circle cx="11" cy="11" r="7" />
                    <path d="M21 21l-4.3-4.3" />
                    <path d="M11 8v6M8 11h6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-fmg-who-uses__title">Schools and colleges</h3>
                <p class="fmstr-cmp-fmg-who-uses__body">
                  Field trip permission slips, media release for student photos, athletics participation waivers,
                  technology use agreements. Parent name and student name captured on the same signed submission.
                </p>
                <hr class="fmstr-cmp-fmg-who-uses__divider" />
                <a class="fmstr-cmp-fmg-who-uses__cta" href="https://formester.com/ai-survey-generator/"
                  >Generate Surveys with AI in Seconds &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-fmg-who-uses__card">
                <span class="fmstr-cmp-fmg-who-uses__icon" aria-hidden="true">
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
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M8 3v4M16 3v4" />
                    <path d="M8 14h2M8 17h6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-fmg-who-uses__title">Event organizers</h3>
                <p class="fmstr-cmp-fmg-who-uses__body">
                  Liability waivers for attendees, photo and video release for the event coverage, allergen and dietary
                  consent for catered events, minor participation forms with parent signature.
                </p>
              </article>

              <article class="fmstr-cmp-fmg-who-uses__card">
                <span class="fmstr-cmp-fmg-who-uses__icon" aria-hidden="true">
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
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-fmg-who-uses__title">Nonprofits</h3>
                <p class="fmstr-cmp-fmg-who-uses__body">
                  Volunteer liability waivers, donor recognition consent for annual reports, program participation
                  acknowledgements. Free plan handles unlimited signed consents at $0.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-fmg-api-mcp" aria-labelledby="fmstr-cmp-fmg-api-mcp-title">
          <div class="fmstr-cmp-fmg-api-mcp__container">
            <header class="fmstr-cmp-fmg-api-mcp__header">
              <span class="fmstr-cmp-fmg-api-mcp__eyebrow">For developers</span>
              <h2 id="fmstr-cmp-fmg-api-mcp-title" class="fmstr-cmp-fmg-api-mcp__title">
                Your submissions, ready for the CRM you already use
              </h2>
              <p class="fmstr-cmp-fmg-api-mcp__intro">
                Every Formester form ships with a REST API and an MCP server, so submissions don't stop at a CSV. Pipe
                leads into your agent. Stream applications into your hiring copilot. Nobody else on this list ships MCP.
              </p>
            </header>

            <div class="fmstr-cmp-fmg-api-mcp__grid">
              <article class="fmstr-cmp-fmg-api-mcp__card">
                <span class="fmstr-cmp-fmg-api-mcp__icon" aria-hidden="true">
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
                    <circle cx="6" cy="6" r="2.5" />
                    <circle cx="18" cy="6" r="2.5" />
                    <circle cx="12" cy="18" r="2.5" />
                    <path d="M8 7l3 9M16 7l-3 9" />
                  </svg>
                </span>
                <span class="fmstr-cmp-fmg-api-mcp__badge">MCP server</span>
                <h3 class="fmstr-cmp-fmg-api-mcp__card-title">
                  Plug Formester into Claude, ChatGPT, or any MCP-compatible model
                </h3>
                <div class="fmstr-cmp-fmg-api-mcp__chips">
                  <span class="fmstr-cmp-fmg-api-mcp__chip">Claude</span>
                  <span class="fmstr-cmp-fmg-api-mcp__chip">ChatGPT</span>
                  <span class="fmstr-cmp-fmg-api-mcp__chip">Custom agents</span>
                </div>
                <p class="fmstr-cmp-fmg-api-mcp__body">
                  Connect Formester to any MCP-compatible model and let it read your signed consent records directly.
                  Ask Claude "which high-priority IT requests from this week are still open past their SLA?" or have a
                  custom agent flag any high-value sales lead submission that meets qualification criteria so your AE
                  gets paged immediately.
                </p>
                <a class="fmstr-cmp-fmg-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                  >Read the MCP docs &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-fmg-api-mcp__card">
                <span class="fmstr-cmp-fmg-api-mcp__icon" aria-hidden="true">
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
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                    <line x1="13" y1="4" x2="11" y2="20" />
                  </svg>
                </span>
                <span class="fmstr-cmp-fmg-api-mcp__badge fmstr-cmp-fmg-api-mcp__badge--alt">REST API v2</span>
                <h3 class="fmstr-cmp-fmg-api-mcp__card-title">Or build directly on the REST API</h3>
                <div class="fmstr-cmp-fmg-api-mcp__chips">
                  <span class="fmstr-cmp-fmg-api-mcp__chip">Self-service token</span>
                  <span class="fmstr-cmp-fmg-api-mcp__chip">Webhooks</span>
                  <span class="fmstr-cmp-fmg-api-mcp__chip">Business plan +</span>
                </div>
                <p class="fmstr-cmp-fmg-api-mcp__body">
                  Pull signed consent records into your CRM or data warehouse, log the timestamp to your compliance
                  system, or push pre-filled consent URLs back from Salesforce. Self-service token at
                  app.formester.com/api in two clicks. No support ticket, no waiting.
                </p>
                <a class="fmstr-cmp-fmg-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                  >Read the API docs &rarr;</a
                >
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section
          class="fmstr-cmp-fmg-privacy-data-ownership"
          aria-labelledby="fmstr-cmp-fmg-privacy-data-ownership-heading"
        >
          <div class="fmstr-cmp-fmg-privacy-data-ownership__container">
            <div class="fmstr-cmp-fmg-privacy-data-ownership__inner">
              <div class="fmstr-cmp-fmg-privacy-data-ownership__text">
                <span class="fmstr-cmp-fmg-privacy-data-ownership__eyebrow">Privacy and data ownership</span>
                <h2
                  id="fmstr-cmp-fmg-privacy-data-ownership-heading"
                  class="fmstr-cmp-fmg-privacy-data-ownership__heading"
                >
                  Your consent records belong to you. We don't train on them
                </h2>
                <div class="fmstr-cmp-fmg-privacy-data-ownership__body">
                  <p>
                    When you upload a PDF, paste a prompt, or generate a form, that content is used to generate your
                    form and nothing else. Per Section 4.4 of our DPA, Formester does not use Customer Data for
                    analytics, advertising, marketing, or product training. The Google Gemini integration we use to
                    power AI features inherits the same boundary.
                  </p>
                  <p>
                    Encrypted in transit and at rest, hosted on Heroku and AWS, automated encrypted backups with a
                    90-day retention, and full data deletion on request. We are GDPR, UK GDPR, and CCPA compliant. We
                    are not SOC 2 or ISO 27001 certified yet, and we will tell you so directly rather than dance around
                    it.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-fmg-privacy-data-ownership__card">
                <span class="fmstr-cmp-fmg-privacy-data-ownership__pill">What's in the DPA</span>
                <blockquote class="fmstr-cmp-fmg-privacy-data-ownership__quote">
                  "Formester does not use Customer Data for analytics, advertising, marketing, or product training."
                </blockquote>
                <hr class="fmstr-cmp-fmg-privacy-data-ownership__divider" />
                <p class="fmstr-cmp-fmg-privacy-data-ownership__cite">
                  Section 4.4, Formester Data Processing Agreement.
                </p>
                <div class="fmstr-cmp-fmg-privacy-data-ownership__links">
                  <a href="https://formester.com/dpa/">Read the DPA →</a>
                  <a href="https://formester.com/security/">Security overview →</a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-fmg-feat" aria-labelledby="fmstr-cmp-fmg-feat-h2">
          <div class="fmstr-cmp-fmg-feat__container">
            <div class="fmstr-cmp-fmg-feat__header">
              <h2 class="fmstr-cmp-fmg-feat__h2" id="fmstr-cmp-fmg-feat-h2">Unlock the full power of Formester</h2>
              <p class="fmstr-cmp-fmg-feat__sub">
                The features that make Formester the practical form management platform for growing teams.
              </p>
            </div>
            <div class="fmstr-cmp-fmg-feat__grid">
              <div class="fmstr-cmp-fmg-feat__card">
                <div class="fmstr-cmp-fmg-feat__icon" aria-hidden="true">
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
                    <path d="M2 17v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                    <circle cx="8" cy="7" r="4" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    <path d="M22 17v-2a4 4 0 0 0-3-3.87" />
                  </svg>
                </div>
                <h3 class="fmstr-cmp-fmg-feat__title">Workspaces and team seats</h3>
                <p class="fmstr-cmp-fmg-feat__body">
                  Group forms by department. 25 team members on Business, unlimited on Enterprise. Admin, editor, viewer
                  roles built in.
                </p>
              </div>
              <div class="fmstr-cmp-fmg-feat__card">
                <div class="fmstr-cmp-fmg-feat__icon" aria-hidden="true">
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
                    <circle cx="6" cy="6" r="2.5" />
                    <circle cx="18" cy="6" r="2.5" />
                    <circle cx="12" cy="18" r="2.5" />
                    <path d="M7.5 7.5 11 16" />
                    <path d="M16.5 7.5 13 16" />
                  </svg>
                </div>
                <h3 class="fmstr-cmp-fmg-feat__title">Workflow rules and routing</h3>
                <p class="fmstr-cmp-fmg-feat__body">
                  Route submissions by field value: high-priority requests to the on-call, sales leads to the AE,
                  expense claims to the right approver.
                </p>
              </div>
              <div class="fmstr-cmp-fmg-feat__card">
                <div class="fmstr-cmp-fmg-feat__icon" aria-hidden="true">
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
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                    <polyline points="14 2 14 8 20 8" />
                    <path d="M12 18v-6" />
                    <path d="m9 15 3 3 3-3" />
                  </svg>
                </div>
                <h3 class="fmstr-cmp-fmg-feat__title">PDF export and submission storage</h3>
                <p class="fmstr-cmp-fmg-feat__body">
                  Every submission stored, exportable as CSV, JSON, or PDF. 50 GB file storage on Business, custom on
                  Enterprise.
                </p>
              </div>
              <div class="fmstr-cmp-fmg-feat__card">
                <div class="fmstr-cmp-fmg-feat__icon" aria-hidden="true">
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
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <h3 class="fmstr-cmp-fmg-feat__title">Native REST API and MCP</h3>
                <p class="fmstr-cmp-fmg-feat__body">
                  Full CRUD API for forms, submissions, and webhooks. MCP server for Claude Desktop, Cursor, and other
                  AI clients.
                </p>
              </div>
              <div class="fmstr-cmp-fmg-feat__card">
                <div class="fmstr-cmp-fmg-feat__icon" aria-hidden="true">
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
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18" />
                    <path d="M12 3a13.5 13.5 0 0 1 0 18" />
                    <path d="M12 3a13.5 13.5 0 0 0 0 18" />
                  </svg>
                </div>
                <h3 class="fmstr-cmp-fmg-feat__title">Form translations</h3>
                <p class="fmstr-cmp-fmg-feat__body">
                  Multi-language forms with a single source-of-truth. Ship the same form in English, Spanish, French, or
                  any language your team needs.
                </p>
              </div>
              <div class="fmstr-cmp-fmg-feat__card">
                <div class="fmstr-cmp-fmg-feat__icon" aria-hidden="true">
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
                    <path d="M9 3H5a2 2 0 0 0-2 2v4" />
                    <path d="M15 3h4a2 2 0 0 1 2 2v4" />
                    <path d="M9 21H5a2 2 0 0 1-2-2v-4" />
                    <path d="M15 21h4a2 2 0 0 0 2-2v-4" />
                    <path d="M9 9v6h6V9z" />
                  </svg>
                </div>
                <h3 class="fmstr-cmp-fmg-feat__title">Integrations</h3>
                <p class="fmstr-cmp-fmg-feat__body">
                  Native: Google Drive, Sheets, Slack, Stripe, PayPal, HubSpot, Salesforce, Zapier (500+ apps). Webhooks
                  for anything custom.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <TestimonialWall
      description="Reviews from G2, Trustpilot, Product Hunt, and Capterra."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c10_title"
      :pickedReviews="c10_pickedReviews"
      :excludedReviews="c10_excludedReviews"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="c11_ctaValue" class="page-component-item" />

    <FaqSection description="" centered :title="c12_title" :faqList="c12_faqList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-fmg-more-tools" aria-labelledby="fmstr-cmp-fmg-more-tools-heading">
          <div class="fmstr-cmp-fmg-more-tools__inner">
            <h2 class="fmstr-cmp-fmg-more-tools__heading" id="fmstr-cmp-fmg-more-tools-heading">
              More from Formester worth a look
            </h2>
            <div class="fmstr-cmp-fmg-more-tools__grid">
              <a class="fmstr-cmp-fmg-more-tools__card" href="https://formester.com/consent-form-generator/"
                ><span class="fmstr-cmp-fmg-more-tools__icon" aria-hidden="true"
                  ><svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M9 12l2 2 4-4" />
                    <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9Z" /></svg
                ></span>
                <h3 class="fmstr-cmp-fmg-more-tools__title">Consent Form Generator</h3>
                <p class="fmstr-cmp-fmg-more-tools__desc">Legally valid consent forms with e-signature.</p></a
              ><a class="fmstr-cmp-fmg-more-tools__card" href="https://formester.com/contact-form-generator/"
                ><span class="fmstr-cmp-fmg-more-tools__icon" aria-hidden="true"
                  ><svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z" />
                    <polyline points="22,6 12,13 2,6" /></svg
                ></span>
                <h3 class="fmstr-cmp-fmg-more-tools__title">Contact Form Generator</h3>
                <p class="fmstr-cmp-fmg-more-tools__desc">Free contact forms with AI generation.</p></a
              ><a class="fmstr-cmp-fmg-more-tools__card" href="https://formester.com/ai-form-generator/"
                ><span class="fmstr-cmp-fmg-more-tools__icon" aria-hidden="true"
                  ><svg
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
                      d="m12 3-1.9 5.8a2 2 0 0 1-1.287 1.288L3 12l5.8 1.9a2 2 0 0 1 1.288 1.287L12 21l1.9-5.8a2 2 0 0 1 1.287-1.288L21 12l-5.8-1.9a2 2 0 0 1-1.288-1.287Z"
                    /></svg
                ></span>
                <h3 class="fmstr-cmp-fmg-more-tools__title">AI Form Generator</h3>
                <p class="fmstr-cmp-fmg-more-tools__desc">Type a prompt, get a form in 30 seconds.</p></a
              ><a class="fmstr-cmp-fmg-more-tools__card" href="https://formester.com/templates/job-application-form/"
                ><span class="fmstr-cmp-fmg-more-tools__icon" aria-hidden="true"
                  ><svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="9" y1="13" x2="15" y2="13" />
                    <line x1="9" y1="17" x2="15" y2="17" /></svg
                ></span>
                <h3 class="fmstr-cmp-fmg-more-tools__title">Job Application Form Template</h3>
                <p class="fmstr-cmp-fmg-more-tools__desc">Free hiring form with scoring built in.</p></a
              >
            </div>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SimpleStepsCreate from '@/components/features/SimpleStepsCreate.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c2_title = []
const c2_logos = []
const c4_title = [
  {
    id: 5928,
    text: 'How teams manage forms with ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5929,
    text: 'Formester',
    highlight: true,
    color: '#6434D0',
    bold: true,
  },
]
const c4_itemList = [
  {
    id: 2989,
    title: 'Centralize your form library in a Workspace',
    description:
      'Import existing forms (from Google Forms, Typeform, Jotform, or paper PDFs) into a single Workspace. Organize by department, project, or use case.',
    description_markdown: null,
    icon: null,
    cardImage: null,
  },
  {
    id: 2990,
    title: 'Set team roles and workflow rules',
    description:
      'Invite team members with admin, editor, or viewer roles. Set workflow rules: route submissions by field value, notify the right owner, escalate by threshold, tag by source.',
    description_markdown: null,
    icon: null,
    cardImage: null,
  },
  {
    id: 2991,
    title: 'Route submissions via API, webhook, or integration',
    description:
      'Push every submission to Slack, Zapier, your CRM, your ticket system, or your database via REST API. MCP server lets AI agents author and query forms directly.',
    description_markdown: null,
    icon: null,
    cardImage: null,
  },
]
const c10_title = [
  {
    id: 5930,
    text: 'What our users say',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c10_pickedReviews = []
const c10_excludedReviews = []
const c11_ctaValue = {
  id: 67,
  description: 'Get access to advanced AI, unlimited forms & more. See pricing for more details.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: 'Ready to build your perfect form?',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,
      link: 'https://app.formester.com/users/sign_up',
      text: 'Get Started–It’s Free!',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}
const c12_title = [
  {
    id: 5931,
    text: 'FAQs',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c12_faqList = [
  {
    id: 3739,
    header: 'What makes Formester form management software different from a form builder?',
    body: 'Form builders focus on making one form. Form management software focuses on operating a library of forms at scale: multiple team members, role-based access, workflow rules, submission routing, centralized reporting, API access. Formester ships both: the builder for creating forms and the management layer (Workspaces, roles, rules, API) for running them at team scale.',
    body_markdown:
      'Form builders focus on making one form. Form management software focuses on operating a library of forms at scale: multiple team members, role-based access, workflow rules, submission routing, centralized reporting, API access. Formester ships both: the builder for creating forms and the management layer (Workspaces, roles, rules, API) for running them at team scale.',
    list: [],
  },
  {
    id: 3733,
    header: 'How does Formester compare to Formstack for form management?',
    body: 'Formstack Forms costs $83 a month billed yearly, or $99 paid monthly, for 1 builder user, 25 forms and 1,000 submissions per form. Formstack Suite, the plan with approvals and documents, costs $250 a month billed yearly, or $299 paid monthly, for 3 builder users. Formester Business costs $45 a month billed yearly, or $49 paid monthly, for 25 team members, with unlimited forms and responses, workflow rules, and API access. Both offer HIPAA compliance: Formstack as a paid add-on, and Formester on the Enterprise plan with a signed BAA. Formstack Forms is also PCI compliant, so pick Formstack if you need that.',
    body_markdown:
      'Formstack Forms costs $83 a month billed yearly, or $99 paid monthly, for 1 builder user, 25 forms and 1,000 submissions per form. Formstack Suite, the plan with approvals and documents, costs $250 a month billed yearly, or $299 paid monthly, for 3 builder users. Formester Business costs $45 a month billed yearly, or $49 paid monthly, for 25 team members, with unlimited forms and responses, workflow rules, and API access. Both offer HIPAA compliance: Formstack as a paid add-on, and Formester on the Enterprise plan with a signed BAA. Formstack Forms is also PCI compliant, so pick Formstack if you need that.',
    list: [],
  },
  {
    id: 3734,
    header: 'Is there a free plan?',
    body: "Yes. Formester's free plan has unlimited forms and unlimited responses. No trial. No credit card. Native payment collection, AI form generator, custom email notifications, basic conditional logic, quiz auto-scoring, and drop-off analytics all included on free. Paid plans (Personal $13/mo, Business $49/mo) unlock branding removal, advanced conditional logic, API access, team seats, and PDF export.",
    body_markdown:
      "Yes. Formester's free plan has unlimited forms and unlimited responses. No trial. No credit card. Native payment collection, AI form generator, custom email notifications, basic conditional logic, quiz auto-scoring, and drop-off analytics all included on free. Paid plans (Personal $13/mo, Business $49/mo) unlock branding removal, advanced conditional logic, API access, team seats, and PDF export.",
    list: [],
  },
  {
    id: 3737,
    header: 'Can I self-host Formester?',
    body: "Not today. Formester is hosted only. If self-hosting is a hard requirement (data sovereignty, air-gapped networks), Form.io ships a self-hostable version. Formester's hosted infrastructure is on AWS with GDPR-compliant regional hosting available.",
    body_markdown:
      "Not today. Formester is hosted only. If self-hosting is a hard requirement (data sovereignty, air-gapped networks), Form.io ships a self-hostable version. Formester's hosted infrastructure is on AWS with GDPR-compliant regional hosting available.",
    list: [],
  },
  {
    id: 3735,
    header: "How does Formester's MCP server work?",
    body: "Point Claude Desktop, Cursor, or any MCP-compatible AI client at Formester's MCP server URL. The AI can then create forms, list forms, fetch submissions, and update forms using your Formester API credentials. Same permissions as your account. Ideal for teams that want to author forms from a chat interface.",
    body_markdown:
      "Point Claude Desktop, Cursor, or any MCP-compatible AI client at Formester's MCP server URL. The AI can then create forms, list forms, fetch submissions, and update forms using your Formester API credentials. Same permissions as your account. Ideal for teams that want to author forms from a chat interface.",
    list: [],
  },
  {
    id: 3738,
    header: 'What about workflow automations?',
    body: 'Formester ships native rules: route submissions by field value, tag by source, notify the right owner, escalate by threshold. For deeper workflows (multi-step approvals, external system triggers, complex branching), use the native Zapier integration (500+ apps) or webhooks.',
    body_markdown:
      'Formester ships native rules: route submissions by field value, tag by source, notify the right owner, escalate by threshold. For deeper workflows (multi-step approvals, external system triggers, complex branching), use the native Zapier integration (500+ apps) or webhooks.',
    list: [],
  },
  {
    id: 3736,
    header: 'Is Formester SOC 2, ISO 27001, or HIPAA certified?',
    body: "Not SOC 2 or ISO 27001 yet. Formester is GDPR, UK GDPR, and CCPA compliant, and supports HIPAA with a signed Business Associate Agreement (BAA) on the Enterprise plan. If SOC 2 Type II or ISO 27001 is a procurement requirement, use Formstack Enterprise or Jotform Enterprise. Formester's certifications roadmap is not public today.",
    body_markdown:
      "Not SOC 2 or ISO 27001 yet. Formester is GDPR, UK GDPR, and CCPA compliant, and supports HIPAA with a signed Business Associate Agreement (BAA) on the Enterprise plan. If SOC 2 Type II or ISO 27001 is a procurement requirement, use Formstack Enterprise or Jotform Enterprise. Formester's certifications roadmap is not public today.",
    list: [],
  },
  {
    id: 3740,
    header: 'Can I migrate from Jotform or Google Forms?',
    body: 'Yes. Export existing forms and responses as CSV from Jotform or Google Forms. In Formester, either paste the question list into the AI generator to rebuild the form structure, or import responses directly. Most single-form migrations finish in under 30 minutes.',
    body_markdown:
      'Yes. Export existing forms and responses as CSV from Jotform or Google Forms. In Formester, either paste the question list into the AI generator to rebuild the form structure, or import responses directly. Most single-form migrations finish in under 30 minutes.',
    list: [],
  },
  {
    id: 3741,
    header: 'What integrations ship natively?',
    body: 'Google Drive, Google Sheets, Slack, Stripe, PayPal, HubSpot, Salesforce, and Zapier (500+ downstream apps). REST API v2 and webhooks for anything custom. MCP server for AI agents.',
    body_markdown:
      'Google Drive, Google Sheets, Slack, Stripe, PayPal, HubSpot, Salesforce, and Zapier (500+ downstream apps). REST API v2 and webhooks for anything custom. MCP server for AI agents.',
    list: [],
  },
]

useHead({
  title: 'Form Management Software: Centralized, Team-First | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/form-management-software/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-12-29T00:00:00.000Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Centralize forms across teams, set roles + workflow rules, native API + MCP, PDF export, unlimited free plan. Enterprise form management platform.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Form Management Software: Centralized, Team-First | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/form-management-software/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Form Management Software: Centralized, Team-First | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Centralize forms across teams, set roles + workflow rules, native API + MCP, PDF export, unlimited free plan. Enterprise form management platform.',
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
      content: 'https://formester.com/form-management-software/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Form Management Software: Centralized, Team-First | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Centralize forms across teams, set roles + workflow rules, native API + MCP, PDF export, unlimited free plan. Enterprise form management platform.',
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
        'form management software',
        'online form management software',
        'enterprise form management software',
        'form management platform',
        'form management system',
        'centralized form management',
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
        logo: {
          url: 'https://formester.com/logo.png',
          '@type': 'ImageObject',
        },
        name: 'Formester',
        '@type': 'Organization',
      },
      {
        '@id': 'https://formester.com/form-management-software/#webpage',
        url: 'https://formester.com/form-management-software/',
        name: 'Form Management Software: Centralized, Team-First | Formester',
        '@type': 'WebPage',
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': 'https://formester.com/form-management-software/#breadcrumb',
        },
        inLanguage: 'en-US',
        description:
          'Centralize forms across teams, set roles + workflow rules, native API + MCP, PDF export, unlimited free plan. Enterprise form management platform.',
        dateModified: '2026-12-29',
        datePublished: '2026-08-05',
      },
      {
        '@id': 'https://formester.com/form-management-software/#breadcrumb',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/',
            name: 'Home',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: 'https://formester.com/form-management-software/',
            name: 'Form Management Software',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': 'https://formester.com/form-management-software/#faq',
        '@type': 'FAQPage',
        mainEntity: [
          {
            name: 'What makes Formester form management software different from a form builder?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Form builders focus on making one form. Form management software focuses on operating a library of forms at scale: multiple team members, role-based access, workflow rules, submission routing, centralized reporting, API access. Formester ships both: the builder for creating forms and the management layer (Workspaces, roles, rules, API) for running them at team scale.',
              '@type': 'Answer',
            },
          },
          {
            name: 'How does Formester compare to Formstack for form management?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Formstack Forms costs $83 a month billed yearly, or $99 paid monthly, for 1 builder user, 25 forms and 1,000 submissions per form. Formstack Suite, the plan with approvals and documents, costs $250 a month billed yearly, or $299 paid monthly, for 3 builder users. Formester Business costs $45 a month billed yearly, or $49 paid monthly, for 25 team members, with unlimited forms and responses, workflow rules, and API access. Both offer HIPAA compliance: Formstack as a paid add-on, and Formester on the Enterprise plan with a signed BAA. Formstack Forms is also PCI compliant, so pick Formstack if you need that.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Is there a free plan?',
            '@type': 'Question',
            acceptedAnswer: {
              text: "Yes. Formester's free plan has unlimited forms and unlimited responses. No trial. No credit card. Native payment collection, AI form generator, custom email notifications, basic conditional logic, quiz auto-scoring, and drop-off analytics all included on free. Paid plans (Personal $13/mo, Business $49/mo) unlock branding removal, advanced conditional logic, API access, team seats, and PDF export.",
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I self-host Formester?',
            '@type': 'Question',
            acceptedAnswer: {
              text: "Not today. Formester is hosted only. If self-hosting is a hard requirement (data sovereignty, air-gapped networks), Form.io ships a self-hostable version. Formester's hosted infrastructure is on AWS with GDPR-compliant regional hosting available.",
              '@type': 'Answer',
            },
          },
          {
            name: "How does Formester's MCP server work?",
            '@type': 'Question',
            acceptedAnswer: {
              text: "Point Claude Desktop, Cursor, or any MCP-compatible AI client at Formester's MCP server URL. The AI can then create forms, list forms, fetch submissions, and update forms using your Formester API credentials. Same permissions as your account. Ideal for teams that want to author forms from a chat interface.",
              '@type': 'Answer',
            },
          },
          {
            name: 'What about workflow automations?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Formester ships native rules: route submissions by field value, tag by source, notify the right owner, escalate by threshold. For deeper workflows (multi-step approvals, external system triggers, complex branching), use the native Zapier integration (500+ apps) or webhooks.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Is Formester SOC 2, ISO 27001, or HIPAA certified?',
            '@type': 'Question',
            acceptedAnswer: {
              text: "Not SOC 2 or ISO 27001 yet. Formester is GDPR, UK GDPR, and CCPA compliant, and supports HIPAA with a signed Business Associate Agreement (BAA) on the Enterprise plan. If SOC 2 Type II or ISO 27001 is a procurement requirement, use Formstack Enterprise or Jotform Enterprise. Formester's certifications roadmap is not public today.",
              '@type': 'Answer',
            },
          },
          {
            name: 'Can I migrate from Jotform or Google Forms?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Yes. Export existing forms and responses as CSV from Jotform or Google Forms. In Formester, either paste the question list into the AI generator to rebuild the form structure, or import responses directly. Most single-form migrations finish in under 30 minutes.',
              '@type': 'Answer',
            },
          },
          {
            name: 'What integrations ship natively?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Google Drive, Google Sheets, Slack, Stripe, PayPal, HubSpot, Salesforce, and Zapier (500+ downstream apps). REST API v2 and webhooks for anything custom. MCP server for AI agents.',
              '@type': 'Answer',
            },
          },
        ],
      },
      {
        '@id': 'https://formester.com/#software',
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
            price: '13',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingCount: '11',
          ratingValue: '4.7',
        },
        operatingSystem: 'Web, iOS, Android',
        applicationCategory: 'BusinessApplication',
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
.fmstr-cmp-fmg-hero3 {
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-100: #f4ebff;
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-border: #eaecf0;
  --c-tint: #f7f3ff;
  background: radial-gradient(60% 70% at 50% 0%, #f7f3ff 0%, #ffffff 70%);
  padding: 120px 24px 72px;
  font-family: inherit;
  color: var(--c-fg-1);
  overflow-x: hidden;
}
.fmstr-cmp-fmg-hero3 *,
.fmstr-cmp-fmg-hero3 *::before,
.fmstr-cmp-fmg-hero3 *::after {
  box-sizing: border-box;
}
.fmstr-cmp-fmg-hero3__inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
}
.fmstr-cmp-fmg-hero3__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}

.fmstr-cmp-fmg-hero3__badge {
  display: inline-block;
  padding: 6px 14px;
  background: var(--c-violet-100);
  color: var(--c-violet-600);
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 20px;
}
.fmstr-cmp-fmg-hero3__h1 {
  font-size: clamp(28px, 3.4vw, 44px);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.02em;
  margin: 0 0 18px;
  color: var(--c-fg-1);
}
.fmstr-cmp-fmg-hero3__accent {
  color: var(--c-violet-600);
}
.fmstr-cmp-fmg-hero3__desc {
  font-size: 17px;
  line-height: 1.6;
  color: var(--c-fg-2);
  margin: 0 0 28px;
}
.fmstr-cmp-fmg-hero3__ctas {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}
.fmstr-cmp-fmg-hero3__btn {
  display: inline-flex;
  align-items: center;
  padding: 12px 24px;
  border-radius: 9999px;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none !important;
  transition: all 0.15s ease;
}
.fmstr-cmp-fmg-hero3__btn--primary {
  background: var(--c-violet-500);
  color: #ffffff !important;
  box-shadow: 0 4px 14px rgba(105, 65, 198, 0.22);
}
.fmstr-cmp-fmg-hero3__btn--primary:hover {
  background: var(--c-violet-600);
  color: #ffffff !important;
}
.fmstr-cmp-fmg-hero3__btn--ghost {
  background: transparent;
  color: var(--c-violet-600) !important;
  border: 1px solid var(--c-violet-600);
}
.fmstr-cmp-fmg-hero3__btn--ghost:hover {
  background: var(--c-violet-100);
  color: var(--c-violet-600) !important;
}
.fmstr-cmp-fmg-hero3__meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: var(--c-fg-3);
  flex-wrap: wrap;
}
.fmstr-cmp-fmg-hero3__meta-dot {
  width: 4px;
  height: 4px;
  background: #cbd5e1;
  border-radius: 50%;
}

.fmstr-cmp-fmg-hero3__panel {
  position: relative;
  min-height: 500px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 20px;
  box-shadow: 0 12px 32px rgba(105, 65, 198, 0.1);
  overflow: hidden;
}
.fmstr-cmp-fmg-hero3__state {
  position: absolute;
  inset: 0;
  padding: 24px;
  display: flex;
  flex-direction: column;
  opacity: 0;
  pointer-events: none;
}
.fmstr-cmp-fmg-hero3__state--prompt {
  animation: fmg-hero3-state1 14s infinite;
}
.fmstr-cmp-fmg-hero3__state--form {
  animation: fmg-hero3-state2 14s infinite;
}
@keyframes fmg-hero3-state1 {
  0%,
  32% {
    opacity: 1;
    pointer-events: auto;
  }
  36%,
  92% {
    opacity: 0;
    pointer-events: none;
  }
  96%,
  100% {
    opacity: 1;
    pointer-events: auto;
  }
}
@keyframes fmg-hero3-state2 {
  0%,
  32% {
    opacity: 0;
    pointer-events: none;
  }
  38%,
  92% {
    opacity: 1;
    pointer-events: auto;
  }
  96%,
  100% {
    opacity: 0;
    pointer-events: none;
  }
}

.fmstr-cmp-fmg-hero3__prompt-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--c-border);
}
.fmstr-cmp-fmg-hero3__prompt-icon {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  background: var(--c-tint);
  display: grid;
  place-items: center;
  color: var(--c-violet-600);
}
.fmstr-cmp-fmg-hero3__prompt-label {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--c-fg-3);
}
.fmstr-cmp-fmg-hero3__prompt-box {
  padding: 18px 20px;
  background: #fafafa;
  border: 1px solid var(--c-border);
  border-radius: 12px;
  font-size: 15.5px;
  line-height: 1.6;
  color: var(--c-fg-1);
  min-height: 96px;
  max-height: 120px;
  overflow: hidden;
}
.fmstr-cmp-fmg-hero3__line {
  position: relative;
  display: flex;
  align-items: baseline;
  overflow: hidden;
  white-space: nowrap;
}
.fmstr-cmp-fmg-hero3__line-fill {
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  max-width: 0;
  vertical-align: baseline;
}
.fmstr-cmp-fmg-hero3__line--1 .fmstr-cmp-fmg-hero3__line-fill {
  animation: fmg-hero3-line1 14s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes fmg-hero3-line1 {
  0% {
    max-width: 0;
  }
  8.5% {
    max-width: 100%;
  }
  90% {
    max-width: 100%;
  }
  95% {
    max-width: 0;
  }
  100% {
    max-width: 0;
  }
}
.fmstr-cmp-fmg-hero3__line--2 .fmstr-cmp-fmg-hero3__line-fill {
  animation: fmg-hero3-line2 14s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@keyframes fmg-hero3-line2 {
  0%,
  12% {
    max-width: 0;
  }
  21% {
    max-width: 100%;
  }
  95%,
  100% {
    max-width: 0;
  }
}
.fmstr-cmp-fmg-hero3__cursor--1 {
  display: inline-block;
  width: 2px;
  height: 18px;
  background: var(--c-violet-600);
  vertical-align: text-bottom;
  margin-left: 3px;
  animation:
    fmg-hero3-blink 1s steps(2) infinite,
    fmg-hero3-cursor1-vis 14s infinite;
}
@keyframes fmg-hero3-cursor1-vis {
  0%,
  11% {
    opacity: 1;
  }
  12%,
  100% {
    opacity: 0;
  }
}
.fmstr-cmp-fmg-hero3__cursor--2 {
  display: inline-block;
  width: 2px;
  height: 18px;
  background: var(--c-violet-600);
  vertical-align: text-bottom;
  margin-left: 3px;
  opacity: 0;
  animation:
    fmg-hero3-blink 1s steps(2) infinite,
    fmg-hero3-cursor2-vis 14s infinite;
}
@keyframes fmg-hero3-cursor2-vis {
  0%,
  11% {
    opacity: 0;
  }
  13%,
  30% {
    opacity: 1;
  }
  32%,
  100% {
    opacity: 0;
  }
}
@keyframes fmg-hero3-blink {
  50% {
    opacity: 0.15;
  }
}
.fmstr-cmp-fmg-hero3__prompt-below {
  margin-top: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.fmstr-cmp-fmg-hero3__prompt-hint {
  font-size: 12px;
  color: var(--c-fg-3);
}
.fmstr-cmp-fmg-hero3__gen-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 9999px;
  background: var(--c-violet-500);
  color: #ffffff !important;
  font-size: 14px;
  font-weight: 600;
  border: none;
  text-decoration: none !important;
  box-shadow: 0 4px 14px rgba(105, 65, 198, 0.25);
  animation: fmg-hero3-btn-pulse 14s infinite;
}
.fmstr-cmp-fmg-hero3__gen-btn:hover {
  background: var(--c-violet-600);
  color: #ffffff !important;
}
@keyframes fmg-hero3-btn-pulse {
  0%,
  27% {
    transform: scale(1);
    box-shadow: 0 4px 14px rgba(105, 65, 198, 0.25);
  }
  28%,
  30% {
    transform: scale(0.94);
    box-shadow: 0 0 0 8px rgba(105, 65, 198, 0.15);
  }
  31%,
  100% {
    transform: scale(1);
    box-shadow: 0 4px 14px rgba(105, 65, 198, 0.25);
  }
}
.fmstr-cmp-fmg-hero3__spinner {
  display: inline-block;
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation:
    fmg-hero3-spin 0.8s linear infinite,
    fmg-hero3-spinner-vis 14s infinite;
}
@keyframes fmg-hero3-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes fmg-hero3-spinner-vis {
  0%,
  30% {
    opacity: 0;
    width: 0;
    margin-right: 0;
  }
  31%,
  36% {
    opacity: 1;
    width: 14px;
    margin-right: 8px;
  }
  37%,
  100% {
    opacity: 0;
    width: 0;
    margin-right: 0;
  }
}

.fmstr-cmp-fmg-hero3__form-link {
  display: flex;
  flex-direction: column;
  text-decoration: none !important;
  color: inherit !important;
  position: absolute;
  inset: 0;
  padding: 24px;
  cursor: pointer;
}
.fmstr-cmp-fmg-hero3__form-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--c-border);
}
.fmstr-cmp-fmg-hero3__form-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--c-fg-1);
  margin: 0;
}
.fmstr-cmp-fmg-hero3__form-status {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #059669;
  background: #d1fae5;
  padding: 3px 8px;
  border-radius: 9999px;
}
.fmstr-cmp-fmg-hero3__form-body {
  flex: 1;
  overflow: auto;
  padding-right: 4px;
}
.fmstr-cmp-fmg-hero3__field {
  margin-bottom: 12px;
  opacity: 0;
  animation: fmg-hero3-fld 14s infinite;
}
.fmstr-cmp-fmg-hero3__field--1 {
  animation-delay: 0s;
}
.fmstr-cmp-fmg-hero3__field--2 {
  animation-delay: 0.3s;
}
.fmstr-cmp-fmg-hero3__field--3 {
  animation-delay: 0.6s;
}
.fmstr-cmp-fmg-hero3__field--4 {
  animation-delay: 0.9s;
}
.fmstr-cmp-fmg-hero3__field--5 {
  animation-delay: 1.2s;
}
.fmstr-cmp-fmg-hero3__field--6 {
  animation-delay: 1.5s;
}
@keyframes fmg-hero3-fld {
  0%,
  32% {
    opacity: 0;
    transform: translateY(6px);
  }
  40%,
  92% {
    opacity: 1;
    transform: translateY(0);
  }
  96%,
  100% {
    opacity: 0;
  }
}
.fmstr-cmp-fmg-hero3__field-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--c-fg-2);
  margin: 0 0 5px;
}
.fmstr-cmp-fmg-hero3__field-input {
  height: 32px;
  background: #fafafa;
  border: 1px solid var(--c-border);
  border-radius: 6px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  font-size: 12.5px;
  color: var(--c-fg-3);
}
.fmstr-cmp-fmg-hero3__field-textarea {
  height: 54px;
  background: #fafafa;
  border: 1px solid var(--c-border);
  border-radius: 6px;
  padding: 10px 12px;
  font-size: 12.5px;
  color: var(--c-fg-3);
}
.fmstr-cmp-fmg-hero3__field-upload {
  height: 44px;
  background: linear-gradient(180deg, #fafafa 0%, #f4ebff 100%);
  border: 1px dashed var(--c-violet-500);
  border-radius: 6px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  font-size: 12px;
  color: var(--c-violet-600);
  font-style: italic;
  gap: 8px;
}
.fmstr-cmp-fmg-hero3__field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.fmstr-cmp-fmg-hero3__submit {
  margin-top: 8px;
  padding: 12px 20px;
  background: var(--c-violet-500);
  color: #ffffff !important;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
  opacity: 0;
  animation: fmg-hero3-fld 14s infinite;
  animation-delay: 1.8s;
  transition: background 0.15s ease;
}
.fmstr-cmp-fmg-hero3__form-link:hover .fmstr-cmp-fmg-hero3__submit {
  background: var(--c-violet-600);
}
.fmstr-cmp-fmg-hero3__form-link:hover .fmstr-cmp-fmg-hero3__form-title {
  color: var(--c-violet-600);
}

@media (max-width: 900px) {
  .fmstr-cmp-fmg-hero3 {
    padding: 88px 16px 56px;
  }
  .fmstr-cmp-fmg-hero3__grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .fmstr-cmp-fmg-hero3__panel {
    min-height: 460px;
  }
}
@media (max-width: 640px) {
  .fmstr-cmp-fmg-hero3 {
    padding: 72px 16px 48px;
  }
}

.fmstr-cmp-fmg-3ways a {
  text-decoration: none !important;
}
.fmstr-cmp-fmg-3ways {
  --c-card: #ffffff;
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-border: #eaecf0;
  --c-shadow: 0 1px 3px rgba(16, 24, 40, 0.05);
  background: transparent;
  padding: 56px 24px;
  font-family: inherit;
  color: var(--c-fg-1);
  text-align: left !important;
  overflow-x: hidden;
}
.fmstr-cmp-fmg-3ways *,
.fmstr-cmp-fmg-3ways *::before,
.fmstr-cmp-fmg-3ways *::after {
  box-sizing: border-box;
}
.fmstr-cmp-fmg-3ways__container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
  min-width: 0;
}
.fmstr-cmp-fmg-3ways__header {
  margin: 0 auto 40px;
  max-width: 760px;
  text-align: center;
}
.fmstr-cmp-fmg-3ways__eyebrow {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--c-violet-600);
  background: #f4ebff;
  display: inline-block;
  padding: 4px 12px;
  border-radius: 9999px;
  margin: 0 0 16px;
}
.fmstr-cmp-fmg-3ways__h2 {
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 14px;
  color: var(--c-fg-1);
}
.fmstr-cmp-fmg-3ways__sub {
  color: var(--c-fg-2);
  font-size: 17px;
  line-height: 1.6;
  margin: 0;
}
.fmstr-cmp-fmg-3ways__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  min-width: 0;
}
.fmstr-cmp-fmg-3ways__card {
  min-width: 0;
  background: var(--c-card);
  border: 1px solid var(--c-border);
  border-radius: 16px;
  padding: 24px;
  box-shadow: var(--c-shadow);
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}
.fmstr-cmp-fmg-3ways__card:hover {
  border-color: #9777e0;
  box-shadow: 0 2px 4px 0 rgba(16, 24, 40, 0.06);
}
.fmstr-cmp-fmg-3ways__icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--c-tint);
  border: 1px solid var(--c-edge);
  display: grid;
  place-items: center;
  color: var(--c-violet-600);
}
.fmstr-cmp-fmg-3ways__icon svg {
  width: 22px;
  height: 22px;
}
.fmstr-cmp-fmg-3ways__title {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
  color: var(--c-fg-1);
}
.fmstr-cmp-fmg-3ways__body {
  color: var(--c-fg-2);
  font-size: 15px;
  line-height: 1.55;
  margin: 0;
}
.fmstr-cmp-fmg-3ways__example {
  background: var(--c-tint);
  border-left: 3px solid var(--c-violet-500);
  padding: 10px 14px;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--c-fg-1);
  font-style: italic;
}
@media (max-width: 760px) {
  .fmstr-cmp-fmg-3ways {
    padding: 48px 16px;
  }
  .fmstr-cmp-fmg-3ways__grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .fmstr-cmp-fmg-3ways__h2 {
    font-size: 24px;
  }
}

.fmstr-cmp-fmg-quality-control {
  --fmstr-cmp-fmg-quality-control-bg-section: #0f0921;
  --fmstr-cmp-fmg-quality-control-bg-glow: radial-gradient(
    ellipse 900px 600px at 95% 0%,
    rgba(127, 86, 217, 0.45) 0%,
    rgba(100, 52, 208, 0.15) 30%,
    transparent 65%
  );
  --fmstr-cmp-fmg-quality-control-bg-card: rgba(255, 255, 255, 0.04);
  --fmstr-cmp-fmg-quality-control-bg-card-glow: radial-gradient(
    ellipse 500px 400px at 90% 5%,
    rgba(127, 86, 217, 0.3) 0%,
    transparent 60%
  );
  --fmstr-cmp-fmg-quality-control-bg-pill: rgba(255, 255, 255, 0.08);
  --fmstr-cmp-fmg-quality-control-bg-row: rgba(255, 255, 255, 0.04);
  --fmstr-cmp-fmg-quality-control-fg-eyebrow: #bda6ff;
  --fmstr-cmp-fmg-quality-control-fg-row: rgba(255, 255, 255, 0.85);
  --fmstr-cmp-fmg-quality-control-fg-row-tag: #bda6ff;
  --fmstr-cmp-fmg-quality-control-fg-link: #d9c7ff;
  --fmstr-cmp-fmg-quality-control-fg-link-hover: #ffffff;
  --fmstr-cmp-fmg-quality-control-fs-xs: 12px;
  --fmstr-cmp-fmg-quality-control-fs-sm: 14px;
  --fmstr-cmp-fmg-quality-control-fs-md: 16px;
  --fmstr-cmp-fmg-quality-control-fs-lg: 18px;
  --fmstr-cmp-fmg-quality-control-fs-2xl: 24px;
  --fmstr-cmp-fmg-quality-control-fs-3xl: 32px;
  --fmstr-cmp-fmg-quality-control-fw-semibold: 600;
  --fmstr-cmp-fmg-quality-control-fw-bold: 700;
  --fmstr-cmp-fmg-quality-control-lh-md: 24px;
  --fmstr-cmp-fmg-quality-control-lh-lg: 28px;
  --fmstr-cmp-fmg-quality-control-lh-2xl: 32px;
  --fmstr-cmp-fmg-quality-control-space-1: 4px;
  --fmstr-cmp-fmg-quality-control-space-2: 8px;
  --fmstr-cmp-fmg-quality-control-space-3: 12px;
  --fmstr-cmp-fmg-quality-control-space-4: 16px;
  --fmstr-cmp-fmg-quality-control-space-5: 20px;
  --fmstr-cmp-fmg-quality-control-space-6: 24px;
  --fmstr-cmp-fmg-quality-control-space-7: 28px;
  --fmstr-cmp-fmg-quality-control-space-8: 32px;
  --fmstr-cmp-fmg-quality-control-space-12: 48px;
  --fmstr-cmp-fmg-quality-control-r-md: 8px;
  --fmstr-cmp-fmg-quality-control-r-2xl: 16px;
  --fmstr-cmp-fmg-quality-control-r-full: 9999px;

  background: transparent;
  padding: var(--fmstr-cmp-fmg-quality-control-space-12) var(--fmstr-cmp-fmg-quality-control-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-fmg-quality-control *,
.fmstr-cmp-fmg-quality-control *::before,
.fmstr-cmp-fmg-quality-control *::after {
  box-sizing: border-box;
}

.fmstr-cmp-fmg-quality-control__container {
  position: relative;
  max-width: 1180px;
  margin: 0 auto;
  background-color: var(--fmstr-cmp-fmg-quality-control-bg-section);
  background-image: var(--fmstr-cmp-fmg-quality-control-bg-glow);
  border-radius: 28px;
  padding: var(--fmstr-cmp-fmg-quality-control-space-12);
  overflow: hidden;
}

.fmstr-cmp-fmg-quality-control__inner {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: var(--fmstr-cmp-fmg-quality-control-space-12);
  align-items: center;
}

.fmstr-cmp-fmg-quality-control__eyebrow {
  display: inline-block;
  padding: var(--fmstr-cmp-fmg-quality-control-space-2) var(--fmstr-cmp-fmg-quality-control-space-4);
  background: var(--fmstr-cmp-fmg-quality-control-bg-pill);
  color: var(--fmstr-cmp-fmg-quality-control-fg-eyebrow);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--fmstr-cmp-fmg-quality-control-r-full);
  font-size: var(--fmstr-cmp-fmg-quality-control-fs-xs);
  font-weight: var(--fmstr-cmp-fmg-quality-control-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-fmg-quality-control-space-5);
}

.fmstr-cmp-fmg-quality-control__heading {
  font-size: var(--fmstr-cmp-fmg-quality-control-fs-3xl);
  line-height: 40px;
  font-weight: var(--fmstr-cmp-fmg-quality-control-fw-bold);
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 var(--fmstr-cmp-fmg-quality-control-space-6);
}

.fmstr-cmp-fmg-quality-control__body p {
  font-size: var(--fmstr-cmp-fmg-quality-control-fs-md);
  line-height: var(--fmstr-cmp-fmg-quality-control-lh-md);
  color: rgba(255, 255, 255, 0.78);
  margin: 0 0 var(--fmstr-cmp-fmg-quality-control-space-4);
}
.fmstr-cmp-fmg-quality-control__body p:last-child {
  margin-bottom: 0;
}

.fmstr-cmp-fmg-quality-control__card {
  background-color: var(--fmstr-cmp-fmg-quality-control-bg-card);
  background-image: var(--fmstr-cmp-fmg-quality-control-bg-card-glow);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--fmstr-cmp-fmg-quality-control-r-2xl);
  padding: var(--fmstr-cmp-fmg-quality-control-space-7);
  backdrop-filter: blur(8px);
}

.fmstr-cmp-fmg-quality-control__pill {
  display: inline-block;
  padding: var(--fmstr-cmp-fmg-quality-control-space-2) var(--fmstr-cmp-fmg-quality-control-space-4);
  background: var(--fmstr-cmp-fmg-quality-control-bg-pill);
  color: var(--fmstr-cmp-fmg-quality-control-fg-eyebrow);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--fmstr-cmp-fmg-quality-control-r-full);
  font-size: var(--fmstr-cmp-fmg-quality-control-fs-xs);
  font-weight: var(--fmstr-cmp-fmg-quality-control-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-fmg-quality-control-space-5);
}

.fmstr-cmp-fmg-quality-control__card-title {
  font-size: var(--fmstr-cmp-fmg-quality-control-fs-lg);
  line-height: var(--fmstr-cmp-fmg-quality-control-lh-lg);
  font-weight: var(--fmstr-cmp-fmg-quality-control-fw-bold);
  color: #ffffff;
  margin: 0 0 var(--fmstr-cmp-fmg-quality-control-space-5);
}

.fmstr-cmp-fmg-quality-control__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--fmstr-cmp-fmg-quality-control-space-2);
}

.fmstr-cmp-fmg-quality-control__item {
  display: flex;
  align-items: flex-start;
  gap: var(--fmstr-cmp-fmg-quality-control-space-3);
  padding: var(--fmstr-cmp-fmg-quality-control-space-3) var(--fmstr-cmp-fmg-quality-control-space-4);
  background: var(--fmstr-cmp-fmg-quality-control-bg-row);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: var(--fmstr-cmp-fmg-quality-control-r-md);
}

.fmstr-cmp-fmg-quality-control__check {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--fmstr-cmp-fmg-quality-control-fg-row-tag);
  margin-top: 2px;
}

.fmstr-cmp-fmg-quality-control__item-text {
  font-size: var(--fmstr-cmp-fmg-quality-control-fs-sm);
  line-height: 22px;
  color: var(--fmstr-cmp-fmg-quality-control-fg-row);
}
.fmstr-cmp-fmg-quality-control__item-text strong {
  color: #ffffff;
  font-weight: var(--fmstr-cmp-fmg-quality-control-fw-bold);
}

@media (max-width: 760px) {
  .fmstr-cmp-fmg-quality-control {
    padding: var(--fmstr-cmp-fmg-quality-control-space-8) var(--fmstr-cmp-fmg-quality-control-space-4);
  }
  .fmstr-cmp-fmg-quality-control__container {
    padding: var(--fmstr-cmp-fmg-quality-control-space-7);
    border-radius: 20px;
  }
  .fmstr-cmp-fmg-quality-control__inner {
    grid-template-columns: 1fr;
    gap: var(--fmstr-cmp-fmg-quality-control-space-8);
  }
  .fmstr-cmp-fmg-quality-control__heading {
    font-size: var(--fmstr-cmp-fmg-quality-control-fs-2xl);
    line-height: var(--fmstr-cmp-fmg-quality-control-lh-2xl);
  }
  .fmstr-cmp-fmg-quality-control__card {
    padding: var(--fmstr-cmp-fmg-quality-control-space-6);
  }
}

.fmstr-cmp-fmg-videos {
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-violet-600: #6941c6;
  --c-border: #eaecf0;
  background: transparent;
  padding: 56px 24px;
  font-family: inherit;
  color: var(--c-fg-1);
  overflow-x: hidden;
}
.fmstr-cmp-fmg-videos *,
.fmstr-cmp-fmg-videos *::before,
.fmstr-cmp-fmg-videos *::after {
  box-sizing: border-box;
}
.fmstr-cmp-fmg-videos__container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
  min-width: 0;
}
.fmstr-cmp-fmg-videos__header {
  margin: 0 auto 40px;
  max-width: 760px;
  text-align: center;
}
.fmstr-cmp-fmg-videos__eyebrow {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--c-violet-600);
  background: #f4ebff;
  display: inline-block;
  padding: 4px 12px;
  border-radius: 9999px;
  margin: 0 0 16px;
}
.fmstr-cmp-fmg-videos__h2 {
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 14px;
  color: var(--c-fg-1);
}
.fmstr-cmp-fmg-videos__sub {
  color: var(--c-fg-2);
  font-size: 17px;
  line-height: 1.6;
  margin: 0;
}
.fmstr-cmp-fmg-videos__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  min-width: 0;
}
.fmstr-cmp-fmg-videos__card {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(16, 24, 40, 0.05);
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}
.fmstr-cmp-fmg-videos__card:hover {
  border-color: #9777e0;
  box-shadow: 0 2px 4px 0 rgba(16, 24, 40, 0.06);
}
.fmstr-cmp-fmg-videos__frame {
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--c-border);
  background: #fafafa;
  aspect-ratio: 16/10;
}
.fmstr-cmp-fmg-videos__media {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}
.fmstr-cmp-fmg-videos__title {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
  color: var(--c-fg-1);
}
.fmstr-cmp-fmg-videos__body {
  color: var(--c-fg-2);
  font-size: 14.5px;
  line-height: 1.55;
  margin: 0;
}
@media (max-width: 760px) {
  .fmstr-cmp-fmg-videos {
    padding: 48px 16px;
  }
  .fmstr-cmp-fmg-videos__grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .fmstr-cmp-fmg-videos__h2 {
    font-size: 24px;
  }
}

.fmstr-cmp-fmg-who-uses {
  --fmstr-cmp-fmg-who-uses-bg-card: #ffffff;
  --fmstr-cmp-fmg-who-uses-bg-violet-25: #f7f3ff;
  --fmstr-cmp-fmg-who-uses-fg-1: #101828;
  --fmstr-cmp-fmg-who-uses-fg-2: #475467;
  --fmstr-cmp-fmg-who-uses-fg-3: #697586;
  --fmstr-cmp-fmg-who-uses-violet-600: #6941c6;
  --fmstr-cmp-fmg-who-uses-violet-700: #53389e;
  --fmstr-cmp-fmg-who-uses-border-light: #eaecf0;
  --fmstr-cmp-fmg-who-uses-border-violet: #9777e0;
  --fmstr-cmp-fmg-who-uses-shadow-xs: 0 1px 2px 0 rgba(16, 24, 40, 0.05);
  --fmstr-cmp-fmg-who-uses-shadow-md: 0 2px 4px 0 rgba(16, 24, 40, 0.06);
  --fmstr-cmp-fmg-who-uses-fs-xs: 12px;
  --fmstr-cmp-fmg-who-uses-fs-sm: 14px;
  --fmstr-cmp-fmg-who-uses-fs-md: 16px;
  --fmstr-cmp-fmg-who-uses-fs-lg: 18px;
  --fmstr-cmp-fmg-who-uses-fs-2xl: 24px;
  --fmstr-cmp-fmg-who-uses-fs-3xl: 36px;
  --fmstr-cmp-fmg-who-uses-fw-semibold: 600;
  --fmstr-cmp-fmg-who-uses-fw-bold: 700;
  --fmstr-cmp-fmg-who-uses-lh-md: 24px;
  --fmstr-cmp-fmg-who-uses-lh-lg: 28px;
  --fmstr-cmp-fmg-who-uses-lh-2xl: 32px;
  --fmstr-cmp-fmg-who-uses-space-1: 4px;
  --fmstr-cmp-fmg-who-uses-space-2: 8px;
  --fmstr-cmp-fmg-who-uses-space-3: 12px;
  --fmstr-cmp-fmg-who-uses-space-4: 16px;
  --fmstr-cmp-fmg-who-uses-space-5: 20px;
  --fmstr-cmp-fmg-who-uses-space-6: 24px;
  --fmstr-cmp-fmg-who-uses-space-7: 28px;
  --fmstr-cmp-fmg-who-uses-space-8: 32px;
  --fmstr-cmp-fmg-who-uses-space-10: 40px;
  --fmstr-cmp-fmg-who-uses-space-12: 48px;
  --fmstr-cmp-fmg-who-uses-space-16: 64px;
  --fmstr-cmp-fmg-who-uses-r-md: 8px;
  --fmstr-cmp-fmg-who-uses-r-lg: 12px;
  --fmstr-cmp-fmg-who-uses-r-2xl: 16px;

  padding: var(--fmstr-cmp-fmg-who-uses-space-16) var(--fmstr-cmp-fmg-who-uses-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
  color: var(--fmstr-cmp-fmg-who-uses-fg-1);
}

.fmstr-cmp-fmg-who-uses *,
.fmstr-cmp-fmg-who-uses *::before,
.fmstr-cmp-fmg-who-uses *::after {
  box-sizing: border-box;
}

.fmstr-cmp-fmg-who-uses__container {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-fmg-who-uses__header {
  max-width: 760px;
  margin: 0 auto var(--fmstr-cmp-fmg-who-uses-space-10);
  text-align: center;
}

.fmstr-cmp-fmg-who-uses__heading {
  font-size: var(--fmstr-cmp-fmg-who-uses-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-fmg-who-uses-fw-bold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-fmg-who-uses-fg-1);
  margin: 0 0 var(--fmstr-cmp-fmg-who-uses-space-3);
}

.fmstr-cmp-fmg-who-uses__sub {
  font-size: var(--fmstr-cmp-fmg-who-uses-fs-md);
  line-height: var(--fmstr-cmp-fmg-who-uses-lh-md);
  color: var(--fmstr-cmp-fmg-who-uses-fg-3);
  margin: 0;
}

.fmstr-cmp-fmg-who-uses__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-items: stretch;
  gap: var(--fmstr-cmp-fmg-who-uses-space-5);
}

.fmstr-cmp-fmg-who-uses__card {
  display: flex;
  flex-direction: column;
  gap: var(--fmstr-cmp-fmg-who-uses-space-4);
  padding: var(--fmstr-cmp-fmg-who-uses-space-7);
  background: var(--fmstr-cmp-fmg-who-uses-bg-card);
  border: 1px solid var(--fmstr-cmp-fmg-who-uses-border-light);
  border-radius: var(--fmstr-cmp-fmg-who-uses-r-2xl);
  box-shadow: var(--fmstr-cmp-fmg-who-uses-shadow-xs);
  transition:
    border-color 200ms ease,
    box-shadow 200ms ease,
    transform 200ms ease;
}
.fmstr-cmp-fmg-who-uses__card:hover {
  border-color: var(--fmstr-cmp-fmg-who-uses-border-violet);
  box-shadow: var(--fmstr-cmp-fmg-who-uses-shadow-md);
  transform: translateY(-2px);
}

.fmstr-cmp-fmg-who-uses__icon {
  width: 44px;
  height: 44px;
  border-radius: var(--fmstr-cmp-fmg-who-uses-r-md);
  background: var(--fmstr-cmp-fmg-who-uses-bg-violet-25);
  color: var(--fmstr-cmp-fmg-who-uses-violet-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.fmstr-cmp-fmg-who-uses__title {
  margin: 0;
  font-size: var(--fmstr-cmp-fmg-who-uses-fs-lg);
  line-height: var(--fmstr-cmp-fmg-who-uses-lh-lg);
  font-weight: var(--fmstr-cmp-fmg-who-uses-fw-bold);
  color: var(--fmstr-cmp-fmg-who-uses-fg-1);
}

.fmstr-cmp-fmg-who-uses__body {
  margin: 0;
  font-size: var(--fmstr-cmp-fmg-who-uses-fs-sm);
  line-height: 22px;
  color: var(--fmstr-cmp-fmg-who-uses-fg-2);
}

.fmstr-cmp-fmg-who-uses__divider {
  margin-top: auto;
  border: none;
  border-top: 1px solid var(--fmstr-cmp-fmg-who-uses-border-light);
}

.fmstr-cmp-fmg-who-uses__cta {
  color: var(--fmstr-cmp-fmg-who-uses-violet-600);
  font-size: var(--fmstr-cmp-fmg-who-uses-fs-sm);
  font-weight: var(--fmstr-cmp-fmg-who-uses-fw-bold);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: var(--fmstr-cmp-fmg-who-uses-space-1);
  transition: color 150ms ease;
}
.fmstr-cmp-fmg-who-uses__cta:hover {
  color: var(--fmstr-cmp-fmg-who-uses-violet-700);
  text-decoration: underline;
}

@media (max-width: 1024px) {
  .fmstr-cmp-fmg-who-uses__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 760px) {
  .fmstr-cmp-fmg-who-uses {
    padding: var(--fmstr-cmp-fmg-who-uses-space-12) var(--fmstr-cmp-fmg-who-uses-space-4);
  }
  .fmstr-cmp-fmg-who-uses__heading {
    font-size: var(--fmstr-cmp-fmg-who-uses-fs-2xl);
    line-height: var(--fmstr-cmp-fmg-who-uses-lh-2xl);
  }
  .fmstr-cmp-fmg-who-uses__grid {
    grid-template-columns: 1fr;
  }
  .fmstr-cmp-fmg-who-uses__card {
    padding: var(--fmstr-cmp-fmg-who-uses-space-6);
  }
}

.fmstr-cmp-fmg-api-mcp {
  --fmstr-cmp-fmg-api-mcp-bg-card: #ffffff;
  --fmstr-cmp-fmg-api-mcp-bg-tint: #f7f3ff;
  --fmstr-cmp-fmg-api-mcp-bg-pill: #f4ebff;
  --fmstr-cmp-fmg-api-mcp-bg-chip: #f2f4f7;
  --fmstr-cmp-fmg-api-mcp-fg-1: #101828;
  --fmstr-cmp-fmg-api-mcp-fg-2: #475467;
  --fmstr-cmp-fmg-api-mcp-fg-strong: #344054;
  --fmstr-cmp-fmg-api-mcp-violet-500: #7f56d9;
  --fmstr-cmp-fmg-api-mcp-violet-600: #6941c6;
  --fmstr-cmp-fmg-api-mcp-violet-300: #9777e0;
  --fmstr-cmp-fmg-api-mcp-border: #eaecf0;
  --fmstr-cmp-fmg-api-mcp-fs-xs: 12px;
  --fmstr-cmp-fmg-api-mcp-fs-sm: 14px;
  --fmstr-cmp-fmg-api-mcp-fs-md: 16px;
  --fmstr-cmp-fmg-api-mcp-fs-lg: 18px;
  --fmstr-cmp-fmg-api-mcp-fs-xl: 20px;
  --fmstr-cmp-fmg-api-mcp-fs-2xl: 24px;
  --fmstr-cmp-fmg-api-mcp-fs-3xl: 36px;
  --fmstr-cmp-fmg-api-mcp-lh-md: 24px;
  --fmstr-cmp-fmg-api-mcp-lh-lg: 28px;
  --fmstr-cmp-fmg-api-mcp-lh-xl: 30px;
  --fmstr-cmp-fmg-api-mcp-fw-semibold: 600;
  --fmstr-cmp-fmg-api-mcp-fw-bold: 700;
  --fmstr-cmp-fmg-api-mcp-space-2: 8px;
  --fmstr-cmp-fmg-api-mcp-space-3: 12px;
  --fmstr-cmp-fmg-api-mcp-space-4: 16px;
  --fmstr-cmp-fmg-api-mcp-space-5: 20px;
  --fmstr-cmp-fmg-api-mcp-space-6: 24px;
  --fmstr-cmp-fmg-api-mcp-space-7: 28px;
  --fmstr-cmp-fmg-api-mcp-space-8: 32px;
  --fmstr-cmp-fmg-api-mcp-space-10: 40px;
  --fmstr-cmp-fmg-api-mcp-space-12: 48px;
  --fmstr-cmp-fmg-api-mcp-space-16: 64px;
  --fmstr-cmp-fmg-api-mcp-r-md: 6px;
  --fmstr-cmp-fmg-api-mcp-r-lg: 12px;
  --fmstr-cmp-fmg-api-mcp-r-2xl: 16px;
  --fmstr-cmp-fmg-api-mcp-r-full: 9999px;
  --fmstr-cmp-fmg-api-mcp-shadow-md: 0 2px 4px 0 rgba(16, 24, 40, 0.06);

  padding: var(--fmstr-cmp-fmg-api-mcp-space-16) var(--fmstr-cmp-fmg-api-mcp-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-fmg-api-mcp *,
.fmstr-cmp-fmg-api-mcp *::before,
.fmstr-cmp-fmg-api-mcp *::after {
  box-sizing: border-box;
}

.fmstr-cmp-fmg-api-mcp__container {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-fmg-api-mcp__header {
  margin: 0 auto var(--fmstr-cmp-fmg-api-mcp-space-10);
  max-width: 760px;
  text-align: center;
}

.fmstr-cmp-fmg-api-mcp__eyebrow {
  display: inline-block;
  padding: var(--fmstr-cmp-fmg-api-mcp-space-2) var(--fmstr-cmp-fmg-api-mcp-space-4);
  background: var(--fmstr-cmp-fmg-api-mcp-bg-pill);
  color: var(--fmstr-cmp-fmg-api-mcp-violet-600);
  border-radius: var(--fmstr-cmp-fmg-api-mcp-r-full);
  font-size: var(--fmstr-cmp-fmg-api-mcp-fs-xs);
  font-weight: var(--fmstr-cmp-fmg-api-mcp-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-fmg-api-mcp-space-4);
}

.fmstr-cmp-fmg-api-mcp__title {
  font-size: var(--fmstr-cmp-fmg-api-mcp-fs-3xl);
  line-height: 44px;
  font-weight: var(--fmstr-cmp-fmg-api-mcp-fw-bold);
  letter-spacing: -0.02em;
  color: var(--fmstr-cmp-fmg-api-mcp-fg-1);
  margin: 0 0 var(--fmstr-cmp-fmg-api-mcp-space-3);
}

.fmstr-cmp-fmg-api-mcp__intro {
  font-size: var(--fmstr-cmp-fmg-api-mcp-fs-lg);
  line-height: var(--fmstr-cmp-fmg-api-mcp-lh-lg);
  color: var(--fmstr-cmp-fmg-api-mcp-fg-2);
  margin: 0;
}

.fmstr-cmp-fmg-api-mcp__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--fmstr-cmp-fmg-api-mcp-space-5);
  align-items: stretch;
}

.fmstr-cmp-fmg-api-mcp__card {
  background: var(--fmstr-cmp-fmg-api-mcp-bg-card);
  border: 1px solid var(--fmstr-cmp-fmg-api-mcp-border);
  border-radius: var(--fmstr-cmp-fmg-api-mcp-r-2xl);
  padding: var(--fmstr-cmp-fmg-api-mcp-space-8);
  display: flex;
  flex-direction: column;
  transition:
    border-color 150ms ease,
    box-shadow 150ms ease;
}
.fmstr-cmp-fmg-api-mcp__card:hover {
  border-color: var(--fmstr-cmp-fmg-api-mcp-violet-300);
  box-shadow: var(--fmstr-cmp-fmg-api-mcp-shadow-md);
}

.fmstr-cmp-fmg-api-mcp__icon {
  width: 52px;
  height: 52px;
  border-radius: var(--fmstr-cmp-fmg-api-mcp-r-lg);
  background: var(--fmstr-cmp-fmg-api-mcp-bg-tint);
  color: var(--fmstr-cmp-fmg-api-mcp-violet-600);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--fmstr-cmp-fmg-api-mcp-space-5);
  flex-shrink: 0;
}

.fmstr-cmp-fmg-api-mcp__badge {
  display: inline-block;
  padding: 4px 10px;
  background: var(--fmstr-cmp-fmg-api-mcp-violet-500);
  color: #ffffff;
  border-radius: var(--fmstr-cmp-fmg-api-mcp-r-md);
  font-size: var(--fmstr-cmp-fmg-api-mcp-fs-xs);
  font-weight: var(--fmstr-cmp-fmg-api-mcp-fw-bold);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-fmg-api-mcp-space-3);
  align-self: flex-start;
}
.fmstr-cmp-fmg-api-mcp__badge--alt {
  background: var(--fmstr-cmp-fmg-api-mcp-bg-tint);
  color: var(--fmstr-cmp-fmg-api-mcp-violet-600);
}

.fmstr-cmp-fmg-api-mcp__card-title {
  font-size: var(--fmstr-cmp-fmg-api-mcp-fs-xl);
  line-height: var(--fmstr-cmp-fmg-api-mcp-lh-xl);
  font-weight: var(--fmstr-cmp-fmg-api-mcp-fw-semibold);
  letter-spacing: -0.01em;
  color: var(--fmstr-cmp-fmg-api-mcp-fg-1);
  margin: 0 0 var(--fmstr-cmp-fmg-api-mcp-space-4);
}

.fmstr-cmp-fmg-api-mcp__chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--fmstr-cmp-fmg-api-mcp-space-2);
  margin-bottom: var(--fmstr-cmp-fmg-api-mcp-space-4);
}

.fmstr-cmp-fmg-api-mcp__chip {
  display: inline-block;
  padding: 4px 10px;
  background: var(--fmstr-cmp-fmg-api-mcp-bg-chip);
  color: var(--fmstr-cmp-fmg-api-mcp-fg-strong);
  border-radius: var(--fmstr-cmp-fmg-api-mcp-r-md);
  font-size: var(--fmstr-cmp-fmg-api-mcp-fs-sm);
  font-weight: var(--fmstr-cmp-fmg-api-mcp-fw-semibold);
  line-height: 20px;
}

.fmstr-cmp-fmg-api-mcp__body {
  font-size: var(--fmstr-cmp-fmg-api-mcp-fs-md);
  line-height: var(--fmstr-cmp-fmg-api-mcp-lh-md);
  color: var(--fmstr-cmp-fmg-api-mcp-fg-2);
  margin: 0 0 var(--fmstr-cmp-fmg-api-mcp-space-5);
  flex: 1 1 auto;
}

.fmstr-cmp-fmg-api-mcp__cta {
  color: var(--fmstr-cmp-fmg-api-mcp-violet-600);
  font-weight: var(--fmstr-cmp-fmg-api-mcp-fw-semibold);
  font-size: var(--fmstr-cmp-fmg-api-mcp-fs-sm);
  text-decoration: none;
  align-self: flex-start;
}
.fmstr-cmp-fmg-api-mcp__cta:hover {
  text-decoration: underline;
  color: var(--fmstr-cmp-fmg-api-mcp-violet-600) !important;
}

@media (max-width: 760px) {
  .fmstr-cmp-fmg-api-mcp {
    padding: var(--fmstr-cmp-fmg-api-mcp-space-12) var(--fmstr-cmp-fmg-api-mcp-space-4);
  }
  .fmstr-cmp-fmg-api-mcp__title {
    font-size: var(--fmstr-cmp-fmg-api-mcp-fs-2xl);
    line-height: 32px;
  }
  .fmstr-cmp-fmg-api-mcp__intro {
    font-size: var(--fmstr-cmp-fmg-api-mcp-fs-md);
    line-height: var(--fmstr-cmp-fmg-api-mcp-lh-md);
  }
  .fmstr-cmp-fmg-api-mcp__grid {
    grid-template-columns: 1fr;
  }
  .fmstr-cmp-fmg-api-mcp__card {
    padding: var(--fmstr-cmp-fmg-api-mcp-space-6);
  }
}

.fmstr-cmp-fmg-privacy-data-ownership {
  --fmstr-cmp-fmg-privacy-data-ownership-bg-section: #0f0921;
  --fmstr-cmp-fmg-privacy-data-ownership-bg-glow: radial-gradient(
    ellipse 900px 600px at 95% 0%,
    rgba(127, 86, 217, 0.45) 0%,
    rgba(100, 52, 208, 0.15) 30%,
    transparent 65%
  );
  --fmstr-cmp-fmg-privacy-data-ownership-bg-card: rgba(255, 255, 255, 0.04);
  --fmstr-cmp-fmg-privacy-data-ownership-bg-card-glow: radial-gradient(
    ellipse 500px 400px at 90% 5%,
    rgba(127, 86, 217, 0.3) 0%,
    transparent 60%
  );
  --fmstr-cmp-fmg-privacy-data-ownership-bg-pill: rgba(255, 255, 255, 0.08);
  --fmstr-cmp-fmg-privacy-data-ownership-fg-eyebrow: #bda6ff;
  --fmstr-cmp-fmg-privacy-data-ownership-fg-link: #bda6ff;
  --fmstr-cmp-fmg-privacy-data-ownership-fg-link-hover: #ffffff;
  --fmstr-cmp-fmg-privacy-data-ownership-fs-xs: 12px;
  --fmstr-cmp-fmg-privacy-data-ownership-fs-sm: 14px;
  --fmstr-cmp-fmg-privacy-data-ownership-fs-md: 16px;
  --fmstr-cmp-fmg-privacy-data-ownership-fs-lg: 18px;
  --fmstr-cmp-fmg-privacy-data-ownership-fs-2xl: 24px;
  --fmstr-cmp-fmg-privacy-data-ownership-fs-3xl: 32px;
  --fmstr-cmp-fmg-privacy-data-ownership-fw-semibold: 600;
  --fmstr-cmp-fmg-privacy-data-ownership-fw-bold: 700;
  --fmstr-cmp-fmg-privacy-data-ownership-lh-md: 24px;
  --fmstr-cmp-fmg-privacy-data-ownership-lh-lg: 28px;
  --fmstr-cmp-fmg-privacy-data-ownership-lh-2xl: 32px;
  --fmstr-cmp-fmg-privacy-data-ownership-space-1: 4px;
  --fmstr-cmp-fmg-privacy-data-ownership-space-2: 8px;
  --fmstr-cmp-fmg-privacy-data-ownership-space-3: 12px;
  --fmstr-cmp-fmg-privacy-data-ownership-space-4: 16px;
  --fmstr-cmp-fmg-privacy-data-ownership-space-5: 20px;
  --fmstr-cmp-fmg-privacy-data-ownership-space-6: 24px;
  --fmstr-cmp-fmg-privacy-data-ownership-space-7: 28px;
  --fmstr-cmp-fmg-privacy-data-ownership-space-8: 32px;
  --fmstr-cmp-fmg-privacy-data-ownership-space-12: 48px;
  --fmstr-cmp-fmg-privacy-data-ownership-space-16: 64px;
  --fmstr-cmp-fmg-privacy-data-ownership-r-2xl: 16px;
  --fmstr-cmp-fmg-privacy-data-ownership-r-full: 9999px;

  background: transparent;
  padding: var(--fmstr-cmp-fmg-privacy-data-ownership-space-12) var(--fmstr-cmp-fmg-privacy-data-ownership-space-6);
  font-family:
    'Inter',
    ui-sans-serif,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.fmstr-cmp-fmg-privacy-data-ownership *,
.fmstr-cmp-fmg-privacy-data-ownership *::before,
.fmstr-cmp-fmg-privacy-data-ownership *::after {
  box-sizing: border-box;
}

.fmstr-cmp-fmg-privacy-data-ownership__container {
  position: relative;
  max-width: 1180px;
  margin: 0 auto;
  background-color: var(--fmstr-cmp-fmg-privacy-data-ownership-bg-section);
  background-image: var(--fmstr-cmp-fmg-privacy-data-ownership-bg-glow);
  border-radius: 28px;
  padding: var(--fmstr-cmp-fmg-privacy-data-ownership-space-12);
  overflow: hidden;
}

.fmstr-cmp-fmg-privacy-data-ownership__inner {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: var(--fmstr-cmp-fmg-privacy-data-ownership-space-12);
  align-items: center;
}

.fmstr-cmp-fmg-privacy-data-ownership__eyebrow {
  display: inline-block;
  padding: var(--fmstr-cmp-fmg-privacy-data-ownership-space-2) var(--fmstr-cmp-fmg-privacy-data-ownership-space-4);
  background: var(--fmstr-cmp-fmg-privacy-data-ownership-bg-pill);
  color: var(--fmstr-cmp-fmg-privacy-data-ownership-fg-eyebrow);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--fmstr-cmp-fmg-privacy-data-ownership-r-full);
  font-size: var(--fmstr-cmp-fmg-privacy-data-ownership-fs-xs);
  font-weight: var(--fmstr-cmp-fmg-privacy-data-ownership-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-fmg-privacy-data-ownership-space-5);
}

.fmstr-cmp-fmg-privacy-data-ownership__heading {
  font-size: var(--fmstr-cmp-fmg-privacy-data-ownership-fs-3xl);
  line-height: 40px;
  font-weight: var(--fmstr-cmp-fmg-privacy-data-ownership-fw-bold);
  letter-spacing: -0.02em;
  color: #ffffff;
  margin: 0 0 var(--fmstr-cmp-fmg-privacy-data-ownership-space-6);
}

.fmstr-cmp-fmg-privacy-data-ownership__body p {
  font-size: var(--fmstr-cmp-fmg-privacy-data-ownership-fs-md);
  line-height: var(--fmstr-cmp-fmg-privacy-data-ownership-lh-md);
  color: rgba(255, 255, 255, 0.78);
  margin: 0 0 var(--fmstr-cmp-fmg-privacy-data-ownership-space-4);
}
.fmstr-cmp-fmg-privacy-data-ownership__body p:last-child {
  margin-bottom: 0;
}

.fmstr-cmp-fmg-privacy-data-ownership__card {
  background-color: var(--fmstr-cmp-fmg-privacy-data-ownership-bg-card);
  background-image: var(--fmstr-cmp-fmg-privacy-data-ownership-bg-card-glow);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--fmstr-cmp-fmg-privacy-data-ownership-r-2xl);
  padding: var(--fmstr-cmp-fmg-privacy-data-ownership-space-7);
  backdrop-filter: blur(8px);
}

.fmstr-cmp-fmg-privacy-data-ownership__pill {
  display: inline-block;
  padding: var(--fmstr-cmp-fmg-privacy-data-ownership-space-2) var(--fmstr-cmp-fmg-privacy-data-ownership-space-4);
  background: var(--fmstr-cmp-fmg-privacy-data-ownership-bg-pill);
  color: var(--fmstr-cmp-fmg-privacy-data-ownership-fg-eyebrow);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--fmstr-cmp-fmg-privacy-data-ownership-r-full);
  font-size: var(--fmstr-cmp-fmg-privacy-data-ownership-fs-xs);
  font-weight: var(--fmstr-cmp-fmg-privacy-data-ownership-fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: var(--fmstr-cmp-fmg-privacy-data-ownership-space-5);
}

.fmstr-cmp-fmg-privacy-data-ownership__quote {
  font-size: var(--fmstr-cmp-fmg-privacy-data-ownership-fs-lg);
  line-height: var(--fmstr-cmp-fmg-privacy-data-ownership-lh-lg);
  font-weight: var(--fmstr-cmp-fmg-privacy-data-ownership-fw-semibold);
  font-style: italic;
  color: #ffffff;
  margin: 0 0 var(--fmstr-cmp-fmg-privacy-data-ownership-space-5);
}

.fmstr-cmp-fmg-privacy-data-ownership__divider {
  border: none;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  margin: 0 0 var(--fmstr-cmp-fmg-privacy-data-ownership-space-5);
}

.fmstr-cmp-fmg-privacy-data-ownership__cite {
  font-size: var(--fmstr-cmp-fmg-privacy-data-ownership-fs-sm);
  line-height: var(--fmstr-cmp-fmg-privacy-data-ownership-lh-md);
  color: rgba(255, 255, 255, 0.7);
  margin: 0 0 var(--fmstr-cmp-fmg-privacy-data-ownership-space-3);
}

.fmstr-cmp-fmg-privacy-data-ownership__links {
  display: flex;
  gap: var(--fmstr-cmp-fmg-privacy-data-ownership-space-4);
  flex-wrap: wrap;
}

.fmstr-cmp-fmg-privacy-data-ownership__links a {
  color: var(--fmstr-cmp-fmg-privacy-data-ownership-fg-link);
  font-weight: var(--fmstr-cmp-fmg-privacy-data-ownership-fw-semibold);
  font-size: var(--fmstr-cmp-fmg-privacy-data-ownership-fs-sm);
  text-decoration: none;
}

.fmstr-cmp-fmg-privacy-data-ownership__links a:hover {
  color: var(--fmstr-cmp-fmg-privacy-data-ownership-fg-link-hover);
  text-decoration: underline;
}

@media (max-width: 760px) {
  .fmstr-cmp-fmg-privacy-data-ownership {
    padding: var(--fmstr-cmp-fmg-privacy-data-ownership-space-8) var(--fmstr-cmp-fmg-privacy-data-ownership-space-4);
  }
  .fmstr-cmp-fmg-privacy-data-ownership__container {
    padding: var(--fmstr-cmp-fmg-privacy-data-ownership-space-7);
    border-radius: 20px;
  }
  .fmstr-cmp-fmg-privacy-data-ownership__inner {
    grid-template-columns: 1fr;
    gap: var(--fmstr-cmp-fmg-privacy-data-ownership-space-8);
  }
  .fmstr-cmp-fmg-privacy-data-ownership__heading {
    font-size: var(--fmstr-cmp-fmg-privacy-data-ownership-fs-2xl);
    line-height: var(--fmstr-cmp-fmg-privacy-data-ownership-lh-2xl);
  }
  .fmstr-cmp-fmg-privacy-data-ownership__quote {
    font-size: var(--fmstr-cmp-fmg-privacy-data-ownership-fs-md);
    line-height: var(--fmstr-cmp-fmg-privacy-data-ownership-lh-md);
  }
  .fmstr-cmp-fmg-privacy-data-ownership__card {
    padding: var(--fmstr-cmp-fmg-privacy-data-ownership-space-6);
  }
}

.fmstr-cmp-fmg-feat {
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-violet-600: #6941c6;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-border: #eaecf0;
  padding: 64px 24px;
  font-family: inherit;
  color: var(--c-fg-1);
  background: transparent;
  overflow-x: hidden;
}
.fmstr-cmp-fmg-feat *,
.fmstr-cmp-fmg-feat *::before,
.fmstr-cmp-fmg-feat *::after {
  box-sizing: border-box;
}
.fmstr-cmp-fmg-feat__container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
  min-width: 0;
}
.fmstr-cmp-fmg-feat__header {
  margin: 0 auto 40px;
  max-width: 760px;
  text-align: center;
}
.fmstr-cmp-fmg-feat__h2 {
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 14px;
  color: var(--c-fg-1);
}
.fmstr-cmp-fmg-feat__sub {
  color: var(--c-fg-2);
  font-size: 17px;
  line-height: 1.6;
  margin: 0;
}
.fmstr-cmp-fmg-feat__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  min-width: 0;
}
.fmstr-cmp-fmg-feat__card {
  min-width: 0;
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 16px;
  padding: 26px;
  box-shadow: 0 1px 2px 0 rgba(16, 24, 40, 0.05);
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    transform 0.15s ease;
}
.fmstr-cmp-fmg-feat__card:hover {
  border-color: #9777e0;
  box-shadow: 0 2px 4px 0 rgba(16, 24, 40, 0.06);
  transform: translateY(-2px);
}
.fmstr-cmp-fmg-feat__icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--c-tint);
  border: 1px solid var(--c-edge);
  display: grid;
  place-items: center;
  color: var(--c-violet-600);
  flex-shrink: 0;
}
.fmstr-cmp-fmg-feat__title {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
  color: var(--c-fg-1);
}
.fmstr-cmp-fmg-feat__body {
  font-size: 15px;
  line-height: 1.55;
  color: var(--c-fg-2);
  margin: 0;
}
@media (max-width: 900px) {
  .fmstr-cmp-fmg-feat__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 640px) {
  .fmstr-cmp-fmg-feat {
    padding: 48px 16px;
  }
  .fmstr-cmp-fmg-feat__grid {
    grid-template-columns: 1fr;
  }
}

.fmstr-cmp-fmg-more-tools a {
  text-decoration: none !important;
  color: inherit !important;
}
.fmstr-cmp-fmg-more-tools {
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-violet-600: #6941c6;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-border: #eaecf0;
  background: transparent;
  padding: 56px 24px;
  font-family: inherit;
  color: var(--c-fg-1);
  overflow-x: hidden;
}
.fmstr-cmp-fmg-more-tools *,
.fmstr-cmp-fmg-more-tools *::before,
.fmstr-cmp-fmg-more-tools *::after {
  box-sizing: border-box;
}
.fmstr-cmp-fmg-more-tools__inner {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
  min-width: 0;
}
.fmstr-cmp-fmg-more-tools__heading {
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
  text-align: center;
  margin: 0 0 40px;
  color: var(--c-fg-1);
}
.fmstr-cmp-fmg-more-tools__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  min-width: 0;
}
.fmstr-cmp-fmg-more-tools__card {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 16px;
  padding: 22px;
  box-shadow: 0 1px 3px rgba(16, 24, 40, 0.05);
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease,
    transform 0.15s ease;
}
.fmstr-cmp-fmg-more-tools__card:hover {
  border-color: #9777e0;
  box-shadow: 0 2px 4px 0 rgba(16, 24, 40, 0.06);
  transform: translateY(-2px);
}
.fmstr-cmp-fmg-more-tools__icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--c-tint);
  border: 1px solid var(--c-edge);
  display: grid;
  place-items: center;
  color: var(--c-violet-600);
}
.fmstr-cmp-fmg-more-tools__title {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
  color: var(--c-fg-1) !important;
}
.fmstr-cmp-fmg-more-tools__desc {
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
  color: var(--c-fg-2) !important;
}
@media (max-width: 900px) {
  .fmstr-cmp-fmg-more-tools__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 540px) {
  .fmstr-cmp-fmg-more-tools {
    padding: 48px 16px;
  }
  .fmstr-cmp-fmg-more-tools__grid {
    grid-template-columns: 1fr;
  }
}
</style>
