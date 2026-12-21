<template>
  <div class="cfg-page">
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Meine Einverständniserklärung erstellen"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals label="Führende Organisationen vertrauen uns" class="page-component-item" />

    <StickyStepsSection
      id="how-it-works"
      badge="So funktioniert es"
      heading="So erstellen Sie eine Einverständniserklärung online"
      description="Starten Sie mit einem Prompt, einer Vorlage oder dem Papierformular, das Sie heute nutzen. Sie können jedes Feld ändern, bevor Sie das Formular teilen."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="what-it-captures"
      eyebrow="Was gespeichert wird"
      :title="capturesTitle"
      description="Jede Antwort enthält die Angaben und die Unterschrift der unterzeichnenden Person, dazu die Details, mit denen Sie belegen können, wer wann zugestimmt hat."
      :rows="capturesRows"
      class="page-component-item"
    />

    <CardGrid
      id="devices"
      eyebrow="Smartphones und Tablets"
      description="Die Unterschrift erfolgt dort, wo es passt, vor Ort oder schon vor dem Termin. Das Formular öffnet sich im Browser, es muss also nichts installiert werden."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="devicesTitle"
      :cards="deviceCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="signed-pdf"
      eyebrow="Business-Tarif"
      :title="pdfTitle"
      :description="`Manche Einverständniserklärungen müssen als Dokument vorliegen. Im Business-Tarif, ab ${businessYearly.price} pro Monat bei jährlicher Zahlung (in US-Dollar), kann jede Antwort ein PDF mit der gezeichneten Unterschrift werden.`"
      :rows="pdfRows"
      class="page-component-item"
    />

    <CardGrid
      id="templates"
      eyebrow="Vorlagen"
      description="Formester bietet mehr als 20 fertige Vorlagen für Einverständniserklärungen. Jede der folgenden Vorlagen hat schon ein Unterschriftsfeld: Öffnen Sie eine, passen Sie den Text an und teilen Sie sie. Die Vorlagen sind auf Englisch."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="templatesTitle"
      :cards="templateCards"
      class="cfg-templates page-component-item"
    />
    <div class="cfg-more">
      <NuxtLink :to="lp('/templates/categories/consent-forms/')" class="cfg-more__link">
        Mehr als 20 Vorlagen für Einverständniserklärungen ansehen (Englisch)
        <span aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>

    <CardGrid
      id="use-cases"
      eyebrow="Anwendungsfälle"
      description="Teams aus Marketing, Veranstaltungen, Schulen, Personal und Forschung ersetzen mit Formester ihre Einwilligungsformulare auf Papier."
      columns="3"
      :title="useCasesTitle"
      :cards="useCaseCards"
      class="page-component-item"
    />

    <CardGrid
      id="security"
      eyebrow="Sicherheit"
      description="Einverständniserklärungen enthalten persönliche Angaben. Deshalb sind Ihre Daten verschlüsselt und werden nie zum Training von KI verwendet."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="securityTitle"
      :cards="securityCards"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <FaqSection id="faq" centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Erstellen Sie Ihre Einverständniserklärung"
      :description="`Erstellen Sie sie und sammeln Sie Unterschriften im Free-Tarif. Signierte PDFs gibt es im Business-Tarif, ab ${businessYearly.price} pro Monat bei jährlicher Zahlung.`"
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import { businessYearly } from '@/constants/plan.de'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const PAGE_URL = 'https://formester.com/de/einverstaendniserklaerung/'
const META_TITLE = 'Einverständniserklärung online erstellen | Formester'
const META_DESCRIPTION =
  'Einverständniserklärung online erstellen: mit KI oder Vorlage, Unterschrift auf jedem Gerät und einem signierten PDF zu jeder Antwort.'
const OG_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp'

// Hero: the live AI generator (components/features/AiHero.vue), preset with consent prompts.
const heroTitle = [
  { text: 'Einverständniserklärung online erstellen, kostenlos ', highlight: false, color: '#000000', bold: false },
  { text: 'mit Unterschrift', highlight: true, color: '#000000', bold: false },
]
const heroDescription =
  'Beschreiben Sie die Einverständniserklärung, die Sie brauchen, oder laden Sie Ihr Papierformular hoch. Formester erstellt daraus ein Einwilligungsformular mit Unterschriftsfeld, das Sie als Link teilen können.'
