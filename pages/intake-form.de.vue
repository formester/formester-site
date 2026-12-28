<template>
  <div class="if-page">
    <AiHero
      ref="hero"
      type="Form"
      buttonText="Formular erstellen"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals :label="`Von über ${TEAM_COUNT} Teams weltweit genutzt`" showTrustBadges class="page-component-item" />

    <CardGrid
      id="templates"
      eyebrow="Vorlagen"
      description="Wählen Sie die Vorlage, die am besten zu Ihrer Arbeit passt, und ändern Sie dann Fragen, Farben und Logo. Alle Vorlagen sind kostenlos. Die Vorlagen sind auf Englisch."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Hier finden Sie alle
      <NuxtLink :to="lp('/templates/categories/intake-forms/')">Vorlagen für Anfrageformulare (Englisch)</NuxtLink>. Sie
      erfassen Patientendaten? Wir bieten auch
      <NuxtLink :to="lp('/hipaa-compliant-form-builder/')">HIPAA-konforme Formulare (Englisch)</NuxtLink> mit einem
      unterzeichneten BAA.
    </p>

    <section id="example" class="if-sample page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Beispiel" :title="sampleTitle" :description="sampleDescription" />
        <div class="if-sample__grid">
          <div class="if-sample__form">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/fc78cc6d3e815b12_sample-client-intake-form.webp"
              alt="Beispiel für ein Anfrageformular in Formester, ausgefüllt für eine Bäckerei, mit Firma, Leistung, Projektziel, Budgetrahmen, Startdatum, Datei-Upload und Unterschrift"
              width="900"
              height="2331"
              loading="lazy"
            />
          </div>
          <ul class="if-sample__list">
            <li v-for="item in sampleQuestions" :key="item.question" class="if-sample__item">
              <h3 class="if-sample__question">{{ item.question }}</h3>
              <p class="if-sample__why">{{ item.why }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="So funktioniert es"
      heading="So erstellen Sie ein Anfrageformular online"
      description="Beschreiben Sie Ihr Formular im KI-Formular-Generator von Formester, nutzen Sie eine Vorlage oder beginnen Sie mit einem leeren Formular. Sie können jede Frage ändern, bevor ein Kunde sie sieht."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <section id="pdf-to-online-form" class="if-pdf page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Vom Papier ins Web" :title="pdfTitle" :description="pdfDescription" />
        <div class="if-pdf__grid">
          <figure class="if-pdf__figure">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/36a6a3a22d85204c_paper-intake-form.webp"
              alt="Ein Kundenaufnahmeformular auf Papier für ein Studio für Innenarchitektur, mit einem leeren Kasten für jede Antwort"
              width="1100"
              height="944"
              loading="lazy"
              class="if-shot"
            />
            <figcaption>Das PDF, das wir hochgeladen haben</figcaption>
          </figure>
          <LucideIcon name="arrow-right" :size="28" class="if-pdf__arrow" />
          <figure class="if-pdf__figure">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/c5f8a7e3e22f71f2_online-intake-form-from-pdf.webp"
              alt="Dasselbe Formular online in Formester, mit Feldern für Vorname, Nachname, E-Mail und Telefon"
              width="1100"
              height="944"
              loading="lazy"
              class="if-shot"
            />
            <figcaption>Das Online-Formular, das Formester daraus erstellt hat</figcaption>
          </figure>
        </div>
        <div class="if-pdf__action">
          <FButton variant="secondary" size="lg" @click="hero.fillPrompt(PDF_PROMPT)"
            >Mit Ihrem PDF ausprobieren</FButton
          >
        </div>
      </div>
    </section>

    <AlternatingRows
      id="answers"
      eyebrow="Nach dem Ausfüllen"
      background="var(--gray-25, #fcfcfd)"
      :title="answersTitle"
      :rows="answersRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="compare"
      eyebrow="Vergleich"
      colThem="Google Forms"
      colThem2="PDF per E-Mail"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Sie vergleichen noch andere Tools? Lesen Sie unsere Liste der
      <NuxtLink :to="lp('/blog/best-client-intake-form-software/')"
        >besten Software für Kundenaufnahmeformulare (Englisch)</NuxtLink
      >.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Alle Angaben schon vor dem ersten Gespräch"
      description="Erstellen Sie Ihr Anfrageformular kostenlos, senden Sie einen Link und behalten Sie die Antworten aller Kunden an einem Ort."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.de'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FButton from '@/components/UI/FButton.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import LucideIcon from '@/components/LucideIcon.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const PAGE_URL = 'https://formester.com/de/anfrageformular/'
const META_TITLE = 'Anfrageformular erstellen: online und kostenlos | Formester'
const META_DESCRIPTION =
  'Beschreiben Sie Ihr Anfrageformular oder laden Sie ein PDF hoch. Die KI erstellt es, Sie passen es an und teilen den Link. Kostenlos starten.'
const DATE_MODIFIED = '2026-12-24'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const PDF_PROMPT = 'Mach aus meinem PDF ein Online-Formular. Behalte dieselben Fragen bei.'

const hero = useTemplateRef('hero')

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

const heroTitle = [
  { text: 'Anfrageformular', highlight: true, color: '#000000', bold: false },
  { text: ' online und kostenlos erstellen', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Sagen Sie, was Sie über einen neuen Kunden, ein Projekt oder einen Lieferanten wissen müssen, und die KI erstellt das Anfrageformular. Sie können auch das PDF hochladen, das Sie jetzt nutzen.'
const heroPlaceholder =
  'Beschreiben Sie Ihr Formular. Beispiel: ein Anfrageformular für ein Designstudio mit Fragen zu Leistungen, Budget und Startdatum.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Neuer Kunde',
    text: 'Erstelle ein Anfrageformular für neue Kunden eines Designstudios. Frage nach Name, E-Mail, Firma, gewünschter Leistung, Projektzielen, Budgetrahmen und Startdatum. Füge einen Datei-Upload für Logo oder Briefing und eine Unterschrift hinzu.',
  },
  {
    id: 2,
    label: 'Projektanfrage',
    text: 'Erstelle ein Formular für Projektanfragen aus anderen Teams. Frage nach Name und E-Mail der anfragenden Person, Projektname, dem Problem, das es löst, Frist, Budget und Dateien.',
  },
  {
    id: 3,
    label: 'Neuer Lieferant',
    text: 'Erstelle ein Formular für neue Lieferanten. Frage nach Firmenname, Ansprechperson, E-Mail, Telefon, Geschäftsadresse, angebotenen Leistungen und Website. Füge einen Datei-Upload für Dokumente und eine Unterschrift hinzu.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Free-Tarif' },
  { id: 2, text: 'Keine Kreditkarte' },
  { id: 3, text: 'Kunden brauchen kein Konto' },
]

const templatesTitle = plain('Kostenlose Vorlagen für Anfrageformulare')
const template = (title, body, slug) => ({ title, body, link: lp(`/templates/${slug}/`), linkText: 'Vorlage ansehen' })
const templateCards = [
  template(
    'Kundenaufnahmeformular',
    'Für Agenturen, Beratung und Coaching. Fragt nach Kontaktdaten, Firma, Paket und Startdatum.',
    'client-intake-form',
  ),
  template(
    'Projektanfrage',
    'Für neue Projektanfragen. Sammelt die wichtigsten Angaben, das Budget und den Zeitplan an einem Ort.',
    'project-intake-form-12251',
  ),
  template(
    'Lieferantenformular',
    'Für neue Lieferanten. Sammelt Kontaktdaten, Leistungen und Vereinbarungen.',
    'vendor-intake-form-12268',
  ),
  template(
    'Marketing-Anfrage',
    'Für Kampagnenanfragen. Fragt nach dem Projekt, seinen Zielen und dem Budget.',
    'marketing-intake-form-12264',
  ),
  template(
    'Mandantenaufnahmebogen',
    'Für Kanzleien, die Personenschäden vertreten. Erfasst die Angaben zur Verletzung und zum Fall.',
    'personal-injury-intake-form-12255',
  ),
  template(
    'Kaufanfrage für Immobilien',
    'Für Maklerbüros. Fragt Kaufinteressierte nach ihrem Budget und der Art von Zuhause, die sie suchen.',
    'real-estate-buyer-intake-form-12262',
  ),
  template(
    'Bewerbungsformular',
    'Für Recruiting-Teams. Erfasst die Angaben aller Bewerbenden in einem Formular.',
    'recruiting-intake-form-12257',
  ),
  template(
    'Aufnahmeformular für Coaching',
    'Für Coaching und Training. Fragt nach dem Ziel und dem Aktivitätslevel.',
    'coaching-intake-form',
  ),
  template(
    'Kundenkarte für Friseursalons',
    'Für Friseursalons. Fragt nach früheren Haarbehandlungen und den Vorlieben.',
    'salon-client-intake-form-12260',
  ),
]

const sampleTitle = plain('Ein Beispielformular für neue Kunden, mit dem Grund für jede Frage')
const sampleDescription =
  'Bei langen Formularen springen Kunden ab. Fragen Sie nur, was Sie vor dem ersten Gespräch brauchen, und heben Sie den Rest für später auf.'
const sampleQuestions = [
  {
    question: 'Name und E-Mail',
    why: 'Beides brauchen Sie für die Antwort. Machen Sie daraus Pflichtfelder, damit nie ein Formular kommt, das Sie nicht beantworten können.',
  },
  {
    question: 'Firma',
    why: 'So können Sie sich vor dem Gespräch über die Firma informieren. Lassen Sie die Frage optional, denn nicht alle Kunden haben eine.',
  },
  {
    question: 'Wobei brauchen Sie Hilfe?',
    why: 'Geben Sie Ihre Leistungen als Auswahl vor. Kunden antworten mit einem Tippen, und Sie können die Anfragen nach Leistung sortieren.',
  },
  {
    question: 'Was soll dieses Projekt für Sie erreichen?',
    why: 'Manche fragen nach einer neuen Website, wollen aber eigentlich mehr Buchungen. Diese Frage zeigt Ihnen das echte Ziel.',
  },
  {
    question: 'Budgetrahmen',
    why: 'Bieten Sie Spannen an, dann geht die Antwort auch ohne genaue Zahl. So wissen Sie früh, ob der Auftrag passt.',
  },
  {
    question: 'Wann möchten Sie starten?',
    why: 'Sie können in Ihren Kalender schauen, bevor Sie zusagen.',
  },
  {
    question: 'Dateien, die uns helfen',
    why: 'Fragen Sie gleich nach Logo, Briefing oder Fotos, dann müssen Sie ihnen nicht per E-Mail nachlaufen.',
  },
  {
    question: 'Unterschrift',
    why: 'Fügen Sie sie hinzu, wenn der Kunde etwas zustimmen muss, zum Beispiel Ihren Bedingungen. Sonst lassen Sie sie weg.',
  },
]

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='if-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Kostenlos Anfrageformular erstellen', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Fragen schreiben',
    description:
      'Beginnen Sie mit den Kontaktdaten und fragen Sie dann nach dem Auftrag. Nutzen Sie eine Auswahlfrage, wenn Sie die wahrscheinlichen Antworten schon kennen, und machen Sie unverzichtbare Fragen zu Pflichtfeldern.',
    rawHtml: shot(
      '9e397fa6a4f34ffc_step-1-questions',
      1180,
      600,
      'Ein Formular für neue Kunden im Formester-Editor, mit den Auswahlmöglichkeiten für die Frage, wobei der Kunde Hilfe braucht',
    ),
  },
  {
    id: 2,
    title: 'Dateien und Unterschrift anfordern',
    description:
      'Fügen Sie ein Feld „Datei-Upload“ für Dokumente hinzu und ein Feld „Unterschrift“, wenn der Kunde unterschreiben muss. Beide gibt es im Free-Tarif, mit 100 MB Speicherplatz für Dateien.',
    rawHtml: shot(
      '60ff30ead3b48eed_step-2-files-signature',
      1180,
      600,
      'Felder für Datei-Upload und Unterschrift in einem Anfrageformular im Formester-Editor',
    ),
  },
  {
    id: 3,
    title: 'Festlegen, wer eine E-Mail bekommt',
    description:
      'Tragen Sie ein, wer von neuen Anfragen erfahren soll. In einem bezahlten Tarif können Sie eine Regel hinzufügen, damit Branding-Anfragen an eine Person gehen und Website-Anfragen an eine andere.',
    rawHtml: shot(
      '89016df0ac4730d1_step-3-emails',
      1100,
      336,
      'E-Mail-Benachrichtigungen in Formester, eingestellt auf eine Person, die direkt nach jeder Einreichung eine E-Mail bekommt',
    ),
  },
  {
    id: 4,
    title: 'Veröffentlichen und den Link senden',
    description:
      'Zum Veröffentlichen brauchen Sie ein kostenloses Konto. Kopieren Sie dann den Link in Ihre E-Mails, betten Sie das Formular in Ihre Website ein oder drucken Sie einen QR-Code für den Empfang.',
    rawHtml: shot(
      '2437b1ffd114d17a_step-4-share',
      1040,
      489,
      'Der Tab zum Teilen in Formester mit dem Link zum Formular, einem Button für den QR-Code und Symbolen für soziale Netzwerke',
    ),
  },
]

