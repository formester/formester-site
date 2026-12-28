<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Kostenlosen Fragebogen erstellen"
      placeholder="Beschreiben Sie Ihren Fragebogen, fügen Sie Ihre Fragen ein oder laden Sie ein PDF oder Bild hoch …"
      suggestionsTitle="Beliebte Fragebögen zum Ausprobieren"
      :templatesUrl="lp('/templates/categories/survey-forms/')"
      templatesText="Lieber mit einer Vorlage starten? Fragebogen-Vorlagen ansehen"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <FeatureShowcase
      description="Starten Sie mit einem Prompt, einer Datei, einer Vorlage oder einem leeren Fragebogen. Danach folgen Sie diesen vier Schritten."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Sie können einen Fragebogen erstellen, teilen und auswerten, ohne zu bezahlen. Hier sehen Sie, was der Free-Tarif enthält und was extra kostet."
      :title="freeTitle"
      :itemList="freeItems"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-question-types" aria-labelledby="fmstr-cmp-question-types-heading">
            <div class="fmstr-cmp-question-types__inner">
              <header class="fmstr-cmp-question-types__header">
                <span class="fmstr-cmp-question-types__eyebrow">Fragetypen</span>
                <h2 id="fmstr-cmp-question-types-heading" class="fmstr-cmp-question-types__heading">
                  Fragetypen und wann Sie welchen nutzen
                </h2>
                <p class="fmstr-cmp-question-types__sub">
                  Wählen Sie den Typ, der zu der Antwort passt, die Sie brauchen. Die KI kann alle nutzen: kurzer und
                  langer Text, Einfach- und Mehrfachauswahl, Bildauswahl, Dropdown, Bewertungsskala, Sternebewertung,
                  Rangfolge, Matrix, Zahl, Datum, <a :href="lp('/features/file-upload-forms/')">Datei-Upload</a> und
                  <a :href="lp('/features/electronic-signature/')">Unterschrift</a>.
                </p>
              </header>

              <div class="fmstr-cmp-question-types__grid">
                <article v-for="type in questionTypes" :key="type.title" class="fmstr-cmp-question-types__card">
                  <span
                    class="fmstr-cmp-question-types__icon"
                    :class="`fmstr-cmp-question-types__icon--${type.color}`"
                    aria-hidden="true"
                  >
                    <component :is="type.icon" :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-question-types__title">{{ type.title }}</h3>
                  <p class="fmstr-cmp-question-types__desc">{{ type.desc }}</p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <ThreeColBenefits
      description="Passen Sie den Fragebogen an die Menschen an, die ihn beantworten, und bringen Sie ihn dann dorthin, wo sie sind."
      :title="designTitle"
      :itemList="designItems"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Jede Antwort wird in Ihrem Formester-Konto gespeichert. Lesen Sie sie dort oder senden Sie sie an die Tools, die Sie schon nutzen."
      :title="answersTitle"
      :itemList="answersItems"
      class="page-component-item"
    />

    <TemplateSection
      slug="questionnaire-maker"
      description="Starten Sie mit einer von mehr als 70 kostenlosen Vorlagen für Umfragen und Fragebögen und passen Sie dann die Fragen an. Die Vorlagen sind auf Englisch."
      :title="templatesTitle"
      :button="templatesButton"
      :specificTemplate="templates"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-who-builds-questionnaires"
            aria-labelledby="fmstr-cmp-who-builds-questionnaires-heading"
          >
            <div class="fmstr-cmp-who-builds-questionnaires__inner">
              <header class="fmstr-cmp-who-builds-questionnaires__header">
                <span class="fmstr-cmp-who-builds-questionnaires__eyebrow">Wer mit Formester arbeitet</span>
                <h2
                  id="fmstr-cmp-who-builds-questionnaires-heading"
                  class="fmstr-cmp-who-builds-questionnaires__heading"
                >
                  Wer mit Formester Fragebögen erstellt
                </h2>
                <p class="fmstr-cmp-who-builds-questionnaires__sub">
                  Jede Karte führt zu einer Vorlage, die Sie kopieren und bearbeiten können.
                </p>
              </header>

              <div class="fmstr-cmp-who-builds-questionnaires__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-who-builds-questionnaires__card">
                  <span class="fmstr-cmp-who-builds-questionnaires__icon" aria-hidden="true">
                    <component :is="team.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-who-builds-questionnaires__title">{{ team.title }}</h3>
                  <MarkdownContent :content="team.desc" class="fmstr-cmp-who-builds-questionnaires__desc" />
                  <a class="fmstr-cmp-who-builds-questionnaires__cta" :href="lp(team.path)">
                    {{ team.cta }}
                    <ArrowRight :size="14" aria-hidden="true" />
                  </a>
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
          <section class="fmstr-cmp-qm-privacy" aria-labelledby="fmstr-cmp-qm-privacy-heading">
            <div class="fmstr-cmp-qm-privacy__container">
              <div class="fmstr-cmp-qm-privacy__inner">
                <div class="fmstr-cmp-qm-privacy__text">
                  <span class="fmstr-cmp-qm-privacy__eyebrow">Datenschutz und Datenhoheit</span>
                  <h2 id="fmstr-cmp-qm-privacy-heading" class="fmstr-cmp-qm-privacy__heading">
                    Ihre Fragebogendaten gehören Ihnen. Wir trainieren keine KI damit.
                  </h2>
                  <div class="fmstr-cmp-qm-privacy__body">
                    <p>
                      Ihre Prompts, Dateien, Fragen und Antworten sind Ihre Daten. Laut unserem
                      Auftragsverarbeitungsvertrag (AVV) verwenden wir sie nicht, um KI-Modelle zu trainieren, Werbung
                      zu schalten oder Marketing zu betreiben.
                    </p>
                    <p>
                      Die Daten sind bei der Speicherung verschlüsselt und werden per TLS übertragen. Formester hält
                      DSGVO, UK GDPR und CCPA ein. Nach SOC 2 oder ISO 27001 sind wir noch nicht zertifiziert. Für
                      Gesundheitsdaten unterzeichnen wir im <a :href="lp('/enterprise/')">Enterprise-Tarif</a> ein
                      HIPAA-BAA.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-qm-privacy__card">
                  <span class="fmstr-cmp-qm-privacy__pill">AVV, Abschnitt 4.4</span>
                  <blockquote class="fmstr-cmp-qm-privacy__quote">
                    „Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder das Training von
                    Modellen der künstlichen Intelligenz oder des maschinellen Lernens, es sei denn, dies ist für die
                    Erbringung der Dienste unbedingt erforderlich.“
                  </blockquote>
                  <hr class="fmstr-cmp-qm-privacy__divider" />
                  <p class="fmstr-cmp-qm-privacy__cite">
                    Formester Data Processing Addendum (AVV). Aus dem Englischen übersetzt.
                  </p>
                  <div class="fmstr-cmp-qm-privacy__links">
                    <a :href="lp('/dpa/')">AVV lesen →</a>
                    <a :href="lp('/security/')">Sicherheit im Überblick →</a>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section
            class="fmstr-cmp-questionnaire-vs-survey-vs-form"
            aria-labelledby="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
          >
            <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__inner">
              <header class="fmstr-cmp-questionnaire-vs-survey-vs-form__header">
                <span class="fmstr-cmp-questionnaire-vs-survey-vs-form__eyebrow">Fragebogen oder Umfrage?</span>
                <h2
                  id="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
                  class="fmstr-cmp-questionnaire-vs-survey-vs-form__heading"
                >
                  Fragebogen, Umfrage oder Formular: Was ist der Unterschied?
                </h2>
                <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__sub">
                  Die drei Begriffe werden oft gleich verwendet. Der Unterschied zeigt Ihnen, mit welcher Vorlage Sie am
                  besten starten. Mehr dazu lesen Sie unter
                  <a :href="lp('/blog/survey-vs-questionnaire/')">Umfrage oder Fragebogen (Englisch)</a>, oder
                  vergleichen Sie die Optionen in unserem Ratgeber
                  <a :href="lp('/blog/best-questionnaire-software/')">beste Fragebogen-Software (Englisch)</a>.
                </p>
              </header>

              <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__table-wrap">
                <table class="fmstr-cmp-questionnaire-vs-survey-vs-form__table">
                  <thead>
                    <tr>
                      <th></th>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__th--us">Fragebogen</th>
                      <th>Umfrage</th>
                      <th>Formular</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in compareRows" :key="row.label">
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">{{ row.label }}</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">{{ row.questionnaire }}</td>
                      <td>{{ row.survey }}</td>
                      <td>{{ row.form }}</td>
                    </tr>
                    <tr>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">Hier starten</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">
                        <a :href="lp('/templates/categories/survey-forms/')">Fragebogen-Vorlagen</a>
                      </td>
                      <td><a :href="lp('/ai-survey-generator/')">KI-Umfragegenerator</a></td>
                      <td><a :href="lp('/ai-form-generator/') + '#ai-form-builder'">KI-Formular-Generator</a></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__caption">
                Ein Beispiel: Ein Anamnesebogen ist ein Fragebogen. Eine Studie, die ihn 400 Patienten vorlegt, ist eine
                Umfrage. Eine Seite, auf der man einen Arzttermin bucht, ist ein Formular.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection title="Häufig gestellte Fragen" :faqList="faqList" class="page-component-item" />

    <CallToActionSection :ctaValue="cta" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import MarkdownContent from '@/components/MarkdownContent.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBeaker from '@/components/icons/IconBeaker.vue'
