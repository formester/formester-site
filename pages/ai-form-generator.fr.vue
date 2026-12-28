<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Générer mon formulaire"
      placeholder="Décrivez le formulaire dont vous avez besoin. Exemple : un sondage de satisfaction client avec une note sur 5 étoiles, un champ libre pour les commentaires et une case pour accepter d’être recontacté"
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
                <div class="fmstr-cmp-afg-steps__eyebrow">De l’idée au formulaire en ligne</div>
                <h2 class="fmstr-cmp-afg-steps__h2" id="fmstr-cmp-afg-steps-h2">
                  Un vrai formulaire, entièrement modifiable
                </h2>
                <p class="fmstr-cmp-afg-steps__sub">
                  Partez d’un prompt, d’un PDF, d’une image ou d’une URL. Formester crée un vrai formulaire que vous
                  pouvez modifier et publier.
                </p>
              </div>
              <div class="fmstr-cmp-afg-steps__grid">
                <div class="fmstr-cmp-afg-steps__list">
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">1</div>
                    <div>
                      <h3>Des champs modifiables, pas un brouillon de texte</h3>
                      <p>
                        Vérifiez les types de champs, les validations et la logique conditionnelle dans l’éditeur
                        Formester.
                      </p>
                    </div>
                  </div>
                  <div class="fmstr-cmp-afg-steps__step">
                    <div class="fmstr-cmp-afg-steps__num">2</div>
                    <div>
                      <h3>Publiez là où vous travaillez</h3>
                      <p>
                        Partagez un lien, intégrez le formulaire, encaissez des paiements ou envoyez les réponses vers
                        votre CRM.
                      </p>
                    </div>
                  </div>
                </div>
                <div class="fmstr-cmp-afg-steps__panel">
                  <div class="fmstr-cmp-afg-steps__frame">
                    <img
                      class="fmstr-cmp-afg-steps__media"
                      src="https://formester-strapi.s3.ap-south-1.amazonaws.com/ai_generate_v2_a9ab64f591.gif"
                      alt="L’IA de Formester crée un vrai formulaire modifiable à partir d’un prompt saisi"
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
                <div class="fmstr-cmp-afg-pdf__eyebrow">Du PDF au formulaire</div>
                <h2 class="fmstr-cmp-afg-pdf__h2" id="fmstr-cmp-afg-pdf-h2">
                  Transformez n’importe quel PDF en formulaire à remplir
                </h2>
                <p class="fmstr-cmp-afg-pdf__sub">
                  Beaucoup des formulaires dont les équipes ont besoin existent déjà en PDF : dossiers d’admission,
                  fiches d’inscription, formulaires de consentement, candidatures. Au lieu de les recréer champ par
                  champ,
                  <a
                    :href="lp('/features/convert-pdf-to-fillable-form/')"
                    style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                    >importez le fichier</a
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
                      alt="Import d’un PDF que l’IA de Formester convertit en formulaire à remplir"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
              <p class="fmstr-cmp-afg-pdf__note">
                Formester peut aussi envoyer automatiquement à chaque répondant
                <a
                  :href="lp('/features/form-to-pdf/')"
                  style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                  >une copie PDF de son envoi</a
                >. Les formulaires d’admission et les candidatures signés retournent ainsi d’eux-mêmes dans votre
                circuit de documents.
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
                <div class="fmstr-cmp-afg-compare__eyebrow">Comparatif</div>
                <h2 class="fmstr-cmp-afg-compare__h2">Formester face à Jotform, Fillout et Google Forms</h2>
                <p class="fmstr-cmp-afg-compare__sub">
                  Comparez les limites actuelles des offres gratuites et les tarifs.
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
                            alt="Logo Formester"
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
                            alt="Logo Jotform"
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
                            alt="Logo Fillout"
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
                            alt="Logo Google Forms"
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
                      <th scope="row">Réponses avec l’offre gratuite</th>
                      <td>Illimitées</td>
                      <td>100 par mois</td>
                      <td>1 000 par mois</td>
                      <td>Pas de plafond fixe (limité par le stockage Drive)</td>
                    </tr>
                    <tr>
                      <th scope="row">Formulaires avec l’offre gratuite</th>
                      <td>Illimités</td>
                      <td>5</td>
                      <td>Illimités</td>
                      <td>Pas de limite fixe</td>
                    </tr>
                    <tr>
                      <th scope="row">Première offre payante</th>
                      <td>{{ personalMonthly.price }}/mois ({{ personalYearly.price }} en paiement annuel)</td>
                      <td>34 $/mois en paiement annuel</td>
                      <td>À partir de 15 $/mois en paiement annuel</td>
                      <td>6 $ par utilisateur/mois (Workspace)</td>
                    </tr>
                    <tr>
                      <th scope="row">Ce qu’apporte la première offre payante</th>
                      <td>Retrait de la marque, logique conditionnelle avancée, GA4 et GTM</td>
                      <td>Plafonds plus élevés : 1 000 envois, 25 formulaires</td>
                      <td>Plafonds plus élevés : 2 000 réponses par mois</td>
                      <td>Plus de stockage et de contrôles d’administration</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="fmstr-cmp-afg-compare__note">
                Toutes les offres Formester, y compris Free, incluent des formulaires, des réponses et des champs
                illimités. Les offres payantes ajoutent des fonctionnalités. Chez la plupart des concurrents, les offres
                payantes ajoutent du volume.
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
                  Des modèles pour chaque équipe. Créez le vôtre avec l’IA.
                </h2>
                <p class="fmstr-cmp-afg-who-uses__sub">
                  Pour le marketing, les RH, l’enseignement et les opérations : choisissez un modèle éprouvé, puis
                  laissez l’IA adapter les questions, les champs et le parcours à votre façon de travailler. Les modèles
                  sont en anglais.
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
                <span class="fmstr-cmp-afg-api-mcp__eyebrow">Pour les développeurs</span>
                <h2 id="fmstr-cmp-afg-api-mcp-title" class="fmstr-cmp-afg-api-mcp__title">
                  Les données de vos formulaires, prêtes pour l’IA que vous utilisez déjà.
                </h2>
                <p class="fmstr-cmp-afg-api-mcp__intro">
                  Chaque formulaire Formester est livré avec une API REST et un serveur MCP : vos envois ne s’arrêtent
                  pas à un fichier CSV. Envoyez vos leads à votre agent. Transmettez les candidatures à votre copilote
                  de recrutement. Aucun autre outil de cette liste ne propose MCP.
                </p>
              </header>

              <div class="fmstr-cmp-afg-api-mcp__grid">
                <article class="fmstr-cmp-afg-api-mcp__card">
                  <span class="fmstr-cmp-afg-api-mcp__icon" aria-hidden="true">
                    <IconNodesConnect :size="24" />
                  </span>
                  <span class="fmstr-cmp-afg-api-mcp__badge">Serveur MCP</span>
                  <h3 class="fmstr-cmp-afg-api-mcp__card-title">
                    Connectez Formester à Claude, ChatGPT ou tout modèle compatible MCP.
                  </h3>
                  <div class="fmstr-cmp-afg-api-mcp__chips">
                    <span class="fmstr-cmp-afg-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Agents personnalisés</span>
                  </div>
                  <p class="fmstr-cmp-afg-api-mcp__body">
                    Connectez Formester à n’importe quel modèle compatible MCP et laissez-le lire directement les envois
                    de vos formulaires. Demandez à Claude « quels leads du formulaire du webinaire de cette semaine
                    correspondent le mieux à notre client idéal ? », ou demandez à un agent personnalisé de noter les
                    candidatures selon la fiche de poste et de signaler les meilleurs profils au recruteur.
                  </p>
                  <a class="fmstr-cmp-afg-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Lire la documentation MCP (en anglais) →</a
                  >
                </article>

                <article class="fmstr-cmp-afg-api-mcp__card">
                  <span class="fmstr-cmp-afg-api-mcp__icon" aria-hidden="true">
                    <IconCode :size="24" />
                  </span>
                  <span class="fmstr-cmp-afg-api-mcp__badge fmstr-cmp-afg-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-afg-api-mcp__card-title">Ou développez directement sur l’API REST.</h3>
                  <div class="fmstr-cmp-afg-api-mcp__chips">
                    <span class="fmstr-cmp-afg-api-mcp__chip">Jeton en libre-service</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-afg-api-mcp__chip">Offre Business ou supérieure</span>
                  </div>
                  <p class="fmstr-cmp-afg-api-mcp__body">
                    Importez les envois dans votre entrepôt de données, renvoyez depuis votre CRM des liens de
                    formulaires préremplis ou créez votre propre pipeline d’enrichissement. Obtenez votre jeton en deux
                    clics sur app.formester.com/api. Pas de ticket au support, pas d’attente.
                  </p>
                  <a class="fmstr-cmp-afg-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Lire la documentation de l’API (en anglais) →</a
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
                  <span class="fmstr-cmp-privacy-data-ownership__eyebrow"
                    >Confidentialité et propriété des données</span
                  >
                  <h2 id="fmstr-cmp-privacy-data-ownership-heading" class="fmstr-cmp-privacy-data-ownership__heading">
                    Votre contenu ne sert à entraîner aucune IA. Ni la vôtre, ni la nôtre, ni celle des autres.
                  </h2>
                  <div class="fmstr-cmp-privacy-data-ownership__body">
                    <p>
                      Quand vous importez un PDF, collez un prompt ou générez un formulaire, ce contenu sert uniquement
                      à générer votre formulaire. Conformément à la section 4.4 de notre DPA, Formester n’utilise pas
                      les Données Client à des fins d’analyse, de publicité, de marketing ou d’entraînement de produits.
                      L’intégration Google Gemini qui alimente nos fonctionnalités d’IA respecte la même limite.
                    </p>
                    <p>
                      Le contenu de vos formulaires est chiffré en transit et au repos, avec des sauvegardes chiffrées
                      et une suppression sur demande. Formester vous aide à respecter le RGPD, le UK GDPR et le CCPA,
                      ainsi que la loi HIPAA avec un BAA signé dans l’offre Enterprise.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy-data-ownership__card">
                  <span class="fmstr-cmp-privacy-data-ownership__pill">Ce que dit le DPA</span>
                  <blockquote class="fmstr-cmp-privacy-data-ownership__quote">
                    « Formester n’utilise pas les Données Client à des fins d’analyse, de publicité, de marketing ou
                    d’entraînement de produits. »
                  </blockquote>
                  <hr class="fmstr-cmp-privacy-data-ownership__divider" />
                  <p class="fmstr-cmp-privacy-data-ownership__cite">
                    Section 4.4 du Data Processing Agreement (DPA) de Formester. Traduit de l’anglais.
                  </p>
                  <div class="fmstr-cmp-privacy-data-ownership__links">
                    <a :href="lp('/dpa/')">Lire le DPA →</a>
                    <a :href="lp('/security/')">Présentation de la sécurité →</a>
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
                <h2 class="fmstr-cmp-afg-feat__h2" id="fmstr-cmp-afg-feat-h2">Ce que l’IA fait pour vous</h2>
              </div>
              <div class="fmstr-cmp-afg-feat__grid">
                <div v-for="feature in features" :key="feature.title" class="fmstr-cmp-afg-feat__card">
                  <div class="fmstr-cmp-afg-feat__icon" aria-hidden="true">
                    <component :is="feature.icon" :size="20" :stroke-width="1.8" />
                  </div>
                  <h3 class="fmstr-cmp-afg-feat__title">{{ feature.title }}</h3>
                  <p class="fmstr-cmp-afg-feat__body">{{ feature.body }}</p>
                  <a class="fmstr-cmp-afg-feat__link" :href="lp(feature.path)">En savoir plus &rarr;</a>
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
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="cta" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools" aria-labelledby="fmstr-cmp-more-ai-tools-heading">
            <div class="fmstr-cmp-more-ai-tools__inner">
              <h2 id="fmstr-cmp-more-ai-tools-heading" class="fmstr-cmp-more-ai-tools__heading">
                Plus d’outils IA de Formester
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

    <FaqSection title="Questions fréquentes" :faqList="faqList" class="page-component-item" />
  </div>