const pdfTitle = plain('Aus Ihrem PDF ein Online-Formular machen')
const pdfDescription =
  'Ein Papierformular muss gedruckt, ausgefüllt und wieder abgetippt werden. Hängen Sie Ihr PDF oder ein Foto des Formulars im KI-Formular-Generator von Formester an, und die KI macht aus den Fragen Felder, die man am Handy ausfüllen kann.'

const answersTitle = plain('Die Antworten aller Kunden an einem Ort')
const answersRows = [
  {
    title: 'Eine Zeile pro Kunde',
    body: 'In Formester sehen Sie unter „Ergebnisse“ alle, die das Formular ausgefüllt haben. Suchen Sie nach einem Namen, filtern Sie nach Leistung oder exportieren Sie die Liste als CSV-Datei.',
    bullets: [
      { text: 'Senden Sie eine automatische Antwort, damit Kunden wissen, dass ihr Formular angekommen ist.' },
      { text: 'Senden Sie mit einem Workflow eine Willkommens-E-Mail und einen weiteren Fragebogen.' },
      { text: 'Speichern Sie jedes Formular als PDF mit Ihrem eigenen Layout, im Business-Tarif.' },
    ],
    link: lp('/workflow-templates/client-intake-form-onboarding/'),
    linkText: 'Workflow für neue Kunden ansehen (Englisch)',
    mediaHtml: shot(
      '2fa30f60df48edf0_answers',
      1700,
      376,
      'Antworten aus dem Anfrageformular in Formester, eine Zeile pro Kunde mit Name, E-Mail, Firma und gewünschter Leistung',
    ),
  },
]

