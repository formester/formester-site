<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Score Quiz"
      buttonText="Quiz generieren"
      placeholder="Beschreiben Sie Ihr Quiz, zum Beispiel ein Quiz zur Fotosynthese für die 8. Klasse mit 10 Multiple-Choice-Fragen und Erklärungen …"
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-inputs-question-types" aria-labelledby="fmstr-cmp-inputs-question-types-heading">
            <div class="fmstr-cmp-inputs-question-types__inner">
              <header class="fmstr-cmp-inputs-question-types__header">
                <h2 id="fmstr-cmp-inputs-question-types-heading" class="fmstr-cmp-inputs-question-types__heading">
                  Eingaben, Fragetypen und wo Ihr Quiz erscheint
                </h2>
                <p class="fmstr-cmp-inputs-question-types__sub">
                  Was Sie eingeben können, was dabei herauskommt und wo Ihr Quiz erscheinen kann.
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
                    <p class="fmstr-cmp-inputs-question-types__desc">{{ row.desc }}</p>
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-question-quality" aria-labelledby="fmstr-cmp-question-quality-heading">
            <div class="fmstr-cmp-question-quality__container">
              <div class="fmstr-cmp-question-quality__inner">
                <div class="fmstr-cmp-question-quality__text">
                  <span class="fmstr-cmp-question-quality__eyebrow">Qualität der Fragen</span>
                  <h2 id="fmstr-cmp-question-quality-heading" class="fmstr-cmp-question-quality__heading">
                    Die KI schreibt den ersten Entwurf. Die endgültige Fassung bestimmen Sie.
                  </h2>
                  <div class="fmstr-cmp-question-quality__body">
                    <p>
                      Formester nutzt Google Gemini und stützt jede Frage auf die Inhalte, die Sie hochgeladen haben.
                      Bei der Prüfung sehen Sie neben jeder Frage die Textstelle aus der Quelle. Markiert wird jede
                      Antwort, die das Modell als richtig eingestuft hat, obwohl der Quelltext nicht eindeutig ist.
                      Nichts steht fest, bis Sie auf Veröffentlichen klicken. Ihre hochgeladenen Inhalte werden nicht
                      zum Training von Modellen Dritter verwendet. Die Prüfung ist nicht optional, und das ist Absicht.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-question-quality__card">
                  <span class="fmstr-cmp-question-quality__pill">Warum die Prüfung wichtig ist</span>
                  <blockquote class="fmstr-cmp-question-quality__quote">
                    „Von KI erstellte Testfragen müssen vor dem Einsatz von Menschen geprüft werden.“
                  </blockquote>
                  <hr class="fmstr-cmp-question-quality__divider" />
                  <p class="fmstr-cmp-question-quality__cite">
                    <IconShield :size="14" />
                    <span
                      >Unabhängige Forschung kommt immer wieder zu dem Ergebnis, dass von KI erstellte Fragen von
                      Menschen geprüft werden müssen, bevor Lernende oder Auszubildende sie bekommen. Bei Formester ist
                      dieser Schritt der Standard und kein nachträglicher Einfall.</span
                    >
                  </p>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-how-to-build-a-quiz" aria-labelledby="fmstr-cmp-how-to-build-a-quiz-heading">
            <div class="fmstr-cmp-how-to-build-a-quiz__inner">
              <header class="fmstr-cmp-how-to-build-a-quiz__header">
                <h2 id="fmstr-cmp-how-to-build-a-quiz-heading" class="fmstr-cmp-how-to-build-a-quiz__heading">
                  So erstellen Sie ein Quiz in unter einer Minute
                </h2>
                <p class="fmstr-cmp-how-to-build-a-quiz__subhead">
                  Vier Schritte von null bis zu einem Quiz, das Sie verschicken können.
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
          <section
            class="fmstr-cmp-why-teams-pick-formester"
            aria-labelledby="fmstr-cmp-why-teams-pick-formester-heading"
          >
            <div class="fmstr-cmp-why-teams-pick-formester__inner">
              <header class="fmstr-cmp-why-teams-pick-formester__header">
                <h2 id="fmstr-cmp-why-teams-pick-formester-heading" class="fmstr-cmp-why-teams-pick-formester__heading">
                  Warum sich Teams für Formester statt für die zehn anderen KI-Quiz-Generatoren entscheiden
                </h2>
                <p class="fmstr-cmp-why-teams-pick-formester__subhead">
                  Das Quiz zu generieren ist der einfache Teil. Was danach kommt, ist der Grund zu bleiben.
                </p>
              </header>
              <div class="fmstr-cmp-why-teams-pick-formester__grid">
                <article v-for="card in whyCards" :key="card.title" class="fmstr-cmp-why-teams-pick-formester__card">
                  <span
                    class="fmstr-cmp-why-teams-pick-formester__icon"
                    :class="`fmstr-cmp-why-teams-pick-formester__icon--${card.color}`"
                    aria-hidden="true"
                  >
                    <component :is="card.icon" :size="card.size || 22" />
                  </span>
                  <h3 class="fmstr-cmp-why-teams-pick-formester__title">{{ card.title }}</h3>
                  <p class="fmstr-cmp-why-teams-pick-formester__desc">{{ card.desc }}</p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <CardGrid
      eyebrow="Für wen"
      description="Für alle, die schnell zuverlässige, professionelle Quizze ohne Handarbeit brauchen."
      columns="3"
      background="#ffffff"
      :title="personasTitle"
      :cards="personas"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-start-from-template" aria-labelledby="fmstr-cmp-start-from-template-heading">
            <div class="fmstr-cmp-start-from-template__inner">
              <header class="fmstr-cmp-start-from-template__header">
                <h2 id="fmstr-cmp-start-from-template-heading" class="fmstr-cmp-start-from-template__heading">
                  Mit einer Quiz-Vorlage starten
                </h2>
                <p class="fmstr-cmp-start-from-template__sub">
                  Jede Vorlage lässt sich vollständig bearbeiten. Tauschen Sie Fragen aus, ändern Sie die Punkte und
                  passen Sie das Branding mit einem Klick an. Die Vorlagen sind auf Englisch.
                </p>
              </header>
              <div class="fmstr-cmp-start-from-template__grid">
                <a
                  v-for="template in templates"
                  :key="template.path"
                  class="fmstr-cmp-start-from-template__card"
                  :href="lp(template.path)"
                >
                  <span class="fmstr-cmp-start-from-template__icon" aria-hidden="true">
                    <component :is="template.icon" :size="20" />
                  </span>
                  <span class="fmstr-cmp-start-from-template__title">{{ template.name }}</span>
                  <ArrowRight :size="16" class="fmstr-cmp-start-from-template__arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-ai-vs-traditional" aria-labelledby="fmstr-cmp-ai-vs-traditional-heading">
            <div class="fmstr-cmp-ai-vs-traditional__inner">
              <header class="fmstr-cmp-ai-vs-traditional__header">
                <h2 id="fmstr-cmp-ai-vs-traditional-heading" class="fmstr-cmp-ai-vs-traditional__heading">
                  KI-Quiz-Generator oder der klassische Weg?
                </h2>
                <p class="fmstr-cmp-ai-vs-traditional__sub">
                  Wann sich die KI lohnt und wann ein Drag-and-Drop-Editor noch gewinnt.
                </p>
              </header>
              <div class="fmstr-cmp-ai-vs-traditional__table-wrap">
                <table class="fmstr-cmp-ai-vs-traditional__table">
                  <thead>
                    <tr>
                      <th>Aufgabe</th>
                      <th class="fmstr-cmp-ai-vs-traditional__th--us">KI-Quiz-Generator von Formester</th>
                      <th>Klassischer Quiz-Editor</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in comparisonRows" :key="row.label">
                      <td class="fmstr-cmp-ai-vs-traditional__row-label">{{ row.label }}</td>
                      <td class="fmstr-cmp-ai-vs-traditional__us-cell">{{ row.ai }}</td>
                      <td>{{ row.manual }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="fmstr-cmp-ai-vs-traditional__caption">
                Beides geht in Formester. Starten Sie ein Quiz mit KI, bearbeiten Sie es von Hand oder bauen Sie es ganz
                ohne KI auf. Das Dashboard ist in jedem Fall dasselbe.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-api-mcp-developers" aria-labelledby="fmstr-cmp-api-mcp-developers-heading">
            <div class="fmstr-cmp-api-mcp-developers__inner">
              <header class="fmstr-cmp-api-mcp-developers__header">
                <span class="fmstr-cmp-api-mcp-developers__eyebrow">Für Entwickler und KI-Agenten</span>
                <h2 id="fmstr-cmp-api-mcp-developers-heading" class="fmstr-cmp-api-mcp-developers__heading">
                  Ihre Quizdaten, bereit für die KI, die Sie schon nutzen
                </h2>
                <p class="fmstr-cmp-api-mcp-developers__sub">
                  Verbinden Sie Claude, ChatGPT oder einen beliebigen KI-Agenten direkt mit Ihren Einreichungen. Oder
                  rufen Sie über die REST-API ab, was Sie brauchen.
                </p>
              </header>
              <div class="fmstr-cmp-api-mcp-developers__grid">
                <article class="fmstr-cmp-api-mcp-developers__card">
                  <span class="fmstr-cmp-api-mcp-developers__badge">Jeden KI-Agenten anbinden</span>
                  <h3 class="fmstr-cmp-api-mcp-developers__card-title">
                    MCP-Server für Claude, ChatGPT und jedes MCP-fähige Modell
                  </h3>
                  <div class="fmstr-cmp-api-mcp-developers__chips">
                    <span class="fmstr-cmp-api-mcp-developers__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Eigene Agenten</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp-developers__desc">
                    Formester bringt einen MCP-Server mit, den jedes MCP-fähige Modell mit einer einzigen Verbindung
                    lesen kann. Fragen Sie in eigenen Worten: „Zeige mir alle, die im Onboarding-Quiz dieser Woche unter
                    60&nbsp;% lagen“, „Welche Frage haben die Lernenden am häufigsten falsch beantwortet?“ oder „Fasse
                    das Feedback aus den gestrigen Schulungseinreichungen zusammen“. Kein CSV-Export, kein Kopieren und
                    Einfügen, kein Zusatzcode.
                  </p>
                  <a
                    class="fmstr-cmp-api-mcp-developers__cta"
                    href="https://docs.formester.com/formester-mcp-server.html"
                  >
                    MCP-Anleitung lesen (Englisch)
                    <ArrowRight :size="14" aria-hidden="true" />
                  </a>
                </article>
                <article class="fmstr-cmp-api-mcp-developers__card">
                  <span class="fmstr-cmp-api-mcp-developers__badge fmstr-cmp-api-mcp-developers__badge--alt"
                    >REST API v2</span
                  >
                  <h3 class="fmstr-cmp-api-mcp-developers__card-title">Oder bauen Sie direkt auf der REST-API auf</h3>
                  <div class="fmstr-cmp-api-mcp-developers__chips">
                    <span class="fmstr-cmp-api-mcp-developers__chip">Token per Self-Service</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Zugriff auf Organisationsebene</span>
                    <span class="fmstr-cmp-api-mcp-developers__chip">Ab Business-Tarif</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp-developers__desc">
                    Zugriff auf Organisationsebene, ein Token, das Sie unter app.formester.com/api mit zwei Klicks
                    selbst erstellen, und voller Lesezugriff auf Formulare und Einreichungen. Version 1 gibt es
                    weiterhin für ältere Integrationen einzelner Formulare, neue Projekte sollten mit Version 2 starten.
                  </p>
                  <a class="fmstr-cmp-api-mcp-developers__cta" href="https://docs.formester.com/formester-api.html">
                    API-Dokumentation lesen (Englisch)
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
          <section class="fmstr-cmp-privacy-data-ownership" aria-labelledby="fmstr-cmp-privacy-data-ownership-heading">
            <div class="fmstr-cmp-privacy-data-ownership__container">
              <div class="fmstr-cmp-privacy-data-ownership__inner">
                <div class="fmstr-cmp-privacy-data-ownership__text">
                  <span class="fmstr-cmp-privacy-data-ownership__eyebrow">Datenschutz und Datenhoheit</span>
                  <h2 id="fmstr-cmp-privacy-data-ownership-heading" class="fmstr-cmp-privacy-data-ownership__heading">
                    Ihre Inhalte trainieren keine KI. Nicht Ihre, nicht unsere und keine andere.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-ownership__body">
                    <p>
                      Wenn Sie ein PDF hochladen, einen Prompt eingeben oder ein Quiz generieren, werden diese Inhalte
                      nur für Ihr Quiz verwendet und für nichts anderes. Nach Abschnitt 4.4 unseres
                      Auftragsverarbeitungsvertrags (AVV) verwendet Formester Kundendaten nicht für Analysen, Werbung,
                      Marketing oder Produkttraining. Für die Anbindung an Google Gemini, mit der wir unsere
                      KI-Funktionen betreiben, gilt dieselbe Grenze.
                    </p>
                    <p>
                      Verschlüsselt bei der Übertragung und bei der Speicherung, gehostet auf Heroku und AWS, mit
                      automatischen verschlüsselten Backups, die 90 Tage aufbewahrt werden, und vollständiger Löschung
                      auf Anfrage. Wir erfüllen DSGVO, UK GDPR und CCPA. Nach SOC 2 oder ISO 27001 sind wir noch nicht
                      zertifiziert, und das sagen wir Ihnen direkt, statt darum herumzureden.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-ownership__card">
                  <span class="fmstr-cmp-privacy-data-ownership__pill">Was im AVV steht</span>
                  <blockquote class="fmstr-cmp-privacy-data-ownership__quote">
                    „Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining.“
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-ownership__divider" />
                  <p class="fmstr-cmp-privacy-data-ownership__cite">
                    Abschnitt 4.4 des Formester Data Processing Agreement (AVV), gültig ab Januar 2026. Aus dem
                    Englischen übersetzt.
                  </p>
                  <div class="fmstr-cmp-privacy-data-ownership__links">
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

    <CallToActionSection :ctaValue="cta" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools-aqm" aria-labelledby="fmstr-cmp-more-ai-tools-aqm-heading">
            <div class="fmstr-cmp-more-ai-tools-aqm__inner">
              <h2 id="fmstr-cmp-more-ai-tools-aqm-heading" class="fmstr-cmp-more-ai-tools-aqm__heading">
                Weitere KI-Tools von Formester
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

    <FaqSection :title="faqTitle" :faqList="faqList" class="page-component-item" />
  </div>
</template>

<script setup>
import { ArrowRight } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconChartPieLine from '@/components/icons/IconChartPieLine.vue'
import IconCheckCircleSolid from '@/components/icons/IconCheckCircleSolid.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconCursorClick from '@/components/icons/IconCursorClick.vue'
import IconDocSquare from '@/components/icons/IconDocSquare.vue'
import IconDollar from '@/components/icons/IconDollar.vue'
import IconEditSquare from '@/components/icons/IconEditSquare.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconGlobeLines from '@/components/icons/IconGlobeLines.vue'
import IconGridRounded from '@/components/icons/IconGridRounded.vue'
import IconHelpCircle from '@/components/icons/IconHelpCircle.vue'
import IconHome from '@/components/icons/IconHome.vue'
import IconIdCard from '@/components/icons/IconIdCard.vue'
import IconNodesTriangle from '@/components/icons/IconNodesTriangle.vue'
import IconPalette from '@/components/icons/IconPalette.vue'
import IconRocket from '@/components/icons/IconRocket.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import IconShield from '@/components/icons/IconShield.vue'
import IconSparkle from '@/components/icons/IconSparkle.vue'
import IconStarOutline from '@/components/icons/IconStarOutline.vue'
import IconTableGrid from '@/components/icons/IconTableGrid.vue'
import IconUserProfile from '@/components/icons/IconUserProfile.vue'
import IconZap from '@/components/icons/IconZap.vue'
import { USER_COUNT } from '@/constants/userCount.de'
import { personalMonthly } from '@/constants/plan.de'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/quiz-erstellen/'
const TITLE = 'Quiz erstellen mit KI: kostenlos starten | Formester'
const DESCRIPTION =
  'Quiz erstellen mit KI: Thema eingeben, bei Bedarf ein PDF anhängen und Fragen mit Punktevorschlägen erhalten. Kostenlos starten und online teilen.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Quiz erstellen mit KI:', highlight: false, color: '#000000' },
  { text: 'kostenlos und online', highlight: true, color: '#000000' },
]
const heroDescription =
  'Machen Sie aus einem Prompt oder PDF in 30 Sekunden ein Quiz mit Punkten. Geben Sie einfach ein Thema ein, und der KI-Quiz-Generator erstellt Fragen, Antworten und Punkte für Sie.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Biologie-Quiz 8. Klasse',
    text: 'Quiz zur Fotosynthese für die 8. Klasse mit 10 Multiple-Choice-Fragen und Punkten für die richtigen Antworten.',
  },
  {
    label: 'Ergebnis-Quiz',
    text: 'Ergebnis-Quiz „Welcher Tarif passt zu Ihnen?“ mit 5 Fragen und Abfrage der E-Mail-Adresse.',
  },
  {
    label: 'Compliance-Quiz',
    text: 'Quiz zu Belästigung am Arbeitsplatz mit 10 Fragen, Bestehensgrenze bei 80 % und Zertifikat.',
  },
]
const heroFooterItems = [
  { text: 'Keine Programmierkenntnisse nötig' },
  { text: `Über ${USER_COUNT} aktive Nutzer` },
  { text: 'Keine Kreditkarte nötig' },
]

