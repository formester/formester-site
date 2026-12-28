<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Unbegrenzt viele Formulare und Antworten in jedem Tarif · PDF-Dokumente im Business-Tarif, ab 45 $ pro Monat"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#eff8ff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals :label="`Von über ${TEAM_COUNT} Teams weltweit genutzt`" showTrustBadges class="page-component-item" />

    <section id="pricing" class="fsa-pricing page-component-item">
      <div class="fsa-pricing__inner">
        <SectionHeader eyebrow="Preise" :title="pricingTitle" :description="pricingDescription" />
        <table class="fsa-table">
          <thead>
            <tr>
              <th scope="col"><span class="fsa-sr">Tarifdetail</span></th>
              <th v-for="col in pricingCols" :key="col.key" scope="col" :class="{ 'fsa-us': col.us }">
                <span class="fsa-brand">{{ col.brand }}</span>
                {{ col.plan }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in pricingRows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td
                v-for="(col, i) in pricingCols"
                :key="col.key"
                :data-label="`${col.brand} ${col.plan}`"
                :class="{ 'fsa-us': col.us }"
              >
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
        <p class="fsa-pricing__note">
          Der Wechsel von Formstack Suite zu Formester Business spart zum Listenpreis 2.460 $ im Jahr (3.000 $ statt 540
          $, jährlich abgerechnet). Aktuelle Tarife finden Sie unter
          <NuxtLink :to="lp('/pricing/')">Formester Preise</NuxtLink>. Alle Preise sind in US-Dollar.
        </p>
      </div>
    </section>

    <CardGrid
      id="why-switch"
      eyebrow="Warum Teams wechseln"
      description="Hier unterscheiden sich die Tarifgrenzen von Formstack am stärksten von denen bei Formester."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="whyTitle"
      :cards="whyCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="documents"
      eyebrow="Dokumente"
      :title="docsTitle"
      :description="docsDescription"
      :rows="docsRows"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Formstack Documents im Vergleich mit Formester"
      description="Was nötig ist, um aus jeder Formular-Einreichung ein PDF zu erstellen, auf beiden Plattformen."
      colUs="Formester"
      colThem="Formstack Documents"
      background="var(--gray-25, #fcfcfd)"
      :title="docsCompareTitle"
      :rows="docsCompareRows"
      class="page-component-item"
    />

    <CardGrid
      id="features"
      eyebrow="Funktionen"
      description="Die Formular-Funktionen, die Teams täglich nutzen, mit dem Formester-Tarif, der sie enthält."
      columns="3"
      :title="featuresTitle"
      :cards="featureCards"
      class="page-component-item"
    />

    <StickyStepsSection
      id="switch"
      badge="Wechseln"
      heading="Formstack-Formulare in wenigen Minuten übernehmen"
      description="Sie müssen Ihre Formulare nicht von Hand neu aufbauen. Formester liest sie aus Formstack aus und erstellt Fragen, Seiten und Logik neu."
      :buttons="switchButtons"
      :steps="switchSteps"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Weitere Vergleiche"
      description="Sie vergleichen noch? Diese Ratgeber behandeln Formstack und seine Konkurrenten."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="relatedTitle"
      :cards="relatedCards"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Holen Sie Ihre Formstack-Formulare kostenlos zu Formester"
      description="Importieren Sie ein Formular aus Formstack, prüfen Sie es und teilen Sie den neuen Link. PDF-Dokumente ergänzen Sie, wenn Sie sie brauchen."
      :buttons="ctaButtons"
      trustText="PDF-Dokumente im Business-Tarif, ab 45 $ pro Monat bei jährlicher Zahlung"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.de'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const PAGE_URL = 'https://formester.com/de/formstack-alternative/'
const META_TITLE = 'Formstack Alternative: Formulare und PDFs | Formester'
const META_DESCRIPTION =
  'Formstack Alternative mit Formularen, Freigaben und automatisch befüllten PDFs in einem Tarif. Kostenlos starten, Business 45 $ im Monat, Formstack Suite 250 $.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/937a2e6fd77f88bf_formstack-alternative-og.jpg'

// Echte Produkt-Screenshots, als rohes HTML eingefügt, damit sie Breite, Höhe und Lazy Loading mitbringen.
const shot = (src, w, h, alt, eager = false) =>
  `<img src='${src}' alt='${alt}' width='${w}' height='${h}' ${
    eager ? "loading='eager' fetchpriority='high'" : "loading='lazy'"
  } class='fsa-shot' />`

const heroMockupHtml = `<div class='fsa-hero-shot'>${shot(
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  1280,
  980,
  'Formester PDF-Editor mit Formularfeldern auf einer Vertragsvorlage',
  true,
)}</div>`

const heroBadge = { text: 'Formstack Alternative', tag: '', link: null }
const heroTitle = [
  { text: 'Die Formstack Alternative mit ', highlight: false, color: '#475467', bold: false },
  { text: 'Formularen, Freigaben und PDF-Dokumenten', highlight: true, color: '#475467', bold: false },
  { text: ' in einem Tarif', highlight: false, color: '#475467', bold: false },
]
const heroDescription =
  'Formstack hat keinen kostenlosen Tarif. Der Tarif Forms beginnt bei 83 $ im Monat für einen Nutzer, und Dokumente samt Freigaben gibt es erst mit Suite für 250 $ im Monat. Formester ist kostenlos mit unbegrenzt vielen Formularen und Antworten, und Business (45 $ im Monat, 25 Teammitglieder) ergänzt automatisch befüllte PDFs.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true },
  { link: '#switch', text: 'Formstack-Formulare importieren', type: 'Secondary', showArrow: false },
]