import IconCalendarBlank from '@/components/icons/IconCalendarBlank.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconListDots from '@/components/icons/IconListDots.vue'
import IconMessageSquare from '@/components/icons/IconMessageSquare.vue'
import IconMortarboard from '@/components/icons/IconMortarboard.vue'
import IconPen from '@/components/icons/IconPen.vue'
import IconSquareCheck from '@/components/icons/IconSquareCheck.vue'
import IconTarget from '@/components/icons/IconTarget.vue'
import IconUsersDuo from '@/components/icons/IconUsersDuo.vue'
import { USER_COUNT } from '@/constants/userCount.de'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/fragebogen-erstellen/'
const TITLE = 'Fragebogen erstellen: online und kostenlos | Formester'
const DESCRIPTION =
  'Erstellen Sie Ihren Fragebogen online und kostenlos: Fragen mit KI generieren, per Link oder QR-Code teilen und Antworten im Dashboard auswerten.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [{ text: 'Fragebogen online erstellen: kostenlos und mit KI', highlight: false, color: '#000000' }]
const heroDescription =
  'Beschreiben Sie, was Sie fragen möchten, fügen Sie vorhandene Fragen ein oder laden Sie ein PDF oder Bild hoch. Unser KI-Fragebogen-Generator erstellt einen Entwurf, den Sie bearbeiten und dann per Link, QR-Code oder Einbettung teilen. Im Free-Tarif gibt es kein Limit für Fragebögen oder Antworten.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    icon: 'graduation-cap',
    label: 'Feedback von Studierenden zum Semester',
    text: 'Feedbackfragebogen für Studierende zu diesem Semester, mit Bewertungsskalen und einer offenen Frage.',
  },
  {
    icon: 'stethoscope',
    label: 'Patientenaufnahme mit Anamnese',
    text: 'Fragebogen zur Patientenaufnahme mit Symptomen, Krankengeschichte und Kontaktdaten.',
  },
  {
    icon: 'flask-conical',
    label: 'Anonyme Forschung mit Einwilligung',
    text: 'Anonymer Fragebogen für mein Forschungsprojekt, mit einer Einwilligungsfrage und Likert-Skalen.',
  },
  {
    icon: 'users',
    label: 'Arbeitsbelastung und Unterstützung im Team',
    text: 'Anonyme Mitarbeiterbefragung zu Arbeitsbelastung, Unterstützung im Team und Weiterentwicklung, mit Bewertungsskalen.',
  },
  {
    icon: 'shopping-bag',
    label: 'Marktforschung zu einem neuen Produkt',
    text: 'Marktforschungsfragebogen zu einem neuen Produkt: wer es kauft, wie oft und welcher Preis angemessen wirkt.',
  },
  {
    icon: 'smile',
    label: 'Kundenzufriedenheit von 0 bis 10',
    text: 'Umfrage zur Kundenzufriedenheit mit einer Weiterempfehlungsfrage von 0 bis 10 und einem offenen Kommentarfeld.',
  },
]
const heroFooterItems = [
  { text: 'Free-Tarif, keine Kreditkarte nötig' },
  { text: 'Keine Programmierkenntnisse nötig' },
  { text: `Von über ${USER_COUNT} Nutzern verwendet` },
]

