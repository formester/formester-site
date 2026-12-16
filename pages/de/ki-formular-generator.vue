<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Mein Formular generieren"
      placeholder="Beschreiben Sie das Formular, das Sie brauchen. Beispiel: Eine Umfrage zur Kundenzufriedenheit mit 5-Sterne-Bewertung, einem offenen Feedbackfeld und einem Umschalter, mit dem Befragte einer Rückfrage zustimmen können"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section id="editable-form" class="fmstr-cmp-afg-steps" aria-labelledby="fmstr-cmp-afg-steps-h2">
            <div class="fmstr-cmp-afg-steps__container">
              <div class="fmstr-cmp-afg-steps__header">
                <div class="fmstr-cmp-afg-steps__eyebrow">Von der Idee zum fertigen Formular</div>
                <h2 class="fmstr-cmp-afg-steps__h2" id="fmstr-cmp-afg-steps-h2">
                  Ihr Formular ist echt und vollständig bearbeitbar
                </h2>
                <p class="fmstr-cmp-afg-steps__sub">
                  Starten Sie mit einem Prompt, einem PDF, einem Bild oder einer URL. Formester erstellt daraus ein
                  fertiges Formular, das Sie bearbeiten und veröffentlichen können.
                </p>
              </div>
              <div class="fmstr-cmp-afg-steps__grid">
                <div class="fmstr-cmp-afg-steps__list">
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">1</div>
                    <div>
                      <h3>Bearbeitbare Felder statt eines Textentwurfs</h3>
                      <p>Prüfen Sie Feldtypen, Validierung und bedingte Logik im Formester-Editor.</p>
                    </div>
                  </div>
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">2</div>
                    <div>
                      <h3>Veröffentlichen, wo Sie arbeiten</h3>
                      <p>
                        Teilen Sie einen Link, betten Sie das Formular ein, nehmen Sie Zahlungen an oder senden Sie
                        Antworten an Ihr CRM.
                      </p>
                    </div>
                  </div>
                </div>
                <div class="fmstr-cmp-afg-steps__panel">
                  <div class="fmstr-cmp-afg-steps__frame">
                    <img
                      class="fmstr-cmp-afg-steps__media"
                      src="https://formester-strapi.s3.ap-south-1.amazonaws.com/ai_generate_v2_a9ab64f591.gif"
                      alt="Die Formester-KI erstellt aus einem eingegebenen Prompt ein echtes, bearbeitbares Formular"
                      loading="eager"
                    />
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
          <section id="pdf-to-form" class="fmstr-cmp-afg-pdf" aria-labelledby="fmstr-cmp-afg-pdf-h2">
            <div class="fmstr-cmp-afg-pdf__container">
              <div class="fmstr-cmp-afg-pdf__header">
                <div class="fmstr-cmp-afg-pdf__eyebrow">PDF zu Formular</div>
                <h2 class="fmstr-cmp-afg-pdf__h2" id="fmstr-cmp-afg-pdf-h2">
                  Jedes PDF in ein ausfüllbares Formular verwandeln
                </h2>
                <p class="fmstr-cmp-afg-pdf__sub">
                  Viele Formulare, die Teams brauchen, gibt es schon als PDF: Aufnahmebögen, Anmeldebögen,
                  Einwilligungserklärungen, Bewerbungen. Statt sie Feld für Feld nachzubauen,
                  <a
                    :href="lp('/features/convert-pdf-to-fillable-form/')"
                    style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                    >laden Sie einfach die Datei hoch</a
                  >.
                </p>
              </div>
              <div class="fmstr-cmp-afg-pdf__grid">
                <div class="fmstr-cmp-afg-pdf__list">
                  <div v-for="(step, i) in pdfSteps" :key="step.name" class="fmstr-cmp-afg-pdf__step">
                    <div class="fmstr-cmp-afg-pdf__num">{{ i + 1 }}</div>
                    <p>{{ step.text }}</p>
                  </div>
                </div>
                <div class="fmstr-cmp-afg-pdf__panel">
                  <div class="fmstr-cmp-afg-pdf__frame">
                    <img
                      class="fmstr-cmp-afg-pdf__media"
                      src="https://formester-strapi.s3.ap-south-1.amazonaws.com/pdf_to_form_v2_9968415264.gif"
                      alt="Ein PDF wird hochgeladen und von der Formester-KI in ein ausfüllbares Formular umgewandelt"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <p class="fmstr-cmp-afg-pdf__note">
                Formester kann außerdem jeder Person, die das Formular absendet, automatisch
                <a
                  :href="lp('/features/form-to-pdf/')"
                  style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                  >eine PDF-Kopie ihrer Einreichung</a
                >
                schicken. So gelangen unterschriebene Aufnahmebögen und Bewerbungen von selbst zurück in Ihre
                Dokumentenabläufe.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-afg-compare">
            <div class="fmstr-cmp-afg-compare__container">
              <div class="fmstr-cmp-afg-compare__header">
                <div class="fmstr-cmp-afg-compare__eyebrow">Vergleich</div>
                <h2 class="fmstr-cmp-afg-compare__h2">Formester im Vergleich mit Jotform, Fillout und Google Forms</h2>
                <p class="fmstr-cmp-afg-compare__sub">
                  Vergleichen Sie die aktuellen Grenzen der kostenlosen Tarife und die Preise.
                </p>
              </div>
              <div class="fmstr-cmp-afg-compare__scroll">
                <table class="fmstr-cmp-afg-compare__table">
                  <thead>
                    <tr>
                      <th scope="col"></th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/formester.png"
                            alt="Formester-Logo"
                            width="20"
                            height="20"
                            loading="lazy"
                          />Formester</span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/jotform.png"
                            alt="Jotform-Logo"
                            width="20"
                            height="20"
                            loading="lazy"
                          /><a
                            :href="lp('/jotform-alternative/')"
                            style="
                              color: inherit !important;
                              text-decoration: underline !important;
                              text-underline-offset: 2px;
                            "
                            >Jotform</a
                          ></span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/fillout.png"
                            alt="Fillout-Logo"
                            width="20"
                            height="20"
                            loading="lazy"
                          /><a
                            :href="lp('/fillout-alternative/')"
                            style="
                              color: inherit !important;
                              text-decoration: underline !important;
                              text-underline-offset: 2px;
                            "
                            >Fillout</a
                          ></span
                        >
                      </th>
                      <th scope="col">
                        <span class="fmstr-cmp-afg-compare__brand"
                          ><img
                            src="/img/compare-logos/google-forms.png"
                            alt="Google-Forms-Logo"
                            width="20"
                            height="20"
                            loading="lazy"
                          />Google Forms</span
                        >
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Antworten im kostenlosen Tarif</th>
                      <td>Unbegrenzt</td>
                      <td>100 pro Monat</td>
                      <td>1.000 pro Monat</td>
                      <td>Keine feste Grenze (begrenzt durch den Drive-Speicher)</td>
                    </tr>
                    <tr>
                      <th scope="row">Formulare im kostenlosen Tarif</th>
                      <td>Unbegrenzt</td>
                      <td>5</td>
                      <td>Unbegrenzt</td>
                      <td>Keine feste Grenze</td>
                    </tr>
                    <tr>
                      <th scope="row">Erster bezahlter Tarif</th>
                      <td>{{ personalMonthly.price }}/Monat ({{ personalYearly.price }} bei jährlicher Zahlung)</td>
                      <td>34 $/Monat bei jährlicher Zahlung</td>
                      <td>Ab 15 $/Monat bei jährlicher Zahlung</td>
                      <td>6 $ pro Person/Monat (Workspace)</td>
                    </tr>
                    <tr>
                      <th scope="row">Was der erste bezahlte Tarif bietet</th>
                      <td>Kein Formester-Branding, bedingte Logik, GA4 und GTM</td>
                      <td>Höhere Grenzen: 1.000 Einreichungen, 25 Formulare</td>
                      <td>Höhere Grenzen: 2.000 Antworten pro Monat</td>
                      <td>Mehr Speicher und Admin-Funktionen</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="fmstr-cmp-afg-compare__note">
                Jeder Formester-Tarif, auch Free, enthält unbegrenzte Formulare, Antworten und Felder. Bezahlte Tarife
                bringen zusätzliche Funktionen, bei den meisten Wettbewerbern dagegen mehr Volumen. Preise zuletzt
                geprüft im August 2026, alle Angaben in US-Dollar.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section id="templates" class="fmstr-cmp-afg-who-uses" aria-labelledby="fmstr-cmp-afg-who-uses-heading">
            <div class="fmstr-cmp-afg-who-uses__container">
              <header class="fmstr-cmp-afg-who-uses__header">
                <h2 id="fmstr-cmp-afg-who-uses-heading" class="fmstr-cmp-afg-who-uses__heading">
                  Vorlagen für jedes Team, mit KI an Ihren Bedarf angepasst
                </h2>
                <p class="fmstr-cmp-afg-who-uses__sub">
                  Für Marketing, HR, Bildung und Operations: Wählen Sie eine bewährte Vorlage und passen Sie Fragen,
                  Felder und Ablauf mit KI an Ihren Workflow an.
                </p>
              </header>

              <div class="fmstr-cmp-afg-who-uses__grid">
                <article v-for="team in teams" :key="team.title" class="fmstr-cmp-afg-who-uses__card">
                  <span class="fmstr-cmp-afg-who-uses__icon" aria-hidden="true">
                    <component :is="team.icon" :size="22" />
                  </span>
                  <h3 class="fmstr-cmp-afg-who-uses__title">{{ team.title }}</h3>
                  <p class="fmstr-cmp-afg-who-uses__body">
                    <template v-if="team.inlineLink">
                      {{ team.before }}
                      <a
                        :href="lp(team.inlineLink.path)"
                        style="
                          color: #6941c6 !important;
                          text-decoration: underline !important;
                          text-underline-offset: 2px;
                        "
                        >{{ team.inlineLink.text }}</a
                      >{{ team.after }}
                    </template>
                    <template v-else>{{ team.body }}</template>
                  </p>
                  <hr class="fmstr-cmp-afg-who-uses__divider" />
                  <a class="fmstr-cmp-afg-who-uses__cta" :href="lp(team.cta.path)">{{ team.cta.text }} →</a>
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
          <section class="fmstr-cmp-afg-api-mcp" aria-labelledby="fmstr-cmp-afg-api-mcp-title">
            <div class="fmstr-cmp-afg-api-mcp__container">
              <header class="fmstr-cmp-afg-api-mcp__header">
                <span class="fmstr-cmp-afg-api-mcp__eyebrow">Für Entwicklungsteams</span>
                <h2 id="fmstr-cmp-afg-api-mcp-title" class="fmstr-cmp-afg-api-mcp__title">
                  Ihre Formulardaten, bereit für die KI, die Sie schon nutzen.
                </h2>
                <p class="fmstr-cmp-afg-api-mcp__intro">
                  Jedes Formester-Formular kommt mit REST-API und MCP-Server, damit Einreichungen nicht in einer
                  CSV-Datei enden. Leiten Sie Leads an Ihren Agenten weiter. Übertragen Sie Bewerbungen an Ihren
                  KI-Assistenten fürs Recruiting. Kein anderer Anbieter auf dieser Liste bietet MCP.
                </p>
              </header>

              <div class="fmstr-cmp-afg-api-mcp__grid">
                <article class="fmstr-cmp-afg-api-mcp__card">
                  <span class="fmstr-cmp-afg-api-mcp__icon" aria-hidden="true">
                    <IconNodesConnect :size="24" />
                  </span>
                  <span class="fmstr-cmp-afg-api-mcp__badge">MCP-Server</span>
                  <h3 class="fmstr-cmp-afg-api-mcp__card-title">
                    Verbinden Sie Formester mit Claude, ChatGPT oder einem anderen MCP-fähigen Modell.
                  </h3>
                  <div class="fmstr-cmp-afg-api-mcp__chips">
                    <span class="fmstr-cmp-afg-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Eigene Agenten</span>
                  </div>
                  <p class="fmstr-cmp-afg-api-mcp__body">
                    Verbinden Sie Formester mit einem beliebigen MCP-fähigen Modell, das die Einreichungen Ihrer
                    Formulare direkt liest. Fragen Sie Claude „Welche Leads aus dem Webinar-Formular dieser Woche passen
                    am besten?“ oder lassen Sie einen eigenen Agenten Bewerbungen anhand des Stellenprofils bewerten und
                    die besten für Ihr Recruiting-Team markieren.
                  </p>
                  <a class="fmstr-cmp-afg-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >MCP-Dokumentation lesen (Englisch) →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-api-mcp__card">
                  <span class="fmstr-cmp-afg-api-mcp__icon" aria-hidden="true">
                    <IconCode :size="24" />
                  </span>
                  <span class="fmstr-cmp-afg-api-mcp__badge fmstr-cmp-afg-api-mcp__badge--alt">REST API v2</span>
                  <h3 class="fmstr-cmp-afg-api-mcp__card-title">Oder bauen Sie direkt auf der REST-API auf.</h3>
                  <div class="fmstr-cmp-afg-api-mcp__chips">
                    <span class="fmstr-cmp-afg-api-mcp__chip">Token per Self-Service</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Ab Business-Tarif</span>
                  </div>
                  <p class="fmstr-cmp-afg-api-mcp__body">
                    Holen Sie Einreichungen in Ihr Data Warehouse, schicken Sie vorausgefüllte Formular-URLs aus Ihrem
                    CRM zurück oder bauen Sie eine eigene Pipeline zur Datenanreicherung. Ihr API-Token erstellen Sie
                    unter app.formester.com/api selbst, mit zwei Klicks. Kein Support-Ticket, keine Wartezeit.
                  </p>
                  <a class="fmstr-cmp-afg-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >API-Dokumentation lesen (Englisch) →</a
                  >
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
                      Wenn Sie ein PDF hochladen, einen Prompt einfügen oder ein Formular generieren, werden diese
                      Inhalte nur zum Erstellen Ihres Formulars verwendet und für nichts anderes. Nach Abschnitt 4.4
                      unseres Auftragsverarbeitungsvertrags (AVV) verwendet Formester Kundendaten nicht für Analysen,
                      Werbung, Marketing oder Produkttraining. Für die Google-Gemini-Integration, mit der wir die
                      KI-Funktionen betreiben, gilt dieselbe Grenze.
                    </p>
                    <p>
                      Ihre Formularinhalte werden bei der Übertragung und bei der Speicherung verschlüsselt. Auch die
                      Backups sind verschlüsselt, und auf Anfrage löschen wir Ihre Inhalte. Formester unterstützt die
                      Einhaltung von DSGVO, UK GDPR und CCPA sowie im Enterprise-Tarif HIPAA mit einem unterzeichneten
                      BAA.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy-data-ownership__card">
                  <span class="fmstr-cmp-privacy-data-ownership__pill">Aus dem AVV</span>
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

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-afg-feat" aria-labelledby="fmstr-cmp-afg-feat-h2">
            <div class="fmstr-cmp-afg-feat__container">
              <div class="fmstr-cmp-afg-feat__header">
                <h2 class="fmstr-cmp-afg-feat__h2" id="fmstr-cmp-afg-feat-h2">Was die KI für Sie übernimmt</h2>
              </div>
              <div class="fmstr-cmp-afg-feat__grid">
                <div v-for="feature in features" :key="feature.title" class="fmstr-cmp-afg-feat__card">
                  <div class="fmstr-cmp-afg-feat__icon" aria-hidden="true">
                    <component :is="feature.icon" :size="20" :stroke-width="1.8" />
                  </div>
                  <h3 class="fmstr-cmp-afg-feat__title">{{ feature.title }}</h3>
                  <p class="fmstr-cmp-afg-feat__body">{{ feature.body }}</p>
                  <a class="fmstr-cmp-afg-feat__link" :href="lp(feature.path)">Mehr erfahren &rarr;</a>
                </div>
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
          <section class="fmstr-cmp-more-ai-tools" aria-labelledby="fmstr-cmp-more-ai-tools-heading">
            <div class="fmstr-cmp-more-ai-tools__inner">
              <h2 id="fmstr-cmp-more-ai-tools-heading" class="fmstr-cmp-more-ai-tools__heading">
                Weitere KI-Tools von Formester
              </h2>

              <div class="fmstr-cmp-more-ai-tools__grid">
                <a
                  v-for="tool in moreTools"
                  :key="tool.title"
                  class="fmstr-cmp-more-ai-tools__card"
                  :href="lp(tool.path)"
                >
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
                    <component :is="tool.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__title">{{ tool.title }}</h3>
                  <p class="fmstr-cmp-more-ai-tools__desc">{{ tool.desc }}</p>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection title="Häufig gestellte Fragen" :faqList="faqList" class="page-component-item" />
  </div>
