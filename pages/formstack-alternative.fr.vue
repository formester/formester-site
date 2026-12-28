<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Formulaires et réponses illimités sur toutes les offres · Documents PDF avec Business, à partir de 45 $/mois"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#eff8ff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Plus de ${TEAM_COUNT} équipes nous font confiance dans le monde`"
      showTrustBadges
      class="page-component-item"
    />

    <section id="pricing" class="fsa-pricing page-component-item">
      <div class="fsa-pricing__inner">
        <SectionHeader eyebrow="Tarifs" :title="pricingTitle" :description="pricingDescription" />
        <table class="fsa-table">
          <thead>
            <tr>
              <th scope="col"><span class="fsa-sr">Détail de l’offre</span></th>
              <th v-for="col in pricingCols" :key="col.key" scope="col" :class="{ 'fsa-us': col.us }">
                <span class="fsa-brand">{{ col.brand }}</span>
                {{ col.plan }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in pricingRows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td
                v-for="(col, i) in pricingCols"
                :key="col.key"
                :data-label="`${col.brand} ${col.plan}`"
                :class="{ 'fsa-us': col.us }"
              >
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
        <p class="fsa-pricing__note">
          Passer de Formstack Suite à Formester Business fait économiser 2 460 $ par an au tarif catalogue (3 000 $
          contre 540 $, facturés à l’année). Consultez les
          <NuxtLink :to="lp('/pricing/')">tarifs de Formester</NuxtLink>
          pour connaître les offres en vigueur. Tous les prix sont en dollars américains (USD).
        </p>
      </div>
    </section>

    <CardGrid
      id="why-switch"
      eyebrow="Pourquoi changer"
      description="Là où les limites des offres Formstack s’écartent le plus de celles de Formester."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="whyTitle"
      :cards="whyCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="documents"
      eyebrow="Documents"
      :title="docsTitle"
      :description="docsDescription"
      :rows="docsRows"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Formstack Documents et Formester"
      description="Ce qu’il faut pour remplir un PDF à partir de chaque envoi de formulaire sur chaque plateforme."
      colUs="Formester"
      colThem="Formstack Documents"
      background="var(--gray-25, #fcfcfd)"
      :title="docsCompareTitle"
      :rows="docsCompareRows"
      class="page-component-item"
    />

    <CardGrid
      id="features"
      eyebrow="Fonctionnalités"
      description="Les fonctionnalités de formulaire que les équipes utilisent chaque jour, avec l’offre Formester qui inclut chacune."
      columns="3"
      :title="featuresTitle"
      :cards="featureCards"
      class="page-component-item"
    />

    <StickyStepsSection
      id="switch"
      badge="Migration"
      heading="Transférez vos formulaires Formstack en quelques minutes"
      description="Inutile de reconstruire vos formulaires à la main. Formester les lit depuis Formstack et recrée les questions, les pages et la logique."
      :buttons="switchButtons"
      :steps="switchSteps"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Comparatifs associés"
      description="Vous comparez encore ? Ces guides couvrent Formstack et ses concurrents."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="relatedTitle"
      :cards="relatedCards"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Gratuit pour commencer"
      heading="Transférez gratuitement vos formulaires Formstack"
      description="Importez un formulaire depuis Formstack, vérifiez-le, puis partagez le nouveau lien. Ajoutez les documents PDF quand vous en avez besoin."
      :buttons="ctaButtons"
      trustText="Documents PDF avec Business, à partir de 45 $/mois en facturation annuelle"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const PAGE_URL = 'https://formester.com/fr/alternative-formstack/'
const META_TITLE = 'Alternative Formstack : formulaires et PDF | Formester'
const META_DESCRIPTION =
  'Alternative Formstack : formulaires, approbations et PDF remplis automatiquement. Gratuit au départ ; Business à 45 $/mois contre 250 $ pour Formstack Suite.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/937a2e6fd77f88bf_formstack-alternative-og.jpg'

// Real product screenshots, injected as raw HTML so they carry width/height and lazy loading.
const shot = (src, w, h, alt, eager = false) =>
  `<img src='${src}' alt='${alt}' width='${w}' height='${h}' ${
    eager ? "loading='eager' fetchpriority='high'" : "loading='lazy'"
  } class='fsa-shot' />`

const heroMockupHtml = `<div class='fsa-hero-shot'>${shot(
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  1280,
  980,
  'Éditeur PDF de Formester avec des champs de formulaire placés sur un modèle de contrat',
  true,
)}</div>`

const heroBadge = { text: 'Alternative Formstack', tag: '', link: null }
const heroTitle = [
  { text: 'L’alternative Formstack avec ', highlight: false, color: '#475467', bold: false },
  { text: 'formulaires, approbations et documents PDF', highlight: true, color: '#475467', bold: false },
  { text: ' dans une seule offre', highlight: false, color: '#475467', bold: false },
]
const heroDescription =
  'Formstack n’a pas d’offre gratuite. Son offre Forms démarre à 83 $/mois pour un utilisateur, et les documents et les approbations demandent Suite à 250 $/mois. Formester est gratuit avec formulaires et réponses illimités, et Business (45 $/mois, 25 membres d’équipe) ajoute les PDF remplis automatiquement.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true },
  { link: '#switch', text: 'Importer vos formulaires Formstack', type: 'Secondary', showArrow: false },
]

