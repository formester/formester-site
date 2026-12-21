<template>
  <div>
    <AiHero
      :description="c0_description"
      type="Form"
      :hideIcons="false"
      buttonText="Abstimmung jetzt erstellen. Ohne Anmeldung starten."
      placeholder="Beschreiben Sie die Abstimmung, die Sie brauchen …"
      badgeText="JETZT AUSPROBIEREN. KEINE ANMELDUNG NÖTIG."
      :title="c0_title"
      :suggestions="c0_suggestions"
      :footerItems="c0_footerItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="c2_title" :badges="c2_badges" class="page-component-item" />

    <ThreeColBenefits
      :description="c3_description"
      :title="c3_title"
      :itemList="c3_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-why-teams-pick" aria-labelledby="fmstr-cmp-why-teams-pick-title">
            <div class="fmstr-cmp-why-teams-pick__container">
              <div class="fmstr-cmp-why-teams-pick__header">
                <h2 id="fmstr-cmp-why-teams-pick-title" class="fmstr-cmp-why-teams-pick__title">
                  Warum Teams diese Online-Abstimmung Google Forms vorziehen.
                </h2>
                <p class="fmstr-cmp-why-teams-pick__intro">
                  Eine Abstimmung muss drei Dinge leisten: schnell Antworten liefern, sie von den richtigen Personen
                  bekommen und sie dort bereitstellen, wo Sie damit arbeiten können. So sieht das der Reihe nach aus.
                </p>
              </div>

              <div class="fmstr-cmp-why-teams-pick__grid">
                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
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
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"></path>
                      <circle cx="12" cy="12" r="4"></circle>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">
                    Live-Auswertung, die sich mit jeder Stimme aktualisiert.
                  </h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Verfolgen Sie im Dashboard, wie sich das Ergebnisdiagramm verändert, während Menschen abstimmen.
                    Ohne Neuladen, ohne Warten. Dieselbe Ansicht funktioniert auf einem Bildschirm bei einer
                    Live-Veranstaltung, auf dem Smartphone der Veranstaltenden danach und in einem eingebetteten
                    Bericht, den Sie an Beteiligte schicken.
                  </p>
                </article>

                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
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
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                      <polyline points="16 6 12 2 8 6"></polyline>
                      <line x1="12" y1="2" x2="12" y2="15"></line>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">
                    Sechs Wege zum Teilen, auch der, den Ihr Publikum nutzt.
                  </h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Öffentlicher Link, QR-Code, sechs Einbettungsarten (Inline, Popup, Seitenleiste, Seitenreiter,
                    Popover, Vollbild) und native Freigaben für Website, E-Mail, Shopify, WordPress, Webflow, Canva und
                    Wix. Wählen Sie den Weg, über den Ihr Publikum Links ohnehin öffnet.
                  </p>
                </article>

                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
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
                      <rect x="3" y="11" width="18" height="11" rx="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">
                    Antworten begrenzen, nach IP sperren oder zu einem Stichtag schließen.
                  </h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Eine kostenlose Abstimmung ohne Kontrollen wird schnell manipuliert. Legen Sie ein festes
                    Antwortlimit fest, beschränken Sie nach IP oder E-Mail, damit dieselbe Person nicht zweimal
                    abstimmen kann, planen Sie Öffnungs- und Schließzeiten oder schützen Sie den Link per Passwort. Der
                    Free-Tarif enthält alle vier.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      :description="c5_description"
      steps
      :title="c5_title"
      :itemList="c5_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-personas" aria-labelledby="fmstr-cmp-personas-title">
            <div class="fmstr-cmp-personas__container">
              <div class="fmstr-cmp-personas__header">
                <h2 id="fmstr-cmp-personas-title" class="fmstr-cmp-personas__title">
                  Gemacht für die Abstimmungen, die Sie wirklich durchführen.
                </h2>
                <p class="fmstr-cmp-personas__intro">
                  Eine kostenlose Online-Abstimmung ist nur nützlich, wenn sie zur Arbeitsweise Ihres Teams passt. Sechs
                  häufige Muster, die wir sehen, und die Menschen, die sie nutzen.
                </p>
              </div>

              <div class="fmstr-cmp-personas__grid">
                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                      <path d="M3 11l18-5v12L3 14v-3z"></path>
                      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Marketingteams mit schnellen Feedback-Abstimmungen.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Testen Sie einen Slogan, einen Funktionsnamen oder welcher von drei Aufhängern für die Landingpage
                    live gehen soll. Eine Frage, drei Optionen, ein Link in einem Tweet oder LinkedIn-Beitrag,
                    Ergebnisse in einer Stunde.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                      <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                      <path d="M16 2v4M8 2v4M3 10h18"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Veranstaltende mit Live-Publikumsabstimmungen.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Projizieren Sie einen QR-Code auf die Leinwand, lassen Sie das Publikum per Smartphone abstimmen und
                    zeigen Sie die Live-Auswertung, während sich die Folie aktualisiert. Funktioniert für
                    Keynote-Fragerunden, Abstimmungen in Workshops und Feedback am Ende einer Session.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                      ></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Customer-Success-Teams mit NPS- und CSAT-Abstimmungen.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Senden Sie nach dem Abschluss eines Support-Tickets, nach dem Onboarding oder nach einem
                    Verlängerungsgespräch einen Link, der mit einem Tipp beantwortet ist. Der Wert landet im Dashboard,
                    eine optionale Nachfrage erscheint nur, wenn der Wert unter 7 fällt.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Produktmanager mit Abstimmungen über neue Funktionen.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Platzieren Sie eine Abstimmung in einer E-Mail mit Release Notes oder in einem Community-Forum. Fünf
                    Funktionen stehen zur Wahl, die Abstimmenden bringen sie in eine Rangfolge, die Ergebnisse gehen per
                    Webhooks direkt ins Planungsdokument.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Teams für interne Kommunikation mit Pulse-Abstimmungen.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Zwei Fragen, anonym, jeden Freitag versendet. Betten Sie sie ins Intranet ein, beschränken Sie sie
                    auf eine E-Mail-Domain und beobachten Sie im Analytics-Tab die Entwicklung über mehrere Wochen.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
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
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Lehrkräfte mit Abstimmungen im Unterricht.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Eine Frage pro Folie, Multiple Choice oder Bewertung. Lernende scannen den QR-Code am Beamer,
                    stimmen von jedem Gerät aus ab, und die Lehrkraft sieht die Verteilung der Antworten in Echtzeit.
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
          <section class="fmstr-cmp-privacy" aria-labelledby="fmstr-cmp-privacy-heading">
            <div class="fmstr-cmp-privacy__container">
              <div class="fmstr-cmp-privacy__inner">
                <div class="fmstr-cmp-privacy__text">
                  <span class="fmstr-cmp-privacy__eyebrow">Ihre Abstimmungsdaten gehören Ihnen</span>
                  <h2 id="fmstr-cmp-privacy-heading" class="fmstr-cmp-privacy__heading">
                    Eine Abstimmung, die eine Abstimmung bleibt.
                  </h2>
                  <div class="fmstr-cmp-privacy__body">
                    <p>
                      Wenn Sie Stimmen sammeln, gehören die Stimmen Ihnen. Wir verwenden Kundendaten nicht, um
                      KI-Modelle zu trainieren, Werbung auszurichten, Analysen durchzuführen oder unser Produkt zu
                      verbessern. Diese Zusage steht in unserem Auftragsverarbeitungsvertrag (AVV), Abschnitt 4.4, und
                      gilt für den KI-Fragengenerator genauso wie für Formular-Einreichungen.
                    </p>
                    <p>
                      Abstimmungen werden bei der Übertragung per TLS verschlüsselt, Zahlungsdaten (wenn Sie für die
                      Teilnahme an einer Abstimmung Geld verlangen) werden bei Stripe mit AES-256 verschlüsselt, und die
                      Datenbank läuft auf Heroku mit Primär- und Standby-Failover und 90 Tage lang verschlüsselten
                      Backups. Die Infrastruktur erfüllt DSGVO, UK GDPR und CCPA.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy__card">
                  <span class="fmstr-cmp-privacy__pill">Kurz und verständlich</span>
                  <blockquote class="fmstr-cmp-privacy__quote">
                    „Kundendaten werden von Formester nicht für Analysen, Werbung, Marketing oder das Training von KI-
                    und ML-Modellen verwendet. Unterauftragsverarbeiter arbeiten innerhalb derselben Grenze.“
                  </blockquote>
                  <hr class="fmstr-cmp-privacy__divider" />
                  <p class="fmstr-cmp-privacy__cite">
                    Formester Data Processing Agreement (AVV), Abschnitt 4.4. Aus dem Englischen übersetzt.
                  </p>
                  <div class="fmstr-cmp-privacy__links">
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
          <section class="fmstr-cmp-comparison-table" aria-labelledby="fmstr-cmp-comparison-table-title">
            <div class="fmstr-cmp-comparison-table__container">
              <div class="fmstr-cmp-comparison-table__header">
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  Kostenlose Online-Abstimmung im Vergleich zu einem kostenpflichtigen Umfrage-Tool.
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">
                  Die meisten „kostenlosen Abstimmungen“ in den Suchergebnissen sind entweder Widgets ohne Funktionen
                  oder vollwertige Umfrage-Tools mit Bezahlschranke. Hier der ehrliche Vergleich.
                </p>
              </div>

              <div class="fmstr-cmp-comparison-table__scroll">
                <table class="fmstr-cmp-comparison-table__table">
                  <thead>
                    <tr>
                      <th class="fmstr-cmp-comparison-table__row-label" scope="col">Was Sie brauchen</th>
                      <th class="fmstr-cmp-comparison-table__th--us" scope="col">
                        Kostenlose Online-Abstimmung (Formester)
                      </th>
                      <th scope="col">Reines Widget-Tool</th>
                      <th scope="col">Kostenpflichtiges Umfrage-Tool, Gratis-Version</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Abstimmung ohne Anmeldung als Vorschau erstellen
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Ja, auf dieser Seite
                      </td>
                      <td>Ja</td>
                      <td>Meist nein, erst anmelden</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Kostenlose Antworten pro Monat</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Unbegrenzt, in allen Tarifen
                      </td>
                      <td>Typisch 100 bis 200</td>
                      <td>Typisch 10 bis 50</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">KI-Fragengenerator im Gratis-Tarif</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Ja
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Nein
                      </td>
                      <td>Selten</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Abstimmung in Ihre Website einbetten</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >6 Modi (Inline, Popup, Seitenleiste, Seitenreiter, Popover, Vollbild)
                      </td>
                      <td>1 Modus</td>
                      <td>1 bis 2 Modi</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">QR-Code pro Abstimmung (JPEG / SVG / PNG)</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Ja
                      </td>
                      <td>Manchmal</td>
                      <td>Im Gratis-Tarif selten</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Antworten begrenzen, nach IP beschränken, per Passwort schützen
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Alle drei im Free-Tarif
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Nein
                      </td>
                      <td>Meist kostenpflichtig</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Live-Ergebnisse während der Abstimmung sichtbar
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Ja
                      </td>
                      <td>Ja</td>
                      <td>Im Gratis-Tarif meist nein</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Native Anbindung an HubSpot / Sheets / Slack / Stripe / Webhooks
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Ja, im Free-Tarif
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Nein
                      </td>
                      <td>Nur kostenpflichtig</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Zugriff für KI-Agenten / MCP-Server</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Ja, ab dem Business-Tarif
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Nein
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Nein
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="c9_title" :itemList="c9_itemList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-real-polls" aria-labelledby="fmstr-cmp-real-polls-title">
            <div class="fmstr-cmp-real-polls__container">
              <div class="fmstr-cmp-real-polls__header">
                <h2 id="fmstr-cmp-real-polls-title" class="fmstr-cmp-real-polls__title">
                  Drei echte Abstimmungen im Einsatz.
                </h2>
                <p class="fmstr-cmp-real-polls__intro">
                  Drei Teams, die im letzten Quartal eine Abstimmung mit Formester durchgeführt haben, und was dabei
                  herauskam.
                </p>
              </div>

              <div class="fmstr-cmp-real-polls__grid">
                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Customer Success</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">CSAT nach der Vertragsverlängerung</h3>
                      <p class="fmstr-cmp-real-polls__meta"><b>Quelle:</b> Customer-Success-Team, B2B-SaaS</p>
                      <p class="fmstr-cmp-real-polls__meta"><b>Ergebnis:</b> 1 Frage, optionaler Kommentar, anonym</p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">5 Fragen</span>
                        <span class="fmstr-cmp-real-polls__pill">45 Sek. Ausfüllzeit</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Wie bewerten Sie das Verlängerungsgespräch? (Skala von 1 bis 5)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Hätten wir etwas anders machen sollen? (Freitext, optional)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q3</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Würden Sie uns Kolleginnen und Kollegen weiterempfehlen? (ja / nein / unsicher)
                        </div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">2 weitere bedingte Fragen</div>
                  </article>
                  <a class="fmstr-cmp-real-polls__cta" :href="lp('/templates/customer-satisfaction-survey-696/')"
                    >Vorlage verwenden →</a
                  >
                </div>

                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Live-Event</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">Pulse-Abstimmung im Publikum</h3>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Quelle:</b> Marketingteam, Veranstalter einer virtuellen Konferenz
                      </p>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Ergebnis:</b> QR-Code auf der Bühne projiziert, Live-Auswertung für den Saal sichtbar
                      </p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">3 Fragen</span>
                        <span class="fmstr-cmp-real-polls__pill">30 Sek. Ausfüllzeit</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Welche dieser Funktionen ist Ihnen am wichtigsten? (3 Optionen, Mehrfachauswahl)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Wie wahrscheinlich ist es, dass Sie nutzen, was wir heute gezeigt haben? (Skala von 1 bis 10)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q3</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Möchten Sie eine Aufzeichnung? (ja / nein, erfasst die E-Mail-Adresse)
                        </div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">Echtzeit-Diagramm auf dem Bildschirm</div>
                  </article>
                  <a class="fmstr-cmp-real-polls__cta" :href="lp('/templates/event-feedback-survey-698/')"
                    >Vorlage verwenden →</a
                  >
                </div>

                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Interne Kommunikation</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">Freitags-Pulse</h3>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Quelle:</b> Team für interne Kommunikation, Entwicklungsabteilung mit 80 Personen
                      </p>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Ergebnis:</b> Im Intranet eingebettet, auf Firmen-E-Mail beschränkt
                      </p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">2 Fragen</span>
                        <span class="fmstr-cmp-real-polls__pill">20 Sek. Ausfüllzeit</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Wie war Ihre Woche? (gut / neutral / schwierig, anonym)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">Blockiert Sie etwas? (Freitext, optional)</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">Trenddiagramm über 12 Wochen</div>
                  </article>
                  <a
                    class="fmstr-cmp-real-polls__cta"
                    :href="lp('/templates/employee-engagement-survey-template-17645/')"
                    >Vorlage verwenden →</a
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
          <section class="fmstr-cmp-poll-attributes" aria-labelledby="fmstr-cmp-poll-attributes-title">
            <div class="fmstr-cmp-poll-attributes__container">
              <div class="fmstr-cmp-poll-attributes__header">
                <h2 id="fmstr-cmp-poll-attributes-title" class="fmstr-cmp-poll-attributes__title">
                  Was diese Online-Abstimmung annimmt, was sie liefert und wohin sie die Ergebnisse schickt.
                </h2>
                <p class="fmstr-cmp-poll-attributes__intro">
                  Zum schnellen Nachschlagen. Nutzen Sie es, bevor Sie sich auf einen Gratis-Tarif festlegen, aus dem
                  Sie herauswachsen.
                </p>
              </div>

              <dl class="fmstr-cmp-poll-attributes__list">
                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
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
                        <path d="M14 3v5h5M21 8v13H3V3h11l7 5z"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Eingaben</strong>
                      <span>Was Sie hineingeben können</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Ein Text-Prompt für die KI, eine eingefügte Liste Ihrer eigenen Fragen, ein PDF (im Free-Tarif bis
                      100 MB) oder eine Vorlage aus der Bibliothek.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Prompt</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Liste einfügen</span>
                      <span class="fmstr-cmp-poll-attributes__chip">PDF</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Vorlage</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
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
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M9 12l2 2 4-4"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Fragetypen</strong>
                      <span>Was die Abstimmung fragen kann</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Einfachauswahl, Mehrfachauswahl, Dropdown, Wahr/Falsch (als Einfachauswahl umgesetzt), Bewertung
                      (1 bis 5 / 1 bis 10), Rangfolge, Freitext. Bildauswahl und Matrix gibt es als manuelle Felder (die
                      KI erzeugt sie nicht automatisch).
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Einfach</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Mehrfach</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Dropdown</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Bewertung</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Rangfolge</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Freitext</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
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
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Teilen</strong>
                      <span>Wie Sie sie teilen</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Öffentlicher Link, QR-Code (JPEG / SVG / PNG), sechs Einbettungsarten (Inline, Popup,
                      Seitenleiste, Seitenreiter, Popover, Vollbild) und native Freigaben für Website, E-Mail, Shopify,
                      WordPress, Webflow, Canva und Wix.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Link</span>
                      <span class="fmstr-cmp-poll-attributes__chip">QR</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Einbettung x 6</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Nativ x 7</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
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
                        <polyline points="16 18 22 12 16 6"></polyline>
                        <polyline points="8 6 2 12 8 18"></polyline>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text">
                      <strong>Integrationen</strong>
                      <span>Was Sie anbinden können</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Nativ: HubSpot, Salesforce, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit,
                      Webhooks (3 Ereignisse), GA4, GTM. Dazu Zapier für über 1.000 weitere Apps.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">HubSpot</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Sheets</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Slack</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Stripe</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Webhooks</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Zapier</span>
                    </div>
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-agents-api" aria-labelledby="fmstr-cmp-agents-api-title">
            <div class="fmstr-cmp-agents-api__container">
              <div class="fmstr-cmp-agents-api__header">
                <span class="fmstr-cmp-agents-api__eyebrow">Agenten + API</span>
                <h2 id="fmstr-cmp-agents-api-title" class="fmstr-cmp-agents-api__title">
                  Ihre Abstimmungsdaten, bereit für die KI, die Sie schon nutzen.
                </h2>
                <p class="fmstr-cmp-agents-api__intro">
                  Die meisten Abstimmungs-Tools enden beim Dashboard. Formester bietet einen MCP-Server und eine
                  öffentliche REST-API, damit der Agent, dem Sie bereits vertrauen, Abstimmungsantworten lesen, neue
                  Tickets anlegen oder Ergebnisse in Ihren restlichen Stack übertragen kann.
                </p>
              </div>

              <div class="fmstr-cmp-agents-api__grid">
                <article class="fmstr-cmp-agents-api__card">
                  <span class="fmstr-cmp-agents-api__badge">MCP-Server</span>
                  <h3 class="fmstr-cmp-agents-api__card-title">
                    Verbinden Sie Claude oder ChatGPT mit Ihren Abstimmungsdaten.
                  </h3>
                  <div class="fmstr-cmp-agents-api__chips">
                    <span class="fmstr-cmp-agents-api__chip">Claude</span>
                    <span class="fmstr-cmp-agents-api__chip">ChatGPT</span>
                    <span class="fmstr-cmp-agents-api__chip">Eigene Agenten</span>
                  </div>
                  <p class="fmstr-cmp-agents-api__body">
                    Geben Sie dem Agenten ein Token mit den passenden Berechtigungen. Lassen Sie ihn die
                    Pulse-Abstimmung der letzten Woche zusammenfassen, Kommentare markieren, die „Burnout“ erwähnen,
                    oder CSAT-Werte zweier Segmente vergleichen. Der Agent liest über dieselben Berechtigungen wie die
                    API, er sieht also nur, was Sie freigegeben haben.
                  </p>
                  <a class="fmstr-cmp-agents-api__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >MCP-Dokumentation lesen (Englisch) →</a
                  >
                </article>

                <article class="fmstr-cmp-agents-api__card">
                  <span class="fmstr-cmp-agents-api__badge fmstr-cmp-agents-api__badge--alt">REST API v2</span>
                  <h3 class="fmstr-cmp-agents-api__card-title">
                    Abstimmungsantworten per Programm abrufen und senden.
                  </h3>
                  <div class="fmstr-cmp-agents-api__chips">
                    <span class="fmstr-cmp-agents-api__chip">Self-Service-Token</span>
                    <span class="fmstr-cmp-agents-api__chip">Scope auf Organisationsebene</span>
                    <span class="fmstr-cmp-agents-api__chip">Ab dem Business-Tarif</span>
                  </div>
                  <p class="fmstr-cmp-agents-api__body">
                    Rufen Sie Abstimmungseinreichungen ab, senden Sie vorausgefüllte Abstimmungs-URLs und lösen Sie
                    Webhooks bei Einreichungen aus. Token stellen Sie selbst unter app.formester.com/api aus. v1 (auf
                    Formularebene) ist veraltet, v2 (auf Organisationsebene) ist der Weg nach vorn.
                  </p>
                  <a class="fmstr-cmp-agents-api__cta" href="https://docs.formester.com/formester-api.html"
                    >API-Dokumentation lesen (Englisch) →</a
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
          <section class="fmstr-cmp-templates-grid" aria-labelledby="fmstr-cmp-templates-grid-title">
            <div class="fmstr-cmp-templates-grid__container">
              <div class="fmstr-cmp-templates-grid__header">
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  Über 100 Vorlagen für Abstimmungen. Eine auswählen, in zwei Minuten live.
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Sechs der meistgenutzten Vorlagen für Abstimmungen aus der Formester-Bibliothek. CSAT, NPS,
                  Engagement, Event-Feedback und Markenbekanntheit öffnen sich alle im Editor, mit fertig verknüpfter
                  Fragenlogik. Die Vorlagen sind auf Englisch.
                </p>
              </div>

              <div class="fmstr-cmp-templates-grid__grid">
                <a :href="lp('/templates/customer-satisfaction-survey-696/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <polygon
                        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                      ></polygon>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Kundenzufriedenheit (CSAT)</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">CSAT mit einer Frage und optionaler Nachfrage.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/customer-feedback-survey-17647/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Kundenfeedback</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">Fünf Fragen nach dem Kauf, bedingte Nachfrage.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a
                  :href="lp('/templates/employee-engagement-survey-template-17645/')"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Mitarbeiterengagement</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">Anonym, zehn Fragen, wöchentlicher Rhythmus.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/event-feedback-survey-698/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                      <path d="M16 2v4M8 2v4M3 10h18"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Event-Feedback</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">
                      Drei Fragen, auf der Bühne per QR-Code teilbar.
                    </div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/conference-feedback-survey-27598/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <path d="M3 3h18v4H3zM3 11h12v4H3zM3 19h18v2H3z"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Konferenz-Feedback</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">Ranking mehrerer Sessions mit Freitext.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a
                  :href="lp('/templates/brand-awareness-survey-template-1659/')"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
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
                      <circle cx="12" cy="12" r="10"></circle>
                      <path
                        d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                      ></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Markenbekanntheit</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">Bekanntheit, Erinnerung, Weiterempfehlung.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>
              </div>

              <div class="fmstr-cmp-templates-grid__footer">
                <a class="fmstr-cmp-templates-grid__footer-link" :href="lp('/templates/categories/survey-forms/')"
                  >Über 100 Vorlagen für Abstimmungen ansehen →</a
                >
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      description="Lesen Sie, was unsere Kunden über ihre Erfahrungen mit uns sagen!"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      version="home"
      :heading="c14_heading"
      :testimonials="c14_testimonials"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="c15_ctaValue" class="page-component-item" />

    <FaqSection :title="c16_title" :faqList="c16_faqList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools" aria-labelledby="fmstr-cmp-more-ai-tools-title">
            <div class="fmstr-cmp-more-ai-tools__container">
              <div class="fmstr-cmp-more-ai-tools__header">
                <h2 id="fmstr-cmp-more-ai-tools-title" class="fmstr-cmp-more-ai-tools__title">
                  Weitere KI-Tools von Formester.
                </h2>
              </div>

              <div class="fmstr-cmp-more-ai-tools__grid">
                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-form-generator/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                      <path d="M9 9h6M9 13h6M9 17h3"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">KI-Formular-Generator</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Erstellen Sie jedes Web-Formular aus einem Prompt, PDF oder einer Vorlage.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Öffnen →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-survey-generator/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                      <path d="M8 21h8M12 17v4"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">KI-Umfragegenerator</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Erstellen Sie ausführliche Umfragen mit bedingter Logik.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Öffnen →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-quiz-maker/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <path d="M9 11l3 3L22 4"></path>
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">KI-Quiz-Generator</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Werten Sie Quizze automatisch aus, mit Bestehensgrenzen.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Öffnen →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/build-conditional-logic-forms-with-ai/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <circle cx="6" cy="6" r="3"></circle>
                      <circle cx="18" cy="6" r="3"></circle>
                      <circle cx="12" cy="18" r="3"></circle>
                      <path d="M6 9v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">KI für bedingte Logik (Englisch)</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">Verzweigungslogik in einfachen Worten.</p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Öffnen →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { USER_COUNT, TEAM_COUNT } from '@/constants/userCount.de'