</template>

<script setup>
// French AI form generator (FMST-2786), translated from pages/ai-form-generator.vue.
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
import { TEAM_COUNT } from '@/constants/userCount.fr'
import { businessMonthly, personalMonthly, personalYearly } from '@/constants/plan.fr'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/fr/generateur-de-formulaire-ia/'
const TITLE = 'Générateur de formulaire IA gratuit | Formester'
const DESCRIPTION = `Prompt, PDF, image ou URL : créez et publiez un formulaire en 30 s. Modifiez chaque champ. Réponses illimitées en version gratuite. Déjà plus de ${TEAM_COUNT} équipes.`
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Générateur de formulaire IA', highlight: true, color: '#000000', bold: false },
  {
    text: 'gratuit : créez, modifiez et publiez un formulaire en 30 secondes',
    highlight: false,
    color: '#000000',
    bold: false,
  },
]
const heroDescription =
  'Décrivez ce dont vous avez besoin, collez une URL ou importez un PDF ou une image. Formester génère un formulaire modifiable en 30 secondes, que vous publiez ensuite pour recevoir des réponses. L’offre Free inclut des formulaires et des réponses illimités.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Formulaire de candidature',
    text: 'Créez un formulaire de candidature pour un poste de développeur React senior, avec import du CV et une liste déroulante pour les prétentions salariales.',
  },
  {
    label: 'Sondage de résiliation',
    text: 'Créez un sondage de résiliation de 5 questions pour les utilisateurs d’un SaaS B2B qui ont résilié ce mois-ci.',
  },
  {
    label: 'Retour sur un événement',
    text: 'Créez un formulaire de retour après un événement, avec une note en étoiles pour chaque session et un champ demandant ce que nous devrions supprimer.',
  },
]
const heroFooterItems = [
  { text: `Utilisé par plus de ${TEAM_COUNT} équipes` },
  { text: 'Noté 4,7/5 sur G2' },
  { text: 'Gratuit pour toujours' },
  { text: 'Sans carte bancaire' },
]

