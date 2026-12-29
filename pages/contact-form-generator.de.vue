<template>
  <div class="if-page">
    <AiHero
      type="Form"
      buttonText="Formular erstellen"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Von über ${USER_COUNT} Nutzern weltweit verwendet`"
      showTrustBadges
      class="page-component-item"
    />

    <CardGrid
      id="templates"
      eyebrow="Vorlagen"
      description="Wählen Sie die Vorlage, die am besten zu Ihren Anfragen passt, und ändern Sie dann Fragen, Farben und Logo. Die Vorlagen sind auf Englisch."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Hier finden Sie alle
      <NuxtLink :to="lp('/templates/categories/contact-forms/')">Vorlagen für Kontaktformulare (Englisch)</NuxtLink>.
      Ideen für die Gestaltung zeigen unsere
      <NuxtLink :to="lp('/blog/contact-form-design-tips-best-practices-and-examples/')"
        >Beispiele für Kontaktformulare (Englisch)</NuxtLink
      >.
    </p>

    <StickyStepsSection
      id="how-it-works"
      badge="So funktioniert es"
      heading="So erstellen Sie ein Kontaktformular für Ihre Website"
      description="Beginnen Sie mit dem Feld oben auf dieser Seite oder mit einer Vorlage. Legen Sie dann fest, wer die Antworten bekommt, und fügen Sie das Formular in Ihre Website ein."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <CardGrid
      id="websites"
      eyebrow="Passt zu Ihrer Website"
      description="Kopieren Sie den Code aus dem Tab „Einbetten“ und fügen Sie ihn in Ihre Seite ein. Das Formular passt sich an Handy und Computer an."
      columns="3"
      :title="websitesTitle"
      :cards="websiteCards"
      class="page-component-item"
    />
    <p class="if-note">
      Schreiben Sie Ihr HTML selbst? Vergleichen Sie die anderen Wege, ein
      <NuxtLink :to="lp('/blog/how-to-create-a-contact-form/')">Kontaktformular zu erstellen (Englisch)</NuxtLink>.
    </p>

    <AlternatingRows
      id="responses"
      eyebrow="Nachdem Ihnen jemand schreibt"
      background="var(--gray-25, #fcfcfd)"
      :title="responsesTitle"
      :rows="responsesRows"
      class="page-component-item"
    />
    <p class="if-note cfg-note">
      Im Business-Tarif können Sie außerdem
      <a :href="lp('/integrations/asana/') + '#capabilities'">Projektanfragen an Asana (Englisch)</a> als neue Aufgaben
      senden.
    </p>

    <ComparisonTable
      id="compare"
      eyebrow="Vergleich"
      colThem="Jotform"
      colThem2="Contact Form 7"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Hier finden Sie den ganzen Vergleich von
      <NuxtLink :to="lp('/jotform-alternative/')">Formester und Jotform</NuxtLink>. Oder vergleichen Sie
      <NuxtLink :to="lp('/blog/best-contact-form-plugins-for-wordpress/')"
        >Kontaktformular-Plugins für WordPress (Englisch)</NuxtLink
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
      heading="Fügen Sie noch heute ein Kontaktformular in Ihre Website ein"
      description="Erstellen Sie Ihr Formular kostenlos, legen Sie fest, wer die Antworten bekommt, und fügen Sie es in Ihre Seite ein."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.de'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const PAGE_URL = 'https://formester.com/de/kontaktformular-erstellen/'
const META_TITLE = 'Kontaktformular erstellen: online und kostenlos | Formester'
const META_DESCRIPTION =
  'Kontaktformular erstellen, kostenlos und online: beschreiben, was Sie brauchen, Empfänger festlegen und in WordPress, Wix oder jede andere Website einfügen.'
const DATE_MODIFIED = '2026-12-29'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const IMAGE_BASE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]
const image = (file, width, height, alt, className = 'if-shot') =>
  `<img src='${IMAGE_BASE}${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='${className}' />`

