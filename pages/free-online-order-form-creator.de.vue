<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-hero">
          <div class="fmstr-cmp-foof-hero__container">
            <div class="fmstr-cmp-foof-hero__content">
              <span class="fmstr-cmp-foof-hero__badge"
                ><span class="fmstr-cmp-foof-hero__badge-dot"></span>Dauerhaft kostenlos. Ohne Shopify, ohne
                Karte.</span
              >
              <h1 class="fmstr-cmp-foof-hero__h1">
                Kostenlos <span class="fmstr-cmp-foof-hero__h1-accent">Bestellformular erstellen</span> mit integriertem
                Stripe und PayPal
              </h1>
              <p class="fmstr-cmp-foof-hero__sub">
                Nehmen Sie ab heute bezahlte Bestellungen entgegen, ohne Shopify-Shop, ohne Entwickler und ohne
                Monatsabo. Das Online-Bestellformular im Free-Tarif enthält Stripe, PayPal und Authorize.Net,
                Produktvarianten mit Bestand pro Variante, Datei-Upload und bedingte Felder, mit unbegrenzt vielen
                bezahlten Bestellungen.
              </p>
              <div class="fmstr-cmp-foof-hero__ctas">
                <a class="fmstr-cmp-foof-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=de"
                  >Kostenloses Bestellformular erstellen</a
                >
                <a class="fmstr-cmp-foof-hero__cta-secondary" :href="lp('/templates/categories/order-forms/')"
                  >Bestellformular-Vorlagen ansehen</a
                >
              </div>
              <p class="fmstr-cmp-foof-hero__tagline">
                <strong>Unbegrenzt Formulare · unbegrenzt Bestellungen · keine Kreditkarte.</strong>
              </p>
            </div>
            <div class="fmstr-cmp-foof-hero__visual" aria-hidden="true">
              <div class="fmstr-cmp-foof-hero__card">
                <div class="fmstr-cmp-foof-hero__card-h">
                  <span class="fmstr-cmp-foof-hero__card-h-brand">order.yourbakery.com</span>
                  <span class="fmstr-cmp-foof-hero__card-h-step">Schritt 1 von 2</span>
                </div>
                <div class="fmstr-cmp-foof-hero__product">
                  <div class="fmstr-cmp-foof-hero__product-img">🥐</div>
                  <div>
                    <p class="fmstr-cmp-foof-hero__product-name">Mandelcroissant</p>
                    <p class="fmstr-cmp-foof-hero__product-meta">Täglich frisch gebacken</p>
                    <p class="fmstr-cmp-foof-hero__product-price">4,50 $</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__field">
                  <span class="fmstr-cmp-foof-hero__field-label">Größe</span>
                  <div class="fmstr-cmp-foof-hero__pills">
                    <span class="fmstr-cmp-foof-hero__pill">Klein</span>
                    <span class="fmstr-cmp-foof-hero__pill fmstr-cmp-foof-hero__pill--active">Mittel</span>
                    <span class="fmstr-cmp-foof-hero__pill fmstr-cmp-foof-hero__pill--out">Groß · ausverkauft</span>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__field">
                  <span class="fmstr-cmp-foof-hero__field-label">Menge</span>
                  <div class="fmstr-cmp-foof-hero__qty">
                    <span class="fmstr-cmp-foof-hero__qty-btn">−</span>
                    <span class="fmstr-cmp-foof-hero__qty-val">2</span>
                    <span class="fmstr-cmp-foof-hero__qty-btn">+</span>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__total">
                  <span class="fmstr-cmp-foof-hero__total-label">Gesamt</span>
                  <span class="fmstr-cmp-foof-hero__total-amt">9,00 $</span>
                </div>
                <div class="fmstr-cmp-foof-hero__pay">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                  9,00 $ mit Stripe bezahlen
                </div>
              </div>
              <div class="fmstr-cmp-foof-hero__chip fmstr-cmp-foof-hero__chip--stock">
                <span class="fmstr-cmp-foof-hero__chip-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 7l9-4 9 4M3 7v10l9 4 9-4V7M3 7l9 4 9-4M12 11v10" />
                  </svg>
                </span>
                Noch 5 auf Lager
              </div>
              <div class="fmstr-cmp-foof-hero__chip fmstr-cmp-foof-hero__chip--paid">
                <span class="fmstr-cmp-foof-hero__chip-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" />
                  </svg>
                </span>
                0 $ Formester-Gebühr
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-whats">
          <div class="fmstr-cmp-foof-whats__container">
            <div class="fmstr-cmp-foof-whats__header">
              <h2 class="fmstr-cmp-foof-whats__h2">Alles, was Sie zum Verkaufen brauchen, im Free-Tarif</h2>
              <p class="fmstr-cmp-foof-whats__sub">
                Der Free-Tarif von Formester ist keine abgespeckte Demo. Es ist derselbe Builder wie in den bezahlten
                Tarifen, nur mit einer Nutzungsgrenze. Sie verkaufen live, in Ihrer eigenen Währung, und können
                Bestellungen noch am Tag der Veröffentlichung versenden.
              </p>
            </div>
            <div class="fmstr-cmp-foof-whats__grid">
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p><strong>Unbegrenzt viele bezahlte Bestellungen</strong> über unbegrenzt viele aktive Formulare.</p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Stripe, PayPal und Authorize.Net</strong> nativ oder mit Ihrem eigenen Konto verbunden. Keine
                  Transaktionsgebühr von Formester.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p><strong>Produktkatalog-Feld</strong> mit Bild, Name, Beschreibung und Stückpreis pro Produkt.</p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Größen- und Farbvarianten</strong> in einer einzigen Produktkarte, dazu eine zweite Achse
                  (Oberfläche, Geschmack, Duft).
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Bestand pro Variante</strong> mit einem Schalter <em>bei Ausverkauf deaktivieren</em>, der die
                  Option in Echtzeit ausgraut.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Datei-Upload-Feld</strong> mit vom Admin festgelegten Dateitypen und einem Limit von 100 MB
                  pro Datei im Free-Tarif.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p><strong>Bedingte Logik</strong>, um Felder je nach Auswahl der Kundschaft ein- oder auszublenden.</p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Berechnungsfelder</strong> für laufende Zeilensummen, Rabattcodes, Steuersätze und pauschale
                  Versandkosten.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Abbruch-Analyse</strong>, damit Sie sehen, an welcher Stelle die Kundschaft das Formular
                  verlässt, auch im Free-Tarif.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>CSV-Export und E-Mail-Benachrichtigung</strong> bei jeder Bestellung, mit Variante, Menge und
                  Zahlungsstatus.
                </p>
              </div>
            </div>
            <div class="fmstr-cmp-foof-whats__limits">
              <p class="fmstr-cmp-foof-whats__limits-h">
                <span class="fmstr-cmp-foof-whats__limits-h-icon"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M8 4v5M8 12v.01" /></svg></span
                >Die ehrlichen Grenzen
              </p>
              <ul>
                <li>
                  <strong>Im Free-Tarif zeigt das veröffentlichte Formular das Formester-Branding.</strong> Zum
                  Entfernen brauchen Sie den Personal-Tarif für 13 $ im Monat.
                </li>
                <li>
                  <strong>Bedingte Logik und GA4-/GTM-Tracking</strong> sind bei der Konkurrenz kostenpflichtig. Bei
                  Formester sind sie im Free-Tarif enthalten.
                </li>
                <li>
                  <strong>API-Zugriff, PDF-Bestellbelege und Teamarbeit</strong> gibt es im Business-Tarif für 49 $ im
                  Monat. Alle Preise in US-Dollar.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-flow">
          <div class="fmstr-cmp-foof-flow__container">
            <div class="fmstr-cmp-foof-flow__header">
              <h2 class="fmstr-cmp-foof-flow__h2">Ihr erstes Bestellformular in 4 Schritten</h2>
              <p class="fmstr-cmp-foof-flow__sub">
                Von der leeren Fläche bis zur ersten bezahlten Bestellung in unter 15 Minuten.
              </p>
            </div>
            <div class="fmstr-cmp-foof-flow__steps">
              <div class="fmstr-cmp-foof-flow__step">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">1</span>Schritt 1
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">Das Produktkatalog-Feld einfügen</h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Öffnen Sie den Builder, suchen Sie in der Feldliste links den <strong>Produktkatalog</strong> und
                    ziehen Sie ihn auf die Fläche. Dieses eine Feld enthält Ihr gesamtes Sortiment, egal wie viele
                    Produkte Sie verkaufen. Sie legen nicht für jedes Produkt ein eigenes Feld an.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__pal-h">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <rect x="2" y="2" width="12" height="12" rx="1.5" />
                        <path d="M2 6h12M6 2v12" /></svg
                      >Feldpalette
                    </div>
                    <div class="fmstr-cmp-foof-flow__pal-list">
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M3 8h10" /></svg></span
                        >Kurztext
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="3" y="3" width="10" height="10" rx="1.5" /></svg></span
                        >Auswahl
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item fmstr-cmp-foof-flow__pal-item--hl">
                        <span class="fmstr-cmp-foof-flow__pal-icon" style="background: #fff; color: var(--c-violet-700)"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="2" y="3" width="12" height="10" rx="1.5" />
                            <path d="M5 6h6M5 9h4" /></svg></span
                        >Produktkatalog
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="2" y="5" width="12" height="6" rx="1.5" /></svg></span
                        >Zahlung
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M3 9.5L7 13.5 13 5.5" /></svg></span
                        >Kontrollkästchen
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M11 5l-6 6M5 5v6h6" /></svg></span
                        >Datei-Upload
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step fmstr-cmp-foof-flow__step--reverse">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">2</span>Schritt 2
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">Produkte, Varianten und Preise hinzufügen</h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Klicken Sie auf das Feld, um den Produkteditor zu öffnen. Ergänzen Sie für jeden Artikel Name, Bild,
                    Kurzbeschreibung und Stückpreis. Fügen Sie Varianten hinzu, wo sie passen: Größe, Farbe, Geschmack,
                    Oberfläche.
                    <strong>Varianten sind Optionen innerhalb einer Produktkarte, keine eigenen Produkte.</strong> Ein
                    Studio-T-Shirt mit drei Größen und drei Farben ist eine Karte, nicht neun.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__ed-h">
                      <span class="fmstr-cmp-foof-flow__ed-h-img">🥐</span>
                      <div>
                        <p class="fmstr-cmp-foof-flow__ed-h-name">Mandelcroissant</p>
                        <p class="fmstr-cmp-foof-flow__ed-h-price">4,50 $</p>
                      </div>
                    </div>
                    <div class="fmstr-cmp-foof-flow__ed-row">
                      <p class="fmstr-cmp-foof-flow__ed-label">Variante Größe</p>
                      <div class="fmstr-cmp-foof-flow__ed-pills">
                        <span class="fmstr-cmp-foof-flow__ed-pill">Klein</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill fmstr-cmp-foof-flow__ed-pill--active">Mittel</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill">Groß</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-foof-flow__ed-row">
                      <p class="fmstr-cmp-foof-flow__ed-label">Variante Glasur</p>
                      <div class="fmstr-cmp-foof-flow__ed-pills">
                        <span class="fmstr-cmp-foof-flow__ed-pill">Honig</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill fmstr-cmp-foof-flow__ed-pill--active"
                          >Schokolade</span
                        >
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">3</span>Schritt 3
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">
                    Bestand pro Variante festlegen und den Ausverkauft-Schalter aktivieren
                  </h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Öffnen Sie bei jedem Produkt den Tab Bestand. Legen Sie die Menge für das Produkt oder für eine
                    bestimmte Variante fest (10 von Klein, 5 von Mittel, unbegrenzt bei Groß). Aktivieren Sie
                    <strong>bei Ausverkauf deaktivieren</strong>, und die Option wird grau, sobald die letzte Einheit
                    reserviert ist. Keine überverkauften Mittelgrößen, keine Entschuldigungs-Mails.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__inv-h">
                      <p class="fmstr-cmp-foof-flow__inv-h-title">Bestand · Mandelcroissant</p>
                      <span class="fmstr-cmp-foof-flow__inv-h-toggle"
                        >Ausverkauft-Schalter<span class="fmstr-cmp-foof-flow__inv-toggle-track"></span
                      ></span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__inv-table">
                      <span class="fmstr-cmp-foof-flow__inv-th">Variante</span>
                      <span class="fmstr-cmp-foof-flow__inv-th">Bestand</span>
                      <span class="fmstr-cmp-foof-flow__inv-th">Status</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">Klein</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">10</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--live"
                          >AKTIV</span
                        ></span
                      >
                      <span class="fmstr-cmp-foof-flow__inv-td">Mittel</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">5</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--live"
                          >AKTIV</span
                        ></span
                      >
                      <span class="fmstr-cmp-foof-flow__inv-td fmstr-cmp-foof-flow__inv-td--out">Groß</span>
                      <span class="fmstr-cmp-foof-flow__inv-td fmstr-cmp-foof-flow__inv-td--out">0</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--out"
                          >AUSVERKAUFT</span
                        ></span
                      >
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step fmstr-cmp-foof-flow__step--reverse">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">4</span>Schritt 4
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">
                    Veröffentlichen, Stripe oder PayPal verbinden und Bestellungen eingehen sehen
                  </h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Verbinden Sie Ihr Stripe- oder PayPal-Konto unter Integrationen (ein Klick, keine API-Schlüssel zum
                    Einfügen). Veröffentlichen Sie das Formular, teilen Sie den Link, betten Sie es ein oder setzen Sie
                    einen QR-Code auf einen Flyer. Jede Bestellung erscheint im Tab Einreichungen mit gewählter
                    Variante, Menge, Kundendaten und Zahlungsstatus.
                    <strong
                      >Exportieren Sie als CSV, wenn Sie die Bestellungen des Tages an die Küche schicken
                      müssen.</strong
                    >
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <p class="fmstr-cmp-foof-flow__sub-h">Einreichungen · Heute</p>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Anita Sharma</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">2 × Mandelcroissant (M)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">9,00 $</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">BEZAHLT</span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Rohit Tewari</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">1 × Natur (S)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">3,50 $</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">BEZAHLT</span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Priya Gupta</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">1 × Mandel (S) + 1 × Natur (M)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">8,00 $</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">BEZAHLT</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-wnt">
          <div class="fmstr-cmp-foof-wnt__container">
            <div class="fmstr-cmp-foof-wnt__header">
              <h2 class="fmstr-cmp-foof-wnt__h2">
                Wann ein kostenloses Bestellformular reicht und wann Sie wirklich einen Shop brauchen
              </h2>
              <p class="fmstr-cmp-foof-wnt__sub">
                Ein Bestellformular ist kein Shop. Die meisten brauchen am ersten Tag keinen Shop. Die ehrliche
                Einordnung:
              </p>
            </div>
            <div class="fmstr-cmp-foof-wnt__grid">
              <div class="fmstr-cmp-foof-wnt__col fmstr-cmp-foof-wnt__col--good">
                <div class="fmstr-cmp-foof-wnt__col-h">
                  <span class="fmstr-cmp-foof-wnt__col-h-pill"
                    ><svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="3 8 6.5 11.5 13 5" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-foof-wnt__col-h-title">
                    Ein Formester-Bestellformular ist das richtige Werkzeug, wenn:
                  </h3>
                </div>
                <ul class="fmstr-cmp-foof-wnt__list">
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Sie weniger als etwa 200 Bestellungen im Monat bekommen, vor allem individuelle, auf Bestellung
                    gefertigte oder gebündelte (ein Back-Freitag, ein monatlicher Kunstdrop, eine Spendenaktion der
                    Klasse).
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Ihr Sortiment so klein ist, dass Sie es im Kopf haben: unter 30 Artikel (SKUs), oft unter 10.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Sie öfter Vorbestellungen, Anzahlungen oder einmalige Zahlungen annehmen als Standardverkäufe von
                    der Stange.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Sie schon über Social Media oder per DM verkaufen und einen Checkout-Link statt eines Onlineshops
                    wollen.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Sie ein eigenes Feld brauchen (ein Briefing, ein Referenzfoto zum Hochladen, einen Abholtermin),
                    das ein fertiger Shop nicht anbietet.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Sie die Bestelldaten in einer Tabelle oder im CRM haben wollen, nicht in einem separaten
                    E-Commerce-Dashboard.
                  </li>
                </ul>
              </div>

              <div class="fmstr-cmp-foof-wnt__col fmstr-cmp-foof-wnt__col--bad">
                <div class="fmstr-cmp-foof-wnt__col-h">
                  <span class="fmstr-cmp-foof-wnt__col-h-pill"
                    ><svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M11 5L5 11M5 5l6 6" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-foof-wnt__col-h-title">
                    Ein echter Shop (Shopify, WooCommerce, BigCommerce) ist das richtige Werkzeug, wenn:
                  </h3>
                </div>
                <ul class="fmstr-cmp-foof-wnt__list">
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Sie täglich verkaufen, mit Hunderten Standardartikeln, die eine Suchleiste und Kategorieseiten
                    brauchen.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Sie physische Ware versenden und Versandkosten über Carrier-APIs, Etikettendruck und
                    Lagerintegrationen brauchen.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Sie international verkaufen, mit mehreren Währungen, mehreren Sprachen und lokalen Steuerregeln.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Sie Abos, wiederkehrende Abrechnung oder Mitgliedschaften in größerem Umfang betreiben.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Sie einen SEO-getriebenen Produktkatalog brauchen, in dem jedes Produkt eine eigene indexierbare
                    Seite ist.
                  </li>
                </ul>
              </div>
            </div>
            <p class="fmstr-cmp-foof-wnt__final">
              Gehört Ihr Geschäft in die zweite Liste, bauen Sie einen echten Shop. Gehören Sie in die erste,
              <strong
                >nehmen Sie mit einem kostenlosen Bestellformular an einem Nachmittag statt an einem Wochenende Geld
                ein</strong
              >, und Sie können auf einen Shop umsteigen, wenn das Volumen es rechtfertigt.
            </p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-cmp">
          <div class="fmstr-cmp-foof-cmp__container">
            <div class="fmstr-cmp-foof-cmp__header">
              <h2 class="fmstr-cmp-foof-cmp__h2">Kostenlose Bestellformulare im Vergleich</h2>
              <p class="fmstr-cmp-foof-cmp__sub">
                Die Angaben entsprechen dem tatsächlichen Free-Tarif des jeweiligen Anbieters, Stand Juni 2026.
              </p>
            </div>
            <div class="fmstr-cmp-foof-cmp__scroll">
              <table class="fmstr-cmp-foof-cmp__table">
                <thead>
                  <tr>
                    <th>Funktion</th>
                    <th class="fmstr-cmp-foof-cmp__col-us">Formester (Free)</th>
                    <th>Google Forms</th>
                    <th>Jotform (Free Starter)</th>
                    <th>Typeform (Free)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Stripe / PayPal nativ</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Stripe, PayPal, Authorize.Net</td>
                    <td>Keine, braucht Add-on oder Zahlungslink</td>
                    <td>Stripe, PayPal, Square (ab Bronze)</td>
                    <td>Nur Stripe, in bezahlten Tarifen</td>
                  </tr>
                  <tr>
                    <td>Produktvarianten (Größe, Farbe)</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Nativ, in einer Produktkarte</td>
                    <td>Kein natives Produktfeld</td>
                    <td>Produktliste mit Varianten</td>
                    <td>Bildauswahl, kein echtes Produktfeld</td>
                  </tr>
                  <tr>
                    <td>Bestand pro Variante + Ausverkauft-Schalter</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Ja, kostenlos enthalten</td>
                    <td>Nein</td>
                    <td>Bestandslimits ab Bronze</td>
                    <td>Keine native Bestandskontrolle</td>
                  </tr>
                  <tr>
                    <td>Datei-Upload durch Kunden</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">100 MB im Free-Tarif</td>
                    <td>Ja, mit Google-Anmeldung</td>
                    <td>100 MB im Free-Tarif, 1 GB pro Konto</td>
                    <td>10 MB im Free-Tarif</td>
                  </tr>
                  <tr>
                    <td>Bestelllimit im Free-Tarif</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Unbegrenzt Antworten, unbegrenzt Formulare</td>
                    <td>Unbegrenzt, keine nativen Zahlungen</td>
                    <td>100 pro Monat, 10 Zahlungseinreichungen</td>
                    <td>10 Antworten pro Monat</td>
                  </tr>
                  <tr>
                    <td>Branding im Free-Tarif entfernbar</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Nein (Personal: 13 $/Monat)</td>
                    <td>k. A.</td>
                    <td>Nein (bezahlte Tarife)</td>
                    <td>Nein (bezahlte Tarife)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="fmstr-cmp-foof-cmp__src">Quellen: Preisseiten der Anbieter; Angaben mit Stand Juni 2026.</p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-uc">
          <div class="fmstr-cmp-foof-uc__container">
            <div class="fmstr-cmp-foof-uc__header">
              <h2 class="fmstr-cmp-foof-uc__h2">
                Sechs Unternehmen, die schon mit einem kostenlosen Formester-Bestellformular arbeiten
              </h2>
              <p class="fmstr-cmp-foof-uc__sub">Alle nutzen den Free-Tarif, ohne Bestelllimit.</p>
            </div>
            <div class="fmstr-cmp-foof-uc__grid">
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🥐</span>
                <h3 class="fmstr-cmp-foof-uc__title">Bäckerei und individuelle Tortenbestellungen</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Vorbestellungen am Freitag für Croissants, Wochenendtorten mit Varianten für Größe und Glasur, Bestand
                  pro Sorte, damit Sie keinen Babka versprechen, den Sie nicht backen können. Die Kundschaft zahlt,
                  bevor der Ofen angeht.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🎨</span>
                <h3 class="fmstr-cmp-foof-uc__title">Auftragskunst und Drucke auf Bestellung</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Ein Feld für individuelle Wünsche, ein Upload für Referenzbilder, eine Variante mit Grundpreis und
                  eine Anzahlung beim Absenden. Den Restbetrag zahlt die Kundschaft über einen zweiten Link, nachdem Sie
                  das Werk eingeschätzt haben.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">📸</span>
                <h3 class="fmstr-cmp-foof-uc__title">Buchung von Fotoshootings</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Paket A / B / C als Varianten, ein Zusatzfeld für weitere Bearbeitungen, eine Datumsauswahl für den
                  Termin und 50 % Anzahlung über Stripe. Buchung und Anzahlung laufen in einem Formular.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">👕</span>
                <h3 class="fmstr-cmp-foof-uc__title">Individuelle T-Shirt- und Merch-Bestellungen</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Größen- und Farbvarianten in einer einzigen Produktkarte, Bestand pro Größe, damit die Mittelgrößen
                  nicht plötzlich weg sind, optionaler Logo-Upload für personalisierte Drucke. Ein CSV-Export geht
                  direkt an die Druckerei.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🍱</span>
                <h3 class="fmstr-cmp-foof-uc__title">Mittagessen und Essensvorbestellungen für Büros oder Schulen</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Das Menü für Dienstag erscheint am Sonntagabend, Eltern oder das Team wählen Hauptgerichte und
                  Beilagen mit Menge, bezahlt wird beim Absenden, und dienstags um 9 Uhr liegt eine CSV in der Küche.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🎒</span>
                <h3 class="fmstr-cmp-foof-uc__title">Bestellungen für Schulspenden und den Elternbeirat</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Gestaffelte Zusagen mit Bestandslimit pro Stufe, damit limitierte Prämien von selbst ausverkauft sind,
                  ein Feld für Elternname und Klasse zur Lieferung und ein teilbarer Link im Klassenchat.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-tpl">
          <div class="fmstr-cmp-foof-tpl__container">
            <div class="fmstr-cmp-foof-tpl__header">
              <h2 class="fmstr-cmp-foof-tpl__h2">Kostenlose Bestellformular-Vorlagen zum Übernehmen</h2>
              <p class="fmstr-cmp-foof-tpl__sub">
                Öffnen Sie eine Vorlage, klicken Sie auf „Vorlage verwenden“, und das Formular landet in Ihrem Konto,
                mit vorbereitetem Produktfeld, vorbereiteten Varianten und bedingter Logik. Tauschen Sie die Produkte
                gegen Ihre aus und veröffentlichen Sie. Die Vorlagen sind auf Englisch.
              </p>
            </div>
            <div class="fmstr-cmp-foof-tpl__grid">
              <a :href="lp('/templates/product-order-form-33229/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--gen">
                  <span class="fmstr-cmp-foof-tpl__emoji">🛍️</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">STARTER</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Produktbestellung</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Produktbestellformular</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Die allgemeine Startvorlage mit Produktkatalog, Varianten, Bestand und eingerichtetem Stripe.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Vorlage verwenden →</span>
                </div></a
              >

              <a :href="lp('/templates/bakery-order-form-33214/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--bake">
                  <span class="fmstr-cmp-foof-tpl__emoji">🥐</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill" style="color: #7c2d12">ESSEN</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Bäckerei</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Bäckerei-Bestellformular</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Abholfenster, Bestand pro Sorte, Varianten für Größe und Glasur.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Vorlage verwenden →</span>
                </div></a
              >

              <a :href="lp('/templates/apparel-order-form-32860/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--apparel">
                  <span class="fmstr-cmp-foof-tpl__emoji">👕</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">KLEIDUNG</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Kleidung</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Kleidung-Bestellformular</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Varianten für Größe und Farbe auf einer einzigen Shirt-Karte, Bestand pro Größe.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Vorlage verwenden →</span>
                </div></a
              >

              <a :href="lp('/templates/custom-sweatshirt-order-form-32862/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--sweat">
                  <span class="fmstr-cmp-foof-tpl__emoji">🎽</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">AUF BESTELLUNG</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Individuelles Sweatshirt</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Sweatshirt-Bestellformular nach Maß</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">Logo-Upload, Anzahlung, Workflow für Fertigung auf Bestellung.</p>
                  <span class="fmstr-cmp-foof-tpl__cta">Vorlage verwenden →</span>
                </div></a
              >

              <a :href="lp('/templates/fundraiser-order-form-32857/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--fund">
                  <span class="fmstr-cmp-foof-tpl__emoji">🎗️</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">SPENDENAKTION</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Spendenaktion</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Spendenaktion-Bestellformular</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Gestaffelte Zusagen, Bestand pro Stufe, Felder für den Versand der Prämien.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Vorlage verwenden →</span>
                </div></a
              >

              <a :href="lp('/templates/photo-order-form-33236/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--school">
                  <span class="fmstr-cmp-foof-tpl__emoji">📸</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">SCHULE</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Fototag</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Foto-Bestellformular</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">Paketvarianten, Zusatzoptionen und Lieferoptionen.</p>
                  <span class="fmstr-cmp-foof-tpl__cta">Vorlage verwenden →</span>
                </div></a
              >
            </div>
            <div class="fmstr-cmp-foof-tpl__more-wrap">
              <a :href="lp('/templates/categories/order-forms/')" class="fmstr-cmp-foof-tpl__more"
                >Alle Bestellformulare ansehen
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
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-cta">
          <div class="fmstr-cmp-foof-cta__grid" aria-hidden="true"></div>
          <div class="fmstr-cmp-foof-cta__container">
            <span class="fmstr-cmp-foof-cta__eyebrow"
              ><span class="fmstr-cmp-foof-cta__eyebrow-dot"></span>ERSTE BESTELLUNG IN UNTER EINER MINUTE</span
            >
            <h2 class="fmstr-cmp-foof-cta__h2">Nehmen Sie noch heute Ihre erste bezahlte Bestellung an</h2>
            <p class="fmstr-cmp-foof-cta__sub">
              Kostenlos für unbegrenzt viele Bestellungen, ohne Kreditkarte, Stripe und PayPal sind in unter einer
              Minute verbunden.
            </p>
            <p class="fmstr-cmp-foof-cta__meta">
              Unbegrenzt Formulare inklusive · Branding entfernbar im Personal-Tarif für 13 $ im Monat.
            </p>
            <div class="fmstr-cmp-foof-cta__ctas">
              <a href="https://app.formester.com/users/sign_up?locale=de" class="fmstr-cmp-foof-cta__primary"
                >Build a free order form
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
              <a :href="lp('/templates/categories/order-forms/')" class="fmstr-cmp-foof-cta__secondary"
                >Bestellformular-Vorlagen ansehen</a
              >
            </div>
            <div class="fmstr-cmp-foof-cta__stats">
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">Unbegrenzt</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Kostenlose Bestellungen</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">3</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Zahlungsanbieter</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">0 $</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Formester-Gebühr</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">100 MB</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Datei-Uploads</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-faq">
          <div class="fmstr-cmp-foof-faq__container">
            <div class="fmstr-cmp-foof-faq__header">
              <h2 class="fmstr-cmp-foof-faq__h2">Häufige Fragen zum kostenlosen Bestellformular</h2>
              <p class="fmstr-cmp-foof-faq__sub">
                Ehrliche Antworten zu Gebühren, Zahlungsanbietern, Bestand und dem, was der Free-Tarif enthält.
              </p>
            </div>
            <div class="fmstr-cmp-foof-faq__list">
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Ist es wirklich kostenlos, über dieses Formular Zahlungen anzunehmen?<span
                    class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Ja, auf Seiten des Formular-Builders. Formester erhebt keine Transaktionsgebühr und keinen Prozentsatz
                  auf Bestellungen. Sie zahlen bei jeder Abbuchung die übliche Gebühr von Stripe oder PayPal (diese
                  legen Stripe und PayPal fest, nicht Formester), und Formester bleibt kostenlos, egal wie viele
                  bezahlte Bestellungen Sie sammeln.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Brauche ich ein Stripe- oder PayPal-Konto?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Ja. Formester wickelt kein Geld ab, das übernimmt der Zahlungsanbieter. Sie verbinden ein bestehendes
                  Stripe-, PayPal- oder Authorize.Net-Konto im Tab Integrationen. Falls Sie keines haben: Bei Stripe und
                  PayPal können Sie in etwa 10 Minuten ein Konto eröffnen, Sie brauchen nur ein Bankkonto und einen
                  einfachen Geschäfts- oder Personalausweis.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Wie hoch sind die Gebühren der Zahlungsanbieter?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Stripe und PayPal veröffentlichen beide einen Standardtarif (in den USA üblicherweise etwa 2,9 % plus
                  30 Cent pro erfolgreicher Kartenzahlung, international und für bestimmte Kontotypen gelten andere
                  Sätze). Der genaue Wert hängt von Ihrem Land, der Kartenart und Ihrem Konto ab. Formester verlangt
                  keinen Aufschlag, Sie zahlen also den veröffentlichten Satz des Zahlungsanbieters.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Kann ich digitale Produkte verkaufen?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Ja, mit einem Umweg. Formester ist kein Hosting für digitale Downloads. Nutzen Sie das
                  Bestellformular, um die Zahlung einzuziehen, und senden Sie die digitale Datei dann als E-Mail-Anhang
                  über die automatische Antwort, oder fügen Sie einen Link zu Google Drive, Dropbox oder S3 auf der
                  Dankeseite oder in der Bestätigungs-E-Mail ein. Für digitale Verkäufe in großem Umfang mit
                  Lizenzschlüsseln oder DRM passt ein darauf spezialisiertes Tool besser.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Wie verfolge ich den Bestand?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Öffnen Sie den Tab Bestand bei einem beliebigen Produkt im Produktkatalog-Feld. Legen Sie die Menge
                  für das Produkt oder für eine bestimmte Variante fest. Aktivieren Sie
                  <em>bei Ausverkauf deaktivieren</em>, und die Option wird grau, sobald die letzte Einheit reserviert
                  ist. Der Bestand aktualisiert sich in Echtzeit, sodass nicht zwei Personen im selben Formular die
                  letzte Einheit beanspruchen können.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Kann das Formular Steuern und Versand berechnen?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Ja, über den Block Berechnungsfelder. Fügen Sie einen prozentualen Steuersatz, pauschale Versandkosten
                  oder gestaffelte Versandkosten nach Gesamtwert der Bestellung hinzu. Auch Rabattcodes sind möglich
                  (Prozent oder fester Betrag). Der Gesamtbetrag aktualisiert sich live, während die Kundschaft das
                  Formular ausfüllt, sodass der Betrag auf dem Bezahlen-Button dem abgebuchten Betrag entspricht.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Gibt es eine Grenze, wie viele Bestellungen ich erfassen kann?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Nein. Der Free-Tarif enthält unbegrenzt viele Einreichungen, jede Bestellung landet also in Ihrem
                  Dashboard. Bezahlte Tarife bringen zusätzliche Funktionen wie das Entfernen des Brandings, bedingte
                  Logik und API-Zugriff.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Können Kunden mehrere Artikel in einer Einreichung bestellen?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Ja. Das Produktkatalog-Feld ist für Bestellungen mit mehreren Artikeln gebaut. Die Kundschaft wählt
                  ein Produkt, wählt Varianten, legt die Menge fest, fügt es der Bestellung hinzu und stöbert weiter.
                  Die Bestellübersicht zeigt jede Position, die Zwischensumme, alle Rabatt- und Steuerzeilen sowie den
                  Gesamtbetrag. Eine Zahlung bucht die gesamte Bestellung ab.
                </div>
              </details>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-rel">
          <div class="fmstr-cmp-foof-rel__container">
            <div class="fmstr-cmp-foof-rel__header">
              <h2 class="fmstr-cmp-foof-rel__h2">Verwandte Funktionen und Anleitungen</h2>
              <p class="fmstr-cmp-foof-rel__sub">Detailseiten zu allem, was das Bestellformular berührt.</p>
            </div>
            <div class="fmstr-cmp-foof-rel__grid">
              <a :href="lp('/features/product-order-form/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M3 9h18M7 14h4" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Funktion Produktbestellformular (Englisch)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Die ausführliche Seite zum Produktbestellformular.</p>
                </div></a
              >
              <a :href="lp('/features/online-payments/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Funktion Online-Zahlungen (Englisch)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">
                    Alle Integrationen mit Zahlungsanbietern und wie sie sich verbinden.
                  </p>
                </div></a
              >
              <a :href="lp('/integrations/stripe/')" class="fmstr-cmp-foof-rel__card"
                ><span
                  class="fmstr-cmp-foof-rel__icon"
                  style="
                    background: #635bff;
                    font-family:
                      ui-sans-serif,
                      -apple-system,
                      system-ui;
                    font-weight: 700;
                    font-size: 11.5px;
                    letter-spacing: -0.04em;
                    color: #fff;
                  "
                  >stripe</span
                >
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Stripe-Integration (Englisch)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">So sieht die Verbindung mit Stripe aus.</p>
                </div></a
              >
              <a :href="lp('/integrations/paypal/')" class="fmstr-cmp-foof-rel__card"
                ><span
                  class="fmstr-cmp-foof-rel__icon"
                  style="
                    background: #003087;
                    color: #fff;
                    font-style: italic;
                    font-weight: 900;
                    font-size: 17px;
                    letter-spacing: -0.04em;
                    font-family:
                      ui-sans-serif,
                      -apple-system,
                      system-ui;
                  "
                  ><span style="color: #fff">P</span><span style="color: #009cde">P</span></span
                >
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">PayPal-Integration (Englisch)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">So sieht die Verbindung mit PayPal aus.</p>
                </div></a
              >
              <a :href="lp('/features/calculating-fields/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15h0M8 19h2M12 19h2M16 19h0" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Berechnungsfelder (Englisch)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Laufende Zeilensummen, Rabatte, Steuern, Versand.</p>
                </div></a
              >
              <a :href="lp('/features/conditional-logic/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M4 7h6l4 5-4 5H4M14 12h6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Bedingte Logik (Englisch)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Felder je nach Auswahl der Kundschaft ein- und ausblenden.</p>
                </div></a
              >
              <a :href="lp('/features/file-upload-forms/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Formulare mit Datei-Upload (Englisch)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Referenzbilder, Briefings, Designdateien.</p>
                </div></a
              >
              <a :href="lp('/pricing/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Preise</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Antwortlimits und was jeder bezahlte Tarif ergänzt.</p>
                </div></a
              >
            </div>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup>
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/bestellformular/'
const TITLE = 'Bestellformular erstellen: kostenlos mit Stripe und PayPal'
const DESCRIPTION =
  'Bestellformular online kostenlos erstellen, mit Stripe und PayPal. Produktvarianten, Bestand pro Variante, Datei-Upload, 100 Bestellungen im Monat gratis.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'