// Section: pricing. A one-off four-column table, so it is written inline rather than as a component.
const pricingTitle = [
  { text: 'Formstack et Formester : ', highlight: false, color: '#475467', bold: false },
  { text: 'les tarifs', highlight: true, color: '#475467', bold: false },
]
const pricingDescription =
  'Formstack vend deux offres en libre-service, et seule Suite inclut les documents et le circuit d’approbation.'
const pricingCols = [
  { key: 'fs-forms', brand: 'Formstack', plan: 'Forms' },
  { key: 'fs-suite', brand: 'Formstack', plan: 'Suite' },
  { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
  { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
]
const pricingRows = [
  {
    label: 'Prix par mois, facturé à l’année (au mois)',
    values: ['83 $ (99 $)', '250 $ (299 $)', '0 $', '45 $ (49 $)'],
  },
  { label: 'Utilisateurs pouvant créer des formulaires', values: ['1', '3', '1', '25 membres d’équipe'] },
  { label: 'Formulaires', values: ['25', '100', 'Illimités', 'Illimités'] },
  {
    label: 'Envois',
    values: ['1 000 par formulaire', '5 000 par formulaire', 'Illimités', 'Illimités'],
  },
  { label: 'Stockage de fichiers', values: ['2 Go', '10 Go', '100 Mo', '50 Go'] },
  {
    label: 'Circuit d’approbation',
    values: ['Non inclus', 'Inclus', 'Workflows, 100 exécutions/mois', 'Workflows, 10 000 exécutions/mois'],
  },
  {
    label: 'Documents générés à partir des envois',
    values: ['Non inclus', '250 envois/mois', 'Non inclus', 'Éditeur PDF, sans plafond mensuel'],
  },
  {
    label: 'Offre gratuite ou essai',
    values: ['Essai de 14 jours', 'Pas d’essai gratuit', 'Gratuit pour toujours', 'Passage depuis Free'],
  },
]

// Section: why teams switch. Each card links to the page that proves it.
const whyTitle = [
  { text: 'Pourquoi les équipes ', highlight: false, color: '#475467', bold: false },
  { text: 'quittent Formstack', highlight: true, color: '#475467', bold: false },
]
const whyCards = [
  {
    tag: 'Toutes les offres',
    tagColor: 'violet',
    title: 'Aucun plafond de formulaires ni de réponses',
    body: 'Formstack Forms autorise 25 formulaires et 1 000 envois par formulaire. Toutes les offres Formester, y compris Free, ont des formulaires et des réponses illimités.',
    link: lp('/pricing/'),
    linkText: 'Comparer les offres Formester',
  },
  {
    tag: 'Offre Business',
    tagColor: 'blue',
    title: 'De la place pour toute l’équipe',
    body: 'Business inclut 25 membres d’équipe, contre 1 créateur avec Formstack Forms et 3 avec Suite. Vos collègues peuvent modifier le même formulaire en même temps.',
    link: lp('/features/collaborative-forms/'),
    linkText: 'Collaboration en temps réel (en anglais)',
  },
  {
    tag: 'Offre Business',
    tagColor: 'green',
    title: 'Des documents sans le prix de Suite',
    body: 'Formstack range la génération de documents dans Suite, à 250 $/mois. Dans Formester, elle fait partie de Business à 45 $/mois, intégrée à chaque formulaire.',
    link: '#documents',
    linkText: 'Voir comment fonctionnent les documents',
  },
  {
    tag: 'Toutes les offres',
    tagColor: 'amber',
    title: 'Approbations et automatisations intégrées',
    body: 'Les workflows envoient un envoi aux approbateurs par e-mail et suivent un chemin différent selon chaque réponse. L’offre Free inclut 100 exécutions de workflow par mois.',
    link: lp('/features/workflows/'),
    linkText: 'Découvrir les workflows (en anglais)',
  },
]

// Section: documents.
const docsTitle = [
  { text: 'Une alternative à Formstack Documents ', highlight: false, color: '#475467', bold: false },
  { text: 'qui vit dans vos formulaires', highlight: true, color: '#475467', bold: false },
]
const docsDescription =
  'Formstack Documents (anciennement WebMerge) est fourni avec l’offre Suite à 250 $/mois, dans la limite de 250 envois de documents par mois. Dans Formester, chaque formulaire a son propre éditeur PDF : vous créez le formulaire et le document qu’il remplit au même endroit. Il fait partie de l’offre Business, à 45 $/mois facturés à l’année.'
const docsRows = [
  {
    kicker: 'Conception',
    title: 'Partez d’une page vierge, de votre PDF ou de l’IA',
    body: 'Ouvrez l’éditeur PDF sur votre formulaire et choisissez comment commencer. Importez comme base le contrat ou le papier à en-tête que vous utilisez déjà, ou décrivez le document et l’IA propose une première version liée à vos champs.',
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/f810e3fb01516ce9_pdf-editor-start-options.webp',
      1280,
      545,
      'Options de départ de l’éditeur PDF : partir de zéro, importer un PDF ou créer avec l’IA',
    ),
    link: lp('/features/document-generation/'),
    linkText: 'Générer des documents automatiquement à partir des envois (en anglais)',
  },
  {
    kicker: 'Remplissage',
    title: 'Les réponses et les signatures remplissent le PDF',
    body: 'Déposez les champs du formulaire sur la page, là où chaque réponse doit apparaître. Les champs répétables et les grilles matricielles s’impriment sous forme de tableaux, et une signature dessinée dans le formulaire apparaît dans son encadré de signature.',
    bullets: [
      { text: 'Numéro et date d’envoi sur chaque document' },
      { text: 'A4, A5 ou Letter, avec un choix de polices et une image d’arrière-plan' },
      { text: 'Aperçu avec un vrai envoi avant l’expédition' },
    ],
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp',
      1440,
      755,
      'Un contrat PDF vierge à côté du même PDF rempli avec les réponses d’un client et sa signature dessinée',
    ),
    link: lp('/contract-generator/'),
    linkText: 'Essayer le générateur de contrat',
  },
  {
    kicker: 'Envoi',
    title: 'Le PDF part tout seul',
    body: 'Choisissez Connected PDF partout où Formester envoie un envoi de formulaire. Le PDF est joint à votre notification ou à la réponse automatique du répondant, proposé sur la page de remerciement, enregistré dans Google Drive, ou envoyé sous forme de lien dans un webhook ou une étape de workflow. Vous pouvez aussi en télécharger plusieurs à la fois depuis Résultats.',
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/bd22d89e9868cf36_pdf-connected-template.webp',
      800,
      641,
      'PDF de synthèse d’un dossier client généré à partir d’un envoi de formulaire Formester',
    ),
    link: lp('/features/form-to-pdf/'),
    linkText: 'Transformer n’importe quel formulaire en PDF (en anglais)',
  },
]