</template>

<script setup>
// German AI form generator (FMST-2786), translated from pages/ai-form-generator.vue.
// The sections the English page hides with v-if="false" are left out. Styles are
// shared through assets/css/pages/ai-form-generator.css; unlike the English page,
// this one doesn't load Google Fonts (Inter is self-hosted in main.css).
import { Languages } from '@lucide/vue'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconBrain from '@/components/icons/IconBrain.vue'
import IconCalendarList from '@/components/icons/IconCalendarList.vue'
import IconChartAxis from '@/components/icons/IconChartAxis.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconChartPie from '@/components/icons/IconChartPie.vue'
import IconCode from '@/components/icons/IconCode.vue'
import IconFileCheck from '@/components/icons/IconFileCheck.vue'
import IconGitBranch from '@/components/icons/IconGitBranch.vue'
import IconGlobeGrid from '@/components/icons/IconGlobeGrid.vue'
import IconGraduationCap from '@/components/icons/IconGraduationCap.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconListChecks from '@/components/icons/IconListChecks.vue'
import IconMegaphone from '@/components/icons/IconMegaphone.vue'
import IconNodesConnect from '@/components/icons/IconNodesConnect.vue'
import IconNodesJoin from '@/components/icons/IconNodesJoin.vue'
import IconPeoplePair from '@/components/icons/IconPeoplePair.vue'
import IconSearchPlus from '@/components/icons/IconSearchPlus.vue'
import IconUsers from '@/components/icons/IconUsers.vue'
import IconZap from '@/components/icons/IconZap.vue'
import { TEAM_COUNT } from '@/constants/userCount.de'
import { businessMonthly, personalMonthly, personalYearly } from '@/constants/plan.de'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/ki-formular-generator/'
const TITLE = 'Formular-Generator mit KI: kostenlos starten | Formester'
const DESCRIPTION =
  'KI-Formular-Generator: in 30 Sekunden aus Prompt, PDF, Bild oder URL ein fertiges Formular erstellen. Kostenlos, mit unbegrenzten Antworten.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Kostenloser', highlight: false, color: '#000000', bold: false },
  { text: 'KI-Formular-Generator:', highlight: true, color: '#000000', bold: false },
  {
    text: 'in 30 Sekunden zum fertigen Formular',
    highlight: false,
    color: '#000000',
    bold: false,
  },
]
const heroDescription =
  'Beschreiben Sie das gewünschte Ergebnis, fügen Sie eine URL ein oder laden Sie ein PDF oder Bild hoch. Formester erstellt in 30 Sekunden ein bearbeitbares Formular. Danach veröffentlichen Sie es und sammeln Antworten. Der Free-Tarif enthält unbegrenzte Formulare und Antworten.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Bewerbungsformular',
    text: 'Bewerbungsformular für eine Stelle als Senior React Developer mit Lebenslauf-Upload und einem Dropdown für die Gehaltsvorstellung.',
  },
  {
    label: 'Kündigungsumfrage',
    text: 'Kurze Umfrage mit fünf Fragen für Kunden eines B2B-SaaS-Anbieters, die diesen Monat ihr Abo gekündigt haben.',
  },
  {
    label: 'Event-Feedback',
    text: 'Feedbackformular nach einer Veranstaltung mit Sternebewertung für jede Session und einem Freitextfeld „Was sollten wir streichen?“.',
  },
]
const heroFooterItems = [
  { text: `Von über ${TEAM_COUNT} Teams genutzt` },
  { text: 'Bewertung 4,7/5 auf G2' },
  { text: 'Dauerhaft kostenlos' },
  { text: 'Keine Kreditkarte nötig' },
]

