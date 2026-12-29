<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Keine Kreditkarte nötig · PDF-Dokumente in Business, ab 45 $/Monat bei jährlicher Zahlung"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#eff8ff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Von über ${USER_COUNT} Nutzern weltweit verwendet`"
      showTrustBadges
      class="page-component-item"
    />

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
          Der Wechsel von Formstack Suite zu Formester Business spart laut Listenpreis 2.460 $ im Jahr (540 $ statt
          3.000 $ bei jährlicher Zahlung). Formester Personal, für 12 $ im Monat bei jährlicher Zahlung, entfernt unser
          Branding und ergänzt erweiterte Logik. Hier finden Sie die
          <NuxtLink :to="lp('/pricing/')">Preise von Formester</NuxtLink>. Alle Preise sind in US-Dollar angegeben.
        </p>
      </div>
    </section>

    <CardGrid
      id="why-switch"
      eyebrow="Warum Teams wechseln"
      description="Formstack begrenzt in jedem Tarif Formulare, Einreichungen und Nutzer. Formester begrenzt deutlich weniger."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="whyTitle"
      :cards="whyCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="approvals"
      eyebrow="Freigaben"
      :title="approvalsTitle"
      :description="approvalsDescription"
      :rows="approvalRows"
      class="page-component-item"
    />

    <AlternatingRows
      id="documents"
      eyebrow="Dokumente"
      background="var(--gray-25, #fcfcfd)"
      :title="docsTitle"
      :description="docsDescription"
      :rows="docsRows"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Dokument-Tools"
      description="Wählen Sie Docupilot, wenn Sie nur Dokumente brauchen. Wählen Sie Formester, wenn Sie Formular und PDF zusammen brauchen."
      colUs="Formester"
      colThem="Formstack Documents"
      colThem2="Docupilot"
      :title="docsCompareTitle"
      :rows="docsCompareRows"
      class="page-component-item"
    />

    <CardGrid
      id="move-documents"
      eyebrow="Dokumente umziehen"
      description="Formester importiert keine Vorlagen aus Formstack Documents. Sie laden jedes Dokument als PDF hoch und platzieren dann Ihre Formularfelder darauf. Der PDF-Editor gehört zu Formester Business, für 45 $ im Monat bei jährlicher Zahlung."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="moveDocsTitle"
      :cards="moveDocsCards"
      class="page-component-item"
    />

    <JotformAlternativeComparisonTable v-bind="featureComparison" class="page-component-item" />

    <CardGrid
      id="integrations"
      eyebrow="Integrationen"
      description="Ihre Formulare füllen heute wahrscheinlich eine Tabelle, einen Chat-Kanal oder ein CRM. Verbinden Sie dieselben Tools mit Formester, bevor Sie Formstack abschalten."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="integrationsTitle"
      :cards="integrationCards"
      class="page-component-item"
    />

    <JotformAlternativePickGuide v-bind="pickGuide" class="page-component-item" />

    <JotformAlternativeMoveSteps id="switch" v-bind="moveSteps" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Weitere Vergleiche"
      description="Sie vergleichen noch? In diesen Ratgebern geht es um Formstack und die Konkurrenz."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="relatedTitle"
      :cards="relatedCards"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Testen Sie Formester, bevor Sie Formstack verlängern"
      description="Importieren Sie eines Ihrer Formstack-Formulare und senden Sie eine Testantwort. Eine Kreditkarte brauchen Sie nicht."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.de'
import { ACCENTS } from '@/constants/workflow-steps'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconFileCheck from '@/components/icons/IconFileCheck.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconListChecks from '@/components/icons/IconListChecks.vue'
import IconUsersPlus from '@/components/icons/IconUsersPlus.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const FORMSTACK_IMPORT_URL = 'https://app.formester.com/forms/create/import/formstack?locale=de'
const PAGE_URL = 'https://formester.com/de/formstack-alternative/'
const META_TITLE = 'Kostenlose Formstack Alternative: Formulare, PDF | Formester'
const META_DESCRIPTION =
  'Kostenlose Formstack Alternative mit unbegrenzten Formularen und Freigaben. Automatisch befüllte PDFs für 45 $/Monat statt 250 $/Monat bei Formstack Suite.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/937a2e6fd77f88bf_formstack-alternative-og.jpg'

// Formstack figures: formstack.com/pricing, checked 29 Dec 2026.
// Docupilot figures: docupilot.com/pricing, checked 29 Dec 2026.
// Formester figures: constants/plan.js (formester.com/pricing). Workflow run quotas per plan:
// formester-app db/migrate/20260831090000_add_workflow_plan_gating.rb (Free 100, Personal 1,000, Business 10,000).

// Real product screenshots, injected as raw HTML so they carry width/height and lazy loading.
const shot = (src, w, h, alt, eager = false) =>
  `<img src='${src}' alt='${alt}' width='${w}' height='${h}' ${
    eager ? "loading='eager' fetchpriority='high'" : "loading='lazy'"
  } class='fsa-shot' />`

