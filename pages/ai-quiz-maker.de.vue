<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Score Quiz"
      buttonText="Quiz kostenlos erstellen"
      placeholder="Beschreiben Sie Ihr Quiz, fügen Sie Fragen ein oder hängen Sie ein PDF oder Bild an …"
      suggestionsTitle="Probieren Sie einen dieser Quiz-Prompts aus"
      :templatesUrl="lp('/templates/categories/quizzes/')"
      templatesText="Lieber mit einer Vorlage starten? Über 50 Quiz-Vorlagen ansehen"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges
      description="Erstellen Sie Quizze mit gutem Gefühl. Formester wird auf führenden Bewertungsplattformen für den KI-Quiz-Generator, die einfache Bedienung und die automatische Punktevergabe sehr gut bewertet."
      :title="trustbadgesTitle"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Erstellen, teilen und bewerten Sie Quizze, ohne an eine niedrige Antwortgrenze zu stoßen. Hier sehen Sie, was der Free-Tarif enthält und was es erst in den bezahlten Tarifen gibt."
      :title="freeTitle"
      :itemList="freeItems"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-how-to-build-a-quiz" aria-labelledby="fmstr-cmp-how-to-build-a-quiz-heading">
            <div class="fmstr-cmp-how-to-build-a-quiz__inner">
              <header class="fmstr-cmp-how-to-build-a-quiz__header">
                <h2 id="fmstr-cmp-how-to-build-a-quiz-heading" class="fmstr-cmp-how-to-build-a-quiz__heading">
                  So erstellen Sie ein Quiz mit KI in 3 Schritten
                </h2>
                <p class="fmstr-cmp-how-to-build-a-quiz__subhead">
                  Vom Prompt oder PDF zu einem bewerteten Quiz, das Sie teilen können, ohne jede Frage selbst zu
                  schreiben.
                </p>
              </header>

              <div class="fmstr-cmp-how-to-build-a-quiz__grid">
                <article v-for="(step, i) in buildSteps" :key="step.title" class="fmstr-cmp-how-to-build-a-quiz__card">
                  <span class="fmstr-cmp-how-to-build-a-quiz__num" aria-hidden="true">{{ i + 1 }}</span>
                  <h3 class="fmstr-cmp-how-to-build-a-quiz__title">{{ step.title }}</h3>
                  <p class="fmstr-cmp-how-to-build-a-quiz__desc">{{ step.desc }}</p>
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
          <section class="fmstr-cmp-inputs-question-types" aria-labelledby="fmstr-cmp-inputs-question-types-heading">
            <div class="fmstr-cmp-inputs-question-types__inner">
              <header class="fmstr-cmp-inputs-question-types__header">
                <h2 id="fmstr-cmp-inputs-question-types-heading" class="fmstr-cmp-inputs-question-types__heading">
                  Eingaben, Fragetypen und Einstellungen des KI-Fragengenerators
                </h2>
                <p class="fmstr-cmp-inputs-question-types__sub">
                  Was Sie dem KI-Fragengenerator geben können, wie die Bewertung funktioniert und wohin die Ergebnisse
                  gehen.
                </p>
              </header>

              <div class="fmstr-cmp-inputs-question-types__card">
                <div v-for="row in inputRows" :key="row.name" class="fmstr-cmp-inputs-question-types__row">
                  <div class="fmstr-cmp-inputs-question-types__label">
                    <span class="fmstr-cmp-inputs-question-types__icon" aria-hidden="true">
                      <component :is="row.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-inputs-question-types__label-text">
                      <span class="fmstr-cmp-inputs-question-types__label-name">{{ row.name }}</span>
                      <span class="fmstr-cmp-inputs-question-types__label-meta">{{ row.meta }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs-question-types__body">
                    <!-- desc is a list of text pieces; a piece with a path is a link. -->
                    <p class="fmstr-cmp-inputs-question-types__desc">
                      <template v-for="(piece, i) in row.desc" :key="i"
                        ><a v-if="piece.path" :href="lp(piece.path)">{{ piece.text }}</a
                        ><template v-else>{{ piece }}</template></template
                      >
                    </p>
                    <div class="fmstr-cmp-inputs-question-types__pills">
                      <span v-for="pill in row.pills" :key="pill" class="fmstr-cmp-inputs-question-types__pill">{{
                        pill
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <CardGrid
      eyebrow="Für wen"
      description="So nutzen Lehrkräfte, Marketing-Teams, HR-Teams, Coaches und Lernende den KI-Quiz-Generator von Formester."
      columns="3"
      background="#ffffff"
      :title="personasTitle"
      :cards="personas"
      class="page-component-item"
    />

    <TemplateSection
      description="Starten Sie mit einer von über 50 fertigen Quiz-Vorlagen und passen Sie dann Fragen, Bewertung oder Design im Editor an. Die Vorlagen sind auf Englisch."
      :title="templatesTitle"
      :button="templatesButton"
      :categories="templateCategories"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <FaqSection :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools-aqm" aria-labelledby="fmstr-cmp-more-ai-tools-aqm-heading">
            <div class="fmstr-cmp-more-ai-tools-aqm__inner">
              <h2 id="fmstr-cmp-more-ai-tools-aqm-heading" class="fmstr-cmp-more-ai-tools-aqm__heading">
                Weitere KI- und Quiz-Tools von Formester
              </h2>

              <div class="fmstr-cmp-more-ai-tools-aqm__grid">
                <a
                  v-for="tool in moreTools"
                  :key="tool.path"
                  class="fmstr-cmp-more-ai-tools-aqm__card"
                  :href="lp(tool.path)"
                >
                  <span class="fmstr-cmp-more-ai-tools-aqm__icon" aria-hidden="true">
                    <component :is="tool.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools-aqm__title">{{ tool.name }}</h3>
                  <p class="fmstr-cmp-more-ai-tools-aqm__desc">{{ tool.desc }}</p>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <CallToActionSection :ctaValue="cta" class="page-component-item" />
  </div>
</template>

<script setup>
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconCheckboxTick from '@/components/icons/IconCheckboxTick.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconEditSquare from '@/components/icons/IconEditSquare.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import { USER_COUNT } from '@/constants/userCount.de'
import { businessMonthly, free, personalMonthly, personalYearly } from '@/constants/plan.de'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/quiz-erstellen/'
const TITLE = 'Quiz erstellen mit KI: kostenlos starten | Formester'
const DESCRIPTION =
  'Quiz erstellen mit KI, unbegrenzt und kostenlos: Aus einem Prompt, PDF oder Bild wird ein Punkte- oder Ergebnis-Quiz, das Sie per Link oder QR-Code teilen.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Quiz erstellen mit KI:', highlight: false, color: '#000000' },
  { text: 'kostenlos und online', highlight: true, color: '#000000' },
]
const heroDescription =
  'Erstellen Sie Punkte- oder Ergebnis-Quizze mit dem kostenlosen KI-Quiz-Generator von Formester. Geben Sie ein Thema ein, fügen Sie eigene Fragen ein oder laden Sie ein PDF oder Bild hoch. Danach bearbeiten und teilen Sie das Quiz, und die Bewertung läuft automatisch.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Biologie-Quiz 8. Klasse',
    text: 'Quiz zur Fotosynthese für die 8. Klasse mit 10 Multiple-Choice-Fragen und Punktevergabe.',
  },
  {
    label: 'Ergebnis-Quiz',
    text: 'Ergebnis-Quiz mit 5 Fragen für Produktempfehlungen und Abfrage der E-Mail-Adresse.',
  },
  {
    label: 'Compliance-Quiz',
    text: 'Quiz zur Arbeitssicherheit mit 10 Multiple-Choice-Fragen und einer Bestehensgrenze von 80 %.',
  },
]
const heroFooterItems = [
  { text: 'Unbegrenzt viele Quizze kostenlos' },
  { text: `Über ${USER_COUNT} aktive Nutzer` },
  { text: 'Keine Kreditkarte nötig' },
]