const docsCompareTitle = [
  { text: 'Formulaires et documents, ', highlight: false, color: '#475467', bold: false },
  { text: 'une seule offre', highlight: true, color: '#475467', bold: false },
]
const docsCompareRows = [
  {
    feature: 'Offre nécessaire',
    us: 'Business, 45 $/mois facturés à l’année, 25 membres d’équipe',
    them: 'Suite, 250 $/mois facturés à l’année, 3 utilisateurs créateurs',
  },
  {
    feature: 'Où se trouve le modèle',
    us: 'Un onglet Éditeur PDF sur chaque formulaire',
    them: 'Formstack Documents, un produit distinct dans Suite',
  },
  { feature: 'Documents par mois', us: 'Aucun plafond mensuel', them: '250 envois avec Suite' },
]

// Section: features.
const featuresTitle = [
  { text: 'Les fonctionnalités de formulaire que vous utilisez, ', highlight: false, color: '#475467', bold: false },
  { text: 'et l’offre qui les inclut', highlight: true, color: '#475467', bold: false },
]
const featureCards = [
  {
    tag: 'Offre Free',
    tagColor: 'violet',
    title: 'Logique conditionnelle',
    body: 'Affichez ou masquez des questions selon les réponses précédentes. Le saut de pages et les règles ET/OU sont dans l’offre Personal.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Logique conditionnelle',
  },
  {
    tag: 'Offre Free',
    tagColor: 'violet',
    title: 'Paiements',
    body: 'Encaissez des paiements avec Stripe, PayPal ou Authorize.Net directement dans le formulaire.',
    link: lp('/features/online-payments/'),
    linkText: 'Paiements en ligne',
  },
  {
    tag: 'Offre Free',
    tagColor: 'violet',
    title: 'Champ de signature',
    body: 'Les répondants dessinent leur signature sur n’importe quel appareil.',
    link: lp('/features/electronic-signature/'),
    linkText: 'Signature électronique',
  },
  {
    tag: 'Offre Business',
    tagColor: 'green',
    title: 'Enregistrer et reprendre',
    body: 'Les répondants enregistrent un long formulaire et le terminent plus tard.',
    link: lp('/features/save-and-continue/'),
    linkText: 'Enregistrer et continuer',
  },
  {
    tag: 'Offre Business',
    tagColor: 'green',
    title: 'Envois partiels',
    body: 'Voyez ce que les gens ont saisi avant de quitter le formulaire.',
    link: lp('/features/partial-submissions/'),
    linkText: 'Envois partiels (en anglais)',
  },
  {
    tag: 'Offre Business',
    tagColor: 'green',
    title: 'Traductions de formulaire',
    body: 'Proposez un même formulaire en plusieurs langues.',
    link: lp('/features/multi-language-form-translations/'),
    linkText: 'Formulaires multilingues (en anglais)',
  },
  {
    tag: 'Offre Free',
    tagColor: 'violet',
    title: 'Formulaires hors ligne',
    body: 'Collectez des réponses sans connexion et synchronisez-les plus tard.',
    link: lp('/features/offline-forms/'),
    linkText: 'Formulaires hors ligne',
  },
  {
    tag: 'Offre Free',
    tagColor: 'violet',
    title: 'Champs préremplis',
    body: 'Renseignez les réponses connues depuis le lien, pour que les gens tapent moins.',
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Champs préremplis (en anglais)',
  },
  {
    tag: 'Offre Free',
    tagColor: 'violet',
    title: 'Créateur de formulaire IA',
    body: 'Décrivez un formulaire et obtenez un brouillon fonctionnel à modifier.',
    link: lp('/ai-form-generator/'),
    linkText: 'Générateur de formulaire IA',
  },
]