// Shared by the visible steps and the HowTo structured data.
const pdfSteps = [
  {
    name: 'Importez votre PDF',
    text: 'Importez votre PDF. Il peut s’agir d’un document mis en page ou d’un formulaire papier scanné.',
  },
  {
    name: 'L’IA détecte les champs',
    text: 'L’IA détecte les champs et recrée chacun d’eux sous forme de champ interactif : zones de texte, cases à cocher, listes déroulantes.',
  },
  {
    name: 'Publiez',
    text: 'Publiez. Les répondants remplissent le formulaire via un lien, et les envois arrivent dans votre tableau de bord plutôt que dans votre boîte mail.',
  },
]

const teams = [
  {
    icon: IconMegaphone,
    title: 'Marketing',
    body: 'Capture de leads, inscriptions à des événements et retours sur vos campagnes. Créez un formulaire dédié à chaque campagne le temps de rédiger le brief, puis envoyez les réponses directement dans votre CRM.',
    cta: { path: '/templates/categories/lead-generation/', text: 'Voir les modèles de génération de leads' },
  },
  {
    icon: IconUsers,
    title: 'Équipes RH',
    body: 'Candidatures, questionnaires d’intégration et feedback à 360°. Collez la fiche de poste et l’IA rédige le formulaire de candidature, avec l’import du CV et la liste déroulante des prétentions salariales.',
    cta: { path: '/templates/categories/job-application-forms/', text: 'Voir les modèles de candidature' },
  },
  {
    icon: IconGraduationCap,
    title: 'Enseignants',
    body: 'Quiz, devoirs et retours des élèves. Générez en quelques secondes des évaluations alignées sur votre programme avec le créateur de quiz IA.',
    cta: { path: '/templates/categories/quizzes/', text: 'Voir les modèles de quiz' },
  },
  {
    icon: IconNodesJoin,
    title: 'Formateurs et coachs',
    body: 'Analyse des besoins de formation, diagnostic des compétences manquantes et retours après chaque session. Transformez un programme de formation en évaluation préalable avec un seul prompt.',
    cta: { path: '/templates/categories/training-forms/', text: 'Voir les modèles de formation' },
  },
  {
    icon: IconPeoplePair,
    title: 'Fondateurs',
    body: 'Entretiens clients, retours produit et sondages de résiliation. Générez le sondage, partagez le lien et consultez l’analyse des abandons le jour même.',
    cta: { path: '/templates/categories/feedback-forms/', text: 'Voir les modèles de feedback' },
  },
  {
    icon: IconSearchPlus,
    title: 'Chercheurs',
    before: 'Instruments d’enquête,',
    inlineLink: { path: '/consent-form-generator/', text: 'formulaires de consentement' },
    after:
      ' et sélection des participants. Associez-le au générateur de sondages IA pour concevoir des questions dignes d’une étude scientifique.',
    cta: { path: '/templates/categories/analysis-and-assessment/', text: 'Voir les modèles d’évaluation' },
  },
  {
    icon: IconCalendarList,
    title: 'Organisateurs d’événements',
    body: 'Inscriptions, appels à intervenants et retours après l’événement. Créez tous les formulaires de votre événement avec trois prompts, puis suivez les réponses en direct.',
    cta: { path: '/templates/categories/registration-forms/', text: 'Voir les modèles d’inscription' },
  },
  {
    icon: IconHeart,
    title: 'Associations',
    body: 'Inscription des bénévoles, fiches donateurs et demandes de subvention. Générez en quelques secondes des formulaires prêts pour la conformité à partir du PDF qui liste les exigences du financeur.',
    cta: { path: '/templates/categories/donation-forms/', text: 'Voir les modèles de dons' },
  },
]

