<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Umfrage generieren"
      placeholder="Beschreiben Sie Ihre Umfrage, zum Beispiel eine Pulsbefragung für ein Vertriebsteam mit 40 Personen, 8 Fragen, Zustimmungsskalen und zwei offenen Fragen …"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-survey-previews" aria-labelledby="fmstr-cmp-survey-previews-title">
            <div class="fmstr-cmp-survey-previews__container">
              <header class="fmstr-cmp-survey-previews__header">
                <span class="fmstr-cmp-survey-previews__eyebrow">So funktioniert es</span>
                <h2 id="fmstr-cmp-survey-previews-title" class="fmstr-cmp-survey-previews__title">
                  Drei echte Umfragen, in unter einer Minute erstellt
                </h2>
                <p class="fmstr-cmp-survey-previews__intro">
                  Derselbe Generator, drei verschiedene Ausgangspunkte: ein Prompt, ein PDF und eine Vorlage. Scrollen
                  Sie in den Karten, um die erstellten Fragen zu sehen.
                </p>
              </header>
              <div class="fmstr-cmp-survey-previews__grid">
                <div v-for="card in previewCards" :key="card.name" class="fmstr-cmp-survey-previews__col">
                  <article class="fmstr-cmp-survey-previews__card">
                    <div class="fmstr-cmp-survey-previews__head">
                      <span class="fmstr-cmp-survey-previews__cat">{{ card.cat }}</span>
                      <h3 class="fmstr-cmp-survey-previews__name">{{ card.name }}</h3>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>{{ card.sourceLabel }}:</b> {{ card.source }}
                      </p>
                      <p class="fmstr-cmp-survey-previews__meta"><b>Ergebnis:</b> {{ card.output }}</p>
                      <div class="fmstr-cmp-survey-previews__pills">
                        <span>{{ card.questions.length }} Fragen</span><span>{{ card.duration }}</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__body">
                      <div v-for="(q, i) in card.questions" :key="q.text" class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Frage {{ i + 1 }} · {{ q.type }}</div>
                        <div class="fmstr-cmp-survey-previews__qt">{{ q.text }}</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__foot">{{ card.foot }}</div>
                  </article>
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder"
                    >Diesen Entwurf im Editor öffnen →</a
                  >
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
          <section class="fmstr-cmp-attributes" aria-labelledby="fmstr-cmp-attributes-title">
            <div class="fmstr-cmp-attributes__container">
              <header class="fmstr-cmp-attributes__header">
                <span class="fmstr-cmp-attributes__eyebrow">Was die KI annimmt</span>
                <h2 id="fmstr-cmp-attributes-title" class="fmstr-cmp-attributes__title">
                  Was der KI-Umfragegenerator annimmt, erstellt und verbindet
                </h2>
                <p class="fmstr-cmp-attributes__intro">
                  Drei Wege zum Start, drei Formate, die entstehen, sechs Arten zu teilen und eine Liste nativer
                  Integrationen auf einen Blick.
                </p>
              </header>
              <div class="fmstr-cmp-attributes__rows">
                <div v-for="row in attributeRows" :key="row.label" class="fmstr-cmp-attributes__row">
                  <div class="fmstr-cmp-attributes__label">
                    <span class="fmstr-cmp-attributes__tile" aria-hidden="true"
                      ><component :is="row.icon" :size="20"
                    /></span>
                    <span class="fmstr-cmp-attributes__label-text"
                      ><strong>{{ row.label }}</strong
                      ><span>{{ row.sub }}</span></span
                    >
                  </div>
                  <div class="fmstr-cmp-attributes__value">
                    <p>{{ row.text }}</p>
                    <div class="fmstr-cmp-attributes__chips">
                      <span v-for="chip in row.chips" :key="chip" class="fmstr-cmp-attributes__chip">{{ chip }}</span>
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
          <section class="fmstr-cmp-asg-quality-control" aria-labelledby="fmstr-cmp-asg-quality-control-heading">
            <div class="fmstr-cmp-asg-quality-control__container">
              <div class="fmstr-cmp-asg-quality-control__inner">
                <div class="fmstr-cmp-asg-quality-control__text">
                  <span class="fmstr-cmp-asg-quality-control__eyebrow">Qualität der Fragen</span>
                  <h2 id="fmstr-cmp-asg-quality-control-heading" class="fmstr-cmp-asg-quality-control__heading">
                    Verzerrte Fragen erkennen, bevor die Umfrage startet
                  </h2>
                  <div class="fmstr-cmp-asg-quality-control__body">
                    <p>
                      Suggestive, unterstellende, doppelte, absolute und wertende Formulierungen werden vor dem Versand
                      markiert. Der Generator gibt nicht vor, perfekt zu sein. Die letzte Prüfung findet im Editor
                      statt, mit Hinweisen auf Verzerrungen direkt neben der betroffenen Frage.
                    </p>
                    <p>
                      Jeder Entwurf landet im Editor, bevor er verschickt wird. Formulieren Sie die Frage um, ändern Sie
                      die Skala, entfernen Sie das Feld oder tauschen Sie die Reihenfolge. Die KI übernimmt die
                      offensichtlichen 80&nbsp;Prozent, und Sie kümmern sich um die 20&nbsp;Prozent, die menschliches
                      Urteilsvermögen brauchen.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-asg-quality-control__card">
                  <span class="fmstr-cmp-asg-quality-control__pill">Was der Editor markiert</span>
                  <h3 class="fmstr-cmp-asg-quality-control__card-title">
                    Fünf Arten von Verzerrung, die die KI erkennt
                  </h3>
                  <ul class="fmstr-cmp-asg-quality-control__list">
                    <li v-for="pattern in biasPatterns" :key="pattern.name" class="fmstr-cmp-asg-quality-control__item">
                      <IconCheck class="fmstr-cmp-asg-quality-control__check" :size="20" :stroke-width="2.2" />
                      <span class="fmstr-cmp-asg-quality-control__item-text"
                        ><strong>{{ pattern.name }}</strong
                        >{{ pattern.text }}</span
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
          <section class="fmstr-cmp-comparison-table" aria-labelledby="fmstr-cmp-comparison-table-title">
            <div class="fmstr-cmp-comparison-table__container">
              <header class="fmstr-cmp-comparison-table__header">
                <span class="fmstr-cmp-comparison-table__eyebrow">Direkt verglichen</span>
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  KI-Umfragegenerator oder klassisches Umfragetool?
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">
                  Mit beiden erstellen Sie Umfragen. Nur eines kennt den Unterschied zwischen einer Likert-Skala und
                  einer Suggestivfrage. Acht Zeilen dazu, wo welches Tool seine Stärken hat.
                </p>
              </header>
              <div class="fmstr-cmp-comparison-table__wrap">
                <div class="fmstr-cmp-comparison-table__scroll">
                  <table class="fmstr-cmp-comparison-table__table">
                    <thead>
                      <tr>
                        <th scope="col">Aufgabe</th>
                        <th scope="col" class="fmstr-cmp-comparison-table__th-us">KI-Umfragegenerator von Formester</th>
                        <th scope="col">Klassisches Umfragetool</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="row in comparisonRows" :key="row.label">
                        <td class="fmstr-cmp-comparison-table__row-label">{{ row.label }}</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">{{ row.ai }}</td>
                        <td>{{ row.manual }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p class="fmstr-cmp-comparison-table__caption">
                Die KI übernimmt die Redaktion. Die Strategie bleibt bei Ihnen.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      description="Der Ablauf ist immer derselbe, ob Sie mit einem Prompt, einem PDF-Briefing oder einer der über 100 Vorlagen starten."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-benefits" aria-labelledby="fmstr-cmp-benefits-heading">
            <div class="fmstr-cmp-benefits__inner">
              <header class="fmstr-cmp-benefits__header">
                <span class="fmstr-cmp-benefits__eyebrow">Warum unser Generator</span>
                <h2 id="fmstr-cmp-benefits-heading" class="fmstr-cmp-benefits__heading">
                  Drei Dinge, die unser Umfragegenerator kann und ein leeres Blatt nicht
                </h2>
                <p class="fmstr-cmp-benefits__sub">
                  Erstellen Sie Umfragen sofort: Der KI-Umfragegenerator macht aus Ihrem Prompt passende Fragen und
                  spart Ihnen Handarbeit.
                </p>
              </header>
              <div class="fmstr-cmp-benefits__grid">
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--blue" aria-hidden="true">
                    <IconRocket :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Kein leeres Formular am Anfang</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Die meisten Umfragen kosten 90 Minuten Schreibzeit. Nicht, weil die Fragen schwierig sind, sondern
                    weil der Einstieg es ist. Fügen Sie Ihre Idee ein, erhalten Sie einen Entwurf und bearbeiten Sie
                    ihn. Die erste brauchbare Frage steht in unter 30 Sekunden.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--violet" aria-hidden="true">
                    <IconChartTrend :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Fragen, die sich bewährt haben</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Der Generator stützt sich auf Muster aus CSAT-, NPS-, eNPS- und Pulsbefragungen. Sie erreichen laut
                    Branchen-Benchmarks von 2025 Rücklaufquoten von 20 bis 30&nbsp;% bei Kundenumfragen und 76&nbsp;%
                    bei der durchschnittlichen Mitarbeiterumfrage. Nutzen Sie die Muster, formulieren Sie die Fragen um
                    und verschicken Sie die Umfrage.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--rose" aria-hidden="true">
                    <IconShieldTick :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Verzerrungen vor dem Start erkennen</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Suggestive, doppelte, absolute und wertende Formulierungen werden vor dem Versand markiert. Der
                    Generator gibt nicht vor, perfekt zu sein. Etwa ein Drittel der von KI entworfenen Umfragefragen
                    besteht psychometrische Prüfungen ohne Änderungen, so eine Studie in Current Psychology von 2025.
                    Deshalb landet jeder Entwurf im Editor, bevor er verschickt wird.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-persona-grid" aria-labelledby="fmstr-cmp-persona-grid-title">
            <div class="fmstr-cmp-persona-grid__container">
              <header class="fmstr-cmp-persona-grid__header">
                <span class="fmstr-cmp-persona-grid__eyebrow">Wer Formester nutzt</span>
                <h2 id="fmstr-cmp-persona-grid-title" class="fmstr-cmp-persona-grid__title">
                  Für das Team, das die Umfrage am Montag verschicken muss
                </h2>
                <p class="fmstr-cmp-persona-grid__intro">
                  Sechs Teams nutzen diesen Generator jede Woche. Jedes startet woanders, und alle nutzen denselben
                  Ablauf.
                </p>
              </header>
              <div class="fmstr-cmp-persona-grid__grid">
                <article v-for="persona in personas" :key="persona.title" class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true"
                    ><component :is="persona.icon" :size="20"
                  /></span>
                  <h3 class="fmstr-cmp-persona-grid__heading">{{ persona.title }}</h3>
                  <p class="fmstr-cmp-persona-grid__body">{{ persona.body }}</p>
                  <a class="fmstr-cmp-persona-grid__link" :href="lp(persona.path)">{{ persona.link }} →</a>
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
          <section class="fmstr-cmp-templates-grid" aria-labelledby="fmstr-cmp-templates-grid-title">
            <div class="fmstr-cmp-templates-grid__container">
              <header class="fmstr-cmp-templates-grid__header">
                <span class="fmstr-cmp-templates-grid__eyebrow">Vorlagen</span>
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  Über 100 Umfragevorlagen mit bereits bestandener Prüfung auf Verzerrungen
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Jede Vorlage ist eine echte Umfrage, die wir selbst verschickt oder nach einem veröffentlichten
                  Benchmark erstellt haben. Wählen Sie eine aus, passen Sie sie per Prompt an und verschicken Sie sie.
                  Die Vorlagen sind auf Englisch.
                </p>
              </header>
              <div class="fmstr-cmp-templates-grid__grid">
                <a
                  v-for="template in templates"
                  :key="template.path"
                  :href="lp(template.path)"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true"
                    ><component :is="template.icon" :size="20"
                  /></span>
                  <span class="fmstr-cmp-templates-grid__name">{{ template.name }}</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
              </div>
              <div class="fmstr-cmp-templates-grid__footer">
                <a :href="lp('/templates/categories/survey-forms/')">Alle über 100 Umfragevorlagen ansehen →</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-privacy-data-trust" aria-labelledby="fmstr-cmp-privacy-data-trust-heading">
            <div class="fmstr-cmp-privacy-data-trust__container">
              <div class="fmstr-cmp-privacy-data-trust__inner">
                <div class="fmstr-cmp-privacy-data-trust__text">
                  <span class="fmstr-cmp-privacy-data-trust__eyebrow">Datenschutz und Datenhoheit</span>
                  <h2 id="fmstr-cmp-privacy-data-trust-heading" class="fmstr-cmp-privacy-data-trust__heading">
                    Ihre Umfragedaten gehören Ihnen. Wir trainieren nicht damit.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-trust__body">
                    <p>
                      Kundendaten, die Sie an Formester übermitteln, werden nicht für das Training von KI-Modellen, für
                      Werbung, Analysen oder Marketing verwendet. Das steht in Abschnitt 4.4 unseres
                      Auftragsverarbeitungsvertrags (AVV) und nicht versteckt in einem Hilfeartikel. Die KI, die Ihre
                      Fragen entwirft, ist Google Gemini. Sie steht in der Liste der Unterauftragsverarbeiter im AVV,
                      sodass Sie das in 30 Sekunden prüfen können.
                    </p>
                    <p>
                      Ihr Konto ist bei der Speicherung verschlüsselt, Ihre Antworten werden per TLS übertragen, und
                      Zahlungsdaten sind über Stripe zusätzlich mit AES-256 geschützt. Wir erfüllen DSGVO, UK GDPR und
                      CCPA. Nach SOC 2 oder ISO 27001 sind wir noch nicht zertifiziert, und das sagen wir auf der
                      Sicherheitsseite offen, statt etwas anderes anzudeuten. Für HIPAA unterzeichnen wir im
                      <a :href="lp('/enterprise/')">Enterprise-Tarif</a> ein BAA.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-trust__card">
                  <span class="fmstr-cmp-privacy-data-trust__pill">AVV §4.4 · Januar 2026</span>
                  <blockquote class="fmstr-cmp-privacy-data-trust__quote">
                    „Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder das Training von
                    Modellen der künstlichen Intelligenz oder des maschinellen Lernens, es sei denn, dies ist für die
                    Erbringung der Dienste unbedingt erforderlich.“
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-trust__divider" />
                  <p class="fmstr-cmp-privacy-data-trust__cite">
                    Formester Data Processing Addendum (AVV), gültig ab Januar 2026. Aus dem Englischen übersetzt.
                  </p>
                  <div class="fmstr-cmp-privacy-data-trust__links">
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-api-mcp" aria-labelledby="fmstr-cmp-api-mcp-title">
            <div class="fmstr-cmp-api-mcp__container">
              <header class="fmstr-cmp-api-mcp__header">
                <span class="fmstr-cmp-api-mcp__eyebrow">Für KI-Workflows gemacht</span>
                <h2 id="fmstr-cmp-api-mcp-title" class="fmstr-cmp-api-mcp__title">
                  Ihre Umfrageantworten, bereit für die KI, die Sie schon nutzen
                </h2>
                <p class="fmstr-cmp-api-mcp__intro">
                  Jede Formester-Umfrage bringt eine REST-API und einen MCP-Server mit, damit Ihre Antworten nicht in
                  einer CSV-Datei enden. Übertragen Sie NPS-Werte an Ihren Agenten für die Kundenbetreuung oder
                  eNPS-Werte an Ihren HR-Copiloten. Kein anderer Anbieter auf dieser Liste bietet MCP.
                </p>
              </header>
              <div class="fmstr-cmp-api-mcp__grid">
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge">MCP-Server</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">
                    Formester mit Claude, ChatGPT oder jedem MCP-fähigen Modell verbinden
                  </h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp__chip">Eigene Agenten</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Verbinden Sie Formester mit einem MCP-fähigen Modell und lassen Sie es Ihre Antworten direkt lesen.
                    Fragen Sie Claude „Was haben Kritiker im letzten Quartal gesagt?“ oder lassen Sie einen eigenen
                    Agenten Antworten mit niedrigem CSAT an die zuständige Kundenbetreuung melden. Über dieselbe
                    Integration beobachten HR-Copiloten den eNPS in Echtzeit.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >MCP-Anleitung lesen (Englisch) →</a
                  >
                </article>
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge fmstr-cmp-api-mcp__badge--alt">REST API v2</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">Oder bauen Sie direkt auf der REST-API auf</h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Token per Self-Service</span>
                    <span class="fmstr-cmp-api-mcp__chip">Zugriff auf Organisationsebene</span>
                    <span class="fmstr-cmp-api-mcp__chip">Ab Business-Tarif</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Holen Sie Antworten in Ihr Data Warehouse, schicken Sie vorausgefüllte Umfrage-URLs aus Ihrem CRM
                    zurück oder bauen Sie eine eigene Auswertung. Ihr Token erstellen Sie unter app.formester.com/api
                    mit zwei Klicks selbst. Kein Support-Ticket, keine Wartezeit.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >API-Dokumentation lesen (Englisch) →</a
                  >
                </article>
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
          <section class="fmstr-cmp-cross-sell" aria-labelledby="fmstr-cmp-cross-sell-title">
            <div class="fmstr-cmp-cross-sell__container">
              <header class="fmstr-cmp-cross-sell__header">
                <span class="fmstr-cmp-cross-sell__eyebrow">Mehr von Formester</span>
                <h2 id="fmstr-cmp-cross-sell-title" class="fmstr-cmp-cross-sell__title">
                  Weitere KI-Tools von Formester
                </h2>
                <p class="fmstr-cmp-cross-sell__intro">
                  Dieselbe KI für vier weitere Dinge, die Sie heute wahrscheinlich auch noch erstellen müssen.
                </p>
              </header>
              <div class="fmstr-cmp-cross-sell__grid">
                <a v-for="tool in moreTools" :key="tool.path" :href="lp(tool.path)" class="fmstr-cmp-cross-sell__tile">
                  <span class="fmstr-cmp-cross-sell__thumb" aria-hidden="true"
                    ><component :is="tool.icon" :size="24"
                  /></span>
                  <h3 class="fmstr-cmp-cross-sell__name">{{ tool.name }}</h3>
                  <p class="fmstr-cmp-cross-sell__body">{{ tool.desc }}</p>
                  <span class="fmstr-cmp-cross-sell__link">Ansehen →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection :title="faqTitle" :faqList="faqList" class="page-component-item" />
  </div>
</template>

<script setup>
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconCardSplit from '@/components/icons/IconCardSplit.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconChartTrend from '@/components/icons/IconChartTrend.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconDocList from '@/components/icons/IconDocList.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconGlobeLines from '@/components/icons/IconGlobeLines.vue'
import IconGradCap from '@/components/icons/IconGradCap.vue'
import IconGridFour from '@/components/icons/IconGridFour.vue'
import IconLock from '@/components/icons/IconLock.vue'
import IconMessageTail from '@/components/icons/IconMessageTail.vue'
import IconPathRoute from '@/components/icons/IconPathRoute.vue'
import IconRocket from '@/components/icons/IconRocket.vue'
import IconSearch from '@/components/icons/IconSearch.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import IconShieldTick from '@/components/icons/IconShieldTick.vue'
import IconSmile from '@/components/icons/IconSmile.vue'
import IconStar from '@/components/icons/IconStar.vue'
import IconUser from '@/components/icons/IconUser.vue'
import { USER_COUNT } from '@/constants/userCount.de'
import { personalMonthly } from '@/constants/plan.de'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/umfrage-erstellen/'
const TITLE = 'Umfrage erstellen mit KI: kostenlos starten | Formester'
const DESCRIPTION =
  'Umfrage erstellen mit KI: Beschreiben Sie Ihre Umfrage, und die KI erstellt die Fragen. Online teilen per Link, QR-Code oder Einbettung. Kostenlos starten.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Umfrage erstellen mit KI:', highlight: false, color: '#000000' },
  { text: 'kostenlos und online', highlight: true, color: '#000000' },
]
const heroDescription =
  'Beschreiben Sie Ihre Umfrage, laden Sie ein PDF hoch oder wählen Sie eine Vorlage. Der KI-Umfragegenerator von Formester entwirft Fragenlogik, Antwortskalen und Verzweigungen und liefert Ihnen eine Umfrage, die Sie mit zwei Klicks verschicken.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Kundenzufriedenheit (CSAT)',
    text: 'Umfrage zur Kundenzufriedenheit für SaaS-Kunden mit 6 Fragen, einer NPS-Frage und einer offenen Frage.',
  },
  {
    label: 'Pulsbefragung im Team',
    text: 'Quartalsweise Pulsbefragung für ein Vertriebsteam mit 40 Personen, 8 Likert-Fragen.',
  },
  {
    label: 'Markenbekanntheit',
    text: 'Umfrage zur Markenbekanntheit bei Online-Käufern der Generation Z mit 7 Fragen, darunter eine Frage zur ungestützten Markenbekanntheit.',
  },
]
const heroFooterItems = [
  { text: 'Unbegrenzte Formulare' },
  { text: 'Keine Kreditkarte nötig' },
  { text: `Von über ${USER_COUNT} Nutzern verwendet` },
  { text: 'Dauerhaft kostenlos' },
  { text: 'Unbegrenzte Antworten' },
  { text: 'Über 100 Umfragevorlagen' },
  { text: 'Über 1.000 Integrationen' },
]