const heroMockupHtml = `<div class='fsa-hero-shot'>${shot(
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  1280,
  980,
  'PDF-Editor von Formester mit Formularfeldern auf einer Vertragsvorlage',
  true,
)}</div>`

const heroBadge = { text: 'Formstack Alternative', tag: '', link: null }
const heroTitle = [
  { text: 'Die kostenlose Formstack Alternative mit ', highlight: false, color: '#475467', bold: false },
  { text: 'Formularen und Freigaben', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Starten Sie kostenlos mit unbegrenzt vielen Formularen, unbegrenzt vielen Antworten und Freigaben per E-Mail. Mit Formester Business kommen PDFs dazu, die sich selbst ausfüllen, für 45 $ im Monat und mit 25 Teammitgliedern. Formstack Suite, der Tarif mit Freigaben und Dokumenten, beginnt bei 250 $ im Monat mit 3 Nutzern, die Formulare erstellen können.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true },
  { link: '#switch', text: 'Formstack-Formulare importieren', type: 'Secondary', showArrow: false },
]

// Section: pricing. A one-off four-column table, so it is written inline rather than as a component.
const pricingTitle = [
  { text: 'Formstack-Preise und ', highlight: false, color: '#475467', bold: false },
  { text: 'Formester-Preise im Vergleich', highlight: true, color: '#475467', bold: false },
]
const pricingDescription =
  'Formstack hat zwei Tarife, die Sie online kaufen können. Nur Formstack Suite enthält Freigaben und Dokumente.'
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
    label: 'Freigaben',
    values: ['Nicht enthalten', 'Enthalten', '100 Workflow-Läufe/Monat', '10.000 Workflow-Läufe/Monat'],
  },
  {
    label: 'Dokumente aus Einreichungen',
    values: ['Nicht enthalten', '250 Zustellungen/Monat', 'Nicht enthalten', 'PDFs, ohne Monatslimit'],
  },
  {
    label: 'HIPAA',
    values: ['Kostenpflichtiges Add-on', 'Kostenpflichtiges Add-on', 'Nicht enthalten', 'Nur im Enterprise-Tarif'],
  },
  {
    label: 'Kostenlos testen',
    values: ['14 Tage Testphase', 'Testphase gilt für Forms', 'Dauerhaft kostenlos', 'Start mit Free'],
  },
]

// Section: why teams switch. Each card links to the page that proves it.
const whyTitle = [
  { text: 'Warum Teams ', highlight: false, color: '#475467', bold: false },
  { text: 'von Formstack wechseln', highlight: true, color: '#475467', bold: false },
]
const whyCards = [
  {
    tag: 'Jeder Tarif',
    tagColor: 'violet',
    title: 'Keine Obergrenzen für Formulare oder Antworten',
    body: 'Bei Formstack Forms ist nach 25 Formularen und 1.000 Einreichungen pro Formular Schluss. Jeder Formester-Tarif, auch Free, bietet unbegrenzt viele Formulare und Antworten.',
    link: lp('/pricing/'),
    linkText: 'Formester-Tarife vergleichen',
  },
  {
    tag: 'Business-Tarif',
    tagColor: 'blue',
    title: 'Platz für das ganze Team',
    body: 'Mit Formstack Forms kann 1 Nutzer Formulare erstellen, mit Suite sind es 3. Formester Business enthält 25 Teammitglieder, und sie können dasselbe Formular gemeinsam bearbeiten.',
    link: lp('/features/collaborative-forms/'),
    linkText: 'Zusammenarbeit in Echtzeit (Englisch)',
  },
  {
    tag: 'Business-Tarif',
    tagColor: 'green',
    title: 'PDF-Dokumente für 45 $ statt 250 $',
    body: 'Bei Formstack gehören Dokumente zu Suite, für 250 $ im Monat. Formester enthält einen PDF-Editor in Business, für 45 $ im Monat bei jährlicher Zahlung.',
    link: '#documents',
    linkText: 'So funktionieren Dokumente in Formester',
  },
  {
    tag: 'Jeder Tarif',
    tagColor: 'amber',
    title: 'Freigaben im kostenlosen Tarif',
    body: 'Formstack enthält Freigaben erst ab Suite. Formester sendet Freigabeanfragen in jedem Tarif per E-Mail, mit 100 Workflow-Läufen im Monat in Free.',
    link: '#approvals',
    linkText: 'So funktionieren Freigaben in Formester',
  },
]