const heroTitle = [
  { text: 'Kontaktformular', highlight: true, color: '#000000', bold: false },
  { text: ' für Ihre Website online erstellen', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Beschreiben Sie, worum es in Ihren Anfragen geht, und die KI erstellt Ihr Kontaktformular. Fügen Sie es kostenlos in Ihre Website ein und erhalten Sie eine E-Mail, wenn Ihnen jemand schreibt.'
const heroPlaceholder =
  'Beschreiben Sie Ihr Kontaktformular. Beispiel: Ein Kontaktformular für einen Sanitärbetrieb. Frage nach Name, Telefonnummer, Adresse und was repariert werden muss.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Firmenwebsite',
    text: 'Erstelle ein Kontaktformular für die Website eines kleinen Unternehmens. Frage nach Name, E-Mail und Telefonnummer (optional). Füge eine Frage zum Thema mit Vertrieb, Support und Sonstiges hinzu. Am Ende stehen ein Nachrichtenfeld und eine Schaltfläche mit dem Text Nachricht senden.',
  },
  {
    id: 2,
    label: 'Angebotsanfrage',
    text: 'Erstelle ein Formular für Angebotsanfragen für eine Renovierungsfirma. Frage nach Name, E-Mail, Telefonnummer, gewünschter Leistung, Budgetrahmen und gewünschtem Beginn der Arbeiten. Füge ein Feld für Projektdetails und einen Datei-Upload für Fotos hinzu.',
  },
  {
    id: 3,
    label: 'Kundensupport',
    text: 'Erstelle ein Support-Kontaktformular für einen Onlineshop. Frage nach Name, E-Mail, Bestellnummer und Art des Problems: Lieferung, Rückgabe, beschädigter Artikel oder Sonstiges. Füge ein Nachrichtenfeld und einen Datei-Upload für Fotos hinzu.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Free-Tarif' },
  { id: 2, text: 'Keine Kreditkarte' },
  { id: 3, text: 'Ohne Programmieren' },
]