const amount = (plan) => plan.price.replace('$', '')

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-13T04:48:48.837Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    {
      hid: 'keywords',
      name: 'keywords',
      content: 'Bestellformular, Bestellformular erstellen, Online-Bestellformular, Bestellformular Vorlage',
    },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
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
  ],
})

const faqs = [
  {
    question: 'Ist es wirklich kostenlos, über dieses Formular Zahlungen anzunehmen?',
    answer:
      'Ja, auf Seiten des Formular-Builders. Formester erhebt keine Transaktionsgebühr und keinen Prozentsatz auf Bestellungen. Sie zahlen bei jeder Abbuchung die übliche Gebühr von Stripe oder PayPal (diese legen Stripe und PayPal fest, nicht Formester), und Formester bleibt kostenlos, egal wie viele bezahlte Bestellungen Sie sammeln.',
  },
  {
    question: 'Brauche ich ein Stripe- oder PayPal-Konto?',
    answer:
      'Ja. Formester wickelt kein Geld ab, das übernimmt der Zahlungsanbieter. Sie verbinden ein bestehendes Stripe-, PayPal- oder Authorize.Net-Konto im Tab Integrationen. Falls Sie keines haben: Bei Stripe und PayPal können Sie in etwa 10 Minuten ein Konto eröffnen, Sie brauchen nur ein Bankkonto und einen einfachen Geschäfts- oder Personalausweis.',
  },
  {
    question: 'Wie hoch sind die Gebühren der Zahlungsanbieter?',
    answer:
      'Stripe und PayPal veröffentlichen beide einen Standardtarif (in den USA üblicherweise etwa 2,9 % plus 30 Cent pro erfolgreicher Kartenzahlung, international und für bestimmte Kontotypen gelten andere Sätze). Der genaue Wert hängt von Ihrem Land, der Kartenart und Ihrem Konto ab. Formester verlangt keinen Aufschlag, Sie zahlen also den veröffentlichten Satz des Zahlungsanbieters.',
  },
  {
    question: 'Kann ich digitale Produkte verkaufen?',
    answer:
      'Ja, mit einem Umweg. Formester ist kein Hosting für digitale Downloads. Nutzen Sie das Bestellformular, um die Zahlung einzuziehen, und senden Sie die digitale Datei dann als E-Mail-Anhang über die automatische Antwort, oder fügen Sie einen Link zu Google Drive, Dropbox oder S3 auf der Dankeseite oder in der Bestätigungs-E-Mail ein. Für digitale Verkäufe in großem Umfang mit Lizenzschlüsseln oder DRM passt ein darauf spezialisiertes Tool besser.',
  },
  {
    question: 'Wie verfolge ich den Bestand?',
    answer:
      'Öffnen Sie den Tab Bestand bei einem beliebigen Produkt im Produktkatalog-Feld. Legen Sie die Menge für das Produkt oder für eine bestimmte Variante fest. Aktivieren Sie „bei Ausverkauf deaktivieren“, und die Option wird grau, sobald die letzte Einheit reserviert ist. Der Bestand aktualisiert sich in Echtzeit, sodass nicht zwei Personen im selben Formular die letzte Einheit beanspruchen können.',
  },
  {
    question: 'Kann das Formular Steuern und Versand berechnen?',
    answer:
      'Ja, über den Block Berechnungsfelder. Fügen Sie einen prozentualen Steuersatz, pauschale Versandkosten oder gestaffelte Versandkosten nach Gesamtwert der Bestellung hinzu. Auch Rabattcodes sind möglich (Prozent oder fester Betrag). Der Gesamtbetrag aktualisiert sich live, während die Kundschaft das Formular ausfüllt, sodass der Betrag auf dem Bezahlen-Button dem abgebuchten Betrag entspricht.',
  },
  {
    question: 'Gibt es eine Grenze, wie viele Bestellungen ich erfassen kann?',
    answer:
      'Nein. Der Free-Tarif enthält unbegrenzt viele Einreichungen, jede Bestellung landet also in Ihrem Dashboard. Bezahlte Tarife bringen zusätzliche Funktionen wie das Entfernen des Brandings, bedingte Logik und API-Zugriff.',
  },
  {
    question: 'Können Kunden mehrere Artikel in einer Einreichung bestellen?',
    answer:
      'Ja. Das Produktkatalog-Feld ist für Bestellungen mit mehreren Artikeln gebaut. Die Kundschaft wählt ein Produkt, wählt Varianten, legt die Menge fest, fügt es der Bestellung hinzu und stöbert weiter. Die Bestellübersicht zeigt jede Position, die Zwischensumme, alle Rabatt- und Steuerzeilen sowie den Gesamtbetrag. Eine Zahlung bucht die gesamte Bestellung ab.',
  },
]

