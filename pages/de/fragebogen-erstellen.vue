<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Fragebogen generieren"
      placeholder="Beschreiben Sie den Fragebogen, den Sie brauchen …"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <FeatureShowcase
      description="Starten Sie mit einer Vorlage, einem KI-Prompt oder einem leeren Formular. Danach sind es vier Schritte: erstellen, anpassen, veröffentlichen und auswerten. Die meisten Teams starten ihren ersten Fragebogen in Sekunden."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-inputs-sharing-analytics"
            aria-labelledby="fmstr-cmp-inputs-sharing-analytics-heading"
          >
            <div class="fmstr-cmp-inputs-sharing-analytics__inner">
              <header class="fmstr-cmp-inputs-sharing-analytics__header">
                <span class="fmstr-cmp-inputs-sharing-analytics__eyebrow">Auf einen Blick</span>
                <h2 id="fmstr-cmp-inputs-sharing-analytics-heading" class="fmstr-cmp-inputs-sharing-analytics__heading">
                  Eingaben, Fragetypen, Teilen und Auswertung
                </h2>
                <p class="fmstr-cmp-inputs-sharing-analytics__sub">
                  Eine Übersicht zu den häufigsten Fragen nach unseren Funktionen. Direkt aus dem Hilfe-Center und vor
                  jeder Überarbeitung geprüft.
                </p>
              </header>

              <div class="fmstr-cmp-inputs-sharing-analytics__card">
                <div v-for="row in glanceRows" :key="row.name" class="fmstr-cmp-inputs-sharing-analytics__row">
                  <div class="fmstr-cmp-inputs-sharing-analytics__label">
                    <span class="fmstr-cmp-inputs-sharing-analytics__icon" aria-hidden="true">
                      <component :is="row.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-inputs-sharing-analytics__label-text">
                      <span class="fmstr-cmp-inputs-sharing-analytics__label-name">{{ row.name }}</span>
                      <span class="fmstr-cmp-inputs-sharing-analytics__label-meta">{{ row.meta }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs-sharing-analytics__body">
                    <p class="fmstr-cmp-inputs-sharing-analytics__desc">{{ row.desc }}</p>
                    <div class="fmstr-cmp-inputs-sharing-analytics__pills">
                      <span v-for="pill in row.pills" :key="pill" class="fmstr-cmp-inputs-sharing-analytics__pill">
                        {{ pill }}
                      </span>
                    </div>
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
          <section class="fmstr-cmp-qm-quality-control" aria-labelledby="fmstr-cmp-qm-quality-control-heading">
            <div class="fmstr-cmp-qm-quality-control__container">
              <div class="fmstr-cmp-qm-quality-control__inner">
                <div class="fmstr-cmp-qm-quality-control__text">
                  <span class="fmstr-cmp-qm-quality-control__eyebrow">Qualität des Fragebogens</span>
                  <h2 id="fmstr-cmp-qm-quality-control-heading" class="fmstr-cmp-qm-quality-control__heading">
                    Fragebögen auf Forschungsniveau, geprüft, bevor Befragte sie sehen
                  </h2>
                  <div class="fmstr-cmp-qm-quality-control__body">
                    <p>
                      Suggestivfragen, Doppelfragen, absolute Formulierungen und wertende Skalen werden markiert, bevor
                      der Fragebogen online geht. Der Generator orientiert sich an bewährtem Fragebogendesign (CSAT,
                      NPS, eNPS, Pulsbefragung) und warnt Sie, wenn eine von der KI entworfene Frage davon abweicht.
                    </p>
                    <p>
                      Jeder Entwurf landet mit Hinweisen auf Verzerrungen direkt im Editor. Formulieren Sie die Frage
                      um, ändern Sie die Skala oder passen Sie die Reihenfolge an, um Reihenfolgeeffekte zu vermeiden.
                      Validität lässt sich schwer nachrüsten. Der Editor zeigt Probleme, solange sie noch leicht zu
                      beheben sind.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-qm-quality-control__card">
                  <span class="fmstr-cmp-qm-quality-control__pill">Was der Editor markiert</span>
                  <h3 class="fmstr-cmp-qm-quality-control__card-title">Fünf Validitätsprüfungen vor dem Start</h3>
                  <ul class="fmstr-cmp-qm-quality-control__list">
                    <li v-for="check in qualityChecks" :key="check.name" class="fmstr-cmp-qm-quality-control__item">
                      <IconCheck class="fmstr-cmp-qm-quality-control__check" :size="20" :stroke-width="2.2" />
                      <span class="fmstr-cmp-qm-quality-control__item-text"
                        ><strong>{{ check.name }}</strong
                        >{{ check.text }}</span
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
          <section
            class="fmstr-cmp-questionnaire-vs-survey-vs-form"
            aria-labelledby="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
          >
            <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__inner">
              <header class="fmstr-cmp-questionnaire-vs-survey-vs-form__header">
                <span class="fmstr-cmp-questionnaire-vs-survey-vs-form__eyebrow">Das passende Werkzeug</span>
                <h2
                  id="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
                  class="fmstr-cmp-questionnaire-vs-survey-vs-form__heading"
                >
                  Fragebogen, Umfrage oder Formular: Was passt zu Ihrer Aufgabe?
                </h2>
                <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__sub">
                  Die drei Begriffe werden oft gleich verwendet, meinen aber nicht dasselbe. Ihre Wahl bestimmt, wie Sie
                  die Fragen gestalten, wie Sie die Daten auswerten und mit welcher Formester-Vorlage Sie starten.
                </p>
              </header>

              <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__table-wrap">
                <table class="fmstr-cmp-questionnaire-vs-survey-vs-form__table">
                  <thead>
                    <tr>
                      <th></th>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__th--us">Fragebogen</th>
                      <th>Umfrage</th>
                      <th>Formular</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in compareRows" :key="row.label">
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">{{ row.label }}</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">{{ row.questionnaire }}</td>
                      <td>{{ row.survey }}</td>
                      <td>{{ row.form }}</td>
                    </tr>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">Hier starten</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">
                        <a :href="lp('/templates/categories/survey-forms/')">Fragebogen-Vorlagen</a>
                      </td>
                      <td><a :href="lp('/ai-survey-generator/')">KI-Umfragegenerator</a></td>
                      <td><a :href="lp('/ai-form-generator/') + '#ai-form-builder'">KI-Formular-Generator</a></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__caption">
                Ein Anamnesebogen ist ein Fragebogen. Eine klinische Studie, die ihn bei 400 Patienten einsetzt, ist
                eine Umfrage. Die Seite zur Terminbuchung in der Arztpraxis ist ein Formular. Die Feldtypen sind
                dieselben, die Aufgaben sind verschieden.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-completion-rate-benchmarks"
            aria-labelledby="fmstr-cmp-completion-rate-benchmarks-heading"
          >
            <div class="fmstr-cmp-completion-rate-benchmarks__inner">
              <header class="fmstr-cmp-completion-rate-benchmarks__header">
                <span class="fmstr-cmp-completion-rate-benchmarks__eyebrow">Richtwerte</span>
                <h2
                  id="fmstr-cmp-completion-rate-benchmarks-heading"
                  class="fmstr-cmp-completion-rate-benchmarks__heading"
                >
                  Welche Abschlussquote können Sie erwarten?
                </h2>
                <p class="fmstr-cmp-completion-rate-benchmarks__sub">
                  Mit dem Richtwert für Ihre Branche sehen Sie, ob Sie den Fragebogen weiter verbessern sollten oder ob
                  Sie die Daten so nehmen und auswerten können.
                </p>
              </header>

              <div class="fmstr-cmp-completion-rate-benchmarks__table-wrap">
                <table class="fmstr-cmp-completion-rate-benchmarks__table">
                  <thead>
                    <tr>
                      <th>Anwendungsfall</th>
                      <th class="fmstr-cmp-completion-rate-benchmarks__th--rate">Typische Abschlussquote</th>
                      <th>Was sie erhöht</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in benchmarks" :key="row.useCase">
                      <td class="fmstr-cmp-completion-rate-benchmarks__use-case">{{ row.useCase }}</td>
                      <td class="fmstr-cmp-completion-rate-benchmarks__rate-cell">{{ row.rate }}</td>
                      <td>{{ row.lift }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="fmstr-cmp-completion-rate-benchmarks__note">
                Richtwerte aus Branchenberichten von Drittanbietern (2026). Nennen Sie die Originalquelle, wenn Sie
                Ergebnisse veröffentlichen.
              </p>

              <div class="fmstr-cmp-completion-rate-benchmarks__callout">
                Ein Fragebogen mit weniger als 12 Fragen, der für Smartphones optimiert ist und nicht relevante Felder
                per Sprunglogik ausblendet, übertrifft meist das obere Ende der Spanne. Bei mehr als 30 Fragen sinkt die
                Quote deutlich. Branchenstudien zeigen Abschlussquoten von über <b>80&nbsp;%</b> bei Umfragen unter 10
                Minuten und von etwa <b>20&nbsp;%</b> bei langen Umfragen.
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <ThreeColBenefits
      description="Erstellen, gestalten und teilen Sie professionelle Fragebögen und Umfragen in Sekunden. Sammeln Sie bessere Antworten, automatisieren Sie Workflows, retten Sie unvollständige Einreichungen, analysieren Sie Abbrüche und werten Sie Ergebnisse aus, ganz ohne Programmieren."
      :title="benefitsTitle"
      :itemList="benefits"
      class="page-component-item"
    />

    <FeatureShowcase
      description="Sechs starke Funktionen, die den Unterschied machen zwischen Daten, mit denen Sie arbeiten, und Daten, die Sie wegwerfen."
      :steps="false"
      :title="featuresTitle"
      :itemList="features"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-question-types" aria-labelledby="fmstr-cmp-question-types-heading">
            <div class="fmstr-cmp-question-types__inner">
              <header class="fmstr-cmp-question-types__header">
                <span class="fmstr-cmp-question-types__eyebrow">Fragetypen</span>
                <h2 id="fmstr-cmp-question-types-heading" class="fmstr-cmp-question-types__heading">
                  Welcher Fragetyp passt zu welcher Frage?
                </h2>
                <p class="fmstr-cmp-question-types__sub">
                  Wählen Sie den Fragetyp, der zu den Daten passt, die Sie wirklich brauchen. Falscher Typ, falsche
                  Auswertung.
                </p>
              </header>

              <div class="fmstr-cmp-question-types__grid">
                <article v-for="type in questionTypes" :key="type.title" class="fmstr-cmp-question-types__card">
                  <span
                    class="fmstr-cmp-question-types__icon"
                    :class="`fmstr-cmp-question-types__icon--${type.color}`"
                    aria-hidden="true"
                  >
                    <component :is="type.icon" :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-question-types__title">{{ type.title }}</h3>
                  <p class="fmstr-cmp-question-types__desc">{{ type.desc }}</p>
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
          <section class="fmstr-cmp-methodology-research" aria-labelledby="fmstr-cmp-methodology-research-heading">
            <div class="fmstr-cmp-methodology-research__container">
              <div class="fmstr-cmp-methodology-research__inner">
                <div class="fmstr-cmp-methodology-research__text">
                  <span class="fmstr-cmp-methodology-research__eyebrow">Methodik</span>
                  <h2 id="fmstr-cmp-methodology-research-heading" class="fmstr-cmp-methodology-research__heading">
                    Auf Forschung zur Fragebogenmethodik gebaut, nicht nur auf Funktionslisten
                  </h2>
                  <div class="fmstr-cmp-methodology-research__body">
                    <p>
                      Die meisten Formular-Tools verkaufen Funktionen. Wir richten den Fragebogen-Editor an den Regeln
                      aus, die die Abschlussquote wirklich beeinflussen.
                      <strong
                        >Zehn bis fünfzehn Fragen pro Fragebogen. Unter zehn Minuten Bearbeitungszeit. Höchstens drei
                        offene Fragen. Layouts zuerst für Smartphones. Sprunglogik, die nicht relevante Felder
                        ausblendet, statt alle alles zu fragen. Ein Testlauf vor dem Start.</strong
                      >
                    </p>
                    <p>
                      Das Produkt setzt durch, was es kann. Das Dashboard zeigt, auf welchen Seiten Befragte abbrechen,
                      damit Sie sehen, wo der Aufbau nicht funktioniert. Der KI-Generator begrenzt die voreingestellte
                      Anzahl der Fragen. Unvollständige Einreichungen sichern die Daten auch dann, wenn jemand auf
                      halbem Weg aussteigt. Der Rest liegt bei Ihnen, und wir sagen Ihnen, was wir wissen.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-methodology-research__card">
                  <span class="fmstr-cmp-methodology-research__pill">Warum kurz besser ist</span>
                  <blockquote class="fmstr-cmp-methodology-research__quote">
                    „Umfragen sollten auf 10 bis 15 Fragen begrenzt sein und in weniger als 10 Minuten ausgefüllt werden
                    können. Kürzere Umfragen können Abschlussquoten von über 80&nbsp;% erreichen, bei längeren kann die
                    Quote auf etwa 20&nbsp;% sinken.“
                  </blockquote>
                  <hr class="fmstr-cmp-methodology-research__divider" />
                  <p class="fmstr-cmp-methodology-research__cite">
                    Branchenforschung zur Gestaltung von Fragebögen und Richtlinien für das Ausfüllen auf Mobilgeräten,
                    2025. Aus dem Englischen übersetzt.
                  </p>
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
          <section
            class="fmstr-cmp-who-builds-questionnaires"
            aria-labelledby="fmstr-cmp-who-builds-questionnaires-heading"
          >
            <div class="fmstr-cmp-who-builds-questionnaires__inner">
              <header class="fmstr-cmp-who-builds-questionnaires__header">
                <span class="fmstr-cmp-who-builds-questionnaires__eyebrow">Wer mit Formester arbeitet</span>
                <h2
                  id="fmstr-cmp-who-builds-questionnaires-heading"
                  class="fmstr-cmp-who-builds-questionnaires__heading"
                >
                  Wer mit Formester Fragebögen erstellt
                </h2>
                <p class="fmstr-cmp-who-builds-questionnaires__sub">
                  Sechs Teams, die regelmäßig Fragebögen verschicken. Jede Karte führt zu einer Vorlage, die Sie in
                  Sekunden übernehmen können.
                </p>
              </header>

              <div class="fmstr-cmp-who-builds-questionnaires__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-who-builds-questionnaires__card">
                  <span class="fmstr-cmp-who-builds-questionnaires__icon" aria-hidden="true">
                    <component :is="team.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-who-builds-questionnaires__title">{{ team.title }}</h3>
                  <p class="fmstr-cmp-who-builds-questionnaires__desc">{{ team.desc }}</p>
                  <a class="fmstr-cmp-who-builds-questionnaires__cta" :href="lp(team.path)">
                    {{ team.cta }}
                    <ArrowRight :size="14" aria-hidden="true" />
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
          <section class="fmstr-cmp-api-mcp-developers" aria-labelledby="fmstr-cmp-api-mcp-developers-heading">
            <div class="fmstr-cmp-api-mcp-developers__inner">
              <header class="fmstr-cmp-api-mcp-developers__header">
                <span class="fmstr-cmp-api-mcp-developers__eyebrow">Für Entwickler</span>
                <h2 id="fmstr-cmp-api-mcp-developers-heading" class="fmstr-cmp-api-mcp-developers__heading">
                  Ihre Fragebogendaten, bereit für die KI, die Sie schon nutzen
                </h2>
                <p class="fmstr-cmp-api-mcp-developers__sub">
                  Jede Antwort ist über die REST-API von Formester oder den MCP-Server abrufbar. Ihre KI-Agenten können
                  die Daten lesen, sobald sie eingehen, ohne Scraping und ohne Proxy.
                </p>
              </header>

              <div class="fmstr-cmp-api-mcp-developers__grid">
                <article class="fmstr-cmp-api-mcp-developers__card">
                  <span class="fmstr-cmp-api-mcp-developers__badge">Jeden KI-Agenten anbinden</span>
                  <h3 class="fmstr-cmp-api-mcp-developers__card-title">
                    MCP-Server für Claude, ChatGPT und jedes MCP-fähige Modell
                  </h3>
                  <div class="fmstr-cmp-api-mcp-developers__chips">
                    <span class="fmstr-cmp-api-mcp-developers__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Eigene Agenten</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp-developers__desc">
                    Verbinden Sie Claude oder ChatGPT direkt mit Formester. Fragen Sie: „Welche Befragten haben diese
                    Woche ein Lieferproblem gemeldet?“, „Bei welcher Frage brechen die meisten ab?“ oder „Fasse die
                    NPS-Kommentare dieser Woche nach Themen zusammen“. Der Agent liest die Antworten in Echtzeit. Kein
                    CSV-Export, kein Kopieren und Einfügen, kein Zusatzcode.
                  </p>
                  <a
                    class="fmstr-cmp-api-mcp-developers__cta"
                    href="https://docs.formester.com/formester-mcp-server.html"
                  >
                    MCP-Anleitung lesen (Englisch)
                    <ArrowRight :size="14" aria-hidden="true" />
                  </a>
                </article>

                <article class="fmstr-cmp-api-mcp-developers__card">
                  <span class="fmstr-cmp-api-mcp-developers__badge fmstr-cmp-api-mcp-developers__badge--alt"
                    >REST API v2</span
                  >
                  <h3 class="fmstr-cmp-api-mcp-developers__card-title">Oder bauen Sie direkt auf der REST-API auf</h3>
                  <div class="fmstr-cmp-api-mcp-developers__chips">
                    <span class="fmstr-cmp-api-mcp-developers__chip">Token per Self-Service</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Für die ganze Organisation</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Ab Business-Tarif</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp-developers__desc">
                    Unter app.formester.com/api erstellen Sie mit zwei Klicks ein Token für Ihre Organisation.
                    Übertragen Sie Antworten in ein Data Warehouse, starten Sie nachgelagerte Jobs oder bauen Sie ein
                    eigenes Dashboard. Webhooks werden ausgelöst, wenn eine Einreichung erstellt, geändert oder gelöscht
                    wird. Die API v1 gibt es weiterhin für ältere Integrationen auf Formularebene, neue Projekte sollten
                    aber mit v2 starten.
                  </p>
                  <a class="fmstr-cmp-api-mcp-developers__cta" href="https://docs.formester.com/formester-api.html">
                    API-Dokumentation lesen (Englisch)
                    <ArrowRight :size="14" aria-hidden="true" />
                  </a>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TemplateSection
      slug="survey-forms"
      description="Über vierzig Fragebogen-Vorlagen für Forschung, HR, Kundenfeedback und Hochschule. In jeder sind Fragenlogik, Punktevergabe und eine sinnvolle Reihenfolge der Felder schon eingerichtet. Sie ändern die Worte, der Aufbau funktioniert."
      :title="templatesTitle"
      :button="templatesButton"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-qm-privacy" aria-labelledby="fmstr-cmp-qm-privacy-heading">
            <div class="fmstr-cmp-qm-privacy__container">
              <div class="fmstr-cmp-qm-privacy__inner">
                <div class="fmstr-cmp-qm-privacy__text">
                  <span class="fmstr-cmp-qm-privacy__eyebrow">Datenschutz und Datenhoheit</span>
                  <h2 id="fmstr-cmp-qm-privacy-heading" class="fmstr-cmp-qm-privacy__heading">
                    Ihre Fragebogendaten gehören Ihnen. Wir trainieren nicht damit.
                  </h2>
                  <div class="fmstr-cmp-qm-privacy__body">
                    <p>
                      Das Briefing, mit dem Sie den Fragebogen beschreiben, die von der KI erstellten Fragen und die
                      Antworten der Teilnehmenden sind Kundendaten. Nach Abschnitt 4.4 unseres
                      Auftragsverarbeitungsvertrags (AVV) verwendet Formester Kundendaten nicht für das Training von
                      KI-Modellen, für Werbung, Analysen oder Marketing. Für die Anbindung an Google Gemini, die die
                      Fragen entwirft, gilt dieselbe Grenze.
                    </p>
                    <p>
                      Ihr Konto ist bei der Speicherung verschlüsselt, Antworten werden per TLS übertragen, und
                      Zahlungsdaten sind über Stripe zusätzlich mit AES-256 geschützt. Wir erfüllen DSGVO, UK GDPR und
                      CCPA. Nach SOC 2 oder ISO 27001 sind wir noch nicht zertifiziert, und das sagen wir auf der
                      Sicherheitsseite offen, statt etwas anderes anzudeuten. Für HIPAA unterzeichnen wir im
                      <a :href="lp('/enterprise/')">Enterprise-Tarif</a> ein BAA.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-qm-privacy__card">
                  <span class="fmstr-cmp-qm-privacy__pill">AVV §4.4 · Januar 2026</span>
                  <blockquote class="fmstr-cmp-qm-privacy__quote">
                    „Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder das Training von
                    Modellen der künstlichen Intelligenz oder des maschinellen Lernens, es sei denn, dies ist für die
                    Erbringung der Dienste unbedingt erforderlich.“
                  </blockquote>
                  <hr class="fmstr-cmp-qm-privacy__divider" />
                  <p class="fmstr-cmp-qm-privacy__cite">
                    Formester Data Processing Addendum (AVV), gültig ab Januar 2026. Aus dem Englischen übersetzt.
                  </p>
                  <div class="fmstr-cmp-qm-privacy__links">
                    <a :href="lp('/dpa/')">AVV lesen →</a>
                    <a :href="lp('/security/')">Sicherheit im Überblick →</a>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="cta" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools-qm" aria-labelledby="fmstr-cmp-more-ai-tools-qm-heading">
            <div class="fmstr-cmp-more-ai-tools-qm__inner">
              <header class="fmstr-cmp-more-ai-tools-qm__header">
                <span class="fmstr-cmp-more-ai-tools-qm__eyebrow">Mehr von Formester</span>
                <h2 id="fmstr-cmp-more-ai-tools-qm-heading" class="fmstr-cmp-more-ai-tools-qm__heading">
                  Weitere KI-Tools von Formester
                </h2>
                <p class="fmstr-cmp-more-ai-tools-qm__sub">
                  Wenn ein Fragebogen nicht das Richtige ist, passt vielleicht eines dieser Tools.
                </p>
              </header>

              <div class="fmstr-cmp-more-ai-tools-qm__grid">
                <a
                  v-for="tool in moreTools"
                  :key="tool.title"
                  class="fmstr-cmp-more-ai-tools-qm__card"
                  :href="tool.href"
                >
                  <span class="fmstr-cmp-more-ai-tools-qm__icon" aria-hidden="true">
                    <component :is="tool.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools-qm__card-title">{{ tool.title }}</h3>
                  <p class="fmstr-cmp-more-ai-tools-qm__desc">{{ tool.desc }}</p>
                  <span class="fmstr-cmp-more-ai-tools-qm__cta">{{ tool.title }} öffnen →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection title="Häufig gestellte Fragen" :faqList="faqList" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBeaker from '@/components/icons/IconBeaker.vue'
import IconBrain from '@/components/icons/IconBrain.vue'
import IconCalendarBlank from '@/components/icons/IconCalendarBlank.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconDocLines from '@/components/icons/IconDocLines.vue'
import IconGridSquares from '@/components/icons/IconGridSquares.vue'
import IconListDots from '@/components/icons/IconListDots.vue'
import IconListRows from '@/components/icons/IconListRows.vue'
import IconMessageSquare from '@/components/icons/IconMessageSquare.vue'
import IconMortarboard from '@/components/icons/IconMortarboard.vue'
import IconPen from '@/components/icons/IconPen.vue'
import IconShareNodes from '@/components/icons/IconShareNodes.vue'
import IconSquareCheck from '@/components/icons/IconSquareCheck.vue'
import IconTarget from '@/components/icons/IconTarget.vue'
import IconUsersDuo from '@/components/icons/IconUsersDuo.vue'
import { businessMonthly, personalMonthly } from '@/constants/plan.de'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/fragebogen-erstellen/'
const TITLE = 'Fragebogen erstellen: online und kostenlos | Formester'
const DESCRIPTION =
  'Erstellen Sie Ihren Fragebogen online und kostenlos: Fragen mit KI generieren, per Link oder QR-Code teilen und Antworten im Dashboard auswerten.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [{ text: 'Fragebogen online erstellen: kostenlos und mit KI', highlight: false, color: '#000000' }]
const heroDescription =
  'Erstellen Sie aus einem Prompt oder PDF in Sekunden einen vollständigen Fragebogen oder eine Umfrage. Fügen Sie Sprunglogik, Branding und Bewertungsskalen hinzu. Teilen Sie per Link, QR-Code oder E-Mail. Verfolgen Sie Antworten, Abschlussquoten und Abbrüche in Echtzeit. Forschungs-, HR- und Marketing-Teams sind in Sekunden fertig, nicht in Minuten.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    text: 'UX-Research-Fragebogen mit 8 Fragen, Likert-Skalen und Sprunglogik.',
  },
  {
    text: 'Fragebogen zum Mitarbeiterengagement mit 10 Likert-Fragen und NPS-Bewertung.',
  },
  {
    text: 'Fragebogen zur Kundenzufriedenheit mit NPS, CSAT und einem offenen Feedbackfeld.',
  },
]
const heroFooterItems = [
  { text: 'Kostenlos starten, keine Kreditkarte nötig' },
  { text: 'Keine Programmierkenntnisse nötig' },
  { text: 'Von über 56.000 Nutzern verwendet' },
]