const trustbadgesTitle = [
  {
    text: `Über ${USER_COUNT} Lehrkräfte, Personalverantwortliche, Marketingfachleute und Trainer vertrauen Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const inputRows = [
  {
    icon: IconFileFold,
    name: 'Was die KI liest',
    meta: 'Eingaben',
    desc: 'Einen Prompt in eigenen Worten, eine Liste vorhandener Fragen oder ein PDF mit dem Ausgangsmaterial (bis zu 100 MB im Free-Tarif, 1 GB im Personal-Tarif, 50 GB im Business-Tarif). Geben Sie das Thema ein und lassen Sie die KI schreiben, oder laden Sie das Kapitel, die Folien oder den Artikel hoch, zu dem Sie Fragen stellen möchten.',
    pills: ['Prompt', 'Fragenliste', 'PDF', 'Bis zu 50 GB'],
  },
  {
    icon: IconCircleLines,
    name: 'Was die KI erstellt',
    meta: 'Fragetypen',
    desc: 'Mehrfachauswahl, Einfachauswahl, Dropdown und wahr oder falsch (als Einfachauswahl mit den beiden Optionen Wahr und Falsch). Mischen Sie Fragetypen in einem Quiz, gewichten Sie jede Frage anders, vergeben Sie Minuspunkte für falsche Antworten und aktivieren Sie die Antwortprüfung, damit zu jeder falschen Antwort sofort ein Hinweis oder eine Erklärung erscheint.',
    pills: ['Mehrfachauswahl', 'Einfachauswahl', 'Dropdown', 'Wahr oder falsch', 'Minuspunkte', 'Antwortprüfung'],
  },
  {
    icon: IconShareUp,
    name: 'Wo Ihr Quiz erscheint',
    meta: 'Teilen und Einbetten',
    desc: 'Öffentlicher Link, QR-Code und Code zum Einbetten sind von Anfang an dabei. Verschicken Sie das Quiz per E-Mail, binden Sie es auf einer Produktseite oder in einem Schulungsportal ein oder drucken Sie den QR-Code auf ein Arbeitsblatt.',
    pills: ['Link', 'QR-Code', 'Einbettung', 'E-Mail', 'Druck'],
  },
  {
    icon: IconChartLine,
    name: 'Was Sie zurückbekommen',
    meta: 'Punkte und Auswertung',
    desc: 'Punktzahl pro Quiz, Auswertung pro Frage, Bearbeitungszeit, Abschlussrate, Wiederherstellung unvollständiger Einreichungen und Abbrüche pro Frage. Übertragen Sie Ergebnisse an HubSpot, Salesforce, Google Sheets, Slack, Mailchimp, Notion oder eine der über 1.000 Apps, mit denen sich Formester verbindet, oder lösen Sie bei jeder Einreichung einen Webhook aus.',
    pills: [
      'Automatische Bewertung',
      'Bestanden oder nicht',
      'Weiterleitung je nach Ergebnis',
      'Unvollständige Einreichungen',
      'Webhook',
      'Über 1.000 Integrationen',
    ],
  },
]

const buildSteps = [
  {
    title: 'Inhalte einfügen',
    desc: 'Geben Sie einen Prompt ein, zum Beispiel „Grundlagen der Algebra für die 9. Klasse, 10 Multiple-Choice-Fragen“, oder laden Sie ein PDF mit dem Kapitel, den Schulungsfolien oder dem Artikel hoch. Formester liest es und zieht die Fakten heraus, die sich abzufragen lohnen.',
  },
  {
    title: 'Form wählen',
    desc: 'Legen Sie fest, wie viele Fragen Sie möchten und in welchem Format (Mehrfachauswahl, Einfachauswahl, Dropdown, mit Bild oder Video). Punkte-Quiz oder Ergebnis-Quiz, mit oder ohne Zeitlimit, mit oder ohne Antwortprüfung.',
  },
  {
    title: 'Prüfen und bearbeiten',
    desc: 'Der Entwurf landet im Quiz-Editor. Formulieren Sie um, ersetzen Sie eine richtige Antwort, ergänzen Sie eine Frage, die der KI entgangen ist, ändern Sie die Punkte und legen Sie eine Bestehensgrenze fest. Nichts geht online, bevor Sie es sagen.',
  },
  {
    title: 'Teilen und auswerten',
    desc: 'Veröffentlichen Sie einen öffentlichen Link, erstellen Sie einen QR-Code oder betten Sie das Quiz auf Ihrer Website ein. Jede Einreichung landet im Dashboard, mit Punktzahl, Bearbeitungszeit, Abschlussrate und Wiederherstellung unvollständiger Einreichungen. Übertragen Sie Ergebnisse an HubSpot, Salesforce, Google Sheets, Slack oder eine der über 1.000 Apps, mit denen sich Formester verbindet.',
  },
]

const whyCards = [
  {
    icon: IconSparkle,
    color: 'purple',
    title: 'Quizze schneller erstellen',
    desc: 'Erstellen Sie mit KI unterhaltsame, interaktive Quizze, die Ihre Nutzer bei der Stange halten, ob zum Lernen oder zur Unterhaltung.',
  },
  {
    icon: IconNodesTriangle,
    color: 'orange',
    title: 'Schnell eingerichtet',
    desc: 'Mit unserem KI-Generator für Ergebnis-Quizze erstellen Sie schnell ein Quiz, auch ohne Vorkenntnisse.',
  },
  {
    icon: IconChartPieLine,
    color: 'blue',
    title: 'Punkte nach Ihren Regeln',
    desc: 'Punkte-Quizze mit Bestehensgrenze, Ergebnis-Quizze, die je nach Antworten zu einem Ergebnis führen, oder beides in einem. Gewichtete Punkte pro Frage, Minuspunkte für falsche Antworten, Zeitlimits und eine Antwortprüfung, die bei einer falschen Antwort sofort einen Hinweis oder eine Erklärung zeigt. Alles schon eingebaut.',
  },
  {
    icon: IconIdCard,
    color: 'pink',
    title: 'Vollständig anpassbare Ergebnisse',
    desc: 'Richten Sie die Ergebnisse nach den Antworten Ihrer Nutzer aus. So ist jedes Quiz einzigartig und relevant.',
  },
  {
    icon: IconCheckCircleSolid,
    color: 'violet',
    size: 24,
    title: 'Jede Frage vor dem Teilen bearbeiten',
    desc: 'Die KI schreibt den ersten Entwurf, nicht die endgültige Fassung. Ändern Sie die Reihenfolge, formulieren Sie Antwortoptionen um, ändern Sie die richtige Antwort oder löschen Sie Fragen, die nicht passen. Ihr Quiz, Ihre Worte.',
  },
  {
    icon: IconRocket,
    color: 'magenta',
    title: 'Sofortige Ergebnisse und Feedback',
    desc: 'Teilnehmende erhalten ihr Ergebnis sofort. Direkt nach dem Quiz sehen sie ihre Punktzahl oder ihr Ergebnis.',
  },
  {
    icon: IconGridRounded,
    color: 'green',
    title: 'Per Link, QR-Code oder Einbettung teilen',
    desc: 'Zu jedem Quiz gibt es einen öffentlichen Link und einen QR-Code, und mit einem zweizeiligen Code betten Sie es auf jeder Website ein. Teilen Sie es per E-Mail, in einem Schulungsmodul, in Slack oder auf einer Produktseite. Die Antworten landen immer im selben Dashboard.',
  },
  {
    icon: IconCursorClick,
    color: 'rose',
    title: 'Für viele Einsatzzwecke',
    desc: 'Nutzen Sie Quizze für Unterricht, Kundenfeedback oder Schulungen im Team. So sind Ihre Quizze in vielen Bereichen wertvoll.',
  },
]

const personasTitle = [
  { text: 'Wer Quizze', highlight: false },
  { text: 'mit KI erstellt', highlight: true },
]
const personas = [
  {
    tag: 'Lehrkräfte',
    tagColor: 'violet',
    title: '',
    body: 'Laden Sie ein Kapitel als PDF hoch oder fügen Sie Ihre Stundenplanung ein, und Formester entwirft ein bewertetes Quiz zu dem, was Sie wirklich unterrichtet haben. Lassen Sie es automatisch auswerten, aktivieren Sie die Antwortprüfung mit einem Hinweis oder einer Erklärung zu jeder falschen Antwort und sehen Sie im Dashboard schon in Woche vier, wer den Anschluss verliert, nicht erst in Woche vierzehn.',
  },
  {
    tag: 'Marketing',
    tagColor: 'blue',
    title: '',
    body: 'Lead-Magnet-Quizze, die Besuchern Punkte geben, sie zu einer Ergebnisseite mit ihrem Ergebnis leiten und den qualifizierten Lead über die Integrationen von Formester an HubSpot, Salesforce oder Mailchimp übergeben. Wenden Sie Ihr Branding-Kit an, testen Sie verschiedene Texte für die Ergebnisseite im A/B-Test und sehen Sie in der Analyse die Abbrüche pro Frage.',
  },
  {
    tag: 'HR-Teams',
    tagColor: 'green',
    title: '',
    body: 'Wissenschecks beim Onboarding, jährliche Compliance-Auffrischungen und Tests zum Verständnis von Richtlinien, die belegen, dass Ihre Unterlagen gelesen wurden. Formester erfasst Versuche, Bearbeitungszeit und bestandene Punktzahlen pro neuer Person. Bedingte Logik führt Mitarbeitende nach einer falschen Antwort zurück zum passenden Dokument, bevor sie das Quiz wiederholen.',
  },
  {
    tag: 'Coaches und Trainer',
    tagColor: 'amber',
    title: '',
    body: 'Diagnose vor dem Gespräch, Aufnahme-Quizze im Stil eines Persönlichkeitstests und Fortschritts-Checks. Die Ergebnislogik leitet jeden Kunden zu einer eigenen Ergebnisseite mit eigenem Bild, Text und nächstem Schritt. Die Antworten werden mit Ihrem CRM synchronisiert, sodass Sie vor jeder Sitzung wissen, was geantwortet wurde.',
  },
  {
    tag: 'Kursanbieter',
    tagColor: 'rose',
    title: '',
    body: 'Erstellen Sie ein Einstufungsquiz aus einem Prompt mit dem Kursthema, einen Wissenstest aus jedem Kapitel-PDF und ein Abschlussquiz aus dem gesamten Lehrplan. Kombinieren Sie Punkte- und Ergebnislogik, damit dasselbe Quiz Wissen bewertet und Lernende je nach ihren Fehlern zum nächsten Modul leitet.',
  },
]

const templates = [
  { icon: IconTableGrid, name: 'Alle Quiz-Vorlagen (über 50)', path: '/templates/categories/quizzes/' },
  {
    icon: IconUserProfile,
    name: 'Quiz zur Mitarbeiterschulung',
    path: '/templates/employee-training-quiz-assessing-key-skills-46228/',
  },
  {
    icon: IconHelpCircle,
    name: 'Allgemeinwissen (Multiple Choice)',
    path: '/templates/general-knowledge-mcq-quiz-27608/',
  },
  { icon: IconHome, name: 'Lead-Magnet-Quiz für Immobilien', path: '/templates/real-estate-lead-magnet-quiz-46232/' },
  { icon: IconDollar, name: 'Quiz zur finanziellen Gesundheit', path: '/templates/financial-wellness-quiz-46204/' },
  { icon: IconPalette, name: 'Quiz zum Führungsstil', path: '/templates/leadership-style-quiz/' },
  { icon: IconStarOutline, name: 'Wortschatz-Quiz', path: '/templates/vocabulary-quiz-27609/' },
  { icon: IconDocSquare, name: 'Quiz zur Berufsempfehlung', path: '/templates/job-recommendation-quiz-46211/' },
]

const comparisonRows = [
  {
    label: 'Zeit bis zur ersten Frage',
    ai: 'Unter 20 Sekunden aus einem Prompt oder PDF',
    manual: '15 bis 45 Minuten, um 10 Fragen von Grund auf zu schreiben',
  },
  {
    label: 'Fragen schreiben',
    ai: 'Die KI entwirft, Sie bearbeiten',
    manual: 'Sie schreiben jedes Wort',
  },
  {
    label: 'Bewertungslogik',
    ai: 'Automatische Auswertung, Bestehensgrenze, Weiterleitung je nach Ergebnis, gewichtete Punkte, Zeitlimits',
    manual: 'Automatische Auswertung, meist mit Vorlagen',
  },
  {
    label: 'Aus einem PDF generieren',
    ai: 'Ja. Laden Sie das Kapitel oder die Folien hoch.',
    manual: 'Nein. Sie lesen die Quelle und tippen dann.',
  },
  {
    label: 'Bearbeiten',
    ai: 'Jede Frage lässt sich vor dem Veröffentlichen bearbeiten',
    manual: 'Jede Frage lässt sich bearbeiten',
  },
  {
    label: 'Antwortprüfung (sofortiges Feedback, Hinweise)',
    ai: 'Eingebaut',
    manual: 'Meist eine eigene Einstellung',
  },
  {
    label: 'Gut geeignet für',
    ai: 'Erste Entwürfe, Wissenschecks zu umfangreichem Material, Schulungen in großem Umfang',
    manual: 'Kleine eigene Quizze, bei denen jedes Wort zählt',
  },
  {
    label: 'Ehrlich gesagt: die Schwäche',
    ai: '5 bis 10 % der generierten Fragen müssen umformuliert werden',
    manual: 'Langsam bei viel Ausgangsmaterial',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const extrasTitle = [
  { text: 'Was Lehrkräfte, Trainer und Marketing-Teams an unseren Quizzen schätzen', highlight: false },
]
const extras = [
  {
    id: 1,
    title: 'Einreichungen begrenzen',
    description_markdown: `Legen Sie eine Höchstzahl an Einreichungen, ein Enddatum oder eine Bestehensgrenze fest, nach deren Erreichen das Quiz ausgeblendet wird. Das hilft bei Tests mit Zeitvorgabe, bei Aktionen für die ersten 100 Teilnehmenden und bei Schulungen, die an einem bestimmten Tag enden müssen. Mehr zum [Formular-Limit](${lp('/features/form-limiter/')}).`,
    cardImage: strapiImage('Component_937_1232837894.png', 'Screenshot des Formular-Limits in Formester', 1364, 1042),
  },
  {
    id: 2,
    title: 'QR-Code für jedes Quiz',
    description_markdown: `Zu jedem veröffentlichten Quiz gehört ein QR-Code. Drucken Sie ihn auf ein Arbeitsblatt, zeigen Sie ihn auf einer Folie oder setzen Sie ihn in die Fußzeile einer E-Mail. Der QR-Code führt zum selben Quiz wie der Link. Mehr zum [QR-Code-Generator](${lp('/features/qr-code-generator/')}).`,
    cardImage: strapiImage('Component_936_fbb00ec273.png', 'Screenshot des QR-Code-Generators in Formester', 682, 522),
  },
  {
    id: 3,
    title: 'Quiz automatisch übersetzen',
    description_markdown: `Erstellen Sie ein Quiz in einer Sprache und veröffentlichen Sie es per KI-Übersetzung in weiteren Sprachen, ohne die Logik neu zu schreiben. Punkte, Ergebnisse und Auswertung werden über alle Sprachen zusammengeführt. So werten Sie ein Quiz aus und nicht viele. Mehr zu [mehrsprachigen Übersetzungen](${lp('/features/multi-language-form-translations/')}).`,
    cardImage: strapiImage('Component_926_2_91ff6d31b7.svg', 'Screenshot der Übersetzungen in Formester', 682, 522),
  },
  {
    id: 4,
    title: 'Quizze auch ohne Internet ausfüllen',
    description_markdown: `Installieren Sie die Formester-App auf Laptop, Tablet oder Smartphone, und das Quiz funktioniert ohne Verbindung. Antworten werden auf dem Gerät gespeichert. Sobald es wieder online ist, wird jede Einreichung automatisch mit dem Dashboard synchronisiert. Das hilft bei Feldarbeit, Veranstaltungen vor Ort und in Schulungsräumen mit schlechtem WLAN. Mehr zu [Offline-Formularen](${lp('/features/offline-forms/')}).`,
    cardImage: strapiImage('step3_de74c10630.svg', 'Illustration von Offline-Quizzen', 311, 250),
  },
]

const testimonialsHeading = [{ text: 'Das sagen unsere Kunden über Formester', highlight: false }]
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

const cta = {
  title: [{ text: 'Erstellen Sie Ihr erstes Quiz. Kostenlos, ohne Kreditkarte.' }],
  description: 'Oder probieren Sie zuerst den Generator oben aus, ganz ohne Registrierung.',
  // Without a link the button opens the German sign-up.
  buttons: [{ text: 'Jetzt kostenlos generieren' }],
}

const moreTools = [
  {
    icon: IconEditSquare,
    name: 'KI-Formular-Generator',
    desc: 'Generieren Sie jedes Formular aus einem Prompt, einem PDF oder einer Fragenliste.',
    path: '/ai-form-generator/#ai-form-builder',
  },
  {
    icon: IconChartLine,
    name: 'KI-Umfragegenerator',
    desc: 'NPS, CSAT oder Mitarbeiterengagement, aus einer Beschreibung in einer Zeile.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconGlobeLines,
    name: 'Mehrsprachige Formulare mit KI',
    desc: 'Einmal schreiben, automatisch in über 180 Sprachen veröffentlichen.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconZap,
    name: 'Workflow-Automatisierung',
    desc: 'Logik, Weiterleitung und Benachrichtigungen aus Formularantworten auslösen.',
    path: '/features/workflows/',
  },
]

const faqTitle = [{ text: 'Häufig gestellte Fragen', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: 'Kann ich mit Formester kostenlos ein Quiz erstellen?',
    body: `Ja. Quizze mit KI generieren und bearbeiten Sie in allen Tarifen, auch im Free-Tarif für 0 $ pro Monat. Der Free-Tarif enthält unbegrenzte Formulare, unbegrenzte Antworten, alle Feldtypen, die automatische Punktevergabe für Quizze, die Abbruchanalyse und Zahlungen. Auf Quizzen im Free-Tarif erscheint das Formester-Branding (ab dem Personal-Tarif für ${personalMonthly.price} pro Monat entfernbar). API-Zugriff gibt es ab dem Business-Tarif. Alle Einzelheiten stehen auf der Preisseite. Alle Preise in US-Dollar.`,
  },
  {
    header: 'Was ist ein Ergebnis-Quiz?',
    body: 'Ein Ergebnis-Quiz zeigt je nach Antworten ein persönliches Ergebnis. Teilnehmende bekommen passende Empfehlungen oder Erkenntnisse statt nur einer Punktzahl.',
  },
  {
    header: 'Was ist ein Punkte-Quiz?',
    body: 'Ein Punkte-Quiz vergibt Punkte für die Antworten und zeigt am Ende eine Gesamtpunktzahl. Es eignet sich für Tests, Prüfungen und Wissenschecks.',
  },
  {
    header: 'Wie erstellt Formester Quizfragen aus meinen Inhalten?',
    body: 'Geben Sie einen Prompt mit dem Thema ein („Grundlagen der Algebra für die 9. Klasse, 10 Fragen“) oder laden Sie ein PDF mit dem Kapitel, den Folien oder dem Artikel hoch. Formester liest die Quelle, zieht die Fakten heraus, die sich abzufragen lohnen, und entwirft Fragen mit Antwortoptionen, der richtigen Antwort und optionalen Erklärungen. Danach prüfen, bearbeiten und veröffentlichen Sie. Ohne Ihre Freigabe geht nichts online.',
  },
  {
    header: 'Kann ich Ergebnisse und Punkte anpassen?',
    body: 'Ja. Sie legen Bewertungsregeln fest, ändern Punkte und passen die Ergebnisse je nach Antworten an Ihr Ziel an.',
  },
  {
    header: 'Kann ich jede Frage der KI bearbeiten?',
    body: 'Ja. Jede Frage landet im Editor, mit der Textstelle aus der Quelle daneben. Formulieren Sie um, ersetzen Sie die richtige Antwort, fügen Sie weitere Antwortoptionen hinzu, löschen Sie die Frage oder ergänzen Sie eine, die der KI entgangen ist. Fragen, Antworten, Punkte, Design und Logik ändern Sie jederzeit, vor und nach dem Veröffentlichen. Die Prüfung ist der Standardschritt, Sie müssen nicht danach suchen.',
  },
  {
    header: 'Welche Arten von Quizzen kann ich erstellen?',
    body: 'Sie können Punkte-Quizze, Ergebnis-Quizze, Persönlichkeitstests, Wissenstests und Feedback-Quizze für jeden Zweck erstellen.',
  },
  {
    header: 'Wie teile ich mein Quiz oder binde es ein?',
    body: 'Zu jedem Quiz gibt es drei Möglichkeiten: einen öffentlichen Link, den Sie überall verschicken können, einen QR-Code für Arbeitsblätter oder Termine vor Ort und einen Code, mit dem Sie das Quiz in jede Webseite einbetten. Die Antworten landen im selben Dashboard, egal über welchen Weg sie kommen.',
  },
  {
    header: 'Funktionieren die Quizze auf dem Smartphone?',
    body: 'Ja. Alle Quizze passen sich automatisch an und lassen sich auf Smartphone, Tablet und Desktop ausfüllen. Der Offline-Modus erfasst Antworten auch bei schlechtem WLAN und synchronisiert sie, sobald das Gerät wieder online ist.',
  },
  {
    header: 'Was kann ich dem KI-Quiz-Generator geben?',
    body: 'Einen kurzen Prompt, eine Liste vorhandener Fragen oder ein PDF mit dem Ausgangsmaterial. Geben Sie das Thema ein und lassen Sie die KI die Fragen schreiben, fügen Sie Ihre eigene Liste ein und lassen Sie sie formatieren und mit Punkten versehen, oder laden Sie das Dokument hoch, aus dem das Quiz entstehen soll.',
  },
  {
    header: 'Welche Fragetypen erstellt die KI?',
    body: 'Mehrfachauswahl, Einfachauswahl, Dropdown, Fragen mit Bildern und Fragen mit Video. Sie können alle in einem Quiz kombinieren. Jede Frage kann eigene Punkte haben, eine Erklärung zur richtigen Antwort, die über die Antwortprüfung erscheint, und einen Platz in einem Abschnitt mit oder ohne Zeitlimit.',
  },
  {
    header: 'Punkte-Quiz oder Ergebnis-Quiz: Was passt besser?',
    body: 'Nehmen Sie ein Punkte-Quiz, wenn es um richtig und falsch geht, etwa bei Schulungen, Zertifizierungen von Mitarbeitenden oder Tests im Unterricht. Nehmen Sie ein Ergebnis-Quiz, wenn die Antworten zu einem Ergebnis führen sollen, etwa bei Lead-Magneten, Persönlichkeitstests oder Produktempfehlungen. In Formester können Sie beides in einem Quiz kombinieren. So kann ein Marketing-Quiz den Lead bewerten und ihn gleichzeitig zum passenden Angebot leiten.',
  },
  {
    header: 'Wie flexibel ist die Punktevergabe?',
    body: 'Punkte pro Frage, gewichtete Kategorien, Bestehensgrenzen, Zeitlimits und Verzweigungen nach Punktzahl oder einzelnen Antworten. Mit der Weiterleitung je nach Ergebnis ordnen Sie jeder Kombination von Antworten eine eigene Ergebnisseite mit eigenem Text, Bild und Button zu. Die Antwortprüfung kann bei einer falschen Antwort sofort einen Hinweis oder eine Erklärung zeigen.',
  },
  {
    header: 'Wie genau sind die Fragen, die die KI erstellt?',
    body: 'Veröffentlichte Forschung (BMC Medical Education, 2025) zeigt, dass von KI erstellte Multiple-Choice-Fragen im ersten Entwurf in etwa 38 % der Fälle eine ordentliche Trennschärfe erreichen und rund 6 % einen sachlichen Fehler enthalten. Deshalb stützt Formester jede Frage auf die Inhalte, die Sie hochgeladen haben, zeigt bei der Prüfung die Textstelle aus der Quelle neben der Frage und veröffentlicht nichts, bis Sie auf Veröffentlichen klicken.',
  },
  {
    header: 'Werden meine hochgeladenen Inhalte zum Training der KI verwendet?',
    body: 'Nein. Nach Abschnitt 4.4 unseres AVV verwendet Formester Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining. Dieselbe Grenze gilt für die Anbindung an Google Gemini, mit der wir unsere KI-Funktionen betreiben. Ihre PDFs, Prompts und Quizantworten bleiben in Ihrem Konto, sind bei der Übertragung und bei der Speicherung verschlüsselt und werden auf Anfrage vollständig gelöscht. Lesen Sie dazu den AVV und die Sicherheitsübersicht.',
  },
  {
    header: 'Kann ich die Antworten meines Quiz mit Claude oder ChatGPT abfragen?',
    body: 'Ja. Formester bringt einen MCP-Server (Model Context Protocol) mit, den jeder MCP-fähige KI-Agent (Claude, ChatGPT, eigene Agenten) mit einer einzigen Verbindung lesen kann. Fragen Sie Ihren KI-Assistenten in eigenen Worten: „Welche Lernenden lagen diese Woche unter 60 %?“ oder „Zeige mir alle, die Frage 4 falsch beantwortet haben.“ Außerdem gibt es eine öffentliche REST-API (v2) mit einem Token, das Sie unter app.formester.com/api selbst erstellen. Mehr dazu in der API-Dokumentation und der MCP-Anleitung.',
  },
]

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
      description:
        'Machen Sie aus einem Prompt oder PDF in 30 Sekunden ein Punkte-Quiz, Ergebnis-Quiz oder einen Persönlichkeitstest. Jede Frage der KI bearbeiten, per Link, QR-Code oder Einbettung teilen und alle Ergebnisse in einem Dashboard verfolgen.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal'][i],
        url: 'https://formester.com/de/preise/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        // The paid plan is billed monthly.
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

<style scoped src="../../assets/css/pages/ai-quiz-maker.css"></style>