const steps = [
  {
    name: 'Das Produktkatalog-Feld einfügen',
    text: 'Öffnen Sie den Builder, suchen Sie in der Feldliste links den Produktkatalog und ziehen Sie ihn auf die Fläche. Dieses eine Feld enthält Ihr gesamtes Sortiment.',
  },
  {
    name: 'Produkte, Varianten und Preise hinzufügen',
    text: 'Klicken Sie auf das Feld, um den Produkteditor zu öffnen. Ergänzen Sie für jeden Artikel Name, Bild, Beschreibung und Stückpreis. Fügen Sie Varianten für Größe, Farbe, Geschmack oder Oberfläche hinzu.',
  },
  {
    name: 'Bestand pro Variante festlegen und den Ausverkauft-Schalter aktivieren',
    text: 'Öffnen Sie den Tab Bestand. Legen Sie die Menge für das Produkt oder für eine bestimmte Variante fest. Aktivieren Sie „bei Ausverkauf deaktivieren“, damit die Option grau wird, sobald die letzte Einheit reserviert ist.',
  },
  {
    name: 'Veröffentlichen und Stripe oder PayPal verbinden',
    text: 'Verbinden Sie Ihr Stripe- oder PayPal-Konto unter Integrationen (ein Klick, keine API-Schlüssel). Veröffentlichen Sie das Formular, teilen Sie den Link, betten Sie es ein oder setzen Sie einen QR-Code ein. Jede Bestellung erscheint im Tab Einreichungen.',
  },
]

