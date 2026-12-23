<template>
  <div>
    <AiHero
      type="Form"
      buttonText="Meinen Vertrag als Formular erstellen"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals :label="`Von über ${TEAM_COUNT} Teams weltweit genutzt`" showTrustBadges class="page-component-item" />

    <StickyStepsSection
      id="how-it-works"
      badge="So funktioniert es"
      heading="So können Sie einen Vertrag online erstellen"
      description="Formester ist ein Vertragsgenerator auf Basis von Formularen. Ihr Kunde füllt ein Formular aus und unterschreibt es am Bildschirm. Seine Antworten und seine elektronische Unterschrift füllen dann Ihr Vertrags-PDF aus. Das Formular zu erstellen und E-Signaturen einzusammeln ist kostenlos. Das signierte Vertrags-PDF gibt es im Business-Tarif."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <section id="example" class="cg-example page-component-item">
      <div class="cg-example__inner">
        <SectionHeader eyebrow="Echtes Ergebnis" :title="exampleTitle" :description="exampleDescription" />
        <figure class="cg-example__figure">
          <img
            src="https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp"
            alt="Ein leerer Dienstleistungsvertrag für Freelancer neben demselben PDF, ausgefüllt mit den Formularantworten eines Kunden und seiner gezeichneten Unterschrift"
            width="1440"
            height="755"
            loading="lazy"
            class="cg-example__img"
          />
          <figcaption class="cg-example__caption">
            Links: das Vertrags-PDF, das Sie hochladen. Rechts: dasselbe PDF, nachdem ein Kunde das Formular ausgefüllt
            und unterschrieben hat.
          </figcaption>
        </figure>
        <p class="cg-example__more">
          Sie vergleichen Tools? So schneidet Formester im Vergleich mit
          <NuxtLink :to="lp('/blog/best-document-generation-software/')"
            >anderen Tools zur Dokumentenerstellung (Englisch)</NuxtLink
          >
          ab.
        </p>
      </div>
    </section>

    <CardGrid
      id="templates"
      eyebrow="Vertragsvorlagen"
      description="Jede Vorlage enthält das Formular und das dazugehörige Vertrags-PDF, bereits miteinander verbunden. Öffnen Sie eine Vorlage, ändern Sie Wortlaut und Branding und teilen Sie den Link. Das Formular ist kostenlos, für das ausgefüllte PDF brauchen Sie einen kostenpflichtigen Tarif. Die Vorlagen sind auf Englisch."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="templatesTitle"
      :cards="templateCards"
      class="cg-templates page-component-item"
    />
    <div class="cg-more">
      <p class="cg-more__list">
        Weitere Vorlagen mit PDF (Englisch):
        <NuxtLink :to="lp('/templates/business-quote-agreement-57744/')">Geschäftsangebot</NuxtLink>,
        <NuxtLink :to="lp('/templates/construction-quote-agreement-57742/')">Bauangebot</NuxtLink>,
        <NuxtLink :to="lp('/templates/roofing-quote-agreement-57743/')">Dachdecker-Angebot</NuxtLink>,
        <NuxtLink :to="lp('/templates/landscaping-quote-agreement-58317/')">Gartenbau-Angebot</NuxtLink>,
        <NuxtLink :to="lp('/templates/painting-quote-agreement-58334/')">Maler-Angebot</NuxtLink>,
        <NuxtLink :to="lp('/templates/cleaning-quote-agreement-58333/')">Reinigungsangebot</NuxtLink> und
        <NuxtLink :to="lp('/templates/prenuptial-agreement-pdf-form-template-49910/')">Ehevertrag</NuxtLink>.
      </p>
      <NuxtLink :to="lp('/templates/categories/contract/')" class="cg-more__link">
        Alle Vertragsvorlagen ansehen (Englisch) <span aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>

    <CardGrid
      id="delivery"
      eyebrow="Zustellung"
      description="Das Vertrags-PDF entsteht, sobald der Kunde das Formular absendet. Senden Sie es an alle, die es brauchen, oder legen Sie es dort ab, wo Ihr Team arbeitet."
      columns="3"
      :title="deliveryTitle"
      :cards="deliveryCards"
      class="page-component-item"
    />

    <CardGrid
      id="ai"
      eyebrow="KI-Vertragsgenerator"
      description="Die KI nimmt Ihnen die Einrichtung ab. Den Wortlaut des Vertrags schreiben und prüfen weiterhin Sie."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="aiTitle"
      :cards="aiCards"
      class="page-component-item"
    />

    <CardGrid
      id="details"
      eyebrow="Vertragsangaben"
      description="Die Formularfelder, die Sie schon kennen, decken die Teile eines Vertrags ab, die sich von Kunde zu Kunde ändern."
      columns="3"
      :title="detailsTitle"
      :cards="detailCards"
      class="page-component-item"
    />

    <CardGrid
      id="who-uses-it"
      eyebrow="Wer es nutzt"
      description="Alle, die dieselbe Vereinbarung an verschiedene Personen schicken und von jeder ausgefüllt und unterschrieben zurückbekommen müssen."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="whoTitle"
      :cards="whoCards"
      class="page-component-item"
    />

    <section id="compare" class="cg-compare page-component-item">
      <div class="cg-compare__inner">
        <SectionHeader
          eyebrow="Vergleich von Vertragsgeneratoren"
          :title="compareTitle"
          :description="compareDescription"
        />
        <div class="cg-compare__scroll">
          <table class="cg-compare__table">
            <thead>
              <tr>
                <th scope="col">Tool</th>
                <th scope="col">So entsteht der Vertrag</th>
                <th scope="col">Gut zu wissen</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in compareRows" :key="row.tool">
                <th scope="row">{{ row.tool }}</th>
                <td>{{ row.how }}</td>
                <td>{{ row.know }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="cg-compare__note">
          Tarife und Limits ändern sich, prüfen Sie deshalb vor Ihrer Entscheidung die Preisseite des jeweiligen Tools.
          Sie suchen bei Jotform mehr als Verträge? Lesen Sie unsere Seite
          <NuxtLink :to="lp('/jotform-alternative/')">Jotform-Alternative</NuxtLink>.
        </p>
      </div>
    </section>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <p class="cg-legal page-component-item">
      Formester bietet Software und keine Rechtsberatung. Vorlagen und mit KI erstellte Formulare sind Ausgangspunkte.
      Lassen Sie deshalb jeden wichtigen Vertrag von einer Anwältin oder einem Anwalt prüfen, bevor Sie ihn verwenden.
    </p>

    <CtaDark
      badge="Kostenlos starten"
      heading="Machen Sie aus Ihrer nächsten Kundenvereinbarung ein signiertes PDF"
      description="Erstellen Sie das Vertragsformular kostenlos, verbinden Sie Ihr Vertrags-PDF im Business-Tarif und teilen Sie einen einzigen Link."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.de'
import AiHero from '@/components/features/AiHero.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const PAGE_URL = 'https://formester.com/de/vertrag-erstellen/'
const META_TITLE = 'Vertrag erstellen online: Vertragsgenerator | Formester'
const META_DESCRIPTION =
  'Vertrag online erstellen: Vorlage wählen, Formular per KI bauen, E-Signaturen sammeln, signiertes PDF erhalten. Gratis, signierte PDFs im Business-Tarif.'
const DATE_MODIFIED = '2026-12-23'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp'

const BRAND = '#6434d0'
const BRAND_BG = '#f0ebfa'

const pill = (text, fg, bg) =>
  `<span style='font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const mockBox = (label, detail) =>
  `<div style='background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:11px 12px;text-align:left;'><div style='font-size:11px;color:#697586;margin-bottom:4px;'>${label}</div><div style='font-size:12px;color:#101828;line-height:1.45;'>${detail}</div></div>`

// Hero: the live AI form generator. It builds the contract form; the PDF is set up in the PDF Editor (Business).
const heroTitle = [
  { text: 'Vertrag erstellen: aus einem einfachen Formular wird ', highlight: false, color: '#000000', bold: false },
  { text: 'ein signiertes Vertrags-PDF', highlight: true, color: '#000000', bold: false },
]
const heroDescription =
  'Sie möchten einen Vertrag erstellen? Beschreiben Sie ihn, und die KI baut das Formular, das Ihr Kunde ausfüllt und unterschreibt. Verbinden Sie Ihr Vertrags-PDF, dann wird jede signierte Antwort zu einem ausgefüllten Vertrag, der an Sie und Ihren Kunden geht.'
const heroPlaceholder =
  'Beschreiben Sie Ihren Vertrag. Beispiel: Ein Webdesign-Vertrag für Freelancer mit Kundendaten, Projektumfang, Honorar, Startdatum, Zahlungsbedingungen und Unterschrift.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    id: 1,
    label: 'Freelancer-Vertrag',
    text: 'Erstelle ein Formular für einen Webdesign-Vertrag für Freelancer mit Kundenname, E-Mail, Firma, Projektumfang, Honorar, Startdatum, Zahlungsbedingungen, einem Kontrollkästchen für die Bedingungen und einem Unterschriftsfeld.',
  },
  {
    id: 2,
    label: 'NDA',
    text: 'Erstelle ein Formular für eine Geheimhaltungsvereinbarung mit Name, Firma und Adresse der anderen Partei, dem Zweck der Informationsweitergabe, einem Kontrollkästchen für die Zustimmung und einem Unterschriftsfeld.',
  },
  {
    id: 3,
    label: 'Dienstleistungsvertrag',
    text: 'Erstelle ein Formular für einen Dienstleistungsvertrag einer Marketingagentur mit Kundendaten, Leistungen, monatlichem Honorar, Vertragsbeginn, Zahlungsbedingungen und einem Unterschriftsfeld.',
  },
  {
    id: 4,
    label: 'Mietvertrag',
    text: 'Erstelle ein Formular für einen Wohnungsmietvertrag mit Name und Kontaktdaten der Mieterin oder des Mieters, Adresse der Immobilie, monatlicher Miete, Kaution, Mietbeginn und Mietende sowie einem Unterschriftsfeld.',
  },
  {
    id: 5,
    label: 'Fotografie-Vertrag',
    text: 'Erstelle ein Formular für einen Fotografie-Vertrag mit Kundendaten, Veranstaltungsdatum, Ort, Paket, Honorar, Anzahlung, einem Kontrollkästchen für die Nutzungsbedingungen und einem Unterschriftsfeld.',
  },
  {
    id: 6,
    label: 'Arbeitsvertrag',
    text: 'Erstelle ein Formular für einen Arbeitsvertrag mit Name der Mitarbeiterin oder des Mitarbeiters, Jobtitel, Startdatum, Gehalt, Arbeitsort, einem Kontrollkästchen für die Annahme und einem Unterschriftsfeld.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Vertragsformulare und E-Signaturen kostenlos' },
  { id: 2, text: 'Keine Kreditkarte' },
  { id: 3, text: 'Signierte Vertrags-PDFs im Business-Tarif' },
]

// Section: how it works. Real screenshots from the Formester app (demo data).
const howButtons = [{ link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true }]
// Images live in the CMS media library (Blog posts/how-to-auto-fill-and-sign-pdfs-with-a-form).
const SHOT_URLS = {
  'form-with-signature':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/021d1a77ccdba7fe_form-with-signature.webp',
  'pdf-editor-start-options':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/f810e3fb01516ce9_pdf-editor-start-options.webp',
  'pdf-editor-place-fields':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  'pdf-settings': 'https://formester-strapi.s3.ap-south-1.amazonaws.com/64abf4909be9a42e_pdf-settings.webp',
}
const shot = (file, w, h, alt) =>
  `<img src='${SHOT_URLS[file]}' alt='${alt}' width='${w}' height='${h}' loading='lazy' class='cg-step-img' />`
const howSteps = [
  {
    title: 'Vertragsformular erstellen',
    description:
      'Erstellen Sie es oben mit der KI, starten Sie mit einer Vertragsvorlage oder fügen Sie die Felder selbst hinzu: Kundenname, Projekt, Honorar, Startdatum und ein Unterschriftsfeld.',
    rawHtml: shot(
      'form-with-signature',
      1280,
      1440,
      'Ein Formester-Formular für einen Freelancer-Vertrag mit Kundenname, E-Mail, Firma, Projekt, Startdatum, Honorar und einem Unterschriftsfeld',
    ),
  },
  {
    title: 'Vertrags-PDF hinzufügen',
    description:
      'Öffnen Sie im Formular den PDF-Editor. Laden Sie den Vertrag hoch, den Sie schon verwenden, gestalten Sie einen neuen von Grund auf oder beschreiben Sie ihn und lassen Sie die KI einen ersten Entwurf anlegen. Der PDF-Editor gehört zum Business-Tarif.',
    rawHtml: shot(
      'pdf-editor-start-options',
      1280,
      545,
      'Der Formester PDF-Editor fragt, wie das PDF erstellt werden soll: von Grund auf, PDF hochladen oder mit KI erstellen',
    ),
  },
  {
    title: 'Antworten und Unterschrift platzieren',
    description:
      'Ziehen Sie jedes Formularfeld auf die Zeile, in die seine Antwort gehört, und setzen Sie das Unterschriftsfeld auf die Unterschriftszeile.',
    rawHtml: shot(
      'pdf-editor-place-fields',
      1280,
      980,
      'Formularfelder, im Formester PDF-Editor auf einem hochgeladenen Dienstleistungsvertrag für Freelancer platziert, mit einem Unterschriftsfeld auf der Unterschriftszeile',
    ),
  },
  {
    title: 'Link teilen',
    description:
      'Senden Sie den Formularlink an Ihren Kunden. Sobald er unterschreibt und absendet, erstellt Formester das ausgefüllte Vertrags-PDF und schickt es an die von Ihnen gewählten Empfänger.',
    rawHtml: shot(
      'pdf-settings',
      1280,
      794,
      'Formester PDF-Einstellungen mit aktiviertem Download für Befragte, einem eigenen PDF-Dateinamen und Verbundenes PDF als Standard-PDF-Typ',
    ),
  },
]

// Section: blank vs filled proof.
const exampleTitle = [
  { text: 'Ein Vertrag, ', highlight: false, color: '#475467', bold: false },
  { text: 'von jedem Kunden ausgefüllt', highlight: true, color: '#475467', bold: false },
]
const exampleDescription =
  'Sie richten den Vertrag einmal ein. Jeder Kunde, der das Formular ausfüllt, erhält denselben Vertrag mit seinen eigenen Angaben und seiner Unterschrift.'

// Section: contract templates that ship with a connected PDF (constants/pdf-templates.js).
const templatesTitle = [
  { text: 'Kostenlose Vertragsvorlagen ', highlight: false, color: '#475467', bold: false },
  { text: 'mit fertigem PDF', highlight: true, color: '#475467', bold: false },
]
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com'
const pdfPreview = (file, alt) =>
  `<img src='${S3}/${file}' alt='${alt}' width='354' height='500' loading='lazy' class='cg-pdf-preview' />`
const templateCards = [
  {
    tag: 'Freelancer',
    tagColor: 'violet',
    title: 'Freelancer-Vertrag',
    body: 'Kunde, Projekt, Honorar und Startdatum fließen in einen Freelancer-Vertrag mit der Unterschrift des Kunden.',
    mockHtml: pdfPreview(
      'small_freelance_contract_page_0001_3533bd09dc.jpg',
      'Erste Seite des Freelancer-Vertrags-PDFs, das zur Vorlage gehört',
    ),
    link: lp('/templates/freelance-contract-51961/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Webdesign',
    tagColor: 'blue',
    title: 'Webdesign-Vertrag',
    body: 'Umfang, Zeitplan und Zahlungsbedingungen für ein Website-Projekt, vom Kunden unterschrieben.',
    mockHtml: pdfPreview(
      'small_webdesign_contract_page_0001_a5724cfdf8.jpg',
      'Erste Seite des Webdesign-Vertrags-PDFs, das zur Vorlage gehört',
    ),
    link: lp('/templates/web-design-contract-51964/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'NDA',
    tagColor: 'green',
    title: 'NDA (Geheimhaltungsvereinbarung)',
    body: 'Die andere Partei trägt ihre Angaben ein und unterschreibt, und jede Einreichung ergibt eine fertige NDA.',
    mockHtml: pdfPreview(
      'small_nda_agreement_page_0001_97536e320e.jpg',
      'Erste Seite des NDA-PDFs, das zur Vorlage gehört',
    ),
    link: lp('/templates/nda-agreement-pdf-form-template-49898/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Dienstleistungen',
    tagColor: 'amber',
    title: 'Gesellschaftsvertrag',
    body: 'Gesellschafter, Anteile und Aufgaben in einer Vereinbarung, die jeder Gesellschafter unterschreibt.',
    mockHtml: pdfPreview(
      'small_business_contract_page_0001_e468fdaeab.jpg',
      'Erste Seite des Gesellschaftsvertrags-PDFs, das zur Vorlage gehört',
    ),
    link: lp('/templates/partnership-agreement-pdf-form-template-49909/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Verkauf',
    tagColor: 'rose',
    title: 'Autokaufvertrag',
    body: 'Käufer, Verkäufer, Fahrzeug und Preis in einem Kaufvertrag, den beide Seiten unterschreiben.',
    mockHtml: pdfPreview(
      'small_vehicle_sale_agreement_page_0001_a2c2f4198b.jpg',
      'Erste Seite des Autokaufvertrags-PDFs, das zur Vorlage gehört',
    ),
    link: lp('/templates/private-car-sale-agreement-pdf-form-49928/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'HR',
    tagColor: 'blue',
    title: 'Arbeitsvertrag',
    body: 'Position, Gehalt und Startdatum für eine neue Mitarbeiterin oder einen neuen Mitarbeiter, unterschrieben vor dem ersten Tag.',
    mockHtml: pdfPreview(
      'small_employement_agreement_page_0001_04e655927e.jpg',
      'Erste Seite des Arbeitsvertrags-PDFs, das zur Vorlage gehört',
    ),
    link: lp('/templates/employee-agreement-pdf-form-49926/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Kreativ',
    tagColor: 'violet',
    title: 'Fotografie-Vertrag',
    body: 'Ein Vertrag, den Ihre Fotografie-Kunden ausfüllen und unterschreiben, bevor Sie den Termin fest einplanen.',
    mockHtml: pdfPreview(
      'small_photo_agreement_page_0001_80bc50bf8e.jpg',
      'Erste Seite des Fotografie-Vertrags-PDFs, das zur Vorlage gehört',
    ),
    link: lp('/templates/photography-services-contract-template-51951/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Angebot',
    tagColor: 'green',
    title: 'Dienstleistungsangebot',
    body: 'Leistungen und Preise, die Ihr Kunde prüft, annimmt und in einem Schritt unterschreibt.',
    mockHtml: pdfPreview(
      'small_service_quote_agreement_page_0001_b89b89c5aa.jpg',
      'Erste Seite des Dienstleistungsangebot-PDFs, das zur Vorlage gehört',
    ),
    link: lp('/templates/service-quote-agreement-57745/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Bau',
    tagColor: 'amber',
    title: 'Bauvertrag',
    body: 'Umfang, Preis, Zahlungsplan und Fristen für ein Bau- oder Renovierungsprojekt.',
    mockHtml: pdfPreview(
      'small_construction_contract1_page_0001_aab4848c50.jpg',
      'Erste Seite des PDFs, das zur Vorlage gehört: Bauvertrag',
    ),
    link: lp('/templates/construction-contract-agreement-pdf-form-50101/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Firma',
    tagColor: 'violet',
    title: 'Gesellschaftsvertrag (LLC)',
    body: 'Aufgaben der Gesellschafter, Anteile und wie Entscheidungen getroffen werden.',
    mockHtml: pdfPreview(
      'small_operating_agreement_page_0001_7d630d49e0.jpg',
      'Erste Seite des PDFs, das zur Vorlage gehört: Gesellschaftsvertrag (LLC)',
    ),
    link: lp('/templates/llc-operating-agreement-pdf-form-50096/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Verkauf',
    tagColor: 'rose',
    title: 'Verkaufsangebot',
    body: 'Preise, Liefertermine und Zahlungsbedingungen, die Ihr Kunde prüft.',
    mockHtml: pdfPreview(
      'small_sales_quote_page_0001_d838a87e52.jpg',
      'Erste Seite des PDFs, das zur Vorlage gehört: Verkaufsangebot',
    ),
    link: lp('/templates/sales-quote-agreement-58328/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Catering',
    tagColor: 'green',
    title: 'Catering-Angebot',
    body: 'Menüauswahl, Preis pro Person und Personalkosten für eine Veranstaltung.',
    mockHtml: pdfPreview(
      'small_caterign_page_0001_55f8d412c1.jpg',
      'Erste Seite des PDFs, das zur Vorlage gehört: Catering-Angebot',
    ),
    link: lp('/templates/catering-quote-agreement-58330/'),
    linkText: 'Vorlage verwenden',
  },
]

// Section: who uses it. No stats, only the situations the page is built for.
const whoTitle = [
  { text: 'Wer diesen ', highlight: false, color: '#475467', bold: false },
  { text: 'Vertragsgenerator nutzt', highlight: true, color: '#475467', bold: false },
]
const whoCards = [
  {
    tag: 'Freelancer',
    tagColor: 'violet',
    title: 'Die Unterschrift vor dem Start',
    body: 'Senden Sie jedem neuen Kunden denselben Freelancer- oder Webdesign-Vertrag. Er trägt seine Angaben ein und unterschreibt, und Sie erhalten das fertige PDF.',
  },
  {
    tag: 'Agenturen',
    tagColor: 'blue',
    title: 'Ein Dienstleistungsvertrag, viele Kunden',
    body: 'Pflegen Sie eine Vereinbarung für Ihre Retainer und Projekte. Jeder Kunde trägt Firma, Umfang und Honorar ein, und Ihr Team erhält eine signierte Kopie.',
  },
  {
    tag: 'Kleine Unternehmen',
    tagColor: 'green',
    title: 'Mietverträge, NDAs und Personalunterlagen',
    body: 'Holen Sie unterschriebene NDAs, Mietverträge und Arbeitsverträge über einen Link ein, ohne zu drucken oder zu scannen.',
  },
]

// Section: comparison. Based on each vendor's public pages (Square Contracts, Jotform Sign, Docusign pricing), Oct 2026.
const compareTitle = [
  { text: 'Vertragsgenerator: ', highlight: false, color: '#475467', bold: false },
  { text: 'Formester im Vergleich mit Square, Jotform und Docusign', highlight: true, color: '#475467', bold: false },
]
const compareDescription =
  'Jedes Tool geht von einem anderen Ausgangspunkt aus. Wählen Sie das, das zu Ihrer bisherigen Arbeitsweise passt.'
const compareRows = [
  {
    tool: 'Formester',
    how: 'Ihr Kunde füllt ein Formular aus und unterschreibt es, und die Antworten füllen Ihr Vertrags-PDF aus.',
    know: 'Das Formular zu erstellen und E-Signaturen einzusammeln ist kostenlos. Das ausgefüllte, signierte PDF gibt es im Business-Tarif.',
  },
  {
    tool: 'Square Contracts',
    how: 'Verträge im Square Dashboard erstellen und anpassen.',
    know: 'Square wirbt damit, dass das Erstellen von Verträgen kostenlos ist. Es ist für Unternehmen gedacht, die Square schon nutzen.',
  },
  {
    tool: 'Jotform',
    how: 'Mit einer Bibliothek von Vertragsvorlagen starten und Unterschriften mit Jotform Sign einsammeln.',
    know: 'Eine große Vorlagenbibliothek. Limits für Signaturen und Einreichungen hängen von Ihrem Jotform-Tarif ab.',
  },
  {
    tool: 'Docusign',
    how: 'Ein anderswo geschriebenes Dokument hochladen, Unterschriftsfelder hinzufügen und zur Unterschrift senden.',
    know: 'Gebaut für das Unterschreiben und die Verwaltung von Vereinbarungen. Der Personal-Tarif enthält 5 Envelopes pro Monat.',
  },
]

// Section: delivery. Each card is a real place in the app where the Connected PDF is sent or stored.
const deliveryTitle = [
  { text: 'Wohin der signierte Vertrag ', highlight: false, color: '#475467', bold: false },
  { text: 'geht', highlight: true, color: '#475467', bold: false },
]
const deliveryCards = [
  {
    tag: 'Kopie für den Kunden',
    tagColor: 'violet',
    title: 'Per E-Mail an die unterzeichnende Person',
    body: 'Hängen Sie das Vertrags-PDF an die automatische Antwort an, damit Ihr Kunde seine signierte Kopie erhält, sobald er absendet.',
    mockHtml: mockBox('Automatische Antwort', 'Ihr signierter Vertrag ist angehängt'),
    link: lp('/features/autoresponder-email/'),
    linkText: 'Automatische Antwort-E-Mails (Englisch)',
  },
  {
    tag: 'Ihre Kopie',
    tagColor: 'blue',
    title: 'In Ihr Postfach gesendet',
    body: 'Ihre Benachrichtigungs-E-Mail enthält dasselbe PDF, benannt nach den Antworten, sodass Sie es bei den Unterlagen des Kunden ablegen können.',
    mockHtml: mockBox('PDF-Dateiname', 'Vertrag - @Kundenname'),
    link: lp('/features/email-notification-for-form-submission/'),
    linkText: 'E-Mail-Benachrichtigungen (Englisch)',
  },
  {
    tag: 'Dankeseite',
    tagColor: 'green',
    title: 'Sofort heruntergeladen',
    body: 'Zeigen Sie auf der Dankeseite eine Download-Schaltfläche an, damit Ihr Kunde den signierten Vertrag gleich nach dem Absenden speichern kann.',
    mockHtml: mockBox('Dankeseite', 'PDF herunterladen'),
  },
  {
    tag: 'Google Drive',
    tagColor: 'green',
    title: 'In Google Drive abgelegt',
    body: 'Speichern Sie jeden signierten Vertrag in einem Drive-Ordner, auf Wunsch mit einem Unterordner pro Kunde.',
    mockHtml: mockBox('Drive-Ordner', 'Verträge / @Firma'),
    link: lp('/integrations/google-drive/'),
    linkText: 'Google-Drive-Integration (Englisch)',
  },
  {
    tag: 'Workflows',
    tagColor: 'amber',
    title: 'Vom Team geprüft',
    body: 'Fügen Sie einen Genehmigungsschritt hinzu, damit jemand aus Ihrem Team den signierten Vertrag prüft. Danach hängt ein Schritt „E-Mail senden“ das PDF an.',
    mockHtml: `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('Genehmigung', BRAND, BRAND_BG)}${pill('E-Mail senden', '#175cd3', '#eff8ff')}</div>`,
    link: lp('/features/workflows/'),
    linkText: 'Workflows (Englisch)',
  },
  {
    tag: 'Ergebnisse',
    tagColor: 'rose',
    title: 'Später heruntergeladen, einzeln oder gesammelt',
    body: 'Jede signierte Einreichung bleibt in den Ergebnissen Ihres Formulars. Laden Sie ein einzelnes Vertrags-PDF herunter oder wählen Sie mehrere aus und laden Sie sie zusammen herunter.',
    mockHtml: mockBox('PDFs herunterladen', '12 Einreichungen ausgewählt'),
    link: lp('/features/form-to-pdf/'),
    linkText: 'Formular zu PDF (Englisch)',
  },
]

// Section: AI. The AI form generator builds questions; Create with AI lays out the PDF around existing fields.
const aiTitle = [
  { text: 'Lassen Sie die KI das Formular ', highlight: false, color: '#475467', bold: false },
  { text: 'und das Layout bauen', highlight: true, color: '#475467', bold: false },
]
const aiCards = [
  {
    tag: 'KI-Formular-Generator · Free',
    tagColor: 'violet',
    title: 'Vertrag beschreiben, Formular erhalten',
    body: 'Schreiben Sie einen Satz zur Vereinbarung. Die KI ergänzt die Fragen, die sie braucht, etwa Namen, Umfang, Honorar, Daten, ein Kontrollkästchen für die Bedingungen und ein Unterschriftsfeld. Bearbeiten Sie alles, bevor Sie es teilen.',
    mockHtml: mockBox(
      'Beschreiben Sie Ihr Formular',
      'Ein Webdesign-Vertrag für Freelancer mit Kundendaten, Umfang, Honorar, Startdatum und Unterschrift.',
    ),
    link: '#ai-form-builder',
    linkText: 'Oben ausprobieren',
  },
  {
    tag: 'Mit KI erstellen · Business',
    tagColor: 'blue',
    title: 'Dokument beschreiben, ersten Entwurf erhalten',
    body: 'Im PDF-Editor legt die KI Überschriften, Textblöcke und ein Unterschriftsfeld an, bereits mit den Feldern Ihres Formulars verknüpft. Den Wortlaut des Vertrags ergänzen oder prüfen Sie selbst.',
    mockHtml: mockBox(
      'Beschreiben Sie Ihr PDF',
      'Eine einseitige Freelancer-Vereinbarung mit unserem Logo, Kundendaten, dem Honorar und einer Unterschriftszeile.',
    ),
    link: lp('/features/document-generation/'),
    linkText: 'PDF-Editor ansehen (Englisch)',
  },
]

// Section: contract details the form can carry into the PDF.
const detailsTitle = [
  { text: 'Füllen Sie die Teile aus, ', highlight: false, color: '#475467', bold: false },
  { text: 'die sich ändern', highlight: true, color: '#475467', bold: false },
]
const detailCards = [
  {
    tag: 'Vorausfüllen',
    tagColor: 'violet',
    title: 'Mit ausgefüllten Konditionen senden',
    body: 'Honorar und Termine sind schon abgestimmt? Füllen Sie diese Antworten vor und teilen Sie den Link, sodass Ihr Kunde nur noch seine Angaben ergänzt und unterschreibt.',
    mockHtml: mockBox('Vorausgefüllter Link', 'Honorar: 4.500 $ · Beginn: 3. Nov.'),
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Felder vorausfüllen (Englisch)',
  },
  {
    tag: 'Berechnungen',
    tagColor: 'blue',
    title: 'Honorare, die sich addieren',
    body: 'Ein Berechnungsfeld ermittelt die Summe, zum Beispiel Stundensatz mal Stunden, und das Ergebnis wird im Vertrag gedruckt.',
    mockHtml: mockBox('Gesamthonorar', '@Satz × @Stunden'),
    link: lp('/features/calculating-fields/'),
    linkText: 'Berechnungsfelder (Englisch)',
  },
  {
    tag: 'Business-Tarif',
    tagColor: 'green',
    title: 'Digital signierte PDFs',
    body: 'Die Einstellung „PDF signieren“ fügt jedem Vertrags-PDF ein digitales Formester-Zertifikat hinzu, sodass Empfänger sehen können, woher die Datei stammt.',
    mockHtml: mockBox('PDF signieren', 'An'),
  },
]

const testimonialsHeading = [
  { text: 'Was Teams ', highlight: false, color: '#475467', bold: false },
  { text: 'auf G2 sagen', highlight: true, color: '#475467', bold: false },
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
      'Der Support ist erstklassig. Man antwortet bei jeder Frage schnell und hilft auch bei technischen Fragen und der Fehlersuche.',
  },
  {
    id: 3,
    name: 'Verified user in Hospital & Health Care',
    position: 'Small business (G2 review)',
    comment:
      'Einen Ort zu haben, an dem ich verschiedene Arten von Formularen erstellen und Antworten sammeln kann, erleichtert diesen Teil meiner Arbeit.',
  },
]

const faqTitle = [{ text: 'Fragen zum Vertragsgenerator', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Wie kann ich online einen Vertrag erstellen?',
    body: 'Erstellen Sie ein Formular, das die Vertragsangaben und eine Unterschrift abfragt, oder lassen Sie es von der KI generieren. Öffnen Sie dann im Formular den PDF-Editor und laden Sie Ihr Vertrags-PDF hoch, starten Sie mit einer Vorlage oder gestalten Sie eines von Grund auf. Platzieren Sie jede Antwort auf der Seite und teilen Sie den Formularlink. Jedes Mal, wenn ein Kunde das Formular ausfüllt und unterschreibt, erstellt Formester das ausgefüllte Vertrags-PDF.',
  },
  {
    id: 2,
    header: 'Was ist ein Online-Vertragsgenerator?',
    body: 'Ein Online-Vertragsgenerator ist ein Tool, mit dem Sie einen Vertrag im Browser erstellen und unterschreiben lassen. In Formester ist der Vertragsgenerator ein Formular: Ihr Kunde trägt seine Angaben ein und zeichnet seine E-Signatur, und jede Einreichung füllt Ihr Vertrags-PDF aus. Den Wortlaut des Vertrags richten Sie einmal ein und verwenden ihn für jeden Kunden wieder.',
  },
  {
    id: 3,
    header: 'Kann ich einen Vertrag kostenlos erstellen?',
    body: 'Ja, Sie können kostenlos starten. Im Free-Tarif können Sie das Vertragsformular erstellen, es mit der KI generieren und E-Signaturen einsammeln. Um aus jeder signierten Antwort ein ausgefülltes Vertrags-PDF zu machen, brauchen Sie den Business-Tarif. Den aktuellen Preis finden Sie auf der Preisseite.',
  },
  {
    id: 4,
    header: 'Welche Arten von Verträgen kann ich erstellen?',
    body: 'Jede Vereinbarung, bei der die andere Person ihre Angaben einträgt und unterschreibt. Vorlagen mit fertigem PDF gibt es für Freelancer-Aufträge, Webdesign, NDAs, Partnerschaften, Arbeitsverträge, Fotografie, Bauprojekte und Angebote. Für einen Mietvertrag laden Sie Ihr eigenes PDF hoch und verbinden es mit einem Formular.',
  },
  {
    id: 5,
    header: 'Wie unterschreiben Kunden den Vertrag?',
    body: 'Sie zeichnen eine elektronische Unterschrift im Unterschriftsfeld des Formulars, mit Maus, Trackpad oder Finger, am Smartphone oder am Computer. Die E-Signatur erscheint dann im Unterschriftsfeld des Vertrags-PDFs.',
  },
  {
    id: 6,
    header: 'Ist ein online unterschriebener Vertrag rechtlich bindend?',
    body: 'Elektronische Signaturen werden in vielen Ländern für alltägliche Vereinbarungen grundsätzlich anerkannt, zum Beispiel nach dem US-amerikanischen ESIGN Act und den eIDAS-Regeln der EU. Formester speichert jede Unterschrift mit Zeitpunkt der Einreichung und IP-Adresse. Die Anforderungen unterscheiden sich je nach Dokumentart und Land, lassen Sie sich daher bei allem, was viel auf dem Spiel hat, von einer Anwältin oder einem Anwalt beraten.',
  },
  {
    id: 7,
    header: 'Kann ich meinen eigenen Vertrag verwenden?',
    body: 'Ja. Wählen Sie im PDF-Editor „PDF hochladen“, und Ihr Vertrag wird zur Grundlage der Vorlage. Ziehen Sie dann jedes Formularfeld auf die Zeile, in die seine Antwort gehört, auch die Unterschrift.',
  },
  {
    id: 8,
    header: 'Kann die KI einen Vertrag für mich schreiben?',
    body: 'Die KI baut das Vertragsformular für Sie, und im PDF-Editor legt „Mit KI erstellen“ einen ersten Entwurf des Dokuments um die Felder Ihres Formulars an. Sie gibt keine Rechtsberatung. Schreiben oder prüfen Sie den Wortlaut des Vertrags daher selbst und lassen Sie alles Wichtige von einer Anwältin oder einem Anwalt prüfen.',
  },
  {
    id: 9,
    header: 'In welchem Format liegt der fertige Vertrag vor?',
    body: 'Jeder signierte Vertrag ist ein PDF. Sie können jede Datei nach den Antworten benennen, zum Beispiel „Vertrag - Kundenname“, und im Business-Tarif können Sie jedem PDF ein digitales Formester-Zertifikat hinzufügen.',
  },
  {
    id: 11,
    header: 'Kann ich einen Mustervertrag oder einen gefälschten Vertrag erstellen?',
    body: 'Ja, zum Üben. Öffnen Sie eine Vorlage, füllen Sie sie mit erfundenen Namen und Beträgen aus und testen Sie den ganzen Ablauf, einschließlich Unterschrift und PDF. Ein Mustervertrag ist jedoch keine rechtliche Vereinbarung. Geben Sie einen gefälschten Vertrag gegenüber niemandem als echt aus. Für einen Vertrag, den Sie wirklich verwenden wollen, starten Sie mit einer Vorlage, tragen die echten Bedingungen ein und lassen ihn von einer Anwältin oder einem Anwalt prüfen.',
  },
  {
    id: 10,
    header: 'Wo werden signierte Verträge gespeichert?',
    body: 'Jede signierte Einreichung bleibt in den Ergebnissen Ihres Formulars, und Sie können das Vertrags-PDF dort jederzeit herunterladen. Sie können das PDF außerdem per E-Mail an sich und Ihren Kunden senden und eine Kopie in Google Drive speichern.',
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
    name: 'Formester Vertragsgenerator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: [
      {
        '@type': 'Offer',
        name: 'Free: Vertragsformular erstellen und E-Signaturen einsammeln',
        price: '0',
        priceCurrency: 'USD',
      },
      { '@type': 'Offer', name: 'Business: signierte Vertrags-PDFs', price: '45', priceCurrency: 'USD' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
      { '@type': 'ListItem', position: 2, name: 'Vertragsgenerator', item: PAGE_URL },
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

<style src="../assets/css/pages/contract-generator.global.css"></style>

<style scoped src="../assets/css/pages/contract-generator.css"></style>