const compareTitle = plain('Formester, Google Forms oder ein PDF?')
const compareDescription =
  'Google Forms reicht für ein paar kurze Fragen. Die Lücken zeigen sich, wenn Kunden Dateien senden oder etwas unterschreiben müssen.'
const compareRows = [
  {
    feature: 'Kunde sendet Dateien',
    us: 'Im Formular, ohne Konto',
    them: 'Im Formular, nach Anmeldung bei Google',
    them2: 'Als zusätzliche E-Mail-Anhänge',
  },
  {
    feature: 'Kunde unterschreibt',
    us: 'Unterschriftsfeld, auch im Free-Tarif',
    them: 'Keine Unterschriftsfrage',
    them2: 'Druckt und scannt oder nutzt eine PDF-App',
  },
  {
    feature: 'Ihre Antworten',
    us: 'Eine Tabelle zum Suchen und Filtern',
    them: 'Eine Übersicht und ein Google Sheet',
    them2: 'Eine eigene Datei pro Kunde',
  },
  {
    feature: 'Aussehen',
    us: 'Eigene Farben, Schriften und eigenes Logo',
    them: 'Kopfzeilenbild, Designfarbe und Schriften',
    them2: 'Alles, was Sie gestalten können',
  },
]

const testimonialsHeading = plain('Was andere über Formester sagen')
const testimonials = [
  {
    id: 1,
    name: 'Jennifer Kerr B.',
    position: 'Founder & President, small business (G2 review)',
    comment:
      'Mit Formester ist es super einfach, Formulare zu erstellen und per Link an unsere Klienten, Kunden, Mitglieder und Mitarbeiter zu schicken.',
  },
  {
    id: 2,
    name: 'Bob L',
    position: 'Trustpilot review',
    comment:
      '… Kunden, die Online-Formulare tatsächlich GERN ausfüllen und absenden. … Ihr Unternehmen wirkt professionell, und Ihre Kunden werden es Ihnen danken!',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'Ich habe 5 bis 6 andere Lösungen ausprobiert … Beim Layout und bei der Flexibilität der Formulare war Formester besser als alle anderen.',
  },
  {
    id: 4,
    name: 'J Smith',
    position: 'Trustpilot review',
    comment:
      'Das mit Abstand beste Tool für Online-Formulare, das mir begegnet ist, und ich habe in den letzten zehn Jahren viele benutzt!!',
  },
  {
    id: 5,
    name: 'Linda S.',
    position: 'PhD Researcher (Capterra review)',
    comment: 'Ich muss nicht mehr stundenlang Formulare bauen, denn das erledigt die KI für mich.',
  },
  {
    id: 6,
    name: 'Ferenc Nagy',
    position: 'Trustpilot review',
    comment:
      'Ich konnte mein Angebotsformular komplett an meine Bedürfnisse anpassen. Ein besseres Programm für Formulare kann ich mir kaum vorstellen.',
  },
  {
    id: 7,
    name: 'BDunc',
    position: 'Trustpilot review',
    comment:
      'Dieses Programm ist genau das, was wir für unser Konfigurations- und Preisformular brauchten! Super einfach zu erstellen und benutzerfreundlich.',
  },
  {
    id: 8,
    name: 'John Kelly',
    position: 'Trustpilot review',
    comment:
      'Ich spreche nicht gern mit einer Maschine oder KI, aber hier spricht man in Echtzeit mit einem Menschen … Ich empfehle es wärmstens!',
  },
]