// Section: approvals. Facts and mockup style from pages/features/approvals.vue.
const approvalsTitle = [
  { text: 'Die Alternative zu Formstack-Freigaben, ', highlight: false, color: '#475467', bold: false },
  { text: 'in jedem Tarif enthalten', highlight: true, color: '#475467', bold: false },
]
const approvalsDescription =
  'Um ein Formular in Formstack zur Freigabe weiterzuleiten, brauchen Sie Suite für 250 $ im Monat. Formester hat einen Freigabe-Schritt in jedem Tarif, auch in Free. Free enthält 100 Workflow-Läufe im Monat, Personal 1.000 und Business 10.000.'

const mockCard = (inner, maxWidth = 440) => `<div class='fsa-mock' style='max-width:${maxWidth}px;'>${inner}</div>`
const mockRow = (label, value) => `<div class='fsa-mock__row'><span>${label}</span><strong>${value}</strong></div>`
const mockButtons = `<div class='fsa-mock__buttons'><span class='fsa-mock__btn fsa-mock__btn--yes'>Genehmigen</span><span class='fsa-mock__btn fsa-mock__btn--no'>Ablehnen</span></div>`
const mockNode = (accent, label, detail) =>
  `<div class='fsa-mock__node' style='border-left-color:${ACCENTS[accent].fg};'><strong>${label}</strong><span>${detail}</span></div>`
const mockLine = `<div class='fsa-mock__line'></div>`

const approvalRows = [
  {
    kicker: 'Senden',
    title: 'Jede Anfrage an die richtige Person senden',
    body: 'Wenn jemand einen Bestellantrag einreicht, sollte die zuständige Führungskraft ihn sofort bekommen. In Formester fügen Sie dem Workflow des Formulars einen Freigabe-Schritt hinzu und legen fest, wer entscheidet. Alle auf der Liste bekommen die E-Mail, und die erste Antwort zählt.',
    bullets: [
      { text: 'Anfragen über Ihr eigenes Gmail-, Outlook- oder SMTP-Konto senden' },
      { text: 'Formularantworten in die E-Mail aufnehmen, damit alle Details für die Entscheidung da sind' },
    ],
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>Von: finanzen@ihrunternehmen.de</div><div class='fsa-mock__title'>Genehmigung nötig: Bestellantrag von Maya Patel</div>${mockRow('Artikel', '2 höhenverstellbare Schreibtische')}${mockRow('Lieferant', 'Office Supply Co.')}${mockRow('Summe', '1.240 $')}${mockButtons}`,
    ),
    link: lp('/features/approvals/'),
    linkText: 'Formular-Freigaben in Formester',
  },
  {
    kicker: 'Entscheiden',
    title: 'Freigabe direkt über die E-Mail',
    body: 'Wer freigibt, braucht kein Formester-Konto. Ein Klick auf einen Button in der E-Mail, dann die Bestätigung auf einer Webseite.',
    bullets: [
      {
        text: '„Genehmigen“ und „Ablehnen“ nutzen oder eine eigene Option ergänzen, zum Beispiel „Änderungen anfordern“',
      },
      { text: 'Kommentar optional, verpflichtend oder ausgeschaltet' },
      { text: 'Anmeldung verlangen, wenn nur Personen aus Ihrer Organisation antworten sollen' },
    ],
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>Ihre Antwort</div><div class='fsa-mock__choices'><span class='fsa-mock__choice fsa-mock__choice--on'>Genehmigen</span><span class='fsa-mock__choice'>Änderungen anfordern</span><span class='fsa-mock__choice'>Ablehnen</span></div><div class='fsa-mock__meta'>Kommentar (optional)</div><div class='fsa-mock__input'>In Ordnung, aber nächstes Mal bitte beim üblichen Lieferanten bestellen.</div>`,
    ),
  },
  {
    kicker: 'Eskalieren',
    title: 'Eine zweite Freigabe für größere Anfragen ergänzen',
    body: 'Für eine Spesenabrechnung über 50 $ reicht vielleicht die Führungskraft. Bei 5.000 $ können Sie die Anfrage nach deren Zusage an die Finanzabteilung weiterleiten. Wird sie abgelehnt, kann Formester der antragstellenden Person eine E-Mail mit dem Grund senden.',
    bullets: [
      { text: 'Freigabe-Schritte in der Reihenfolge verbinden, die Sie brauchen' },
      { text: 'Sehen, wer wann entschieden hat und was dazu geschrieben wurde' },
    ],
    mediaHtml: mockCard(
      [
        mockNode('trigger', 'Formular eingereicht', 'Spesenabrechnung'),
        mockNode('approval', 'Freigabe', 'Führungskraft'),
        mockNode('logic', 'Bedingung', 'Wenn die Summe mindestens 5.000 $ beträgt'),
        mockNode('approval', 'Freigabe', 'Finanzabteilung'),
        mockNode('email', 'E-Mail senden', 'Antragstellende Person informieren'),
      ].join(mockLine),
      360,
    ),
    link: lp('/features/workflows/'),
    linkText: 'Workflows in Formester (Englisch)',
  },
]