const trustbadgesTitle = [
  { text: 'Über 56.000 Unternehmen weltweit vertrauen Formester', highlight: false, color: '#475467', bold: false },
]

// Same shape as the CMS media fields FeatureShowcase and ThreeColBenefits read.
const strapiImage = (url, alt, width, height) => ({ imageAlt: alt, imageUrl: null, image: { url, width, height } })
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const stepsTitle = [{ text: 'Online-Fragebogen kostenlos erstellen in vier Schritten', highlight: false }]
const steps = [
  {
    id: 493,
    title: 'Mit einer Vorlage, einem Prompt oder einem PDF starten',
    description:
      'Nutzen Sie eine der kostenlosen, fertigen Vorlagen oder lassen Sie den KI-Fragebogen-Generator aus Ihrem Prompt einen Fragebogen erstellen. So müssen Sie nicht jede Frage selbst formulieren und haben einen soliden Ausgangspunkt.',
    cardImage: strapiImage(`${S3}Component_934_f8fc4b4797.png`, 'Screenshot des KI-Generators in Formester', 682, 521),
  },
  {
    id: 491,
    title: 'Fragetypen, Verzweigungen und Branding anpassen',
    description_markdown: `Im [Drag-and-Drop-Editor](${lp('/features/drag-and-drop-form-builder/')}) fügen Sie Fragen einfach hinzu oder entfernen sie. Ergänzen Sie erweiterte Felder wie Bewertungen oder Skalen und gestalten Sie den Fragebogen mit Ihrem eigenen Branding.`,
    cardImage: strapiImage(
      `${S3}a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg`,
      'Screenshot der Branding-Einstellungen in Formester',
      682,
      521,
    ),
  },
  {
    id: 498,
    title: 'Testen, Regeln festlegen und absichern',
    description:
      'Verbessern Sie Ihren Fragebogen mit Funktionen wie Verzweigungen, Formular-Limit und automatischem Speichern. Damit führen Sie Befragte reibungsloser durch den Fragebogen und sammeln die Daten, die Sie brauchen, effizient und ansprechend.',
    cardImage: strapiImage(
      `${S3}Component_942_1cfab7e277.png`,
      'Screenshot der bedingten Logik in Formester',
      682,
      521,
    ),
  },
  {
    id: 492,
    title: 'Veröffentlichen, teilen und Antworten verfolgen',
    description:
      'Teilen Sie Ihren Fragebogen über mehrere Kanäle: in sozialen Netzwerken, per E-Mail oder als QR-Code. Sie können ihn auch auf Ihrer Website einbetten oder mit mehreren Nutzern gemeinsam im Team daran arbeiten.',
    cardImage: strapiImage(
      `${S3}Component_931_6d1d4e253f.png`,
      'Screenshot der Optionen zum Veröffentlichen in Formester',
      682,
      521,
    ),
  },
]

