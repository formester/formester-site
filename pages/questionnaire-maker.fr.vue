<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Créer un questionnaire gratuit"
      placeholder="Décrivez votre questionnaire, collez vos questions ou ajoutez un PDF ou une image…"
      suggestionsTitle="Essayez l’une des demandes les plus courantes"
      :templatesUrl="lp('/templates/categories/survey-forms/')"
      templatesText="Vous préférez un modèle tout prêt ? Voir les modèles de questionnaire (en anglais)"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="trustbadgesTitle" class="page-component-item" />

    <FeatureShowcase
      description="Partez d’un prompt, d’un fichier, d’un modèle ou d’un questionnaire vierge. Suivez ensuite ces quatre étapes."
      steps
      :title="stepsTitle"
      :itemList="steps"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Vous pouvez créer, partager et analyser un questionnaire sans payer. Voici ce que couvre l’offre gratuite, et ce qui est payant."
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
                <span class="fmstr-cmp-question-types__eyebrow">Types de questions</span>
                <h2 id="fmstr-cmp-question-types-heading" class="fmstr-cmp-question-types__heading">
                  Les types de questions, et quand utiliser chacun
                </h2>
                <p class="fmstr-cmp-question-types__sub">
                  Choisissez le type qui correspond à la réponse dont vous avez besoin. L’IA peut tous les utiliser :
                  texte court et long, choix unique et choix multiple, choix d’images, liste déroulante, échelle de
                  notation, notation par étoiles, classement, grille matricielle, nombre, date,
                  <a :href="lp('/features/file-upload-forms/')">import de fichiers</a> et
                  <a :href="lp('/features/electronic-signature/')">signature</a>.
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
      description="Adaptez le questionnaire aux personnes qui y répondent, puis diffusez-le là où elles se trouvent."
      :title="designTitle"
      :itemList="designItems"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Chaque réponse est enregistrée dans votre compte Formester. Lisez-la sur place ou envoyez-la vers les outils que vous utilisez déjà."
      :title="answersTitle"
      :itemList="answersItems"
      class="page-component-item"
    />

    <TemplateSection
      slug="questionnaire-maker"
      description="Partez de l’un de nos plus de 70 modèles gratuits de sondages et de questionnaires, puis adaptez les questions. Les modèles sont en anglais."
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
                <span class="fmstr-cmp-who-builds-questionnaires__eyebrow">Qui crée avec Formester</span>
                <h2
                  id="fmstr-cmp-who-builds-questionnaires-heading"
                  class="fmstr-cmp-who-builds-questionnaires__heading"
                >
                  Qui crée des questionnaires avec Formester
                </h2>
                <p class="fmstr-cmp-who-builds-questionnaires__sub">
                  Chaque carte mène à un modèle en anglais que vous pouvez copier et modifier.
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
                  <span class="fmstr-cmp-qm-privacy__eyebrow">Confidentialité et propriété des données</span>
                  <h2 id="fmstr-cmp-qm-privacy-heading" class="fmstr-cmp-qm-privacy__heading">
                    Les données de vos questionnaires vous appartiennent. Nous ne les utilisons pas pour entraîner des
                    modèles d’IA.
                  </h2>
                  <div class="fmstr-cmp-qm-privacy__body">
                    <p>
                      Vos prompts, fichiers, questions et réponses sont vos données. Notre Data Processing Addendum
                      (DPA) indique que nous ne les utilisons pas pour entraîner des modèles d’IA, diffuser des
                      publicités ou faire du marketing.
                    </p>
                    <p>
                      Les données sont chiffrées au repos et transmises via TLS. Formester respecte le RGPD, le UK GDPR
                      et le CCPA. Nous ne sommes pas encore certifiés SOC 2 ni ISO 27001. Pour les données de santé,
                      nous signons un BAA HIPAA avec l’<a :href="lp('/enterprise/')">offre Enterprise</a>.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-qm-privacy__card">
                  <span class="fmstr-cmp-qm-privacy__pill">Section 4.4 du DPA</span>
                  <blockquote class="fmstr-cmp-qm-privacy__quote">
                    « Formester n’utilisera pas les Données Client à des fins d’analyse, de publicité, de marketing ou
                    d’entraînement de modèles d’intelligence artificielle ou d’apprentissage automatique, sauf si cela
                    est strictement nécessaire pour fournir les Services. »
                  </blockquote>
                  <hr class="fmstr-cmp-qm-privacy__divider" />
                  <p class="fmstr-cmp-qm-privacy__cite">
                    Data Processing Addendum (DPA) de Formester. Traduit de l’anglais.
                  </p>
                  <div class="fmstr-cmp-qm-privacy__links">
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

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Les témoignages ont été traduits de l’anglais."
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
                <span class="fmstr-cmp-questionnaire-vs-survey-vs-form__eyebrow">Questionnaire ou sondage ?</span>
                <h2
                  id="fmstr-cmp-questionnaire-vs-survey-vs-form-heading"
                  class="fmstr-cmp-questionnaire-vs-survey-vs-form__heading"
                >
                  Questionnaire, sondage ou formulaire : quelle différence ?
                </h2>
                <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__sub">
                  On emploie souvent ces trois mots pour la même chose. La différence vous indique par quel modèle
                  commencer. Pour aller plus loin, lisez
                  <a :href="lp('/blog/survey-vs-questionnaire/')">sondage ou questionnaire (en anglais)</a>, ou comparez
                  les options dans notre guide des
                  <a :href="lp('/blog/best-questionnaire-software/')"
                    >meilleurs logiciels de questionnaire (en anglais)</a
                  >.
                </p>
              </header>

              <div class="fmstr-cmp-questionnaire-vs-survey-vs-form__table-wrap">
                <table class="fmstr-cmp-questionnaire-vs-survey-vs-form__table">
                  <thead>
                    <tr>
                      <th></th>
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__th--us">Questionnaire</th>
                      <th>Sondage</th>
                      <th>Formulaire</th>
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
                      <th class="fmstr-cmp-questionnaire-vs-survey-vs-form__row-label">Par où commencer</th>
                      <td class="fmstr-cmp-questionnaire-vs-survey-vs-form__us-cell">
                        <a :href="lp('/templates/categories/survey-forms/')">Modèles de questionnaire (en anglais)</a>
                      </td>
                      <td><a :href="lp('/ai-survey-generator/')">Générateur de sondages IA</a></td>
                      <td><a :href="lp('/ai-form-generator/') + '#ai-form-builder'">Générateur de formulaire IA</a></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="fmstr-cmp-questionnaire-vs-survey-vs-form__caption">
                Par exemple, un formulaire d’antécédents médicaux est un questionnaire. Une étude qui le fait remplir à
                400 patients est un sondage. Une page pour prendre rendez-vous chez le médecin est un formulaire.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection title="Questions fréquentes" :faqList="faqList" class="page-component-item" />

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
import { USER_COUNT } from '@/constants/userCount.fr'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/fr/creer-un-questionnaire/'
const TITLE = 'Créer un questionnaire en ligne gratuit | Formester'
const DESCRIPTION =
  'Créez un questionnaire en ligne gratuit. Décrivez-le ou importez un PDF, et l’IA rédige les questions. Questionnaires et réponses illimités avec l’offre Free.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [{ text: 'Créez votre questionnaire en ligne gratuit', highlight: false, color: '#000000' }]
