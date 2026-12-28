<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-hero">
          <div class="fmstr-cmp-ifb-hero__container">
            <div class="fmstr-cmp-ifb-hero__content">
              <span class="fmstr-cmp-ifb-hero__badge"
                ><span class="fmstr-cmp-ifb-hero__badge-dot"></span>Für immer kostenlos. Funktioniert offline.</span
              >
              <h1 class="fmstr-cmp-ifb-hero__h1">
                Prüfprotokoll-App, die im Keller, auf dem Dach und drei Etagen
                <span class="fmstr-cmp-ifb-hero__h1-accent">unter der Erde läuft</span>
              </h1>
              <p class="fmstr-cmp-ifb-hero__sub">
                Prüfende füllen Formulare nicht am Schreibtisch aus. Formester ist eine Prüfprotokoll-App, die einmal
                lädt, auf Android, iOS, Tablets und Laptops komplett offline läuft und synchronisiert, sobald wieder
                eine Verbindung besteht. Keine verlorenen Daten, wenn das Netz abbricht.
              </p>
              <div class="fmstr-cmp-ifb-hero__ctas">
                <a class="fmstr-cmp-ifb-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=de"
                  >Kostenloses Prüfprotokoll erstellen</a
                >
                <a class="fmstr-cmp-ifb-hero__cta-secondary" :href="lp('/templates/categories/inspection-forms/')"
                  >Über 40 Prüfprotokoll-Vorlagen ansehen</a
                >
              </div>
              <div class="fmstr-cmp-ifb-hero__trust">
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Offline auf jedem Gerät</span
                >
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Fotos direkt vor Ort aufnehmen</span
                >
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Automatische Synchronisierung bei Verbindung</span
                >
              </div>
            </div>

            <div class="fmstr-cmp-ifb-hero__visual" aria-hidden="true">
              <div class="fmstr-cmp-ifb-hero__device">
                <div class="fmstr-cmp-ifb-hero__screen">
                  <div class="fmstr-cmp-ifb-hero__status">
                    <span>9:47 Uhr · Baustelle B-12</span>
                    <span class="fmstr-cmp-ifb-hero__status-meta fmstr-cmp-ifb-hero__status-meta--offline"
                      ><svg
                        width="11"
                        height="11"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M1 1l14 14M5 11.5a4 4 0 0 1 4-1.3M2.5 8a8 8 0 0 1 6.3-2.5" /></svg
                      >OFFLINE</span
                    >
                  </div>
                  <h3 class="fmstr-cmp-ifb-hero__form-h">Tägliche Sicherheitsbegehung</h3>
                  <p class="fmstr-cmp-ifb-hero__form-sub">
                    12 von 15 erledigt · Synchronisiert automatisch bei Verbindung
                  </p>
                  <div class="fmstr-cmp-ifb-hero__check">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--pass"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="3 8 6.5 11.5 13 5" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Gerüst gekennzeichnet und geprüft</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:31</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__check">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--pass"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="3 8 6.5 11.5 13 5" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Kontrolle der PSA-Pflicht</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:34</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__check fmstr-cmp-ifb-hero__check--fail">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--fail"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M11 5L5 11M5 5l6 6" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Prüfplakette am Feuerlöscher abgelaufen</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:41</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__photo">
                    <span class="fmstr-cmp-ifb-hero__photo-icon"
                      ><svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <rect x="2" y="6" width="20" height="14" rx="2" />
                        <circle cx="12" cy="13" r="3.5" />
                        <path d="M9 6l1.5-2.5h3L15 6" /></svg></span
                    >2 Fotos aufgenommen · 4,1 MB in der Warteschlange
                  </div>
                  <div class="fmstr-cmp-ifb-hero__sign">
                    <span class="fmstr-cmp-ifb-hero__sign-label">UNTERSCHRIFT BAULEITUNG</span>
                    <span class="fmstr-cmp-ifb-hero__sign-name">J. Patel</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__queue">
                    <span class="fmstr-cmp-ifb-hero__queue-num">3</span>Einreichungen warten auf die Synchronisierung
                  </div>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-hero__chip fmstr-cmp-ifb-hero__chip--sync">
                <span class="fmstr-cmp-ifb-hero__chip-icon"
                  ><svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                Auto-Sync im WLAN
              </div>
              <div class="fmstr-cmp-ifb-hero__chip fmstr-cmp-ifb-hero__chip--offline">
                <span class="fmstr-cmp-ifb-hero__chip-icon"
                  ><svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="6" y="3" width="12" height="18" rx="2" /></svg
                ></span>
                Als App installierbar
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <TrustSeals :showTrustBadges="false" :title="c1_title" :logos="c1_logos" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-mh">
          <div class="fmstr-cmp-ifb-mh__container">
            <div class="fmstr-cmp-ifb-mh__header">
              <h2 class="fmstr-cmp-ifb-mh__h2">Vier Dinge, die ein Prüfprotokoll leisten muss</h2>
              <p class="fmstr-cmp-ifb-mh__sub">
                Die meisten Formular-Builder scheitern an mindestens einem davon. Prüfen Sie das, bevor Sie sich
                festlegen.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-mh__grid">
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">1</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Funktioniert komplett offline, synchronisiert automatisch</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Das Formular lädt einmal und läuft danach ohne Internet. Die prüfende Person arbeitet einfach
                    weiter. Einreichungen warten auf dem Gerät und werden synchronisiert, sobald wieder eine Verbindung
                    besteht. Offline-Formulare von Formester laufen auf Android, iOS, Tablets und Laptops und lassen
                    sich über den Link zum Teilen als App installieren.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">2</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Fotos mit der Kamera aufnehmen, nicht nur hochladen</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Feld antippen, Kamera öffnet sich, Foto aufnehmen, anhängen. Das Datei-Upload-Feld von Formester
                    enthält die direkte Kameraaufnahme, mit Dateitypen und Größenlimits, die Admins festlegen (bis zu
                    100 MB im Free-Tarif, 1 GB im Personal-Tarif, 50 GB im Business-Tarif).
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">3</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Bedingte Logik blendet aus, was nicht relevant ist</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Ein nicht bestandener Punkt soll eine Folgefrage auslösen. Ein bestandener Punkt soll die nächsten
                    zehn Felder überspringen. Formester bietet bedingte Logik in jedem Tarif, auch im Free-Tarif, sodass
                    sich ein Haupt-Prüfprotokoll mit 60 Feldern wie ein Rundgang mit 12 Feldern anfühlt.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">4</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Zeitstempel, GPS-Kontext und ein sauberer Prüfpfad</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Jede Einreichung trägt einen Zeitstempel. Mit Standortfeldern erfassen Sie GPS-Koordinaten. Mit
                    einer E-Signatur unterschreiben die prüfende Person und der Kunde. Exportieren Sie alles als PDF für
                    den Prüfordner.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-bs">
          <div class="fmstr-cmp-ifb-bs__container">
            <div class="fmstr-cmp-ifb-bs__header">
              <h2 class="fmstr-cmp-ifb-bs__h2">Ihr erstes Prüfprotokoll in 5 Minuten erstellen</h2>
              <p class="fmstr-cmp-ifb-bs__sub">
                Vom KI-Prompt zum veröffentlichten, installierbaren und offlinefähigen Formular in der Zeit, die ein
                Kaffee braucht.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-bs__steps">
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">1</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Mit Prompt, eingefügtem Text oder PDF starten</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Geben Sie in den KI-Formular-Builder
                    <em>tägliche Sicherheitsprüfung Baustelle, 15 Prüfpunkte, Foto bei jedem Mangel</em> ein. Oder fügen
                    Sie Ihre bestehende Checkliste aus Papier ein. Oder laden Sie ein PDF des Prüfbogens vom letzten
                    Jahr hoch. Formester erstellt die Struktur in weniger als einer Minute.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">2</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Foto- und Unterschriftsfelder hinzufügen</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Fügen Sie für jeden Prüfpunkt, der einen Bildnachweis braucht, ein Datei-Upload-Feld mit
                    Kameraaufnahme ein. Ergänzen Sie am Ende ein Unterschriftsfeld für die Freigabe. Legen Sie pro Feld
                    als Admin Dateitypen und Größenlimits fest.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">3</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Bedingte Logik einrichten</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Öffnen Sie Logik. Wählen Sie eine Frage. Blenden Sie den nächsten Abschnitt je nach Antwort ein oder
                    aus.
                    <em>Wenn Ventilstatus = nicht bestanden, zeigen: Foto, Schweregrad, getroffene Maßnahme, Frist.</em>
                    Fertig.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">4</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Den Prüfpfad ergänzen</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Fügen Sie ein Datum/Uhrzeit-Feld mit automatischer Befüllung ein. Ergänzen Sie ein Feld für den
                    Namen der prüfenden Person. Fügen Sie ein Standortfeld hinzu, wenn Sie GPS-Koordinaten brauchen.
                    Legen Sie eine Willkommensseite mit dem Prüfumfang an und eine Dankesseite mit der Option, das PDF
                    automatisch zurückzusenden.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">5</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Veröffentlichen und teilen</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Klicken Sie auf Veröffentlichen. Holen Sie sich den QR-Code (als JPEG, SVG oder PNG herunterladbar).
                    Kleben Sie ihn ans Armaturenbrett, aufs Klemmbrett oder ans Schwarze Brett der Baustelle. Prüfende
                    scannen ihn, installieren die App und arbeiten den ganzen Tag offline.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-ind">
          <div class="fmstr-cmp-ifb-ind__container">
            <div class="fmstr-cmp-ifb-ind__header">
              <h2 class="fmstr-cmp-ifb-ind__h2">Für diese Branchen</h2>
              <p class="fmstr-cmp-ifb-ind__sub">Überall, wo Klemmbrett auf Wetter trifft.</p>
            </div>
            <div class="fmstr-cmp-ifb-ind__grid">
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--construct"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M4 21h16M6 21V9l6-4 6 4v12M10 21v-6h4v6" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Sicherheit auf der Baustelle</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Tägliche Sicherheitsunterweisungen, wöchentliche Baustellenbegehungen, Beinaheunfall-Meldungen,
                  Gefährdungsbeurteilungen. Foto pro Gefahrenstelle, GPS-Markierung am Ort, Unterschrift der Bauleitung.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--property"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 12l9-9 9 9M5 10v10h14V10" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Hausverwaltung</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Ein- und Auszugsprotokolle, regelmäßige Wohnungsprüfungen, Wartung der Gemeinschaftsflächen. Raum für
                  Raum mit Schadensfotos, Unterschrift der Mieter beim Auszug.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--food"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M18 8a6 6 0 0 1-12 0M6 8h12v12H6z" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Lebensmittelsicherheit und Gastronomie</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Tägliche Temperaturprotokolle, wöchentliche Audits zur Lebensmittelsicherheit, Reinigungschecklisten.
                  Vorlagen pro Arbeitsstation mit Pflichtfotos der Kühlschrankanzeige, abgelegt im Prüfordner.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--vehicle"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="10" width="20" height="8" rx="2" />
                    <circle cx="7" cy="20" r="2" />
                    <circle cx="17" cy="20" r="2" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Fahrzeug- und Flottenprüfung</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Kontrollen vor der Fahrt, Schadensprotokolle nach der Fahrt, regelmäßige Wartungsaudits. Der Fahrer
                  füllt alles auf dem Smartphone aus, mit Fotos von Reifen und Kilometerstand und Unterschrift. Die
                  Disposition sieht es, bevor der Lkw losfährt.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--mfg"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 19h18l-2-14-5 6-4-4-3 4-4 2z" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Qualitätssicherung in der Fertigung</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Qualitätskontrollen an der Linie, Anlagenaudits, 5S-Begehungen, Chargenprüfungen. Bedingte Abschnitte
                  für jede Station, Fotonachweis bei jeder Abweichung.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--health"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 4v16M4 12h16" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Prüfungen in Gesundheitseinrichtungen</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Sauberkeit Raum für Raum, Gerätesicherheit, Hygienerundgänge. Einreichungen mit Zeitstempel,
                  E-Signatur der prüfenden Person, PDF-Export für den Compliance-Ordner.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-tpl">
          <div class="fmstr-cmp-ifb-tpl__container">
            <div class="fmstr-cmp-ifb-tpl__header">
              <h2 class="fmstr-cmp-ifb-tpl__h2">8 Prüfprotokoll-Vorlagen zum direkten Einsatz</h2>
              <p class="fmstr-cmp-ifb-tpl__sub">
                Jede lässt sich in unter fünf Minuten öffnen, anpassen und einsetzen. Alle funktionieren offline in der
                mobilen App. Die Vorlagen sind auf Englisch.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-tpl__grid">
              <a :href="lp('/templates/job-site-inspection-form-25351/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🏗️</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Job Site Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Tägliche Baustellenbegehung.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Vorlage verwenden →</span></a
              >
              <a :href="lp('/templates/construction-safety-violation-form/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">⚠️</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Safety Violation</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Protokoll für Beinaheunfälle und Gefahren.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Vorlage verwenden →</span></a
              >
              <a :href="lp('/templates/vehicle-inspection-checklist/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚚</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Vehicle Inspection Checklist</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Fahrzeugkontrolle durch den Fahrer vor der Fahrt.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Vorlage verwenden →</span></a
              >
              <a :href="lp('/templates/car-inspection-form-25343/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚗</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Car Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Zustandsbericht für Flotten- und Gebrauchtfahrzeuge.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Vorlage verwenden →</span></a
              >
              <a :href="lp('/templates/fire-inspection-form-2567/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🧯</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Fire Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Prüfung von Feuerlöschern, Alarm und Ausgängen.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Vorlage verwenden →</span></a
              >
              <a :href="lp('/templates/forklift-inspection-form-25347/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚜</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Forklift Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Gerätesicherheit vor Schichtbeginn.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Vorlage verwenden →</span></a
              >
              <a :href="lp('/templates/retail-store-audit-checklist-template/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🏪</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Retail Store Audit</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Visual Merchandising und Betrieb.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Vorlage verwenden →</span></a
              >
              <a :href="lp('/templates/maintenance-audit-form-23729/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🔧</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Maintenance Audit</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Prüfung der Instandhaltung von Gebäuden und Anlagen.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Vorlage verwenden →</span></a
              >
            </div>
            <div class="fmstr-cmp-ifb-tpl__more-wrap">
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-tpl__more"
                >Alle Prüfprotokoll-Vorlagen ansehen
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
        <section class="fmstr-cmp-ifb-cmp">
          <div class="fmstr-cmp-ifb-cmp__container">
            <div class="fmstr-cmp-ifb-cmp__header">
              <h2 class="fmstr-cmp-ifb-cmp__h2">Vergleich nach den Funktionen, die vor Ort wirklich zählen</h2>
              <p class="fmstr-cmp-ifb-cmp__sub">
                Offline-Verhalten, Fotoaufnahme, bedingte Logik und was der kostenlose Tarif wirklich bietet.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-cmp__scroll">
              <table class="fmstr-cmp-ifb-cmp__table">
                <thead>
                  <tr>
                    <th>Funktion</th>
                    <th class="fmstr-cmp-ifb-cmp__col-us">Formester</th>
                    <th>Jotform</th>
                    <th>SafetyCulture (iAuditor)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Komplett offline auf Smartphone, Tablet und Laptop</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Ja, als App auf Android, iOS, Tablets und Laptops installierbar
                    </td>
                    <td>Offline nur über die App Jotform Mobile Forms</td>
                    <td>Ja, native mobile App</td>
                  </tr>
                  <tr>
                    <td>Fotoaufnahme in Formularfeldern</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">Ja, Kameraaufnahme im Datei-Upload integriert</td>
                    <td>Ja, über die mobile App</td>
                    <td>Ja</td>
                  </tr>
                  <tr>
                    <td>Bedingte Logik</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Ja, ein- und ausblenden im Free-Tarif, erweitert ab 13 $/Monat
                    </td>
                    <td>Ja, im kostenlosen Tarif enthalten</td>
                    <td>Ja, in den kostenpflichtigen Tarifen</td>
                  </tr>
                  <tr>
                    <td>Kostenloser Tarif</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Unbegrenzte Formulare, unbegrenzte Antworten, KI-Builder inklusive
                    </td>
                    <td>5 Formulare, 100 Einreichungen/Monat</td>
                    <td>10 Prüfungen/Monat, stark begrenzt</td>
                  </tr>
                  <tr>
                    <td>Darstellung der Formulare für Mobilgeräte zuerst</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">Ja, standardmäßig bei jedem Formular</td>
                    <td>Ja, separate mobile App</td>
                    <td>Zuerst eine Prüfungs-App, kein allgemeiner Formular-Builder</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="fmstr-cmp-ifb-cmp__foot">
              Wenn Sie auch Formulare an Kunden schicken, Quizze durchführen oder Zahlungen einsammeln,
              <strong>bekommen Sie mit einem allgemeinen Formular-Builder wie Formester ein Tool für alles.</strong>
              Wenn Sie nur prüfen, ist SafetyCulture stärker spezialisiert, bindet Sie aber an Workflows, die nur für
              Prüfungen taugen.
            </p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-wf">
          <div class="fmstr-cmp-ifb-wf__container">
            <div class="fmstr-cmp-ifb-wf__header">
              <h2 class="fmstr-cmp-ifb-wf__h2">Drei Workflows direkt aus der Praxis</h2>
              <p class="fmstr-cmp-ifb-wf__sub">Was Prüfende am Montagmorgen tatsächlich mit Formester machen.</p>
            </div>
            <div class="fmstr-cmp-ifb-wf__grid">
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Bau · Täglich</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Baustellensicherheit, tägliche Kontrolle</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  Die Bauleitung öffnet um 6:55 Uhr die installierte App. Zwölf Prüfpunkte: Gerüst, Auffanggurt,
                  Erste-Hilfe-Kasten, Feuerlöscher, Beschilderung, PSA-Pflicht. Jeder nicht bestandene Punkt blendet per
                  bedingter Logik ein Fotofeld und ein Dropdown für den Schweregrad ein. Die Bauleitung unterschreibt
                  unten. Im Keller hat das Smartphone keinen Empfang. Die Einreichungen warten. Zur Mittagszeit fährt
                  der Lkw in Reichweite, alle Prüfpunkte werden synchronisiert, das Dashboard aktualisiert sich, und die
                  Aufsicht sieht die beiden Mängel vor der Besprechung am Nachmittag. Nutzen Sie die
                  <a :href="lp('/integrations/asana/') + '#capabilities'"
                    >Asana-Integration (Englisch), um nicht bestandene Prüfpunkte in nachverfolgbare Asana-Aufgaben zu
                    verwandeln</a
                  >.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Lebensmittelsicherheit · Wöchentlich</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Lebensmittelsicherheit im Restaurant, wöchentliches Audit</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  Die Leitung geht die Küche Station für Station durch. Bedingte Abschnitte erscheinen nur für die
                  Stationen, die an diesem Tag in Betrieb sind. Kühlschranktemperaturen werden mit einem Foto der
                  Anzeige protokolliert. Reinigungscheckliste nach Zonen. Die Leitung unterschreibt, und das
                  automatische PDF geht per E-Mail an die Zentrale und an die regionale EHS-Verantwortliche. Abgelegt im
                  Prüfordner für den nächsten Besuch der Lebensmittelkontrolle.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Immobilien · Einzug</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Hausverwaltung, Einzugsprotokoll</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  Hausverwaltung und Mieter gehen die Wohnung Raum für Raum durch. Jeder Raum ist ein bedingter
                  Abschnitt: Küche, Wohnzimmer, Schlafzimmer eins, Schlafzimmer zwei, Bad. Schadensfotos werden direkt
                  angehängt. Am Ende unterschreibt der Mieter auf dem Smartphone-Display. Beide Parteien haben das PDF
                  im Posteingang, noch bevor sie wieder im Auto sitzen. Das unterschriebene PDF ist das Einzugsprotokoll
                  für die Mietakte.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-testimonials" aria-labelledby="fmstr-cmp-testimonials-h2">
            <div class="fmstr-cmp-testimonials__container">
              <header class="fmstr-cmp-testimonials__header">
                <span class="fmstr-cmp-testimonials__eyebrow">Kundenstimmen</span>
                <h2 class="fmstr-cmp-testimonials__h2" id="fmstr-cmp-testimonials-h2">
                  Was Teams über Formester sagen
                </h2>
                <p class="fmstr-cmp-testimonials__sub">
                  Echte Bewertungen von G2, Trustpilot und Product Hunt. Die Kundenstimmen wurden aus dem Englischen
                  übersetzt.
                </p>
                <div class="fmstr-cmp-testimonials__agg" aria-label="Gesamtbewertungen">
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2">G2</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">4,7</span>
                    <span class="fmstr-cmp-testimonials__agg-src">G2 (11 Bewertungen)</span>
                  </span>
                  <span class="fmstr-cmp-testimonials__agg-divider"></span>
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp">★</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">4,7</span>
                    <span class="fmstr-cmp-testimonials__agg-src">Trustpilot (24 Bewertungen)</span>
                  </span>
                  <span class="fmstr-cmp-testimonials__agg-divider"></span>
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph">P</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">5,0</span>
                    <span class="fmstr-cmp-testimonials__agg-src">Product Hunt</span>
                  </span>
                </div>
              </header>
            </div>

            <div class="fmstr-cmp-testimonials__tracks">
              <!-- Row 1: scrolls left -->
              <div class="fmstr-cmp-testimonials__track">
                <div class="fmstr-cmp-testimonials__row">
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 von 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester vereint einige beeindruckende Technologien in einem einfach zu bedienenden Tool. Der
                      KI-Formular-Builder macht die Einrichtung zum Kinderspiel: Er hat 75 % meines Formulars erstellt,
                      die restlichen 25 % habe ich nachgebessert. Zusammen mit der Workflow-Automatisierung durch
                      KI-Agenten nach dem Absenden der Formulare ist das ein rundum gelungenes Paket.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verifizierte Trustpilot-Bewertung</div>
                        <div class="fmstr-cmp-testimonials__role">April 2026</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 von 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Schön und einfach zu bedienen. Die Vorlagen und die Funktion mit dem schwebenden Button samt
                      einfacher Anbindung an Google Sheets sind der Wahnsinn. Ich habe ein einfaches, schönes Formular
                      für meine Website gesucht, und zwar kostenlos.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Justin C.</div>
                        <div class="fmstr-cmp-testimonials__role">Online Private English Teacher</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 von 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Wir haben eine neue Plattform gesucht, um Quizze für unser Bildungsprogramm zu erstellen. Diese
                      hat uns nicht enttäuscht. Sie hat jede Menge Funktionen und ist einfach zu bedienen. Das
                      Unternehmen reagiert superschnell, wenn man Fragen hat oder Hilfe braucht.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Judy</div>
                        <div class="fmstr-cmp-testimonials__role">April 2026</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester vereint einige beeindruckende Technologien in einem einfach zu bedienenden Tool. Der
                      KI-Formular-Builder macht die Einrichtung zum Kinderspiel: Er hat 75 % meines Formulars erstellt,
                      die restlichen 25 % habe ich nachgebessert. Zusammen mit der Workflow-Automatisierung durch
                      KI-Agenten nach dem Absenden der Formulare ist das ein rundum gelungenes Paket.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verifizierte Trustpilot-Bewertung</div>
                        <div class="fmstr-cmp-testimonials__role">April 2026</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Schön und einfach zu bedienen. Die Vorlagen und die Funktion mit dem schwebenden Button samt
                      einfacher Anbindung an Google Sheets sind der Wahnsinn. Ich habe ein einfaches, schönes Formular
                      für meine Website gesucht, und zwar kostenlos.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Justin C.</div>
                        <div class="fmstr-cmp-testimonials__role">Online Private English Teacher</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Wir haben eine neue Plattform gesucht, um Quizze für unser Bildungsprogramm zu erstellen. Diese
                      hat uns nicht enttäuscht. Sie hat jede Menge Funktionen und ist einfach zu bedienen. Das
                      Unternehmen reagiert superschnell, wenn man Fragen hat oder Hilfe braucht.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Judy</div>
                        <div class="fmstr-cmp-testimonials__role">April 2026</div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>

              <!-- Row 2: scrolls right -->
              <div class="fmstr-cmp-testimonials__track">
                <div class="fmstr-cmp-testimonials__row fmstr-cmp-testimonials__row--reverse">
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 von 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester ist ein unglaublich professionelles Unternehmen. Man hilft mir sehr, und Probleme werden
                      schnell gelöst. Auf meine Anfrage hin wurden Funktionen in kurzer Zeit aktiviert und angepasst,
                      sodass ich mein Angebotsformular komplett an meine Bedürfnisse anpassen konnte.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--violet">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verifizierte Trustpilot-Bewertung</div>
                        <div class="fmstr-cmp-testimonials__role">Februar 2026</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="4,5 von 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester löst das Problem der komplizierten Datenerfassung mit einem schnellen Tool für
                      individuelle, automatisierte Formulare. Dank Drag-and-drop lassen sich Formulare ultraschnell
                      erstellen.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">G</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Guibril D.</div>
                        <div class="fmstr-cmp-testimonials__role">Engineer · Renewables &amp; Environment</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 von 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph"
                          >P</span
                        >Product Hunt</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Tolles Formular und immer guter Support. Einfach einzurichten, einfach zu teilen, und das Team
                      dahinter antwortet tatsächlich, wenn man etwas braucht.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">B</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Banghyun Joo</div>
                        <div class="fmstr-cmp-testimonials__role">Dunoit</div>
                      </div>
                    </div>
                  </article>

                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="4,5 von 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Wir können für unsere tägliche Arbeit ganz einfach viele Formulare erstellen. Sie lassen sich auch
                      ganz leicht auf einmal und sofort mit unseren Kunden teilen. Außerdem gibt es eine Funktion, die
                      erkennt, ob beim Ausfüllen eines Formulars Spam im Spiel ist.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">A</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Aashika S.</div>
                        <div class="fmstr-cmp-testimonials__role">Manager</div>
                      </div>
                    </div>
                  </article>

                  <!-- Trustpilot — Jan 28 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 von 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Toller Support und ein gutes Preis-Leistungs-Verhältnis. Das Team antwortet schnell, und das
                      Produkt hält genau, was es verspricht.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--pink">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verifizierte Trustpilot-Bewertung</div>
                        <div class="fmstr-cmp-testimonials__role">Januar 2026</div>
                      </div>
                    </div>
                  </article>

                  <!-- Duplicate set B for seamless loop -->
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester ist ein unglaublich professionelles Unternehmen. Man hilft mir sehr, und Probleme werden
                      schnell gelöst. Auf meine Anfrage hin wurden Funktionen in kurzer Zeit aktiviert und angepasst,
                      sodass ich mein Angebotsformular komplett an meine Bedürfnisse anpassen konnte.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--violet">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verifizierte Trustpilot-Bewertung</div>
                        <div class="fmstr-cmp-testimonials__role">Februar 2026</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester löst das Problem der komplizierten Datenerfassung mit einem schnellen Tool für
                      individuelle, automatisierte Formulare. Dank Drag-and-drop lassen sich Formulare ultraschnell
                      erstellen.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">G</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Guibril D.</div>
                        <div class="fmstr-cmp-testimonials__role">Engineer · Renewables &amp; Environment</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph"
                          >P</span
                        >Product Hunt</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Tolles Formular und immer guter Support. Einfach einzurichten, einfach zu teilen, und das Team
                      dahinter antwortet tatsächlich, wenn man etwas braucht.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">B</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Banghyun Joo</div>
                        <div class="fmstr-cmp-testimonials__role">Dunoit</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Wir können für unsere tägliche Arbeit ganz einfach viele Formulare erstellen. Sie lassen sich auch
                      ganz leicht auf einmal und sofort mit unseren Kunden teilen. Außerdem gibt es eine Funktion, die
                      erkennt, ob beim Ausfüllen eines Formulars Spam im Spiel ist.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">A</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Aashika S.</div>
                        <div class="fmstr-cmp-testimonials__role">Manager</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Toller Support und ein gutes Preis-Leistungs-Verhältnis. Das Team antwortet schnell, und das
                      Produkt hält genau, was es verspricht.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--pink">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verifizierte Trustpilot-Bewertung</div>
                        <div class="fmstr-cmp-testimonials__role">Januar 2026</div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-cta">
          <div class="fmstr-cmp-ifb-cta__grid" aria-hidden="true"></div>
          <div class="fmstr-cmp-ifb-cta__container">
            <span class="fmstr-cmp-ifb-cta__eyebrow"
              ><span class="fmstr-cmp-ifb-cta__eyebrow-dot"></span>OFFLINE-FÄHIG. FÜR IMMER KOSTENLOS.</span
            >
            <h2 class="fmstr-cmp-ifb-cta__h2">Schluss mit verlorenen Prüfdaten, wenn das Netz abbricht</h2>
            <p class="fmstr-cmp-ifb-cta__sub">
              Formester ist kostenlos zum Start. Erstellen Sie in fünf Minuten ein funktionierendes Prüfprotokoll,
              installieren Sie es auf dem Smartphone der prüfenden Person und nutzen Sie es noch heute offline.
            </p>
            <div class="fmstr-cmp-ifb-cta__ctas">
              <a href="https://app.formester.com/users/sign_up?locale=de" class="fmstr-cmp-ifb-cta__primary"
                >Kostenloses Prüfprotokoll erstellen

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
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-cta__secondary"
                >Über 40 Prüfprotokoll-Vorlagen ansehen</a
              >
            </div>
            <div class="fmstr-cmp-ifb-cta__stats">
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">100%</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Offline-fähig</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">Unbegrenzt</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Kostenlose Antworten</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">5 min</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">bis zum Live-Formular</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">40+</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Vorlagen</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-faq">
          <div class="fmstr-cmp-ifb-faq__container">
            <div class="fmstr-cmp-ifb-faq__header">
              <h2 class="fmstr-cmp-ifb-faq__h2">Häufige Fragen zum Prüfprotokoll</h2>
              <p class="fmstr-cmp-ifb-faq__sub">Offline-Verhalten, Fotos, Unterschriften, Prüfpfad und Aufbewahrung.</p>
            </div>
            <div class="fmstr-cmp-ifb-faq__list">
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Funktioniert das Prüfprotokoll, wenn es kein WLAN gibt?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Ja. Formester-Formulare laden einmal und laufen danach komplett offline auf Android, iOS, Tablets und
                  Laptops. Einreichungen warten auf dem Gerät und werden automatisch synchronisiert, sobald wieder eine
                  Verbindung besteht. Prüfende müssen dafür nichts drücken.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Wie werden Fotos offline behandelt?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Fotos werden über das Datei-Upload-Feld mit der Kamera des Geräts aufgenommen und bis zur
                  Synchronisierung auf dem Gerät gespeichert. Erlaubte Dateitypen und Größenlimits legt der Admin des
                  Formulars fest. Die Limits für die Dateigröße betragen 100 MB im Free-Tarif, 1 GB im Personal-Tarif
                  und 50 GB im Business-Tarif.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Wie sende ich Prüfberichte automatisch an Kunden?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Jede Einreichung kann automatisch ein PDF erzeugen und es beim Absenden per E-Mail an die ausfüllende
                  Person schicken. Fügen Sie das E-Mail-Feld Ihres Kunden hinzu, aktivieren Sie
                  <em>Kopie der Einreichung senden</em>, fertig. Jede Antwort lässt sich außerdem mit einem Klick im
                  Dashboard als PDF exportieren. Für einen Prüfbericht im eigenen Design gestalten Sie ihn einmal im
                  <a
                    :href="lp('/features/document-generation/')"
                    style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                    >PDF-Editor (Englisch)</a
                  >
                  und jede Einreichung befüllt ihn.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Können mehrere Prüfende auf derselben Baustelle zusammenarbeiten?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Ja. Teilen Sie den Link zum Formular oder den QR-Code mit allen Prüfenden im Team. Jede Einreichung
                  ist ein eigener Datensatz mit dem Namen der prüfenden Person und einem Zeitstempel. Der Business-Tarif
                  unterstützt bis zu 25 Teammitglieder mit Zusammenarbeit in Echtzeit beim Gestalten des Formulars.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Erfasst das Formular GPS-Koordinaten?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Sie können Felder für Standort, Adresse und Zeitstempel hinzufügen, um Ort und Zeit der Prüfung zu
                  erfassen. Jede Einreichung erhält außerdem automatisch einen Zeitstempel auf dem Server, was Ihnen
                  einen manipulationssicheren Prüfpfad gibt.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Kann ich eine E-Signatur der prüfenden Person und des Kunden verlangen?<span
                    class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Ja. Fügen Sie für jede Seite ein Unterschriftsfeld hinzu. Legen Sie beide als Pflichtfeld fest. Das
                  Bild der Unterschrift wird in den PDF-Export eingebettet und mit der Einreichung gespeichert.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Wie lange werden Einreichungen aufbewahrt?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Server-Logs werden 30 Tage gespeichert, Konto-Analysedaten 90 Tage, und Einreichungen bleiben so lange
                  erhalten, wie das Konto besteht. Beim Löschen des Kontos werden alle Daten vollständig und
                  unwiederbringlich gelöscht. Backups sind verschlüsselt und werden 90 Tage aufbewahrt.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Kann ich Prüfdaten als PDF exportieren?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Ja. PDF-Export mit einem Klick pro Einreichung, dazu ein automatisches PDF per E-Mail an die
                  Ausfüllenden beim Absenden. Außerdem ist ein CSV-Export aller Daten möglich.
                </div>
              </details>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-rel">
          <div class="fmstr-cmp-ifb-rel__container">
            <div class="fmstr-cmp-ifb-rel__header">
              <h2 class="fmstr-cmp-ifb-rel__h2">Verwandte Funktionen und Vorlagen</h2>
              <p class="fmstr-cmp-ifb-rel__sub">Mehr zu jeder Stufe des Prüf-Workflows.</p>
            </div>
            <div class="fmstr-cmp-ifb-rel__grid">
              <a :href="lp('/features/drag-and-drop-form-builder/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 9h6M9 13h6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Drag-and-drop-Formular-Builder (Englisch)</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Der komplette Editor mit allen Feldtypen.</p>
                </div></a
              >
              <a :href="lp('/ai-form-generator/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 2l3 6.6 7 .9-5 5 1.3 7-6.3-3.6-6.3 3.6 1.3-7-5-5 7-.9z" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">KI-Formular-Generator</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Prompt, Text oder PDF rein. Fertiges Formular raus.</p>
                </div></a
              >
              <a :href="lp('/features/offline-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M1 1l22 22M5 12.5a4 4 0 0 1 4-1.3M2.5 9a8 8 0 0 1 6.3-2.5" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Funktion Offline-Formulare</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">
                    Wie die Offline-first-Synchronisierung im Hintergrund funktioniert.
                  </p>
                </div></a
              >
              <a :href="lp('/features/file-upload-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="6" width="20" height="14" rx="2" />
                    <circle cx="12" cy="13" r="3.5" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Datei-Upload mit Kameraaufnahme</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Antippen, fotografieren, anhängen. Bis zu 100 MB im Free-Tarif.</p>
                </div></a
              >
              <a :href="lp('/features/conditional-logic/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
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
                  <h3 class="fmstr-cmp-ifb-rel__title">Bedingte Logik</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Abschnitte je nach Antwort ein- oder ausblenden.</p>
                </div></a
              >
              <a :href="lp('/features/electronic-signature/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 18l4-12 4 12 4-12 4 12" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Feld für die elektronische Unterschrift</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Prüfende Person und Kunde unterschreiben auf dem Smartphone.</p>
                </div></a
              >
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Prüfprotokoll-Vorlagen (Englisch)</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Über 40 fertige Prüfprotokoll-Vorlagen.</p>
                </div></a
              >
              <a :href="lp('/pricing/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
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
                  <h3 class="fmstr-cmp-ifb-rel__title">Preise und Tariflimits</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Free, Personal, Business, Enterprise.</p>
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
import TrustSeals from '@/components/v2/TrustSeals.vue'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/pruefprotokoll-app/'
const TITLE = 'Prüfprotokoll App: offline und kostenlos | Formester'
const DESCRIPTION =
  'Prüfprotokoll-App für unterwegs: Formulare laufen offline, erfassen Fotos, nutzen bedingte Logik und synchronisieren automatisch. Kostenlos, ohne Kreditkarte.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const c1_title = []