// Section: pricing. Eine einmalige Tabelle mit vier Spalten, deshalb direkt in der Seite und nicht als Komponente.
const pricingTitle = [
  { text: 'Formstack und Formester im ', highlight: false, color: '#475467', bold: false },
  { text: 'Preisvergleich', highlight: true, color: '#475467', bold: false },
]
const pricingDescription =
  'Formstack verkauft zwei Self-Service-Tarife, und nur Suite enthält Dokumente und Freigabe-Routing.'
const pricingCols = [
  { key: 'fs-forms', brand: 'Formstack', plan: 'Forms' },
  { key: 'fs-suite', brand: 'Formstack', plan: 'Suite' },
  { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
  { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
]
const pricingRows = [
  {
    label: 'Preis pro Monat bei jährlicher Zahlung (monatlich)',
    values: ['83 $ (99 $)', '250 $ (299 $)', '0 $', '45 $ (49 $)'],
  },
  { label: 'Nutzer, die Formulare erstellen können', values: ['1', '3', '1', '25 Teammitglieder'] },
  { label: 'Formulare', values: ['25', '100', 'Unbegrenzt', 'Unbegrenzt'] },
  { label: 'Einreichungen', values: ['1.000 pro Formular', '5.000 pro Formular', 'Unbegrenzt', 'Unbegrenzt'] },
  { label: 'Dateispeicher', values: ['2 GB', '10 GB', '100 MB', '50 GB'] },
  {
    label: 'Freigabe-Routing',
    values: ['Nicht enthalten', 'Enthalten', 'Workflows, 100 Läufe/Monat', 'Workflows, 10.000 Läufe/Monat'],
  },
  {
    label: 'Dokumente aus Einreichungen',
    values: ['Nicht enthalten', '250 Zustellungen/Monat', 'Nicht enthalten', 'PDF-Editor, ohne Monatslimit'],
  },
  {
    label: 'Kostenloser Tarif oder Testphase',
    values: ['14 Tage Testphase', 'Keine kostenlose Testphase', 'Dauerhaft kostenlos', 'Upgrade von Free'],
  },
]

// Section: why teams switch. Jede Karte verlinkt auf die Seite, die es belegt.
const whyTitle = [
  { text: 'Warum Teams ', highlight: false, color: '#475467', bold: false },
  { text: 'von Formstack wechseln', highlight: true, color: '#475467', bold: false },
]
const whyCards = [
  {
    tag: 'Jeder Tarif',
    tagColor: 'violet',
    title: 'Keine Obergrenzen für Formulare oder Antworten',
    body: 'Formstack Forms erlaubt 25 Formulare und 1.000 Einreichungen pro Formular. Jeder Formester-Tarif, auch Free, bietet unbegrenzt viele Formulare und Antworten.',
    link: lp('/pricing/'),
    linkText: 'Formester-Tarife vergleichen',
  },
  {
    tag: 'Business-Tarif',
    tagColor: 'blue',
    title: 'Platz für das ganze Team',
    body: 'Business enthält 25 Teammitglieder, gegenüber 1 Ersteller bei Formstack Forms und 3 bei Suite. Teammitglieder können dasselbe Formular gleichzeitig bearbeiten.',
    link: lp('/features/collaborative-forms/'),
    linkText: 'Zusammenarbeit in Echtzeit (Englisch)',
  },
  {
    tag: 'Business-Tarif',
    tagColor: 'green',
    title: 'Dokumente ohne den Suite-Preis',
    body: 'Formstack bietet die Dokumenterstellung erst in Suite für 250 $ im Monat. In Formester ist sie Teil von Business für 45 $ im Monat und in jedes Formular eingebaut.',
    link: '#documents',
    linkText: 'So funktionieren Dokumente',
  },
  {
    tag: 'Jeder Tarif',
    tagColor: 'amber',
    title: 'Freigaben und Automatisierungen sind eingebaut',
    body: 'Workflows senden eine Einreichung per E-Mail an die Freigebenden und gehen je nach Antwort einen anderen Weg. Free enthält 100 Workflow-Läufe im Monat.',
    link: lp('/features/workflows/'),
    linkText: 'Workflows ansehen (Englisch)',
  },
]

// Section: documents. Fakten aus dem PDF-Editor von formester-app (nur Business-Tarif).
const docsTitle = [
  { text: 'Eine Alternative zu Formstack Documents, ', highlight: false, color: '#475467', bold: false },
  { text: 'die in Ihren Formularen steckt', highlight: true, color: '#475467', bold: false },
]
const docsDescription =
  'Formstack Documents (früher WebMerge) gehört zum Tarif Suite für 250 $ im Monat und umfasst 250 Dokument-Zustellungen im Monat. In Formester hat jedes Formular einen eigenen PDF-Editor, sodass Sie das Formular und das Dokument, das es befüllt, an einem Ort erstellen. Er gehört zum Business-Tarif, 45 $ im Monat bei jährlicher Zahlung.'
const docsRows = [
  {
    kicker: 'Gestalten',
    title: 'Starten Sie mit einer leeren Seite, Ihrem PDF oder KI',
    body: 'Öffnen Sie den PDF-Editor in Ihrem Formular und wählen Sie den Einstieg. Laden Sie den Vertrag oder das Briefpapier hoch, das Sie schon nutzen, als Grundlage, oder beschreiben Sie das Dokument, und die KI erstellt einen ersten Entwurf, der mit Ihren Feldern verknüpft ist.',
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/f810e3fb01516ce9_pdf-editor-start-options.webp',
      1280,
      545,
      'Einstiegsoptionen im PDF-Editor: von Grund auf starten, PDF hochladen oder mit KI erstellen',
    ),
    link: lp('/features/document-generation/'),
    linkText: 'Dokumente automatisch aus Einreichungen erstellen (Englisch)',
  },
  {
    kicker: 'Befüllen',
    title: 'Antworten und Unterschriften befüllen das PDF',
    body: 'Ziehen Sie Formularfelder an die Stelle der Seite, an der die jeweilige Antwort stehen soll. Repeater- und Matrixfelder werden als Tabellen gedruckt, und eine im Formular gezeichnete Unterschrift erscheint in ihrem Unterschriftsfeld.',
    bullets: [
      { text: 'Einreichungs-ID und Datum auf jedem Dokument' },
      { text: 'A4, A5 oder Letter, mit Auswahl an Schriftarten und einem Hintergrundbild' },
      { text: 'Vorschau mit einer echten Einreichung, bevor das Dokument rausgeht' },
    ],
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp',
      1440,
      755,
      'Ein leeres Vertrags-PDF neben demselben PDF, ausgefüllt mit den Antworten und der gezeichneten Unterschrift eines Kunden',
    ),
    link: lp('/contract-generator/'),
    linkText: 'Vertragsgenerator ausprobieren',
  },
  {
    kicker: 'Zustellen',
    title: 'Das PDF geht von selbst raus',
    body: 'Wählen Sie „Verbundenes PDF“ überall dort, wo Formester eine Einreichung versendet. Es wird an Ihre Benachrichtigung oder die Autoresponder-Mail an die Befragten angehängt, auf der Dankeseite zum Download angeboten, in Google Drive gespeichert oder als Link in einem Webhook oder Workflow-Schritt gesendet. Viele PDFs lassen sich auch gleichzeitig aus den Ergebnissen herunterladen.',
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/bd22d89e9868cf36_pdf-connected-template.webp',
      800,
      641,
      'Zusammenfassung einer Kundenaufnahme als PDF, erstellt aus einer einzigen Formester-Einreichung',
    ),
    link: lp('/features/form-to-pdf/'),
    linkText: 'Jedes Formular in ein PDF verwandeln (Englisch)',
  },
]

