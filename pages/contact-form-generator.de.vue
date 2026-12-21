<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-hero">
          <div class="fmstr-cmp-cfg-hero__container">
            <span class="fmstr-cmp-cfg-hero__badge">Dauerhaft kostenlos. Keine Kreditkarte</span>
            <h1 class="fmstr-cmp-cfg-hero__h1">
              <span class="fmstr-cmp-cfg-hero__h1-accent">Kontaktformular erstellen</span>: kostenloser Generator, in
              zwei Minuten online
            </h1>
            <p class="fmstr-cmp-cfg-hero__sub">
              Kontaktformular erstellen, eine Zeile Einbettungscode kopieren und in eine beliebige Website einfügen. Im
              Free-Tarif gibt es unbegrenzt viele Antworten. Spam-Schutz, Autoresponder und E-Mail-Weiterleitung sind
              enthalten.
            </p>
            <div class="fmstr-cmp-cfg-hero__ctas">
              <a class="fmstr-cmp-cfg-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=de"
                >Kostenlos starten
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a class="fmstr-cmp-cfg-hero__cta-secondary" href="#3-ways">So funktioniert es</a>
            </div>
            <div class="fmstr-cmp-cfg-hero__footer">
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Von über {{ TEAM_COUNT }} Teams genutzt</span
              >
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Unbegrenzt viele Antworten im Free-Tarif</span
              >
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Einrichtung in 2 Minuten</span
              >
            </div>
          </div>
        </section>
      </div>
    </section>

    <TrustSeals
      label="Von führenden Organisationen genutzt"
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-cfg-3ways" aria-labelledby="fmstr-cmp-cfg-3ways-h2">
            <div class="fmstr-cmp-cfg-3ways__container">
              <div class="fmstr-cmp-cfg-3ways__header">
                <div class="fmstr-cmp-cfg-3ways__eyebrow">So funktioniert es</div>
                <h2 class="fmstr-cmp-cfg-3ways__h2" id="fmstr-cmp-cfg-3ways-h2">
                  Drei Wege, ein Kontaktformular zu erstellen
                </h2>
                <p class="fmstr-cmp-cfg-3ways__sub">
                  Wählen Sie den Einstieg, der zu Ihrer Arbeitsweise passt. Jeder Weg führt zu einem Formular, das Sie
                  in jede Website einbetten können.
                </p>
              </div>

              <div class="fmstr-cmp-cfg-3ways__grid">
                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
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
                  <h3 class="fmstr-cmp-cfg-3ways__title">Mit einer Vorlage starten</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Laden Sie eine fertige Kontaktformular-Vorlage in den Editor. Tauschen Sie die Felder aus, verbinden
                    Sie Ihre E-Mail-Adresse und veröffentlichen Sie das Formular. In zwei Minuten ist es online.
                  </p>
                  <p class="fmstr-cmp-cfg-3ways__example">
                    Ideal, wenn die Website diese Woche online geht und Sie keine Designentscheidungen treffen möchten.
                  </p>
                </div>

                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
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
                  <h3 class="fmstr-cmp-cfg-3ways__title">Mit KI erstellen</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Schreiben Sie, was Ihr Kontaktformular abfragen soll. Unsere KI wählt die passenden Feldtypen,
                    richtet die Validierung ein und ergänzt die Weiterleitungslogik. In 30 Sekunden fertig.
                  </p>
                </div>

                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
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
                  <h3 class="fmstr-cmp-cfg-3ways__title">Von Grund auf erstellen</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Ziehen Sie Felder auf eine leere Fläche. Sie haben volle Kontrolle über jeden Feldtyp, die
                    Reihenfolge, jede Validierungsregel und das Layout. Für den Fall, dass das Design exakt stimmen
                    muss.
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
        <section class="fmstr-cmp-cfg-inputs" aria-labelledby="fmstr-cmp-cfg-inputs-heading">
          <div class="fmstr-cmp-cfg-inputs__container">
            <header class="fmstr-cmp-cfg-inputs__header">
              <h2 id="fmstr-cmp-cfg-inputs-heading" class="fmstr-cmp-cfg-inputs__heading">
                Alle Feldtypen, die Ihr Kontaktformular braucht
              </h2>
              <p class="fmstr-cmp-cfg-inputs__sub">
                Vom kurzen Text über den Datei-Upload bis zur Unterschrift: Alle Felder sind im Free-Tarif enthalten.
                Ordnen Sie sie per Drag-and-drop neu an oder nutzen Sie bedingte Logik, um Felder abhängig von früheren
                Antworten einzublenden.
              </p>
            </header>

            <div class="fmstr-cmp-cfg-inputs__grid">
              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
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
                    <path
                      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Texteingaben</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Name, E-Mail, Telefon, Nachricht, URL, Adresse. Alles wird direkt beim Ausfüllen geprüft und passt
                  sich jeder Bildschirmgröße an. Die E-Mail-Adresse wird auf ihre Domain geprüft, die Telefonnummer mit
                  Ländervorwahl formatiert.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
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
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="M9 13h6M9 17h4" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Auswahlfelder</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Dropdown, Optionsfeld, Kontrollkästchen, Bewertungsskala, Matrix. Leiten Sie Einreichungen nach jeder
                  Auswahl weiter: Support an Slack, Vertrieb an das CRM,
                  <a :href="lp('/integrations/asana/') + '#capabilities'">Projektanfragen an Asana (Englisch)</a>,
                  Feedback an Notion.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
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
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" />
                    <line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Erweiterte Felder</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Datei-Upload mit Limits für Größe und Dateityp, Datums- und Uhrzeitauswahl, elektronische Unterschrift
                  für Einwilligung und Kontaktdaten in einem Formular, Bild-Upload mit Vorschau.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-quality-control" aria-labelledby="fmstr-cmp-cfg-quality-control-heading">
          <div class="fmstr-cmp-cfg-quality-control__container">
            <div class="fmstr-cmp-cfg-quality-control__inner">
              <div class="fmstr-cmp-cfg-quality-control__text">
                <span class="fmstr-cmp-cfg-quality-control__eyebrow">Qualitätskontrolle</span>
                <h2 id="fmstr-cmp-cfg-quality-control-heading" class="fmstr-cmp-cfg-quality-control__heading">
                  Spam-Schutz und Validierung sind von Anfang an eingebaut, nicht nachgerüstet
                </h2>
                <div class="fmstr-cmp-cfg-quality-control__body">
                  <p>
                    Wenn die KI ein Formular entwirft, wählt sie für jede Frage den passenden Feldtyp. „Wie lautet Ihre
                    E-Mail-Adresse?“ bekommt eine E-Mail-Prüfung. „Wie würden Sie uns bewerten?“ bekommt eine
                    Bewertungsskala von 1 bis 5. „Wählen Sie die passendste Antwort“ bekommt eine
                    Multiple-Choice-Auswahl. „Wann können wir uns melden?“ bekommt einen Datumsauswähler. Das sind die
                    kleinen Entscheidungen, die man sonst bei jedem Feld von Hand trifft.
                  </p>
                  <p>
                    Jeder Entwurf landet im Formester-Editor und nie als fertige, unveränderliche Ausgabe. Ändern Sie
                    einen Feldtyp, ergänzen Sie eine Validierung, machen Sie eine Frage bedingt, gruppieren Sie
                    zusammengehörige Felder oder formulieren Sie die Beschriftungen um. Die KI erledigt die
                    offensichtlichen 80 %; im Editor kommt für die letzten 20 % Ihr eigenes Urteil dazu.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-cfg-quality-control__card">
                <span class="fmstr-cmp-cfg-quality-control__pill">Was die KI automatisch erledigt</span>
                <h3 class="fmstr-cmp-cfg-quality-control__card-title">Fünf Schutzebenen, standardmäßig aktiv</h3>
                <ul class="fmstr-cmp-cfg-quality-control__list">
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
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
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>E-Mail-Prüfung</strong> bei jedem E-Mail-Feld, bevor die Antwort in Ihrem Posteingang
                      landet.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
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
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Telefon-Formatierung</strong> mit Ländervorwahl, damit niemand das richtige Format raten
                      muss.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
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
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Datumsauswahl</strong> für Datumsfragen, statt eines Freitextfelds, das „nächsten
                      Dienstag“ liefert.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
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
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Pflichtfelder</strong> bei den Fragen, die das Formular wirklich beantwortet haben muss,
                      alle anderen sind optional.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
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
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Feldgruppen</strong>, damit Kontaktdaten zusammenstehen, Bewertungsfragen zusammenstehen
                      und offene Fragen am Ende kommen.</span
                    >
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-who-uses" aria-labelledby="fmstr-cmp-cfg-who-uses-heading">
          <div class="fmstr-cmp-cfg-who-uses__container">
            <header class="fmstr-cmp-cfg-who-uses__header">
              <h2 id="fmstr-cmp-cfg-who-uses-heading" class="fmstr-cmp-cfg-who-uses__heading">
                Wer unseren Kontaktformular-Generator nutzt
              </h2>
              <p class="fmstr-cmp-cfg-who-uses__sub">Teams, die jede Woche aus Prompts fertige Formulare machen</p>
            </header>

            <div class="fmstr-cmp-cfg-who-uses__grid">
              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                <h3 class="fmstr-cmp-cfg-who-uses__title">Inhaber kleiner Unternehmen</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Setzen Sie in zwei Minuten ein Kontaktformular auf Ihre Website. Anfragen kommen per E-Mail an, eine
                  automatische Bestätigung geht raus, und Spam bleibt ohne zusätzliche Einrichtung draußen.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                <h3 class="fmstr-cmp-cfg-who-uses__title">Agenturen</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Erstellen Sie für jede Kundenwebsite ein Kontaktformular und binden Sie es in WordPress, Webflow oder
                  Framer ein. Leiten Sie die Anfragen jedes Kunden an dessen Posteingang, Google Sheets oder CRM weiter.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                <h3 class="fmstr-cmp-cfg-who-uses__title">Freiberufler</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Fügen Sie Ihrer Portfolio-Website kostenlos ein Kontaktformular hinzu, mit unbegrenzt vielen
                  Formularen und Antworten. Nehmen Sie über dasselbe Formular mit einem Stripe-, PayPal- oder
                  Razorpay-Feld eine Anzahlung entgegen.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                <h3 class="fmstr-cmp-cfg-who-uses__title">Support-Teams</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Geben Sie Kundinnen und Kunden eine zentrale Anlaufstelle. Leiten Sie jede Einreichung an Slack oder
                  Ihr CRM weiter, und der Autoresponder bestätigt den Eingang im Moment des Absendens.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                <h3 class="fmstr-cmp-cfg-who-uses__title">Marketing-Teams</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Erfassen Sie Leads von Landingpages und senden Sie sie an Ihr CRM oder Google Sheets. Exportieren Sie
                  Antworten für das Reporting als CSV, XLSX oder PDF.
                </p>
                <hr class="fmstr-cmp-cfg-who-uses__divider" />
                <a class="fmstr-cmp-cfg-who-uses__cta" :href="lp('/features/workflows/')"
                  >Lead-Nachfassen automatisieren (Englisch) &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                <h3 class="fmstr-cmp-cfg-who-uses__title">Forschende</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Lassen Sie Teilnehmende und Kooperationspartner über ein Formular Ihr Labor oder Studienteam
                  kontaktieren. Exportieren Sie jede Nachricht als CSV oder XLSX oder synchronisieren Sie sie in
                  Echtzeit mit Google Sheets.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                <h3 class="fmstr-cmp-cfg-who-uses__title">Veranstalter</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Sammeln Sie Fragen von Teilnehmenden, Anfragen von Speakern und Sponsoring-Wünsche in einem Formular.
                  Der Autoresponder bestätigt jede Nachricht, und Sie leiten sie an die richtige Person weiter.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                <h3 class="fmstr-cmp-cfg-who-uses__title">Gemeinnützige Organisationen</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Ermöglichen Sie Freiwilligen, Spenderinnen und Spendern und Partnern kostenlos, Kontakt aufzunehmen.
                  Der Free-Tarif bietet unbegrenzt viele Formulare und Antworten, ein kleines Budget bremst Ihre Arbeit
                  also nie.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-api-mcp" aria-labelledby="fmstr-cmp-cfg-api-mcp-title">
          <div class="fmstr-cmp-cfg-api-mcp__container">
            <header class="fmstr-cmp-cfg-api-mcp__header">
              <span class="fmstr-cmp-cfg-api-mcp__eyebrow">Für Entwickler</span>
              <h2 id="fmstr-cmp-cfg-api-mcp-title" class="fmstr-cmp-cfg-api-mcp__title">
                Ihre Einreichungen, bereit für das CRM, das Sie schon nutzen
              </h2>
              <p class="fmstr-cmp-cfg-api-mcp__intro">
                Jedes Formester-Formular hat eine REST-API und einen MCP-Server, damit Einreichungen nicht bei einer
                CSV-Datei enden. Leiten Sie Leads an Ihren Agenten weiter. Übergeben Sie Bewerbungen an Ihren
                Recruiting-Copilot. Über den MCP-Server kann jedes MCP-kompatible KI-Modell mit Ihren Formulardaten
                arbeiten.
              </p>
            </header>

            <div class="fmstr-cmp-cfg-api-mcp__grid">
              <article class="fmstr-cmp-cfg-api-mcp__card">
                <span class="fmstr-cmp-cfg-api-mcp__icon" aria-hidden="true">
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
                <span class="fmstr-cmp-cfg-api-mcp__badge">MCP-Server</span>
                <h3 class="fmstr-cmp-cfg-api-mcp__card-title">
                  Verbinden Sie Formester mit Claude, ChatGPT oder jedem MCP-kompatiblen Modell
                </h3>
                <div class="fmstr-cmp-cfg-api-mcp__chips">
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Claude</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">ChatGPT</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Eigene Agenten</span>
                </div>
                <p class="fmstr-cmp-cfg-api-mcp__body">
                  Verbinden Sie Formester mit einem beliebigen MCP-kompatiblen Modell, damit es Ihre
                  Formulareinreichungen direkt lesen kann. Fragen Sie Claude: „Welche Leads aus dem Webinar-Formular
                  dieser Woche passen am besten?“ Oder lassen Sie einen eigenen Agenten Bewerbungen anhand der
                  Stellenbeschreibung bewerten und die besten Kandidaten für die Personalabteilung markieren.
                </p>
                <a class="fmstr-cmp-cfg-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                  >MCP-Dokumentation lesen (Englisch) &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-api-mcp__card">
                <span class="fmstr-cmp-cfg-api-mcp__icon" aria-hidden="true">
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
                <span class="fmstr-cmp-cfg-api-mcp__badge fmstr-cmp-cfg-api-mcp__badge--alt">REST API v2</span>
                <h3 class="fmstr-cmp-cfg-api-mcp__card-title">Oder bauen Sie direkt auf der REST-API auf</h3>
                <div class="fmstr-cmp-cfg-api-mcp__chips">
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Selbst erstellbarer Token</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Webhooks</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Business-Tarif +</span>
                </div>
                <p class="fmstr-cmp-cfg-api-mcp__body">
                  Übernehmen Sie Formulareinreichungen in Ihr Data Warehouse, erzeugen Sie aus Ihrem CRM vorausgefüllte
                  Formular-URLs oder bauen Sie eine eigene Anreicherungs-Pipeline. Den Token erstellen Sie selbst unter
                  app.formester.com/api, mit zwei Klicks. Kein Support-Ticket, keine Wartezeit.
                </p>
                <a class="fmstr-cmp-cfg-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                  >API-Dokumentation lesen (Englisch) &rarr;</a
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
          class="fmstr-cmp-cfg-privacy-data-ownership"
          aria-labelledby="fmstr-cmp-cfg-privacy-data-ownership-heading"
        >
          <div class="fmstr-cmp-cfg-privacy-data-ownership__container">
            <div class="fmstr-cmp-cfg-privacy-data-ownership__inner">
              <div class="fmstr-cmp-cfg-privacy-data-ownership__text">
                <span class="fmstr-cmp-cfg-privacy-data-ownership__eyebrow">Datenschutz und Datenhoheit</span>
                <h2
                  id="fmstr-cmp-cfg-privacy-data-ownership-heading"
                  class="fmstr-cmp-cfg-privacy-data-ownership__heading"
                >
                  Ihre Einreichungen sind Ihre Daten. Nicht unsere und nicht die unserer Dienstleister.
                </h2>
                <div class="fmstr-cmp-cfg-privacy-data-ownership__body">
                  <p>
                    Wenn Sie ein PDF hochladen, einen Prompt einfügen oder ein Formular generieren, wird dieser Inhalt
                    nur dazu verwendet, Ihr Formular zu erstellen, und zu nichts anderem. Laut Abschnitt 4.4 unseres AVV
                    verwendet Formester Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining. Für die
                    Google-Gemini-Integration, die unsere KI-Funktionen antreibt, gilt dieselbe Grenze.
                  </p>
                  <p>
                    Die Daten sind bei der Übertragung und bei der Speicherung verschlüsselt, werden auf Heroku und AWS
                    gehostet, automatisch verschlüsselt gesichert (90 Tage Aufbewahrung) und auf Anfrage vollständig
                    gelöscht. Wir erfüllen die DSGVO, UK GDPR und CCPA. Nach SOC 2 oder ISO 27001 sind wir noch nicht
                    zertifiziert, und das sagen wir Ihnen offen, statt darum herumzureden.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-cfg-privacy-data-ownership__card">
                <span class="fmstr-cmp-cfg-privacy-data-ownership__pill">Was im AVV steht</span>
                <blockquote class="fmstr-cmp-cfg-privacy-data-ownership__quote">
                  „Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining.“
                </blockquote>
                <hr class="fmstr-cmp-cfg-privacy-data-ownership__divider" />
                <p class="fmstr-cmp-cfg-privacy-data-ownership__cite">
                  Abschnitt 4.4, Formester-Auftragsverarbeitungsvertrag (AVV). Aus dem Englischen übersetzt.
                </p>
                <div class="fmstr-cmp-cfg-privacy-data-ownership__links">
                  <a :href="lp('/dpa/')">AVV lesen (Englisch) →</a>
                  <a :href="lp('/security/')">Sicherheit im Überblick (Englisch) →</a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <Trustbadges :title="c8_title" :badges="c8_badges" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-more-tools" aria-labelledby="fmstr-cmp-cfg-more-tools-heading">
          <div class="fmstr-cmp-cfg-more-tools__inner">
            <h2 id="fmstr-cmp-cfg-more-tools-heading" class="fmstr-cmp-cfg-more-tools__heading">
              Weitere Generatoren von Formester
            </h2>

            <div class="fmstr-cmp-cfg-more-tools__grid">
              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-form-generator/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    />
                    <path
                      d="M14.5 2A2.5 2.5 0 0 1 17 4.5v.5a2.5 2.5 0 0 1 2 4 2.5 2.5 0 0 1 0 4 2.5 2.5 0 0 1-2 4v.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5V4.5A2.5 2.5 0 0 1 14.5 2Z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">KI-Formular-Generator</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Beschreiben Sie ein Formular, fügen Sie eine URL ein oder laden Sie ein PDF hoch, und erhalten Sie ein
                  bearbeitbares Formular.
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-survey-generator/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <line x1="3" y1="20" x2="21" y2="20" />
                    <rect x="5" y="11" width="3.5" height="9" rx="0.5" />
                    <rect x="10.25" y="6" width="3.5" height="14" rx="0.5" />
                    <rect x="15.5" y="13" width="3.5" height="7" rx="0.5" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">KI-Umfragegenerator</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Entwerfen Sie Umfragefragen, Skalen und Verzweigungen aus einem Prompt.
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-powered-multilingual-forms/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Mehrsprachige Formulare</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Übersetzen Sie ein Formular per KI, und Befragte wählen ihre Sprache (Englisch).
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/features/workflows/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Workflow-Automatisierung</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Lösen Sie Automatisierungen bei jeder Einreichung aus (Englisch).
                </p>
              </a>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-faq">
          <div class="fmstr-cmp-cfg-faq__container">
            <div class="fmstr-cmp-cfg-faq__header">
              <h2 class="fmstr-cmp-cfg-faq__h2">Häufig gestellte Fragen</h2>
            </div>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Ist der Kontaktformular-Generator wirklich kostenlos?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Ja. Im Free-Tarif gibt es unbegrenzt viele Formulare und unbegrenzt viele Antworten. Es gibt keine
                Testphase, die abläuft, bei der Anmeldung ist keine Karte nötig, und die Zahl der Formulare ist nicht
                begrenzt.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">
                Kann ich das Formular in WordPress, Webflow oder Framer einbetten?
              </summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Ja, bei allen dreien. Kopieren Sie den Einbettungscode aus dem Veröffentlichen-Menü und fügen Sie ihn in
                einen Custom-HTML-Block (WordPress), ein Embed-Element (Webflow) oder ein Embed-Element (Framer) ein.
                Das Formular wird direkt auf der Seite geladen und passt sich jeder Bildschirmgröße an.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Wohin gehen Einreichungen standardmäßig?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                An die E-Mail-Adresse Ihres Formester-Kontos, sofern Sie sie nicht anderswohin weiterleiten. Google
                Sheets, Slack oder jede CRM-Integration fügen Sie mit einem Klick hinzu. Wenn Sie Pipedrive nutzen, kann
                die <a :href="lp('/integrations/pipedrive/') + '#capabilities'">native Integration (Englisch)</a> aus
                passenden Einreichungen eine Person und einen verknüpften Deal anlegen.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Kann ich Spam stoppen, ohne reCAPTCHA einzubauen?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Ja. Honeypot-Feld, Ratenbegrenzung, Stichwort-Sperrliste und Länder-Sperre sind standardmäßig aktiv und
                brauchen keine Einrichtung. reCAPTCHA v3 gibt es als optionale Ergänzung für Formulare mit sehr hohem
                Aufkommen.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">
                Kann das Formular der Person, die es abgeschickt hat, automatisch antworten?
              </summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Ja. Aktivieren Sie im Tab „Benachrichtigungen“ die Autoresponder-E-Mail. Die Person erhält im Moment des
                Absendens eine anpassbare Bestätigungs-E-Mail, und Sie können ein PDF ihrer Antworten anhängen.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Funktioniert das Formular auf dem Smartphone?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Ja. Jedes Formular passt sich standardmäßig jeder Bildschirmgröße an. Felder werden untereinander
                angeordnet, Schaltflächen passen ihre Größe an, und das Layout bleibt ab 360 px Breite lesbar.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Kann ich über dasselbe Formular Zahlungen einsammeln?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Ja. Fügen Sie ein Stripe-, PayPal- oder Razorpay-Feld für einmalige oder wiederkehrende Zahlungen hinzu.
                Zahlungen sind im Free-Tarif enthalten.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Kann ich die Antworten als CSV exportieren?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Ja. Exportieren Sie die Antworten jedes Formulars im Dashboard als CSV, XLSX oder PDF, oder verbinden
                Sie Google Sheets für die Synchronisierung in Echtzeit.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Sind meine Daten sicher?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Jede Einreichung ist bei der Übertragung (TLS 1.3) und bei der Speicherung (AES-256) verschlüsselt.
                Formester erfüllt die DSGVO, UK GDPR und CCPA. Für HIPAA-Anwendungen unterzeichnen wir im
                <a :href="lp('/enterprise/')">Enterprise-Tarif (Englisch)</a> ein BAA.
              </div>
            </details>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-final-cta">
          <div class="fmstr-cmp-cfg-final-cta__container">
            <span class="fmstr-cmp-cfg-final-cta__eyebrow">Dauerhaft kostenlos</span>
            <h2 class="fmstr-cmp-cfg-final-cta__h2">Bringen Sie Ihr Kontaktformular in zwei Minuten online</h2>
            <p class="fmstr-cmp-cfg-final-cta__sub">
              Unbegrenzt viele Antworten, Spam-Schutz und E-Mail-Weiterleitung im Free-Tarif. Keine Kreditkarte. Auf
              Ihrer Website, noch bevor der Kaffee leer ist.
            </p>
            <div class="fmstr-cmp-cfg-final-cta__ctas">
              <a class="fmstr-cmp-cfg-final-cta__cta-primary" href="https://app.formester.com/users/sign_up?locale=de"
                >Kostenlos starten
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a class="fmstr-cmp-cfg-final-cta__cta-secondary" :href="lp('/pricing/')">Preise ansehen</a>
            </div>
            <p class="fmstr-cmp-cfg-final-cta__meta">
              Dauerhaft kostenloser Tarif &bull; Keine Kreditkarte &bull; Einrichtung in 2 Minuten
            </p>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.de'