// Shared by the visible steps and the HowTo structured data.
const pdfSteps = [
  {
    name: 'PDF hochladen',
    text: 'Laden Sie Ihr PDF hoch. Es kann ein gestaltetes Dokument oder ein eingescanntes Papierformular sein.',
  },
  {
    name: 'Die KI erkennt die Felder',
    text: 'Die KI erkennt die Felder und baut jedes als interaktives Eingabefeld nach: Textfelder, Checkboxen, Dropdowns.',
  },
  {
    name: 'Veröffentlichen',
    text: 'Veröffentlichen Sie das Formular. Die Befragten füllen es über einen Link aus, und die Einreichungen landen in Ihrem Dashboard statt in Ihrem Postfach.',
  },
]

const teams = [
  {
    icon: IconMegaphone,
    title: 'Marketing-Teams',
    body: 'Leadgenerierung, Veranstaltungsanmeldungen und Kampagnen-Feedback. Erstellen Sie ein Formular für Ihre Kampagne in der Zeit, die Sie für das Briefing brauchen, und übertragen Sie die Antworten direkt an Ihr CRM.',
    cta: { path: '/templates/categories/lead-generation/', text: 'Vorlagen zur Leadgenerierung ansehen' },
  },
  {
    icon: IconUsers,
    title: 'HR-Teams',
    body: 'Bewerbungen, Onboarding-Umfragen und 360-Grad-Feedback. Fügen Sie die Stellenbeschreibung ein, und die KI entwirft das Bewerbungsformular, inklusive Lebenslauf-Upload und Dropdown für die Gehaltsvorstellung.',
    cta: { path: '/templates/categories/job-application-forms/', text: 'Vorlagen für Bewerbungen ansehen' },
  },
  {
    icon: IconGraduationCap,
    title: 'Lehrkräfte',
    body: 'Quizze, Aufgaben und Feedback von Lernenden. Mit dem KI-Quiz-Generator erstellen Sie in Sekunden Tests, die zu Ihrem Lehrplan passen.',
    cta: { path: '/templates/categories/quizzes/', text: 'Quiz-Vorlagen ansehen' },
  },
  {
    icon: IconNodesJoin,
    title: 'Training und Coaching',
    body: 'Analysen von Schulungsbedarf und Kompetenzlücken und Feedback nach dem Training. Machen Sie mit einem einzigen Prompt aus einem Lehrplan einen Einstufungstest.',
    cta: { path: '/templates/categories/training-forms/', text: 'Vorlagen für Schulungen ansehen' },
  },
  {
    icon: IconPeoplePair,
    title: 'Gründungsteams',
    body: 'Kundeninterviews, Produktfeedback und Kündigungsumfragen. Erstellen Sie die Umfrage, teilen Sie den Link und sehen Sie sich noch am selben Tag die Abbruchanalyse an.',
    cta: { path: '/templates/categories/feedback-forms/', text: 'Feedback-Vorlagen ansehen' },
  },
  {
    icon: IconSearchPlus,
    title: 'Forschungsteams',
    before: 'Fragebögen,',
    inlineLink: { path: '/consent-form-generator/', text: 'Einwilligungserklärungen' },
    after:
      ' und das Screening von Teilnehmenden. Mit dem KI-Umfrage-Generator bekommen Sie dazu Fragen auf Forschungsniveau.',
    cta: { path: '/templates/categories/analysis-and-assessment/', text: 'Vorlagen für Analysen und Tests ansehen' },
  },
  {
    icon: IconCalendarList,
    title: 'Event-Teams',
    body: 'Anmeldungen, Vortragsvorschläge und Feedback nach der Veranstaltung. Erstellen Sie alle Formulare für Ihr Event mit drei Prompts und sehen Sie live, wie die Antworten eingehen.',
    cta: { path: '/templates/categories/registration-forms/', text: 'Vorlagen für Anmeldungen ansehen' },
  },
  {
    icon: IconHeart,
    title: 'Gemeinnützige Organisationen',
    body: 'Anmeldungen für Ehrenamtliche, Spenderdaten und Förderanträge. Erstellen Sie aus einem PDF mit Förderbedingungen in Sekunden Formulare, die auf die Vorgaben abgestimmt sind.',
    cta: { path: '/templates/categories/donation-forms/', text: 'Spenden-Vorlagen ansehen' },
  },
]