const glanceRows = [
  {
    icon: IconListRows,
    name: 'Eingaben für die KI',
    meta: 'Drei bestätigte Quellen',
    desc: 'Ein Prompt in eigenen Worten, eine Fragenliste oder ein PDF-Upload mit bis zu 100 MB im Free-Tarif. DOCX, PPT, Bilder und URLs werden derzeit nicht unterstützt.',
    pills: ['Prompt', 'Fragenliste', 'PDF-Upload'],
  },
  {
    icon: IconGridSquares,
    name: 'Fragetypen',
    meta: 'Von der KI oder selbst hinzugefügt',
    desc: 'Einfachauswahl, Mehrfachauswahl, Dropdown, Bildauswahl, Matrix, Bewertung, Likert-Skala, kurze Antwort, Absatz, Datei-Upload und Unterschrift. Die KI erstellt automatisch Einfachauswahl, Mehrfachauswahl, Dropdown und wahr oder falsch. Andere Typen fügen Sie von Hand hinzu.',
    pills: ['Likert-Skala', 'Mehrfachauswahl', 'Offene Fragen', 'Bewertung', 'Matrix', 'Datei-Upload'],
  },
  {
    icon: IconShareNodes,
    name: 'Teilen',
    meta: 'Web, Smartphone, vor Ort',
    desc: 'Direkter Link, E-Mail, QR-Code (JPEG, SVG, PNG) und Einbettung direkt in die Seite, als Popup, Sidebar, Seitentab, Popover oder Vollbild. Natives Teilen auf WordPress, Webflow, Wix, Shopify und Canva. Eigene Subdomain in den Business-Tarifen.',
    pills: ['Link', 'QR-Code', 'Einbettung', 'Popup', 'WordPress', 'Webflow', 'Shopify'],
  },
  {
    icon: IconChartLine,
    name: 'Auswertung und Export',
    meta: 'Dashboard in Echtzeit',
    desc: 'Abschlussquote, Abbruchquote pro Seite, Bearbeitungszeit, Zusammenfassung pro Frage und ein Dashboard für unvollständige Einreichungen. CSV-Export, PDF pro Einreichung, API-Zugriff in den Business-Tarifen, Verbindung zu GA4 und GTM und ein MCP-Server für KI-Agenten.',
    pills: ['Abschlussrate', 'Abbrüche', 'Verweildauer pro Seite', 'CSV / PDF', 'GA4'],
  },
]