const docsCompareTitle = [
  { text: 'Formulare und Dokumente, ', highlight: false, color: '#475467', bold: false },
  { text: 'ein Tarif', highlight: true, color: '#475467', bold: false },
]
const docsCompareRows = [
  {
    feature: 'Benötigter Tarif',
    us: 'Business, 45 $ im Monat bei jährlicher Zahlung, 25 Teammitglieder',
    them: 'Suite, 250 $ im Monat bei jährlicher Zahlung, 3 Nutzer, die Formulare erstellen können',
  },
  {
    feature: 'Wo die Vorlage liegt',
    us: 'Ein PDF-Editor-Tab in jedem Formular',
    them: 'Formstack Documents, ein eigenes Produkt in Suite',
  },
  { feature: 'Dokumente pro Monat', us: 'Kein Monatslimit', them: '250 Zustellungen in Suite' },
]

// Section: features. Tarifnamen aus constants/plan.js.
const featuresTitle = [
  { text: 'Die Formular-Funktionen, die Sie nutzen, ', highlight: false, color: '#475467', bold: false },
  { text: 'und der Tarif, der sie enthält', highlight: true, color: '#475467', bold: false },
]
const featureCards = [
  {
    tag: 'Free-Tarif',
    tagColor: 'violet',
    title: 'Bedingte Logik',
    body: 'Fragen je nach früheren Antworten ein- oder ausblenden. Seiten überspringen und UND/ODER-Regeln gibt es ab dem Personal-Tarif.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Bedingte Logik',
  },
  {
    tag: 'Free-Tarif',
    tagColor: 'violet',
    title: 'Zahlungen',
    body: 'Zahlungen über Stripe, PayPal oder Authorize.Net direkt im Formular annehmen.',
    link: lp('/features/online-payments/'),
    linkText: 'Online-Zahlungen',
  },
  {
    tag: 'Free-Tarif',
    tagColor: 'violet',
    title: 'Unterschriftsfeld',
    body: 'Befragte zeichnen ihre Unterschrift auf jedem Gerät.',
    link: lp('/features/electronic-signature/'),
    linkText: 'Elektronische Unterschriften',
  },
  {
    tag: 'Business-Tarif',
    tagColor: 'green',
    title: 'Speichern und fortfahren',
    body: 'Befragte speichern ein langes Formular und füllen es später fertig aus.',
    link: lp('/features/save-and-continue/'),
    linkText: 'Formular zwischenspeichern',
  },
  {
    tag: 'Business-Tarif',
    tagColor: 'green',
    title: 'Unvollständige Einreichungen',
    body: 'Sehen Sie, was Personen eingegeben haben, bevor sie das Formular verlassen haben.',
    link: lp('/features/partial-submissions/'),
    linkText: 'Unvollständige Einreichungen (Englisch)',
  },
  {
    tag: 'Business-Tarif',
    tagColor: 'green',
    title: 'Formular-Übersetzungen',
    body: 'Bieten Sie ein Formular in mehreren Sprachen an.',
    link: lp('/features/multi-language-form-translations/'),
    linkText: 'Mehrsprachige Formulare (Englisch)',
  },
  {
    tag: 'Free-Tarif',
    tagColor: 'violet',
    title: 'Offline-Formulare',
    body: 'Antworten ohne Verbindung erfassen und später synchronisieren.',
    link: lp('/features/offline-forms/'),
    linkText: 'Offline-Formulare',
  },
  {
    tag: 'Free-Tarif',
    tagColor: 'violet',
    title: 'Vorausgefüllte Felder',
    body: 'Bekannte Antworten über den Link vorausfüllen, damit Personen weniger tippen müssen.',
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Felder vorausfüllen (Englisch)',
  },
  {
    tag: 'Free-Tarif',
    tagColor: 'violet',
    title: 'KI-Formular-Generator',
    body: 'Beschreiben Sie ein Formular und erhalten Sie einen funktionierenden Entwurf zum Bearbeiten.',
    link: lp('/ai-form-generator/'),
    linkText: 'KI-Formular-Generator',
  },
]