const templatesTitle = plain('Kostenlose Kontaktformulare für Ihre Website')
const template = (title, body, slug, file, height, alt) => ({
  title,
  body,
  mockHtml: image(file, 1600, height, alt, 'cfg-form'),
  link: lp(`/templates/${slug}/`),
  linkText: 'Vorlage ansehen',
})
const templateCards = [
  template(
    'Einfaches Kontaktformular',
    'Für jede Website, bei der eine Person die Antworten liest.',
    'contact-form-template-1660',
    '47210aebae47b235_simple-contact-form.de',
    1300,
    'Einfaches Kontaktformular mit Name, E-Mail, Telefon, einer Frage und einem Feld für Details',
  ),
  template(
    'Kontaktformular mit Themen',
    'Für Teams, die Fragen an Vertrieb, Support und Presse beantworten.',
    'contact-form',
    '0e69df5a0ed27b98_contact-form-with-topics.de',
    1302,
    'Kontaktformular mit einer Themenliste, damit die richtige Person die Antwort liest',
  ),
  template(
    'Anfrageformular',
    'Für Unternehmen mit mehreren Abteilungen oder Filialen.',
    'inquiry-form',
    '5f119083b678ad59_inquiry-form-by-department.de',
    1282,
    'Anfrageformular, in dem man eine Abteilung und eine Filiale auswählt',
  ),
  template(
    'Formular für Angebotsanfragen',
    'Für Leistungen, deren Preis vom Auftrag abhängt.',
    'quote-form',
    'ea4cc2be36d0108d_quote-request-form.de',
    1404,
    'Formular für Angebotsanfragen mit Leistung, Budget, Zeitraum und Projektdetails',
  ),
  template(
    'Rückruf-Formular',
    'Für alle, die lieber telefonieren.',
    'call-back-form-template',
    'fe09d1389450946c_callback-request-form.de',
    1076,
    'Rückruf-Formular mit Telefonnummer, Datum und Uhrzeit für den Anruf',
  ),
  template(
    'Support-Formular',
    'Für Probleme mit einem Produkt, mit Platz für ein Foto.',
    'technical-support-form-3069',
    'c8c9285cbf306a49_support-contact-form.de',
    1450,
    'Formular für technischen Support mit Produkt, Version, Problem und Foto',
  ),
]

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Kostenlos Kontaktformular erstellen', type: 'Primary' }]
// Real screenshots from the Formester app (demo data).
const howSteps = [
  {
    id: 1,
    title: 'Fragen prüfen',
    description:
      'Name, E-Mail und Nachricht reichen für die meisten Websites. Fügen Sie eine Frage zum Thema hinzu, wenn Vertrieb und Support von verschiedenen Personen beantwortet werden.',
    rawHtml: image(
      'c533c5f4d2f661a6_step-1-questions',
      1300,
      760,
      'Ein Kontaktformular im Formester-Editor, daneben die Einstellungen der Frage zum Thema',
    ),
  },
  {
    id: 2,
    title: 'Festlegen, wer die Antworten bekommt',
    description:
      'Sie erhalten für jede neue Antwort eine E-Mail. Soll sie auch an Ihr Team gehen, öffnen Sie „Automatisieren“, dann „E-Mail-Benachrichtigungen“, und tragen Sie die Adressen ein.',
    rawHtml: image(
      '52599de590344ea1_step-2-emails',
      1300,
      400,
      'E-Mail-Benachrichtigungen in Formester mit einer Person, die jede Antwort sofort erhält',
    ),
  },
  {
    id: 3,
    title: 'Automatische Antwort schreiben',
    description:
      'Ein Autoresponder sagt den Leuten, dass ihre Nachricht angekommen ist und wann Sie antworten. Er wird über Ihr eigenes E-Mail-Konto gesendet, verbinden Sie dieses also zuerst.',
    rawHtml: image(
      '3f9142df199bd5bf_step-3-reply',
      1300,
      1009,
      'Ein Autoresponder in Formester, der sich bedankt und eine Antwort innerhalb eines Werktags ankündigt',
    ),
  },
  {
    id: 4,
    title: 'In Ihre Website einfügen',
    description:
      'Veröffentlichen Sie das Formular und öffnen Sie den Tab „Einbetten“. Zeigen Sie es direkt auf der Seite, als Popup oder als Sidebar, klicken Sie dann auf „Code ansehen“ und kopieren Sie den Code.',
    rawHtml: image(
      'cbc1fcf1adc41f8b_step-4-embed',
      1300,
      760,
      'Der Tab „Einbetten“ in Formester mit einer Vorschau des Kontaktformulars und einer Liste von Website-Baukästen',
    ),
  },
]

const websitesTitle = plain('Kontaktformular in jede Website einfügen')
const websiteCards = [
  {
    title: 'WordPress',
    body: 'Installieren Sie das Formester-Plugin oder fügen Sie den Code in eine Seite ein.',
    link: lp('/blog/how-to-add-a-wordpress-contact-form-without-a-plugin/'),
    linkText: 'WordPress-Anleitung (Englisch)',
  },
  {
    title: 'Wix',
    body: 'Nutzen Sie die Formester-App für Wix oder fügen Sie den Code ein.',
    link: lp('/blog/how-to-embed-online-forms-in-wix-website/'),
    linkText: 'Wix-Anleitung (Englisch)',
  },
  {
    title: 'Shopify',
    body: 'Fügen Sie den Code in einen Abschnitt vom Typ Custom Liquid in Ihrem Shop ein.',
    link: lp('/blog/how-to-add-custom-forms-in-shopify/'),
    linkText: 'Shopify-Anleitung (Englisch)',
  },
  {
    title: 'Webflow',
    body: 'Ziehen Sie ein Embed-Element auf die Seite und fügen Sie den Code ein.',
    link: lp('/blog/how-to-add-a-form-to-webflow/'),
    linkText: 'Webflow-Anleitung (Englisch)',
  },
  {
    title: 'Canva',
    body: 'Wählen Sie unter Elements die Option Embed und fügen Sie den Code ein.',
    link: lp('/blog/how-to-add-a-contact-us-form-to-canva-website/'),
    linkText: 'Canva-Anleitung (Englisch)',
  },
  {
    title: 'Jede andere Website',
    body: 'Fügen Sie den Code überall dort ein, wo Ihre Website HTML erlaubt, oder teilen Sie einen Link zum Formular.',
    link: lp('/features/embed-forms/'),
    linkText: 'Formular einbinden: alle Möglichkeiten',
  },
]