const heroDescription =
  'Décrivez ce que vous voulez demander, collez des questions que vous avez déjà ou importez un PDF ou une image. Notre générateur de questionnaire IA crée un brouillon que vous pouvez modifier, puis partager par lien, par QR code ou sur votre site. L’offre gratuite ne limite ni le nombre de questionnaires ni le nombre de réponses.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    icon: 'graduation-cap',
    label: 'Avis des élèves sur le trimestre',
    text: 'Créez un questionnaire d’avis des élèves sur ce trimestre, avec des échelles de notation et une question ouverte.',
  },
  {
    icon: 'stethoscope',
    label: 'Admission patient avec antécédents',
    text: 'Créez un questionnaire d’admission des patients avec les symptômes, les antécédents médicaux et les coordonnées.',
  },
  {
    icon: 'flask-conical',
    label: 'Recherche anonyme avec consentement',
    text: 'Créez un questionnaire anonyme pour mon projet de recherche, avec une question de consentement et des items sur une échelle de Likert.',
  },
  {
    icon: 'users',
    label: 'Charge de travail des salariés',
    text: 'Créez un sondage anonyme auprès des salariés sur la charge de travail, le soutien de l’équipe et l’évolution professionnelle, avec des échelles de notation.',
  },
  {
    icon: 'shopping-bag',
    label: 'Étude de marché pour un nouveau produit',
    text: 'Créez un questionnaire d’étude de marché sur un nouveau produit : qui l’achète, à quelle fréquence et quel prix semble juste.',
  },
  {
    icon: 'smile',
    label: 'Satisfaction client, de 0 à 10',
    text: 'Créez un sondage de satisfaction client avec une question de recommandation de 0 à 10 et un champ de commentaire libre.',
  },
]
const heroFooterItems = [
  { text: 'Offre gratuite, sans carte bancaire' },
  { text: 'Sans code' },
  { text: `Plus de ${USER_COUNT} utilisateurs nous font confiance` },
]