// Section: switch.
const switchButtons = [{ link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true }]
const uiChip = (text) => `<span class='fsa-ui-chip'>${text}</span>`
const switchSteps = [
  {
    title: 'Choisissez Importer depuis Formstack',
    description:
      'Dans Formester, créez un formulaire, choisissez Importer un formulaire, puis sélectionnez Importer depuis Formstack.',
    rawHtml: uiChip('Importer un formulaire') + uiChip('Importer depuis Formstack'),
  },
  {
    title: 'Collez le lien du formulaire et votre jeton',
    description:
      'Collez le lien du formulaire Formstack et un jeton d’accès personnel Formstack, puis cliquez sur Générer le formulaire. Le jeton sert uniquement à l’import et n’est pas conservé.',
    rawHtml: uiChip('Jeton d’accès personnel Formstack') + uiChip('Générer le formulaire'),
  },
  {
    title: 'Vérifiez le formulaire, puis ajoutez les documents',
    description:
      'Les questions, les sauts de page et la logique conditionnelle sont repris, y compris les champs de signature, de notation, de grille matricielle et d’import de fichiers. Ajoutez un modèle PDF ou un workflow, puis partagez le nouveau lien.',
  },
]

const testimonialsHeading = [
  { text: 'Ce que disent les équipes ', highlight: false, color: '#475467', bold: false },
  { text: 'sur G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment: 'Les options PDF et e-mail sont solides et faciles à utiliser. Le support est incomparable !',
  },
  {
    id: 2,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Leur support est excellent. Ils répondent vite à toutes les questions et aident aussi pour les questions techniques et le dépannage.',
  },
  {
    id: 3,
    name: 'Verified user in Hospital & Health Care',
    position: 'Small business (G2 review)',
    comment:
      'Avoir un seul endroit pour créer différents types de formulaires et collecter les réponses facilite cette partie de mon travail.',
  },
]

const relatedTitle = [{ text: 'Autres comparatifs', highlight: false, color: '#475467', bold: false }]
const relatedCards = [
  {
    title: 'Jotform vs Formstack',
    body: 'Les deux outils côte à côte, avec Formester comme troisième option.',
    link: lp('/jotform-vs-formstack/'),
    linkText: 'Lire le comparatif (en anglais)',
  },
  {
    title: 'Les meilleures alternatives à Formstack',
    body: 'Les alternatives à Formstack comparées sur le prix et les fonctionnalités.',
    link: lp('/blog/best-formstack-alternatives/'),
    linkText: 'Voir la liste (en anglais)',
  },
  {
    title: 'Alternative à Cognito Forms',
    body: 'Comment Formester se compare à Cognito Forms.',
    link: lp('/cognito-forms-alternative/'),
    linkText: 'Comparer (en anglais)',
  },
  {
    title: 'Alternative Jotform',
    body: 'Comment Formester se compare à Jotform.',
    link: lp('/jotform-alternative/'),
    linkText: 'Comparer',
  },
]