const features = [
  {
    icon: IconListChecks,
    title: 'Quiz mit KI erstellen',
    body: 'Beschreiben Sie das Thema, und die KI schreibt die Fragen, wählt die Formate und richtet die automatische Bewertung ein. Ergänzen Sie Bestehensgrenzen, gewichtete Punkte oder Minuspunkte, ganz ohne Formeln.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconGitBranch,
    title: 'Bedingte Logik mit KI',
    body: 'Früher mussten Sie für Verzweigungen jeden Pfad von Hand anlegen. Sagen Sie der KI „Bei Nein zum Ende springen“, und sie richtet die Logik für Sie ein. So sehen Befragte nur die Fragen, die für sie gelten.',
    path: '/build-conditional-logic-forms-with-ai/',
  },
  {
    icon: Languages,
    title: 'Formulare mit KI übersetzen',
    body: 'Übersetzen Sie ein Formular mit einem Klick in über 180 Sprachen. Die KI übersetzt jedes Feld, Sie können jeden Text danach von Hand anpassen und pflegen nur ein Formular statt einer Kopie pro Sprache.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconFileCheck,
    title: 'Test mit KI erstellen',
    body: 'Nennen Sie im Prompt ein Fach und einen Schwierigkeitsgrad, und Sie bekommen einen bewerteten Test mit Fragen, Antwortoptionen und Feedback. Vor dem Teilen ergänzen Sie ein Zeitlimit und begrenzen die Zahl der Versuche.',
    path: '/test-creator/',
  },
  {
    icon: IconChartAxis,
    title: 'Umfrage mit KI erstellen',
    body: 'Nennen Sie die Entscheidung, die Sie treffen wollen, und die KI entwirft die passende Umfrage: die Reihenfolge der Fragen, die Skalentypen und ein offenes Feld, wo es sinnvoll ist.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconChartPie,
    title: 'Abstimmung mit KI erstellen',
    body: 'Geben Sie die Frage ein, die Sie klären wollen, und Sie bekommen eine fertige Abstimmung zum Teilen, mit einer Auswertung der Ergebnisse.',
    path: '/poll-maker/',
  },
]