const features = [
  {
    icon: IconListChecks,
    title: 'Créateur de quiz IA',
    body: 'Décrivez le sujet et l’IA rédige les questions, choisit les formats et configure la correction automatique. Ajoutez une note de passage, des points pondérés ou des points négatifs sans toucher à une formule.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconGitBranch,
    title: 'Logique conditionnelle par IA',
    body: 'Créer des embranchements obligeait autrefois à tracer chaque parcours à la main. À partir de l’offre Personal, dites à l’IA « s’ils répondent non, passer à la fin » et elle met la logique en place pour vous : chaque répondant ne voit que les questions qui le concernent.',
    path: '/build-conditional-logic-forms-with-ai/',
  },
  {
    icon: Languages,
    title: 'Traduction par IA',
    body: 'Traduisez un formulaire dans plus de 180 langues en un clic. L’IA traduit chaque champ, vous pouvez retoucher n’importe quel texte ensuite, et vous gérez un seul formulaire au lieu d’une copie par langue.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconFileCheck,
    title: 'Générateur de QCM IA',
    body: 'Indiquez le sujet et le niveau de difficulté dans le prompt, et il renvoie un test noté avec questions, options et feedback. Ajoutez une limite de temps et un nombre maximal de tentatives avant de le partager.',
    path: '/test-creator/',
  },
  {
    icon: IconChartAxis,
    title: 'Générateur de sondages IA',
    body: 'Indiquez la décision que vous devez prendre et l’IA rédige le sondage qui vous aidera à la prendre : ordre des questions, types d’échelles et une question ouverte là où elle a vraiment sa place.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconChartPie,
    title: 'Sondages express par IA',
    body: 'Tapez la question à trancher et obtenez un sondage prêt à partager, avec un résumé des résultats.',
    path: '/poll-maker/',
  },
]