const trustbadgesTitle = [
  {
    text: `Über ${USER_COUNT} Unternehmen weltweit vertrauen Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// Same shape as the CMS media fields FeatureShowcase and ThreeColBenefits read.
const strapiImage = (url, alt, width, height) => ({ imageAlt: alt, imageUrl: null, image: { url, width, height } })
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const stepsTitle = [{ text: 'So erstellen Sie kostenlos einen Online-Fragebogen', highlight: false }]
const steps = [
  {
    id: 493,
    title: 'Mit KI oder einer Vorlage starten',
    description_markdown: `Beschreiben Sie Ihren Fragebogen, fügen Sie vorhandene Fragen ein oder laden Sie [ein PDF](${lp('/features/convert-pdf-to-fillable-form/')}) oder ein Bild hoch. Die KI schreibt einen Entwurf mit passenden Fragetypen, zum Beispiel Bewertungsskalen für Meinungen und Auswahlfragen für Fakten. Sie können auch eine Vorlage wählen oder mit einem leeren Fragebogen beginnen.`,
    cardImage: strapiImage(`${S3}Component_934_f8fc4b4797.png`, 'Screenshot des KI-Generators in Formester', 682, 521),
  },
  {
    id: 491,
    title: 'Fragen bearbeiten',
    description_markdown: `Formulieren Sie Fragen um, sortieren Sie sie neu oder löschen Sie sie. Ergänzen Sie Fragetypen, die im Entwurf fehlen, zum Beispiel eine Rangfolge oder eine Matrix. [Fügen Sie dann Ihr Logo hinzu und wählen Sie ein Design](${lp('/features/branding-kit/')}), damit der Fragebogen zu Ihrer Marke passt.`,
    cardImage: strapiImage(
      `${S3}a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg`,
      'Screenshot der Branding-Einstellungen in Formester',
      682,
      521,
    ),
  },
  {
    id: 498,
    title: 'Vorschau ansehen und testen',
    description_markdown: `Öffnen Sie die Vorschau und beantworten Sie den Fragebogen selbst, auf dem Smartphone und am Laptop. Legen Sie fest, welche Fragen Pflicht sind. Sie können auch [die Anzahl der Antworten begrenzen oder ein Enddatum festlegen](${lp('/features/form-limiter/')}).`,
    cardImage: strapiImage(
      `${S3}Component_942_1cfab7e277.png`,
      'Screenshot der bedingten Logik in Formester',
      682,
      521,
    ),
  },
  {
    id: 492,
    title: 'Teilen und Antworten ansehen',
    description:
      'Veröffentlichen Sie den Fragebogen und teilen Sie dann den Link, drucken Sie den QR-Code aus oder betten Sie den Fragebogen auf Ihrer Website ein. Antworten erscheinen in Ihrem Dashboard, sobald sie abgesendet werden, mit einem Diagramm für jede Frage.',
    cardImage: strapiImage(
      `${S3}Component_931_6d1d4e253f.png`,
      'Screenshot der Optionen zum Veröffentlichen in Formester',
      682,
      521,
    ),
  },
]

const freeTitle = [{ text: 'Was im Fragebogen-Generator von Formester kostenlos ist', highlight: false }]
const freeItems = [
  {
    id: 9001,
    title: 'Unbegrenzte Fragebögen und Antworten',
    icon: 'infinity',
    description:
      'Erstellen Sie so viele Fragebögen, wie Sie brauchen, und sammeln Sie so viele Antworten, wie Sie bekommen. Auch die Anzahl der Fragen pro Fragebogen ist nicht begrenzt.',
  },
  {
    id: 9002,
    title: 'KI, die Ihre Dateien liest',
    icon: 'scan-text',
    description:
      'Erstellen Sie 2 Fragebögen pro Tag mit KI. Laden Sie ein PDF oder ein Bild (PNG, JPG, GIF oder WebP) mit bis zu 10 MB hoch, und die KI macht daraus Fragen.',
  },
  {
    id: 9003,
    title: 'Alle Fragetypen',
    icon: 'list-checks',
    description:
      'Bewertungsskalen, Rangfolge, Matrix, Bildauswahl, Datei-Upload und Unterschrift sind alle im Free-Tarif enthalten.',
  },
  {
    id: 9004,
    title: 'Teilen und Auswertungen',
    icon: 'share-2',
    description:
      'Teilen Sie den Fragebogen per Link oder QR-Code oder betten Sie ihn ein. Sie sehen zu jeder Frage ein Diagramm und erfahren, wo Befragte abbrechen. Die Antworten können Sie als CSV-Datei herunterladen.',
  },
  {
    id: 9005,
    title: 'Integrationen',
    icon: 'blocks',
    title_url: lp('/integrations/'),
    description_markdown: `Senden Sie Antworten an ein einzelnes Google Sheet sowie an [Slack](${lp('/integrations/slack/')}), [Notion](${lp('/integrations/notion/')}), Mailchimp oder Zapier.`,
  },
  {
    id: 9006,
    title: 'Wofür Sie einen bezahlten Tarif brauchen',
    icon: 'crown',
    description_markdown: `Seiten überspringen und UND/ODER-Regeln gibt es ab dem [Personal-Tarif](${lp('/pricing/')}). Ab diesem Tarif können Sie auch das Formester-Branding entfernen. [Unvollständige Antworten ansehen](${lp('/features/partial-submissions/')}) und PDFs exportieren können Sie im Business-Tarif.`,
  },
]

const designTitle = [{ text: 'Logik, Design und Teilen', highlight: false }]
// The icons are decorative, so the alt text falls back to each card's title.
const designItems = [
  {
    id: 9101,
    title: 'Logik, die Fragen ausblendet',
    description_markdown: `[Blenden Sie Fragen je nach früheren Antworten ein oder aus](${lp('/features/conditional-logic/')}), damit alle nur sehen, was auf sie zutrifft. Das geht im Free-Tarif, und Sie können die Regeln auch von der KI erstellen lassen. Ab dem Personal-Tarif können Sie Seiten überspringen und Bedingungen mit UND oder ODER kombinieren.`,
    cardImage: strapiImage(`${S3}flexible_289850105c.svg`, '', 69, 69),
  },
  {
    id: 9102,
    title: 'Ihre Marke, in jedem Tarif',
    description:
      'Fügen Sie Ihr Logo hinzu und wählen Sie ein Design. Zeigen Sie mit Fragebögen im Kartenformat immer nur eine Frage an. Das ist auf dem Smartphone leicht zu beantworten. Das Formester-Branding entfernen Sie ab dem Personal-Tarif.',
    cardImage: strapiImage(`${S3}legal_document_signatures_3d7c2e2658.svg`, '', 69, 69),
  },
  {
    id: 9103,
    title: 'Dort teilen, wo die Befragten sind',
    description_markdown: `Teilen Sie einen Link, [drucken Sie einen QR-Code](${lp('/features/qr-code-generator/')}) für einen Raum oder einen Flyer oder [betten Sie den Fragebogen auf Ihrer Website ein](${lp('/features/embed-forms/')}). Schließen Sie ihn an einem festen Datum oder nach einer festen Anzahl von Antworten.`,
    cardImage: strapiImage(`${S3}connected_cefd076a47.svg`, '', 69, 69),
  },
]

const answersTitle = [{ text: 'Antworten ansehen und nutzen', highlight: false }]
const answersItems = [
  {
    id: 9201,
    title: 'Ein Diagramm für jede Frage',
    description_markdown: `Jede Frage hat [ein eigenes Diagramm](${lp('/features/form-analytics/')}). So sehen Sie auf einen Blick, wie geantwortet wurde. Die Abbruchdaten zeigen, bei welcher Frage Befragte aufhören.`,
    cardImage: strapiImage(`${S3}robust_analytics_cd40e12719.svg`, '', 69, 68),
  },
  {
    id: 9202,
    title: 'Antworten herunterladen oder synchronisieren',
    description_markdown: `Laden Sie alle Antworten als CSV-Datei für Excel, SPSS oder R herunter. Oder senden Sie neue Antworten direkt beim Eingang an [Google Sheets](${lp('/integrations/google-sheets/')}).`,
    cardImage: strapiImage(`${S3}integrations_f083da9aaf.svg`, '', 69, 69),
  },
  {
    id: 9203,
    title: 'Auf jede Antwort reagieren',
    description_markdown: `[Lassen Sie sich per E-Mail benachrichtigen, wenn jemand den Fragebogen absendet](${lp('/features/email-notification-for-form-submission/')}), posten Sie Antworten in Slack oder [starten Sie einen Workflow](${lp('/features/workflows/')}). [Zapier](${lp('/integrations/zapier/')}) und Webhooks verbinden Formester mit Tausenden weiteren Apps.`,
    cardImage: strapiImage(`${S3}payment_processing_3f1b353410.svg`, '', 68, 68),
  },
]

const questionTypes = [
  {
    icon: IconChartColumns,
    color: 'blue',
    title: 'Bewertungsskala',
    desc: 'Damit messen Sie, wie stark jemand zustimmt oder wie zufrieden jemand ist. Eine Skala mit 5 Stufen ist leicht zu beantworten. Beschriften Sie sie ausgewogen, mit genauso vielen positiven wie negativen Stufen.',
  },
  {
    icon: IconSquareCheck,
    color: 'green',
    title: 'Einfach- und Mehrfachauswahl',
    desc: 'Für Fakten und feste Kategorien, zum Beispiel die Altersgruppe oder welche Funktionen jemand nutzt. Schnell zu beantworten und leicht als Diagramm darzustellen. Halten Sie die Liste auf dem Smartphone kurz.',
  },
  {
    icon: IconPen,
    color: 'orange',
    title: 'Offener Text',
    desc: 'Wenn Sie Antworten in den eigenen Worten der Befragten möchten oder die Optionen noch nicht kennen. Jede dieser Fragen kostet Mühe. Stellen Sie deshalb nur wenige pro Fragebogen.',
  },
  {
    icon: IconListDots,
    color: 'violet',
    title: 'Rangfolge',
    desc: 'Wenn Sie wissen müssen, welche von mehreren Optionen am wichtigsten ist. Die Befragten bringen die Optionen durch Ziehen in die gewünschte Reihenfolge. Beschränken Sie die Liste deshalb auf etwa fünf Optionen.',
  },
]

// desc is Markdown, so the cards can link inside the text.
const teams = [
  {
    icon: IconBeaker,
    title: 'Marktforschung',
    desc: 'Umfragen zur Markenbekanntheit, Konzepttests für Produkte und Studien zu Kundensegmenten. Nutzen Sie Bewertungsskalen und Matrixfragen und laden Sie die Antworten dann als CSV-Datei herunter.',
    cta: 'Vorlage für Marktforschung',
    path: '/templates/market-research-survey-701/',
  },
  {
    icon: IconUsersDuo,
    title: 'HR- und People-Teams',
    desc: 'Pulsbefragungen zum Engagement, Onboarding-Check-ins, Austrittsgespräche und Feedback zu Schulungen. Lesen Sie die Ergebnisse zu jeder Frage, sobald Antworten eingehen.',
    cta: 'Vorlage für Mitarbeiterbefragungen',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconMessageSquare,
    title: 'Customer Success',
    desc: `[NPS (Englisch)](${lp('/blog/how-to-make-a-net-promoter-score-survey/')}), CSAT und Nachfassen nach einem Support-Ticket. Senden Sie zufriedenen Kunden eine andere E-Mail als unzufriedenen, je nach Punktzahl.`,
    cta: 'CSAT-Vorlage',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconTarget,
    title: 'Marketing und Leadgenerierung',
    desc: `Fragebögen zur Lead-Qualifizierung und zu Content-Vorlieben. Fügen Sie eine [berechnete Punktzahl](${lp('/features/calculating-fields/')}) hinzu, um Leads zu priorisieren, und senden Sie Antworten an [Mailchimp](${lp('/integrations/mailchimp/')}) oder Ihr CRM.`,
    cta: 'Vorlagen für Leadgenerierung',
    path: '/templates/categories/lead-generation/',
  },
  {
    icon: IconCalendarBlank,
    title: 'Events und Operations',
    desc: 'Fragen vor dem Event, Feedback zu den Sessions und Umfragen danach. Drucken Sie einen QR-Code aus, damit alle vor Ort mit dem Smartphone antworten können.',
    cta: 'Vorlage für Event-Feedback',
    path: '/templates/event-feedback-survey-698/',
  },
  {
    icon: IconMortarboard,
    title: 'Forschende und Studierende',
    desc: 'Fragebögen für Kursarbeiten, Feldforschung für Abschlussarbeiten und Feedback zum Unterricht. Der Free-Tarif hat kein Antwortlimit, und die Antworten laden Sie als CSV-Datei für SPSS oder R herunter.',
    cta: 'Vorlagen für Analysen und Bewertungen',
    path: '/templates/categories/analysis-and-assessment/',
  },
]

const templatesTitle = [{ text: 'Kostenlose Fragebogen-Vorlagen', highlight: false }]
const templatesButton = { link: lp('/templates/categories/survey-forms/'), text: 'Weitere Vorlagen' }
const templates = [
  { text: 'client-onboarding-questionnaire' },
  { text: 'interview-questionnaire-form-31420' },
  { text: 'medical-questionnaire-25366' },
]

const testimonialsHeading = [{ text: 'Das sagen die Kunden von Formester', highlight: false }]
// Translated from the English reviews on pages/questionnaire-maker.vue; the section says so.
// Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Beitragseinreichungen, die Erfassung von Leads, Feedback und Umfragen. Einfacher geht es nicht.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist für mich eine der großen Stärken des Produkts. Außerdem beantwortet der Gründer selbst Fragen und klärt Unklarheiten. Das erlebt man nicht alle Tage.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'Der KI-Formular-Generator von Formester bietet viele Anpassungsmöglichkeiten. Online-Formulare lassen sich sehr einfach erstellen. Die erstellten Formulare sind benutzerfreundlich und funktionieren auf dem Smartphone und am Desktop. Wir können auch eigene Designs erstellen. Datei-Uploads sind in Umfragen ebenfalls möglich. Mir gefällt, wie einfach ich in wenigen Minuten Formulare erstellen kann, ganz ohne Programmierkenntnisse. Die Oberfläche ist sehr ansprechend und leicht zu bedienen. Vorkenntnisse braucht man keine.',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Ich ziehe gerade meine Formulare von Paperform um, das ich über 4 Jahre genutzt habe. Bisher bin ich begeistert! Die eingebetteten Formulare und Pop-ups von Paperform auf meinen Websites und denen meines Mannes habe ich schon durch Formester-Formulare ersetzt.',
  },
]

const compareRows = [
  {
    label: 'Was es ist',
    questionnaire: 'Die Liste der Fragen.',
    survey: 'Die ganze Studie: wen Sie fragen, wie viele und was die Antworten zeigen.',
    form: 'Eine Seite, die Angaben für eine bestimmte Aufgabe sammelt.',
  },
  {
    label: 'Wofür',
    questionnaire: 'Meinungen, Gewohnheiten und Fakten von Menschen erfragen.',
    survey: 'Rückschlüsse auf eine größere Gruppe ziehen.',
    form: 'Anmeldungen, Buchungen, Bewerbungen und Zahlungen.',
  },
]

const faqList = [
  {
    id: 9401,
    header: 'Wie kann ich kostenlos einen Fragebogen erstellen?',
    body: 'Geben Sie oben auf dieser Seite in das Feld ein, was Sie fragen möchten, oder fügen Sie ein PDF oder Bild mit vorhandenen Fragen hinzu. Die KI erstellt einen Entwurf, den Sie bearbeiten können. Oder Sie starten mit einer Vorlage. Der Free-Tarif von Formester enthält unbegrenzte Fragebögen und Antworten, und Sie brauchen keine Kreditkarte. Wenn der Fragebogen fertig ist, teilen Sie ihn per Link, QR-Code oder Einbettung.',
  },
  {
    id: 9403,
    header: 'Kann ein KI-Fragebogen-Generator aus meinem Thema oder PDF einen Fragebogen erstellen?',
    body: 'Ja. Beschreiben Sie das Thema und wer antworten soll. Der KI-Fragebogen-Generator von Formester schreibt die Fragen und wählt für jede einen Typ aus. Sie können auch ein PDF oder ein Foto eines Papierfragebogens hochladen, und die KI macht daraus einen Online-Fragebogen. Lesen und bearbeiten Sie den Entwurf, bevor Sie ihn teilen.',
  },
  {
    id: 9404,
    header: 'Kann ChatGPT eine Umfrage erstellen?',
    body: 'ChatGPT kann Fragen für eine Umfrage als Text schreiben, aber es kann sie nicht online stellen und keine Antworten sammeln. Fügen Sie die Fragen in das KI-Feld von Formester ein. Daraus entsteht ein Fragebogen, den andere ausfüllen können.',
  },
  {
    id: 9405,
    header: 'Mit welcher App kann ich einen Fragebogen erstellen?',
    body: 'Formester nutzen Sie im Browser, Sie müssen also nichts installieren. Beantworten lässt sich der Fragebogen auf jedem Smartphone und Computer. Es gibt auch andere Online-Formular-Tools, zum Beispiel Google Forms oder Typeform.',
  },
  {
    id: 9406,
    header: 'Hat Formester eine Sprunglogik?',
    body: 'Ja. In jedem Tarif blenden Regeln Fragen je nach früheren Antworten ein oder aus, damit alle nur sehen, was auf sie zutrifft. Ganze Seiten überspringen Sie ab dem Personal-Tarif.',
  },
  {
    id: 9407,
    header: 'Was ist der Unterschied zwischen einem Fragebogen und einer Umfrage?',
    body: 'Ein Fragebogen ist die Liste der Fragen. Eine Umfrage ist die ganze Studie, die ihn nutzt: wen Sie fragen, wie viele Personen und was die Antworten zeigen. Ein Anamnesebogen ist ein Fragebogen, und eine Studie, die ihn 400 Patienten vorlegt, ist eine Umfrage.',
  },
  {
    id: 9408,
    header: 'Werden meine Daten zum Training von KI verwendet?',
    body: 'Nein. Laut unserem Auftragsverarbeitungsvertrag (AVV) verwenden wir Ihre Fragen und Antworten nicht, um KI-Modelle zu trainieren, Werbung zu schalten oder Marketing zu betreiben.',
  },
]

// Only the first button renders; without a link it opens the German sign-up.
const cta = {
  title: [{ text: 'Erstellen Sie Ihren kostenlosen Fragebogen' }],
  description:
    'Der Free-Tarif enthält unbegrenzte Fragebögen und Antworten, alle Fragetypen und den KI-Generator. Keine Kreditkarte nötig.',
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
        'Fragebogen erstellen, Fragebogen online erstellen, Fragebogen kostenlos erstellen, Online-Fragebogen, Fragebogen-Generator, Likert-Skala, KI-Fragebogen',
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
      headline: heroTitle[0].text,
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
        { '@type': 'ListItem', position: 2, name: 'Fragebogen erstellen', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Formester Fragebogen-Generator',
      inLanguage: 'de',
      description:
        'Online-Fragebogen-Generator mit KI, Vorlagen und Auswertungen der Antworten. Der Free-Tarif enthält unbegrenzte Fragebögen, unbegrenzte Antworten, alle Fragetypen und einfache Logik. Erweiterte Logik gibt es ab dem Personal-Tarif.',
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
            billingIncrement: 'P1M',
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

<style scoped src="../assets/css/pages/questionnaire-maker.css"></style>
