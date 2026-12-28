<template>
  <div>
    <HeroV2
      layout="split"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Unbegrenzt viele Formulare und Antworten im Free-Tarif"
      :mockupHtml="heroMockupHtml"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="badgesTitle" class="page-component-item" />

    <CardGrid
      id="why-switch"
      eyebrow="Grenzen von Google Forms"
      columns="3"
      :title="whyTitle"
      :description="whyDescription"
      :cards="whyCards"
      class="page-component-item"
    />

    <section id="which-one" class="gfa-pick page-component-item">
      <div class="gfa-inner">
        <SectionHeader
          eyebrow="Welches passt?"
          :title="pickTitle"
          description="Google Forms ist kostenlos, einfach und in Google Workspace eingebaut. Formester ist ebenfalls kostenlos zum Start, also hängt die Wahl davon ab, was Ihr Formular leisten muss."
        />
        <div class="gfa-pick__grid">
          <div
            v-for="card in pickCards"
            :key="card.title"
            class="gfa-pick__card"
            :class="{ 'gfa-pick__card--us': card.us }"
          >
            <h3 class="gfa-pick__title">{{ card.title }}</h3>
            <ul class="gfa-pick__list">
              <li v-for="point in card.points" :key="point">{{ point }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="compare" class="gfa-compare page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Im Vergleich"
          :title="compareTitle"
          description="Die Formester-Preise gelten pro Monat bei jährlicher Abrechnung. Alle Preise sind in US-Dollar."
        />
        <table class="gfa-table">
          <thead>
            <tr>
              <th scope="col"><span class="gfa-sr">Funktion</span></th>
              <th scope="col" class="gfa-us">Formester</th>
              <th scope="col">Google Forms</th>
            </tr>
          </thead>
          <tbody v-for="group in compareGroups" :key="group.title">
            <tr class="gfa-table__group">
              <th colspan="3" scope="rowgroup">{{ group.title }}</th>
            </tr>
            <tr v-for="row in group.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td data-label="Formester" class="gfa-us">{{ row.us }}</td>
              <td data-label="Google Forms">{{ row.google }}</td>
            </tr>
          </tbody>
        </table>
        <p class="gfa-footnote">
          Die Angaben zu Google Forms stammen aus den Hilfeseiten von Google zu Fragetypen, Abschnitten und Freigabe.
          Sie möchten mehr Tools vergleichen? Lesen Sie
          <NuxtLink :to="lp('/blog/top-google-forms-alternatives/')"
            >die besten Google-Forms-Alternativen im Vergleich (Englisch)</NuxtLink
          >.
        </p>
      </div>
    </section>

    <section id="switch" class="gfa-switch page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Wechseln"
          :title="switchTitle"
          description="Sie müssen Ihre Formulare nicht von Hand neu aufbauen. Der Import liest sie aus Ihrem Google-Konto, sie müssen also nicht öffentlich sein, und er steht in jedem Tarif zur Verfügung."
        />
        <ol class="gfa-steps">
          <li class="gfa-step">
            <h3 class="gfa-step__title">Den Import öffnen</h3>
            <p>
              Klicken Sie in Ihrem Formester-Dashboard auf <strong>Create new</strong>, dann auf
              <strong>Import Form</strong> und wählen Sie <strong>Google Forms</strong>. Sie haben schon ein Konto?
              <a :href="importUrl">Direkt zum Import</a>.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Formulare auswählen</h3>
            <p>
              Klicken Sie auf <strong>Connect Your Google Account</strong>, melden Sie sich an und wählen Sie im
              Dateiauswahlfenster von Google ein oder mehrere Formulare aus. Formester kann nur die Formulare lesen, die
              Sie auswählen, und importiert alle auf einmal.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Das importierte Formular prüfen</h3>
            <p>
              Jedes Formular öffnet sich im Formester-Builder mit seinen Fragen, Pflichtantworten, Abschnitten, Sprüngen
              zwischen Abschnitten, Bildern, YouTube-Videos und der Quiz-Bewertung für Auswahlfragen. Damit die Sprünge
              funktionieren, brauchen Sie den Personal-Tarif. Lesen Sie das Formular einmal durch, bevor Sie es teilen.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Ergänzen, was Google Forms nicht konnte</h3>
            <p>
              Fügen Sie ein <NuxtLink :to="lp('/features/online-payments/')">Zahlungsfeld</NuxtLink> oder Regeln hinzu,
              die Fragen ein- oder ausblenden (beides Free), oder aktivieren Sie die E-Mail-Verifizierung (Personal).
              Teilen Sie dann den neuen Link oder betten Sie das Formular auf Ihrer Website ein. Wenn Ihr Team noch mit
              einer Tabelle arbeitet,
              <NuxtLink :to="lp('/integrations/google-sheets/')">verbinden Sie Google Sheets</NuxtLink>, und neue
              Antworten landen weiterhin dort.
            </p>
          </li>
        </ol>
        <div class="gfa-switch__cta">
          <FButton variant="primary" size="lg" :href="importSignUpUrl">Google Forms kostenlos importieren</FButton>
        </div>
      </div>
    </section>

    <section id="after-submit" class="gfa-after page-component-item">
      <div class="gfa-inner gfa-after__grid">
        <div class="gfa-after__copy">
          <SectionHeader
            eyebrow="Nach dem Absenden"
            :title="afterTitle"
            align="left"
            description="In Google Forms wartet eine Antwort im Tab „Zusammenfassung“ oder in einem Sheet, bis jemand reagiert. Formester kann den nächsten Schritt für Sie auslösen."
          />
          <ul class="gfa-after__list">
            <li>Senden Sie jeder befragten Person eine individuelle Bestätigungs-E-Mail, schon im Free-Tarif.</li>
            <li>
              Senden Sie jede Antwort per E-Mail an eine genehmigende Person, und deren Entscheidung bestimmt, welche
              Folgeaktion als Nächstes startet.
              <NuxtLink :to="lp('/features/workflows/')">Workflows</NuxtLink> laufen in jedem Tarif und versenden
              E-Mails über das E-Mail-Konto, das Sie verbinden.
            </li>
            <li>
              Machen Sie aus jeder Antwort ein
              <NuxtLink :to="lp('/features/document-generation/')">PDF in Ihrem eigenen Layout</NuxtLink>, zum Beispiel
              eine Bestellübersicht oder ein unterschriebenes Aufnahmeformular. Das gehört zum Business-Tarif, 45
              $/Monat bei jährlicher Abrechnung.
            </li>
            <li>
              Senden Sie Antworten an Google Sheets, Slack, Notion oder Zapier oder per Webhook an Ihr eigenes System.
            </li>
          </ul>
        </div>
        <div
          class="gfa-mail"
          role="img"
          aria-label="Beispiel einer Freigabe-E-Mail: Maya Torres hat sich für einen Workshop angemeldet, und die genehmigende Person kann auf Genehmigen oder Ablehnen klicken."
        >
          <p class="gfa-mail__subject">Workshop-Anmeldung von Maya genehmigen?</p>
          <p class="gfa-mail__to">An: workshops@example.com</p>
          <dl class="gfa-mail__answers">
            <div>
              <dt>Vollständiger Name</dt>
              <dd>Maya Torres</dd>
            </div>
            <div>
              <dt>Termin</dt>
              <dd>Samstagvormittag</dd>
            </div>
            <div>
              <dt>Workshop-Gebühr</dt>
              <dd>40,00 $</dd>
            </div>
          </dl>
          <span class="gfa-mail__btn">Genehmigen</span>
          <span class="gfa-mail__btn gfa-mail__btn--reject">Ablehnen</span>
        </div>
      </div>
    </section>

    <CardGrid
      eyebrow="Erweiterte Felder"
      :title="fieldsTitle"
      description="Google Forms hat 12 Fragetypen. Formester deckt die alltäglichen ebenfalls ab und bietet zusätzlich Felder wie diese."
      :cards="fieldCards"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <FaqSection
      :title="faqTitle"
      description="Fragen, die Menschen vor dem Wechsel von Google Forms stellen."
      :faqList="faqList"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/google-forms-alternative/'
const META_TITLE = 'Google Forms Alternative kostenlos mit Zahlungen | Formester'
const META_DESCRIPTION =
  'Alternative zu Google Forms: Zahlungen und Unterschriften im Formular, Antworten zur Freigabe senden, Google Formulare importieren. Free-Tarif ohne Limit.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const signUpUrl = 'https://app.formester.com/users/sign_up?locale=de'
const IMPORT_PATH = '/forms/create/import/google-forms'
const importUrl = `https://app.formester.com${IMPORT_PATH}`
// New visitors sign up first; `next` then opens the importer. The plain import URL sends them to sign-in instead.
const importSignUpUrl = `${signUpUrl}&next=${IMPORT_PATH}`

const heroTitle = [
  { id: 1, text: 'Die kostenlose Google Forms Alternative mit ', highlight: false },
  { id: 2, text: 'Zahlungen, Unterschriften und Freigaben', highlight: true },
]
const heroDescription =
  'Nehmen Sie Zahlungen an und holen Sie Unterschriften direkt im Formular ein, dann senden Sie jede Antwort zur Freigabe an eine zuständige Person. Ihre vorhandenen Google Formulare können Sie importieren.'
const heroButtons = [
  { id: 1, link: signUpUrl, text: 'Kostenlos starten', type: 'Primary', showArrow: true },
  { id: 2, link: importSignUpUrl, text: 'Google Forms importieren', type: 'Secondary' },
]
// Drawn to match how each product renders a published form, so the colors, radii and fonts below are theirs.
const heroMockupHtml = `
<div class='gfa-hero' role='img' aria-label='Dasselbe Workshop-Anmeldeformular in Google Forms und in Formester. Die Formester-Version erfasst zusätzlich eine Unterschrift und eine Zahlung von 40 $.'>
  <div class='gfa-hero__col gfa-hero__col--google'>
    <span class='gfa-hero__tag'>Google Forms</span>
    <div class='gfa-g'>
      <div class='gfa-g__card gfa-g__card--head'>
        <p class='gfa-g__title'>Workshop-Anmeldung</p>
        <p class='gfa-g__note'>* Pflichtfrage</p>
      </div>
      <div class='gfa-g__card'>
        <p class='gfa-g__q'>Vollständiger Name <i>*</i></p>
        <p class='gfa-g__line'>Ihre Antwort</p>
      </div>
      <div class='gfa-g__card'>
        <p class='gfa-g__q'>Welcher Termin? <i>*</i></p>
        <p class='gfa-g__radio'>Samstagvormittag</p>
        <p class='gfa-g__radio'>Sonntagvormittag</p>
      </div>
      <div class='gfa-g__foot'><span class='gfa-g__submit'>Senden</span><span class='gfa-g__clear'>Formular löschen</span></div>
    </div>
  </div>
  <div class='gfa-hero__col gfa-hero__col--formester'>
    <span class='gfa-hero__tag gfa-hero__tag--us'>Formester</span>
    <div class='gfa-f'>
      <p class='gfa-f__title'>Workshop-Anmeldung</p>
      <p class='gfa-f__label'>Vollständiger Name <i>*</i></p>
      <p class='gfa-f__input'>Maya Torres</p>
      <p class='gfa-f__label'>Welcher Termin? <i>*</i></p>
      <p class='gfa-f__radio gfa-f__radio--on'>Samstagvormittag</p>
      <p class='gfa-f__radio'>Sonntagvormittag</p>
      <p class='gfa-f__label'>Unterschrift <i>*</i></p>
      <p class='gfa-f__sign'></p>
      <p class='gfa-f__label'>Workshop-Gebühr</p>
      <div class='gfa-f__pay'><p class='gfa-f__input'>USD</p><p class='gfa-f__input'>40</p></div>
      <span class='gfa-f__submit'>Bezahlen und anmelden</span>
    </div>
  </div>
</div>`

const badgesTitle = [{ id: 1, text: 'Bewertet von Formester-Nutzern', highlight: false }]

const whyTitle = [
  { text: 'Warum eine ', highlight: false },
  { text: 'Google Forms Alternative suchen?', highlight: true },
]
const whyDescription =
  'Google Forms eignet sich gut für einfache, interne Formulare. Diese Grenzen zeigen sich, wenn Kundschaft, Bewerbende oder Eltern Ihr Formular ausfüllen.'
const whyCards = [
  {
    title: 'Datei-Uploads erfordern eine Google-Anmeldung',
    body: 'Fügen Sie einem Google Formular eine Datei-Upload-Frage hinzu, müssen sich die Teilnehmenden in einem Google-Konto anmelden, um sie zu beantworten. Ein öffentliches Formester-Formular kann jeder öffnen und Dateien anhängen, ohne ein Konto zu haben.',
    link: lp('/features/file-upload-forms/'),
    linkText: 'Formulare mit Datei-Upload',
  },
  {
    title: 'Es kann keine Zahlung annehmen',
    body: 'Für Bestellungen und kostenpflichtige Veranstaltungen brauchen Sie ein Add-on oder einen separaten Zahlungslink. Formester bietet Stripe-, PayPal- und Authorize.net-Felder schon im Free-Tarif.',
    link: lp('/features/online-payments/'),
    linkText: 'Online-Zahlungen',
  },
  {
    title: 'Es gibt keine Unterschriftsfrage',
    body: 'Man kann nur seinen Namen eintippen oder eine unterschriebene Datei hochladen. Formester hat im Free-Tarif ein Unterschriftsfeld, sodass man mit der Maus oder dem Finger unterschreibt.',
    link: lp('/features/electronic-signature/'),
    linkText: 'E-Signaturen',
  },
  {
    title: 'Die Logik springt nur zwischen Abschnitten',
    body: 'Google Forms kann Personen anhand einer Antwort zu einem anderen Abschnitt schicken. Formester bietet erweiterte bedingte Logik: Kombinieren Sie mehrere Antworten, um Fragen einzublenden, zu Pflichtfragen zu machen, Seiten zu überspringen oder eine Summe zu ändern. Sie startet im Personal-Tarif.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Bedingte Logik',
  },
  {
    title: 'Es gibt keinen Freigabeschritt',
    body: 'Google Forms kann Sie per E-Mail über eine neue Antwort informieren, der Rest bleibt Ihnen überlassen. Formester kann sie an eine genehmigende Person senden und für jede Entscheidung eine andere Folgeaktion auslösen.',
    link: lp('/features/workflows/'),
    linkText: 'Workflows',
  },
  {
    title: 'Beim Design ist wenig möglich',
    body: 'In Google Forms ändern Sie Farben, Schriften und das Kopfbild. Formester bietet zusätzlich fertige Designs, Ihr Logo, Seitenlayouts und Kontrolle über Abstände, Rahmen und Buttons. Business ergänzt eigenes CSS und Ihre eigene Domain.',
    link: lp('/features/branding-kit/'),
    linkText: 'Branding-Kit',
  },
]

const pickTitle = [
  { text: 'Google Forms oder ', highlight: false },
  { text: 'Formester?', highlight: true },
]
const pickCards = [
  {
    title: 'Google Forms bleibt die richtige Wahl, wenn',
    points: [
      'Ihre Formulare intern sind und sich ohnehin alle bei Google Workspace anmelden.',
      'Sie Quiz in Google Classroom durchführen.',
      'Sie Antworten ohne Einrichtung und ohne zusätzliches Konto in einem Google Sheet haben möchten.',
    ],
  },
  {
    title: 'Formester passt besser, wenn',
    us: true,
    points: [
      'Menschen außerhalb Ihrer Organisation Ihre Formulare ausfüllen, Dateien hochladen oder bezahlen.',
      'sich Fragen je nach früheren Antworten ändern sollen.',
      'jede Antwort eine E-Mail senden, eine Freigabe starten oder ein PDF erstellen soll.',
      'Sie mehr Kontrolle über das Design wollen als Farben, Schriften und ein Kopfbild.',
    ],
  },
]

// Formester plan facts: constants/plan.js and formester.com/pricing (December 2026).
// Google Forms facts: Google's Docs Editors Help pages (December 2026); cells saying Google Forms has no
// built-in signature question, approval step or custom domain come from the product's question types and links.
// See Drive formester-marketing/google-forms-alternative/capability-audit.md.
const compareTitle = [
  { text: 'Formester vs ', highlight: false },
  { text: 'Google Forms', highlight: true },
]
const compareGroups = [
  {
    title: 'Wo Formester mehr kann',
    rows: [
      {
        label: 'Zahlungen',
        us: 'Stripe-, PayPal- und Authorize.net-Felder, Free',
        google: 'Nur über Add-ons von Drittanbietern',
      },
      { label: 'Unterschriften', us: 'Unterschriftsfeld, Free', google: 'Keine Unterschriftsfrage' },
      {
        label: 'Freigaben',
        us: 'In jedem Tarif. Free enthält 100 Workflow-Ausführungen pro Monat',
        google: 'Kein Freigabeschritt',
      },
      {
        label: 'Datei-Uploads',
        us: 'Keine Anmeldung bei öffentlichen Formularen',
        google: 'Das ganze Formular verlangt eine Google-Anmeldung',
      },
      {
        label: 'Bedingte Logik',
        us: 'Fragen ein- oder ausblenden, Free. Zu Pflichtfragen machen, Seiten überspringen und Summen ändern: Personal, 12 $/Monat',
        google: 'Zu einem Abschnitt springen, abhängig von einer Antwort',
      },
      { label: 'Berechnungen', us: 'Berechnungsfeld, Free', google: 'Nicht verfügbar' },
      {
        label: 'Formulardesign',
        us: 'Designs, Logo, Seitenlayouts, Schriften, Farben, Abstände und Rahmen',
        google: 'Farben, Schriften und ein Kopfbild',
      },
      {
        label: 'E-Mail-Adresse der Befragten verifizieren',
        us: 'Ein Code an jedes Postfach. Personal, 12 $/Monat',
        google: 'Erfordert eine Google-Anmeldung',
      },
      {
        label: 'PDF jeder Antwort',
        us: 'Automatisch, in Ihrem Layout. Business, 45 $/Monat',
        google: 'Selbst drucken',
      },
      { label: 'Eigene Domain', us: 'Business, 45 $/Monat', google: 'Nur Google-Links' },
    ],
  },
  {
    title: 'Ungefähr gleich',
    rows: [
      { label: 'Startpreis', us: '0 $', google: '0 $ für private Nutzung' },
      {
        label: 'Quiz',
        us: 'Automatische Bewertung und sofortiges Feedback, Free',
        google: 'Lösungsschlüssel, Punkte und Feedback',
      },
      {
        label: 'Zu einem Datum oder nach einer Anzahl von Antworten schließen',
        us: 'Enthalten',
        google: 'Enthalten',
      },
    ],
  },
  {
    title: 'Wo Google Forms kostenlos mehr bietet',
    rows: [
      {
        label: 'Speicher für Uploads',
        us: '100 MB insgesamt im Free-Tarif',
        google: 'Standardmäßig 1 GB pro Formular, in Ihrem Google Drive',
      },
      {
        label: 'Halb ausgefüllte Antwort speichern',
        us: 'Business, 45 $/Monat',
        google: 'Bei Anmeldung 30 Tage gespeichert',
      },
      {
        label: 'Eine Kopie der Antworten per E-Mail an die Befragten senden',
        us: 'Personal, 12 $/Monat',
        google: 'Enthalten',
      },
      { label: 'Ein Formular gemeinsam mit dem Team bearbeiten', us: 'Business, 45 $/Monat', google: 'Enthalten' },
      {
        label: 'Google Sheets',
        us: '1 verbundenes Sheet im Free-Tarif, unbegrenzt im Personal-Tarif',
        google: 'Eingebaut',
      },
    ],
  },
]
const switchTitle = [
  { text: 'So wechseln Sie von ', highlight: false },
  { text: 'Google Forms', highlight: true },
]
const afterTitle = [
  { text: 'Was passiert, ', highlight: false },
  { text: 'nachdem jemand abgesendet hat', highlight: true },
]

const fieldsTitle = [
  { text: 'Felder, die Sie ', highlight: false },
  { text: 'in Google Forms nicht finden', highlight: true },
]
// Field list and limits: formester-app app/javascript/components/builder/form-initials.json.
const fieldCards = [
  {
    tag: 'Free-Tarif',
    title: 'Wiederholungsfeld',
    body: 'Die Teilnehmenden fügen für jedes Kind, jeden Gast oder jede frühere Stelle eine weitere Zeile hinzu, sodass Sie nicht schätzen müssen, wie viele Sie zulassen.',
  },
  {
    tag: 'Free-Tarif',
    title: 'Matrix mit gemischten Spalten',
    body: 'Raster in Google Forms nehmen pro Zeile ein oder mehrere Häkchen an. Hier kann jede Spalte auch Text, eine Zahl oder ein Dropdown sein.',
  },
  {
    tag: 'Free-Tarif',
    title: 'Automatische eindeutige ID',
    body: 'Geben Sie jeder Antwort eine eigene Nummer mit einem Präfix Ihrer Wahl, für Rechnungen, Tickets oder Bewerbungen.',
    link: lp('/features/auto-unique-id/'),
    linkText: 'Automatische eindeutige ID ansehen',
  },
  {
    tag: 'Free-Tarif',
    title: 'Berechnung',
    body: 'Addieren Sie Preise, Punkte oder Mengen, während die Teilnehmenden das Formular ausfüllen.',
    link: lp('/features/calculating-fields/'),
    linkText: 'Berechnungen ansehen',
  },
  {
    tag: 'Free-Tarif',
    title: 'Produktkatalog',
    body: 'Zeigen Sie Produkte mit Preisen, Optionen und Mengen und nehmen Sie die Bestellung in einem Formular entgegen.',
    link: lp('/features/product-order-form/'),
    linkText: 'Bestellformulare ansehen',
  },
  {
    tag: 'Business-Tarif',
    title: 'Terminplaner',
    body: 'Lassen Sie Teilnehmende einen freien Termin wählen und direkt im Formular buchen.',
    link: lp('/features/appointment-scheduler/'),
    linkText: 'Den Terminplaner ansehen',
  },
  {
    tag: 'Free-Tarif',
    title: 'Rangfolge',
    body: 'Die Teilnehmenden ziehen Optionen in die richtige Reihenfolge, sodass Sie erfahren, was ihnen am wichtigsten ist.',
  },
  {
    tag: 'Free-Tarif',
    title: 'Standort',
    body: 'Erfassen Sie per GPS des Smartphones, wo sich jemand befindet, für Besichtigungen, Inspektionen und Lieferungen.',
  },
  {
    tag: 'Free-Tarif',
    title: 'Antwortübersicht',
    body: 'Zeigen Sie den Teilnehmenden vor dem Absenden alle ihre Antworten, damit sie Fehler vorher korrigieren können.',
  },
]

const testimonialsHeading = [
  { text: 'Das sagen die Nutzer ', highlight: false },
  { text: 'über Formester', highlight: true },
]
// Verbatim excerpts. Trustpilot (trustpilot.com/review/formester.com) read 11 Dec 2026, G2 (g2.com/products/formester/reviews) read 13 Oct 2026.
const testimonials = [
  {
    id: 1,
    name: 'Ye Qi Lai',
    position: 'Singapore (Trustpilot review)',
    comment:
      'Formester hat alles, was ich mir von einem Formular-Generator wünsche. … Formester ist definitiv eine brauchbare Alternative zu Google Forms.',
  },
  {
    id: 2,
    name: 'Heléne Jordaan',
    position: 'Trustpilot review',
    comment:
      'Der Free-Tarif ist der beste unter allen Optionen, die ich verglichen habe. Auch die KI ist sehr hilfreich.',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'Die Seite mit den Einreichungen ist übersichtlich als Tabelle der Einträge aufgebaut … Die PDF- und E-Mail-Optionen sind solide und einfach zu bedienen.',
  },
  {
    id: 4,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Der Support ist erstklassig. Man antwortet schnell auf jede Frage und hilft auch bei technischen Fragen und der Fehlersuche.',
  },
]

const faqTitle = 'Häufig gestellte Fragen'
// The visible FAQ and the FAQPage JSON-LD both read from this list, so they always match.
const faqList = [
  {
    id: 1,
    header: 'Gibt es eine bessere Option als Google Forms?',
    body: 'Das hängt von der Aufgabe ab. Für schnelle interne Formulare und Quiz in Google Classroom funktioniert Google Forms gut und kostet nichts. Wenn Sie Zahlungen, Datei-Uploads ohne Google-Anmeldung, erweiterte bedingte Logik oder nach jeder Antwort eine Freigabe oder ein PDF brauchen, passt Formester besser, und sein Free-Tarif deckt Zahlungen und Uploads bereits ab.',
  },
  {
    id: 2,
    header: 'Gibt es eine kostenlose Google Forms Alternative mit unbegrenzten Antworten?',
    body: 'Ja. Der Free-Tarif von Formester enthält unbegrenzt viele Formulare und Antworten, dazu Zahlungen über Stripe, PayPal und Authorize.net, Datei-Uploads, die automatische Quiz-Bewertung und die Abbruchanalyse. Kostenlose Formulare zeigen ein kleines Badge „Erstellt mit Formester“, das Sie im Personal-Tarif für 12 $/Monat bei jährlicher Abrechnung (13 $ bei monatlicher Zahlung) entfernen können.',
  },
  {
    id: 3,
    header: 'Kann ich meine Google Formulare in Formester importieren?',
    body: 'Ja, in jedem Tarif. Klicken Sie auf Create new, dann auf Import Form, wählen Sie Google Forms, verbinden Sie Ihr Google-Konto und wählen Sie die Formulare im Dateiauswahlfenster von Google aus. Formester baut die Fragen, Abschnitte, Sprünge zwischen Abschnitten, Bilder, YouTube-Videos und die Quiz-Bewertung für Auswahlfragen nach. Abschnittssprünge sind erweiterte bedingte Logik und funktionieren deshalb erst im Personal-Tarif. Ihre bisherigen Antworten bleiben in Google Forms und Google Sheets.',
  },
  {
    id: 4,
    header: 'Brauchen Befragte ein Google-Konto, um ein Formester-Formular auszufüllen?',
    body: 'Nein. Jeder, der den Link zu einem öffentlichen Formular hat, kann alle Fragen beantworten, auch Datei-Uploads, ohne sich anzumelden. In Google Forms verlangen Datei-Upload-Fragen, „Auf 1 Antwort beschränken“ und die verifizierte E-Mail-Erfassung alle eine Google-Anmeldung. Wenn Sie bestätigen müssen, wer antwortet, sendet die E-Mail-Verifizierung von Formester im Personal-Tarif einen Code an das Postfach der befragten Person.',
  },
  {
    id: 5,
    header: 'Kann ich Antworten weiterhin an Google Sheets senden?',
    body: 'Ja. Verbinden Sie ein Google Sheet, und neue Antworten werden beim Eingang hinzugefügt. Der Free-Tarif enthält ein verbundenes Sheet, Personal und Business heben dieses Limit auf.',
  },
  {
    id: 6,
    header: 'Ist Formester sicher, und wo werden meine Daten gespeichert?',
    body: 'Formester wird auf AWS gehostet, verschlüsselt Daten bei der Übertragung mit TLS und speichert Daten in den USA. Wir erfüllen die DSGVO. Jeder Tarif enthält Spam-Schutz mit reCAPTCHA und Cloudflare Turnstile, und die kostenpflichtigen Tarife ergänzen einen KI-Spam-Filter.',
  },
]

const ctaValue = {
  description:
    'Starten Sie kostenlos mit unbegrenzten Formularen und Antworten und nehmen Sie Ihre Google Formulare mit.',
  title: [{ id: 1, text: 'Bereit, Google Forms hinter sich zu lassen?', highlight: false }],
  buttons: [{ id: 1, link: signUpUrl, text: 'Kostenlos starten', type: 'Primary' }],
}

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'Google Forms Alternative',
        'Alternative zu Google Forms',
        'Google Formulare Alternative',
        'kostenlose Google Forms Alternative',
        'Google Forms DSGVO',
        'besser als Google Forms',
      ],
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        '@type': 'WebPage',
        url: PAGE_URL,
        name: META_TITLE,
        description: META_DESCRIPTION,
        inLanguage: 'de',
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        dateModified: '2026-12-11',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
          { '@type': 'ListItem', position: 2, name: 'Vergleiche', item: 'https://formester.com/vs/' },
          { '@type': 'ListItem', position: 3, name: 'Google Forms Alternative', item: PAGE_URL },
        ],
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: faqList.map((faq) => ({
          '@type': 'Question',
          name: faq.header,
          acceptedAnswer: { '@type': 'Answer', text: faq.body },
        })),
      },
    ],
  },
])
</script>

<style scoped src="../assets/css/pages/google-forms-alternative.css"></style>

<style src="../assets/css/pages/google-forms-alternative.global.css"></style>