useJsonld([
  {
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        '@type': 'WebPage',
        headline: TITLE,
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        inLanguage: 'de',
        description: DESCRIPTION,
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { item: 'https://formester.com/de/', name: 'Startseite', '@type': 'ListItem', position: 1 },
          { item: PAGE_URL, name: TITLE, '@type': 'ListItem', position: 2 },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: PAGE_URL,
        name: 'Formester Bestellformular erstellen',
        '@type': 'SoftwareApplication',
        inLanguage: 'de',
        offers: [englishPlans.free, englishPlans.personalYearly].map((plan, i) => ({
          url: 'https://formester.com/de/preise/',
          name: ['Free', 'Personal'][i],
          '@type': 'Offer',
          price: amount(plan),
          availability: 'https://schema.org/InStock',
          priceCurrency: 'USD',
        })),
        publisher: {
          url: 'https://formester.com/de/',
          logo: { url: 'https://formester.com/logo.png', '@type': 'ImageObject' },
          name: 'Formester',
          '@type': 'Organization',
        },
        description:
          'Online-Bestellformular kostenlos erstellen, mit nativem Stripe, PayPal und Authorize.Net. Produktvarianten mit Bestand pro Variante, Datei-Upload, bedingte Felder, unbegrenzt viele bezahlte Bestellungen.',
        aggregateRating: { '@type': 'AggregateRating', bestRating: '5', ratingCount: '11', ratingValue: '4.7' },
        operatingSystem: 'Web, iOS, Android',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        inLanguage: 'de',
        mainEntity: faqs.map((faq) => ({
          name: faq.question,
          '@type': 'Question',
          acceptedAnswer: { text: faq.answer, '@type': 'Answer' },
        })),
      },
      {
        '@id': `${PAGE_URL}#howto`,
        name: 'So erstellen Sie ein Online-Bestellformular mit Zahlung und Bestand',
        inLanguage: 'de',
        step: steps.map((step, i) => ({ ...step, '@type': 'HowToStep', position: i + 1 })),
        '@type': 'HowTo',
        totalTime: 'PT15M',
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped src="../assets/css/pages/free-online-order-form-creator.css"></style>
