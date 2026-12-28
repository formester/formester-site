<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Umfrage generieren"
      placeholder="Beschreiben Sie Ihre Umfrage, zum Beispiel eine Pulsbefragung für ein Vertriebsteam mit 40 Personen, 8 Fragen, Zustimmungsskalen und zwei offenen Fragen …"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-survey-previews" aria-labelledby="fmstr-cmp-survey-previews-title">
            <div class="fmstr-cmp-survey-previews__container">
              <header class="fmstr-cmp-survey-previews__header">
                <span class="fmstr-cmp-survey-previews__eyebrow">So funktioniert es</span>
                <h2 id="fmstr-cmp-survey-previews-title" class="fmstr-cmp-survey-previews__title">
                  Beispielumfragen für den Start
                </h2>
                <p class="fmstr-cmp-survey-previews__intro">
                  Ein KI-Umfragegenerator schreibt Fragen aus einer kurzen Beschreibung. So kann eine Umfrage aussehen,
                  wenn Sie mit einem Prompt, einem PDF oder einer Vorlage beginnen.
                </p>
              </header>
              <div class="fmstr-cmp-survey-previews__grid">
                <div v-for="card in previewCards" :key="card.name" class="fmstr-cmp-survey-previews__col">
                  <article class="fmstr-cmp-survey-previews__card">
                    <div class="fmstr-cmp-survey-previews__head">
                      <span class="fmstr-cmp-survey-previews__cat">{{ card.cat }}</span>
                      <h3 class="fmstr-cmp-survey-previews__name">{{ card.name }}</h3>
                      <p class="fmstr-cmp-survey-previews__meta">
                        <b>{{ card.sourceLabel }}:</b> {{ card.source }}
                      </p>
                      <p class="fmstr-cmp-survey-previews__meta"><b>Geeignet für:</b> {{ card.output }}</p>
                      <div class="fmstr-cmp-survey-previews__pills">
                        <span>{{ card.questions.length }} Fragen</span><span>{{ card.duration }}</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__body">
                      <div v-for="(q, i) in card.questions" :key="q.text" class="fmstr-cmp-survey-previews__qa">
                        <div class="fmstr-cmp-survey-previews__qn">Frage {{ i + 1 }} · {{ q.type }}</div>
                        <div class="fmstr-cmp-survey-previews__qt">{{ q.text }}</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-survey-previews__foot">{{ card.foot }}</div>
                  </article>
                  <a class="fmstr-cmp-survey-previews__cta" href="#ai-form-builder">Eigene Umfrage erstellen →</a>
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
          <section class="fmstr-cmp-attributes" aria-labelledby="fmstr-cmp-attributes-title">
            <div class="fmstr-cmp-attributes__container">
              <header class="fmstr-cmp-attributes__header">
                <span class="fmstr-cmp-attributes__eyebrow">Was die KI annimmt</span>
                <h2 id="fmstr-cmp-attributes-title" class="fmstr-cmp-attributes__title">
                  Was Sie eingeben und was Sie bekommen
                </h2>
                <p class="fmstr-cmp-attributes__intro">
                  Starten Sie mit einem Prompt, einer Datei oder eigenen Fragen. Sie bekommen eine Umfrage, die Sie
                  bearbeiten und teilen können.
                </p>
              </header>
              <div class="fmstr-cmp-attributes__rows">
                <div v-for="row in attributeRows" :key="row.label" class="fmstr-cmp-attributes__row">
                  <div class="fmstr-cmp-attributes__label">
                    <span class="fmstr-cmp-attributes__tile" aria-hidden="true"
                      ><component :is="row.icon" :size="20"
                    /></span>
                    <span class="fmstr-cmp-attributes__label-text"
                      ><strong>{{ row.label }}</strong
                      ><span>{{ row.sub }}</span></span
                    >
                  </div>
                  <div class="fmstr-cmp-attributes__value">
                    <p>{{ row.text }}</p>
                    <div class="fmstr-cmp-attributes__chips">
                      <span v-for="chip in row.chips" :key="chip" class="fmstr-cmp-attributes__chip">{{ chip }}</span>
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
          <section class="fmstr-cmp-asg-quality-control" aria-labelledby="fmstr-cmp-asg-quality-control-heading">
            <div class="fmstr-cmp-asg-quality-control__container">
              <div class="fmstr-cmp-asg-quality-control__inner">
                <div class="fmstr-cmp-asg-quality-control__text">
                  <span class="fmstr-cmp-asg-quality-control__eyebrow">Qualität der Fragen</span>
                  <h2 id="fmstr-cmp-asg-quality-control-heading" class="fmstr-cmp-asg-quality-control__heading">
                    Prüfen Sie die Fragen vor dem Versand
                  </h2>
                  <div class="fmstr-cmp-asg-quality-control__body">
                    <p>
                      Wie Sie eine Frage formulieren, kann die Antwort verändern. Auch eine KI kann eine verzerrte Frage
                      schreiben, genau wie ein Mensch. Lesen Sie den Entwurf deshalb einmal durch, bevor Sie ihn teilen.
                    </p>
                    <p>
                      Jeder Entwurf öffnet sich zuerst im Editor. Dort formulieren Sie Fragen um, ändern die Skala,
                      löschen oder verschieben sie. Sie können auch der KI sagen, was sie ändern soll.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-asg-quality-control__card">
                  <span class="fmstr-cmp-asg-quality-control__pill">Worauf Sie achten sollten</span>
                  <h3 class="fmstr-cmp-asg-quality-control__card-title">Formulierungen, die Antworten verzerren</h3>
                  <ul class="fmstr-cmp-asg-quality-control__list">
                    <li v-for="pattern in biasPatterns" :key="pattern.name" class="fmstr-cmp-asg-quality-control__item">
                      <IconCheck class="fmstr-cmp-asg-quality-control__check" :size="20" :stroke-width="2.2" />
                      <span class="fmstr-cmp-asg-quality-control__item-text"
                        ><strong>{{ pattern.name }}</strong
                        >{{ pattern.text }}</span
                      >
                    </li>
                  </ul>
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
          <section class="fmstr-cmp-comparison-table" aria-labelledby="fmstr-cmp-comparison-table-title">
            <div class="fmstr-cmp-comparison-table__container">
              <header class="fmstr-cmp-comparison-table__header">
                <span class="fmstr-cmp-comparison-table__eyebrow">Direkt verglichen</span>
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  KI-Umfragegenerator oder klassisches Umfragetool?
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">
                  Mit beiden bekommen Sie am Ende eine Umfrage. Der Unterschied ist, wie viel Sie davon selbst
                  schreiben.
                </p>
              </header>
              <div class="fmstr-cmp-comparison-table__wrap">
                <div class="fmstr-cmp-comparison-table__scroll">
                  <table class="fmstr-cmp-comparison-table__table">
                    <thead>
                      <tr>
                        <th scope="col">Aufgabe</th>
                        <th scope="col" class="fmstr-cmp-comparison-table__th-us">KI-Umfragegenerator von Formester</th>
                        <th scope="col">Klassisches Umfragetool</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="row in comparisonRows" :key="row.label">
                        <td class="fmstr-cmp-comparison-table__row-label">{{ row.label }}</td>
                        <td class="fmstr-cmp-comparison-table__cell-us">{{ row.ai }}</td>
                        <td>{{ row.manual }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p class="fmstr-cmp-comparison-table__caption">
                Sie entscheiden, was Sie fragen. Die KI hilft beim Formulieren.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      description="Der Ablauf ist derselbe, ob mit Prompt, PDF oder Vorlage."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-benefits" aria-labelledby="fmstr-cmp-benefits-heading">
            <div class="fmstr-cmp-benefits__inner">
              <header class="fmstr-cmp-benefits__header">
                <span class="fmstr-cmp-benefits__eyebrow">Warum unser Generator</span>
                <h2 id="fmstr-cmp-benefits-heading" class="fmstr-cmp-benefits__heading">
                  Warum mit einem KI-Umfragetool starten?
                </h2>
                <p class="fmstr-cmp-benefits__sub">
                  Es hilft, wenn Sie wissen, was Sie herausfinden möchten, aber nicht, wie Sie danach fragen sollen.
                </p>
              </header>
              <div class="fmstr-cmp-benefits__grid">
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--blue" aria-hidden="true">
                    <IconRocket :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Sie beginnen nicht mit einem leeren Blatt</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Oft dauert es am längsten, die erste Frage zu finden. Beschreiben Sie Ihre Idee, lassen Sie sich
                    einen Entwurf schreiben und ändern Sie, was nicht passt.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--violet" aria-hidden="true">
                    <IconChartTrend :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Es kennt gängige Umfragearten</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Fragen Sie direkt nach einer CSAT-, NPS-, eNPS- oder Pulsbefragung. Zum Beispiel nach einer
                    NPS-Umfrage mit einer Folgefrage zur Bewertung.
                  </p>
                </article>
                <article class="fmstr-cmp-benefits__card">
                  <span class="fmstr-cmp-benefits__icon fmstr-cmp-benefits__icon--rose" aria-hidden="true">
                    <IconShieldTick :size="22" :stroke-width="2" />
                  </span>
                  <h3 class="fmstr-cmp-benefits__title">Sie haben das letzte Wort</h3>
                  <p class="fmstr-cmp-benefits__body">
                    Die Umfrage geht erst online, wenn Sie sie veröffentlichen. Lesen Sie den Entwurf, ändern Sie
                    Formulierungen und entfernen Sie Fragen, die Sie nicht brauchen.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-persona-grid" aria-labelledby="fmstr-cmp-persona-grid-title">
            <div class="fmstr-cmp-persona-grid__container">
              <header class="fmstr-cmp-persona-grid__header">
                <span class="fmstr-cmp-persona-grid__eyebrow">Wer Formester nutzt</span>
                <h2 id="fmstr-cmp-persona-grid-title" class="fmstr-cmp-persona-grid__title">Umfragen für jedes Team</h2>
                <p class="fmstr-cmp-persona-grid__intro">
                  Das kann jedes Team fragen, mit einer passenden Vorlage für den Start.
                </p>
              </header>
              <div class="fmstr-cmp-persona-grid__grid">
                <article v-for="persona in personas" :key="persona.title" class="fmstr-cmp-persona-grid__card">
                  <span class="fmstr-cmp-persona-grid__icon" aria-hidden="true"
                    ><component :is="persona.icon" :size="20"
                  /></span>
                  <h3 class="fmstr-cmp-persona-grid__heading">{{ persona.title }}</h3>
                  <p class="fmstr-cmp-persona-grid__body">{{ persona.body }}</p>
                  <a class="fmstr-cmp-persona-grid__link" :href="lp(persona.path)">{{ persona.link }} →</a>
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
          <section class="fmstr-cmp-templates-grid" aria-labelledby="fmstr-cmp-templates-grid-title">
            <div class="fmstr-cmp-templates-grid__container">
              <header class="fmstr-cmp-templates-grid__header">
                <span class="fmstr-cmp-templates-grid__eyebrow">Vorlagen</span>
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  Mit einer kostenlosen Umfragevorlage starten
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Wählen Sie eine aus, passen Sie die Fragen an und teilen Sie die Umfrage. Die Vorlagen sind auf
                  Englisch.
                </p>
              </header>
              <div class="fmstr-cmp-templates-grid__grid">
                <a
                  v-for="template in templates"
                  :key="template.path"
                  :href="lp(template.path)"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true"
                    ><component :is="template.icon" :size="20"
                  /></span>
                  <span class="fmstr-cmp-templates-grid__name">{{ template.name }}</span>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">→</span>
                </a>
              </div>
              <div class="fmstr-cmp-templates-grid__footer">
                <a :href="lp('/templates/categories/survey-forms/')">Alle Umfragevorlagen ansehen →</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-privacy-data-trust" aria-labelledby="fmstr-cmp-privacy-data-trust-heading">
            <div class="fmstr-cmp-privacy-data-trust__container">
              <div class="fmstr-cmp-privacy-data-trust__inner">
                <div class="fmstr-cmp-privacy-data-trust__text">
                  <span class="fmstr-cmp-privacy-data-trust__eyebrow">Datenschutz und Datenhoheit</span>
                  <h2 id="fmstr-cmp-privacy-data-trust-heading" class="fmstr-cmp-privacy-data-trust__heading">
                    Ihre Umfragedaten gehören Ihnen. Wir trainieren nicht damit.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-trust__body">
                    <p>
                      Wir verwenden Ihre Umfragedaten nicht für Training, Werbung, Analysen oder Marketing. Das steht in
                      unserem Auftragsverarbeitungsvertrag (AVV). KI-Anfragen laufen über OpenRouter. Der Dienst steht
                      in der Liste der Unterauftragsverarbeiter im selben Vertrag.
                    </p>
                    <p>
                      Ihre Daten werden verschlüsselt gespeichert und per TLS übertragen, und Zahlungsdaten verarbeitet
                      Stripe. Wir erfüllen DSGVO, UK GDPR und CCPA. Nach SOC 2 oder ISO 27001 sind wir noch nicht
                      zertifiziert, und das steht auch auf unserer Sicherheitsseite. Für HIPAA unterzeichnen wir ein
                      BAA. <a :href="lp('/enterprise/')">Sprechen Sie uns zu HIPAA an</a>.
                    </p>
                  </div>
                </div>
                <aside class="fmstr-cmp-privacy-data-trust__card">
                  <span class="fmstr-cmp-privacy-data-trust__pill">Aus unserem AVV</span>
                  <blockquote class="fmstr-cmp-privacy-data-trust__quote">
                    „Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining.“
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-trust__divider" />
                  <p class="fmstr-cmp-privacy-data-trust__cite">
                    Formester Data Processing Agreement (AVV). Aus dem Englischen übersetzt.
                  </p>
                  <div class="fmstr-cmp-privacy-data-trust__links">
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-api-mcp" aria-labelledby="fmstr-cmp-api-mcp-title">
            <div class="fmstr-cmp-api-mcp__container">
              <header class="fmstr-cmp-api-mcp__header">
                <span class="fmstr-cmp-api-mcp__eyebrow">Für KI-Workflows gemacht</span>
                <h2 id="fmstr-cmp-api-mcp-title" class="fmstr-cmp-api-mcp__title">
                  Ihre Umfrageantworten, bereit für die KI, die Sie schon nutzen
                </h2>
                <p class="fmstr-cmp-api-mcp__intro">
                  Verbinden Sie Ihre Umfragen über unseren MCP-Server mit anderen KI-Tools oder über die REST-API mit
                  Ihren eigenen Systemen.
                </p>
              </header>
              <div class="fmstr-cmp-api-mcp__grid">
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge">MCP-Server</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">
                    Formester mit Claude, ChatGPT oder jedem MCP-fähigen Modell verbinden
                  </h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-api-mcp__chip">Eigene Agenten</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Verbinden Sie Formester mit einem MCP-fähigen Modell und lassen Sie es Ihre Antworten direkt lesen.
                    Fragen Sie Claude „Was haben Kritiker im letzten Quartal gesagt?“ oder lassen Sie sich die Kunden
                    auflisten, die schlecht bewertet haben.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >MCP-Anleitung lesen (Englisch) →</a
                  >
                </article>
                <article class="fmstr-cmp-api-mcp__card">
                  <span class="fmstr-cmp-api-mcp__badge fmstr-cmp-api-mcp__badge--alt">REST API v2</span>
                  <h3 class="fmstr-cmp-api-mcp__card-title">Oder bauen Sie direkt auf der REST-API auf</h3>
                  <div class="fmstr-cmp-api-mcp__chips">
                    <span class="fmstr-cmp-api-mcp__chip">Token per Self-Service</span>
                    <span class="fmstr-cmp-api-mcp__chip">Zugriff auf Organisationsebene</span>
                  </div>
                  <p class="fmstr-cmp-api-mcp__body">
                    Holen Sie Antworten in Ihr Data Warehouse, schicken Sie vorausgefüllte Umfrage-URLs aus Ihrem CRM
                    zurück oder bauen Sie eine eigene Auswertung. Ihren API-Token erstellen Sie selbst.
                  </p>
                  <a class="fmstr-cmp-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >API-Dokumentation lesen (Englisch) →</a
                  >
                </article>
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
          <section class="fmstr-cmp-cross-sell" aria-labelledby="fmstr-cmp-cross-sell-title">
            <div class="fmstr-cmp-cross-sell__container">
              <header class="fmstr-cmp-cross-sell__header">
                <span class="fmstr-cmp-cross-sell__eyebrow">Mehr von Formester</span>
                <h2 id="fmstr-cmp-cross-sell-title" class="fmstr-cmp-cross-sell__title">
                  Weitere KI-Tools von Formester
                </h2>
                <p class="fmstr-cmp-cross-sell__intro">
                  Erstellen Sie mit KI auch Formulare, Quizze, Übersetzungen und Logik.
                </p>
              </header>
              <div class="fmstr-cmp-cross-sell__grid">
                <a v-for="tool in moreTools" :key="tool.path" :href="lp(tool.path)" class="fmstr-cmp-cross-sell__tile">
                  <span class="fmstr-cmp-cross-sell__thumb" aria-hidden="true"
                    ><component :is="tool.icon" :size="24"
                  /></span>
                  <h3 class="fmstr-cmp-cross-sell__name">{{ tool.name }}</h3>
                  <p class="fmstr-cmp-cross-sell__body">{{ tool.desc }}</p>
                  <span class="fmstr-cmp-cross-sell__link">Ansehen →</span>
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
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconCardSplit from '@/components/icons/IconCardSplit.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconChartTrend from '@/components/icons/IconChartTrend.vue'
import IconCheck from '@/components/icons/IconCheck.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconDocList from '@/components/icons/IconDocList.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconGlobeLines from '@/components/icons/IconGlobeLines.vue'
import IconGradCap from '@/components/icons/IconGradCap.vue'
import IconGridFour from '@/components/icons/IconGridFour.vue'
import IconLock from '@/components/icons/IconLock.vue'
import IconMessageTail from '@/components/icons/IconMessageTail.vue'
import IconPathRoute from '@/components/icons/IconPathRoute.vue'
import IconRocket from '@/components/icons/IconRocket.vue'
import IconSearch from '@/components/icons/IconSearch.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import IconShieldTick from '@/components/icons/IconShieldTick.vue'
import IconSmile from '@/components/icons/IconSmile.vue'
import IconStar from '@/components/icons/IconStar.vue'
import IconUser from '@/components/icons/IconUser.vue'
import { USER_COUNT } from '@/constants/userCount.de'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/umfrage-erstellen/'
const TITLE = 'Umfrage erstellen mit KI: kostenlos starten | Formester'
const DESCRIPTION =
  'Umfrage erstellen mit dem kostenlosen KI-Umfragetool: Thema beschreiben, Fragen von der KI erhalten und online per Link oder QR-Code teilen.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Umfrage erstellen mit KI:', highlight: false, color: '#000000' },
  { text: 'kostenlos und online', highlight: true, color: '#000000' },
]
const heroDescription =
  'Umfrage online erstellen: Beschreiben Sie, was Sie herausfinden möchten, oder laden Sie ein PDF oder Bild hoch. Der KI-Umfragegenerator von Formester schreibt Fragen, Antwortoptionen und Bewertungsskalen. Sie bearbeiten den Entwurf und teilen ihn.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Kundenzufriedenheit (CSAT)',
    text: 'Umfrage zur Kundenzufriedenheit für SaaS-Kunden mit 6 Fragen, einer NPS-Frage und einer offenen Frage.',
  },
  {
    label: 'Pulsbefragung im Team',
    text: 'Quartalsweise Pulsbefragung für ein Vertriebsteam mit 40 Personen, 8 Likert-Fragen.',
  },
  {
    label: 'Markenbekanntheit',
    text: 'Umfrage zur Markenbekanntheit bei Online-Käufern der Generation Z mit 7 Fragen, darunter eine Frage zur ungestützten Markenbekanntheit.',
  },
]
const heroFooterItems = [
  { text: 'Unbegrenzte Formulare' },
  { text: 'Keine Kreditkarte nötig' },
  { text: `Von über ${USER_COUNT} Nutzern verwendet` },
  { text: 'Dauerhaft kostenlos' },
  { text: 'Unbegrenzte Antworten' },
  { text: 'Über 650 kostenlose Vorlagen' },
  { text: 'Über 1.000 Integrationen' },
]