const qualityChecks = [
  { name: 'Suggestivfragen', text: ', die Befragte zu einer bestimmten Antwort drängen.' },
  {
    name: 'Doppelfragen',
    text: ', die zwei Dinge auf einmal abfragen und Antworten liefern, die sich nicht auswerten lassen.',
  },
  {
    name: 'Absolute Formulierungen',
    text: ' mit „immer“, „nie“ oder „jeder“, die bei einem abgestuften Merkmal nur Ja oder Nein zulassen.',
  },
  {
    name: 'Wertende Skalen',
    text: ', deren Antwortoptionen selbst schon ein Urteil enthalten („ausgezeichnet / schlecht“).',
  },
  {
    name: 'Reihenfolgeeffekte',
    text: ', bei denen eine Frage die nächste beeinflusst. Der Hinweis zum Umsortieren erscheint im Editor.',
  },
]

const compareRows = [
  {
    label: 'Was es ist',
    questionnaire: 'Das Instrument: eine strukturierte Reihe von Fragen.',
    survey: 'Der ganze Forschungsprozess: Planung, Stichprobe, Verteilung, Auswertung.',
    form: 'Eine Eingabemaske für einzelne Vorgänge.',
  },
  {
    label: 'Wofür',
    questionnaire: 'Einstellungen, Meinungen und Verhalten messen. Arbeit auf Forschungsniveau.',
    survey: 'Ergebnisse auf eine Grundgesamtheit übertragen. Statistische Auswertung.',
    form: 'Buchen, anmelden, bewerben, bezahlen, Kontakt aufnehmen.',
  },
  {
    label: 'Stichprobe',
    questionnaire: 'Oft klein und gezielt ausgewählt.',
    survey: 'Groß genug für belastbare Aussagen (meist über 100).',
    form: 'Eine Person pro Einreichung.',
  },
  {
    label: 'Fragetypen',
    questionnaire: 'Likert, Bewertung, Rangfolge, offene Fragen, Mehrfachauswahl.',
    survey: 'Wie beim Fragebogen, dazu Screening-Fragen und Quoten.',
    form: 'Einzeilige Eingabe, Dropdown, Datei-Upload. Logik optional.',
  },
  {
    label: 'Bearbeitungszeit',
    questionnaire: '5 bis 12 Minuten.',
    survey: 'Wie beim verwendeten Fragebogen.',
    form: 'Ziel: unter 2 Minuten.',
  },
]