// Section: switch. Die Schritte entsprechen dem Dialog „Formular importieren“ in der App.
const switchButtons = [{ link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true }]
const uiChip = (text) => `<span class='fsa-ui-chip'>${text}</span>`
const switchSteps = [
  {
    title: 'Wählen Sie „Aus Formstack importieren“',
    description:
      'Erstellen Sie in Formester ein neues Formular, wählen Sie „Formular importieren“ und dann „Aus Formstack importieren“.',
    rawHtml: uiChip('Formular importieren') + uiChip('Aus Formstack importieren'),
  },
  {
    title: 'Formularlink und Token einfügen',
    description:
      'Fügen Sie den Link zum Formstack-Formular und ein persönliches Formstack-Zugriffstoken ein und klicken Sie auf „Formular generieren“. Das Token wird nur für den Import verwendet und nicht gespeichert.',
    rawHtml: uiChip('Persönliches Formstack-Zugriffstoken') + uiChip('Formular generieren'),
  },
  {
    title: 'Formular prüfen, dann Dokumente ergänzen',
    description:
      'Fragen, Seitenumbrüche und bedingte Logik werden übernommen, auch Unterschrifts-, Bewertungs-, Matrix- und Datei-Upload-Felder. Fügen Sie eine PDF-Vorlage oder einen Workflow hinzu und teilen Sie dann den neuen Link.',
  },
]