const heroPlaceholder =
  'Beschreiben Sie Ihre Einverständniserklärung. Beispiel: eine Foto-Einwilligung für ein Produktshooting, mit Name, E-Mail, der geplanten Nutzung der Bilder, einem Kontrollkästchen zur Einwilligung und einer Unterschrift.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Foto-Einwilligung',
    text: 'Erstelle eine Einverständniserklärung für Foto- und Videoaufnahmen bei einem Marketing-Shooting. Frage nach Name und E-Mail der Person, nach der geplanten Nutzung der Aufnahmen, mit einem Kontrollkästchen zur Einwilligung und einer Unterschrift.',
  },
  {
    label: 'Haftungsverzicht für Events',
    text: 'Erstelle einen Haftungsverzicht für eine Wanderung am Wochenende, mit Angaben zu den Teilnehmenden, einem Notfallkontakt, einem Kontrollkästchen zur Kenntnisnahme der Risiken und einer Unterschrift.',
  },
  {
    label: 'Einverständnis der Eltern',
    text: 'Erstelle eine Einverständniserklärung der Eltern für einen Schulausflug, mit dem Namen des Kindes, Name und Telefonnummer der Eltern, Kontrollkästchen für die Erlaubnis und der Unterschrift der Eltern.',
  },
  {
    label: 'Einwilligung für Forschung',
    text: 'Erstelle eine Einwilligungserklärung für ein Interview in einer Nutzerstudie. Sie erklärt, wie die Aufnahmen verwendet werden, mit Kontrollkästchen für Aufnahme und Zitate und einer Unterschrift.',
  },
]
const heroFooterItems = [
  { text: 'Erstellen und Unterschriften sammeln kostenlos' },
  { text: 'Signierte PDFs im Business-Tarif' },
  { text: 'Zum Ausprobieren keine Anmeldung nötig' },
]

// Section: how it works.
const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary' }]
const howSteps = [
  {
    title: 'Beschreiben oder Vorlage wählen',
    description:
      'Schreiben Sie, was die Einverständniserklärung abdecken soll, laden Sie Ihr Papier- oder PDF-Formular hoch oder starten Sie mit einer Vorlage. Die KI macht daraus in Sekunden ein bearbeitbares Formular.',
  },
  {
    title: 'Angaben zur Einwilligung ergänzen',
    description:
      'Schreiben Sie den Text der Einwilligung und fügen Sie dann ein Kontrollkästchen für die Allgemeinen Geschäftsbedingungen und ein Unterschriftsfeld hinzu. Machen Sie beide zu Pflichtfeldern, damit niemand ohne Zustimmung und Unterschrift absenden kann.',
  },
  {
    title: 'Teilen und Unterschriften sammeln',
    description:
      'Senden Sie den Link oder binden Sie das Formular auf Ihrer Website ein. Die Personen lesen, haken an und unterschreiben mit Finger, Maus oder Trackpad. Jede Antwort wird unter „Antworten“ gespeichert.',
  },
]

// Real product screenshots, reused from the form-to-PDF and auto-fill PDF work. Sizing lives in the page CSS below.
const shot = (file, width, height, alt) =>
  `<img src='${file}' width='${width}' height='${height}' alt='${alt}' loading='lazy' class='cfg-shot' />`

// Section: what a signed consent captures.
const capturesTitle = [
  { text: 'Was eine unterschriebene Einverständniserklärung ', highlight: false, color: '#475467', bold: false },
  { text: 'festhält', highlight: true, color: '#475467', bold: false },
]
const capturesRows = [
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/021d1a77ccdba7fe_form-with-signature.webp',
      1280,
      1440,
      'Formester-Formular-Builder mit einem Pflichtfeld für die Unterschrift am Ende eines Beispielformulars',
    ),
    kicker: 'Unterschriftsfeld',
    title: 'Ein Datensatz für jede unterzeichnende Person',
    body: 'Mit dem Unterschriftsfeld zeichnen Personen ihre Unterschrift auf Smartphone, Tablet oder Computer. Sie wird zusammen mit den übrigen Angaben gespeichert, sodass Unterschrift und Inhalt der Zustimmung zusammenbleiben.',
    bullets: [
      { text: 'Eine gezeichnete Unterschrift, mit einer Schaltfläche zum Löschen und erneuten Unterschreiben' },
      {
        text: 'Ein Kontrollkästchen zur Einwilligung und Pflichtfelder, damit niemand ein halb ausgefülltes Formular absendet',
      },
      { text: 'Name, Datum, Angaben zum Erziehungsberechtigten oder alles andere, was Sie abfragen' },
      { text: 'Datei-Uploads für einen Ausweis oder ein Begleitdokument' },
      {
        text: 'Zeitpunkt der Einreichung, IP-Adresse und Browserdetails, sofern Sie keine anonymen Einreichungen aktivieren',
      },
      { text: 'Versionsverlauf, wenn Ihr Team eine Antwort später bearbeitet' },
    ],
    link: lp('/features/electronic-signature/'),
    linkText: 'Das Unterschriftsfeld ansehen',
  },
]