const trustbadgesTitle = [
  {
    text: `Über ${USER_COUNT} Unternehmen weltweit vertrauen Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// The three surveys shown on the English page, translated.
const previewCards = [
  {
    cat: 'Aus einem Prompt',
    name: 'Vierteljährliche Kundenzufriedenheit (CSAT), E-Mail nach dem Kauf',
    sourceLabel: 'Prompt',
    source:
      '„Vierteljährliche Umfrage zur Kundenzufriedenheit für ein SaaS-Team. Likert-Skalen und offene Fragen gemischt. 8 Fragen.“',
    output: '8 Fragen, Bewertung nach CSAT, bedingte Logik bei Frage 6',
    duration: 'ca. 3 Min.',
    foot: 'Alle 8 Fragen sichtbar. Scrollen Sie, um die Logik zu sehen.',
    questions: [
      {
        type: 'Likert 1 bis 5',
        text: 'Wie bewerten Sie Ihre letzte Erfahrung mit uns auf einer Skala von 1 bis 5?',
      },
      { type: 'Offene Frage', text: 'Was hat Ihnen an dieser Erfahrung am besten gefallen?' },
      { type: 'Offene Frage', text: 'Was hat Ihre Erwartungen nicht erfüllt, falls es etwas gab?' },
      { type: 'Multiple Choice', text: 'Welche Funktion haben Sie in diesem Monat am häufigsten genutzt?' },
      {
        type: 'NPS 0 bis 10',
        text: 'Wie wahrscheinlich ist es, dass Sie uns einer Kollegin oder einem Kollegen empfehlen?',
      },
      {
        type: 'Bedingt',
        text: 'Was hätte Ihre Erfahrung heute zu einer 10 von 10 gemacht? (erscheint, wenn Frage 1 mit 3 oder weniger bewertet wurde)',
      },
      { type: 'Ja oder nein', text: 'Hat unser Team schnell genug reagiert?' },
      { type: 'Optional', text: 'Möchten Sie uns noch etwas mitteilen?' },
    ],
  },
  {
    cat: 'Aus einem PDF',
    name: 'Vierteljährliche Pulsbefragung im Vertrieb',
    sourceLabel: 'Quelle',
    source: 'OKR-Briefing für Q2 (PDF, 4 Seiten)',
    output: '12 Fragen, Bewertung nach eNPS, drei Themengruppen',
    duration: 'ca. 5 Min.',
    foot: '12 Fragen, drei Themengruppen automatisch zugeordnet.',
    questions: [
      {
        type: 'eNPS 0 bis 10',
        text: 'Auf einer Skala von 0 bis 10: Wie wahrscheinlich ist es, dass Sie uns als Arbeitgeber weiterempfehlen?',
      },
      { type: 'Offene Frage', text: 'Was hat Ihnen die Arbeit in diesem Quartal am meisten erschwert?' },
      {
        type: 'Multiple Choice',
        text: 'Bei welchem OKR sind Sie am sichersten, dass Ihr Team es erreicht?',
      },
      { type: 'Likert', text: 'Ich habe die Mittel, die ich brauche, um meine beste Arbeit zu leisten.' },
      {
        type: 'Likert',
        text: 'Meine Führungskraft gibt mir das Feedback, das ich für meine Entwicklung brauche.',
      },
      {
        type: 'Offene Frage',
        text: 'Wenn Sie eine Sache an der Arbeitsweise im Vertrieb ändern könnten, welche wäre das?',
      },
      { type: 'Multiple Choice', text: 'Wie oft arbeiten Sie mit angrenzenden Teams zusammen?' },
      {
        type: 'Likert',
        text: 'Ich verstehe, wie meine Arbeit zu den Prioritäten des Unternehmens beiträgt.',
      },
      { type: 'Likert', text: 'Entscheidungen in meinem Bereich werden transparent getroffen.' },
      { type: 'Likert', text: 'Ich fühle mich wohl dabei, Bedenken gegenüber der Geschäftsleitung anzusprechen.' },
      { type: 'Mehrfachauswahl', text: 'Welche dieser Zusatzleistungen sind Ihnen am wichtigsten?' },
      { type: 'Optional', text: 'Möchten Sie uns noch etwas mitteilen?' },
    ],
  },
  {
    cat: 'Aus einer Vorlage',
    name: 'Validierung einer neuen Funktion in der Beta-Gruppe',
    sourceLabel: 'Vorlage',
    source: 'Kundenfeedback (Formester-Vorlagen)',
    output: '10 Fragen, Verzweigung nach Nutzungshäufigkeit',
    duration: 'ca. 4 Min.',
    foot: '10 Fragen, verzweigt nach Nutzungshäufigkeit.',
    questions: [
      {
        type: 'Multiple Choice',
        text: 'Wie oft haben Sie die neue Funktion in den letzten 14 Tagen genutzt?',
      },
      { type: 'Offene Frage', text: 'Welche Aufgabe sollte die Funktion für Sie erledigen?' },
      {
        type: 'Offene Frage',
        text: 'Was würden Sie stattdessen tun, wenn es die Funktion ab morgen nicht mehr gäbe?',
      },
      { type: 'Likert 1 bis 5', text: 'Wie zufrieden sind Sie aktuell mit der Funktion?' },
      {
        type: 'Bedingt',
        text: 'Was hat nicht gut funktioniert? (erscheint, wenn Frage 4 mit 3 oder weniger bewertet wurde)',
      },
      { type: 'Mehrfachauswahl', text: 'In welchen Abläufen haben Sie die Funktion genutzt?' },
      { type: 'Offene Frage', text: 'Was müsste sich ändern, damit Sie die Funktion täglich nutzen?' },
      {
        type: 'NPS',
        text: 'Wie wahrscheinlich ist es, dass Sie einer Kollegin oder einem Kollegen von dieser Funktion erzählen?',
      },
      { type: 'Ja oder nein', text: 'Würden Sie für eine erweiterte Version dieser Funktion mehr bezahlen?' },
      { type: 'Optional', text: 'Was sollten wir noch verbessern?' },
    ],
  },
]

const attributeRows = [
  {
    icon: IconFileFold,
    label: 'Eingaben',
    sub: 'Was die KI annimmt',
    text: 'Ein Prompt in eigenen Worten, eine Liste vorhandener Fragen oder ein Briefing als PDF. Die KI liest die Datei und entwirft aus dem Inhalt eine Umfrage, statt ihn nur wiederzugeben.',
    chips: ['Prompt', 'Fragen einfügen', 'PDF-Upload'],
  },
  {
    icon: IconCircleLines,
    label: 'Fragetypen',
    sub: 'Was die KI erstellt',
    text: 'Mehrfachauswahl, Einfachauswahl und Dropdown. Wahr-oder-falsch-Fragen werden als Einfachauswahl mit den beiden Optionen „Wahr“ und „Falsch“ erstellt. Offene Fragen, Skalen, Bewertungen, NPS und Datumsfelder fügen Sie im Editor mit einem Klick hinzu.',
    chips: [
      'Mehrfachauswahl',
      'Einfachauswahl',
      'Dropdown',
      'Wahr oder falsch',
      'Offene Fragen (Editor)',
      'NPS- und CSAT-Skala',
    ],
  },
  {
    icon: IconShareUp,
    label: 'Teilen',
    sub: 'Wo die Umfrage erscheint',
    text: 'Öffentlicher Link, QR-Code (PNG, JPEG oder SVG, Farbe anpassbar) oder Einbettung in sechs Layouts. Die Einbettung funktioniert auf Webflow, WordPress, Wix, Shopify, Canva und mit eigenem HTML.',
    chips: ['Link', 'QR-Code', 'Standard', 'Popup', 'Sidebar', 'Seitentab', 'Popover', 'Vollbild'],
  },
  {
    icon: IconChartLine,
    label: 'Integrationen',
    sub: 'Wohin die Antworten gehen',
    text: 'Nativ mit HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly und n8n, dazu Webhooks (Einreichung erstellt, aktualisiert, gelöscht) und Zapier für alles Weitere. Starten Sie Workflows beim Absenden, übertragen Sie Antworten direkt in ein CRM oder leiten Sie je nach Antwort automatisch weiter.',
    chips: [
      'HubSpot',
      'Google Sheets',
      'Slack',
      'Stripe',
      'PayPal',
      'Calendly',
      'n8n',
      'Webhooks',
      'Zapier',
      'Über 1.000',
    ],
  },
]

const biasPatterns = [
  {
    name: 'Suggestivfragen',
    text: ', die Befragte zu einer bestimmten Antwort drängen („Finden Sie nicht auch, dass …“).',
  },
  {
    name: 'Unterstellende Fragen',
    text: ', die etwas voraussetzen, das Befragte nicht bestätigt haben („Wie oft machen Sie …“).',
  },
  { name: 'Doppelfragen', text: ', die zwei Dinge auf einmal abfragen („War es schnell und einfach?“).' },
  {
    name: 'Absolute Formulierungen',
    text: ' mit Wörtern wie „immer“, „nie“ oder „jeder“, die nur Ja oder Nein zulassen.',
  },
  {
    name: 'Wertende Skalen',
    text: ', deren Antwortoptionen selbst schon ein Urteil enthalten („ausgezeichnet / schlecht“).',
  },
]

const comparisonRows = [
  {
    label: 'Zeit bis zum ersten Entwurf',
    ai: 'ca. 30 Sekunden aus einem Prompt oder PDF',
    manual: '60 bis 90 Minuten Schreibarbeit',
  },
  {
    label: 'Verzerrungen erkennen',
    ai: 'Markiert suggestive, doppelte, absolute und wertende Formulierungen vor dem Start',
    manual: 'Nicht vorhanden',
  },
  {
    label: 'Auswahl an Fragetypen',
    ai: 'Mehrfachauswahl, Einfachauswahl, Dropdown, Skala, Bewertung, NPS, wahr oder falsch, offene Fragen',
    manual: 'Dieselbe Auswahl, für jede Frage von Hand eingestellt',
  },
  {
    label: 'Logik und Verzweigungen',
    ai: 'Vorgeschlagene bedingte Logik wird automatisch angewendet (Kritiker und Promotoren getrennt weiterleiten)',
    manual: 'Von Hand erstellt, Regel für Regel',
  },
  {
    label: 'Einheitlicher Markenauftritt',
    ai: 'Die KI formuliert in Ihrer Tonalität, sobald Ihr Branding-Kit hochgeladen ist',
    manual: 'Jede Frage von Hand bearbeiten',
  },
  {
    label: 'Mehrsprachigkeit',
    ai: 'Über 180 Sprachen per KI-Übersetzung, auch nach Änderungen synchron',
    manual: 'Von Hand übersetzen oder pro Sprache bezahlen',
  },
  {
    label: 'Entwurf aus eigenem Material',
    ai: 'Liest ein Briefing als PDF und entwirft Fragen aus Ihrem eigenen Material',
    manual: 'Kann keinen Entwurf aus einem Briefing erstellen',
  },
  {
    label: 'Wann das klassische Tool besser ist',
    ai: 'Bei alltäglichen Umfragen nie',
    manual:
      'Bei stark regulierten Fragebögen (klinische Studien, rechtliche Angaben), deren Wortlaut vorgeschrieben ist',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const stepsTitle = [{ text: 'In vier Schritten eine Umfrage mit KI erstellen', highlight: false }]
const steps = [
  {
    id: 1,
    title: 'Umfrage beschreiben',
    description_markdown:
      'Geben Sie einen Prompt ein, laden Sie ein PDF-Briefing hoch oder wählen Sie eine Vorlage. Je genauer, desto besser: „Vierteljährliche Pulsbefragung für ein Vertriebsteam mit 40 Personen, 8 Fragen, Likert-Skala plus zwei offene Fragen“ ergibt einen besseren Entwurf als „Mach mir eine Mitarbeiterumfrage“.',
    cardImage: strapiImage('ai_survey1_d2f9d4b592.svg', 'Screenshot des KI-Umfragegenerators in Formester', 450, 384),
  },
  {
    id: 2,
    title: 'Anpassen und gestalten',
    description_markdown:
      'Bearbeiten Sie Fragen per Drag-and-Drop, entfernen Sie, was Sie nicht brauchen, oder fügen Sie neue Fragen hinzu. Ergänzen Sie Bilder, Videos oder Ihr Branding. Passen Sie Themes, Schriften und Layouts an Ihren Stil an.',
    cardImage: strapiImage(
      'a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg',
      'Screenshot der Branding-Einstellungen in Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Per Link, QR-Code oder Einbettung teilen',
    description_markdown:
      'Teilen Sie einen öffentlichen Link, lassen Sie einen QR-Code scannen oder betten Sie die Umfrage in sechs Layouts auf jeder Website ein (Standard, Popup, Sidebar, Seitentab, Popover, Vollbild). Jede Einreichung löst die nativen Integrationen mit HubSpot, Google Sheets, Slack, Stripe und Calendly aus.',
    cardImage: strapiImage(
      'Component_926_734dda95ed.svg',
      'Screenshot des Bereichs zum Veröffentlichen eines Formulars in Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Ergebnisse auswerten',
    description_markdown: `Verfolgen Sie Antworten in Echtzeit im Dashboard der [Formularanalyse](${lp('/features/form-analytics/')}). Exportieren Sie die Ergebnisse als CSV oder nach Google Sheets, um sie genauer auszuwerten. Unvollständige Einreichungen zeigen Ihnen abgebrochene Antworten.`,
    cardImage: strapiImage(
      'Component_925_1_ee09d93084.svg',
      'Screenshot der unvollständigen Einreichungen in Formester',
      682,
      522,
    ),
  },
]

const extrasTitle = [{ text: 'Erweiterte KI-Funktionen für Ihre Umfragen', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Umfragen offline ausfüllen',
    description_markdown: `Kein Internet? Kein Problem! Befragte können [Umfragen offline ausfüllen](${lp('/features/offline-forms/')}). Sobald wieder eine Verbindung besteht, werden die Antworten automatisch synchronisiert.`,
    cardImage: strapiImage(
      'offiline_forms_hero_illustration_d85eb96a5d.svg',
      'Illustration von Offline-Formularen in Formester',
      484,
      433,
    ),
  },
  {
    id: 2,
    title: 'QR-Code für jede Umfrage',
    description_markdown: `Jede Umfrage bekommt einen [eigenen QR-Code](${lp('/features/qr-code-generator/')}). Befragte scannen ihn und füllen die Umfrage direkt aus.`,
    cardImage: strapiImage(
      'Component_925_3_35ae251d81.svg',
      'Screenshot des QR-Code-Generators in Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Automatische E-Mails',
    description_markdown: `Mit dem [Autoresponder](${lp('/features/autoresponder-email/')}) schicken Sie Befragten automatisch Bestätigungen, Dankesnachrichten oder Folge-E-Mails. Außerdem können Sie sich bei neuen Antworten sofort benachrichtigen lassen.`,
    cardImage: strapiImage(
      'easy_email_builder_illus_f925072ee7.svg',
      'Illustration des Autoresponders in Formester',
      442,
      320,
    ),
  },
  {
    id: 4,
    title: 'Mit über 1.000 Apps verbinden',
    description_markdown: `Verbinden Sie Google Sheets, Slack, HubSpot, Zapier und weitere Apps, um [Workflows zu automatisieren](${lp('/integrations/')}) und mühelos Erkenntnisse zu gewinnen.`,
    cardImage: strapiImage(
      'Component_925_14616b0736.svg',
      'Screenshot des Bereichs zum Veröffentlichen eines Formulars in Formester',
      682,
      521,
    ),
  },
]

const personas = [
  {
    icon: IconLock,
    title: 'Personalabteilungen',
    body: 'Führen Sie vierteljährliche Pulsbefragungen, eNPS, Austrittsgespräche und Onboarding-Check-ins durch. Laden Sie eine Stellenbeschreibung oder Ihre Unternehmenswerte als PDF hoch, und die KI hält die Sprache über den ganzen Zyklus einheitlich.',
    link: 'Vorlage zum Mitarbeiterengagement',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconCardSplit,
    title: 'Marketing',
    body: 'Testen Sie Positionierung und Botschaften, messen Sie die Markenbekanntheit und holen Sie Feedback nach Kampagnen ein. Die KI formuliert Fragen in der Tonalität Ihrer Marke, statt wie ein Marktforschungsinstitut zu klingen.',
    link: 'Vorlage zur Markenbekanntheit',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGridFour,
    title: 'Produktmanagement',
    body: 'Testen Sie, ob eine Funktion nützlich ist, bevor Sie sie bauen, prüfen Sie Namen und finden Sie die Frage, die Ihre Roadmap längst braucht. Fügen Sie ein PRD ein, und die Umfrage erreicht innerhalb einer Stunde die richtigen Befragten.',
    link: 'Vorlage für Kundenfeedback',
    path: '/templates/customer-feedback-survey-17647/',
  },
  {
    icon: IconUser,
    title: 'Kundenbetreuung',
    body: 'NPS, CSAT, Scoring des Abwanderungsrisikos und Umfragen nach gelösten Support-Fällen. Bedingte Logik leitet Kritiker und Promotoren automatisch zur passenden Nachverfolgung weiter.',
    link: 'Vorlage zur Kundenzufriedenheit',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSearch,
    title: 'Forschung',
    body: 'Führen Sie Marktforschung, Screening-Umfragen und Langzeitbefragungen von Gruppen durch. Die KI hilft Ihnen, die vier häufigsten Verzerrungen (suggestiv, doppelt, absolut und wertend) vor dem Start zu vermeiden.',
    link: 'Vorlage zum Konsumverhalten',
    path: '/templates/consumer-behavior-survey-20056/',
  },
  {
    icon: IconGradCap,
    title: 'Schulen, Hochschulen und Training',
    body: 'Kursfeedback, Bewertung von Lehrenden, Tests nach Schulungen und Reflexion zum Semesterende. Wenn Sie Antworten bewerten möchten, wandeln Sie dieselbe Umfrage mit einem Klick in ein Quiz um.',
    link: 'Vorlage zur Kursbewertung',
    path: '/templates/detailed-course-evaluation-survey-69254/',
  },
]

const templates = [
  { icon: IconStar, name: 'Kundenzufriedenheit (CSAT)', path: '/templates/customer-satisfaction-survey-696/' },
  {
    icon: IconSmile,
    name: 'NPS-Umfrage erstellen (Anleitung, Englisch)',
    path: '/blog/how-to-make-a-net-promoter-score-survey/',
  },
  { icon: IconLock, name: 'Mitarbeiterengagement', path: '/templates/employee-engagement-survey-template-17645/' },
  { icon: IconMessageTail, name: 'Kundenfeedback', path: '/templates/customer-feedback-survey-17647/' },
  { icon: IconCardSplit, name: 'Markenbekanntheit', path: '/templates/brand-awareness-survey-template-1659/' },
  { icon: IconGradCap, name: 'Kursbewertung', path: '/templates/detailed-course-evaluation-survey-69254/' },
]

const testimonialsHeading = [{ text: 'Das sagen unsere Kunden über Formester', highlight: false }]
// Translated from the English reviews on pages/ai-survey-generator.vue (same wording as the other German
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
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
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist für mich eine der großen Stärken des Produkts. Außerdem beantwortet der Gründer selbst Fragen und klärt Unklarheiten. Das erlebt man nicht alle Tage.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Ich ziehe gerade meine Formulare von Paperform um, das ich über 4 Jahre genutzt habe. Bisher bin ich begeistert! Die eingebetteten Formulare und Pop-ups von Paperform auf meinen Websites und denen meines Mannes habe ich schon durch Formester-Formulare ersetzt.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'Der KI-Formular-Generator von Formester bietet viele Anpassungsmöglichkeiten. Online-Formulare lassen sich sehr einfach erstellen. Die erstellten Formulare sind benutzerfreundlich und funktionieren auf dem Smartphone und am Desktop. Wir können auch eigene Designs erstellen. Datei-Uploads sind in Umfragen ebenfalls möglich. Mir gefällt, wie einfach ich in wenigen Minuten Formulare erstellen kann, ganz ohne Programmierkenntnisse. Die Oberfläche ist sehr ansprechend und leicht zu bedienen. Vorkenntnisse braucht man keine.',
  },
]

const moreTools = [
  {
    icon: IconDocList,
    name: 'KI-Formular-Generator',
    desc: 'Erstellen Sie jedes Formular (Leads, Anmeldung, Aufnahme) aus einem Prompt oder PDF.',
    path: '/ai-form-generator/#ai-form-builder',
  },
  {
    icon: IconCircleLines,
    name: 'KI-Quiz-Generator',
    desc: 'Automatisch ausgewertete Quizze mit gewichteten Punkten, Zeitlimit und Weiterleitung je nach Ergebnis.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconGlobeLines,
    name: 'Mehrsprachige Formulare mit KI',
    desc: 'Ein Ausgangsformular, über 180 Sprachen, immer synchron.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconPathRoute,
    name: 'Bedingte Logik mit KI',
    desc: 'Erstellen Sie bedingte Logik aus einer Beschreibung in eigenen Worten.',
    path: '/build-conditional-logic-forms-with-ai/',
  },
]

const faqTitle = [{ text: 'Häufig gestellte Fragen', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: 'Wie hilft KI beim Erstellen einer Umfrage?',
    body: 'Die KI von Formester generiert kluge Fragen, verbessert den Aufbau und erstellt aus Ihren Eingaben einsatzbereite Umfragen.',
  },
  {
    header: 'Kann ich mit Formester kostenlos eine Umfrage erstellen?',
    body: `Ja. Die grundlegenden KI-Funktionen für Umfragen sind kostenlos. Der Free-Tarif enthält unbegrenzte Formulare, unbegrenzte Antworten, den KI-Umfragegenerator, alle Feldtypen, die Abbruchanalyse und Zahlungen. Auf Umfragen im Free-Tarif erscheint das Formester-Branding. Ab dem Personal-Tarif (${personalMonthly.price} pro Monat) entfernen Sie es. Weitere Funktionen gibt es in den kostenpflichtigen Tarifen. Alle Preise in US-Dollar.`,
  },
  {
    header: 'Kann ich die Fragen der KI bearbeiten?',
    body: 'Ja. Sie können Fragen vollständig anpassen, neue hinzufügen und das Layout jederzeit ändern.',
  },
  {
    header: 'Welche Eingaben akzeptiert der KI-Umfragegenerator?',
    body: 'Drei: einen Prompt (schreiben Sie in eigenen Worten, was Sie brauchen), eine Liste vorhandener Fragen (Formester ordnet, überarbeitet und strukturiert sie) oder ein Briefing als PDF (die KI liest die Datei und entwirft Fragen aus Ihrem eigenen Material). DOCX, PowerPoint, Bilder und öffentliche URLs werden derzeit nicht unterstützt.',
  },
  {
    header: 'Welche Fragetypen erstellt die KI?',
    body: 'Mehrfachauswahl, Einfachauswahl und Dropdown. Wahr-oder-falsch-Fragen werden als Einfachauswahl mit den beiden Optionen „Wahr“ und „Falsch“ erstellt. Offene Fragen, Skalen, Bewertungen, NPS und Datumsfelder fügen Sie im Editor mit einem Klick hinzu.',
  },
  {
    header: 'Kann ich aus meiner Umfrage ein Quiz oder eine Abstimmung machen?',
    body: 'Ja, beides. Im selben Editor wird aus einer Umfrage ein Punkte-Quiz mit gewichteten Punkten, Bestehensgrenze und Zeitlimit. Mit einem Klick wird daraus eine Abstimmung mit einer einzigen Frage, die Sie in sozialen Netzwerken oder als Popover im Seitentab einbetten.',
  },
  {
    header: 'Wie teile ich meine Online-Umfrage?',
    body: 'Sie haben drei Möglichkeiten: einen öffentlichen Link (auf Wunsch mit Passwortschutz), einen QR-Code (als PNG, JPEG oder SVG, Farbe anpassbar) oder einen Code zum Einbetten in sechs Layouts: Standard, Popup, Sidebar, Seitentab, Popover und Vollbild. Den Link verschicken Sie per E-Mail, in sozialen Netzwerken oder auf Ihrer Website. Die Einbettung funktioniert auf Webflow, WordPress, Wix, Shopify, Canva und mit eigenem HTML.',
  },
  {
    header: 'Kann ich eine anonyme Umfrage erstellen?',
    body: 'Ja. Aktivieren Sie in den Formulareinstellungen Anonyme Einreichung. Dann können Befragte die Umfrage ohne persönliche Angaben absenden. Fragen Sie in der Umfrage selbst auch nicht nach Namen oder E-Mail-Adresse.',
  },
  {
    header: 'Wie geht Formester mit den Daten um, die ich an die KI sende?',
    body: 'Kundendaten werden nicht für das Training von KI-Modellen, für Werbung, Marketing oder Analysen verwendet. Das steht in Abschnitt 4.4 unseres AVV. Die KI ist Google Gemini und wird in der Liste der Unterauftragsverarbeiter desselben AVV genannt. Wir erfüllen DSGVO, UK GDPR und CCPA. Die Daten werden per TLS übertragen und verschlüsselt gespeichert, und Zahlungsdaten sind über Stripe zusätzlich mit AES-256 geschützt.',
  },
  {
    header: 'Kann ich eine Umfrage in mehreren Sprachen durchführen?',
    body: 'Ja. Die KI-Übersetzung unterstützt über 180 Sprachen aus einer einzigen Ausgangsumfrage, und die Übersetzungen bleiben synchron, wenn Sie das Original ändern. Wenn Sie jede Formulierung selbst bestimmen möchten, übersetzen Sie Feld für Feld von Hand.',
  },
  {
    header: 'Welche Integrationen werden bei einer neuen Antwort automatisch ausgelöst?',
    body: 'Nativ: HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 und GTM. Webhooks werden ausgelöst, wenn eine Einreichung erstellt, aktualisiert oder gelöscht wird. Zapier deckt mit über 1.000 Apps alles Weitere ab. Auch das automatische Ausfüllen aus Google Sheets, Airtable, Notion, Excel und den meisten CRMs wird unterstützt.',
  },
  {
    header: 'Wie genau sind die Fragen, die die KI erstellt?',
    body: 'Laut einer Studie in BMC Medical Education von 2025 waren 22 % der von KI entworfenen Fragen mit genau einer besten Antwort direkt verwendbar, 47 % brauchten kleinere Änderungen und 31 % mussten komplett überarbeitet werden. Eine weitere Studie in Current Psychology von 2025 ergab, dass etwa zwei Drittel der von KI erstellten Umfragefragen gute psychometrische Eigenschaften hatten (Faktorladungen über 0,40). Ein Drittel war gleichwertig mit etablierten, von Menschen geschriebenen Messinstrumenten. Ehrlich gesagt: Die KI liefert Ihnen schnell einen guten Entwurf. Mit dem Editor wird daraus eine Umfrage, die sich zu verschicken lohnt.',
  },
  {
    header: 'Kann eine Umfrage offline ausgefüllt werden?',
    body: 'Ja. Im Offline-Modus von Formester füllen Befragte eine Umfrage auch ohne Internetverbindung aus. Die Antworten werden automatisch synchronisiert, sobald das Gerät wieder online ist. Das hilft bei Feldforschung, Umfragen im Geschäft, Konferenzen und Datenerhebung in ländlichen Gebieten.',
  },
]

const cta = {
  title: [{ text: 'Bereit, Ihr perfektes Formular zu erstellen?' }],
  description:
    'Nutzen Sie fortschrittliche KI, unbegrenzte Formulare und mehr. Weitere Details finden Sie auf der Preisseite.',
  // Without a link the button opens the German sign-up.
  buttons: [{ text: 'Jetzt kostenlos starten' }],
}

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
        'Umfrage erstellen, Umfrage erstellen kostenlos, Umfrage online erstellen, Online-Umfrage erstellen, Umfrage mit KI erstellen, KI-Umfragegenerator',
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
      address: {
        '@type': 'PostalAddress',
        streetAddress: '49D, Jugsalai',
        addressLocality: 'Jamshedpur',
        addressCountry: 'IN',
      },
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
      headline: heroTitle.map((segment) => segment.text).join(' '),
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
        { '@type': 'ListItem', position: 2, name: 'Umfrage erstellen', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Formester KI-Umfragegenerator',
      inLanguage: 'de',
      description:
        'Kostenloser KI-Umfragegenerator, der aus einem Prompt, einem PDF-Briefing oder einer Fragenliste eine fertige Umfrage macht. Vor dem Veröffentlichen bearbeiten, in über 180 Sprachen verschicken und online oder offline ausfüllen lassen.',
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
        ratingCount: '33',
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

<style scoped src="../../assets/css/pages/ai-survey-generator.css"></style>