const testimonialsHeading = [
  { text: 'Das sagen Teams ', highlight: false, color: '#475467', bold: false },
  { text: 'auf G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment: 'Die PDF- und E-Mail-Optionen sind solide und einfach zu bedienen. Der Support ist unübertroffen!',
  },
  {
    id: 2,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Der Support ist erstklassig. Man antwortet schnell auf jede Frage und hilft auch bei technischen Fragen und der Fehlersuche.',
  },
  {
    id: 3,
    name: 'Verified user in Hospital & Health Care',
    position: 'Small business (G2 review)',
    comment:
      'Dass ich an einem Ort verschiedene Arten von Formularen erstellen und Antworten sammeln kann, erleichtert mir diesen Teil meiner Arbeit.',
  },
]

const relatedTitle = [{ text: 'Weitere Vergleiche', highlight: false, color: '#475467', bold: false }]
const relatedCards = [
  {
    title: 'Jotform vs Formstack',
    body: 'Beide Tools nebeneinander, mit Formester als dritter Option.',
    link: lp('/jotform-vs-formstack/'),
    linkText: 'Vergleich lesen (Englisch)',
  },
  {
    title: 'Die besten Formstack-Alternativen',
    body: 'Formstack-Alternativen im Vergleich nach Preis und Funktionen.',
    link: lp('/blog/best-formstack-alternatives/'),
    linkText: 'Zur Liste (Englisch)',
  },
  {
    title: 'Cognito Forms Alternative',
    body: 'So schneidet Formester im Vergleich mit Cognito Forms ab.',
    link: lp('/cognito-forms-alternative/'),
    linkText: 'Vergleichen (Englisch)',
  },
  {
    title: 'Jotform Alternative',
    body: 'So schneidet Formester im Vergleich mit Jotform ab.',
    link: lp('/jotform-alternative/'),
    linkText: 'Vergleichen',
  },
]