// Section: phones and tablets.
const devicesTitle = [
  { text: 'Einverständniserklärung per App auf ', highlight: false, color: '#475467', bold: false },
  { text: 'Smartphone und Tablet', highlight: true, color: '#475467', bold: false },
]
const deviceCards = [
  {
    tag: 'Vor Ort',
    tagColor: 'violet',
    title: 'Auf dem Tablet am Empfang',
    body: 'Öffnen Sie das Formular auf einem Tablet am Empfang oder am Check-in-Tisch. Jede Person liest die Bedingungen, setzt das Häkchen und unterschreibt mit dem Finger, bevor der Termin oder die Aktivität beginnt.',
  },
  {
    tag: 'Aus der Ferne',
    tagColor: 'blue',
    title: 'Auf dem eigenen Smartphone',
    body: 'Senden Sie den Formularlink per E-Mail oder SMS oder drucken Sie einen QR-Code aus, den man an der Tür scannt. Die Personen lesen und unterschreiben auf dem Smartphone, und die Antwort landet in Ihren Antworten.',
    link: lp('/features/qr-code-generator/'),
    linkText: 'QR-Codes für Formulare',
  },
]

// Section: signed PDF. Business only.
const pdfTitle = [
  { text: 'Ein signiertes PDF für ', highlight: false, color: '#475467', bold: false },
  { text: 'jede Einverständniserklärung', highlight: true, color: '#475467', bold: false },
]
const pdfRows = [
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp',
      1440,
      755,
      'Ein leeres Vertrags-PDF neben demselben PDF, ausgefüllt mit einer Formularantwort und der gezeichneten Unterschrift auf der Unterschriftslinie',
    ),
    kicker: 'Ihr Layout oder unseres',
    title: 'Die Unterschrift erscheint im PDF',
    body: 'Nutzen Sie ein fertiges Layout, das jede Antwort auflistet, oder gestalten Sie im PDF-Editor ein eigenes Dokument und platzieren Sie Unterschrift, Einwilligungstext und Einreichungszeitpunkt, wo Sie möchten.',
    link: lp('/features/document-generation/'),
    linkText: 'Eigenes PDF für die Einverständniserklärung gestalten',
  },
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/64abf4909be9a42e_pdf-settings.webp',
      1280,
      794,
      'Formester-PDF-Einstellungen mit aktivierter Option, dass Befragte ein PDF herunterladen können, und dem Standard-PDF-Typ „Verbundenes PDF“',
    ),
    kicker: 'Zustellung',
    title: 'Schicken Sie es dorthin, wo es hin muss',
    body: 'Jedes signierte PDF wird erstellt, sobald die Antwort eingeht. Sie wählen, wohin es geht:',
    bullets: [
      { text: 'Eine Kopie für die unterzeichnende Person, angehängt an die automatische Antwort-E-Mail' },
      { text: 'Ein Anhang an die Benachrichtigungs-E-Mail Ihres Teams' },
      { text: 'Eine Download-Schaltfläche auf der Dankeseite' },
      { text: 'Eine Datei in Ihrem Google-Drive-Ordner' },
      { text: 'Ein oder mehrere PDFs zum Download unter „Antworten“' },
    ],
    link: lp('/features/form-to-pdf/'),
    linkText: 'So funktioniert Formular zu PDF',
  },
]