const faqTitle = [{ text: 'Questions fréquentes', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Formstack est-il payant ? Existe-t-il une offre gratuite ?',
    body: 'Oui, Formstack est payant et n’a pas d’offre gratuite. Il propose un essai gratuit de 14 jours de Formstack Forms. Forms coûte 83 $ par mois en facturation annuelle (99 $ au mois), et Suite coûte 250 $ par mois en facturation annuelle (299 $ au mois).',
  },
  {
    id: 2,
    header: 'Comment s’appelle Formstack aujourd’hui ? Formstack, est-ce Intellistack ?',
    body: 'L’entreprise derrière Formstack a pris le nom d’Intellistack en juin 2025. Ses produits sont toujours vendus sous le nom Formstack, notamment Formstack Forms, Formstack Documents et Formstack Sign.',
  },
  {
    id: 3,
    header: 'Quelle est la meilleure alternative à Formstack ?',
    body: 'Cela dépend de l’usage que vous faites de Formstack. Si vous avez besoin de formulaires, d’approbations et de documents PDF remplis automatiquement dans une seule offre, Formester couvre les trois, et son offre Business coûte 45 $ par mois en facturation annuelle, contre 250 $ pour Formstack Suite.',
  },
  {
    id: 4,
    header: 'Existe-t-il une alternative gratuite à Formstack ?',
    body: 'Oui. L’offre Free de Formester inclut des formulaires et des réponses illimités, les paiements avec Stripe, PayPal et Authorize.Net, un champ de signature, le créateur de formulaire IA et 100 exécutions de workflow par mois. Les documents PDF sont dans l’offre Business.',
  },
  {
    id: 5,
    header: 'Quelle est une bonne alternative à Formstack Documents (WebMerge) ?',
    body: 'L’éditeur PDF de Formester. Vous concevez le document sur une page vierge, sur votre propre PDF ou avec l’IA, puis vous y placez des champs du formulaire. Chaque envoi le remplit, et le PDF est envoyé par e-mail, proposé en téléchargement, enregistré dans Google Drive ou envoyé par webhook. Il fait partie de l’offre Business, à 45 $ par mois en facturation annuelle.',
  },
  {
    id: 6,
    header: 'Puis-je transférer mes formulaires de Formstack vers Formester ?',
    body: 'Oui. Créez un formulaire, choisissez Importer un formulaire, puis Importer depuis Formstack, et collez le lien du formulaire avec un jeton d’accès personnel Formstack. Les questions, les sauts de page et la logique conditionnelle sont repris.',
  },
  {
    id: 7,
    header: 'Formester gère-t-il les approbations comme Formstack ?',
    body: 'Oui. Les workflows comprennent une étape d’approbation qui envoie un e-mail à chaque approbateur depuis votre propre compte de messagerie, et chaque issue peut mener à une étape suivante différente. Les workflows sont disponibles sur toutes les offres : Free inclut 100 exécutions par mois et Business en inclut 10 000.',
  },
  {
    id: 8,
    header: 'Quel est le meilleur choix, Formstack ou Google Forms ?',
    body: 'Google Forms est gratuit, mais il n’a ni paiements, ni approbations, ni documents PDF. Formstack les propose, mais toutes ses offres sont payantes, et les documents et les approbations demandent Suite. Formester est gratuit pour commencer, avec les paiements dans l’offre Free et les documents PDF dans Business.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Voir les tarifs', type: 'White', showArrow: false },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    {
      name: 'keywords',
      content:
        'alternative formstack, concurrents formstack, alternative formstack documents, alternative webmerge, formstack gratuit',
    },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    {
      property: 'og:image:alt',
      content: 'Un contrat PDF avant et après le remplissage par un envoi de formulaire Formester',
    },
    { property: 'article:modified_time', content: '2026-10-15' },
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
    name: 'Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: [
      { '@type': 'Offer', name: 'Free', price: '0', priceCurrency: 'USD' },
      { '@type': 'Offer', name: 'Business, facturation annuelle', price: '45', priceCurrency: 'USD' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
      { '@type': 'ListItem', position: 2, name: 'Alternative Formstack', item: PAGE_URL },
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

<style src="../assets/css/pages/formstack-alternative.global.css"></style>

<style scoped src="../assets/css/pages/formstack-alternative.css"></style>