import { personalMonthly } from '@/constants/plan.de'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Erstellen Sie Ihre Online-Abstimmung in unter einer Minute: Frage eingeben, Antwortoptionen eintragen, veröffentlichen. Im Free-Tarif gibt es unbegrenzt viele Abstimmungen und unbegrenzt viele Antworten, ohne Limits, aus denen Sie herauswachsen. Live-Ergebnisse, Teilen per QR-Code und sechs Einbettungsarten sind ebenfalls kostenlos.'
const c0_title = [
  {
    id: 4944,
    text: 'Online-Abstimmung erstellen: ',
    highlight: false,
    color: '#000000',
    bold: false,
  },
  {
    id: 4946,
    text: 'kostenlos',
    highlight: true,
    color: '#000000',
    bold: false,
  },
  {
    id: 4947,
    text: ' und in Sekunden fertig.',
    highlight: false,
    color: '#000000',
    bold: false,
  },
]
const c0_suggestions = [
  {
    id: 44,
    text: 'Erstelle eine Abstimmung mit 1 Frage und 3 Optionen, um einen Slogan für einen Tweet zu testen.',
    label: 'Slogan-Abstimmung',
  },
  {
    id: 43,
    text: 'Erstelle eine Live-Publikumsabstimmung für eine Keynote-Fragerunde mit QR-Code und Ergebnissen in Echtzeit.',
    label: 'Live-Publikumsabstimmung',
  },
  {
    id: 45,
    text: 'Erstelle eine Abstimmung über neue Funktionen mit 5 Kandidaten und Rangfolgewahl.',
    label: 'Funktionsabstimmung',
  },
]
const c0_footerItems = [
  {
    id: 2669,
    text: '✓ Unbegrenzte Antworten, kostenlos',
  },
  {
    id: 2670,
    text: '✓ Live-Ergebnisse in Echtzeit',
  },
  {
    id: 2671,
    text: '✓ Sechs Einbettungsarten + QR-Code',
  },
  {
    id: 2672,
    text: `✓ Von über ${TEAM_COUNT} Teams genutzt`,
  },
]
const c2_title = [
  {
    id: 4945,
    text: `Über ${USER_COUNT} Unternehmen weltweit vertrauen Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_description =
  'Erstellen und verwalten Sie ansprechende Online-Abstimmungen mit leistungsstarken KI-Funktionen, einfacher Anpassung und detaillierten Auswertungen. Der kostenlose KI-Abstimmungsgenerator von Formester hilft Ihnen, Abstimmungen mühelos zu gestalten, zu teilen und zu verfolgen, für mehr Beteiligung und bessere Entscheidungen.'
const c3_title = [
  {
    id: 4949,
    text: 'Vorteile unseres kostenlosen KI-Abstimmungsgenerators',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c3_itemList = [
  {
    id: 2500,
    title: 'Abstimmungen mit KI erstellen',
    description:
      'Erzeugen Sie mit unserem KI-Abstimmungsgenerator sofort passende Fragen. Sparen Sie Zeit und erstellen Sie relevante Online-Abstimmungen, ohne bei null anzufangen.',
    description_markdown:
      'Lassen Sie die KI Ihre Abstimmungsfragen sofort schreiben. Sie sparen Zeit und erstellen kluge, passende Abstimmungen, ohne bei null anzufangen.',
    icon: null,
    cardImage: {
      id: 4107,
      imageAlt: 'Stern-Symbol',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2318,
        name: 'rocket icon.svg',
        alternativeText: 'Raketen-Symbol',
        caption: 'Raketen-Symbol',
        width: 68,
        height: 68,
        formats: null,
        hash: 'Rocket_3a244016f9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.26,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Rocket_3a244016f9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:39:38.688Z',
        updatedAt: '2025-02-28T02:41:08.277Z',
      },
    },
  },
  {
    id: 2511,
    title: 'Eigenes Branding',
    description:
      'Gestalten Sie Ihre Online-Abstimmungen mit Ihrem Logo, Ihren Markenfarben und Stilen, damit sie einheitlich und professionell wirken.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4109,
      imageAlt: 'Stern-Symbol',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2333,
        name: 'form icon.svg',
        alternativeText: 'Formular-Symbol',
        caption: 'Formular-Symbol',
        width: 68,
        height: 68,
        formats: null,
        hash: 'robust_analytics_756dc56363',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.07,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/robust_analytics_756dc56363.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:59:30.068Z',
        updatedAt: '2025-01-20T09:59:11.286Z',
      },
    },
  },
  {
    id: 2506,
    title: 'Erweiterte Funktionen',
    description:
      'Erstellen Sie klügere Abstimmungen mit logikbasierter Verzweigung, Antwortlimits und voller Kontrolle über Ihre Abstimmungseinstellungen.\n',
    description_markdown:
      'Nutzen Sie logikbasierte Fragenverzweigung, Antwortlimits und Formularsteuerung, um klügere Abstimmungen zu erstellen.\n\n',
    icon: null,
    cardImage: {
      id: 4108,
      imageAlt: 'Workflow-Symbol',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2329,
        name: 'lightning icon.svg',
        alternativeText: 'Blitz-Symbol',
        caption: 'Blitz-Symbol',
        width: 68,
        height: 68,
        formats: null,
        hash: 'robust_analytics_1_b405fd6170',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.01,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/robust_analytics_1_b405fd6170.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:58:22.595Z',
        updatedAt: '2025-01-20T09:58:53.385Z',
      },
    },
  },
  {
    id: 2509,
    title: 'Einfach teilen',
    description:
      'Teilen Sie Ihre kostenlose Online-Abstimmung per Link, in sozialen Medien, mit Einbettungscode oder QR-Code, um schnell mehr Teilnehmende zu erreichen.\n',
    description_markdown:
      'Teilen Sie Ihre KI-erstellten Abstimmungen per Link, in sozialen Medien, als Einbettung oder per QR-Code, für schnellere Antworten.\n\n',
    icon: null,
    cardImage: {
      id: 4113,
      imageAlt: 'Teilen-Symbol',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2316,
        name: 'share icon.svg',
        alternativeText: 'Teilen-Symbol',
        caption: 'Teilen-Symbol',
        width: 68,
        height: 68,
        formats: null,
        hash: 'share_d2999e5244',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.17,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/share_d2999e5244.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:39:25.463Z',
        updatedAt: '2025-02-28T02:40:50.459Z',
      },
    },
  },
  {
    id: 2503,
    title: 'Zusammenarbeit im Team',
    description:
      'Laden Sie Ihr Team ein, Abstimmungen gemeinsam zu erstellen, zu bearbeiten und zu verwalten. Ideal für Unternehmen, Agenturen und Marketingteams.\n',
    description_markdown:
      'Laden Sie andere ein, Abstimmungen gemeinsam zu erstellen, zu bearbeiten und zu prüfen. Ideal für Teams und Agenturen.\n\n',
    icon: null,
    cardImage: {
      id: 4110,
      imageAlt: 'Nutzer-Symbol',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2315,
        name: 'users.svg',
        alternativeText: 'Häkchen-Symbol',
        caption: 'Häkchen-Symbol',
        width: 68,
        height: 68,
        formats: null,
        hash: 'users_5ce268193d',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.13,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/users_5ce268193d.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:39:18.034Z',
        updatedAt: '2024-12-11T03:15:19.241Z',
      },
    },
  },
  {
    id: 2504,
    title: 'Detaillierte Auswertung der Abstimmungen',
    description:
      'Verfolgen Sie Antworten, Abschlussraten und Abbrüche, um die Leistung zu verbessern und mit der Zeit bessere Abstimmungen zu erstellen.\n',
    description_markdown:
      'Verfolgen Sie Antwortraten, Abbrüche und Abschlussdaten, um künftige Abstimmungen zu verbessern.',
    icon: null,
    cardImage: {
      id: 4111,
      imageAlt: 'Auswertungs-Symbol',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2312,
        name: 'workflow icon.svg',
        alternativeText: 'Workflow-Symbol',
        caption: 'Workflow-Symbol',
        width: 68,
        height: 68,
        formats: null,
        hash: 'robust_analytics_2_1d92a30aa9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.64,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/robust_analytics_2_1d92a30aa9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T18:35:14.433Z',
        updatedAt: '2025-03-04T03:25:35.730Z',
      },
    },
  },
]
const c5_description =
  'Erstellen und starten Sie in wenigen Minuten eine professionelle Online-Abstimmung mit dem KI-Abstimmungsgenerator von Formester. Starten Sie mit KI oder Vorlagen, passen Sie das Design an und sammeln Sie Antworten, ganz ohne Programmierung.'
const c5_title = [
  {
    id: 4950,
    text: 'So erstellen Sie eine Online-Abstimmung mit Formester in vier Schritten',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c5_itemList = [
  {
    id: 2507,
    title: 'Frage eingeben oder Thema einfügen',
    description:
      'Nutzen Sie den Builder oben auf der Seite, geben Sie der KI einen Prompt oder starten Sie mit einer Vorlage für Abstimmungen (CSAT, NPS, Event-Feedback, Team-Pulse, Markenbekanntheit). Die KI füllt Antwortoptionen aus, die Sie bearbeiten, umsortieren oder ersetzen können.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4114,
      imageAlt: 'Zum Tab „Mit KI erstellen“ wechseln',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2010,
        name: 'a screenshot of creating a form in formester.svg',
        alternativeText: 'Screenshot der Formularerstellung in Formester',
        caption: 'Screenshot der Formularerstellung in Formester',
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_925_406e118d52',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 61.51,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_925_406e118d52.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:56:20.713Z',
        updatedAt: '2024-09-06T10:56:44.322Z',
      },
    },
  },
  {
    id: 2505,
    title: 'Regeln festlegen',
    description:
      'Wählen Sie den Fragetyp, entscheiden Sie, ob Antworten anonym sind, begrenzen Sie die Anzahl der Antworten, legen Sie ein Enddatum fest und bestimmen Sie, ob Abstimmende Live-Ergebnisse sehen. Dafür brauchen Sie keinen kostenpflichtigen Tarif.',
    description_markdown: '',
    icon: null,
    cardImage: {
      id: 4112,
      imageAlt: 'Formular beschreiben',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2055,
        name: 'Component 926 (1).svg',
        alternativeText: null,
        caption: null,
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_926_1_d3d6c9d4a9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 134.64,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_1_d3d6c9d4a9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-09T01:20:09.980Z',
        updatedAt: '2024-09-09T01:20:09.980Z',
      },
    },
  },
  {
    id: 2508,
    title: 'Veröffentlichen und teilen per Link, QR-Code oder Einbettung',
    description:
      'Kopieren Sie den öffentlichen Link, laden Sie einen QR-Code als JPEG, SVG oder PNG herunter oder nehmen Sie einen von sechs Einbettungscodes für Ihre Website, Ihre Präsentation, Ihren Hilfeartikel oder Ihre E-Mail.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4115,
      imageAlt: 'Formular anpassen',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2335,
        name: 'Component 931.png',
        alternativeText: 'Screenshot der Veröffentlichungsoptionen in Formester',
        caption: 'Screenshot der Veröffentlichungsoptionen in Formester',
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
  {
    id: 2510,
    title: 'Ergebnisse auswerten und handeln',
    description:
      'Öffnen Sie das Dashboard, sehen Sie Antwortzahlen und für jede Option ein Diagramm, das sich in Echtzeit aktualisiert, filtern Sie nach Datum oder Referrer, markieren Sie Spam, exportieren Sie als CSV oder senden Sie die Daten per Webhooks an HubSpot, Google Sheets, Slack oder Ihr CRM.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4116,
      imageAlt: 'Antworten teilen und sammeln',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2341,
        name: 'Component 926.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Component_926_628193a9ba.png',
            hash: 'large_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'large_Component 926.png',
            path: null,
            size: 102.67,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Component_926_628193a9ba.png',
            hash: 'small_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'small_Component 926.png',
            path: null,
            size: 38.5,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Component_926_628193a9ba.png',
            hash: 'medium_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'medium_Component 926.png',
            path: null,
            size: 68.34,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Component_926_628193a9ba.png',
            hash: 'thumbnail_Component_926_628193a9ba',
            mime: 'image/png',
            name: 'thumbnail_Component 926.png',
            path: null,
            size: 11.63,
            width: 204,
            height: 156,
          },
        },
        hash: 'Component_926_628193a9ba',
        ext: '.png',
        mime: 'image/png',
        size: 22.19,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_628193a9ba.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-05T19:04:10.169Z',
        updatedAt: '2024-11-05T19:04:10.169Z',
      },
    },
  },
]
const c9_title = [
  {
    id: 4948,
    text: 'Erweiterte Abstimmungen erstellen',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c9_itemList = [
  {
    id: 2499,
    title: 'Fragenverzweigung',
    description:
      'Nutzen Sie bedingte Logik, um Teilnehmende anhand ihrer Antworten zu führen. Erstellen Sie personalisierte Abstimmungspfade, zeigen Sie passende Fragen und gewinnen Sie mit klügeren Online-Abstimmungen aussagekräftigere Erkenntnisse.',
    description_markdown: `Nutzen Sie **[bedingte Logik](${lp('/features/conditional-logic/')})**, um Teilnehmende anhand ihrer Antworten zu führen. Erstellen Sie personalisierte Abstimmungspfade, zeigen Sie passende Fragen und gewinnen Sie mit klügeren Online-Abstimmungen aussagekräftigere Erkenntnisse.`,
    icon: null,
    cardImage: {
      id: 4103,
      imageAlt: 'Oberfläche der bedingten Logik in Formester',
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
    id: 2498,
    title: 'Unvollständige Einreichungen wiederherstellen',
    description:
      'Wenn Sie unvollständige Einreichungen aktivieren, sehen Sie die Antworten von Teilnehmenden auch dann, wenn sie die Abstimmung nicht abschließen. So gehen keine wertvollen Daten von denen verloren, die vorzeitig abspringen. Sie bekommen ein vollständigeres Bild davon, was die Leute denken, ohne Antworten zu verpassen.',
    description_markdown: `Wenn Sie **[unvollständige Einreichungen](${lp('/features/partial-submissions/')})** aktivieren, sehen Sie die Antworten von Teilnehmenden auch dann, wenn sie die Abstimmung nicht abschließen. So gehen keine wertvollen Daten von denen verloren, die vorzeitig abspringen. Sie bekommen ein vollständigeres Bild davon, was die Leute denken, ohne Antworten zu verpassen.`,
    icon: null,
    cardImage: {
      id: 4102,
      imageAlt: 'Oberfläche der unvollständigen Einreichungen in Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1998,
        name: "a screenshot of formester's partial submission.svg",
        alternativeText: 'Screenshot der unvollständigen Einreichungen in Formester',
        caption: 'Screenshot der unvollständigen Einreichungen in Formester',
        width: 682,
        height: 522,
        formats: null,
        hash: 'Component_926_734dda95ed',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 170.65,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_734dda95ed.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:47:36.803Z',
        updatedAt: '2024-09-06T10:48:14.042Z',
      },
    },
  },
  {
    id: 2502,
    title: 'E-Mail-Autoresponder',
    description:
      'Senden Sie automatische E-Mails, nachdem jemand an einer Abstimmung teilgenommen hat. Danken Sie für die Teilnahme oder teilen Sie weiterführende Informationen. So bleiben Sie auf einfache Weise in Kontakt und steigern die Beteiligung Ihres Publikums.',
    description_markdown: `Senden Sie mit dem **[E-Mail-Autoresponder](${lp('/features/autoresponder-email/')})** automatische E-Mails, nachdem jemand an einer Abstimmung teilgenommen hat. Danken Sie für die Teilnahme oder teilen Sie weiterführende Informationen. So bleiben Sie auf einfache Weise in Kontakt und steigern die Beteiligung Ihres Publikums.`,
    icon: null,
    cardImage: {
      id: 4104,
      imageAlt: 'Oberfläche des E-Mail-Autoresponders in Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2381,
        name: "a screenshot of formester's email autoresponder ui.svg",
        alternativeText: 'Screenshot des E-Mail-Autoresponders in Formester',
        caption: 'Screenshot des E-Mail-Autoresponders in Formester',
        width: 682,
        height: 522,
        formats: null,
        hash: 'a_screenshot_of_formester_s_email_autoresponder_ui_d2039cda00',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 209.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/a_screenshot_of_formester_s_email_autoresponder_ui_d2039cda00.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-11-11T03:27:24.204Z',
        updatedAt: '2024-11-11T04:25:47.541Z',
      },
    },
  },
  {
    id: 2501,
    title: 'Formular-Limit',
    description:
      'Begrenzen Sie die Anzahl der Antworten, legen Sie ein festes Enddatum fest und beschränken Sie nach IP oder E-Mail, damit niemand zweimal abstimmen kann. Nützlich für zeitlich begrenzte Abstimmungen (eine Markenabstimmung über 24 Stunden), für Abstimmungen mit begrenzter Kapazität (die ersten 200 Stimmen gewinnen das Gewinnspiel) und für Abstimmungen, bei denen die Integrität zählt (eine Stimme pro Person).',
    description_markdown: `Legen Sie mit dem **[Formular-Limit](${lp('/features/form-limiter/')})** Zeit- und Antwortlimits für Ihre Online-Abstimmungen fest. Das hilft bei zeitkritischen oder exklusiven Abstimmungen. Mit einem Antwortlimit behalten Sie die Kontrolle und sammeln nur die Daten, die Sie brauchen.`,
    icon: null,
    cardImage: {
      id: 4105,
      imageAlt: 'Oberfläche des Formular-Limits in Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2022,
        name: 'a screenshot of setting form response limits in formester.svg',
        alternativeText: 'Screenshot der Antwortlimits in Formester',
        caption: 'Screenshot der Antwortlimits in Formester',
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_926_1_2340a59b8c',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 159.72,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_926_1_2340a59b8c.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T11:00:40.675Z',
        updatedAt: '2024-09-06T11:02:38.112Z',
      },
    },
  },
  {
    id: 2497,
    title: 'QR-Codes erstellen',
    description:
      'Laden Sie einen QR-Code als JPEG, SVG oder PNG herunter, färben Sie ihn in Ihren Markenfarben um und platzieren Sie ihn auf einer Folie, einem gedruckten Flyer oder einer Verpackungsbeilage. Hinter jedem QR-Code steht dieselbe Abstimmungs-URL, daher sieht der Analytics-Tab, welche Version die Stimmen gebracht hat.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 4106,
      imageAlt: 'Oberfläche des QR-Code-Generators in Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 2013,
        name: 'a screenshot of sharing a custom qr code in formester.svg',
        alternativeText: 'Screenshot eines eigenen QR-Codes in Formester',
        caption: 'Screenshot eines eigenen QR-Codes in Formester',
        width: 682,
        height: 521,
        formats: null,
        hash: 'Component_925_3_35ae251d81',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 110.6,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_925_3_35ae251d81.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-09-06T10:56:21.303Z',
        updatedAt: '2024-09-06T10:58:02.629Z',
      },
    },
  },
]
const c14_heading = [
  {
    id: 4951,
    text: 'Das sagen die Kunden von Formester',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c14_testimonials = [
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment:
      'Ich nutze Formester wirklich gern. Es ist übersichtlich und unkompliziert und erfüllt gut, was es leisten soll.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'Tedx-Logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'Tedx-Logo',
        caption: 'Tedx-Logo',
        width: 109,
        height: 38,
        formats: null,
        hash: 'tedx_2fce0eee2e',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.09,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_2fce0eee2e.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.941Z',
        updatedAt: '2024-12-01T07:50:31.505Z',
      },
    },
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Beitragseinreichungen, die Erfassung von Leads, Feedback und Umfragen. Einfacher geht es nicht.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'Logo der Vue Conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'Logo der Vue Conference',
        caption: 'Logo der Vue Conference',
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
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist für mich eine der großen Stärken des Produkts. Außerdem beantwortet der Gründer selbst Fragen und klärt Unklarheiten. Das erlebt man nicht alle Tage.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'Logo von Wato Coding Hub',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'Logo von Wato Coding Hub',
        caption: 'Logo von Wato Coding Hub',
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
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und langsam zu erlernen. Formester dagegen war super einfach einzurichten, und die Bedienung ist nahtlos! Ich kann es nur empfehlen!',
    createdAt: '2024-06-18T03:52:39.354Z',
    updatedAt: '2025-01-22T02:57:47.756Z',
    publishedAt: '2024-06-18T03:52:43.800Z',
    companyLogo: {
      id: 226,
      imageAlt: 'Suggesterfy-Logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1683,
        name: 'suggesterfy_logo.webp',
        alternativeText: 'Suggesterfy-Logo',
        caption: 'Suggesterfy-Logo',
        width: 100,
        height: 50,
        formats: null,
        hash: 'suggesterfy_logo_d1d7f996b9',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.91,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/suggesterfy_logo_d1d7f996b9.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.921Z',
        updatedAt: '2024-12-01T07:49:52.459Z',
      },
    },
  },
]
const c15_ctaValue = {
  id: 67,
  description: 'Nutzen Sie erweiterte KI, unbegrenzte Formulare und mehr. Details finden Sie in der Preisübersicht.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: 'Bereit für Ihr perfektes Formular?',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,
      text: 'Kostenlos starten',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}
const c16_title = [
  {
    id: 4952,
    text: 'Häufig gestellte Fragen',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c16_faqList = [
  {
    id: 2519,
    header: 'Ist die kostenlose Online-Abstimmung wirklich kostenlos?',
    body: `Ja. Der Free-Tarif enthält unbegrenzt viele Formulare (Abstimmungen eingeschlossen) mit unbegrenzt vielen Antworten, alle Feldtypen, den KI-Fragengenerator und das Dashboard mit Live-Ergebnissen. Auf kostenlosen Abstimmungen erscheint das Formester-Branding. Das Entfernen des Brandings gibt es ab dem Personal-Tarif (${personalMonthly.price} pro Monat). Alle Preise in US-Dollar.`,
    body_markdown: null,
    list: [],
  },
  {
    id: 2518,
    header: 'Kann ich eine Abstimmung ohne Anmeldung erstellen?',
    body: 'Sie können eine Abstimmung direkt auf dieser Seite ohne Konto erstellen und in der Vorschau ansehen. Zum Veröffentlichen (damit andere abstimmen können) brauchen Sie ein kostenloses Konto, damit wir die Antworten Ihrem Dashboard zuordnen können. Die Anmeldung dauert etwa 20 Sekunden und verlangt nie eine Kreditkarte.\n',
    body_markdown: null,
    list: [],
  },
  {
    id: 2523,
    header: 'Gibt es im Free-Tarif ein Antwortlimit?',
    body: 'Nein. Der Free-Tarif enthält unbegrenzt viele Antworten für alle Ihre Abstimmungen und Formulare zusammen, ohne Limit pro Abstimmung.\n',
    body_markdown: null,
    list: [],
  },
  {
    id: 2517,
    header: 'Wie teile ich eine Abstimmung, sobald sie fertig ist?',
    body: 'Auf sechs Wegen. Ein öffentlicher Link, ein herunterladbarer QR-Code (JPEG, SVG oder PNG), sechs Einbettungsarten (Inline, Popup, Seitenleiste, Seitenreiter, Popover, Vollbild) und native Freigaben für Website, E-Mail, Shopify, WordPress, Webflow, Canva und Wix.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2520,
    header: 'Welche Fragetypen erzeugt die KI?',
    body: 'Einfachauswahl, Mehrfachauswahl, Dropdown, Wahr/Falsch (als Einfachauswahl mit den Optionen „Wahr“ und „Falsch“), Bewertung (1 bis 5 oder 1 bis 10), Rangfolge und Freitext. Bildauswahl und Matrix gibt es als manuelle Felder, die Sie selbst hinzufügen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2524,
    header: 'Kann ich eine anonyme Abstimmung durchführen?',
    body: 'Ja. Der anonyme Modus ist eine Einstellung mit einem Schalter. Weder IP-Adresse noch E-Mail-Adresse noch eine Kennung werden mit der Antwort gespeichert. Sie können die Abstimmung auch nicht anonym durchführen und ein E-Mail-Feld verlangen, wenn Sie nachfassen möchten.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2521,
    header: 'Kann ich Abstimmenden die Live-Ergebnisse zeigen, während sie abstimmen?',
    body: 'Ja. Mit dem Schalter für Live-Ergebnisse sieht jede abstimmende Person direkt nach ihrer Stimme den aktuellen Zwischenstand. Das Dashboard aktualisiert sich bei Ihnen in Echtzeit, ohne Neuladen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2522,
    header: 'Eignet sich die Abstimmung für Live-Publikumsabstimmungen bei Veranstaltungen?',
    body: 'Sie eignet sich für asynchrone Publikumsabstimmungen (QR-Code veröffentlichen, Teilnehmende stimmen ab, die Ergebnisse landen im Dashboard). Ein Tool für Live-Präsentationen wie Slido ist sie nicht. Wenn die Abstimmungsergebnisse während eines Vortrags einen Folienwechsel auslösen sollen, sind Slido und Mentimeter die richtige Wahl. Wenn Sie eine schnelle Publikumsabstimmung brauchen, die der Veranstalter auf dem Smartphone ablesen kann, ist Formester die richtige.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2526,
    header: 'Kann ich Abstimmungsergebnisse mit HubSpot, Slack oder Google Sheets verbinden?',
    body: 'Ja. Native Integrationen für HubSpot, Salesforce, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, Webhooks (drei Ereignisse), GA4 und Google Tag Manager. Dazu Zapier für über 1.000 weitere Apps. Webhooks lösen bei jeder neuen Stimme aus.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2525,
    header: 'Welche Sprachen unterstützt der Abstimmungsgenerator?',
    body: 'Die KI-Übersetzung deckt über 180 Sprachen ab. Eine manuelle Übersetzung ist Feld für Feld möglich, wenn Sie wortgenauen Text möchten. Dieselbe Abstimmung, mehrere Sprachvarianten, ein Dashboard.',
    body_markdown: null,
    list: [],
  },
]

const PAGE_URL = 'https://formester.com/de/online-abstimmung/'
const TITLE = 'Online-Abstimmung erstellen: kostenlos in 30 Sekunden'
const DESCRIPTION =
  'Online-Abstimmung kostenlos erstellen: für Events, Kundenfeedback und Team-Pulse. In 30 Sekunden fertig, per Link oder QR-Code teilen, Ergebnisse live sehen.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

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
        'Online-Abstimmung erstellen, Online-Abstimmung, Abstimmung erstellen, kostenlose Online-Abstimmung, Online-Abstimmung kostenlos, Umfrage, KI-Abstimmung',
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
            addressCountry: 'USA',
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
        '@id': 'https://formester.com/de/online-abstimmung/#software',
        url: 'https://formester.com/de/online-abstimmung/',
        name: 'Formester KI-Abstimmungsgenerator',
        '@type': 'SoftwareApplication',
        description:
          'Formester ist ein kostenloser KI-Abstimmungsgenerator, mit dem Sie Online-Abstimmungen ohne Programmierung erstellen, anpassen und teilen. Erzeugen Sie Fragen mit KI, sammeln Sie Antworten und werten Sie die Ergebnisse in einem Dashboard aus.',
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': 'https://formester.com/de/online-abstimmung/#product',
        name: 'Formester Abstimmungsgenerator',
        '@type': 'Product',
        brand: {
          name: 'Formester',
          '@type': 'Brand',
        },
        description:
          'Erstellen Sie mit Formester kostenlose Online-Abstimmungen mit KI. Gestalten Sie ansprechende Abstimmungen, passen Sie das Design an, teilen Sie sie überall und werten Sie Antworten mit detaillierten Auswertungen aus.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingValue: '4.7',
          reviewCount: '33',
        },
      },
      {
        '@id': 'https://formester.com/de/online-abstimmung/#faq',
        '@type': 'FAQPage',
        mainEntity: [
          {
            name: 'Was ist der beste kostenlose Abstimmungsgenerator für Online-Abstimmungen?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Formester ist ein kostenloser Generator für Online-Abstimmungen, mit dem Sie Abstimmungen ohne Programmierung erstellen und teilen. Sie können Fragen mit KI erzeugen, das Design Ihrer Abstimmung anpassen und Antworten in einem Dashboard sammeln.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Wie erstelle ich mit einem KI-Abstimmungsgenerator eine Abstimmung?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Melden Sie sich bei Formester an, wählen Sie den KI-Abstimmungsgenerator oder eine fertige Vorlage, geben Sie Ihr Thema ein, und das Tool erstellt die Fragen sofort. Passen Sie die Abstimmung an und veröffentlichen Sie sie, um Antworten zu sammeln.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Ist Formester ein kostenloser Generator für Online-Abstimmungen?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja. Mit Formester können Sie kostenlos Abstimmungen erstellen, teilen und Antworten sammeln. Erweiterte Funktionen wie Auswertungen, Branding und Integrationen gibt es in den kostenpflichtigen Tarifen.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Kann ich meine Online-Abstimmung überall teilen?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja. Nach dem Erstellen können Sie Ihre Abstimmung per Link teilen, auf Ihrer Website einbetten, in sozialen Medien posten oder einen QR-Code erzeugen, um Antworten von jedem Gerät zu sammeln.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Kann ich Design und Branding meiner Abstimmung anpassen?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja. Sie können Farben, Schriftarten, Logo, Layout und Fragenstile an Ihre Marke anpassen und so professionell wirkende Online-Abstimmungen erstellen.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Bietet der KI-Abstimmungsgenerator Auswertungen und Ergebnisse?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja. Formester bietet detaillierte Auswertungen für Abstimmungen, darunter Antwortzahl, Abschlussrate und Einblicke in das Teilnehmerverhalten, damit Sie Ergebnisse verstehen und künftige Abstimmungen verbessern.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Kann ich die Antworten in meiner Online-Abstimmung begrenzen?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Ja. Sie können Antwortlimits, Fristen und Zugriffskontrollen festlegen, um zu steuern, wie viele Personen an Ihrer Abstimmung teilnehmen können und wann sie endet.',
              '@type': 'Answer',
            },
          },
        ],
      },
      {
        '@id': 'https://formester.com/de/online-abstimmung/#webpage',
        url: 'https://formester.com/de/online-abstimmung/',
        name: 'Der beste kostenlose KI-Abstimmungsgenerator für Online-Abstimmungen',
        '@type': 'WebPage',
        about: {
          '@id': 'https://formester.com/de/online-abstimmung/#software',
        },
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped src="../assets/css/pages/poll-maker.css"></style>