// Section: consent templates. Template pages exist in English only.
const templatesTitle = [
  { text: 'Vorlagen für ', highlight: false, color: '#475467', bold: false },
  { text: 'Einverständniserklärungen', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'Marketing',
    tagColor: 'violet',
    title: 'Foto- und Medieneinwilligung',
    body: 'Holen Sie die Erlaubnis ein, Fotos und Videos einer Person in Anzeigen, Social-Media-Beiträgen und Printmedien zu verwenden.',
    link: lp('/templates/photo-release-form/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Medien',
    tagColor: 'blue',
    title: 'Einverständniserklärung für Videoaufnahmen',
    body: 'Holen Sie die Einwilligung ein, bevor Sie Interviews, Kundenstimmen oder Veranstaltungsaufnahmen filmen.',
    link: lp('/templates/video-consent-form/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Schulen',
    tagColor: 'green',
    title: 'Einverständniserklärung für Schülerinnen und Schüler',
    body: 'Eltern erlauben Ausflüge, Aktivitäten und Fotos bequem vom Smartphone aus.',
    link: lp('/templates/student-consent-form-template/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Veranstaltungen',
    tagColor: 'amber',
    title: 'Haftungsverzicht und Medieneinwilligung für Events',
    body: 'Teilnehmende akzeptieren die Risiken der Veranstaltung und stimmen Fotoaufnahmen in einem Formular zu.',
    link: lp('/templates/event-waiver-form/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Fitness',
    tagColor: 'rose',
    title: 'Fitnessstudio-Mitgliedschaft und Haftungsverzicht',
    body: 'Neue Mitglieder unterschreiben den Haftungsverzicht beim Beitritt.',
    link: lp('/templates/gym-waiver-form/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Personal',
    tagColor: 'violet',
    title: 'Einwilligung in eine Hintergrundprüfung',
    body: 'Bewerbende erlauben eine Hintergrundprüfung, bevor Sie eine beauftragen.',
    link: lp('/templates/background-check-authorization-form-22780/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Forschung',
    tagColor: 'blue',
    title: 'Einwilligung zum Interview',
    body: 'Teilnehmende stimmen einem Interview zu und wie Sie es aufzeichnen und verwenden.',
    link: lp('/templates/interview-consent-form-13882/'),
    linkText: 'Vorlage verwenden',
  },
  {
    tag: 'Allgemein',
    tagColor: 'green',
    title: 'Digitale Einverständniserklärung',
    body: 'Eine allgemeine Einverständniserklärung, die Sie an Ihre eigene Vereinbarung anpassen können.',
    link: lp('/templates/digital-consent-form-47461/'),
    linkText: 'Vorlage verwenden',
  },
]

// Section: use cases. Each card links to the category or feature that does that job.
const useCasesTitle = [
  { text: 'Einverständniserklärungen für ', highlight: false, color: '#475467', bold: false },
  { text: 'jedes Team', highlight: true, color: '#475467', bold: false },
]
const useCaseCards = [
  {
    tag: 'Marketing',
    tagColor: 'violet',
    title: 'Marketing- und Medienteams',
    body: 'Holen Sie von allen Beteiligten eines Shootings eine unterschriebene Einwilligung ein, bevor die Fotos in eine Kampagne gehen.',
    link: lp('/templates/categories/media-release/'),
    linkText: 'Vorlagen für Medieneinwilligungen',
  },
  {
    tag: 'Veranstaltungen',
    tagColor: 'amber',
    title: 'Events, Fitnessstudios und Studios',
    body: 'Lassen Sie jede teilnehmende Person den Haftungsverzicht vorab online unterschreiben, damit der Check-in kurz bleibt.',
    link: lp('/templates/categories/releases-waivers/'),
    linkText: 'Vorlagen für Haftungsverzicht',
  },
  {
    tag: 'Schulen',
    tagColor: 'green',
    title: 'Schulen und Jugendprogramme',
    body: 'Senden Sie jeder Familie einen Link, in dem der Name des Kindes schon ausgefüllt ist, sodass Eltern nur lesen, anhaken und unterschreiben.',
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Formularfelder vorausfüllen',
  },
  {
    tag: 'Personal',
    tagColor: 'blue',
    title: 'Personal und Recruiting',
    body: 'Bewerbende unterschreiben die Einwilligung und laden im selben Formular einen Ausweis hoch.',
    link: lp('/features/file-upload-forms/'),
    linkText: 'Formulare mit Datei-Upload',
  },
  {
    tag: 'Forschung',
    tagColor: 'rose',
    title: 'Forschungs- und UX-Teams',
    body: 'Zeigen Sie Fragen zur Aufnahme nur Personen, die einer Aufzeichnung zustimmen, mit bedingter Logik im Personal-Tarif.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Bedingte Logik',
  },
  {
    tag: 'Jedes Team',
    tagColor: 'violet',
    title: 'Vereine, Non-Profits und kleine Unternehmen',
    body: 'Stöbern Sie durch alle Vorlagen für Einverständniserklärungen und passen Sie die passendste an Ihre eigene Formulierung an.',
    link: lp('/templates/categories/consent-forms/'),
    linkText: 'Alle Vorlagen für Einverständniserklärungen',
  },
]

// Section: security. Only claims the English page makes (verified on /security/ and /dpa/).
const securityTitle = [
  { text: 'Ihre Einverständniserklärungen ', highlight: false, color: '#475467', bold: false },
  { text: 'bleiben privat', highlight: true, color: '#475467', bold: false },
]
const securityCards = [
  {
    tag: 'Verschlüsselung',
    tagColor: 'violet',
    title: 'Verschlüsselt bei der Übertragung und Speicherung',
    body: 'Antworten werden per HTTPS übertragen und dort, wo sie gespeichert sind, verschlüsselt. Auch Backups sind verschlüsselt.',
    link: lp('/security/'),
    linkText: 'Sicherheit im Überblick',
  },
  {
    tag: 'Ihre Daten',
    tagColor: 'blue',
    title: 'Nie zum Training von KI verwendet',
    body: 'Formester verwendet Ihre Formulardaten nicht für Analysen, Werbung, Marketing oder Produkttraining.',
  },
  {
    tag: 'Datenschutz',
    tagColor: 'green',
    title: 'Ein AVV für DSGVO, UK GDPR und CCPA',
    body: 'Der Auftragsverarbeitungsvertrag (AVV) von Formester deckt DSGVO, UK GDPR und CCPA ab, für Teams, die ihn für ihre Unterlagen benötigen.',
    link: lp('/dpa/'),
    linkText: 'AVV lesen',
  },
]

// Excerpts from public G2 reviews. Names and job titles stay English.
const testimonialsHeading = [
  { text: 'Das sagen Teams ', highlight: false, color: '#475467', bold: false },
  { text: 'auf G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'Die Ergebnisseite ist als Tabelle mit Einträgen übersichtlich aufgebaut … die PDF- und E-Mail-Optionen sind solide und einfach zu bedienen.',
  },
  {
    id: 2,
    name: 'Mark J.',
    position: 'Webmaster, small business (G2 review)',
    comment:
      'Formester ist eine einzige, einfach einzubindende Komplettlösung für Formular-zu-E-Mail, die alle Funktionen bietet, die meine Website braucht.',
  },
  {
    id: 3,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Der Support ist erstklassig. Man antwortet schnell auf jede Frage und hilft auch bei technischen Fragen und der Fehlersuche.',
  },
]

// FAQ: plain text, reused in the FAQPage JSON-LD.
const faqTitle = [{ text: 'Fragen zur Einverständniserklärung', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Wie erstelle ich eine Einverständniserklärung online?',
    body: 'Beschreiben Sie die Einverständniserklärung, die Sie brauchen, im Generator oben auf dieser Seite, laden Sie Ihr Papierformular hoch oder öffnen Sie eine Vorlage. Fügen Sie dann Ihren Einwilligungstext, ein Kontrollkästchen für die Allgemeinen Geschäftsbedingungen und ein Unterschriftsfeld hinzu und teilen Sie das Formular als Link oder binden Sie es auf Ihrer Website ein.',
  },
  {
    id: 2,
    header: 'Kann man Einverständniserklärungen elektronisch unterschreiben?',
    body: 'Ja. Fügen Sie ein Unterschriftsfeld hinzu, und die Personen zeichnen ihre elektronische Unterschrift mit Finger, Maus oder Trackpad auf dem Bildschirm. Sie wird in derselben Antwort gespeichert wie ihre Angaben und das Kontrollkästchen zur Einwilligung.',
  },
  {
    id: 3,
    header: 'Ist eine Einverständniserklärung online rechtsgültig?',
    body: 'In vielen Fällen ja. Elektronische Unterschriften werden in der Regel durch Gesetze wie den US-amerikanischen ESIGN Act und den UETA sowie die eIDAS-Verordnung der EU anerkannt. Sie besagen, dass eine Unterschrift nicht allein deshalb abgelehnt werden darf, weil sie elektronisch geleistet wurde. Formester speichert die gezeichnete Unterschrift mit dem Zeitpunkt der Einreichung, der IP-Adresse sowie Browser- und Geräteangaben, sofern Sie keine anonyme Einreichung aktivieren. Für bestimmte Einwilligungen gelten in manchen Bereichen und Ländern zusätzliche Regeln, prüfen Sie daher die Anforderungen, die für Ihren Fall gelten.',
  },
  {
    id: 4,
    header: 'Kann ich meine eigene Einverständniserklärung erstellen?',
    body: 'Ja. Sie schreiben den Text und wählen die Felder. Viele Teams starten mit einer Vorlage oder dem KI-Generator, um Zeit zu sparen, und bearbeiten dann jede Frage. Wenn die Einwilligung rechtliche Risiken birgt, lassen Sie den Text von einer Anwältin oder einem Anwalt prüfen.',
  },
  {
    id: 5,
    header: 'Was ist eine digitale Einverständniserklärung?',
    body: 'Eine digitale oder elektronische Einverständniserklärung füllen und unterschreiben Personen online statt auf Papier. Die Person liest die Bedingungen, setzt ein Häkchen zur Zustimmung und unterschreibt auf dem Bildschirm. Sie erhalten Angaben, Unterschrift und Einreichungszeitpunkt in einem Datensatz.',
  },
  {
    id: 6,
    header: 'Was ist eine unterschriebene Einverständniserklärung, und wie bewahre ich eine PDF-Kopie auf?',
    body: `Eine unterschriebene Einverständniserklärung ist das ausgefüllte Formular mit der Unterschrift der Person, das zeigt, wozu sie zugestimmt hat. Im Business-Tarif (${businessYearly.price} pro Monat bei jährlicher Zahlung) kann Formester jede Antwort in ein PDF mit der Unterschrift verwandeln. Sie können es per E-Mail an die unterzeichnende Person senden, an die Benachrichtigung Ihres Teams anhängen, in Google Drive speichern oder unter „Antworten“ herunterladen.`,
  },
  {
    id: 7,
    header: 'Gibt es eine kostenlose App für Einverständniserklärungen?',
    body: 'Ja. Im Free-Tarif von Formester können Sie Einverständniserklärungen erstellen, ein Unterschriftsfeld hinzufügen und unbegrenzt viele Antworten sammeln. Die Formulare öffnen sich im Browser auf Smartphones, Tablets und Computern, sodass niemand etwas installieren muss. Signierte PDFs brauchen den Business-Tarif.',
  },
  {
    id: 8,
    header: 'Was gehört in eine Einverständniserklärung?',
    body: 'Ein klarer Titel, wer fragt und warum, wozu die Person zustimmt, eventuelle Risiken, wie ihre Daten oder Bilder verwendet werden, wie sie die Einwilligung widerrufen kann, und eine Kontaktangabe. Am Ende stehen ein Kontrollkästchen zur Einwilligung, der Name der Person, das Datum und ihre Unterschrift. Bei Minderjährigen kommen Name und Verhältnis der Eltern oder Erziehungsberechtigten hinzu.',
  },
  {
    id: 9,
    header: 'Wie hole ich die Einverständniserklärung der Eltern online ein?',
    body: 'Senden Sie den Eltern einen Link zu einem Formular mit den Angaben zum Kind, der Aktivität und einem Unterschriftsfeld für die Eltern oder Erziehungsberechtigten. Den Namen des Kindes können Sie im Link vorausfüllen, sodass die Eltern nur prüfen und unterschreiben. Im Personal-Tarif können Sie die Eltern außerdem bitten, vor dem Absenden ihre E-Mail-Adresse mit einem Einmalcode zu bestätigen.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true },
  { link: '#ai-form-builder', text: 'Generator ausprobieren', type: 'White', showArrow: false },
]

// "$45" -> "45", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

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
    { property: 'og:image', content: OG_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: OG_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester Einverständniserklärung-Generator',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: [
      {
        '@type': 'Offer',
        name: 'Free',
        price: '0',
        priceCurrency: 'USD',
        description:
          'Einverständniserklärungen erstellen und elektronische Unterschriften sammeln, mit unbegrenzten Antworten',
      },
      {
        '@type': 'Offer',
        name: 'Business',
        price: amount(englishPlans.businessYearly),
        priceCurrency: 'USD',
        description: 'Enthält signierte PDFs zu jeder Antwort. Preis pro Monat bei jährlicher Zahlung',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
      { '@type': 'ListItem', position: 2, name: 'Einverständniserklärung erstellen', item: PAGE_URL },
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

<style src="../assets/css/pages/consent-form-generator.global.css"></style>

<style scoped src="../assets/css/pages/consent-form-generator.css"></style>