const testimonialsHeading = [
  { text: 'Das sagen Teams über Formester', highlight: false, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Shawn',
    position: 'Bewertung auf Trustpilot · April 2026',
    comment:
      'Mit dem KI-Formular-Generator ist alles im Handumdrehen eingerichtet. 75 % meines Formulars waren damit fertig, weitere 25 % waren Feinschliff. Zusammen mit der Workflow-Automatisierung durch KI-Agenten nach dem Absenden ist das ein großartiges Gesamtpaket.',
  },
  {
    id: 2,
    name: 'Natasha',
    position: 'Bewertung auf Trustpilot · Juni 2026',
    comment:
      'Hat eine kreative Lösung gefunden, damit mein Formular genau so aussieht und funktioniert, wie ich es wollte. Auch sehr schnelle Antworten und ausgesprochen hilfsbereit!',
  },
  {
    id: 3,
    name: 'Heléne Jordaan',
    position: 'Bewertung auf Trustpilot · August 2025',
    comment:
      'Der kostenlose Tarif ist der beste von allen Angeboten, die ich verglichen habe. Auch die KI ist sehr hilfreich.',
  },
]

const cta = {
  title: [{ text: 'Sie brauchen ein Formular? Generieren Sie es jetzt.' }],
  description:
    'Starten Sie mit einem generierten Formular, passen Sie es an und veröffentlichen Sie es, wenn es fertig ist. Der Free-Tarif enthält unbegrenzte Formulare und Antworten.',
  buttons: [{ link: '#ai-form-builder', text: 'Formular generieren' }],
}