const benchmarks = [
  {
    useCase: 'Kundenfeedback (Web, E-Mail)',
    rate: '20 bis 30 %',
    lift: 'Kurze Formulare, für Smartphones gestaltet, eigenes Branding',
  },
  {
    useCase: 'Mitarbeiterengagement und Pulsbefragungen',
    rate: '30 bis 50 %',
    lift: 'Unterstützung durch Führungskräfte, Zeit zum Ausfüllen während der Arbeitszeit, Anonymität',
  },
  {
    useCase: 'Patientenaufnahme im Gesundheitswesen',
    rate: '30 bis 40 %',
    lift: 'Bekannte Angaben vorausfüllen, einfache Sprache',
  },
  {
    useCase: 'Demo- oder Testformular (B2B-SaaS)',
    rate: '30 bis 38 %',
    lift: 'Logik, die nicht relevante Felder ausblendet',
  },
  { useCase: 'E-Commerce nach dem Kauf', rate: '28 bis 35 %', lift: 'Innerhalb von 48 Stunden nach dem Kauf senden' },
  { useCase: 'Anfrage zu Immobilien', rate: '25 bis 35 %', lift: 'Für Smartphones gestaltet, höchstens drei Fragen' },
  {
    useCase: 'Fragebogen per SMS oder WhatsApp',
    rate: '40 bis 50 %',
    lift: 'Eine Frage pro Nachricht, Antwort per Tippen',
  },
]