const testimonialsHeading = [
  { text: 'Ce que les équipes disent de Formester', highlight: false, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Shawn',
    position: 'Avis Trustpilot · avril 2026',
    comment:
      'Le créateur de formulaires IA rend la configuration très facile : il a fait 75 % de mon formulaire, et les 25 % restants ont été des ajustements. Avec l’automatisation par agents IA après chaque envoi, c’est un ensemble formidable.',
  },
  {
    id: 2,
    name: 'Natasha',
    position: 'Avis Trustpilot · juin 2026',
    comment:
      'Ils ont trouvé une solution créative pour que mon formulaire ait exactement l’apparence et le fonctionnement que je voulais. Ils répondent très vite et sont d’une grande aide !',
  },
  {
    id: 3,
    name: 'Heléne Jordaan',
    position: 'Avis Trustpilot · août 2025',
    comment: 'L’offre gratuite est la meilleure de toutes les options que j’ai comparées. L’IA est aussi très utile.',
  },
]

const cta = {
  title: [{ text: 'Besoin d’un formulaire ? Générez-le maintenant.' }],
  description:
    'Partez d’un formulaire généré, adaptez-le à vos besoins, puis publiez-le quand il est prêt. L’offre Free inclut des formulaires et des réponses illimités.',
  buttons: [{ link: '#ai-form-builder', text: 'Générer un formulaire' }],
}