const c1_logos = []

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

const faqList = [
  {
    header: 'Funktioniert das Prüfprotokoll, wenn es kein WLAN gibt?',
    body: 'Ja. Formester-Formulare laden einmal und laufen danach komplett offline auf Android, iOS, Tablets und Laptops. Einreichungen warten auf dem Gerät und werden automatisch synchronisiert, sobald wieder eine Verbindung besteht. Prüfende müssen dafür nichts drücken.',
  },
  {
    header: 'Wie werden Fotos offline behandelt?',
    body: 'Fotos werden über das Datei-Upload-Feld mit der Kamera des Geräts aufgenommen und bis zur Synchronisierung auf dem Gerät gespeichert. Erlaubte Dateitypen und Größenlimits legt der Admin des Formulars fest. Die Limits für die Dateigröße betragen 100 MB im Free-Tarif, 1 GB im Personal-Tarif und 50 GB im Business-Tarif.',
  },
  {
    header: 'Wie sende ich Prüfberichte automatisch an Kunden?',
    body: 'Jede Einreichung kann automatisch ein PDF erzeugen und es beim Absenden per E-Mail an die ausfüllende Person schicken. Fügen Sie das E-Mail-Feld Ihres Kunden hinzu, aktivieren Sie Kopie der Einreichung senden, fertig. Jede Antwort lässt sich außerdem mit einem Klick im Dashboard als PDF exportieren. Für einen Prüfbericht im eigenen Design gestalten Sie ihn einmal im PDF-Editor und jede Einreichung befüllt ihn.',
  },
  {
    header: 'Können mehrere Prüfende auf derselben Baustelle zusammenarbeiten?',
    body: 'Ja. Teilen Sie den Link zum Formular oder den QR-Code mit allen Prüfenden im Team. Jede Einreichung ist ein eigener Datensatz mit dem Namen der prüfenden Person und einem Zeitstempel. Der Business-Tarif unterstützt bis zu 25 Teammitglieder mit Zusammenarbeit in Echtzeit beim Gestalten des Formulars.',
  },
  {
    header: 'Erfasst das Formular GPS-Koordinaten?',
    body: 'Sie können Felder für Standort, Adresse und Zeitstempel hinzufügen, um Ort und Zeit der Prüfung zu erfassen. Jede Einreichung erhält außerdem automatisch einen Zeitstempel auf dem Server, was Ihnen einen manipulationssicheren Prüfpfad gibt.',
  },
  {
    header: 'Kann ich eine E-Signatur der prüfenden Person und des Kunden verlangen?',
    body: 'Ja. Fügen Sie für jede Seite ein Unterschriftsfeld hinzu. Legen Sie beide als Pflichtfeld fest. Das Bild der Unterschrift wird in den PDF-Export eingebettet und mit der Einreichung gespeichert.',
  },
  {
    header: 'Wie lange werden Einreichungen aufbewahrt?',
    body: 'Server-Logs werden 30 Tage gespeichert, Konto-Analysedaten 90 Tage, und Einreichungen bleiben so lange erhalten, wie das Konto besteht. Beim Löschen des Kontos werden alle Daten vollständig und unwiederbringlich gelöscht. Backups sind verschlüsselt und werden 90 Tage aufbewahrt.',
  },
  {
    header: 'Kann ich Prüfdaten als PDF exportieren?',
    body: 'Ja. PDF-Export mit einem Klick pro Einreichung, dazu ein automatisches PDF per E-Mail an die Ausfüllenden beim Absenden. Außerdem ist ein CSV-Export aller Daten möglich.',
  },
]