const benefitsTitle = [{ text: 'Der KI-Fragebogen-Generator für echte Forschung', highlight: false }]
// The icons are decorative, so the alt text falls back to each card's title.
const benefits = [
  {
    id: 500,
    title: 'Vorlagen, die zu echter Forschung passen',
    description:
      'Wählen Sie aus Vorlagen für Marktforschung, Mitarbeiterengagement, Kundenzufriedenheit, NPS, Likert-Bewertungen, Kursevaluationen und Event-Feedback. In jeder Vorlage sind Fragenlogik und Punktevergabe schon eingerichtet. Sie ändern die Worte, der Aufbau bleibt gleich.',
    cardImage: strapiImage(`${S3}flexible_289850105c.svg`, '', 69, 69),
  },
  {
    id: 497,
    title: 'KI-Fragen aus einem PDF, einer Liste oder einem Prompt',
    description:
      'Fügen Sie ein Forschungsbriefing ein und erhalten Sie einen vollständigen Fragebogen. Laden Sie ein PDF hoch (Studienprotokoll, Schulungsunterlagen, Kursübersicht), und die KI stellt Fragen auf Grundlage des Dokuments. Oder fügen Sie Ihre vorhandene Fragenliste ein und lassen Sie die KI sie strukturieren, mit Punkten versehen und Sprunglogik anwenden.',
    cardImage: strapiImage(`${S3}payment_processing_3f1b353410.svg`, '', 68, 68),
  },
  {
    id: 496,
    title: 'Eigenes Branding',
    description:
      'Fügen Sie Ihr Logo, Ihre Farben, Ihre Schriften und eine eigene Domain hinzu. So passt der Fragebogen zu Ihrer Kampagne oder Studie.',
    cardImage: strapiImage(`${S3}legal_document_signatures_3d7c2e2658.svg`, '', 69, 69),
  },
  {
    id: 499,
    title: 'Intelligente Logik und Personalisierung',
    description:
      'Blenden Sie Fragen je nach vorherigen Antworten ein oder aus und richten Sie Verzweigungen ein. Überspringen Sie ganze Abschnitte, die für jemanden nicht gelten. Übernehmen Sie frühere Antworten als Kontext in spätere Fragen. Beschreiben Sie Verzweigungen in eigenen Worten („Wenn die Rolle Freelancer ist, Abschnitt zum Gehalt ausblenden“), und Formester setzt sie um.',
    cardImage: strapiImage(`${S3}integrations_f083da9aaf.svg`, '', 69, 69),
  },
  {
    id: 495,
    title: 'Über 1.000 Integrationen, Webhooks und ein MCP-Server',
    description:
      'Native Verbindungen zu HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, GA4, n8n, Pabbly Connect, Mailgun, SendGrid und Outlook. Alles Weitere verbinden Sie über Zapier. Für Entwickler bietet Formester eine öffentliche REST-API und einen MCP-Server, damit Claude oder ChatGPT Antworten direkt lesen können.',
    cardImage: strapiImage(`${S3}connected_cefd076a47.svg`, '', 69, 69),
  },
  {
    id: 501,
    title: 'Berichte und Erkenntnisse in Echtzeit',
    description:
      'Sehen Sie Antworten in Echtzeit eingehen. Das Dashboard zeigt die Abschlussquote, die Abbruchquote pro Seite, die durchschnittliche Bearbeitungszeit und eine Auswertung pro Frage für Auswahl- und Bewertungsfelder. Unvollständige Einreichungen erfassen die Antworten von Personen, die nie auf Absenden geklickt haben. So gehen Ihnen keine Erkenntnisse verloren.',
    cardImage: strapiImage(`${S3}robust_analytics_cd40e12719.svg`, '', 69, 68),
  },
]

const featuresTitle = [
  { text: 'Starke Funktionen, die Forschungs-, Marketing- und Ops-Teams wirklich nutzen', highlight: false },
]
const features = [
  {
    id: 490,
    title: 'Verzweigungen',
    description:
      'Blenden Sie ganze Abschnitte je nach vorherigen Antworten ein oder aus. Forschende sehen den Abschnitt für Forschende, Mitarbeitende den für Mitarbeitende, und niemand sieht, was nicht zutrifft. Verzweigungen lassen den Fragebogen kürzer wirken und erhöhen so die Abschlussquote.',
    cardImage: strapiImage(
      `${S3}Component_942_1cfab7e277.png`,
      'Screenshot der bedingten Logik in Formester',
      682,
      521,
    ),
  },
  {
    id: 488,
    title: 'Unvollständige Einreichungen wiederherstellen',
    description_markdown:
      'Erfassen Sie die Antworten von Personen, die den Tab bei Frage 12 schließen. Das Dashboard zeigt unvollständige Antworten neben den vollständigen. So sehen Sie, wo Befragte abbrechen und was sie vorher geantwortet haben. Viele einfache Formular-Tools werfen unvollständige Daten weg, Formester nicht.',
    cardImage: strapiImage(
      `${S3}Component_925_09c922c915.svg`,
      'Screenshot der unvollständigen Einreichungen in Formester',
      682,
      521,
    ),
  },
  {
    id: 487,
    title: 'Automatische E-Mails mit Bedingungen',
    description:
      'Schicken Sie eine Folge-E-Mail, sobald jemand eine Antwort absendet. Passen Sie die E-Mail an die Antwort an (anderer Text für Promotoren und Kritiker, anderer Anhang für Interessierte und für Personen, die noch vergleichen). So bedanken Sie sich, leiten weiter, vereinbaren Termine oder starten den nächsten Schritt.',
    cardImage: strapiImage(
      `${S3}a_screenshot_of_formester_s_email_autoresponder_ui_d2039cda00.svg`,
      'Screenshot der automatischen E-Mails in Formester',
      682,
      522,
    ),
  },
  {
    id: 489,
    title: 'Punktevergabe und gewichtete Rangfolge',
    description:
      'Vergeben Sie Punkte pro Antwort, gewichten Sie manche Fragen stärker als andere und legen Sie Bestehensgrenzen fest. Das hilft bei Lead-Scoring, NPS-Berechnungen, Mitarbeiterbewertungen und Prüfungen im Studium. Zeigen Sie die Punktzahl auf der Dankesseite oder nur für Admins an.',
    cardImage: strapiImage(
      `${S3}create_interactive_forms_6bf83e19cf.svg`,
      'Screenshot der Punktevergabe in Formester',
      486,
      287,
    ),
  },
  {
    id: 485,
    title: 'Formular-Limit',
    description:
      'Begrenzen Sie den Fragebogen auf eine Anzahl an Antworten, einen Zeitraum oder eine Regel pro Person (eine Einreichung pro E-Mail-Adresse oder IP-Adresse). Das hilft bei Zielgrößen für Stichproben, zeitlich begrenzten Studien und exklusiven Aktionen.',
    cardImage: strapiImage(
      `${S3}Component_926_c9c3c80b09.svg`,
      'Screenshot des Startdatums für Einreichungen in Formester',
      682,
      522,
    ),
  },
  {
    id: 486,
    title: 'QR-Codes',
    description:
      'Machen Sie Ihren Fragebogen mit einem eigenen QR-Code leichter zugänglich. Befragte scannen den Code einfach mit dem Smartphone und öffnen den Fragebogen sofort.',
    cardImage: strapiImage(
      `${S3}Component_925_3_35ae251d81.svg`,
      'Screenshot eines eigenen QR-Codes in Formester',
      682,
      521,
    ),
  },
]

const questionTypes = [
  {
    icon: IconChartColumns,
    color: 'blue',
    title: 'Likert-Skala',
    desc: 'Um die Stärke einer Einstellung oder Meinung zu messen. Fünf oder sieben Stufen. Formulieren Sie ausgewogen. Fragen Sie nicht „Wie stark stimmen Sie zu?“, wenn Sie auch neutrale Antworten wollen.',
  },
  {
    icon: IconSquareCheck,
    color: 'green',
    title: 'Mehrfachauswahl',
    desc: 'Für demografische Angaben, Fakten oder feste Kategorien. Leicht auszuwerten und schnell zu beantworten. Bieten Sie auf dem Smartphone höchstens 5 bis 7 Optionen an. Fügen Sie die Option Sonstiges nur hinzu, wenn Sie die offenen Antworten auch lesen.',
  },
  {
    icon: IconPen,
    color: 'orange',
    title: 'Offene Fragen',
    desc: 'Für Themen, die Sie noch nicht kennen, oder wenn Sie die Worte der Befragten selbst lesen wollen. Offene Fragen senken die Abschlussquote. Stellen Sie höchstens drei pro Fragebogen.',
  },
  {
    icon: IconListDots,
    color: 'violet',
    title: 'Rangfolge',
    desc: 'Wenn Sie eine Reihenfolge der Vorlieben bei mehr als drei Optionen brauchen. Auf dem Smartphone besser vermeiden (Drag-and-Drop ist dort fummelig). Nutzen Sie stattdessen Paarvergleiche, wenn Befragte am Smartphone antworten.',
  },
]

