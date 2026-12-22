<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Fragen generieren"
      placeholder="Beschreiben Sie Ihren Test oder fügen Sie Unterrichtsnotizen, einen Auszug aus einer Richtlinie oder Schulungsunterlagen ein. Wir erstellen die Fragen aus Ihrem Text und raten das Thema nicht."
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-three-real-inputs" aria-labelledby="fmstr-cmp-three-real-inputs-heading">
            <div class="fmstr-cmp-three-real-inputs__inner">
              <header class="fmstr-cmp-three-real-inputs__header">
                <span class="fmstr-cmp-three-real-inputs__eyebrow">In der Praxis</span>
                <h2 id="fmstr-cmp-three-real-inputs-heading" class="fmstr-cmp-three-real-inputs__heading">
                  Drei echte Beispiele im Einsatz
                </h2>
                <p class="fmstr-cmp-three-real-inputs__intro">
                  Drei Ausgangsmaterialien, drei verschiedene Tests, ein Tool. Unten sehen Sie die ersten Fragen, die
                  jeder Durchlauf erstellt hat, aus dem Englischen übersetzt. Klicken Sie weiter, um den vollständigen
                  Test zu machen.
                </p>
              </header>

              <div class="fmstr-cmp-three-real-inputs__grid">
                <div v-for="card in demoCards" :key="card.title" class="fmstr-cmp-three-real-inputs__wrap">
                  <article class="fmstr-cmp-three-real-inputs__card">
                    <header class="fmstr-cmp-three-real-inputs__card-head">
                      <span class="fmstr-cmp-three-real-inputs__kind">{{ card.kind }}</span>
                      <h3 class="fmstr-cmp-three-real-inputs__card-title">{{ card.title }}</h3>
                      <div class="fmstr-cmp-three-real-inputs__meta">
                        <span><strong>Quelle:</strong> {{ card.source }}</span>
                        <span><strong>Ergebnis:</strong> {{ card.output }}</span>
                      </div>
                      <div class="fmstr-cmp-three-real-inputs__pills">
                        <span class="fmstr-cmp-three-real-inputs__pill"
                          ><strong>{{ card.count }}</strong> Fragen</span
                        ><span class="fmstr-cmp-three-real-inputs__pill"
                          ><strong>{{ card.seconds }} Sek.</strong> Erstellung</span
                        >
                      </div>
                    </header>
                    <div class="fmstr-cmp-three-real-inputs__body">
                      <p class="fmstr-cmp-three-real-inputs__body-intro">{{ card.intro }}</p>
                      <div v-for="(q, i) in card.questions" :key="q.text" class="fmstr-cmp-three-real-inputs__qn">
                        <div class="fmstr-cmp-three-real-inputs__qn-head">
                          <span class="fmstr-cmp-three-real-inputs__qn-num"
                            >Frage {{ i + 1 }} von {{ card.count }}</span
                          >
                          <div class="fmstr-cmp-three-real-inputs__qn-tags">
                            <span
                              class="fmstr-cmp-three-real-inputs__qn-tag"
                              :class="
                                q.options
                                  ? 'fmstr-cmp-three-real-inputs__qn-tag--mcq'
                                  : 'fmstr-cmp-three-real-inputs__qn-tag--short'
                              "
                              >{{ q.options ? 'Multiple Choice' : 'Kurzantwort' }}</span
                            >
                          </div>
                        </div>
                        <p class="fmstr-cmp-three-real-inputs__qn-text">{{ q.text }}</p>
                        <ul v-if="q.options" class="fmstr-cmp-three-real-inputs__qn-opts">
                          <li
                            v-for="(option, j) in q.options"
                            :key="option"
                            class="fmstr-cmp-three-real-inputs__qn-opt"
                            :class="{ 'fmstr-cmp-three-real-inputs__qn-opt--correct': j === q.correct }"
                          >
                            <span class="fmstr-cmp-three-real-inputs__qn-letter">{{ 'ABCD'[j] }}</span
                            ><span class="fmstr-cmp-three-real-inputs__qn-bullet"><IconCheck /></span>{{ option }}
                          </li>
                        </ul>
                        <template v-else>
                          <div class="fmstr-cmp-three-real-inputs__qn-short-input">{{ q.input }}</div>
                          <div class="fmstr-cmp-three-real-inputs__qn-answer-note">
                            <IconCheck />
                            <span><strong>Musterlösung:</strong> {{ q.answer }}</span>
                          </div>
                        </template>
                      </div>
                    </div>
                    <footer class="fmstr-cmp-three-real-inputs__foot">
                      <span class="fmstr-cmp-three-real-inputs__more"
                        ><strong>{{ card.moreCount }}</strong> {{ card.moreText }}</span
                      >
                    </footer>
                  </article>
                  <a class="fmstr-cmp-three-real-inputs__btn" :href="m.links.signup">
                    Zum vollständigen Test <ArrowRight aria-hidden="true" />
                  </a>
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
          <section class="fmstr-cmp-inputs" aria-labelledby="fmstr-cmp-inputs-heading">
            <div class="fmstr-cmp-inputs__inner">
              <header class="fmstr-cmp-inputs__header">
                <span class="fmstr-cmp-inputs__eyebrow">Auf einen Blick</span>
                <h2 id="fmstr-cmp-inputs-heading" class="fmstr-cmp-inputs__heading">Eingaben und Fragetypen</h2>
                <p class="fmstr-cmp-inputs__subhead">Das können Sie der KI geben, und das bekommen Sie zurück.</p>
              </header>

              <div class="fmstr-cmp-inputs__card">
                <div v-for="row in inputRows" :key="row.name" class="fmstr-cmp-inputs__row">
                  <div class="fmstr-cmp-inputs__label">
                    <span class="fmstr-cmp-inputs__icon" aria-hidden="true">
                      <component :is="row.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-inputs__label-text">
                      <span class="fmstr-cmp-inputs__label-name">{{ row.name }}</span>
                      <span class="fmstr-cmp-inputs__label-meta">{{ row.meta }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs__body">
                    <p class="fmstr-cmp-inputs__desc">{{ row.desc }}</p>
                    <div v-if="row.pills" class="fmstr-cmp-inputs__pills">
                      <span v-for="pill in row.pills" :key="pill" class="fmstr-cmp-inputs__pill">{{ pill }}</span>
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
          <section class="fmstr-cmp-tc-quality-control" aria-labelledby="fmstr-cmp-tc-quality-control-heading">
            <div class="fmstr-cmp-tc-quality-control__container">
              <div class="fmstr-cmp-tc-quality-control__inner">
                <div class="fmstr-cmp-tc-quality-control__text">
                  <span class="fmstr-cmp-tc-quality-control__eyebrow">Qualität der Fragen</span>
                  <h2 id="fmstr-cmp-tc-quality-control-heading" class="fmstr-cmp-tc-quality-control__heading">
                    Tests mit Fragen, die Sie direkt verwenden können, statt jede Zeile zu prüfen
                  </h2>
                  <div class="fmstr-cmp-tc-quality-control__body">
                    <p>
                      Wenn die KI einen Test entwirft, wählt sie für jede Frage den passenden Fragetyp, schreibt
                      plausible falsche Antworten statt offensichtlicher Lückenfüller und legt dabei gleich die Lösungen
                      fest. Multiple-Choice-Fragen bekommen vier Optionen, von denen zwei ernsthaft infrage kommen,
                      nicht eine richtige und drei Scherzantworten. Kurzantworten bekommen klare Vorgaben, was als
                      richtig gilt. Wahr-oder-falsch-Fragen kommen ohne doppelte Verneinung aus. Das sind die kleinen
                      Entscheidungen, die man beim Erstellen eines Tests sonst bei jeder Frage selbst trifft.
                    </p>
                    <p>
                      Jeder Entwurf landet im Formester-Editor und ist nie ein starres Ergebnis. Formulieren Sie die
                      Frage um, tauschen Sie eine falsche Antwort aus, ändern Sie den Schwierigkeitsgrad, generieren Sie
                      eine einzelne Frage neu oder ändern Sie die Lösung. Die KI erledigt die naheliegenden 80 %. Im
                      Editor kommt bei den letzten 20 % Ihr Urteil dazu.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-tc-quality-control__card">
                  <span class="fmstr-cmp-tc-quality-control__pill">Was die KI automatisch übernimmt</span>
                  <h3 class="fmstr-cmp-tc-quality-control__card-title">
                    Fünf Entscheidungen, die Sie nicht treffen müssen
                  </h3>
                  <ul class="fmstr-cmp-tc-quality-control__list">
                    <li v-for="check in qualityChecks" :key="check.name" class="fmstr-cmp-tc-quality-control__item">
                      <IconCheck class="fmstr-cmp-tc-quality-control__check" :size="20" :stroke-width="2.2" />
                      <span class="fmstr-cmp-tc-quality-control__item-text"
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

    <FeatureShowcase
      description="Erstellen und starten Sie mit KI schnell einen vollständigen Test. Mit diesen einfachen Schritten generieren Sie Fragen, passen Ihren Test an und sammeln Antworten, ganz ohne Handarbeit."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-tc-why-pick" aria-labelledby="fmstr-cmp-tc-why-pick-heading">
            <div class="fmstr-cmp-tc-why-pick__container">
              <header class="fmstr-cmp-tc-why-pick__header">
                <span class="fmstr-cmp-tc-why-pick__eyebrow">Warum Formester</span>
                <h2 id="fmstr-cmp-tc-why-pick-heading" class="fmstr-cmp-tc-why-pick__heading">
                  Warum Lehrkräfte und Trainer Formester als KI-Testgenerator wählen
                </h2>
                <p class="fmstr-cmp-tc-why-pick__sub">
                  Das bekommen Sie, wenn Sie einen Test oder eine Prüfung mit Formester erstellen.
                </p>
              </header>

              <div class="fmstr-cmp-tc-why-pick__grid">
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconShieldCheck :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">KI-Testgenerator im Free-Tarif</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Erstellen Sie einen vollständigen Test aus einem Prompt, einem Lehrplan als PDF oder einer
                    Fragenliste, bevor Sie entscheiden, ob Sie zahlen möchten. Aus derselben Quelle können Sie auch
                    <a :href="lp('/ai-form-generator/') + '#ai-form-builder'"
                      >ein bearbeitbares Formular mit KI erstellen</a
                    >. Keine Kreditkarte, kein ablaufender Testzeitraum.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconCheckboxTick :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Lösungen entstehen zusammen mit den Fragen</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Die Bewertung entsteht gleichzeitig mit den Fragen. Bearbeiten Sie eine Frage, tauschen Sie eine
                    falsche Antwort aus oder ändern Sie die Lösung direkt im Editor. Die Punktzahl wird beim Absenden
                    berechnet. Keine Tabelle, kein Bewertungsraster von Hand und kein neues Lösungsblatt um Mitternacht
                    vor dem Unterricht.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconRowsStack :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Verschiedene Fragetypen in einem Test</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Multiple Choice, wahr oder falsch, Dropdown und Kurzantwort passen in denselben Test. Die KI wählt
                    für jede Frage den richtigen Typ, statt einfach 20 Multiple-Choice-Fragen hintereinander zu stellen.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconPenLine :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Jeder Entwurf ist bearbeitbar</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Das Ergebnis der KI ist der erste Entwurf, nie das letzte Wort. Formulieren Sie eine Frage um,
                    generieren Sie eine einzelne Frage neu, ändern Sie den Schwierigkeitsgrad, tauschen Sie eine falsche
                    Antwort aus oder nutzen Sie eine Vorlage. Nichts ist festgeschrieben.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconPathRoute :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Weiterleitung nach Punktzahl mit bedingter Logik</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Schicken Sie Teilnehmende mit weniger als 60 % zu Übungsmaterial. Wer besteht, bekommt ein
                    <a :href="lp('/blog/how-to-pre-fill-forms-for-certificates-and-feedback/')">Zertifikat (Englisch)</a
                    >, und wer mit Bestnote abschließt, kommt zum nächsten Modul. Die vollständige bedingte Logik gibt
                    es ab dem Personal-Tarif.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <span class="fmstr-cmp-tc-why-pick__icon" aria-hidden="true">
                    <IconMessageCircle :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-tc-why-pick__title">Daten von Lernenden bleiben Daten von Lernenden</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Testantworten werden nicht für das Training von KI-Modellen, für Werbung oder für Analysen
                    verwendet. Das steht in Abschnitt 4.4 unseres AVV. Wir erfüllen DSGVO, UK GDPR und CCPA. Die Daten
                    sind bei der Speicherung und bei der Übertragung (TLS) verschlüsselt. Nachweise für Audits gibt es
                    auf Anfrage.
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
          <section class="fmstr-cmp-tc-why-pick" aria-labelledby="fmstr-cmp-tc-exam-heading">
            <div class="fmstr-cmp-tc-why-pick__container">
              <header class="fmstr-cmp-tc-why-pick__header">
                <span class="fmstr-cmp-tc-why-pick__eyebrow">Prüfungen</span>
                <h2 id="fmstr-cmp-tc-exam-heading" class="fmstr-cmp-tc-why-pick__heading">
                  Klassenarbeit erstellen und als Prüfung durchführen, nicht nur als Quiz
                </h2>
                <p class="fmstr-cmp-tc-why-pick__sub">
                  Ein Übungsquiz darf locker sein, eine Klassenarbeit oder Zertifizierungsprüfung nicht. Wenn die
                  Punktzahl zählt, brauchen Sie eine Uhr, eine faire Bewertung für geratene Antworten und einen festen
                  Zeitraum. Das alles bietet Formester in demselben Test, den Sie gerade generiert haben. Sie möchten
                  lieber ein lockeres Übungsquiz erstellen? Probieren Sie den
                  <a :href="lp('/ai-quiz-maker/')">KI-Quiz-Generator</a> aus.
                </p>
              </header>

              <div class="fmstr-cmp-tc-why-pick__grid">
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Ein Zeitlimit, das dort startet, wo Sie wollen</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Aktivieren Sie in den Formulareinstellungen <strong>Zeitlich begrenzte Einreichung</strong> und
                    geben Sie zwei Stunden, 40 Minuten oder jede andere Zeit vor. Wählen Sie die Seite, auf der die Zeit
                    startet, damit die Seite mit den Hinweisen nicht von der Prüfungszeit abgeht.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Minuspunkte für geratene Antworten</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Geben Sie der richtigen Option einen Punkt und einer falschen Option minus einen. Wer rät, verliert
                    Punkte. So zeigt die Punktzahl, was die Lernenden wirklich wissen.
                    <a
                      :href="
                        lp('/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/')
                      "
                      >So richten Sie eine Prüfung mit Zeitlimit und Minuspunkten ein (Englisch)</a
                    >.
                  </p>
                </article>
                <article class="fmstr-cmp-tc-why-pick__card">
                  <h3 class="fmstr-cmp-tc-why-pick__title">Abschnitte und ein fester Prüfungszeitraum</h3>
                  <p class="fmstr-cmp-tc-why-pick__body">
                    Legen Sie jedes Fach auf eine eigene Seite, zum Beispiel Mathe, Naturwissenschaften und Englisch.
                    Bestimmen Sie dann, <a :href="lp('/features/form-limiter/')">wann die Prüfung beginnt und endet</a>,
                    damit niemand nach Ablauf der Frist einreicht. Bei Aufsätzen und Kurzantworten schlägt die
                    <a :href="lp('/ai-grading-software/')">KI-Bewertung</a> Punkte vor, die Sie übernehmen oder ändern.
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
          <section class="fmstr-cmp-who-uses-formester" aria-labelledby="fmstr-cmp-who-uses-formester-heading">
            <div class="fmstr-cmp-who-uses-formester__inner">
              <header class="fmstr-cmp-who-uses-formester__header">
                <h2 id="fmstr-cmp-who-uses-formester-heading" class="fmstr-cmp-who-uses-formester__heading">
                  Wer mit dem KI-Testgenerator von Formester arbeitet
                </h2>
                <p class="fmstr-cmp-who-uses-formester__subhead">
                  Jeder Test hat eine Aufgabe. So passt Formester zu den Aufgaben, die wir am häufigsten sehen.
                </p>
              </header>

              <div class="fmstr-cmp-who-uses-formester__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-who-uses-formester__card">
                  <span class="fmstr-cmp-who-uses-formester__icon" aria-hidden="true">
                    <component :is="team.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-who-uses-formester__title">{{ team.title }}</h3>
                  <p class="fmstr-cmp-who-uses-formester__desc">{{ team.desc }}</p>
                  <a v-if="team.cta" class="fmstr-cmp-who-uses-formester__cta" :href="lp(team.path)">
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
          <section class="fmstr-cmp-tc-api-mcp" aria-labelledby="fmstr-cmp-tc-api-mcp-title">
            <div class="fmstr-cmp-tc-api-mcp__container">
              <header class="fmstr-cmp-tc-api-mcp__header">
                <span class="fmstr-cmp-tc-api-mcp__eyebrow">Für Entwickler</span>
                <h2 id="fmstr-cmp-tc-api-mcp-title" class="fmstr-cmp-tc-api-mcp__title">
                  Ihre Testergebnisse, bereit für die KI, die Sie schon nutzen
                </h2>
                <p class="fmstr-cmp-tc-api-mcp__intro">
                  Testergebnisse erhalten Sie über unseren MCP-Server oder im Business-Tarif über die REST-API, damit
                  Punktzahlen nicht in einer CSV-Datei enden. Übertragen Sie Ergebnisse in Ihr LMS. Geben Sie Daten zu
                  einzelnen Fragen an einen KI-Assistenten für den Unterricht weiter.
                </p>
              </header>

              <div class="fmstr-cmp-tc-api-mcp__grid">
                <article class="fmstr-cmp-tc-api-mcp__card">
                  <span class="fmstr-cmp-tc-api-mcp__icon" aria-hidden="true">
                    <IconNodesConnect :size="24" />
                  </span>
                  <span class="fmstr-cmp-tc-api-mcp__badge">MCP-Server</span>
                  <h3 class="fmstr-cmp-tc-api-mcp__card-title">
                    Formester mit Claude, ChatGPT oder jedem MCP-fähigen Modell verbinden
                  </h3>
                  <div class="fmstr-cmp-tc-api-mcp__chips">
                    <span class="fmstr-cmp-tc-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Eigene Agenten</span>
                  </div>
                  <p class="fmstr-cmp-tc-api-mcp__body">
                    Verbinden Sie Formester mit einem beliebigen MCP-fähigen Modell, das Ihre Testergebnisse direkt
                    liest. Fragen Sie Claude „Bei welchen Fragen hatten in diesem Halbjahr die meisten Lernenden
                    Schwierigkeiten?“ oder lassen Sie einen eigenen Agenten die Teilnehmenden nach Punktebereichen
                    gruppieren und einen Förderplan für das untere Viertel entwerfen.
                  </p>
                  <a class="fmstr-cmp-tc-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >MCP-Anleitung lesen (Englisch) →</a
                  >
                </article>

                <article class="fmstr-cmp-tc-api-mcp__card">
                  <span class="fmstr-cmp-tc-api-mcp__icon" aria-hidden="true">
                    <IconCode :size="24" />
                  </span>
                  <span class="fmstr-cmp-tc-api-mcp__badge fmstr-cmp-tc-api-mcp__badge--alt">REST API v2</span>
                  <h3 class="fmstr-cmp-tc-api-mcp__card-title">Oder bauen Sie direkt auf der REST-API auf</h3>
                  <div class="fmstr-cmp-tc-api-mcp__chips">
                    <span class="fmstr-cmp-tc-api-mcp__chip">Token per Self-Service</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-tc-api-mcp__chip">Ab Business-Tarif</span>
                  </div>
                  <p class="fmstr-cmp-tc-api-mcp__body">
                    Übertragen Sie Punktzahlen in Ihr LMS, holen Sie die Ergebnisse pro Frage in ein Notenbuch oder
                    bauen Sie eine eigene Auswertung, die auf Lernende mit Förderbedarf hinweist. Ihr API-Token
                    erstellen Sie unter app.formester.com/api selbst, mit zwei Klicks. Kein Support-Ticket, keine
                    Wartezeit.
                  </p>
                  <a class="fmstr-cmp-tc-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >API-Dokumentation lesen (Englisch) →</a
                  >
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
          <section class="fmstr-cmp-privacy-data-ownership" aria-labelledby="fmstr-cmp-privacy-data-ownership-heading">
            <div class="fmstr-cmp-privacy-data-ownership__container">
              <div class="fmstr-cmp-privacy-data-ownership__inner">
                <div class="fmstr-cmp-privacy-data-ownership__text">
                  <span class="fmstr-cmp-privacy-data-ownership__eyebrow">Datenschutz und Datenhoheit</span>
                  <h2 id="fmstr-cmp-privacy-data-ownership-heading" class="fmstr-cmp-privacy-data-ownership__heading">
                    Ihre Inhalte trainieren keine KI. Nicht Ihre, nicht unsere und keine andere.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-ownership__body">
                    <p>
                      Wenn Sie ein PDF hochladen, einen Prompt einfügen oder einen Test generieren, werden diese Inhalte
                      nur zum Erstellen Ihres Tests verwendet und für nichts anderes. Nach Abschnitt 4.4 unseres
                      Auftragsverarbeitungsvertrags (AVV) verwendet Formester Kundendaten nicht für Analysen, Werbung,
                      Marketing oder Produkttraining. Für die Google-Gemini-Integration, mit der wir die KI-Funktionen
                      betreiben, gilt dieselbe Grenze.
                    </p>
                    <p>
                      Verschlüsselt bei der Übertragung und bei der Speicherung, gehostet auf Heroku und AWS, mit
                      automatischen verschlüsselten Backups, die 90 Tage aufbewahrt werden, und vollständiger Löschung
                      auf Anfrage. Wir erfüllen DSGVO, UK GDPR und CCPA. Nach SOC 2 oder ISO 27001 sind wir noch nicht
                      zertifiziert, und das sagen wir Ihnen direkt, statt drum herumzureden.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy-data-ownership__card">
                  <span class="fmstr-cmp-privacy-data-ownership__pill">Aus dem AVV</span>
                  <blockquote class="fmstr-cmp-privacy-data-ownership__quote">
                    „Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining.“
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-ownership__divider" />
                  <p class="fmstr-cmp-privacy-data-ownership__cite">
                    Abschnitt 4.4 des Formester Data Processing Agreement (AVV). Aus dem Englischen übersetzt.
                  </p>
                  <div class="fmstr-cmp-privacy-data-ownership__links">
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

    <CallToActionSection class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-from-formester" aria-labelledby="fmstr-cmp-more-from-formester-heading">
            <div class="fmstr-cmp-more-from-formester__inner">
              <header class="fmstr-cmp-more-from-formester__header">
                <h2 id="fmstr-cmp-more-from-formester-heading" class="fmstr-cmp-more-from-formester__heading">
                  Mehr von Formester für Lehrkräfte und Trainer
                </h2>
                <p class="fmstr-cmp-more-from-formester__subhead">
                  Erstellen Sie mehr als Tests. Vorlagen und Anleitungen für alles rund um Ihre Prüfungen.
                </p>
              </header>

              <div class="fmstr-cmp-more-from-formester__grid">
                <a
                  v-for="link in moreLinks"
                  :key="link.path"
                  class="fmstr-cmp-more-from-formester__card"
                  :href="lp(link.path)"
                >
                  <span class="fmstr-cmp-more-from-formester__icon" aria-hidden="true">
                    <component :is="link.icon" :size="20" />
                  </span>
                  <span class="fmstr-cmp-more-from-formester__label">{{ link.label }}</span>
                  <ArrowRight :size="18" class="fmstr-cmp-more-from-formester__arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqWithCategories :title="faqTitle" :categories="faqCategories" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqWithCategories from '@/components/features/FaqWithCategories.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBookOpen from '@/components/icons/IconBookOpen.vue'
import IconBriefcase from '@/components/icons/IconBriefcase.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconCheckboxTick from '@/components/icons/IconCheckboxTick.vue'
import IconCoach from '@/components/icons/IconCoach.vue'
import IconCode from '@/components/icons/IconCode.vue'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconListBullets from '@/components/icons/IconListBullets.vue'
import IconMessageCircle from '@/components/icons/IconMessageCircle.vue'
import IconMortarboard from '@/components/icons/IconMortarboard.vue'
import IconNodesConnect from '@/components/icons/IconNodesConnect.vue'
import IconPathRoute from '@/components/icons/IconPathRoute.vue'
import IconPenLine from '@/components/icons/IconPenLine.vue'
import IconRowsStack from '@/components/icons/IconRowsStack.vue'
import IconShieldCheck from '@/components/icons/IconShieldCheck.vue'
import IconShieldTick from '@/components/icons/IconShieldTick.vue'
import IconTableLayout from '@/components/icons/IconTableLayout.vue'
import IconTranslate from '@/components/icons/IconTranslate.vue'
import IconUploadTray from '@/components/icons/IconUploadTray.vue'
import IconUserCheck from '@/components/icons/IconUserCheck.vue'
import { USER_COUNT } from '@/constants/userCount.de'
import * as englishPlans from '@/constants/plan'

const m = useMessages()
const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/test-erstellen/'
const TITLE = 'Test erstellen mit KI: Multiple-Choice-Tests | Formester'
const DESCRIPTION =
  'Test erstellen mit KI: Multiple-Choice-Tests und Klassenarbeiten aus einem Prompt, mit automatischer Bewertung und Zeitlimit. Kostenlos starten.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Test erstellen mit KI: Multiple-Choice-Tests', highlight: false, color: '#000000' },
  { text: 'mit automatischer Bewertung', highlight: true, color: '#000000' },
]
const heroDescription =
  'Erstellen Sie einen Test oder eine Prüfung online. Laden Sie ein PDF oder Ihre Notizen hoch oder geben Sie einen Prompt ein, zum Beispiel „HR-Compliance-Test, 15 Fragen, auf Grundlage der angehängten Richtlinie“. In Sekunden haben Sie einen vollständigen Test mit fertigem Lösungsschlüssel. Danach können Sie ein Zeitlimit festlegen, den Test bewerten und teilen.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Klassenarbeit Biologie',
    text: 'Klassenarbeit Biologie zur Zelle mit 20 Multiple-Choice-Fragen und 5 Kurzantwort-Fragen.',
  },
  {
    label: 'HR-Compliance-Test',
    text: '15 Fragen für einen HR-Compliance-Test mit automatischer Bewertung.',
  },
  {
    label: 'JavaScript-Test für Bewerber',
    text: '30-minütiger JavaScript-Einstellungstest mit 8 Multiple-Choice-Fragen und automatischer Bewertung.',
  },
]
const heroFooterItems = [
  { text: 'Tests in Sekunden erstellen' },
  { text: 'Keine technische Einrichtung nötig' },
  { text: `Von über ${USER_COUNT} Lehrkräften, Trainern und Weiterbildungsteams genutzt` },
]