const faqTitle = plain('Fragen zu Anfrageformularen')
const faqList = [
  {
    id: 1,
    header: 'Was ist ein Anfrageformular?',
    body: 'Ein Anfrageformular sammelt die Angaben, die Sie brauchen, bevor Sie mit jemandem zusammenarbeiten. Bei neuen Kunden fragt es meist nach Kontaktdaten, dem Bedarf, dem Budget und dem gewünschten Start. Manche nennen es auch Aufnahmeformular, Neukundenformular oder Kundenfragebogen.',
  },
  {
    id: 2,
    header: 'Kann ich mit Formester kostenlos ein Anfrageformular erstellen?',
    body: 'Ja. Der Free-Tarif von Formester enthält unbegrenzt viele Formulare, unbegrenzt viele Antworten, Unterschriften und 100 MB Speicherplatz für Dateien. Kostenlose Formulare zeigen ein kleines Badge „Erstellt mit Formester“, das Sie in einem bezahlten Tarif entfernen können.',
  },
  {
    id: 3,
    header: 'Kann ich mit Formester ein Anfrageformular ohne Anmeldung erstellen?',
    body: 'Auf dieser Seite von Formester können Sie ein Anfrageformular ohne Konto erstellen und in der Vorschau ansehen. Um es zu veröffentlichen und Antworten zu sammeln, brauchen Sie ein kostenloses Konto. Eine Kreditkarte brauchen Sie nicht.',
  },
  {
    id: 4,
    header: 'Brauchen Kunden ein Formester-Konto, um das Formular auszufüllen?',
    body: 'Nein. Kunden öffnen Ihren Formester-Link am Handy oder Computer, füllen das Formular aus und senden es ab. Sie müssen sich nicht anmelden und nichts installieren.',
  },
  {
    id: 5,
    header: 'Kann Formester aus einem Word-Dokument ein Online-Formular machen?',
    body: 'Ja, wenn Sie das Word-Dokument vorher als PDF speichern. Der KI-Formular-Generator von Formester liest PDFs und Bilder bis je 10 MB, aber keine Word-Dateien.',
  },
  {
    id: 6,
    header: 'Kann ein Formester-Formular verschiedenen Kunden verschiedene Fragen zeigen?',
    body: 'Ja, in jedem bezahlten Tarif. Die bedingte Logik von Formester blendet eine Frage je nach einer früheren Antwort ein oder aus. Zum Beispiel sehen nur Kunden, die „Website“ wählen, die Frage nach ihrer jetzigen Website.',
  },
  {
    id: 7,
    header: 'Können Kunden ein Formester-Formular speichern und später fertig ausfüllen?',
    body: 'Ja, im Business-Tarif. Formester speichert, was sie bisher ausgefüllt haben, und sie können das Formular später fertig ausfüllen.',
  },
  {
    id: 8,
    header: 'Kann ich Formester für Aufnahmebögen von Patienten nutzen?',
    body: 'Ja. Formester bietet im Enterprise-Tarif HIPAA-konforme Formulare mit einem unterzeichneten Business Associate Agreement (BAA). Sprechen Sie mit uns, bevor Sie Patientendaten erfassen, dann richten wir es gemeinsam mit Ihnen ein.',
  },
]

const ctaButtons = [
  { id: 1, link: SIGN_UP_URL, text: 'Kostenlos Anfrageformular erstellen', type: 'Primary', showArrow: true },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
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
    name: 'Formester Anfrageformular-Generator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
      { '@type': 'ListItem', position: 2, name: 'Anfrageformular', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped src="../assets/css/pages/intake-form.css"></style>