// Section: documents. Facts from the PDF Editor on formester-app origin/master (Business plan only).
const docsTitle = [
  { text: 'Eine Alternative zu Formstack Documents (WebMerge), ', highlight: false, color: '#475467', bold: false },
  { text: 'die in Ihren Formularen steckt', highlight: true, color: '#475467', bold: false },
]
const docsDescription =
  'Formstack Documents hieß früher WebMerge. Es füllt Dokumente mit Daten, die Sie erfassen, und Formstack Suite enthält 250 Dokument-Zustellungen im Monat. In Formester hat jedes Formular einen eigenen PDF-Editor, sodass Sie das Formular und sein PDF an einem Ort erstellen. Der PDF-Editor gehört zu Formester Business, für 45 $ im Monat bei jährlicher Zahlung.'
const docsRows = [
  {
    kicker: 'Gestalten',
    title: 'Starten Sie mit einer leeren Seite, Ihrem PDF oder KI',
    body: 'Öffnen Sie den PDF-Editor in Ihrem Formular und wählen Sie den Einstieg. Laden Sie Ihren bisherigen Vertrag oder Ihr Briefpapier als Grundlage hoch. Oder beschreiben Sie das Dokument, dann erstellt die KI einen ersten Entwurf, der mit Ihren Feldern verknüpft ist.',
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
    title: 'Das PDF wird automatisch versendet',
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
  { text: 'Formstack Documents, Docupilot ', highlight: false, color: '#475467', bold: false },
  { text: 'und Formester im Vergleich', highlight: true, color: '#475467', bold: false },
]
const docsCompareRows = [
  {
    feature: 'Preis pro Monat',
    us: '45 $ bei jährlicher Zahlung, in Business',
    them: '250 $ bei jährlicher Zahlung, in Suite',
    them2: 'Ab 29 $, 14 Tage kostenlose Testphase',
  },
  { feature: 'Dokumente pro Monat', us: 'Kein Monatslimit', them: '250', them2: '100 im Tarif für 29 $' },
  {
    feature: 'Erstellt',
    us: 'PDF',
    them: 'PDF, Word, Excel, PowerPoint, HTML, XML und JPG',
    them2: 'PDF, Word, PowerPoint, HTML und PNG',
  },
  {
    feature: 'Formular-Generator enthalten',
    us: 'Ja, unbegrenzt viele Formulare',
    them: 'Ja, 100 Formulare in Suite',
    them2: 'Ja, einfache Formulare zum Befüllen der Vorlagen',
  },
]

// Section: move documents. Formstack template types: formstack.com/products/documents, checked 29 Dec 2026.
const moveDocsTitle = [
  { text: 'Ihre WebMerge-Vorlagen ', highlight: false, color: '#475467', bold: false },
  { text: 'zu Formester umziehen', highlight: true, color: '#475467', bold: false },
]
const moveDocsCards = [
  {
    tag: 'Schritt 1',
    title: 'Originaldateien aus Formstack Documents heraussuchen',
    body: 'Formstack Documents, früher WebMerge, arbeitet mit Vorlagen in Word, PowerPoint, PDF und CSV. Suchen Sie zu jeder Vorlage die Originaldatei. Beginnen Sie mit dem Dokument, das Sie am häufigsten versenden.',
  },
  {
    tag: 'Schritt 2',
    title: 'Jede WebMerge-Vorlage als PDF speichern',
    body: 'Der PDF-Editor von Formester geht von einem PDF aus. Öffnen Sie Ihre Word- oder PowerPoint-Datei, löschen Sie die alten Seriendruckfelder, zum Beispiel {$FirstName}, und speichern Sie die Datei als PDF.',
  },
  {
    tag: 'Schritt 3',
    title: 'Ihre Formester-Formularfelder im PDF platzieren',
    body: 'Öffnen Sie den PDF-Editor in Ihrem Formester-Formular und laden Sie das PDF hoch. Ziehen Sie jedes Formularfeld dorthin, wo die Antwort stehen soll. Seriendruckfelder aus Formstack Documents werden nicht übernommen.',
    link: lp('/features/document-generation/'),
    linkText: 'Dokumenterstellung in Formester (Englisch)',
  },
  {
    tag: 'Schritt 4',
    title: 'Festlegen, wohin Formester das PDF sendet',
    body: 'Senden Sie das fertige PDF per E-Mail, bieten Sie es zum Download an oder speichern Sie es in Google Drive. Senden Sie eine Testantwort und vergleichen Sie das Ergebnis mit Ihrem alten Dokument, bevor Sie Formstack kündigen.',
    link: lp('/features/form-to-pdf/'),
    linkText: 'Formular zu PDF in Formester (Englisch)',
  },
]

// Section: features. Formester plans from constants/plan.js. Formstack: formstack.com/pricing, /features and
// /integrations, checked 29 Dec 2026. Rows Formstack doesn't state publicly are left out.
const featureComparison = {
  heading: 'Formester und Formstack: Funktionen im Vergleich',
  intro:
    'Die Preise gelten in US-Dollar pro Monat bei jährlicher Zahlung. Ein Häkchen zeigt, wo Formester mehr bietet oder weniger kostet.',
  betterLabel: 'Hier besser:',
  columns: {
    feature: 'Funktion',
    ours: { name: 'Formester', logo: '/img/compare-logos/formester.png' },
    theirs: { name: 'Formstack', logo: '/img/compare-logos/formstack.png' },
  },
  groups: [
    {
      title: 'Formulare erstellen',
      rows: [
        {
          label: 'Bedingte Logik',
          ours: [
            { text: 'Bedingte Logik', href: lp('/features/conditional-logic/') },
            ' in jedem Tarif. Seiten überspringen und UND/ODER-Regeln ab Personal, 12 $',
          ],
          theirs: 'Felder ein- oder ausblenden',
        },
        {
          label: 'KI-Formular-Generator',
          ours: [
            { text: 'KI-Formular-Generator', href: lp('/ai-form-generator/') },
            ' in jedem Tarif, 2 Formulare am Tag in Free',
          ],
          theirs: 'Ja',
        },
        {
          label: 'Zahlungen',
          ours: [
            { text: 'Online-Zahlungen', href: lp('/features/online-payments/') },
            ' in jedem Tarif, mit Stripe, PayPal und Authorize.Net',
          ],
          theirs: 'Stripe, PayPal, Authorize.Net, Braintree und weitere',
        },
        {
          label: 'Unterschriften',
          ours: [
            { text: 'Unterschriftsfeld', href: lp('/features/electronic-signature/') },
            ' in jedem Tarif, auch in Free',
          ],
          theirs: 'Unbegrenzte elektronische Unterschriften in Suite, 250 $',
        },
        {
          label: 'Speichern und fortfahren',
          ours: [{ text: 'Speichern und fortfahren', href: lp('/features/save-and-continue/') }, ' in Business, 45 $'],
          theirs: 'Ja',
        },
        {
          label: 'Unvollständige Einreichungen',
          ours: [
            { text: 'Unvollständige Einreichungen (Englisch)', href: lp('/features/partial-submissions/') },
            ' in Business, 45 $',
          ],
          theirs: 'Ja',
        },
      ],
    },
    {
      title: 'Nach dem Absenden',
      rows: [
        {
          label: 'Freigaben',
          ours: [{ text: 'Freigabe-Schritte', href: lp('/features/approvals/') }, ' in jedem Tarif, auch in Free'],
          theirs: 'Ab Suite, 250 $',
          oursIsBetter: true,
        },
        {
          label: 'PDF-Dokumente',
          ours: [
            { text: 'PDF-Editor (Englisch)', href: lp('/features/document-generation/') },
            ' in Business, 45 $, ohne Monatslimit',
          ],
          theirs: 'Ab Suite, 250 $, mit 250 Zustellungen im Monat',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Verbindungen, Sicherheit und Support',
      rows: [
        {
          label: 'Integrationen',
          ours: [
            'Slack, Gmail, Notion, Zapier und 1 Google Sheet in Free. HubSpot in Personal. Salesforce in Business. ',
            { text: 'Alle Integrationen ansehen', href: lp('/integrations/') },
          ],
          theirs: 'Über 300 Integrationen',
        },
        {
          label: 'Salesforce',
          ours: 'Sendet Antworten an Salesforce, in Business, 45 $',
          theirs: 'Integration, dazu eigene Produkte, die in Salesforce laufen',
        },
        {
          label: 'API-Zugriff',
          ours: 'Business, 45 $',
          theirs: 'Kostenpflichtiges Add-on oder Enterprise mit individuellem Preis',
        },
        {
          label: 'HIPAA',
          ours: [
            { text: 'HIPAA-Formulare (Englisch)', href: lp('/hipaa-compliant-form-builder/') },
            ' in Enterprise, mit unterzeichnetem BAA',
          ],
          theirs: 'Kostenpflichtiges Add-on für Forms und Suite',
        },
        {
          label: 'Support',
          ours: 'Chat-Support in jedem Tarif, auch in Free',
          theirs:
            'KI-Assistent rund um die Uhr. Persönlicher Support Montag bis Freitag, 8 bis 16 Uhr US-Ostküstenzeit (ET)',
        },
      ],
    },
  ],
  notes: [
    [
      'Formester bietet außerdem ',
      { text: 'Offline-Formulare', href: lp('/features/offline-forms/') },
      ' und ',
      { text: 'vorausgefüllte Felder (Englisch)', href: lp('/features/pre-fill-fields/') },
      ' in jedem Tarif sowie ',
      { text: 'Formular-Übersetzungen (Englisch)', href: lp('/features/multi-language-form-translations/') },
      ' in Business.',
    ],
  ],
}

// Section: integrations. Each card links to a page that already shows up for "formstack <tool> integration" searches.
const integrationsTitle = [
  { text: 'Ihre Formstack-Integrationen ', highlight: false, color: '#475467', bold: false },
  { text: 'durch Formester ersetzen', highlight: true, color: '#475467', bold: false },
]
const integrationCards = [
  {
    tag: 'Free-Tarif',
    tagColor: 'violet',
    title: 'Google Sheets',
    body: 'Jede Formester-Antwort kommt als neue Zeile in eine Tabelle. Mit Free verbinden Sie 1 Tabelle, in den kostenpflichtigen Tarifen gibt es kein Limit.',
    link: lp('/integrations/google-sheets/'),
    linkText: 'Google-Sheets-Integration',
  },
  {
    tag: 'Free-Tarif',
    tagColor: 'violet',
    title: 'Slack',
    body: 'Neue Formester-Antworten erscheinen in einem Slack-Kanal, sodass Ihr Team sie sieht, ohne eine weitere App zu öffnen.',
    link: lp('/integrations/slack/'),
    linkText: 'Slack-Integration',
  },
  {
    tag: 'Free-Tarif',
    tagColor: 'violet',
    title: 'Gmail',
    body: 'Senden Sie Formester-E-Mails von Ihrer eigenen Gmail-Adresse, auch Freigabeanfragen.',
    link: lp('/integrations/gmail/'),
    linkText: 'Gmail-Integration (Englisch)',
  },
  {
    tag: 'Business-Tarif',
    tagColor: 'green',
    title: 'Salesforce',
    body: 'Erstellen Sie aus jeder Formester-Antwort einen Lead, einen Kontakt oder einen anderen Salesforce-Datensatz.',
    link: lp('/integrations/salesforce/'),
    linkText: 'Salesforce-Integration (Englisch)',
  },
  {
    tag: 'Business-Tarif',
    tagColor: 'green',
    title: 'Asana',
    body: 'Erstellen Sie aus jeder Formester-Antwort eine Asana-Aufgabe, in der die Antworten schon eingetragen sind.',
    link: lp('/integrations/asana/'),
    linkText: 'Asana-Integration (Englisch)',
  },
  {
    tag: 'Free-Tarif',
    tagColor: 'violet',
    title: 'Webhooks und Zapier',
    body: 'Senden Sie Formester-Antworten per Webhook an Ihr eigenes System oder über Zapier an Tausende Apps. Free enthält 1 Webhook.',
    link: lp('/integrations/webhook/'),
    linkText: 'Webhook-Integration (Englisch)',
  },
]

// Section: which to pick.
const pickGuide = {
  heading: 'Formester oder Formstack: Was sollten Sie wählen?',
  intro:
    'Wählen Sie Formester, wenn Sie Formulare, Freigaben und PDFs wollen, ohne für Suite zu bezahlen. Formstack passt besser, wenn Ihr Team in Salesforce arbeitet oder ein eigenes Produkt für Unterschriften braucht.',
  cards: [
    {
      icon: IconListChecks,
      title: 'Sie brauchen Freigaben bei kleinem Budget',
      paragraphs: [
        'Wählen Sie Formester. Freigaben gibt es in jedem Tarif, ab 100 Workflow-Läufen im Monat in Free. Formstack enthält Freigaben erst ab Suite, für 250 $ im Monat.',
      ],
    },
    {
      icon: IconFileCheck,
      title: 'Sie machen aus Einreichungen PDFs',
      paragraphs: [
        'Wählen Sie Formester Business, für 45 $ im Monat bei jährlicher Zahlung. Jemand aus Ihrer Kundschaft füllt Ihr Aufnahmeformular aus, und Formester schickt die fertige Vereinbarung als PDF per E-Mail zurück. Es gibt kein Monatslimit für PDFs.',
      ],
    },
    {
      icon: IconUsersPlus,
      title: 'Mehr als drei Personen erstellen Formulare',
      paragraphs: [
        'Wählen Sie Formester Business mit Platz für 25 Teammitglieder. Formstack Suite enthält 3 Nutzer, die Formulare erstellen können, weitere können Sie dazukaufen.',
      ],
    },
    {
      icon: IconHeart,
      title: 'Sie erfassen Gesundheitsdaten',
      paragraphs: [
        [
          'Beides ist möglich. Formstack verkauft HIPAA als Add-on zu Forms und Suite. Formester unterzeichnet ein Business Associate Agreement (BAA) im Enterprise-Tarif, der einen individuellen Preis hat. Mehr dazu: ',
          { text: 'HIPAA-Formulare mit Formester (Englisch)', href: lp('/hipaa-compliant-form-builder/') },
          '.',
        ],
      ],
    },
  ],
  stay: {
    icon: IconCompass,
    title: 'Wann Sie bei Formstack bleiben sollten',
    reasons: [
      'Sie brauchen einen Anbieter mit SOC 2 oder ISO 27001. Formester hat beides noch nicht.',
      'Ihr Team erstellt und verwaltet Formulare in Salesforce. Formester Business kann Antworten an Salesforce senden, aber die Formulare erstellen Sie in Formester.',
      'Sie brauchen fertige Dokumente als Word-Dateien. Formester erstellt nur PDFs.',
      'Sie verschicken Verträge zur Unterschrift. Suite enthält Formstack Sign mit unbegrenzten elektronischen Unterschriften. Formester hat ein Unterschriftsfeld im Formular.',
    ],
  },
}

// Section: switch. Steps match the app's import screen (import-form-layout.vue) and lib/migrator/formstack.rb.
const moveSteps = {
  badge: 'Umstieg',
  heading: 'Ihre Formstack-Formulare zu Formester übernehmen',
  intro:
    'Sie müssen Ihre Formstack-Formulare nicht von Hand nachbauen. Formester kopiert die Fragen, Seiten und die Logik, ein Formular nach dem anderen.',
  buttons: [{ id: 'start', text: 'Kostenlos starten', link: SIGN_UP_URL, type: 'Primary' }],
  steps: [
    {
      title: 'Wählen Sie „Aus Formstack importieren“',
      description: [
        'Erstellen Sie in Formester ein neues Formular, klicken Sie auf ',
        { strong: 'Formular importieren' },
        ' und dann auf ',
        { strong: 'Aus Formstack importieren' },
        '. Oder gehen Sie direkt zur ',
        { text: 'Importseite für Formstack', href: FORMSTACK_IMPORT_URL, newTab: true },
        '.',
      ],
      visual: { button: 'Aus Formstack importieren' },
    },
    {
      title: 'Formstack-Zugriffstoken einfügen und ein Formular auswählen',
      description: [
        'Dafür braucht Ihr Formstack-Tarif API-Zugriff. Formester nutzt das Token für den Import und speichert es nie. Wählen Sie Ihr Formular aus der Liste und klicken Sie auf ',
        { strong: 'Formular generieren' },
        '. Kein API-Zugriff? Laden Sie Ihr Formular als PDF hoch oder beschreiben Sie es, und ',
        { text: 'die KI erstellt es für Sie', href: lp('/ai-form-generator/') },
        '.',
      ],
      visual: {
        fields: [
          { label: 'Persönliches Formstack-Zugriffstoken', value: '••••••••••••7c1e' },
          { label: 'Formular auswählen', value: 'Kundenaufnahme', select: true },
        ],
        button: 'Formular generieren',
      },
    },
    {
      title: 'Neues Formester-Formular prüfen',
      description:
        'Formester kopiert Ihre Fragen, Seitenumbrüche, Pflichtfelder und die Regeln zum Ein- und Ausblenden. Auch Felder für Unterschrift, Bewertung, Matrix, Tabelle und Datei-Upload werden übernommen. Zahlungs- und Produktfelder legen Sie neu an und passen dann die Regeln an, die sie verwenden. Regeln mit UND oder ODER laufen ab Formester Personal, für 12 $ im Monat bei jährlicher Zahlung.',
      visual: {
        items: [
          { text: 'Fragen und Seiten', status: 'Importiert', done: true },
          { text: 'Regeln zum Ein- und Ausblenden', status: 'Importiert', done: true },
          { text: 'Zahlungs- und Produktfelder', status: 'Neu anlegen', done: false },
        ],
      },
    },
    {
      title: 'Neues Formester-Formular teilen',
      description:
        'Richten Sie Ihre Freigaben und PDFs in Formester ein und senden Sie eine Testantwort. Laden Sie Ihre alten Einreichungen aus Formstack herunter, bevor Sie kündigen, denn der Import kopiert nur das Formular. Ersetzen Sie danach den Formstack-Link oder die Einbettung auf Ihrer Website.',
      visual: {
        items: [
          { text: 'Testantwort erhalten', status: 'Erledigt', done: true },
          { text: 'Alte Einreichungen heruntergeladen', status: 'Erledigt', done: true },
          { text: 'Neues Formular auf Ihrer Website', status: 'Erledigt', done: true },
        ],
      },
    },
  ],
}

const testimonialsHeading = [
  { text: 'Das sagen Teams ', highlight: false, color: '#475467', bold: false },
  { text: 'auf G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  // Verbatim excerpts from public G2 reviews (g2.com/products/formester/reviews), retrieved 13 Oct 2026.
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

const relatedTitle = [
  { text: 'Formstack-Konkurrenten ', highlight: false, color: '#475467', bold: false },
  { text: 'und Alternativen vergleichen', highlight: true, color: '#475467', bold: false },
]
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

const faqTitle = [{ text: 'Häufige Fragen zur Formstack Alternative', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Gibt es eine kostenlose Formstack Alternative?',
    body: 'Ja. Formester hat einen kostenlosen Tarif mit unbegrenzt vielen Formularen und Antworten, einem Unterschriftsfeld und Zahlungen über Stripe, PayPal oder Authorize.Net. Auch der KI-Formular-Generator und 100 Workflow-Läufe im Monat für Freigaben sind enthalten. PDF-Dokumente gibt es in Formester Business, für 45 $ im Monat bei jährlicher Zahlung.',
  },
  {
    id: 2,
    header: 'Was ist die beste Formstack Alternative?',
    body: 'Das hängt davon ab, wofür Sie Formstack nutzen. Formester passt zu Teams, die Formulare, Freigaben und automatisch befüllte PDFs in einem Tarif brauchen, für 45 $ im Monat bei jährlicher Zahlung. Docupilot passt zu Teams, die nur Dokumente brauchen. FormAssembly ist einen Blick wert, wenn Ihr Team in Salesforce arbeitet.',
  },
  {
    id: 3,
    header: 'Was kostet Formstack?',
    body: 'Formstack Forms kostet 83 $ im Monat bei jährlicher Zahlung oder 99 $ bei monatlicher Zahlung. Formstack Suite kostet 250 $ im Monat bei jährlicher Zahlung oder 299 $ bei monatlicher Zahlung. Formstack hat keinen kostenlosen Tarif, bietet aber eine 14-tägige kostenlose Testphase von Formstack Forms.',
  },
  {
    id: 4,
    header: 'Wie heißt Formstack heute? Ist Formstack dasselbe wie Intellistack?',
    body: 'Intellistack ist das Unternehmen hinter Formstack. Es hat sich im Juni 2025 von Formstack in Intellistack umbenannt. Die Produkte tragen weiterhin den Namen Formstack, darunter Formstack Forms, Formstack Documents und Formstack Sign.',
  },
  {
    id: 5,
    header: 'Welche Nachteile hat Formstack?',
    body: 'Die größten Nachteile von Formstack sind der Preis und die Limits der Tarife. Formstack hat keinen kostenlosen Tarif. Formstack Forms erlaubt 1 Nutzer, der Formulare erstellen kann, 25 Formulare und 1.000 Einreichungen pro Formular. Für Freigaben und Dokumente brauchen Sie Suite, für 250 $ im Monat bei jährlicher Zahlung.',
  },
  {
    id: 6,
    header: 'Kann ich meine Formulare von Formstack zu Formester übernehmen?',
    body: 'Ja. Wählen Sie in Formester „Formular importieren“ und dann „Aus Formstack importieren“, fügen Sie Ihr Formstack-Zugriffstoken ein und wählen Sie ein Formular aus. Für das Token braucht Ihr Formstack-Tarif API-Zugriff. Ohne API-Zugriff laden Sie Ihr Formular als PDF hoch, und die KI von Formester erstellt es für Sie. Der Free-Tarif enthält 2 KI-Formulare am Tag.',
  },
  {
    id: 7,
    header: 'Hat Formester Freigaben wie Formstack?',
    body: 'Ja. Formester hat einen Freigabe-Schritt, der alle Zuständigen per E-Mail anschreibt, und wer freigibt, braucht kein Konto. Sie können mehrere Stufen anlegen, zum Beispiel erst die Führungskraft und dann die Finanzabteilung. Freigaben gibt es in jedem Formester-Tarif, mit 100 Workflow-Läufen im Monat in Free und 10.000 in Business.',
  },
  {
    id: 8,
    header: 'Was ist eine gute Alternative zu Formstack Documents (WebMerge)?',
    body: 'Formester ist eine gute Alternative zu Formstack Documents, wenn Sie PDFs aus Formularantworten erstellen. Sie laden Ihr eigenes PDF hoch oder gestalten eines und platzieren dann die Formularfelder darauf. Jede Einreichung füllt das PDF aus, und Formester sendet es per E-Mail, speichert es in Google Drive oder bietet es zum Download an. Das gehört zu Formester Business, für 45 $ im Monat bei jährlicher Zahlung.',
  },
  {
    id: 9,
    header: 'Ist Formester HIPAA-konform wie Formstack?',
    body: 'Ja, im Enterprise-Tarif von Formester, der ein unterzeichnetes Business Associate Agreement (BAA) enthält. Formstack verkauft HIPAA als Add-on zu den Tarifen Forms und Suite.',
  },
  {
    id: 10,
    header: 'Was ist besser, Formstack oder Jotform?',
    body: 'Jotform ist besser, wenn Sie einen kostenlosen Tarif oder eine große Vorlagenbibliothek wollen. Formstack ist besser, wenn Ihr Team in Salesforce arbeitet oder fertige Dokumente als Word-Dateien braucht.',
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
    { property: 'article:modified_time', content: '2026-12-29' },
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