const trustbadgesTitle = [
  {
    text: `Über ${USER_COUNT} Unternehmen, Lehrkräfte und Marketer weltweit vertrauen Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// Example tests: the first questions of each, translated from the English page. `correct` is the
// index of the right option; questions without options are open questions with a model answer.
const demoCards = [
  {
    kind: 'Unterricht',
    title: 'Klassenarbeit Biologie: die Zelle',
    seconds: 42,
    source: 'Kurzer KI-Prompt',
    output: '20 Multiple-Choice-Fragen und 5 Kurzantwort-Fragen',
    count: 25,
    intro:
      'Vorschau auf die ersten drei Fragen. Der vollständige Test hat 20 Multiple-Choice-Fragen und 5 Kurzantwort-Fragen, mit Lösungen und Punkten pro Frage.',
    questions: [
      {
        text: 'Welches Organell erzeugt durch oxidative Phosphorylierung den Großteil des ATP der Zelle?',
        options: ['Der Zellkern', 'Das Mitochondrium', 'Der Golgi-Apparat', 'Das glatte endoplasmatische Retikulum'],
        correct: 1,
      },
      {
        text: 'Eine Pflanzenzelle wird in destilliertes Wasser gelegt. Sie schwillt an, platzt aber nicht. Welche Struktur erklärt das am besten?',
        options: [
          'Die Plasmamembran',
          'Die zentrale Vakuole',
          'Die feste Zellwand aus Cellulose',
          'Die Hülle des Chloroplasten',
        ],
        correct: 2,
      },
      {
        text: 'Erklären Sie, wie die gefaltete Struktur der inneren Mitochondrienmembran mit ihrer Rolle bei der ATP-Produktion zusammenhängt. Zwei bis drei Sätze.',
        input:
          'Hier tippen die Lernenden ihre Antwort ein. Die KI-gestützte Bewertung schlägt anhand des Bewertungsrasters Punkte vor.',
        answer:
          'Die Cristae falten die innere Membran, sodass ihre Oberfläche im Verhältnis zum Volumen groß ist. Dadurch finden mehr Komplexe der Atmungskette und mehr ATP-Synthasen Platz, und jedes Mitochondrium erzeugt mehr ATP.',
      },
    ],
    moreCount: '22 weitere Fragen',
    moreText: 'im vollständigen Test, darunter vier weitere Kurzantwort-Fragen.',
  },
  {
    kind: 'Unternehmen',
    title: 'Compliance-Test: Belästigung am Arbeitsplatz',
    seconds: 28,
    source: 'Kurzer KI-Prompt',
    output: '20 Multiple-Choice-Fragen und 5 Kurzantwort-Fragen',
    count: 25,
    intro:
      'Vorschau auf die ersten drei Fragen. Der vollständige Test hat 20 Multiple-Choice-Fragen und 5 Kurzantwort-Fragen und wird anhand der Lösungen automatisch bewertet.',
    questions: [
      {
        text: 'Was beschreibt Belästigung am Arbeitsplatz nach einer üblichen Unternehmensrichtlinie am besten?',
        options: [
          'Ein einzelnes höfliches Kompliment zur Präsentation eines Kollegen',
          'Wiederholte unerwünschte Bemerkungen über das Aussehen oder die Identität einer Person im Team',
          'Die Frage an einen Kollegen, wie sein Wochenende war',
          'Widerspruch zum Projektansatz eines Kollegen in einem Meeting',
        ],
        correct: 1,
      },
      {
        text: 'Sie beobachten bei der Arbeit etwas, das Sie für Belästigung halten. Was ist der empfohlene erste Schritt?',
        options: [
          'Die beschuldigte Person unter vier Augen zur Rede stellen',
          'Den Vorfall in einem öffentlichen sozialen Netzwerk posten',
          'Den Vorfall über die vorgesehene interne Meldestelle melden',
          'Abwarten, ob das Verhalten noch einmal vorkommt',
        ],
        correct: 2,
      },
      {
        text: 'Eine Teamleiterin hört, wie ein Mitarbeiter aus ihrem Team wiederholt unerwünschte Bemerkungen über den Akzent einer Kollegin macht. Beschreiben Sie die zwei Schritte, die sie unternehmen sollte, in der richtigen Reihenfolge. Zwei bis drei Sätze.',
        input:
          'Hier tippen die Mitarbeitenden ihre Antwort ein. Die KI-gestützte Bewertung schlägt Punkte vor. HR kann sie ändern, bevor die Ergebnisse freigegeben werden.',
        answer:
          'Erstens unterbricht sie das Verhalten sofort, indem sie es benennt und den Mitarbeiter auffordert, damit aufzuhören. Zweitens meldet sie den Vorfall innerhalb eines Arbeitstages über die vorgesehene interne Meldestelle, damit HR ihn prüfen kann.',
      },
    ],
    moreCount: '22 weitere Fragen',
    moreText: 'im vollständigen Test, darunter vier weitere Kurzantwort-Fragen.',
  },
  {
    kind: 'Training',
    title: 'Fußball U15: Check nach dem Training',
    seconds: 11,
    source: 'Eingefügte Trainingsnotizen einer Woche',
    output: '10 Multiple-Choice-Fragen, Zeitlimit 5 Minuten',
    count: 10,
    intro:
      'Vorschau auf die ersten drei Fragen. Der vollständige Test hat 10 Multiple-Choice-Fragen und ein Zeitlimit von fünf Minuten. Er zeigt, wer die taktischen Inhalte der Woche verstanden hat.',
    questions: [
      {
        text: 'Was ist im 4-3-3 aus dem Spiel heraus die Hauptaufgabe der beiden Flügelspieler?',
        options: [
          'Bei Ballverlust das zentrale Mittelfeld verteidigen',
          'Nur bei Standardsituationen nach hinten arbeiten',
          'Die gegnerische Abwehr in die Breite ziehen und Flanken in den Strafraum schlagen',
          'In die Viererkette zurückfallen und eine Fünferkette bilden',
        ],
        correct: 2,
      },
      {
        text: 'Was war bei der Pressingübung am Mittwoch das Signal für die drei Angreifer, die gegnerische Abwehrreihe anzulaufen?',
        options: [
          'Jedes Mal, wenn der gegnerische Torwart den Ball hat',
          'Ein Rückpass auf einen Verteidiger oder eine schlechte Ballannahme',
          'Wenn sich der gegnerische Stürmer fallen lässt, um den Ball zu holen',
          'Immer wenn der Schiedsrichter pfeift',
        ],
        correct: 1,
      },
      {
        text: 'Sie nehmen den Ball in der eigenen Hälfte an, und zwei Gegenspieler laufen Sie gleichzeitig an. Was ist laut den Trainingsnotizen dieser Woche die erste Option?',
        options: [
          'Den Ball ins Aus spielen und mit dem Einwurf neu beginnen',
          'Versuchen, beide Gegenspieler auszudribbeln',
          'Mit dem nächsten freien Mitspieler einen Doppelpass spielen, um das Pressing zu überspielen',
          'Einen langen Ball nach vorne schlagen, egal wo die Mitspieler stehen',
        ],
        correct: 2,
      },
    ],
    moreCount: '7 weitere Fragen',
    moreText: 'im vollständigen Test, jede zu einer Übung aus dieser Woche.',
  },
]

const inputRows = [
  {
    icon: IconUploadTray,
    name: 'Was Sie hochladen können',
    meta: 'Ausgangsmaterial',
    desc: 'PDFs, Bilder (PNG, JPG, GIF oder WebP), ein Prompt oder eingefügte Notizen und Fragen. Bis zu 10 Dateien auf einmal. Pro Datei sind im Free-Tarif 10 MB möglich, in Personal und Business 25 MB.',
    pills: ['PDF', 'Bilder', 'Prompt', 'Eingefügter Text'],
  },
  {
    icon: IconListBullets,
    name: 'Welche Fragetypen Sie bekommen',
    meta: 'Ausgabeformate',
    desc: 'Die KI schreibt Multiple-Choice-, Wahr-oder-falsch-, Dropdown- und Bildauswahl-Fragen, die alle automatisch bewertet werden. Lückentexte, Kurzantworten und offene Fragen können Sie im selben Test ergänzen. Legen Sie die Punkte fest und prüfen Sie die Lösungen, bevor Sie veröffentlichen.',
    pills: [
      'Multiple Choice',
      'Wahr oder falsch',
      'Lückentext',
      'Kurzantwort',
      'Dropdown',
      'Bildauswahl',
      'Offene Fragen',
    ],
  },
  {
    icon: IconTranslate,
    name: 'Sprachen',
    meta: 'Ausgabe',
    desc: 'Viele Sprachen, darunter Englisch, Spanisch, Französisch, Hindi, Arabisch, Mandarin, Japanisch, Deutsch, Portugiesisch und Türkisch.',
  },
]

const qualityChecks = [
  {
    name: 'Plausible falsche Antworten',
    text: ' bei jeder Multiple-Choice-Frage statt offensichtlicher Lückenfüller, die man auf den ersten Blick ausschließt.',
  },
  {
    name: 'Lösungen entstehen zusammen mit den Fragen',
    text: ', sodass Sie sie nach dem Bearbeiten der Fragen nicht neu anlegen müssen.',
  },
  {
    name: 'Gemischte Schwierigkeitsgrade',
    text: ' im ganzen Test (leicht, mittel, schwer), damit sich die Punkte so verteilen wie bei einem echten Test.',
  },
  {
    name: 'Verschiedene Fragetypen',
    text: ' wie Multiple Choice, wahr oder falsch und Kurzantwort statt 20 Multiple-Choice-Fragen hintereinander.',
  },
  {
    name: 'Verräterische Wörter werden markiert',
    text: ' („immer“, „nie“, „alle oben genannten“), weil sie die Antwort verraten, bevor jemand die Optionen gelesen hat.',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const strapiImage = (url, alt, width, height) => ({ imageAlt: alt, imageUrl: null, image: { url, width, height } })
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const stepsTitle = [{ text: 'So erstellen Sie einen Online-Test in Sekunden', highlight: false }]
const steps = [
  {
    id: 1,
    title: 'Test mit KI generieren',
    description_markdown:
      'Melden Sie sich an, klicken Sie auf **Neues Formular erstellen** und wählen Sie das **KI-Quiz**. Geben Sie Ihren Prompt ein, zum Beispiel „Erstelle einen Test zum Klimawandel“, und klicken Sie auf **Generieren**.',
    cardImage: strapiImage(`${S3}Component_960_490ea62b2d.png`, 'Screenshot des KI-Generators in Formester', 682, 521),
  },
  {
    id: 2,
    title: 'Test anpassen',
    description_markdown: `Bearbeiten Sie das Layout, fügen Sie Fragen hinzu oder entfernen Sie sie und ändern Sie Fragetypen. Sie können [Bilder und Videos einbetten (Englisch)](${lp('/blog/how-to-upload-photo-to-online-form/')}) oder Wahr-oder-falsch- und Multiple-Choice-Fragen einfügen.`,
    cardImage: strapiImage(
      `${S3}Component_962_333e109cae.png`,
      'Screenshot des Formular-Editors in Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Test gestalten',
    description_markdown: `Sehen Sie das Ergebnis durch. Generieren Sie eine einzelne Frage neu, tauschen Sie eine falsche Antwort aus, ändern Sie eine richtige Antwort oder passen Sie die Punkte an. Fügen Sie eine Einleitung, ein Zeitlimit, eine Bestehensgrenze und Verzweigungen hinzu. Wenden Sie ein [fertiges Design](${lp('/features/branding-kit/')}) aus Ihrem Branding-Kit an, damit der Test nach Ihrer Schule aussieht und nicht nach einer Standardsoftware.`,
    cardImage: strapiImage(
      `${S3}Component_963_97f9f9c3f3.png`,
      'Screenshot der Design-Einstellungen in Formester',
      682,
      521,
    ),
  },
  {
    id: 4,
    title: 'Punkte oder Ergebnisse festlegen',
    description_markdown: `Für die automatische Punktevergabe öffnen Sie den Tab **Erweitert**. Mit dem **Punkte-Quiz** weisen Sie jeder Antwort in jeder Frage Punkte zu.\n\nWenn je nach Antworten unterschiedliche Abschlussseiten erscheinen sollen, nutzen Sie das [Ergebnis-Quiz (Englisch)](${lp('/blog/how-to-create-an-outcome-quiz/')}).`,
    cardImage: strapiImage(`${S3}Component_964_71104b60cc.png`, 'Screenshot der Punktevergabe in Formester', 682, 521),
  },
  {
    id: 5,
    title: 'Veröffentlichen und teilen',
    description_markdown: `Wenn Sie mit Design und Funktion des Tests zufrieden sind, klicken Sie auf **Veröffentlichen**. Im Tab **Teilen** passen Sie dann die Einstellungen an.\n\nHier können Sie [Datum, Zeit und Anzahl der Einreichungen begrenzen](${lp('/features/form-limiter/')}). Kopieren Sie einfach den Link und teilen Sie ihn mit den Teilnehmenden, zum Beispiel in sozialen Netzwerken.`,
    cardImage: strapiImage(
      `${S3}Component_965_30b36ae0c5.png`,
      'Screenshot der Optionen zum Veröffentlichen in Formester',
      682,
      521,
    ),
  },
  {
    id: 6,
    title: 'Ergebnisse auswerten',
    description_markdown: `Im Tab **Ergebnisse** sehen Sie die Antworten der Teilnehmenden. Exportieren Sie die Ergebnisse als CSV-Datei oder [verbinden Sie Google Sheets](${lp('/integrations/google-sheets/')}).`,
    cardImage: strapiImage(`${S3}Component_966_de4d539da9.png`, 'Screenshot der Auswertung in Formester', 682, 521),
  },
]

const teams = [
  {
    icon: IconMortarboard,
    title: 'Lehrkräfte und Dozierende',
    desc: 'Laden Sie das Kapitel hoch, das Sie gerade unterrichtet haben. Sie bekommen eine Klassenarbeit mit zwanzig Fragen, nach der Bloom-Taxonomie eingeordnet und mit Verweis auf die Seitenzahlen in Ihrem Material. Exportieren Sie sie nach Google Forms, Canvas oder Moodle, bevor es klingelt.',
    cta: 'Quiz-Vorlagen ansehen',
    path: '/templates/categories/quizzes/',
  },
  {
    icon: IconBriefcase,
    title: 'Weiterbildung und Trainer in Unternehmen',
    desc: 'Laden Sie die vierzigseitige Richtlinie gegen Belästigung hoch, die niemand liest. Sie bekommen einen Compliance-Test mit fünfzehn Fragen, der wirklich auf der Richtlinie beruht und nicht auf einer allgemeinen Vorlage. Stellen Sie je nach Berufsgruppe andere Fragen, bewerten Sie automatisch und übertragen Sie „bestanden“ oder „nicht bestanden“ direkt in Ihr LMS, damit HR niemandem hinterherlaufen muss.',
    cta: 'Vorlagen für Schulungen ansehen',
    path: '/templates/categories/training-forms/',
  },
  {
    icon: IconUserCheck,
    title: 'Recruiting und Personalauswahl',
    desc: 'Prüfen Sie Bewerber mit einem Fachtest für die jeweilige Stelle, erstellt aus Ihrer Stellenbeschreibung oder Ihrem Bewertungsraster für Interviews. Bewerten Sie Kurzantworten mit KI-Unterstützung. Treffen Sie die Vorauswahl in einer Ansicht.',
    cta: 'Vorlagen für Kompetenztests ansehen',
    path: '/templates/categories/analysis-and-assessment/',
  },
  {
    icon: IconCoach,
    title: 'Coaches und Bootcamps',
    desc: 'Laden Sie die Notizen der Woche hoch. Sie bekommen einen Verständnischeck mit zehn Fragen, den Sie per Slack oder WhatsApp teilen. Wer ihn abgeschlossen hat, sehen Sie live. So finden Sie die zwei Personen, die dasselbe Konzept nicht verstanden haben, noch vor dem Training der nächsten Woche.',
  },
  {
    icon: IconBookOpen,
    title: 'Schüler, Studierende und Selbstlernende',
    desc: 'Fügen Sie die Vorlesungsnotizen einer Woche ein. Sie bekommen einen Übungstest mit Erklärungen, den Sie wiederholen und mischen können und in dem Sie die Fragen markieren, die noch nicht sitzen. Im Free-Tarif dauerhaft kostenlos.',
  },
]

const extrasTitle = [{ text: 'Für den Prüfungstag gemacht, nicht für die Demo', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Automatische E-Mails',
    description_markdown: `Mit dem [Autoresponder](${lp('/features/autoresponder-email/')}) schicken Sie Teilnehmenden automatisch eigene Benachrichtigungen per SMTP-E-Mail.\n\nSie können auch Ihre eigene E-Mail-Adresse hinterlegen und werden bei jeder neuen Einreichung sofort benachrichtigt.`,
    cardImage: strapiImage(
      `${S3}auto_responder_01eff49b50.svg`,
      'Screenshot des Autoresponders in Formester',
      632,
      500,
    ),
  },
  {
    id: 2,
    title: 'QR-Code-Generator',
    description_markdown: `Mit dem [integrierten QR-Code-Generator](${lp('/features/qr-code-generator/')}) erstellen Sie einen eigenen QR-Code für diesen Test und teilen ihn mit anderen.\n\nSie finden die Funktion in den Einstellungen unter **Teilen**. Laden Sie den QR-Code einfach herunter und teilen Sie ihn mit den Teilnehmenden.`,
    cardImage: {
      imageAlt: 'Screenshot des QR-Code-Generators in Formester',
      imageUrl: `${S3}Component_925_3_badbf13f4c.png`,
      image: null,
    },
  },
  {
    id: 3,
    title: 'Der Test läuft offline, wenn das WLAN ausfällt',
    description_markdown: `Aktivieren Sie [Offline-Formulare](${lp('/features/offline-forms/')}), und der Test funktioniert weiter, auch wenn das Internet ausfällt. Einreichungen werden auf dem Gerät gesammelt und übertragen, sobald Sie wieder online sind. Das hilft bei Schulungen im Außeneinsatz, Prüfungen außer Haus und in jedem Klassenraum, in dem der Router im ungünstigsten Moment streikt.`,
    cardImage: strapiImage(
      `${S3}offiline_forms_hero_illustration_d85eb96a5d.svg`,
      'Illustration von Offline-Formularen in Formester',
      484,
      433,
    ),
  },
  {
    id: 4,
    title: 'Einreichungen steuern, passend zur Unterrichtszeit',
    description_markdown: `Legen Sie mit dem [Formular-Limit](${lp('/features/form-limiter/')}) genau fest, in welchem Zeitraum Ihr Test offen ist, und begrenzen Sie die Gesamtzahl der Einreichungen, damit nach dem Klingeln nichts mehr eingeht. Die [E-Mail-Verifizierung](${lp('/features/email-verification/')}) stellt sicher, dass jede Einreichung von einer echten Adresse kommt, die Sie erwarten. Der Spamschutz blockiert Bots, bevor sie einen Platz belegen.`,
    cardImage: strapiImage(
      `${S3}Share_and_Track_Formester_Quiz_Generator_73dd55145a.png`,
      'Screenshot der Einstellungen für Einreichungen in Formester',
      1582,
      1138,
    ),
  },
]

const testimonialsHeading = [{ text: 'Das sagen unsere Kunden über Formester', highlight: false }]
// Translated from the English reviews on pages/test-creator.vue (same wording as the other German
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment:
      'Ich arbeite sehr gern mit Formester. Es ist übersichtlich und unkompliziert und macht genau das, was es soll, und zwar gut.',
  },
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
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'Wir haben vorher etwa 4 Quiz-Tools für unseren Lead-Funnel ausprobiert, und ehrlich gesagt ist das hier das einzige, das mich am Ende nicht genervt hat. Die KI hat den Großteil der Arbeit erledigt, und die Anpassungen funktionieren wirklich.',
  },
]

const moreLinks = [
  {
    icon: IconShieldTick,
    label: 'Unser Quiz-Maker mit automatischer Bewertung',
    path: '/features/quiz-maker-features/',
  },
  { icon: IconListBullets, label: 'Online-Fragebogen erstellen', path: '/questionnaire-maker/' },
  { icon: IconTableLayout, label: 'Fertige Quiz-Vorlagen', path: '/templates/categories/quizzes/' },
  {
    icon: IconMortarboard,
    label: 'Formulare für Schulen und Hochschulen',
    path: '/templates/categories/academic-educational-forms/',
  },
  {
    icon: IconBriefcase,
    label: 'Formulare für Schulungen und Weiterbildung',
    path: '/templates/categories/training-forms/',
  },
  {
    icon: IconUserCheck,
    label: 'Vorlage für einen Kompetenztest',
    path: '/templates/employee-training-quiz-assessing-key-skills-46228/',
  },
  {
    icon: IconBookOpen,
    label: 'Die besten Online-Quiz-Tools für Lehrkräfte (Englisch)',
    path: '/blog/best-online-quiz-maker-for-teachers/',
  },
  {
    icon: IconCompass,
    label: 'Formester für Schulungen und Prüfungen',
    path: '/use-case/formester-for-training-and-assessments/',
  },
]

const faqTitle = [{ text: 'Häufig gestellte Fragen', highlight: false }]
// FaqWithCategories renders body_markdown when it's set and falls back to body. The structured data
// below always uses the plain body.
const faqCategories = [
  {
    title: [{ text: 'Allgemeine Fragen' }],
    faqList: [
      {
        header: 'Was ist ein KI-Testgenerator?',
        body: 'Ein KI-Testgenerator ist ein Tool, das vollständige Tests automatisch erstellt. Sie geben einfach ein Thema oder einen kurzen Prompt ein, und das System erstellt Fragen, Antwortoptionen und Bewertungsregeln für Sie. Das spart Zeit, und Sie müssen nicht jede Frage selbst schreiben.',
      },
      {
        header: 'Kann ich mit Formester eine Klassenarbeit oder Prüfung erstellen?',
        body: 'Ja. Generieren Sie die Fragen aus Ihrem Lehrplan, Ihren Notizen oder einem PDF und teilen Sie die Prüfung in Abschnitte mit je einer Seite. Legen Sie ein Zeitlimit fest, vergeben Sie Minuspunkte, wenn Sie vom Raten abhalten möchten, und bestimmen Sie, wann die Prüfung beginnt und endet. Formester bewertet Fragen mit festen Antworten beim Absenden, und die KI-Bewertung hilft bei schriftlichen Antworten.',
        body_markdown: `Ja. Generieren Sie die Fragen aus Ihrem Lehrplan, Ihren Notizen oder einem PDF und teilen Sie die Prüfung in Abschnitte mit je einer Seite. Legen Sie ein Zeitlimit fest, vergeben Sie Minuspunkte, wenn Sie vom Raten abhalten möchten, und [bestimmen Sie, wann die Prüfung beginnt und endet](${lp('/features/form-limiter/')}). Formester bewertet Fragen mit festen Antworten beim Absenden, und die [KI-Bewertung](${lp('/ai-grading-software/')}) hilft bei schriftlichen Antworten.`,
      },
      {
        header: 'Gibt es ein kostenloses Online-Tool, mit dem Lehrkräfte Prüfungen erstellen können?',
        body: 'Ja. Sie können mit Formester kostenlos starten. Lehrkräfte generieren eine Prüfung aus Notizen oder einem PDF, teilen sie in Abschnitte auf und versenden sie als Link. Fragen mit festen Antworten werden automatisch bewertet, und die KI-Bewertung schlägt Punkte für schriftliche Antworten vor. Das Zeitlimit gibt es in den Tarifen Personal und Business.',
        body_markdown: `Ja. Sie können mit Formester kostenlos starten. Lehrkräfte generieren eine Prüfung aus Notizen oder einem PDF, teilen sie in Abschnitte auf und versenden sie als Link. Fragen mit festen Antworten werden automatisch bewertet, und die [KI-Bewertung](${lp('/ai-grading-software/')}) schlägt Punkte für schriftliche Antworten vor. Das Zeitlimit gibt es in den Tarifen Personal und Business.`,
      },
      {
        header: 'Was ist der Unterschied zwischen einem Testgenerator und einem Quiz-Generator?',
        body: 'Ein Quiz ist meist kurz, und es hängt wenig davon ab. Ein Test oder eine Prüfung zählt für die Note und braucht deshalb ein Zeitlimit, Bewertungsregeln und einen festen Zeitraum. Formester kann beides. Für kurze Übungsquizze nutzen Sie den KI-Quiz-Generator.',
        body_markdown: `Ein Quiz ist meist kurz, und es hängt wenig davon ab. Ein Test oder eine Prüfung zählt für die Note und braucht deshalb ein Zeitlimit, Bewertungsregeln und einen festen Zeitraum. Formester kann beides. Für kurze Übungsquizze nutzen Sie den [KI-Quiz-Generator](${lp('/ai-quiz-maker/')}).`,
      },
      {
        header: 'Wie funktioniert ein KI-Testgenerator?',
        body: 'Sie geben ein Thema ein, zum Beispiel „Test zu Grundlagen der Algebra“ oder „Quiz zur Arbeitssicherheit für Mitarbeitende“. Die KI analysiert Ihre Eingabe und erstellt passende Fragen mit Antwortoptionen. Danach können Sie die Fragen bearbeiten, den Schwierigkeitsgrad anpassen, Punkte festlegen und den Test veröffentlichen.',
      },
      {
        header: 'Wer kann einen KI-Testgenerator nutzen?',
        body: 'Lehrkräfte, Lernende, Trainer, HR-Teams und Unternehmen. Er hilft allen, die schnelle, zuverlässige und automatisch bewertete Tests brauchen.',
      },
      {
        header: 'Kann ich einen Test ohne Programmierkenntnisse erstellen?',
        body: 'Ja. Sie erstellen und veröffentlichen einen vollständigen Online-Test, ohne Code zu schreiben. Alles läuft über eine einfache Oberfläche: Thema eingeben, die erstellten Fragen prüfen und nach Bedarf anpassen.',
      },
      {
        header: 'Welche Dateien kann ich hochladen?',
        body: 'Sie können PDFs und Bilder (PNG, JPG, GIF oder WebP) hochladen, bis zu 10 Dateien auf einmal. Pro Datei sind im Free-Tarif 10 MB möglich, in Personal und Business 25 MB. Sie können auch einen Prompt eingeben oder Notizen und eine Fragenliste einfügen.',
      },
      {
        header: 'Ist der KI-Testgenerator kostenlos?',
        body: 'Ja. Sie registrieren sich ohne Kreditkarte und können Tests im Free-Tarif generieren und veröffentlichen. Enthalten sind 2 KI-Generierungen pro Tag, unbegrenzt viele Tests und Antworten und die automatische Bewertung. Der Personal-Tarif bietet zusätzlich ein Zeitlimit und bedingte Logik und entfernt das Formester-Branding.',
      },
      {
        header: 'Wie viele Fragen kann ich aus einem Upload generieren?',
        body: 'Die Zahl der Fragen pro Test ist nicht begrenzt. Geben Sie im Prompt an, wie viele Sie möchten, und ergänzen Sie weitere im Editor. Der Free-Tarif enthält 2 KI-Generierungen pro Tag.',
      },
      {
        header: 'Kann ich die von der KI erstellten Fragen bearbeiten?',
        body: 'Ja. Formulieren Sie jede Frage um, tauschen Sie eine falsche Antwort aus, ändern Sie die richtige Antwort, passen Sie die Punkte an oder generieren Sie eine einzelne Frage neu, ohne den Rest zu verändern. Nichts wird veröffentlicht, bevor Sie auf Veröffentlichen klicken.',
      },
      {
        header: 'Welche Fragetypen werden unterstützt?',
        body: 'Die KI schreibt Multiple-Choice-, Wahr-oder-falsch-, Dropdown- und Bildauswahl-Fragen, die alle automatisch bewertet werden. Sie können außerdem Lückentexte, Kurzantworten und offene Fragen ergänzen.',
      },
      {
        header: 'Erstellt die KI auch Lösungen und Bewertungsregeln?',
        body: 'Ja. Die KI markiert die richtige Antwort und legt die Punkte für jede Frage fest, die sie bewerten kann. Beides können Sie vor dem Veröffentlichen ändern. Die Punktzahl steht fest, sobald der Test abgeschickt ist. Kurzantworten können Sie mit KI-Unterstützung bewerten.',
        body_markdown: `Ja. Die KI markiert die richtige Antwort und legt die Punkte für jede Frage fest, die sie bewerten kann. Beides können Sie vor dem Veröffentlichen ändern. Die Punktzahl steht fest, sobald der Test abgeschickt ist. Kurzantworten können Sie mit [KI-Unterstützung](${lp('/features/quiz-maker-features/')}) bewerten.`,
      },
      {
        header: 'Wie genau sind die Fragen, die die KI erstellt?',
        body: 'Die Fragen beruhen auf Ihrem Material, aber die KI kann trotzdem Fehler machen. Prüfen Sie jede Frage und ihre Antwort, bevor Sie den Test veröffentlichen. Sie können alle Fragen bearbeiten.',
      },
    ],
  },
  {
    title: [{ text: 'Tests erstellen' }],
    faqList: [
      {
        header: 'Wie kann ich einen Multiple-Choice-Test erstellen?',
        body: 'Beschreiben Sie den Test im Eingabefeld, zum Beispiel einen Multiple-Choice-Test zur Zellbiologie mit 20 Fragen. Die KI erstellt die Fragen mit Antwortoptionen und schlägt eine Punkteverteilung vor. Prüfen Sie die Fragen im Editor und teilen Sie den Test per Link oder QR-Code.',
      },
      {
        header: 'Wie kann ich Multiple-Choice-Fragen erstellen?',
        body: 'Geben Sie im Eingabefeld das Thema und die gewünschte Zahl der Fragen an, zum Beispiel zehn Multiple-Choice-Fragen zur Französischen Revolution mit je vier Antwortoptionen. Die KI erstellt die Fragen mit Antwortoptionen und schlägt eine Punkteverteilung vor. Im Editor ändern Sie Antwortoptionen, legen die Punkte fest oder fügen weitere Fragen hinzu.',
      },
      {
        header: 'Kann ich ein Zeitlimit für meinen Test festlegen?',
        body: 'Ja, in den Tarifen Personal und Business. Aktivieren Sie unter „Formularverhalten“ die Option „Zeitlich begrenzte Einreichung“, legen Sie die Zeit in Stunden, Minuten oder Sekunden fest und wählen Sie die Seite, auf der die Zeit startet. Für Prüfungen können Sie das Zeitlimit mit Minuspunkten kombinieren. Eine Anleitung zu beidem finden Sie im Formester-Blog (Englisch).',
        body_markdown: `Ja, in den Tarifen Personal und Business. Aktivieren Sie unter **Formularverhalten** die Option **Zeitlich begrenzte Einreichung**, legen Sie die Zeit in Stunden, Minuten oder Sekunden fest und wählen Sie die Seite, auf der die Zeit startet. Für Prüfungen können Sie das Zeitlimit mit Minuspunkten kombinieren. Diese Anleitung zeigt beides: [So erstellen Sie eine Prüfung mit Zeitlimit und Minuspunkten (Englisch)](${lp('/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/')}).`,
      },
      {
        header: 'Erstellt die KI auch die richtigen Antworten?',
        body: 'Ja. Der KI-Testgenerator von Formester erstellt nicht nur die Fragen, sondern schlägt auch die richtigen Antworten vor.',
      },
      {
        header: 'Können Teilnehmende pausieren und später weitermachen?',
        body: 'Ja, im Business-Tarif. Teilnehmende können ihren Fortschritt speichern und den Test später abschließen. Das hilft bei langen Tests.',
      },
      {
        header: 'Kann ich meinen Test vor dem Teilen ansehen?',
        body: 'Ja. Vor dem Veröffentlichen sehen Sie Ihren mit KI erstellten Test in der Vorschau genau so, wie ihn die Teilnehmenden sehen.',
      },
      {
        header: 'Wem gehören die Tests, die ich erstelle?',
        body: 'Ihnen. Formester trainiert keine Modelle mit Ihren Uploads oder den generierten Tests. Sie können einen Test, eine Quelldatei oder einen ganzen Workspace jederzeit löschen.',
      },
    ],
  },
  {
    title: [{ text: 'Software und Tools' }],
    faqList: [
      {
        header: 'Was ist der beste KI-Testgenerator für Lehrkräfte?',
        body: 'Wählen Sie ein Tool, das Fragen aus Ihren eigenen Notizen oder PDFs schreibt, jede Frage bearbeiten lässt und die Antworten für Sie bewertet. Formester kann alles drei, und der Einstieg ist kostenlos. Für Live-Spiele im Unterricht passt ein Tool wie Kahoot besser.',
      },
      {
        header: 'Mit welchem Tool erstelle ich ein eigenes Quiz?',
        body: 'Mit dem KI-Quiz-Generator von Formester erstellen Sie schnell Ihr eigenes Quiz. Geben Sie einfach ein Thema ein, und die KI erstellt Fragen, Antworten und Punkte.',
        body_markdown: `Mit dem [KI-Quiz-Generator](${lp('/ai-quiz-maker/')}) von Formester erstellen Sie schnell Ihr eigenes Quiz. Geben Sie einfach ein Thema ein, und die KI erstellt Fragen, Antworten und Punkte.`,
      },
      {
        header: 'Was ist die beste Software zum Erstellen von Tests?',
        body: 'Das hängt vom Test ab. Wenn Sie einen bewerteten Test aus einem PDF oder Prompt möchten, schreibt Formester die Fragen, legt die Lösungen fest und bewertet die Antworten. Wenn Sie Teilnehmende per Webcam beaufsichtigen müssen, brauchen Sie dafür ein eigenes Tool.',
      },
    ],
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
        'Test erstellen, Test erstellen KI, Multiple-Choice-Test erstellen, Multiple-Choice-Fragen erstellen, Klassenarbeit erstellen, Online-Test erstellen, KI-Testgenerator',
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
        { '@type': 'ListItem', position: 2, name: 'Test erstellen', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Formester KI-Testgenerator',
      inLanguage: 'de',
      description:
        'Machen Sie aus einem PDF, Notizen oder einem Prompt in Sekunden einen vollständig bewerteten Test. Generieren Sie Fragen, Lösungen und Bewertungsregeln mit KI und bearbeiten, veröffentlichen und bewerten Sie den Test automatisch an einem Ort.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal'][i],
        url: 'https://formester.com/de/preise/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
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
      mainEntity: faqCategories
        .flatMap((category) => category.faqList)
        .map(({ header, body }) => ({
          '@type': 'Question',
          name: header,
          acceptedAnswer: { '@type': 'Answer', text: body },
        })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/test-creator.css"></style>