const responsesTitle = plain('Alle Antworten an einem Ort')
const responsesRows = [
  {
    title: 'Jede Antwort später wiederfinden',
    body: 'E-Mails gehen im Postfach unter. Formester speichert jede Antwort auch in einer Tabelle, damit Ihr ganzes Team sieht, wer geschrieben hat und worum es ging.',
    bullets: [
      { text: 'Suchen Sie nach einem Namen oder filtern Sie nach Thema.' },
      { text: 'Laden Sie die Liste als CSV-Datei herunter.' },
      { text: 'Aktivieren Sie reCAPTCHA oder Cloudflare Turnstile gegen Spam, auch im Free-Tarif.' },
    ],
    link: lp('/features/spam-protection/'),
    linkText: 'Spam blockieren: so geht es (Englisch)',
    mediaHtml: image(
      'a32d9a98aef9b6f9_results',
      1300,
      450,
      'Antworten auf ein Kontaktformular in Formester, mit Name, E-Mail, Thema und Nachricht in jeder Zeile',
    ),
  },
  {
    title: 'Antworten an Ihre Tools senden',
    body: 'Verbinden Sie das Formular einmal, und jede neue Antwort wird automatisch eingetragen. Sie müssen Namen und E-Mail-Adressen nicht von Hand kopieren.',
    bullets: [
      { text: 'Google Sheets, Slack, Notion und Mailchimp funktionieren im Free-Tarif.' },
      { text: 'HubSpot ist in den kostenpflichtigen Tarifen enthalten.' },
      { text: 'Weitere Apps verbinden Sie über Zapier.' },
    ],
    link: lp('/blog/how-to-send-contact-form-data-to-google-sheets-free/'),
    linkText: 'Antworten an Google Sheets senden (Englisch)',
    mediaHtml: image(
      '20443b22c6b5f96e_integrations',
      1300,
      760,
      'Der Tab „Integrationen“ in Formester mit Airtable, Asana, Google Drive, Google Sheets und HubSpot',
    ),
  },
]

const compareTitle = plain('Formester, Jotform oder Contact Form 7?')
const compareDescription =
  'Jotform hat einen kostenlosen Tarif mit monatlichen Limits. Contact Form 7 ist ein kostenloses Plugin für Websites mit WordPress.'
const compareRows = [
  {
    feature: 'Wo es funktioniert',
    us: 'Jede Website oder als Link',
    them: 'Jede Website oder als Link',
    them2: 'Websites mit WordPress',
  },
  {
    feature: 'Formulare im kostenlosen Tarif',
    us: 'Unbegrenzt',
    them: '5',
    them2: 'Keine Tarife, das Plugin ist kostenlos',
  },
  {
    feature: 'Antworten im kostenlosen Tarif',
    us: 'Unbegrenzt',
    them: '100 pro Monat',
    them2: 'Per E-Mail an Sie',
  },
  {
    feature: 'Automatische Antwort',
    us: 'Mit eigenem Text',
    them: 'Mit eigenem Text',
    them2: 'Mit eigenem Text',
  },
  {
    feature: 'Wo Antworten gespeichert werden',
    us: 'In einer Tabelle mit Suche und Filter',
    them: 'In Ihrem Konto, bis zu 500 im kostenlosen Tarif',
    them2: 'Nur mit weiterem Plugin, zum Beispiel Flamingo',
  },
]