const teams = [
  {
    icon: IconBeaker,
    title: 'Marktforschung',
    desc: 'Fragebögen zur Markenbekanntheit, Konzepttests für Produkte, Segmentierungsstudien. Sprunglogik für Screening-Fragen, berechnete Felder für den fortlaufenden NPS und ein Testlauf, bevor der Fragebogen an ein Panel geht.',
    cta: 'Vorlage für Marktforschung',
    path: '/templates/market-research-survey-701/',
  },
  {
    icon: IconUsersDuo,
    title: 'HR- und People-Teams',
    desc: 'Pulsbefragungen, Onboarding-Check-ins, Austrittsgespräche, Feedback zu Schulungen. Anonyme Einreichungen, geplanter Versand und Dashboards mit der Abschlussquote pro Team.',
    cta: 'Vorlage für Mitarbeiterbefragungen',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconMessageSquare,
    title: 'Customer Success',
    desc: 'NPS, CSAT, Nachfassen nach Support-Fällen, Analyse des Abwanderungsrisikos. Automatische E-Mails je nach Promotor oder Kritiker, Integration mit HubSpot und Wiederherstellung unvollständiger Einreichungen.',
    cta: 'CSAT-Vorlage',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconTarget,
    title: 'Marketing und Leadgenerierung',
    desc: 'Fragebögen zur Lead-Qualifizierung, Bewertung für Gated Content, Umfragen zu Content-Vorlieben. Berechnete Felder für den Lead-Score, Verzweigungen je nach Persona und native Übertragung an HubSpot.',
    cta: 'Vorlagen für Leadgenerierung',
    path: '/templates/categories/lead-generation/',
  },
  {
    icon: IconCalendarBlank,
    title: 'Events und Operations',
    desc: 'Anmeldungen vor dem Event, Abstimmungen währenddessen, Zufriedenheit danach. Verteilung per QR-Code, Wiederherstellung unvollständiger Einreichungen im Offline-Modus und mehrere Sprachen für internationale Events.',
    cta: 'Vorlage für Event-Feedback',
    path: '/templates/event-feedback-survey-698/',
  },
  {
    icon: IconMortarboard,
    title: 'Forschung an Hochschulen',
    desc: 'Fragebögen für Kursarbeiten, Feldforschung für Abschlussarbeiten, Feedback im Unterricht, hochschulweite Pulsbefragungen. Anonyme Einreichungen, Fragenentwürfe mit KI und CSV-Export für SPSS oder R.',
    cta: 'Vorlagen für Analysen und Bewertungen',
    path: '/templates/categories/analysis-and-assessment/',
  },
]

const templatesTitle = [{ text: 'Fragebogen-Vorlagen mit fertigem Aufbau', highlight: false }]
const templatesButton = { link: lp('/templates/categories/survey-forms/'), text: 'Weitere Vorlagen' }

const testimonialsHeading = [
  { text: 'Das sagen unsere Kunden, nachdem sie ihre Fragebögen veröffentlicht haben', highlight: false },
]
// Translated from the English reviews on pages/questionnaire-maker.vue; the section says so.
// Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Beitragseinreichungen, die Erfassung von Leads, Feedback und Umfragen. Einfacher geht es nicht.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist für mich eine der großen Stärken des Produkts. Außerdem beantwortet der Gründer selbst Fragen und klärt Unklarheiten. Das erlebt man nicht alle Tage.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'Der KI-Formular-Generator von Formester bietet viele Anpassungsmöglichkeiten. Online-Formulare lassen sich sehr einfach erstellen. Die erstellten Formulare sind benutzerfreundlich und funktionieren auf dem Smartphone und am Desktop. Wir können auch eigene Designs erstellen. Datei-Uploads sind in Umfragen ebenfalls möglich. Mir gefällt, wie einfach ich in wenigen Minuten Formulare erstellen kann, ganz ohne Programmierkenntnisse. Die Oberfläche ist sehr ansprechend und leicht zu bedienen. Vorkenntnisse braucht man keine.',
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'Wir haben vorher etwa 4 Quiz-Tools für unseren Lead-Funnel ausprobiert, und ehrlich gesagt ist das hier das einzige, das mich am Ende nicht genervt hat. Die KI hat den Großteil der Arbeit erledigt, und die Anpassungen funktionieren wirklich.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Sehr intuitiv, und die Umfragen sehen direkt richtig professionell aus. Vor allem: Ich habe mir eine eigene Bewertungsskala gewünscht, und sie war innerhalb weniger Stunden fertig. Ein hervorragender Support, eindeutig besser als bei Jotform.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Ich ziehe gerade meine Formulare von Paperform um, das ich über 4 Jahre genutzt habe. Bisher bin ich begeistert! Die eingebetteten Formulare und Pop-ups von Paperform auf meinen Websites und denen meines Mannes habe ich schon durch Formester-Formulare ersetzt.',
  },
]

// Only the first button renders; without a link it opens the German sign-up.
const cta = {
  title: [{ text: 'Erstellen Sie einen Fragebogen, den Befragte bis zum Ende ausfüllen' }],
  description:
    'Free-Tarif: unbegrenzte Fragebögen und Antworten, KI-Generator, alle Feldtypen und Abbruchanalysen. Für den Start brauchen Sie keine Kreditkarte.',
  buttons: [{ text: 'Kostenlos starten' }],
}

const moreTools = [
  {
    icon: IconDocLines,
    title: 'KI-Formular-Generator',
    desc: 'Erstellen Sie jedes Formular aus einem Prompt oder PDF. In Minuten fertig.',
    href: lp('/ai-form-generator/') + '#ai-form-builder',
  },
  {
    icon: IconChartColumns,
    title: 'KI-Umfragegenerator',
    desc: 'Erstellen Sie eine vollständige Umfrage aus einer Beschreibung, mit Logik, Branding und Auswertung.',
    href: lp('/ai-survey-generator/'),
  },
  {
    icon: IconBrain,
    title: 'KI-Quiz-Generator',
    desc: 'Erstellen Sie automatisch Quizze mit Punkten, steuerbaren Wiederholungen und Weiterleitung je nach Ergebnis.',
    href: lp('/ai-quiz-maker/'),
  },
]