const moreTools = [
  {
    icon: IconBrain,
    title: 'Quiz mit KI erstellen',
    desc: 'Tests mit Lösungen in Sekunden erstellen.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconChartColumns,
    title: 'Umfrage mit KI erstellen',
    desc: 'Umfragen auf Forschungsniveau aus einem kurzen Briefing.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconGlobeGrid,
    title: 'Mehrsprachige Formulare mit KI',
    desc: 'Jedes Formular automatisch in über 50 Sprachen übersetzen.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconZap,
    title: 'Workflow-Automatisierung',
    desc: 'Nach jeder Einreichung KI-Aktionen ausführen, E-Mails versenden und Webhooks auslösen.',
    path: '/features/workflows/',
  },
]

const faqList = [
  {
    id: 1,
    header: 'Was ist ein KI-Formular-Generator?',
    body: 'Ein KI-Formular-Generator macht aus einer Beschreibung in eigenen Worten, einem PDF, einem Bild oder einem Textblock ein strukturiertes, ausfüllbares Formular. Statt Felder auf eine Arbeitsfläche zu ziehen, beschreiben Sie das Formular, das Sie brauchen, zum Beispiel „ein Bewerbungsformular für eine Stelle im Frontend mit Lebenslauf-Upload und einem Feld für das LinkedIn-Profil“. Die KI schreibt die Fragen, wählt die Feldtypen und richtet die bedingte Logik für Sie ein.',
  },
  {
    id: 2,
    header: 'Wie funktioniert der KI-Formular-Generator?',
    body: 'Sie geben der KI etwas vor: eine schriftliche Beschreibung, eine Liste mit Fragen, die Sie schon haben, oder ein PDF. Die KI liest die Eingabe, schreibt die Felder, wählt für jedes den passenden Fragetyp und baut daraus ein fertiges Formular. Danach können Sie jedes Feld bearbeiten, das Design ändern oder die KI bitten, die Änderungen für Sie vorzunehmen. Die meisten Formulare sind in 30 Sekunden fertig.',
  },
  {
    id: 3,
    header: 'Ist ein KI-Formular-Generator kostenlos?',
    body: 'Ja. Bei der Registrierung brauchen Sie keine Kreditkarte, und der Free-Tarif hat keine Grenzen für Formulare oder Antworten. Kostenpflichtige Tarife bieten zusätzlich eigenes Branding, bedingte Logik und API-Zugriff. Details zu den Tarifen finden Sie auf unserer Preisseite.',
  },
  {
    id: 4,
    header: 'Kann ich ein generiertes Formular bearbeiten?',
    body: 'Ja. Sie beschreiben das Formular, und der Generator liefert eine funktionierende Version. Sie müssen also vorher nichts lernen. Danach bearbeiten Sie das Formular per Drag-and-Drop. Wenn Sie den Editor lieber nicht anfassen möchten, sagen Sie einfach der KI, was sie ändern soll.',
  },
  {
    id: 5,
    header: 'Kann ich die von der KI erstellten Formulare anpassen?',
    body: 'Ja. Jedes generierte Formular öffnet sich im normalen Editor. Dort können Sie Felder hinzufügen oder entfernen, das Layout ändern, Ihr Branding-Kit anwenden und das Design bis hin zu eigenem CSS anpassen.',
  },
  {
    id: 6,
    header: 'Kann ChatGPT ein Formular erstellen?',
    body: 'ChatGPT kann Formularfragen und Feldbezeichnungen entwerfen, aber kein ausfüllbares Formular bereitstellen, das Sie mit Befragten teilen, mit dem Sie Antworten sammeln oder das Sie mit Ihrem CRM verbinden. Ein KI-Formular-Generator wie Formester übernimmt beides: Er erstellt die Fragen und stellt sie als fertiges Formular unter einem Link zum Teilen bereit, mit einem Backend, das die Antworten speichert.',
  },
  {
    id: 7,
    header: 'Kann ich aus einem PDF, einem Bild oder einer URL ein Formular machen?',
    body: 'Ja. Laden Sie ein nicht ausfüllbares PDF hoch, zum Beispiel ein eingescanntes Steuerformular oder einen Anmeldebogen zum Ausdrucken. Die KI von Formester erkennt die Felder, baut sie als interaktive Eingabefelder nach und veröffentlicht das Ergebnis als ausfüllbares Online-Formular. Sie müssen nichts von Hand nachbauen.',
  },
  {
    id: 8,
    header: 'Welche KI eignet sich am besten zum Erstellen von Formularen?',
    body: 'Speziell für die Formularerstellung mit KI gibt es unter anderem Formester, Jotform, Fillout, Makeform, Weavely und Typeform. Allgemeine Assistenten wie ChatGPT und Gemini können Inhalte für Formulare vorschlagen, veröffentlichen aber keine fertigen Formulare. Achten Sie bei der Auswahl darauf, ob Sie ohne Registrierung kostenlos generieren können, ob mehrere Eingabequellen unterstützt werden (Prompt, PDF, Bild, URL) und ob es eine direkte Verbindung zu Ihrem CRM und Ihren Automatisierungstools gibt.',
  },
  {
    id: 9,
    header: 'Kann KI ein Formular für mich ausfüllen?',
    body: 'Die KI von Formester erstellt das Formular. Das Ausfüllen ist ein eigener Vorgang. Wenn Sie ein Formular automatisch mit vorhandenen Daten füllen möchten, zum Beispiel eine Lieferadresse aus einem CRM-Datensatz, können Sie Formester über unsere Integrationen mit Ihrem CRM verbinden. Bei Formularen für Befragte gibt jede Person ihre Antworten selbst ein.',
  },
  {
    id: 10,
    header: 'Was kostet der KI-Formular-Generator?',
    body: `Für den Start nichts. Der Free-Tarif kostet dauerhaft 0 $ und enthält unbegrenzte Formulare und Antworten. Personal kostet ${personalMonthly.price} pro Monat und entfernt das Formester-Branding. Business kostet ${businessMonthly.price} pro Monat und bietet zusätzlich API-Zugriff und PDF-Exporte. Kein Tarif berechnet Gebühren pro Formular oder pro Antwort. Alle Preise in US-Dollar.`,
  },
  {
    id: 11,
    header: 'Was unterscheidet Formester vom KI-Formular-Generator von Jotform?',
    body: 'Beide erstellen Formulare aus einem Prompt. Der Unterschied zeigt sich im kostenlosen Tarif: Bei Jotform sind dort 5 Formulare und 100 Einreichungen pro Monat möglich, bei Formester gibt es für beides keine Grenze. Dafür bietet Jotform deutlich mehr Vorlagen und Integrationen, was bei komplexen Workflows in großen Unternehmen wichtig ist. Wenn es Ihnen vor allem darauf ankommt, was Sie ohne Bezahlung bekommen, ist Formester die bessere Wahl.',
  },
  {
    id: 12,
    header: 'Mit welchen Eingaben kann ich ein Formular generieren?',
    body: 'Mit einem Prompt in eigenen Worten, einer Liste mit Fragen, die Sie schon haben, einem PDF, einem Bild oder einer öffentlichen URL. PDFs können gestaltete Dokumente oder Scans von Papierformularen sein. Die KI erkennt in beiden Fällen den Aufbau und baut ihn als interaktive Felder nach.',
  },
  {
    id: 13,
    header: 'Trainiert Formester KI-Modelle mit meinen Formulardaten?',
    body: 'Nein. Kundendaten werden nicht für Analysen, Werbung oder das Training von Modellen verwendet, weder für unsere noch für die von Dritten. Das gilt für Ihre Prompts, Ihre Formularinhalte und die Einreichungen Ihrer Befragten. Die Daten werden bei der Übertragung und bei der Speicherung verschlüsselt, und Formester erfüllt DSGVO, UK GDPR und CCPA.',
  },
  {
    id: 14,
    header: 'Brauchen Befragte ein Konto, um mein Formular auszufüllen?',
    body: 'Nein. Sie teilen einen Link oder einen QR-Code oder betten das Formular ein, und alle können es im Browser ausfüllen. Wenn Sie keine Identität erfassen möchten, können Sie auch anonyme Einreichungen erlauben.',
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
        'KI-Formular-Generator, Formular-Generator, Formulargenerator, Formular mit KI erstellen, Online-Formular erstellen, PDF in Formular umwandeln',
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
        { '@type': 'ListItem', position: 2, name: 'KI-Formular-Generator', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Formester KI-Formular-Generator',
      inLanguage: 'de',
      description:
        'Der KI-Formular-Generator von Formester macht aus einem Prompt, einem PDF, einer URL oder einem Bild in 30 Sekunden ein bearbeitbares, fertiges Formular. Der Free-Tarif enthält unbegrenzte Formulare und Antworten.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/de/preise/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      })),
      aggregateRating: { '@type': 'AggregateRating', ratingCount: '450', ratingValue: '4.7' },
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
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto-pdf`,
      name: 'So machen Sie aus einem PDF ein ausfüllbares Formular',
      inLanguage: 'de',
      step: pdfSteps.map((step, i) => ({ '@type': 'HowToStep', position: i + 1, name: step.name, text: step.text })),
    },
  ],
})
</script>

<style scoped src="../../assets/css/pages/ai-form-generator.css"></style>