const faqTitle = [{ text: 'Häufige Fragen', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Kostet Formstack Geld? Gibt es einen kostenlosen Tarif?',
    body: 'Ja, Formstack ist kostenpflichtig und hat keinen kostenlosen Tarif. Es gibt eine 14-tägige kostenlose Testphase von Formstack Forms. Forms kostet 83 $ im Monat bei jährlicher Zahlung (99 $ monatlich), Suite kostet 250 $ im Monat bei jährlicher Zahlung (299 $ monatlich).',
  },
  {
    id: 2,
    header: 'Wie heißt Formstack heute? Ist Formstack dasselbe wie Intellistack?',
    body: 'Das Unternehmen hinter Formstack hat sich im Juni 2025 in Intellistack umbenannt. Die Produkte werden weiterhin unter dem Namen Formstack verkauft, darunter Formstack Forms, Formstack Documents und Formstack Sign.',
  },
  {
    id: 3,
    header: 'Was ist die beste Formstack Alternative?',
    body: 'Das hängt davon ab, wofür Sie Formstack nutzen. Wenn Sie Formulare, Freigaben und automatisch befüllte PDF-Dokumente in einem Tarif brauchen, deckt Formester alle drei ab, und der Business-Tarif kostet 45 $ im Monat bei jährlicher Zahlung, gegenüber 250 $ für Formstack Suite.',
  },
  {
    id: 4,
    header: 'Gibt es eine kostenlose Formstack Alternative?',
    body: 'Ja. Der Free-Tarif von Formester enthält unbegrenzt viele Formulare und Antworten, Zahlungen über Stripe, PayPal und Authorize.Net, ein Unterschriftsfeld, den KI-Formular-Generator und 100 Workflow-Läufe im Monat. PDF-Dokumente gibt es im Business-Tarif.',
  },
  {
    id: 5,
    header: 'Was ist eine gute Alternative zu Formstack Documents (WebMerge)?',
    body: 'Der PDF-Editor von Formester. Sie gestalten das Dokument auf einer leeren Seite, auf Ihrem eigenen PDF oder mit KI und platzieren dann Formularfelder darauf. Jede Einreichung befüllt es, und das PDF wird per E-Mail gesendet, zum Download angeboten, in Google Drive gespeichert oder per Webhook versendet. Er gehört zum Business-Tarif, 45 $ im Monat bei jährlicher Zahlung.',
  },
  {
    id: 6,
    header: 'Kann ich meine Formulare von Formstack zu Formester übernehmen?',
    body: 'Ja. Erstellen Sie ein neues Formular, wählen Sie „Formular importieren“ und dann „Aus Formstack importieren“ und fügen Sie den Formularlink mit einem persönlichen Formstack-Zugriffstoken ein. Fragen, Seitenumbrüche und bedingte Logik werden übernommen.',
  },
  {
    id: 7,
    header: 'Unterstützt Formester Freigaben wie Formstack?',
    body: 'Ja. Workflows enthalten einen Freigabe-Schritt, der jede freigebende Person von Ihrem eigenen E-Mail-Konto aus anschreibt, und jedes Ergebnis kann zu einem anderen nächsten Schritt führen. Workflows gibt es in jedem Tarif: Free enthält 100 Läufe im Monat, Business 10.000.',
  },
  {
    id: 8,
    header: 'Was ist besser, Formstack oder Google Forms?',
    body: 'Google Forms ist kostenlos, bietet aber keine Zahlungen, Freigaben oder PDF-Dokumente. Formstack hat sie, aber jeder Tarif ist kostenpflichtig, und Dokumente und Freigaben gibt es erst mit Suite. Formester ist kostenlos zum Start, mit Zahlungen im Free-Tarif und PDF-Dokumenten in Business.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Preise ansehen', type: 'White', showArrow: false },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    {
      name: 'keywords',
      content:
        'Formstack Alternative, Formstack Konkurrenten, Formstack Documents Alternative, WebMerge Alternative, Formstack Alternative kostenlos',
    },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    {
      property: 'og:image:alt',
      content: 'Ein Vertrags-PDF vor und nach dem Befüllen durch eine Formester-Einreichung',
    },
    { property: 'article:modified_time', content: '2026-10-15' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: META_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    inLanguage: 'de',
    description: META_DESCRIPTION,
    offers: [
      { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Business, jährliche Zahlung', price: '45', priceCurrency: 'USD' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
      { '@type': 'ListItem', position: 2, name: 'Formstack Alternative', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style src="../assets/css/pages/formstack-alternative.global.css"></style>

<style scoped src="../assets/css/pages/formstack-alternative.css"></style>