const trustbadgesTitle = [
  {
    text: `Über ${USER_COUNT} Lehrkräfte, Trainer, HR-Teams und Marketingfachleute vertrauen Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const freeTitle = [{ text: 'Was im KI-Quiz-Generator von Formester kostenlos ist', highlight: false }]
const freeItems = [
  {
    id: 9101,
    title: 'Unbegrenzte Quizze und Antworten',
    icon: 'infinity',
    description:
      'Erstellen Sie so viele Quizze, wie Sie brauchen, und sammeln Sie im Free-Tarif unbegrenzt viele Einreichungen. Auch die Anzahl der Fragen pro Quiz ist nicht begrenzt.',
  },
  {
    id: 9102,
    title: 'KI aus Prompts, PDFs und Bildern',
    icon: 'scan-text',
    description:
      'Erstellen Sie im Free-Tarif bis zu 2 Quizze pro Tag mit KI. Laden Sie PDFs oder Bilder mit bis zu 10 MB im Free-Tarif hoch, in den Tarifen Personal und Business mit bis zu 25 MB.',
  },
  {
    id: 9103,
    title: 'Automatische Bewertung und sofortiges Feedback',
    icon: 'list-checks',
    description:
      'Erstellen Sie Punkte-Quizze, Ergebnis-Quizze oder Mischformen mit gewichteten Punkten, Minuspunkten und sofortigen Erklärungen zu den Antworten. Das alles ist kostenlos.',
  },
  {
    id: 9104,
    title: 'Teilen, QR-Codes und Auswertungen',
    icon: 'share-2',
    description:
      'Veröffentlichen Sie per öffentlichem Link, QR-Code oder Einbettung auf Ihrer Website. Sehen Sie Gesamtpunktzahlen, die Bearbeitungszeit pro Feld und die Abbrüche pro Seite, und exportieren Sie die Antworten als CSV-Datei.',
  },
  {
    id: 9105,
    title: 'Integrationen',
    icon: 'blocks',
    title_url: lp('/integrations/'),
    description_markdown: `Verbinden Sie Google Sheets, [Slack](${lp('/integrations/slack/')}), [Notion](${lp('/integrations/notion/')}), Mailchimp, Zapier und Webhooks. HubSpot gibt es ab dem Personal-Tarif, Salesforce und die REST API v2 ab dem Business-Tarif.`,
  },
  {
    id: 9106,
    title: 'Wofür Sie einen bezahlten Tarif brauchen',
    icon: 'crown',
    description_markdown: `Das Entfernen des Formester-Brandings, Countdown-Timer, erweiterte bedingte Logik und das Branding-Kit gibt es ab dem [Personal-Tarif (${personalMonthly.price} pro Monat oder ${personalYearly.price} pro Monat bei jährlicher Zahlung)](${lp('/pricing/')}). [Unvollständige Einreichungen](${lp('/features/partial-submissions/')}), die Übersetzung in 109 Sprachen und eigene PDF-Zertifikate gibt es ab dem Business-Tarif (${businessMonthly.price} pro Monat).`,
  },
]

const buildSteps = [
  {
    title: 'Prompt eingeben oder Datei hochladen',
    desc: 'Beschreiben Sie Ihr Thema und die Anzahl der Fragen, fügen Sie eine Liste vorhandener Fragen ein oder laden Sie ein PDF oder Bild Ihres Kapitels, Ihrer Folien oder Schulungsunterlagen hoch. Die KI des Quiz-Generators entwirft daraus Fragen, Antwortoptionen und einen Lösungsschlüssel.',
  },
  {
    title: 'Prüfen, bearbeiten und Punkte festlegen',
    desc: 'Öffnen Sie den Entwurf im Quiz-Editor und prüfen Sie jede Frage, bevor Sie veröffentlichen. Formulieren Sie Fragen um, passen Sie die Punkte an, aktivieren Sie Minuspunkte oder sofortiges Feedback zu den Antworten, oder ergänzen Sie Lückentext- und Kurzantwortfelder.',
  },
  {
    title: 'Teilen und Ergebnisse auswerten',
    desc: 'Veröffentlichen Sie einen öffentlichen Link, laden Sie einen QR-Code herunter oder betten Sie das Quiz auf Ihrer Website ein. Jede Antwort erscheint in Ihrem Dashboard, mit Gesamtpunktzahl, Bearbeitungszeit pro Feld, Abschlussrate und Abbrüchen pro Seite.',
  },
]

const inputRows = [
  {
    icon: IconFileFold,
    name: 'Was Formester liest',
    meta: 'Eingaben',
    desc: [
      'Starten Sie mit einem Prompt in eigenen Worten, einer eingefügten Fragenliste, einem PDF oder einem Bild (PNG, JPG, GIF oder WebP). In der öffentlichen Vorschau können Sie bis zu 10 Dateien mit je 10 MB anhängen. In Ihrem Konto sind KI-Uploads bis 10 MB im Free-Tarif und bis 25 MB in den Tarifen Personal und Business möglich.',
    ],
    pills: ['Prompt', 'Fragenliste', 'PDF', 'Bilder', '10 MB kostenlos / 25 MB bezahlt'],
  },
  {
    icon: IconCircleLines,
    name: 'Fragetypen und Bewertung',
    meta: 'Punkte, Ergebnis und Mischform',
    desc: [
      'Die KI entwirft vier automatisch bewertete Fragetypen: Mehrfachauswahl, Einfachauswahl (auch wahr oder falsch), Dropdown und Bildauswahl. Sie brauchen Lückentexte oder offene Fragen? Fügen Sie Kurzantwort- und Absatzfelder direkt im Editor hinzu. Gewichtete Punkte, Minuspunkte, Weiterleitung je nach Ergebnis und sofortige Erklärungen zu den Antworten gibt es im Free-Tarif.',
    ],
    pills: ['Mehrfachauswahl', 'Einfachauswahl', 'Dropdown', 'Bildauswahl', 'Lückentext', 'Minuspunkte'],
  },
  {
    icon: IconShareUp,
    name: 'Wo Ihr Quiz erscheint',
    meta: 'Teilen und Einbetten',
    desc: [
      'Zu jedem Quiz gehören ein öffentlicher Link, ein QR-Code zum Herunterladen und ein Code zum Einbetten in Ihre Website, Ihren Blog oder Ihr Lernportal. Teilnehmende können das Quiz am Desktop, Tablet oder Smartphone ausfüllen, ohne eine App zu installieren.',
    ],
    pills: ['Öffentlicher Link', 'QR-Code', 'Einbettung in die Website', 'Mobilfreundlich'],
  },
  {
    icon: IconChartLine,
    name: 'Auswertung, Datenschutz und Integrationen',
    meta: 'Berichte und Workflows',
    desc: [
      'Verfolgen Sie Quiz-Punktzahlen, die Bearbeitungszeit pro Feld, die Abschlussrate und die Abbrüche pro Seite in einem Dashboard. Verbinden Sie Google Sheets, Slack, Mailchimp, Notion, Zapier und Webhooks über die ',
      { text: 'Integrationen von Formester', path: '/integrations/' },
      ', dazu HubSpot im Personal-Tarif sowie Salesforce, ',
      { text: 'unvollständige Einreichungen', path: '/features/partial-submissions/' },
      ', eigene PDF-Zertifikate und die REST API v2 im Business-Tarif. Ihre Quizinhalte werden nicht zum Training von KI-Modellen verwendet. Alle Einzelheiten finden Sie in unserer ',
      { text: 'Sicherheitsübersicht (Englisch)', path: '/security/' },
      ' und im ',
      { text: 'Auftragsverarbeitungsvertrag (Englisch)', path: '/dpa/' },
      '.',
    ],
    pills: [
      'Automatische Bewertung',
      'Weiterleitung je nach Ergebnis',
      'Abbrüche pro Seite',
      'Webhooks und MCP',
      'Gehostet bei AWS',
    ],
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const extrasTitle = [{ text: 'Quizze teilen, übersetzen und offline nutzen', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Antworten begrenzen und Termine festlegen',
    description_markdown: `Legen Sie ein Startdatum, ein Enddatum oder eine Höchstzahl an Einreichungen fest, damit Ihr Quiz pünktlich schließt. Das hilft bei festen Zeitfenstern im Unterricht, bei Lead-Aktionen für die ersten 100 und bei Schulungsgruppen. Countdown-Timer gibt es ab dem Personal-Tarif. [Mehr zum Formular-Limit →](${lp('/features/form-limiter/')})`,
    cardImage: strapiImage('Component_937_1232837894.png', 'Das Formular-Limit in Formester', 1364, 1042),
  },
  {
    id: 2,
    title: 'QR-Code für jedes Quiz',
    description_markdown: `Zu jedem veröffentlichten Quiz gehört ein QR-Code zum Herunterladen. Drucken Sie ihn auf ein Arbeitsblatt, zeigen Sie ihn auf einer Präsentationsfolie oder setzen Sie ihn in die Fußzeile einer E-Mail, damit Teilnehmende ihn scannen und auf dem Smartphone starten. [Mehr zum QR-Code-Generator →](${lp('/features/qr-code-generator/')})`,
    cardImage: strapiImage('Component_936_fbb00ec273.png', 'Der QR-Code-Generator in Formester', 682, 522),
  },
  {
    id: 3,
    title: 'Quizze in 109 Sprachen übersetzen',
    description_markdown: `Erstellen Sie ein Quiz auf Englisch und veröffentlichen Sie im Business-Tarif übersetzte Versionen in 109 unterstützten Sprachen, ohne die Bewertung neu aufzubauen. Punkte, Ergebnisse und Auswertungen aller Sprachen laufen in einem Dashboard zusammen. [Mehr zu mehrsprachigen Übersetzungen →](${lp('/features/multi-language-form-translations/')})`,
    cardImage: strapiImage(
      'Component_926_2_91ff6d31b7.svg',
      'Screenshot der mehrsprachigen Übersetzungen in Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Offline-Quizze für Lehrkräfte und Klassenzimmer',
    description_markdown: `Nutzen Sie Formester als kostenlosen Offline-Quiz-Generator für Lehrkräfte, für die Feldarbeit oder für Schulungsräume mit unzuverlässigem WLAN. Antworten werden lokal auf dem Gerät gespeichert und automatisch mit Ihrem Dashboard synchronisiert, sobald die Verbindung wieder steht. [Mehr zu Offline-Formularen →](${lp('/features/offline-forms/')})`,
    cardImage: strapiImage('step3_de74c10630.svg', 'Illustration von Offline-Quizzen', 311, 250),
  },
]

const personasTitle = [
  { text: 'Wer den ', highlight: false, color: '#475467' },
  { text: 'KI-Quiz-Generator', highlight: true, color: '#475467' },
  { text: ' von Formester nutzt', highlight: false, color: '#475467' },
]
const personas = [
  {
    id: 729,
    tag: 'Lehrkräfte',
    tagColor: 'violet',
    title: 'Quizze für Unterricht und offline, aus Ihren Unterrichtsnotizen',
    body: 'Laden Sie ein Kapitel als PDF hoch oder fügen Sie eine Unterrichtsgliederung ein, um ein bewertetes Quiz zu Ihrem Unterrichtsstoff zu entwerfen. Nutzen Sie Formester als kostenlosen Offline-Quiz-Generator für Lehrkräfte, wenn das WLAN im Klassenzimmer ausfällt, und aktivieren Sie sofortige Erklärungen, damit Lernende sehen, warum eine Antwort richtig ist.',
  },
  {
    id: 727,
    tag: 'Marketing',
    tagColor: 'blue',
    title: 'Quizze zur Lead-Erfassung und Produktempfehlung',
    body: 'Erstellen Sie Ergebnis-Quizze, die Besucher zu passenden Empfehlungen führen und Leads erfassen, mit unbegrenzt vielen kostenlosen Antworten. Nutzen Sie Ihr Branding-Kit, übertragen Sie Leads ab dem Personal-Tarif an HubSpot oder im Business-Tarif an Salesforce und sehen Sie in der Auswertung die Abbrüche pro Seite.',
  },
  {
    id: 728,
    tag: 'HR-Teams',
    tagColor: 'green',
    title: 'Onboarding und Compliance-Checks zu Richtlinien',
    body: 'Machen Sie aus Mitarbeiterhandbüchern und Sicherheits-PDFs bewertete Wissenschecks. Verfolgen Sie für jede Neueinstellung die Abschlussrate, die Bearbeitungszeit pro Feld und ob der Test bestanden wurde. Ab dem Personal-Tarif leiten Sie Mitarbeitende mit erweiterter bedingter Logik zum Lernmaterial, wenn sie eine Frage falsch beantworten.',
  },
  {
    id: 730,
    tag: 'Coaches und Trainer',
    tagColor: 'amber',
    title: 'Einschätzungen vor dem Termin und Check-ins in Schulungen',
    body: 'Führen Sie vor einem Workshop oder Coaching-Termin kurze Einschätzungen durch. Die Ergebnislogik ordnet Antworten eigenen Ergebnisseiten mit nächsten Schritten zu, und Integrationen übertragen die Antworten vor Beginn der Sitzung in Ihr CRM oder Ihre Tabelle.',
  },
  {
    id: 731,
    tag: 'Lernende und Kursanbieter',
    tagColor: 'rose',
    title: 'Übungstests und Modulprüfungen',
    body: 'Machen Sie aus Vorlesungsfolien, Lernzetteln oder Lehrplänen als PDF Übungsquizze mit Mehrfachauswahl-, Dropdown- und Lückentextfragen. Kombinieren Sie Punkte- und Ergebnislogik in einem Quiz, um Wissen zu bewerten und Lernende zum nächsten Modul zu führen.',
  },
]

const templatesTitle = [{ text: 'Kostenlose Quiz-Vorlagen', highlight: false }]
const templatesButton = { link: lp('/templates/categories/quizzes/'), text: 'Weitere Vorlagen' }
const templateCategories = [
  {
    id: 'education',
    label: 'Bildung & Unterricht',
    slugs: ['general-knowledge-mcq-quiz-27608', 'vocabulary-quiz-27609', 'parts-of-speech-quiz-46205'],
  },
  {
    id: 'marketing',
    label: 'Marketing & Leadgenerierung',
    slugs: ['product-recommendation-quiz', 'real-estate-lead-magnet-quiz-46232', 'b2b-product-finder-46217'],
  },
  {
    id: 'training-hr',
    label: 'Schulung & HR',
    slugs: ['employee-training-quiz-assessing-key-skills-46228', 'leadership-style-quiz', 'company-value-quiz-2785'],
  },
  {
    id: 'trivia',
    label: 'Allgemeinwissen & Spaß',
    slugs: ['funny-trivia-quiz-14818', 'word-quiz-27612', 'earth-day-knowledge-quiz-46184'],
  },
  {
    id: 'industry',
    label: 'Finanzen & Branchen',
    slugs: [
      'financial-wellness-quiz-46204',
      'real-estate-practice-quiz-46195',
      'sales-qualified-lead-score-calculator-46230',
    ],
  },
]

const testimonialsHeading = [{ text: 'Das sagen unsere Kunden', highlight: false }]
// Translated from the English reviews on pages/ai-quiz-maker.vue (same wording as the other German
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Beitragseinreichungen, die Erfassung von Leads, Feedback und Umfragen. Einfacher geht es nicht.',
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'Wir haben vorher etwa 4 Quiz-Tools für unseren Lead-Funnel ausprobiert, und ehrlich gesagt ist das hier das einzige, das mich am Ende nicht genervt hat. Die KI hat den Großteil der Arbeit erledigt, und die Anpassungen funktionieren wirklich.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Sehr intuitiv, und die Umfragen sehen direkt richtig professionell aus. Vor allem: Ich habe mir eine eigene Bewertungsskala gewünscht, und sie war innerhalb weniger Stunden fertig. Ein hervorragender Support, eindeutig besser als bei Jotform.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist für mich eine der großen Stärken des Produkts. Außerdem beantwortet der Gründer selbst Fragen und klärt Unklarheiten. Das erlebt man nicht alle Tage.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Ich ziehe gerade meine Formulare von Paperform um, das ich über 4 Jahre genutzt habe. Bisher bin ich begeistert! Die eingebetteten Formulare und Pop-ups von Paperform auf meinen Websites und denen meines Mannes habe ich schon durch Formester-Formulare ersetzt.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'Der KI-Formular-Generator von Formester bietet viele Anpassungsmöglichkeiten. Online-Formulare lassen sich sehr einfach erstellen. Die erstellten Formulare sind benutzerfreundlich und funktionieren auf dem Smartphone und am Desktop. Wir können auch eigene Designs erstellen. Datei-Uploads sind in Umfragen ebenfalls möglich. Mir gefällt, wie einfach ich in wenigen Minuten Formulare erstellen kann, ganz ohne Programmierkenntnisse. Die Oberfläche ist sehr ansprechend und leicht zu bedienen. Vorkenntnisse braucht man keine.',
  },
]

const faqTitle = [{ text: 'Häufige Fragen zu unserem KI-Quiz-Generator', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header:
      'Welcher KI-Quiz-Generator eignet sich am besten für teilbare Formulare, den Unterricht und die Lead-Erfassung?',
    body: 'Formester ist für Teams und Lehrkräfte gemacht, die einen kostenlosen KI-Quiz-Generator suchen, der mehr kann als Lernkarten. Sie generieren ein Quiz aus einem Prompt, PDF oder Bild, passen die automatische Bewertung oder die Weiterleitung je nach Ergebnis an, betten das Quiz auf jeder Website ein und sammeln im Free-Tarif unbegrenzt viele Antworten.',
  },
  {
    header: 'Wie unterscheidet sich Formester davon, ein Quiz mit ChatGPT zu erstellen?',
    body: 'ChatGPT schreibt Fragen als reinen Text. Den müssen Sie noch in ein anderes Tool kopieren, damit das Quiz bewertet und geteilt werden kann. Formester macht aus Ihrem Prompt oder PDF direkt ein fertiges Quiz zum Teilen, mit automatischer Bewertung, sofortigem Feedback zu den Antworten, QR-Codes, Einbettung in Websites und einem Dashboard für die Antworten.',
  },
  {
    header: 'Ist der KI-Quiz-Generator von Formester kostenlos, und wo liegen die Grenzen?',
    body: `Ja. Der Free-Tarif (${free.price} pro Monat) enthält unbegrenzte Quizze, unbegrenzte Antworten, 2 KI-Quiz-Generierungen pro Tag, KI-Uploads von PDFs oder Bildern bis 10 MB, automatische Bewertung, einfache bedingte Logik, Ergebnis-Quizze, öffentliche Links, QR-Codes, Einbettungen und CSV-Exporte. Personal (${personalMonthly.price} pro Monat oder ${personalYearly.price} pro Monat bei jährlicher Zahlung) entfernt das Formester-Branding und bringt Countdown-Timer, erweiterte bedingte Logik, das Branding-Kit und HubSpot. Business (${businessMonthly.price} pro Monat) ergänzt unvollständige Einreichungen, die Übersetzung in 109 Sprachen, Salesforce, eigene PDF-Zertifikate und die REST API v2. Alle Preise in US-Dollar.`,
  },
  {
    header: 'Welche Dateien und Fragetypen unterstützt der KI-Fragengenerator?',
    body: 'Sie können ein Thema als Prompt eingeben, vorhandene Fragen einfügen oder PDFs und Bilder (PNG, JPG, GIF oder WebP) hochladen, bis 10 MB im Free-Tarif oder 25 MB in den Tarifen Personal und Business. Die KI erstellt vier automatisch bewertete Fragetypen: Mehrfachauswahl, Einfachauswahl (auch wahr oder falsch), Dropdown und Bildauswahl. Lückentext-, Kurzantwort- und offene Fragen fügen Sie zusätzlich im Editor hinzu.',
  },
  {
    header: 'Kann ich die Fragen, Punkte und Erklärungen der KI vor dem Teilen bearbeiten?',
    body: 'Ja. Jeder Entwurf öffnet sich im Quiz-Editor von Formester. Dort ändern Sie Formulierungen, tauschen richtige Antworten, fügen Fragen hinzu oder entfernen sie, legen gewichtete Punkte oder Minuspunkte fest und aktivieren sofortige Hinweise oder Erklärungen, bevor Sie veröffentlichen.',
  },
  {
    header: 'Was ist der Unterschied zwischen einem Punkte-Quiz und einem Ergebnis-Quiz?',
    body: 'Ein Punkte-Quiz vergibt Punkte für Antworten und berechnet eine Gesamtpunktzahl oder ein Ergebnis wie bestanden oder nicht bestanden. Das passt zu Tests im Unterricht und Schulungen für Mitarbeitende. Ein Ergebnis-Quiz ordnet Antworten persönlichen Ergebnisseiten zu. Das passt zu Produktempfehlungen und Quizzen zur Lead-Erfassung. In Formester können Sie beides im selben Quiz kombinieren.',
  },
  {
    header: 'Können Teilnehmende Quizze auf dem Smartphone oder offline ausfüllen?',
    body: 'Ja. Jedes Quiz passt sich automatisch an Smartphones, Tablets und Desktops an. Der Offline-Modus speichert Antworten lokal auf dem Gerät, wenn das WLAN ausfällt, und synchronisiert sie mit Ihrem Dashboard, sobald die Verbindung wieder steht.',
  },
  {
    header: 'Werden meine Quizinhalte zum Training von KI-Modellen verwendet, und wie sind die Daten geschützt?',
    body: 'Nein. Formester verwendet Ihre hochgeladenen PDFs, Prompts und Quizantworten nicht zum Training von KI-Modellen. Die Daten liegen bei Amazon Web Services (AWS) und sind bei der Übertragung und bei der Speicherung verschlüsselt. Automatische, verschlüsselte Datenbank-Backups werden 14 Tage aufbewahrt, und auf Anfrage werden alle Daten vollständig gelöscht.',
  },
]

const moreTools = [
  {
    icon: IconEditSquare,
    name: 'KI-Formular-Generator',
    desc: 'Generieren Sie jedes Formular aus einem Prompt, PDF, Bild oder einer eingefügten Fragenliste.',
    path: '/ai-form-generator/',
  },
  {
    icon: IconCheckboxTick,
    name: 'Online-Test-Generator',
    desc: 'Erstellen Sie längere bewertete Prüfungen mit Timer, Bestehensgrenze und klaren Abschnitten.',
    path: '/test-creator/',
  },
  {
    icon: IconCircleLines,
    name: 'Quiz-Funktionen (Englisch)',
    desc: 'Automatische Bewertung, Weiterleitung je nach Ergebnis, Minuspunkte und sofortiges Feedback im Überblick.',
    path: '/features/quiz-maker-features/',
  },
  {
    icon: IconChartLine,
    name: 'KI-Umfragegenerator',
    desc: 'Erstellen Sie NPS-, CSAT- und Feedback-Umfragen aus einer kurzen Beschreibung.',
    path: '/ai-survey-generator/',
  },
]

const cta = {
  title: [{ text: 'Erstellen Sie Ihr erstes Quiz kostenlos' }],
  // Without a link the button opens the German sign-up.
  buttons: [{ text: 'Kostenlos starten' }],
}

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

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
        'Quiz erstellen, Quiz erstellen kostenlos, Quiz online erstellen, KI Quiz, Quiz mit KI erstellen, KI-Quiz-Generator',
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

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://formester.com/#organization',
      url: 'https://formester.com/',
      logo: 'https://formester.com/logo.svg',
      name: 'Formester',
      email: 'support@formester.com',
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: '49D, Jugsalai',
          addressLocality: 'Jamshedpur',
          addressCountry: 'India',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: '2035 Sunset Lake',
          addressRegion: 'Delaware',
          addressCountry: 'United States',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@formester.com',
        url: 'https://formester.com/contact',
      },
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://formester.com/#website',
      url: 'https://formester.com/',
      name: 'Formester',
      publisher: { '@id': 'https://formester.com/#organization' },
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      headline: heroTitle.map((segment) => segment.text).join(' '),
      description: DESCRIPTION,
      inLanguage: 'de',
      dateModified: '2026-12-22',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
        { '@type': 'ListItem', position: 2, name: 'Quiz erstellen', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Formester KI-Quiz-Generator',
      inLanguage: 'de',
      description: DESCRIPTION,
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/de/preise/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        // The paid plans are billed monthly.
        ...(i > 0 && {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: amount(plan),
            priceCurrency: 'USD',
            billingDuration: 'P1M',
          },
        }),
      })),
      aggregateRating: {
        '@type': 'AggregateRating',
        bestRating: '5',
        ratingValue: '4.7',
        reviewCount: '33',
        worstRating: '1',
      },
      operatingSystem: 'Web',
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
  ],
})
</script>

<style scoped src="../assets/css/pages/ai-quiz-maker.css"></style>