const trustbadgesTitle = [
  {
    text: `Plus de ${USER_COUNT} entreprises dans le monde font confiance à Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

// Same shape as the CMS media fields FeatureShowcase and ThreeColBenefits read.
const strapiImage = (url, alt, width, height) => ({ imageAlt: alt, imageUrl: null, image: { url, width, height } })
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const stepsTitle = [{ text: 'Comment créer un questionnaire en ligne gratuit', highlight: false }]
const steps = [
  {
    id: 493,
    title: 'Commencez avec l’IA ou un modèle',
    description_markdown: `Décrivez votre questionnaire, collez des questions que vous avez déjà ou [importez un PDF](${lp('/features/convert-pdf-to-fillable-form/')}) ou une image. L’IA rédige un brouillon avec les types de questions adaptés, comme des échelles de notation pour les opinions et des choix pour les faits. Vous pouvez aussi choisir un modèle ou partir d’une page blanche.`,
    cardImage: strapiImage(
      `${S3}Component_934_f8fc4b4797.png`,
      'Ouvrir l’onglet « Créer avec l’IA » dans Formester',
      682,
      521,
    ),
  },
  {
    id: 491,
    title: 'Modifiez les questions',
    description_markdown: `Reformulez, réordonnez ou supprimez n’importe quelle question. Ajoutez les types oubliés par le brouillon, comme une question de classement ou une grille matricielle. Ensuite, [ajoutez votre logo et choisissez un thème](${lp('/features/branding-kit/')}) pour que le questionnaire soit aux couleurs de votre marque.`,
    cardImage: strapiImage(
      `${S3}a_screenshot_of_formester_s_custom_branding_fa5fdd549d.svg`,
      'Décrire le formulaire',
      682,
      521,
    ),
  },
  {
    id: 498,
    title: 'Prévisualisez et testez',
    description_markdown: `Ouvrez l’aperçu et répondez vous-même, sur un téléphone et sur un ordinateur portable. Indiquez les questions obligatoires. Vous pouvez aussi [limiter le nombre de réponses ou fixer une date de clôture](${lp('/features/form-limiter/')}).`,
    cardImage: strapiImage(`${S3}Component_942_1cfab7e277.png`, 'Ajouter vos questions (facultatif)', 682, 521),
  },
  {
    id: 492,
    title: 'Partagez et lisez les réponses',
    description:
      'Publiez, puis partagez le lien, imprimez le QR code ou intégrez le questionnaire à votre site. Les réponses apparaissent dans votre tableau de bord au fur et à mesure des envois, avec un graphique pour chaque question.',
    cardImage: strapiImage(`${S3}Component_931_6d1d4e253f.png`, 'Personnaliser le formulaire', 682, 521),
  },
]

const freeTitle = [{ text: 'Ce qui est gratuit dans le créateur de questionnaires Formester', highlight: false }]
const freeItems = [
  {
    id: 9001,
    title: 'Questionnaires et réponses illimités',
    icon: 'infinity',
    description:
      'Créez autant de questionnaires que nécessaire et recueillez toutes les réponses que vous recevez. Le nombre de questions par questionnaire n’est pas limité non plus.',
  },
  {
    id: 9002,
    title: 'Une IA qui lit vos fichiers',
    icon: 'scan-text',
    description:
      'Créez 2 questionnaires par jour avec l’IA. Importez un PDF ou une image (PNG, JPG, GIF ou WebP) jusqu’à 10 Mo, et l’IA le transforme en questions.',
  },
  {
    id: 9003,
    title: 'Tous les types de questions',
    icon: 'list-checks',
    description:
      'Échelles de notation, classement, grilles matricielles, choix d’images, import de fichiers et signatures : tout est inclus dans l’offre gratuite.',
  },
  {
    id: 9004,
    title: 'Partage et rapports',
    icon: 'share-2',
    description:
      'Partagez par lien, par QR code ou sur votre site. Consultez un graphique pour chaque question, voyez où les gens abandonnent et téléchargez les réponses dans un fichier CSV.',
  },
  {
    id: 9005,
    title: 'Intégrations',
    icon: 'blocks',
    title_url: lp('/integrations/'),
    description_markdown: `Envoyez les réponses vers une feuille Google Sheets, ainsi que vers [Slack](${lp('/integrations/slack/')}), [Notion](${lp('/integrations/notion/')}), Mailchimp ou Zapier.`,
  },
  {
    id: 9006,
    title: 'Ce qui nécessite une offre payante',
    icon: 'crown',
    description_markdown: `Le saut de pages, les règles ET/OU et le retrait de la marque Formester commencent avec l’[offre Personal](${lp('/pricing/')}). [Voir les réponses inachevées](${lp('/features/partial-submissions/')}) et l’export PDF font partie de l’offre Business.`,
  },
]

const designTitle = [{ text: 'Logique, design et partage', highlight: false }]
// The icons are decorative, so the alt text falls back to each card's title.
const designItems = [
  {
    id: 9101,
    title: 'Une logique pour masquer des questions',
    description_markdown: `[Affichez ou masquez des questions](${lp('/features/conditional-logic/')}) selon les réponses précédentes, pour que chacun ne voie que ce qui le concerne. C’est inclus dans l’offre Free. L’offre Personal ajoute le saut de pages et les règles ET/OU, et vous pouvez alors aussi demander à l’IA d’ajouter les règles pour vous.`,
    cardImage: strapiImage(`${S3}flexible_289850105c.svg`, '', 69, 69),
  },
  {
    id: 9102,
    title: 'Votre marque, quelle que soit l’offre',
    description:
      'Ajoutez votre logo et choisissez un thème. Affichez une question à la fois avec les questionnaires en mode carte, faciles à remplir sur téléphone. Le retrait de la marque Formester commence avec l’offre Personal.',
    cardImage: strapiImage(`${S3}legal_document_signatures_3d7c2e2658.svg`, '', 69, 69),
  },
  {
    id: 9103,
    title: 'Diffusez-le là où sont les gens',
    description_markdown: `Partagez un lien, [imprimez un QR code](${lp('/features/qr-code-generator/')}) pour une salle ou un flyer, ou [intégrez le questionnaire](${lp('/features/embed-forms/')}) à votre site. Clôturez-le à une date donnée ou après un nombre de réponses défini.`,
    cardImage: strapiImage(`${S3}connected_cefd076a47.svg`, '', 69, 69),
  },
]

const answersTitle = [{ text: 'Consultez et exploitez les réponses', highlight: false }]
const answersItems = [
  {
    id: 9201,
    title: 'Un graphique pour chaque question',
    description_markdown: `Chaque question a [son propre graphique](${lp('/features/form-analytics/')}) : vous voyez d’un coup d’œil comment les gens ont répondu. Les données d’abandon montrent la question où les gens s’arrêtent.`,
    cardImage: strapiImage(`${S3}robust_analytics_cd40e12719.svg`, '', 69, 68),
  },
  {
    id: 9202,
    title: 'Téléchargez ou synchronisez les réponses',
    description_markdown: `Téléchargez toutes les réponses dans un fichier CSV pour Excel, SPSS ou R. Ou envoyez les nouvelles réponses vers [Google Sheets](${lp('/integrations/google-sheets/')}) dès qu’elles arrivent.`,
    cardImage: strapiImage(`${S3}integrations_f083da9aaf.svg`, '', 69, 69),
  },
  {
    id: 9203,
    title: 'Agissez sur chaque réponse',
    description_markdown: `[Recevez un e-mail à chaque envoi](${lp('/features/email-notification-for-form-submission/')}), publiez les réponses dans Slack ou [lancez un workflow](${lp('/features/workflows/')}). [Zapier](${lp('/integrations/zapier/')}) et les webhooks relient Formester à des milliers d’autres applications.`,
    cardImage: strapiImage(`${S3}payment_processing_3f1b353410.svg`, '', 68, 68),
  },
]

const questionTypes = [
  {
    icon: IconChartColumns,
    color: 'blue',
    title: 'Échelle de notation',
    desc: 'Utilisez-la pour mesurer à quel point quelqu’un est d’accord ou satisfait. Une échelle en 5 points est facile à remplir. Gardez des libellés équilibrés, avec autant de points positifs que négatifs.',
  },
  {
    icon: IconSquareCheck,
    color: 'green',
    title: 'Choix unique et choix multiple',
    desc: 'Utilisez-les pour les faits et les catégories fixes, comme la tranche d’âge ou les fonctionnalités utilisées. On y répond vite et ils se prêtent bien aux graphiques. Sur téléphone, gardez une liste courte.',
  },
  {
    icon: IconPen,
    color: 'orange',
    title: 'Texte libre',
    desc: 'Utilisez-le quand vous voulez des réponses formulées par les gens eux-mêmes, ou quand vous ne connaissez pas encore les options. Chaque question ouverte demande un effort, alors limitez-vous à quelques-unes par questionnaire.',
  },
  {
    icon: IconListDots,
    color: 'violet',
    title: 'Classement',
    desc: 'Utilisez-le quand vous devez savoir ce qui compte le plus parmi plusieurs options. Les gens font glisser les options pour les mettre dans l’ordre, alors limitez la liste à cinq environ.',
  },
]

// desc is Markdown, so the cards can link inside the text.
const teams = [
  {
    icon: IconBeaker,
    title: 'Chargés d’études de marché',
    desc: 'Notoriété de marque, tests de concept produit et études de segments clients. Utilisez des échelles de notation et des grilles matricielles, puis téléchargez les réponses dans un fichier CSV.',
    cta: 'Modèle d’étude de marché',
    path: '/templates/market-research-survey-701/',
  },
  {
    icon: IconUsersDuo,
    title: 'RH et gestion des talents',
    desc: 'Baromètres d’engagement, points d’étape pendant l’intégration, entretiens de départ et retours sur les formations. Consultez les résultats de chaque question au fil des réponses.',
    cta: 'Modèle d’engagement',
    path: '/templates/employee-engagement-survey-template-17645/',
  },
  {
    icon: IconMessageSquare,
    title: 'Succès client',
    desc: `[NPS (en anglais)](${lp('/blog/how-to-make-a-net-promoter-score-survey/')}), CSAT et suivi après un ticket de support. Envoyez un e-mail aux clients satisfaits et un autre aux mécontents, selon leur note.`,
    cta: 'Modèle CSAT',
    path: '/templates/customer-satisfaction-survey-696/',
  },
  {
    icon: IconTarget,
    title: 'Marketing et génération de leads',
    desc: `Questionnaires de qualification des leads et de préférences de contenu. Ajoutez un [score calculé](${lp('/features/calculating-fields/')}) pour classer vos leads, et envoyez les réponses vers [Mailchimp](${lp('/integrations/mailchimp/')}) ou votre CRM.`,
    cta: 'Modèles de génération de leads',
    path: '/templates/categories/lead-generation/',
  },
  {
    icon: IconCalendarBlank,
    title: 'Équipes événementiel et opérations',
    desc: 'Questions avant l’événement, retours sur les sessions et sondages après l’événement. Imprimez un QR code pour que les participants répondent sur leur téléphone, sur place.',
    cta: 'Modèle de retour sur un événement',
    path: '/templates/event-feedback-survey-698/',
  },
  {
    icon: IconMortarboard,
    title: 'Chercheurs et étudiants',
    desc: 'Questionnaires pour les cours, enquêtes de terrain pour un mémoire ou une thèse et retours sur les cours. L’offre gratuite n’a pas de limite de réponses, et les réponses se téléchargent en CSV pour SPSS ou R.',
    cta: 'Modèles d’évaluation',
    path: '/templates/categories/analysis-and-assessment/',
  },
]

const templatesTitle = [{ text: 'Modèles de questionnaire gratuits', highlight: false }]
const templatesButton = { link: lp('/templates/categories/survey-forms/'), text: 'Plus de modèles' }
const templates = [
  { text: 'client-onboarding-questionnaire' },
  { text: 'interview-questionnaire-form-31420' },
  { text: 'medical-questionnaire-25366' },
]

const testimonialsHeading = [{ text: 'Ce que disent les clients de Formester', highlight: false }]
// Translated from the English reviews on pages/questionnaire-maker.vue; the section says so.
// Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester est très facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour nos appels à communications, l’inscription de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'Le créateur de formulaires IA de Formester offre de nombreuses options de personnalisation. Il est très facile de générer des formulaires en ligne. Les formulaires générés sont aussi très simples à utiliser, sur mobile comme sur ordinateur. On peut aussi créer nos propres thèmes. L’import de fichiers est possible dans les sondages. J’adore la simplicité avec laquelle je crée des formulaires en quelques minutes, sans aucune connaissance en code. L’interface est très attrayante et facile à utiliser. Aucune expérience préalable n’est nécessaire.',
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'J’ai testé environ 4 outils de quiz pour notre tunnel de génération de leads avant celui-ci, et franchement, c’est le seul que je n’ai pas fini par détester. L’IA a fait l’essentiel du travail et la personnalisation fonctionne vraiment.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Très intuitif, et les sondages ont un rendu vraiment professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et ils l’ont livrée en quelques heures. Un support remarquable, bien meilleur que celui de Jotform.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore le logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
  },
]

const compareRows = [
  {
    label: 'Ce que c’est',
    questionnaire: 'La liste des questions.',
    survey: 'L’étude complète : qui vous interrogez, combien de personnes, et ce que montrent les réponses.',
    form: 'Une page qui recueille des informations pour une tâche précise.',
  },
  {
    label: 'Sert à',
    questionnaire: 'Connaître les opinions, les habitudes et la situation des gens.',
    survey: 'Tirer des conclusions sur un groupe plus large.',
    form: 'Inscriptions, réservations, candidatures et paiements.',
  },
]

const faqList = [
  {
    header: 'Comment créer mon propre questionnaire en ligne gratuitement ?',
    body: 'Tapez ce que vous voulez demander dans le champ en haut de cette page, ou ajoutez un PDF ou une image des questions que vous avez déjà. L’IA crée un brouillon que vous pouvez modifier, ou vous pouvez partir d’un modèle. L’offre gratuite de Formester inclut des questionnaires et des réponses illimités, sans carte bancaire. Quand c’est prêt, partagez-le par lien, par QR code ou sur votre site.',
  },
  {
    header: 'Un générateur de questionnaire IA peut-il créer un questionnaire à partir de mon sujet ou d’un PDF ?',
    body: 'Oui. Décrivez le sujet et le public qui répondra, et le générateur de questionnaire IA de Formester rédige les questions et choisit un type pour chacune. Vous pouvez aussi importer un PDF ou une photo d’un questionnaire papier, et l’IA le transforme en questionnaire en ligne. Relisez le brouillon et modifiez-le avant de le partager.',
  },
  {
    header: 'ChatGPT peut-il créer un sondage ?',
    body: 'ChatGPT peut rédiger des questions de sondage sous forme de texte, mais il ne peut pas les mettre en ligne ni recueillir les réponses. Collez ces questions dans le champ IA de Formester, et il les transforme en questionnaire que les gens peuvent remplir.',
  },
  {
    header: 'Quelle application utiliser pour créer un questionnaire ?',
    body: 'Vous pouvez utiliser Formester dans votre navigateur, sans rien installer. Les gens peuvent répondre sur n’importe quel téléphone ou ordinateur. D’autres créateurs de formulaires en ligne conviennent aussi, comme Google Forms ou Typeform.',
  },
  {
    header: 'Formester permet-il de sauter des questions selon les réponses ?',
    body: 'Oui. Avec toutes les offres, des règles affichent ou masquent des questions selon les réponses précédentes, pour que chacun ne voie que ce qui le concerne. Le saut de pages entières commence avec l’offre Personal.',
  },
  {
    header: 'Quelle est la différence entre un questionnaire et un sondage ?',
    body: 'Le questionnaire est la liste des questions. Le sondage est l’étude complète qui l’utilise : qui vous interrogez, combien de personnes, et ce que montrent les réponses. Un formulaire d’antécédents médicaux est un questionnaire, et une étude qui le fait remplir à 400 patients est un sondage.',
  },
  {
    header: 'Mes données servent-elles à entraîner une IA ?',
    body: 'Non. Notre Data Processing Addendum (DPA) indique que nous n’utilisons pas vos questions ni vos réponses pour entraîner des modèles d’IA, diffuser des publicités ou faire du marketing.',
  },
]

// Only the first button renders; without a link it opens the French sign-up.
const cta = {
  title: [{ text: 'Créez votre questionnaire gratuit' }],
  description:
    'L’offre gratuite inclut des questionnaires et des réponses illimités, tous les types de questions et le créateur IA. Sans carte bancaire.',
  buttons: [{ text: 'Commencer gratuitement' }],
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
        'créer un questionnaire en ligne gratuit, créer un questionnaire, questionnaire en ligne, questionnaire ia, créateur de questionnaire, échelle de likert, créer un formulaire en ligne',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo de Formester' },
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
      inLanguage: 'fr',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
        { '@type': 'ListItem', position: 2, name: 'Créer un questionnaire', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Créateur de questionnaires Formester',
      inLanguage: 'fr',
      description:
        'Créateur de questionnaires en ligne avec IA, modèles et rapports de réponses. L’offre Free inclut des questionnaires illimités, des réponses illimitées, tous les types de questions et la logique de base. La logique avancée commence avec l’offre Personal.',
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/fr/tarifs/',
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
      inLanguage: 'fr',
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