const faqList = [
  {
    id: 193,
    header: 'Was ist ein Fragebogen-Generator?',
    body: 'Mit einem Fragebogen-Generator erstellen und teilen Sie Fragebögen online. Sie fügen Fragen hinzu, passen das Design an und sammeln die Antworten an einem Ort, ganz ohne technische Kenntnisse.',
  },
  {
    id: 188,
    header: 'Kann ich mit Formester einen Fragebogen kostenlos erstellen?',
    body: `Ja. Der Free-Tarif enthält unbegrenzte Fragebögen, unbegrenzte Antworten, alle Feldtypen, den KI-Fragebogen-Generator, Abbruchanalysen, Zahlungen und Vorlagen. Bedingte Logik und PDF-Export gibt es ab dem Personal-Tarif (${personalMonthly.price} pro Monat). Eigene URLs und Plätze für Teammitglieder gibt es ab dem Business-Tarif (${businessMonthly.price} pro Monat). Für den Start brauchen Sie keine Kreditkarte. Alle Preise in US-Dollar.`,
  },
  {
    id: 191,
    header: 'Wie erstelle ich einen Fragebogen online?',
    body: 'Sie haben drei Möglichkeiten: Wählen Sie eine Vorlage aus der Kategorie Fragebögen, fügen Sie ein Briefing ein und lassen Sie den KI-Generator den Aufbau erstellen, oder laden Sie ein PDF hoch (Studienprotokoll, Schulungsunterlagen, Kursübersicht), auf dem die KI die Fragen aufbaut. Danach bearbeiten Sie den Fragebogen, wenden Ihr Branding an, legen Sprunglogik fest und teilen ihn per Link, QR-Code oder Einbettung.',
  },
  {
    id: 190,
    header: 'Wie funktioniert der KI-Fragebogen-Generator?',
    body: 'Beschreiben Sie den Fragebogen („Zufriedenheit nach einer B2B-Konferenz, 12 Fragen, überwiegend Likert“), laden Sie ein PDF als Grundlage hoch oder fügen Sie eine Liste von Fragen ein, die die KI formatiert und mit Punkten versieht. Die KI liefert einen vollständigen Entwurf, in dem Feldtypen, Sprunglogik und Punktevergabe schon eingerichtet sind. Sie bearbeiten ihn vor dem Veröffentlichen. Laut unserem AVV werden Ihre Prompts und Uploads nicht verwendet, um die KI zu trainieren oder Ihnen Werbung zu zeigen.',
  },
  {
    id: 189,
    header: 'Welche Fragetypen kann ich verwenden?',
    body: 'Einfachauswahl, Mehrfachauswahl, Dropdown, Bewertung, Likert-Skala, Matrix, Bildauswahl, kurze Antwort, Absatz, Datei-Upload und Unterschrift. Der KI-Generator erstellt Einfachauswahl, Mehrfachauswahl, Dropdown und wahr oder falsch automatisch. Die übrigen Typen fügen Sie von Hand hinzu, sobald die KI den Aufbau erstellt hat.',
  },
  {
    id: 192,
    header: 'Was ist eine Verzweigung im Fragebogen?',
    body: 'Bei einer Verzweigung sieht eine Person je nach ihrer vorherigen Antwort andere Fragen. So bleibt der Fragebogen relevant, und Sie erhalten genauere Antworten.',
  },
  {
    id: 1505,
    header: 'Kann ich Antworten erfassen, wenn jemand den Fragebogen nicht beendet?',
    body: 'Ja. Mit der Wiederherstellung unvollständiger Einreichungen erfassen Sie Antworten auch dann, wenn jemand den Fragebogen vor dem Ende verlässt.',
  },
  {
    id: 1506,
    header: 'Wie kann ich meinen Fragebogen teilen?',
    body: 'Teilen Sie Ihren Fragebogen per direktem Link, E-Mail oder QR-Code oder betten Sie ihn auf Ihrer Website ein. So können alle von jedem Gerät aus antworten.',
  },
  {
    id: 1721,
    header: 'Was ist der Unterschied zwischen einem Fragebogen und einer Umfrage?',
    body: 'Ein Fragebogen ist das Instrument: eine strukturierte Reihe schriftlicher Fragen, mit der Sie bestimmte Informationen erheben. Eine Umfrage ist der ganze Forschungsprozess, der den Fragebogen nutzt, mit Stichprobe, Verteilung und Auswertung. Ein Anamnesebogen ist ein Fragebogen. Eine Studie, die ihn bei 400 Patienten einsetzt, ist eine Umfrage. Mit Formester erstellen Sie den Fragebogen und führen die Umfrage von Anfang bis Ende durch.',
  },
  {
    id: 1722,
    header: 'Wie lang sollte ein Fragebogen sein?',
    body: "Für die meisten Zwecke 10 bis 15 Fragen und weniger als 10 Minuten. Laut einer Studie von Drag'nSurvey liegt die Abschlussquote bei Umfragen unter 10 Minuten über 80 Prozent, bei langen Umfragen bei etwa 20 Prozent. Wenn Sie mehr Tiefe brauchen, teilen Sie die Befragung auf: in einen kurzen Screener mit weniger als 5 Fragen und einen Folgefragebogen nur für geeignete Befragte.",
  },
  {
    id: 1723,
    header: 'Werden die Daten meiner Befragten zum Training von KI verwendet oder an Werbetreibende verkauft?',
    body: 'Nein. Laut dem AVV von Formester werden Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining verwendet. Die Daten werden bei der Übertragung (TLS) und bei der Speicherung verschlüsselt. Einmal im Jahr führt ein externer Anbieter Penetrationstests durch. Formester ist DSGVO-konform. Den aktuellen Stand finden Sie auf der Sicherheitsseite.',
  },
  {
    id: 1724,
    header: 'Kann ich mit Formester einen Fragebogen für eine wissenschaftliche Studie erstellen?',
    body: 'Ja. Der Free-Tarif unterstützt unbegrenzte Antworten und enthält anonyme Einreichungen, die Wiederherstellung unvollständiger Einreichungen, alle Feldtypen und den CSV-Export für SPSS oder R. Der KI-Generator kann Fragen aus dem PDF eines Studienprotokolls entwerfen.',
  },
]

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: DESCRIPTION },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'Fragebogen erstellen, Fragebogen online erstellen, Fragebogen kostenlos erstellen, Online-Fragebogen, Fragebogen-Generator, Likert-Skala, KI-Fragebogen',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://formester.com/#organization',
      url: 'https://formester.com/',
      logo: 'https://formester.com/logo.svg',
      name: 'Formester',
      email: 'support@formester.com',
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: '49D, Jugsalai',
          addressLocality: 'Jamshedpur',
          addressCountry: 'India',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: '2035 Sunset Lake',
          addressRegion: 'Delaware',
          addressCountry: 'United States',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@formester.com',
        url: 'https://formester.com/contact',
      },
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://formester.com/#website',
      url: 'https://formester.com/',
      name: 'Formester',
      publisher: { '@id': 'https://formester.com/#organization' },
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      headline: heroTitle[0].text,
      description: DESCRIPTION,
      inLanguage: 'de',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
        { '@type': 'ListItem', position: 2, name: 'Fragebogen erstellen', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Formester Fragebogen-Generator',
      inLanguage: 'de',
      description:
        'Online-Fragebogen-Generator mit Vorlagen, KI-generierten Fragen, bedingter Logik und Auswertungen. Der Free-Tarif enthält unbegrenzte Fragebögen und Antworten mit allen Feldtypen.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/de/preise/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        // The paid plans are billed monthly.
        ...(i > 0 && {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: amount(plan),
            priceCurrency: 'USD',
            billingIncrement: 'P1M',
          },
        }),
      })),
      aggregateRating: {
        '@type': 'AggregateRating',
        bestRating: '5',
        ratingValue: '4.7',
        reviewCount: '33',
        worstRating: '1',
      },
      operatingSystem: 'Web',
      applicationCategory: 'BusinessApplication',
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      inLanguage: 'de',
      mainEntity: faqList.map(({ header, body }) => ({
        '@type': 'Question',
        name: header,
        acceptedAnswer: { '@type': 'Answer', text: body },
      })),
    },
  ],
})
</script>

<style scoped src="../../assets/css/pages/questionnaire-maker.css"></style>