const moreTools = [
  {
    icon: IconBrain,
    title: 'Créateur de quiz IA',
    desc: 'Générez des évaluations avec corrigé en quelques secondes.',
    path: '/ai-quiz-maker/',
  },
  {
    icon: IconChartColumns,
    title: 'Générateur de sondages IA',
    desc: 'Des questionnaires d’enquête rigoureux à partir d’un brief.',
    path: '/ai-survey-generator/',
  },
  {
    icon: IconGlobeGrid,
    title: 'Formulaires multilingues par IA',
    desc: 'Traduisez automatiquement n’importe quel formulaire dans plus de 50 langues.',
    path: '/ai-powered-multilingual-forms/',
  },
  {
    icon: IconZap,
    title: 'Automatisation des workflows',
    desc: 'Lancez de l’IA, des e-mails et des webhooks après chaque envoi.',
    path: '/features/workflows/',
  },
]

const faqList = [
  {
    header: 'Qu’est-ce qu’un générateur de formulaire IA ?',
    body: 'Un générateur de formulaire IA transforme une description en langage courant, un PDF, une image ou un bloc de texte en formulaire structuré à remplir. Au lieu de glisser des champs sur une page, vous décrivez le formulaire dont vous avez besoin (« un formulaire de candidature pour un développeur front-end, avec import du CV et un champ LinkedIn ») et l’IA rédige les questions et choisit les types de champs. À partir de l’offre Personal, elle peut aussi configurer la logique conditionnelle pour vous.',
  },
  {
    header: 'Comment fonctionne le générateur de formulaire IA ?',
    body: 'Vous lui donnez un point de départ : une description écrite, une liste de questions que vous avez déjà ou un PDF. L’IA le lit, rédige les champs, choisit le bon type de question pour chacun et assemble un formulaire en ligne. Vous pouvez ensuite modifier n’importe quel champ, changer le style du formulaire ou demander à l’IA de faire les changements pour vous. La plupart des formulaires sont prêts en 30 secondes.',
  },
  {
    header: 'Un générateur de formulaire IA est-il gratuit ?',
    body: 'Oui. Aucune carte bancaire à l’inscription, et l’offre gratuite ne limite ni le nombre de formulaires ni le nombre de réponses. Les offres payantes ajoutent votre propre image de marque, la logique conditionnelle avancée et l’accès à l’API. Consultez les tarifs pour le détail des offres.',
  },
  {
    header: 'Puis-je modifier un formulaire généré ?',
    body: 'Oui. Vous décrivez le formulaire et le générateur vous renvoie une version qui fonctionne : il n’y a rien à apprendre avant de commencer. Les modifications se font ensuite par glisser-déposer, et si vous préférez ne pas toucher à l’éditeur, vous pouvez dire à l’IA ce qu’il faut changer.',
  },
  {
    header: 'Puis-je personnaliser les formulaires générés par l’IA ?',
    body: 'Oui. Chaque formulaire généré s’ouvre dans l’éditeur standard, où vous pouvez ajouter ou supprimer des champs, changer la mise en page, appliquer votre charte graphique et ajuster le design jusqu’au CSS personnalisé.',
  },
  {
    header: 'ChatGPT peut-il créer un formulaire ?',
    body: 'ChatGPT peut rédiger des questions et des libellés de champs, mais il ne peut pas héberger un formulaire en ligne que vous partagez avec vos répondants, qui collecte les réponses ou qui se connecte à votre CRM. Un générateur de formulaire IA comme Formester fait les deux : il génère les questions et les publie sous forme de formulaire en ligne à une URL partageable, avec un back-end qui stocke les réponses.',
  },
  {
    header: 'Puis-je transformer un PDF, une image ou une URL en formulaire ?',
    body: 'Oui. Importez un PDF non remplissable, par exemple une déclaration fiscale scannée ou une fiche d’inscription à imprimer : l’IA de Formester détecte les champs, les recrée sous forme de champs interactifs et publie le résultat comme formulaire en ligne à remplir. Rien à reconstruire à la main.',
  },
  {
    header: 'Quelle IA choisir pour créer des formulaires ?',
    body: 'Parmi les outils conçus pour générer des formulaires par IA, on trouve Formester, Jotform, Fillout, Makeform, Weavely et Typeform. Les assistants généralistes comme ChatGPT et Gemini peuvent suggérer le contenu d’un formulaire, mais ne publient pas de formulaires en ligne. Pour choisir, vérifiez que la génération est gratuite sans inscription, que plusieurs points de départ sont acceptés (prompt, PDF, image, URL) et que l’outil se connecte directement à votre CRM et à vos outils d’automatisation.',
  },
  {
    header: 'L’IA peut-elle remplir un formulaire à ma place ?',
    body: 'L’IA de Formester génère le formulaire. Le remplir est un autre processus. Si vous voulez préremplir un formulaire à partir de données existantes (par exemple, une adresse de livraison tirée d’une fiche CRM), vous pouvez connecter Formester à votre CRM grâce à nos intégrations. Pour les formulaires destinés aux répondants, c’est la personne qui remplit le formulaire qui saisit ses réponses.',
  },
  {
    header: 'Combien coûte le générateur de formulaire IA ?',
    body: 'Rien pour commencer. L’offre gratuite coûte 0 $ pour toujours, avec des formulaires et des réponses illimités. L’offre Personal coûte 13 $ par mois et retire la marque Formester. L’offre Business coûte 49 $ par mois et ajoute l’accès à l’API et les exports PDF. Aucune offre ne facture par formulaire ou par réponse.',
  },
  {
    header: 'En quoi Formester diffère-t-il du générateur de formulaires IA de Jotform ?',
    body: 'Les deux génèrent des formulaires à partir d’un prompt. La différence se voit sur l’offre gratuite : celle de Jotform permet 5 formulaires et 100 envois par mois, alors que celle de Formester n’a aucun plafond, ni sur l’un ni sur l’autre. En revanche, Jotform propose un catalogue de modèles et d’intégrations bien plus large, ce qui compte pour les workflows complexes des grandes entreprises. Si vous choisissez selon ce que vous obtenez sans payer, Formester est la meilleure option.',
  },
  {
    header: 'Que puis-je utiliser pour générer un formulaire ?',
    body: 'Un prompt en langage courant, une liste de questions que vous avez déjà, un PDF, une image ou une URL publique. Le PDF peut être un document mis en page ou un formulaire papier scanné. Dans les deux cas, l’IA lit la structure et la reconstruit avec des champs interactifs.',
  },
  {
    header: 'Formester entraîne-t-il des modèles d’IA avec les données de mes formulaires ?',
    body: 'Non. Les données clients ne servent ni à l’analyse, ni à la publicité, ni à l’entraînement de modèles, que ce soient les nôtres ou ceux de tiers. Cela couvre vos prompts, le contenu de vos formulaires et les envois de vos répondants. Les données sont chiffrées en transit et au repos, et Formester est conforme au RGPD, au UK GDPR et au CCPA.',
  },
  {
    header: 'Les répondants ont-ils besoin d’un compte pour remplir mon formulaire ?',
    body: 'Non. Vous partagez un lien, un QR code ou une intégration, et n’importe qui peut remplir le formulaire dans son navigateur. Les envois anonymes sont possibles si vous préférez ne collecter aucune identité.',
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
        'générateur de formulaire, générateur de formulaire ia, créer un formulaire avec l’ia, formulaire ia, créateur de formulaire, créer un formulaire en ligne gratuit',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logo Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo Formester' },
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
      inLanguage: 'fr',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
        { '@type': 'ListItem', position: 2, name: 'Générateur de formulaire IA', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Générateur de formulaire IA de Formester',
      inLanguage: 'fr',
      description:
        'Le générateur de formulaire IA de Formester transforme un prompt, un PDF, une URL ou une image en formulaire en ligne modifiable en 30 secondes. L’offre Free inclut des formulaires et des réponses illimités.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/fr/tarifs/',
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
      inLanguage: 'fr',
      mainEntity: faqList.map(({ header, body }) => ({
        '@type': 'Question',
        name: header,
        acceptedAnswer: { '@type': 'Answer', text: body },
      })),
    },
    {
      '@type': 'HowTo',
      '@id': `${PAGE_URL}#howto-pdf`,
      name: 'Comment transformer un PDF en formulaire à remplir',
      inLanguage: 'fr',
      step: pdfSteps.map((step, i) => ({ '@type': 'HowToStep', position: i + 1, name: step.name, text: step.text })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/ai-form-generator.css"></style>