const trustbadgesTitle = [
  {
    text: `Über ${USER_COUNT} Nutzer weltweit vertrauen Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// The three surveys shown on the English page, translated.
const previewCards = [
  {
    cat: 'Aus einem Prompt',
    name: 'Vierteljährliche Umfrage zur Kundenzufriedenheit',
    sourceLabel: 'Prompt',
    source:
      '„Vierteljährliche Umfrage zur Kundenzufriedenheit für ein SaaS-Team. Likert-Skalen und offene Fragen gemischt. 8 Fragen.“',
    output: 'herausfinden, warum Kunden schlecht bewertet haben',
    duration: 'ca. 3 Min.',
    foot: 'Scrollen Sie, um alle 8 Fragen zu sehen.',
    questions: [
      {
        type: 'Likert 1 bis 5',
        text: 'Wie bewerten Sie Ihre letzte Erfahrung mit uns auf einer Skala von 1 bis 5?',
      },
      { type: 'Offene Frage', text: 'Was hat Ihnen an dieser Erfahrung am besten gefallen?' },
      { type: 'Offene Frage', text: 'Was hat Ihre Erwartungen nicht erfüllt, falls es etwas gab?' },
      { type: 'Multiple Choice', text: 'Welche Funktion haben Sie in diesem Monat am häufigsten genutzt?' },
      {
        type: 'NPS 0 bis 10',
        text: 'Wie wahrscheinlich ist es, dass Sie uns einer Kollegin oder einem Kollegen empfehlen?',
      },
      {
        type: 'Folgefrage',
        text: 'Was hätte Ihre Erfahrung heute zu einer 10 von 10 gemacht? (Fügen Sie im Editor eine Regel hinzu, die diese Frage nur zeigt, wenn Frage 1 mit 3 oder weniger bewertet wurde.)',
      },
      { type: 'Ja oder nein', text: 'Hat unser Team schnell genug reagiert?' },
      { type: 'Optional', text: 'Möchten Sie uns noch etwas mitteilen?' },
    ],
  },
  {
    cat: 'Aus einem PDF',
    name: 'Vierteljährliche Pulsbefragung im Vertrieb',
    sourceLabel: 'Quelle',
    source: 'OKR-Briefing für Q2 (PDF, 4 Seiten)',
    output: 'erfahren, wie es dem Team in jedem Quartal geht',
    duration: 'ca. 5 Min.',
    foot: 'Scrollen Sie, um alle 12 Fragen zu sehen.',
    questions: [
      {
        type: 'eNPS 0 bis 10',
        text: 'Auf einer Skala von 0 bis 10: Wie wahrscheinlich ist es, dass Sie uns als Arbeitgeber weiterempfehlen?',
      },
      { type: 'Offene Frage', text: 'Was hat Ihnen die Arbeit in diesem Quartal am meisten erschwert?' },
      {
        type: 'Multiple Choice',
        text: 'Bei welchem OKR sind Sie am sichersten, dass Ihr Team es erreicht?',
      },
      { type: 'Likert', text: 'Ich habe die Mittel, die ich brauche, um meine beste Arbeit zu leisten.' },
      {
        type: 'Likert',
        text: 'Meine Führungskraft gibt mir das Feedback, das ich für meine Entwicklung brauche.',
      },
      {
        type: 'Offene Frage',
        text: 'Wenn Sie eine Sache an der Arbeitsweise im Vertrieb ändern könnten, welche wäre das?',
      },
      { type: 'Multiple Choice', text: 'Wie oft arbeiten Sie mit anderen Teams zusammen?' },
      {
        type: 'Likert',
        text: 'Ich verstehe, wie meine Arbeit zu den Prioritäten des Unternehmens beiträgt.',
      },
      { type: 'Likert', text: 'Entscheidungen in meinem Bereich werden transparent getroffen.' },
      { type: 'Likert', text: 'Ich fühle mich wohl dabei, Bedenken gegenüber der Geschäftsleitung anzusprechen.' },
      { type: 'Mehrfachauswahl', text: 'Welche dieser Zusatzleistungen sind Ihnen am wichtigsten?' },
      { type: 'Optional', text: 'Möchten Sie uns noch etwas mitteilen?' },
    ],
  },
  {
    cat: 'Aus einer Vorlage',
    name: 'Validierung einer neuen Funktion in der Beta-Gruppe',
    sourceLabel: 'Vorlage',
    source: 'Kundenfeedback (Formester-Vorlagen)',
    output: 'entscheiden, was vor dem Start noch verbessert werden soll',
    duration: 'ca. 4 Min.',
    foot: 'Scrollen Sie, um alle 10 Fragen zu sehen.',
    questions: [
      {
        type: 'Multiple Choice',
        text: 'Wie oft haben Sie die neue Funktion in den letzten 14 Tagen genutzt?',
      },
      { type: 'Offene Frage', text: 'Welche Aufgabe sollte die Funktion für Sie erledigen?' },
      {
        type: 'Offene Frage',
        text: 'Was würden Sie stattdessen tun, wenn es die Funktion ab morgen nicht mehr gäbe?',
      },
      { type: 'Likert 1 bis 5', text: 'Wie zufrieden sind Sie aktuell mit der Funktion?' },
      {
        type: 'Folgefrage',
        text: 'Was hat nicht gut funktioniert? (Fügen Sie im Editor eine Regel hinzu, die diese Frage nur zeigt, wenn Frage 4 mit 3 oder weniger bewertet wurde.)',
      },
      { type: 'Mehrfachauswahl', text: 'In welchen Abläufen haben Sie die Funktion genutzt?' },
      { type: 'Offene Frage', text: 'Was müsste sich ändern, damit Sie die Funktion täglich nutzen?' },
      {
        type: 'NPS',
        text: 'Wie wahrscheinlich ist es, dass Sie einer Kollegin oder einem Kollegen von dieser Funktion erzählen?',
      },
      { type: 'Ja oder nein', text: 'Würden Sie für eine erweiterte Version dieser Funktion mehr bezahlen?' },
      { type: 'Optional', text: 'Was sollten wir noch verbessern?' },
    ],
  },
]

const attributeRows = [
  {
    icon: IconFileFold,
    label: 'Eingaben',
    sub: 'Was die KI annimmt',
    text: 'Geben Sie einen Prompt ein, fügen Sie vorhandene Fragen ein oder laden Sie ein PDF oder Bild hoch. Die KI liest die Datei und schreibt daraus Umfragefragen.',
    chips: ['Prompt', 'Fragen einfügen', 'PDF-Upload', 'Bild-Upload'],
  },
  {
    icon: IconCircleLines,
    label: 'Fragetypen',
    sub: 'Was die KI erstellt',
    text: 'Einfachauswahl, Mehrfachauswahl, Dropdown, Bewertungsskalen, Sternebewertung, Rangfolge, Matrix, Datum und offene Fragen. Wenn Sie einen bestimmten Fragetyp möchten, nennen Sie ihn im Prompt.',
    chips: ['Mehrfachauswahl', 'Einfachauswahl', 'Dropdown', 'Rangfolge', 'Matrix', 'Offene Fragen', 'Bewertungsskala'],
  },
  {
    icon: IconShareUp,
    label: 'Teilen',
    sub: 'Wo Sie die Umfrage teilen',
    text: 'Öffentlicher Link, QR-Code (PNG, JPEG oder SVG, Farbe anpassbar) oder Einbettung in sechs Layouts. Die Einbettung funktioniert auf Webflow, WordPress, Wix, Shopify, Canva und mit eigenem HTML.',
    chips: ['Link', 'QR-Code', 'Standard', 'Popup', 'Sidebar', 'Seitentab', 'Popover', 'Vollbild'],
  },
  {
    icon: IconChartLine,
    label: 'Integrationen',
    sub: 'Wohin die Antworten gehen',
    text: 'Verbinden Sie HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly und n8n sowie über 1.000 weitere Apps über Zapier. Senden Sie jede Antwort an Ihr CRM oder per Webhook an Ihre eigenen Systeme.',
    chips: [
      'HubSpot',
      'Google Sheets',
      'Slack',
      'Stripe',
      'PayPal',
      'Calendly',
      'n8n',
      'Webhooks',
      'Zapier (über 1.000)',
    ],
  },
]

const biasPatterns = [
  {
    name: 'Suggestivfragen',
    text: ', die Befragte zu einer bestimmten Antwort drängen („Finden Sie nicht auch, dass …“).',
  },
  {
    name: 'Unterstellende Fragen',
    text: ', die etwas voraussetzen, das Befragte nicht bestätigt haben („Was gefällt Ihnen an unserer App am besten?“).',
  },
  { name: 'Doppelfragen', text: ', die zwei Dinge auf einmal abfragen („War es schnell und einfach?“).' },
  {
    name: 'Absolute Formulierungen',
    text: ' mit Wörtern wie „immer“, „nie“ oder „jeder“, denen kaum jemand ganz zustimmen kann.',
  },
  { name: 'Unausgewogene Skalen', text: ' mit mehr guten als schlechten Optionen („gut, sehr gut, ausgezeichnet“).' },
]

const comparisonRows = [
  {
    label: 'Fragen schreiben',
    ai: 'Die KI schreibt sie aus Ihrem Prompt, PDF oder Bild',
    manual: 'Sie schreiben jede Frage selbst',
  },
  {
    label: 'Zeit bis zum ersten Entwurf',
    ai: 'Meist unter einer Minute',
    manual: 'So lange, wie Sie zum Schreiben brauchen',
  },
  {
    label: 'Fragetypen',
    ai: 'Passend zu Ihrem Prompt ausgewählt, und Sie können jeden Typ ändern',
    manual: 'Sie wählen und konfigurieren jeden Typ selbst',
  },
  {
    label: 'Logik und Verzweigungen',
    ai: 'Sie beschreiben die Regel im Editor, und die KI richtet sie ein (ab dem Personal-Tarif)',
    manual: 'Von Hand erstellt, Regel für Regel',
  },
  {
    label: 'Passend zu Ihrer Marke',
    ai: 'Geben Sie Ihre Website an, und Formester übernimmt Logo, Farben und Schriftarten',
    manual: 'Sie stellen Logo, Farben und Schriftarten selbst ein',
  },
  { label: 'Übersetzung', ai: 'KI-Übersetzung in über 80 Sprachen', manual: 'Sie übersetzen jede Frage selbst' },
  {
    label: 'Eigenes Dokument nutzen',
    ai: 'Liest Ihr PDF und schreibt daraus Fragen',
    manual: 'Sie übertragen die Inhalte selbst',
  },
  {
    label: 'Am besten für',
    ai: 'Alltägliche Umfragen, mit denen Sie schnell starten möchten',
    manual: 'Klinische oder rechtliche Fragebögen, deren Wortlaut feststeht',
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const stepsTitle = [{ text: 'In vier Schritten eine Umfrage mit KI erstellen', highlight: false }]
const steps = [
  {
    id: 1,
    title: 'Umfrage beschreiben',
    description_markdown:
      'Geben Sie einen Prompt ein, laden Sie ein PDF oder Bild hoch oder wählen Sie eine Vorlage. Schreiben Sie, für wen die Umfrage ist, was Sie herausfinden möchten und wie viele Fragen Sie brauchen. Je mehr Sie angeben, desto weniger müssen Sie nacharbeiten.',
    cardImage: strapiImage('ai_survey1_d2f9d4b592.svg', 'Screenshot des KI-Umfragegenerators in Formester', 450, 384),
  },
  {
    id: 2,
    title: 'Anpassen und gestalten',
    description_markdown:
      'Bearbeiten Sie Fragen per Drag-and-Drop, entfernen Sie, was Sie nicht brauchen, oder fügen Sie neue Fragen hinzu. Ergänzen Sie Bilder, Videos oder Ihr Branding. Passen Sie Themes, Schriften und Layouts an Ihren Stil an.',
    cardImage: strapiImage(
      'a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg',
      'Screenshot der Branding-Einstellungen in Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Per Link, QR-Code oder Einbettung teilen',
    description_markdown:
      'Teilen Sie einen öffentlichen Link, drucken Sie einen QR-Code oder betten Sie die Umfrage auf Ihrer Website ein. Jede Antwort können Sie außerdem an Tools wie HubSpot, Google Sheets und Slack senden.',
    cardImage: strapiImage(
      'Component_926_734dda95ed.svg',
      'Screenshot des Bereichs zum Veröffentlichen eines Formulars in Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Ergebnisse auswerten',
    description_markdown: `In der [Formularanalyse](${lp('/features/form-analytics/')}) sehen Sie, wie viele Personen Ihre Umfrage abgeschlossen haben und wo andere abgebrochen haben. Für eine genauere Auswertung exportieren Sie die Antworten als CSV.`,
    cardImage: strapiImage(
      'Component_925_1_ee09d93084.svg',
      'Screenshot der unvollständigen Einreichungen in Formester',
      682,
      522,
    ),
  },
]

const extrasTitle = [{ text: 'Weitere Funktionen für Ihre Umfragen', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Umfragen offline ausfüllen',
    description_markdown: `Befragte können Ihre [Umfrage offline ausfüllen](${lp('/features/offline-forms/')}). Die Antworten werden synchronisiert, sobald sie wieder online sind.`,
    cardImage: strapiImage(
      'offiline_forms_hero_illustration_d85eb96a5d.svg',
      'Illustration von Offline-Formularen in Formester',
      484,
      433,
    ),
  },
  {
    id: 2,
    title: 'QR-Code für jede Umfrage',
    description_markdown: `Jede Umfrage bekommt einen [eigenen QR-Code](${lp('/features/qr-code-generator/')}). Drucken Sie ihn auf ein Plakat, einen Kassenbon oder ein Handout. Wer ihn scannt, öffnet die Umfrage.`,
    cardImage: strapiImage(
      'Component_925_3_35ae251d81.svg',
      'Screenshot des QR-Code-Generators in Formester',
      682,
      521,
    ),
  },
  {
    id: 3,
    title: 'Automatische E-Mails',
    description_markdown: `Mit dem [Autoresponder](${lp('/features/autoresponder-email/')}) schicken Sie nach jeder Antwort eine Dankes- oder Bestätigungsmail. Auch Sie können bei jeder neuen Antwort eine E-Mail bekommen.`,
    cardImage: strapiImage(
      'easy_email_builder_illus_f925072ee7.svg',
      'Illustration des Autoresponders in Formester',
      442,
      320,
    ),
  },
  {
    id: 4,
    title: 'Mit über 1.000 Apps verbinden',
    description_markdown: `Übertragen Sie jede Antwort in Google Sheets, posten Sie sie in Slack oder legen Sie einen Kontakt in HubSpot an. [Alle Integrationen ansehen](${lp('/integrations/')}).`,
    cardImage: strapiImage(
      'Component_925_14616b0736.svg',
      'Screenshot des Bereichs zum Veröffentlichen eines Formulars in Formester',
      682,
      521,
    ),
  },
]

const personas = [
  {
    icon: IconLock,
    title: 'Personalabteilungen',
    body: 'Führen Sie vierteljährliche Pulsbefragungen, eNPS, Austrittsgespräche und Onboarding-Check-ins durch. Laden Sie Ihre Unternehmenswerte als PDF hoch und lassen Sie sich dazu passende Fragen schreiben.',
    link: 'Vorlage zum Mitarbeiterengagement',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconCardSplit,
    title: 'Marketing',
    body: 'Testen Sie Positionierung und Botschaften, messen Sie die Markenbekanntheit und holen Sie Feedback nach Kampagnen ein. Fügen Sie Logo und Farben hinzu, damit die Umfrage zu Ihrer Marke passt.',
    link: 'Vorlage zur Markenbekanntheit',
    path: '/templates/brand-awareness-survey-template-1659/',
  },
  {
    icon: IconGridFour,
    title: 'Produktmanagement',
    body: 'Testen Sie, ob eine Funktion nützlich ist, bevor Sie sie bauen, prüfen Sie Namen und finden Sie heraus, was Sie als Nächstes bauen sollten. Laden Sie Ihren Produktplan als PDF hoch, um Fragen dazu zu bekommen.',
    link: 'Vorlage für Kundenfeedback',
    path: '/templates/customer-feedback-survey-17647/',
  },
  {
    icon: IconUser,
    title: 'Kundenbetreuung',
    body: 'Verschicken Sie NPS-, CSAT- und Support-Umfragen. Mit bedingter Logik fragen Sie unzufriedene Kunden, was schiefgelaufen ist.',
    link: 'Vorlage zur Kundenzufriedenheit',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconSearch,
    title: 'Forschung',
    body: 'Führen Sie Marktforschung, Screening-Umfragen und Langzeitbefragungen von Gruppen durch. Beginnen Sie mit einem Entwurf und passen Sie die Formulierungen an Ihre Methode an.',
    link: 'Vorlage zum Konsumverhalten',
    path: '/templates/consumer-behavior-survey-20056/',
  },
  {
    icon: IconGradCap,
    title: 'Schulen, Hochschulen und Training',
    body: 'Kursfeedback, Bewertung von Lehrenden, Tests nach Schulungen und Reflexion zum Semesterende. Wenn Sie ein Quiz brauchen, vergeben Sie Punkte für die Antworten.',
    link: 'Vorlage zur Kursbewertung',
    path: '/templates/detailed-course-evaluation-survey-69254/',
  },
]

const templates = [
  { icon: IconStar, name: 'Kundenzufriedenheit (CSAT)', path: '/templates/customer-satisfaction-survey-696/' },
  {
    icon: IconSmile,
    name: 'NPS-Umfrage erstellen (Anleitung, Englisch)',
    path: '/blog/how-to-make-a-net-promoter-score-survey/',
  },
  { icon: IconLock, name: 'Mitarbeiterengagement', path: '/templates/employee-engagement-survey-template-17645/' },
  { icon: IconMessageTail, name: 'Kundenfeedback', path: '/templates/customer-feedback-survey-17647/' },
  { icon: IconCardSplit, name: 'Markenbekanntheit', path: '/templates/brand-awareness-survey-template-1659/' },
  { icon: IconGradCap, name: 'Kursbewertung', path: '/templates/detailed-course-evaluation-survey-69254/' },
]

const testimonialsHeading = [{ text: 'Das sagen unsere Kunden über Formester', highlight: false }]
// Translated from the English reviews on pages/ai-survey-generator.vue (same wording as the other German
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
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

const moreTools = [
  {
    icon: IconDocList,
    name: 'KI-Formular-Generator',
    desc: 'Erstellen Sie jedes Formular (Leads, Anmeldung, Aufnahme) aus einem Prompt oder PDF.',
    path: '/ai-form-generator/#ai-form-builder',
  },
  {
    icon: IconCircleLines,
    name: 'KI-Quiz-Generator',
    desc: 'Automatisch ausgewertete Quizze mit gewichteten Punkten, Zeitlimit und Weiterleitung je nach Ergebnis.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconGlobeLines,
    name: 'Mehrsprachige Formulare mit KI',
    desc: 'Übersetzen Sie ein Formular in über 80 Sprachen.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconPathRoute,
    name: 'Bedingte Logik mit KI',
    desc: 'Erstellen Sie bedingte Logik aus einer Beschreibung in eigenen Worten.',
    path: '/build-conditional-logic-forms-with-ai/',
  },
]

const faqTitle = [{ text: 'Häufig gestellte Fragen', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: 'Wie hilft KI beim Erstellen einer Umfrage?',
    body: 'Sie beschreiben, was Sie herausfinden möchten, und die KI schreibt Fragen, Antwortoptionen und Bewertungsskalen. Danach bearbeiten Sie den Entwurf, statt jede Frage selbst zu schreiben.',
  },
  {
    header: 'Kann ich mit Formester kostenlos eine Umfrage erstellen?',
    body: 'Ja. Sie können kostenlos und ohne Kreditkarte Umfragen erstellen, teilen und Antworten sammeln. Enthalten sind unbegrenzte Formulare und Antworten, der KI-Umfragegenerator, alle Fragetypen und die Abbruchanalyse. Kostenlose Umfragen zeigen das Formester-Branding. Einige Funktionen brauchen einen kostenpflichtigen Tarif. Welche das sind, steht auf der Preisseite.',
  },
  {
    header: 'Kann ich die Fragen der KI bearbeiten?',
    body: 'Ja. Sie können Fragen vollständig anpassen, neue hinzufügen und das Layout jederzeit ändern.',
  },
  {
    header: 'Kann ich damit auch einen Fragebogen mit KI erstellen?',
    body: 'Ja. Bitten Sie im Prompt um einen Fragebogen, und die KI schreibt ihn auf dieselbe Weise. Sie teilen ihn per Link oder QR-Code, und die Antworten finden Sie in Ihrem Dashboard.',
  },
  {
    header: 'Welche Eingaben akzeptiert der KI-Umfragegenerator?',
    body: 'Sie können einen Prompt eingeben, vorhandene Fragen einfügen oder ein PDF oder Bild hochladen. Word- und PowerPoint-Dateien speichern Sie vorher als PDF.',
  },
  {
    header: 'Welche Fragetypen erstellt die KI?',
    body: 'Einfachauswahl, Mehrfachauswahl, Dropdown, Bewertungsskalen, Sternebewertung, Rangfolge, Matrix, Datum sowie kurze und lange offene Fragen. Im Editor können Sie jede Frage in einen anderen Typ ändern.',
  },
  {
    header: 'Kann ich aus meiner Umfrage ein Quiz oder eine Abstimmung machen?',
    body: 'Ja. Vergeben Sie Punkte für die Antworten, und aus der Umfrage wird ein Quiz, auf Wunsch mit Zeitlimit. Für eine Abstimmung behalten Sie nur eine Frage und teilen sie.',
  },
  {
    header: 'Wie teile ich meine Online-Umfrage?',
    body: 'Teilen Sie einen öffentlichen Link, laden Sie einen QR-Code als PNG, JPEG oder SVG herunter oder betten Sie die Umfrage auf Ihrer Website ein. Die Einbettung funktioniert auf Webflow, WordPress, Wix, Shopify, Canva und jeder Website, die eigenes HTML erlaubt.',
  },
  {
    header: 'Kann ich eine anonyme Umfrage erstellen?',
    body: 'Ja. Aktivieren Sie in den Formulareinstellungen Anonyme Einreichung. Dann können Befragte die Umfrage ohne persönliche Angaben absenden. Fragen Sie in der Umfrage selbst auch nicht nach Namen oder E-Mail-Adresse.',
  },
  {
    header: 'Wie geht Formester mit den Daten um, die ich an die KI sende?',
    body: 'Wir verwenden Ihre Daten nicht für Training, Werbung, Analysen oder Marketing. Das steht in unserem Auftragsverarbeitungsvertrag (AVV). KI-Anfragen laufen über OpenRouter. Der Dienst steht in der Liste der Unterauftragsverarbeiter im selben Vertrag. Die Daten werden per TLS übertragen und verschlüsselt gespeichert.',
  },
  {
    header: 'Kann ich eine Umfrage in mehreren Sprachen durchführen?',
    body: 'Ja. Schreiben Sie Ihren Prompt in Ihrer Sprache, und die KI schreibt die Fragen in dieser Sprache. Die KI-Übersetzung unterstützt außerdem über 80 Sprachen, und Sie können jede übersetzte Frage selbst bearbeiten.',
  },
  {
    header: 'Welche Integrationen werden bei einer neuen Antwort automatisch ausgelöst?',
    body: 'Formester lässt sich mit HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 und GTM verbinden. Webhooks senden neue, geänderte und gelöschte Antworten an Ihre eigenen Systeme. Über Zapier kommen mehr als 1.000 weitere Apps dazu.',
  },
  {
    header: 'Wie genau sind die Fragen, die die KI erstellt?',
    body: 'Betrachten Sie sie als ersten Entwurf. Die KI kann den Zusammenhang übersehen oder eine Frage so formulieren, dass sie zu einer bestimmten Antwort drängt. Lesen Sie deshalb jede Frage, bevor Sie die Umfrage teilen.',
  },
  {
    header: 'Kann eine Umfrage offline ausgefüllt werden?',
    body: 'Ja. Befragte können Ihre Umfrage ohne Internetverbindung ausfüllen, und die Antworten werden synchronisiert, sobald das Gerät wieder online ist. Das hilft bei Feldforschung, Umfragen im Geschäft und Veranstaltungen mit schlechtem WLAN.',
  },
]

const cta = {
  title: [{ text: 'Bereit, Ihre Umfrage zu erstellen?' }],
  description:
    'Beschreiben Sie, was Sie herausfinden möchten, bearbeiten Sie den Entwurf und teilen Sie ihn. Kostenlos und ohne Kreditkarte.',
  // Without a link the button opens the German sign-up.
  buttons: [{ text: 'Kostenlose Umfrage erstellen' }],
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
        'Umfrage erstellen, Umfrage erstellen kostenlos, Umfrage online erstellen, Online-Umfrage erstellen, Umfrage mit KI erstellen, KI-Umfragegenerator',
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
      address: {
        '@type': 'PostalAddress',
        streetAddress: '49D, Jugsalai',
        addressLocality: 'Jamshedpur',
        addressCountry: 'IN',
      },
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
        { '@type': 'ListItem', position: 2, name: 'Umfrage erstellen', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Formester KI-Umfragegenerator',
      inLanguage: 'de',
      description:
        'Kostenloser KI-Umfragegenerator, der aus einem Prompt, einem PDF, einem Bild oder Ihrer eigenen Fragenliste eine Umfrage macht. Bearbeiten Sie die Fragen und teilen Sie die Umfrage per Link, QR-Code oder Einbettung.',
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
        ratingCount: '33',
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

<style scoped src="../assets/css/pages/ai-survey-generator.css"></style>