const testimonialsHeading = plain('Was andere über Formester sagen')
const testimonials = [
  {
    id: 1,
    name: 'Mark J.',
    position: 'Webmaster, small business (G2 review)',
    comment:
      'Formester ist eine einzige, einfach einzubindende Komplettlösung für Formular-zu-E-Mail, die alle Funktionen bietet, die meine Website braucht.',
  },
  {
    id: 2,
    name: 'Dr. Michele Ross',
    position: 'Founder, Infused Health',
    comment:
      'Die eingebetteten Formulare und Pop-ups von Paperform auf meinen Websites und denen meines Mannes habe ich schon durch Formester-Formulare ersetzt.',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'Endlich habe ich Formester gefunden, und ich bin froh darüber. Bei Layout und Flexibilität der Formulare war Formester besser als alle anderen.',
  },
]

const faqTitle = plain('Fragen zum Kontaktformular')
const faqList = [
  {
    id: 1,
    header: 'Was ist ein Online-Kontaktformular?',
    body: 'Ein Online-Kontaktformular ist ein kurzes Formular auf Ihrer Website, über das man Ihnen eine Nachricht schicken kann. Sie müssen Ihre E-Mail-Adresse nicht zeigen und bestimmen selbst, welche Angaben Sie brauchen.',
  },
  {
    id: 2,
    header: 'Ist der Kontaktformular-Generator von Formester kostenlos?',
    body: 'Ja. Der Free-Tarif von Formester enthält unbegrenzt viele Formulare, unbegrenzt viele Antworten, E-Mail-Benachrichtigungen und den KI-Formular-Generator. Kostenlose Formulare zeigen ein kleines Logo „Erstellt mit Formester“, das Sie in einem kostenpflichtigen Tarif entfernen können.',
  },
  {
    id: 3,
    header: 'Kann ich ein Kontaktformular ohne Programmieren erstellen?',
    body: 'Ja. Beschreiben Sie das Formular oder wählen Sie in Formester eine Vorlage und ändern Sie es, indem Sie auf die Fragen klicken. Für Ihre Website kopieren Sie einen einzigen Code und fügen ihn in Ihre Seite ein.',
  },
  {
    id: 4,
    header: 'Wohin gehen die Antworten aus meinem Kontaktformular von Formester?',
    body: 'Formester schickt Ihnen jede neue Antwort per E-Mail und speichert sie in Ihren Ergebnissen. Sie können weitere Empfänger hinzufügen oder die Antworten an Google Sheets, Slack und andere Tools senden.',
  },
  {
    id: 5,
    header: 'Wie verhindere ich Spam über mein Kontaktformular?',
    body: 'Fügen Sie Ihrem Formester-Formular reCAPTCHA oder Cloudflare Turnstile hinzu. Beides ist im Free-Tarif enthalten. In den kostenpflichtigen Tarifen gibt es zusätzlich einen KI-Spamschutz, der den Inhalt der Nachricht prüft.',
  },
  {
    id: 6,
    header: 'Kann man an ein Kontaktformular von Formester eine Datei anhängen?',
    body: 'Ja. Fügen Sie eine Frage mit Datei-Upload für Fotos, Screenshots oder Dokumente hinzu. Der Free-Tarif enthält 100 MB Speicherplatz für Dateien.',
  },
  {
    id: 7,
    header: 'Kann ich ein Kontaktformular ohne Website nutzen?',
    body: 'Ja. Jedes Formester-Formular hat einen eigenen Link und QR-Code. Setzen Sie den Link in Ihre E-Mail-Signatur oder Ihr Social-Media-Profil und drucken Sie den QR-Code auf ein Plakat oder eine Visitenkarte.',
  },
]

const ctaButtons = [
  { id: 1, link: SIGN_UP_URL, text: 'Kostenlos Kontaktformular erstellen', type: 'Primary', showArrow: true },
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
    name: 'Kontaktformular-Generator von Formester',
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
      { '@type': 'ListItem', position: 2, name: 'Kontaktformular erstellen', item: PAGE_URL },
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
<style scoped>
/* Same height for every form picture, whatever the length of the form. */
.if-page :deep(.cfg-form) {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 5 / 4;
  object-fit: cover;
  object-position: top;
  border-radius: 12px;
}
.cfg-note {
  max-width: none;
  background: var(--gray-25, #fcfcfd);
}
</style>