import * as englishPlans from '@/constants/plan'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/kontaktformular-erstellen/'
const TITLE = 'Kontaktformular erstellen: kostenlos in 2 Min. | Formester'
const HEADLINE = 'Kontaktformular erstellen: kostenloser Generator, in zwei Minuten online'
const DESCRIPTION =
  'Kontaktformular erstellen, kostenlos: unbegrenzte Formulare und Antworten, Spam-Schutz, E-Mail-Weiterleitung. Keine Kreditkarte nötig. In zwei Minuten live.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const c1_title = []
const c1_logos = []
const c8_title = []
const c8_badges = []

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-15T09:47:57.031Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'Kontaktformular erstellen',
        'Kontaktformular kostenlos erstellen',
        'Kontaktformular für Website',
        'Online-Kontaktformular',
        'Kontaktformular einbinden',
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
        logo: { url: 'https://formester.com/logo.png', '@type': 'ImageObject' },
        name: 'Formester',
        '@type': 'Organization',
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: HEADLINE,
        '@type': 'WebPage',
        headline: HEADLINE,
        isPartOf: { '@id': 'https://formester.com/#organization' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        inLanguage: 'de',
        description: DESCRIPTION,
        dateModified: '2026-07-13',
        datePublished: '2026-07-13',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { item: 'https://formester.com/de/', name: 'Startseite', '@type': 'ListItem', position: 1 },
          { item: PAGE_URL, name: 'Kontaktformular erstellen', '@type': 'ListItem', position: 2 },
        ],
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: [
          {
            name: 'Ist der Kontaktformular-Generator wirklich kostenlos?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja. Im Free-Tarif gibt es unbegrenzt viele Formulare und unbegrenzt viele Antworten. Es gibt keine Testphase, die abläuft, bei der Anmeldung ist keine Karte nötig, und die Zahl der Formulare ist nicht begrenzt.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Kann ich das Formular in WordPress, Webflow oder Framer einbetten?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja, bei allen dreien. Kopieren Sie den Einbettungscode aus dem Veröffentlichen-Menü und fügen Sie ihn in einen Custom-HTML-Block (WordPress), ein Embed-Element (Webflow) oder ein Embed-Element (Framer) ein. Das Formular wird direkt auf der Seite geladen und passt sich jeder Bildschirmgröße an.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Wohin gehen Einreichungen standardmäßig?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'An die E-Mail-Adresse Ihres Formester-Kontos, sofern Sie sie nicht anderswohin weiterleiten. Google Sheets, Slack oder jede CRM-Integration fügen Sie mit einem Klick hinzu. Wenn Sie Pipedrive nutzen, kann die native Integration (Englisch) aus passenden Einreichungen eine Person und einen verknüpften Deal anlegen.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Kann ich Spam stoppen, ohne reCAPTCHA einzubauen?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja. Honeypot-Feld, Ratenbegrenzung, Stichwort-Sperrliste und Länder-Sperre sind standardmäßig aktiv und brauchen keine Einrichtung. reCAPTCHA v3 gibt es als optionale Ergänzung für Formulare mit sehr hohem Aufkommen.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Kann das Formular der Person, die es abgeschickt hat, automatisch antworten?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja. Aktivieren Sie im Tab „Benachrichtigungen“ die Autoresponder-E-Mail. Die Person erhält im Moment des Absendens eine anpassbare Bestätigungs-E-Mail, und Sie können ein PDF ihrer Antworten anhängen.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Funktioniert das Formular auf dem Smartphone?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja. Jedes Formular passt sich standardmäßig jeder Bildschirmgröße an. Felder werden untereinander angeordnet, Schaltflächen passen ihre Größe an, und das Layout bleibt ab 360 px Breite lesbar.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Kann ich über dasselbe Formular Zahlungen einsammeln?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja. Fügen Sie ein Stripe-, PayPal- oder Razorpay-Feld für einmalige oder wiederkehrende Zahlungen hinzu. Zahlungen sind im Free-Tarif enthalten.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Kann ich die Antworten als CSV exportieren?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja. Exportieren Sie die Antworten jedes Formulars im Dashboard als CSV, XLSX oder PDF, oder verbinden Sie Google Sheets für die Synchronisierung in Echtzeit.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Sind meine Daten sicher?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Jede Einreichung ist bei der Übertragung (TLS 1.3) und bei der Speicherung (AES-256) verschlüsselt. Formester erfüllt die DSGVO, UK GDPR und CCPA. Für HIPAA-Anwendungen unterzeichnen wir im Enterprise-Tarif ein BAA.',
              '@type': 'Answer',
            },
          },
        ],
      },
      {
        '@id': 'https://formester.com/#software',
        url: PAGE_URL,
        name: 'Formester',
        '@type': 'SoftwareApplication',
        inLanguage: 'de',
        offers: [englishPlans.free, englishPlans.personalMonthly].map((plan, i) => ({
          url: 'https://formester.com/de/preise/',
          name: ['Free', 'Personal'][i],
          '@type': 'Offer',
          price: amount(plan),
          availability: 'https://schema.org/InStock',
          priceCurrency: 'USD',
        })),
        publisher: { '@id': 'https://formester.com/#organization' },
        description: 'Zuverlässiger Online-Formularersteller mit unbegrenzten Formularen und Antworten im Free-Tarif.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingCount: '11',
          ratingValue: '4.7',
          worstRating: '1',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped src="../assets/css/pages/contact-form-generator.css"></style>