const howToSteps = [
  {
    name: 'Mit Prompt, eingefügtem Text oder PDF starten',
    text: 'Geben Sie Ihre Prüfvorgabe in den KI-Formular-Builder ein, fügen Sie eine bestehende Checkliste aus Papier ein oder laden Sie das PDF vom letzten Jahr hoch. Formester erstellt die Struktur in weniger als einer Minute.',
  },
  {
    name: 'Foto- und Unterschriftsfelder hinzufügen',
    text: 'Fügen Sie für jeden Prüfpunkt, der einen Bildnachweis braucht, ein Datei-Upload-Feld mit Kameraaufnahme ein. Ergänzen Sie ein Unterschriftsfeld für die Freigabe.',
  },
  {
    name: 'Bedingte Logik einrichten',
    text: 'Öffnen Sie Logik. Blenden Sie den nächsten Abschnitt je nach Antwort ein oder aus. Wenn ein Prüfpunkt nicht bestanden wird, erscheinen ein Fotofeld, ein Dropdown für den Schweregrad und eine Frist.',
  },
  {
    name: 'Den Prüfpfad ergänzen',
    text: 'Fügen Sie ein Datum/Uhrzeit-Feld mit automatischer Befüllung, ein Feld für den Namen der prüfenden Person und ein Standortfeld für GPS-Koordinaten ein. Ergänzen Sie eine Willkommens- und eine Dankesseite mit automatischer PDF-Rücksendung.',
  },
  {
    name: 'Veröffentlichen und per QR-Code teilen',
    text: 'Klicken Sie auf Veröffentlichen. Laden Sie den QR-Code als JPEG, SVG oder PNG herunter. Prüfende scannen ihn, installieren die App und arbeiten den ganzen Tag offline.',
  },
]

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
        'Prüfprotokoll App, Prüfprotokoll erstellen, Prüfprotokoll Vorlage, digitales Prüfprotokoll, Checkliste App offline',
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
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      headline: TITLE,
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
        { '@type': 'ListItem', position: 2, name: 'Prüfprotokoll-App', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Formester Prüfprotokoll-App',
      inLanguage: 'de',
      description:
        'Prüfprotokolle, die auf Android, iOS, Tablets und Laptops komplett offline funktionieren. Fotoaufnahme mit der Kamera, bedingte Logik, GPS, E-Signaturen und automatische Synchronisierung bei Verbindung.',
      publisher: {
        '@type': 'Organization',
        name: 'Formester',
        url: 'https://formester.com/',
        logo: { '@type': 'ImageObject', url: 'https://formester.com/logo.png' },
      },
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
        ratingCount: '11',
        ratingValue: '4.7',
      },
      operatingSystem: 'Web, iOS, Android',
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
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto`,
      name: 'So erstellen Sie ein offlinefähiges Prüfprotokoll',
      inLanguage: 'de',
      totalTime: 'PT5M',
      step: howToSteps.map((step, i) => ({ '@type': 'HowToStep', position: i + 1, ...step })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/inspection-form-builder.css"></style>
