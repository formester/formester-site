<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Sans carte bancaire · Documents PDF avec Business, à partir de 45 $/mois en facturation annuelle"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#eff8ff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Plus de ${USER_COUNT} utilisateurs dans le monde nous font confiance`"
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
          contre 540 $, facturés à l’année). Formester Personal, à 12 $ par mois en facturation annuelle, retire notre
          marque et ajoute la logique avancée. Consultez les
          <NuxtLink :to="lp('/pricing/')">tarifs de Formester</NuxtLink>. Tous les prix sont en dollars américains
          (USD).
        </p>
      </div>
    </section>

    <CardGrid
      id="why-switch"
      eyebrow="Pourquoi changer"
      description="Formstack limite les formulaires, les envois et les utilisateurs dans chaque offre. Formester limite beaucoup moins."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="whyTitle"
      :cards="whyCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="approvals"
      eyebrow="Approbations"
      :title="approvalsTitle"
      :description="approvalsDescription"
      :rows="approvalRows"
      class="page-component-item"
    />

    <AlternatingRows
      id="documents"
      eyebrow="Documents"
      background="var(--gray-25, #fcfcfd)"
      :title="docsTitle"
      :description="docsDescription"
      :rows="docsRows"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Outils de documents"
      description="Choisissez Docupilot si vous avez seulement besoin de documents. Choisissez Formester s’il vous faut le formulaire et le PDF ensemble."
      colUs="Formester"
      colThem="Formstack Documents"
      colThem2="Docupilot"
      :title="docsCompareTitle"
      :rows="docsCompareRows"
      class="page-component-item"
    />

    <CardGrid
      id="move-documents"
      eyebrow="Transférer vos documents"
      description="Formester n’importe pas les modèles Formstack Documents. Vous importez chaque document en PDF, puis vous y placez les champs de votre formulaire. L’éditeur PDF fait partie de Formester Business, à 45 $ par mois en facturation annuelle."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="moveDocsTitle"
      :cards="moveDocsCards"
      class="page-component-item"
    />

    <JotformAlternativeComparisonTable v-bind="featureComparison" class="page-component-item" />

    <CardGrid
      id="integrations"
      eyebrow="Intégrations"
      description="Vos formulaires alimentent sans doute déjà une feuille de calcul, un canal de discussion ou un CRM. Connectez les mêmes outils à Formester avant de quitter Formstack."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="integrationsTitle"
      :cards="integrationCards"
      class="page-component-item"
    />

    <JotformAlternativePickGuide v-bind="pickGuide" class="page-component-item" />

    <JotformAlternativeMoveSteps id="switch" v-bind="moveSteps" class="page-component-item" />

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
      heading="Essayez Formester avant de renouveler Formstack"
      description="Importez un de vos formulaires Formstack et envoyez une réponse de test. Pas besoin de carte bancaire."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.fr'
import { ACCENTS } from '@/constants/workflow-steps'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconFileCheck from '@/components/icons/IconFileCheck.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconListChecks from '@/components/icons/IconListChecks.vue'
import IconUsersPlus from '@/components/icons/IconUsersPlus.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const FORMSTACK_IMPORT_URL = 'https://app.formester.com/forms/create/import/formstack?locale=fr'
const PAGE_URL = 'https://formester.com/fr/alternative-formstack/'
const META_TITLE = 'Alternative Formstack gratuite : formulaires, PDF | Formester'
const META_DESCRIPTION =
  'Alternative Formstack gratuite avec formulaires illimités et approbations. PDF remplis automatiquement à 45 $/mois, contre 250 $/mois pour Formstack Suite.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/937a2e6fd77f88bf_formstack-alternative-og.jpg'

// Formstack figures: formstack.com/pricing, checked 29 Dec 2026.
// Docupilot figures: docupilot.com/pricing, checked 29 Dec 2026.
// Formester figures: constants/plan.js (formester.com/pricing). Workflow run quotas per plan:
// formester-app db/migrate/20260831090000_add_workflow_plan_gating.rb (Free 100, Personal 1,000, Business 10,000).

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
  { text: 'L’alternative Formstack gratuite avec ', highlight: false, color: '#475467', bold: false },
  { text: 'formulaires et approbations', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Commencez gratuitement avec des formulaires illimités, des réponses illimitées et des approbations par e-mail. Formester Business ajoute des PDF qui se remplissent tout seuls, à 45 $ par mois avec 25 membres d’équipe. Formstack Suite, l’offre avec approbations et documents, démarre à 250 $ par mois avec 3 utilisateurs créateurs.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true },
  { link: '#switch', text: 'Importer vos formulaires Formstack', type: 'Secondary', showArrow: false },
]

// Section: pricing. A one-off four-column table, so it is written inline rather than as a component.
const pricingTitle = [
  { text: 'Tarifs de Formstack et ', highlight: false, color: '#475467', bold: false },
  { text: 'tarifs de Formester', highlight: true, color: '#475467', bold: false },
]
const pricingDescription =
  'Formstack a deux offres que vous pouvez acheter en ligne. Seule Formstack Suite inclut les approbations et les documents.'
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
  { label: 'Envois', values: ['1 000 par formulaire', '5 000 par formulaire', 'Illimités', 'Illimités'] },
  { label: 'Stockage de fichiers', values: ['2 Go', '10 Go', '100 Mo', '50 Go'] },
  {
    label: 'Approbations',
    values: ['Non inclus', 'Inclus', '100 exécutions de workflow/mois', '10 000 exécutions de workflow/mois'],
  },
  {
    label: 'Documents générés à partir des envois',
    values: ['Non inclus', '250 documents envoyés/mois', 'Non inclus', 'PDF, sans plafond mensuel'],
  },
  { label: 'HIPAA', values: ['Option payante', 'Option payante', 'Non inclus', 'Offre Enterprise uniquement'] },
  {
    label: 'Essayer gratuitement',
    values: ['Essai de 14 jours', 'L’essai porte sur Forms', 'Gratuit pour toujours', 'Commencez avec Free'],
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
    body: 'Formstack Forms s’arrête à 25 formulaires et 1 000 envois par formulaire. Toutes les offres Formester, y compris Free, ont des formulaires et des réponses illimités.',
    link: lp('/pricing/'),
    linkText: 'Comparer les offres Formester',
  },
  {
    tag: 'Offre Business',
    tagColor: 'blue',
    title: 'De la place pour toute l’équipe',
    body: 'Formstack Forms inclut 1 utilisateur créateur et Suite en inclut 3. Formester Business inclut 25 membres d’équipe, qui peuvent modifier ensemble le même formulaire.',
    link: lp('/features/collaborative-forms/'),
    linkText: 'Collaboration en temps réel (en anglais)',
  },
  {
    tag: 'Offre Business',
    tagColor: 'green',
    title: 'Des documents PDF à 45 $, pas à 250 $',
    body: 'Chez Formstack, la génération de documents est incluse dans Suite, à 250 $ par mois. Formester inclut un éditeur PDF dans Business, à 45 $ par mois en facturation annuelle.',
    link: '#documents',
    linkText: 'Voir comment fonctionnent les documents dans Formester',
  },
  {
    tag: 'Toutes les offres',
    tagColor: 'amber',
    title: 'Des approbations dans l’offre gratuite',
    body: 'Formstack inclut les approbations à partir de Suite. Formester envoie les demandes d’approbation par e-mail avec toutes les offres. L’offre Free inclut 100 exécutions de workflow par mois.',
    link: '#approvals',
    linkText: 'Voir comment fonctionnent les approbations dans Formester',
  },
]

// Section: approvals. Facts and mockup style from pages/features/approvals.vue.
const approvalsTitle = [
  { text: 'Une alternative aux approbations Formstack, ', highlight: false, color: '#475467', bold: false },
  { text: 'incluse dans toutes les offres', highlight: true, color: '#475467', bold: false },
]
const approvalsDescription =
  'Pour faire approuver un formulaire dans Formstack, il vous faut Suite à 250 $ par mois. Formester a une étape d’approbation dans toutes les offres, y compris Free. Free couvre 100 exécutions de workflow par mois, Personal 1 000 et Business 10 000.'

const mockCard = (inner, maxWidth = 440) => `<div class='fsa-mock' style='max-width:${maxWidth}px;'>${inner}</div>`
const mockRow = (label, value) => `<div class='fsa-mock__row'><span>${label}</span><strong>${value}</strong></div>`
const mockButtons = `<div class='fsa-mock__buttons'><span class='fsa-mock__btn fsa-mock__btn--yes'>Approuver</span><span class='fsa-mock__btn fsa-mock__btn--no'>Rejeter</span></div>`
const mockNode = (accent, label, detail) =>
  `<div class='fsa-mock__node' style='border-left-color:${ACCENTS[accent].fg};'><strong>${label}</strong><span>${detail}</span></div>`
const mockLine = `<div class='fsa-mock__line'></div>`

const approvalRows = [
  {
    kicker: 'Envoyer',
    title: 'Envoyez chaque demande à la bonne personne',
    body: 'Quand quelqu’un envoie une demande d’achat, son responsable devrait la recevoir tout de suite. Dans Formester, vous ajoutez une étape d’approbation au workflow du formulaire et vous indiquez qui décide. Toutes les personnes de la liste reçoivent l’e-mail, et la première réponse compte.',
    bullets: [
      { text: 'Envoyez les demandes depuis votre propre compte Gmail, Outlook ou SMTP' },
      { text: 'Mettez les réponses du formulaire dans l’e-mail, pour que l’approbateur ait tous les détails' },
    ],
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>De : finance@votreentreprise.com</div><div class='fsa-mock__title'>Approbation requise : demande d’achat de Maya Patel</div>${mockRow('Article', '2 bureaux assis-debout')}${mockRow('Fournisseur', 'Office Supply Co.')}${mockRow('Total', '1 240 $')}${mockButtons}`,
    ),
    link: lp('/features/approvals/'),
    linkText: 'Approbation de formulaires dans Formester',
  },
  {
    kicker: 'Décider',
    title: 'Les approbateurs décident depuis l’e-mail',
    body: 'Vos approbateurs n’ont pas besoin de compte Formester. Ils cliquent sur un bouton dans l’e-mail, puis confirment sur une page web.',
    bullets: [
      { text: 'Utilisez Approuver et Rejeter, ou ajoutez votre propre choix, comme Demander des modifications' },
      { text: 'Rendez le commentaire facultatif, obligatoire ou désactivé' },
      { text: 'Activez la connexion quand seules les personnes de votre organisation doivent répondre' },
    ],
    mediaHtml: mockCard(
      `<div class='fsa-mock__meta'>Votre réponse</div><div class='fsa-mock__choices'><span class='fsa-mock__choice fsa-mock__choice--on'>Approuver</span><span class='fsa-mock__choice'>Demander des modifications</span><span class='fsa-mock__choice'>Rejeter</span></div><div class='fsa-mock__meta'>Commentaire (facultatif)</div><div class='fsa-mock__input'>D’accord, mais commandez chez le fournisseur habituel la prochaine fois.</div>`,
    ),
  },
  {
    kicker: 'Faire remonter',
    title: 'Ajoutez une deuxième approbation pour les demandes plus importantes',
    body: 'Une note de frais de 50 $ peut n’avoir besoin que d’un responsable. Pour une note de 5 000 $, vous pouvez envoyer la demande au service financier après l’accord du responsable. Si quelqu’un la rejette, Formester peut envoyer un e-mail au demandeur, avec le motif.',
    bullets: [
      { text: 'Reliez les étapes d’approbation dans l’ordre qu’il vous faut' },
      { text: 'Voyez qui a décidé, quand, et ce que la personne a écrit' },
    ],
    mediaHtml: mockCard(
      [
        mockNode('trigger', 'Formulaire envoyé', 'Note de frais'),
        mockNode('approval', 'Approbation', 'Responsable'),
        mockNode('logic', 'Condition', 'Si le total est de 5 000 $ ou plus'),
        mockNode('approval', 'Approbation', 'Service financier'),
        mockNode('email', 'Envoyer un e-mail', 'Prévenir le demandeur'),
      ].join(mockLine),
      360,
    ),
    link: lp('/features/workflows/'),
    linkText: 'Workflows Formester (en anglais)',
  },
]

// Section: documents. Facts from the PDF Editor on formester-app origin/master (Business plan only).
const docsTitle = [
  { text: 'Une alternative à Formstack Documents (WebMerge) ', highlight: false, color: '#475467', bold: false },
  { text: 'intégrée à vos formulaires', highlight: true, color: '#475467', bold: false },
]
const docsDescription =
  'Formstack Documents s’appelait auparavant WebMerge. L’outil remplit des documents avec les données que vous collectez, et Formstack Suite inclut 250 envois de documents par mois. Dans Formester, chaque formulaire a son propre éditeur PDF : vous créez le formulaire et son PDF au même endroit. L’éditeur PDF fait partie de Formester Business, à 45 $ par mois en facturation annuelle.'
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
    title: 'Le PDF est envoyé automatiquement',
    body: 'Choisissez Connected PDF lorsque vous configurez l’envoi des réponses du formulaire. Le PDF est joint à votre notification ou à l’e-mail automatique envoyé au répondant, proposé sur la page de remerciement, enregistré dans Google Drive, ou envoyé sous forme de lien dans un webhook ou une étape de workflow. Vous pouvez aussi en télécharger plusieurs à la fois depuis Résultats.',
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
  { text: 'Formstack Documents, Docupilot ', highlight: false, color: '#475467', bold: false },
  { text: 'et Formester comparés', highlight: true, color: '#475467', bold: false },
]
const docsCompareRows = [
  {
    feature: 'Prix par mois',
    us: '45 $ facturés à l’année, avec Business',
    them: '250 $ facturés à l’année, avec Suite',
    them2: 'À partir de 29 $, essai gratuit de 14 jours',
  },
  { feature: 'Documents par mois', us: 'Aucun plafond mensuel', them: '250', them2: '100 avec l’offre à 29 $' },
  {
    feature: 'Formats créés',
    us: 'PDF',
    them: 'PDF, Word, Excel, PowerPoint, HTML, XML et JPG',
    them2: 'PDF, Word, PowerPoint, HTML et PNG',
  },
  {
    feature: 'Créateur de formulaires inclus',
    us: 'Oui, formulaires illimités',
    them: 'Oui, 100 formulaires avec Suite',
    them2: 'Oui, des formulaires simples pour remplir ses modèles',
  },
]

// Section: move documents. Formstack template types: formstack.com/products/documents, checked 29 Dec 2026.
const moveDocsTitle = [
  { text: 'Transférez vos modèles WebMerge ', highlight: false, color: '#475467', bold: false },
  { text: 'vers Formester', highlight: true, color: '#475467', bold: false },
]
const moveDocsCards = [
  {
    tag: 'Étape 1',
    title: 'Retrouvez vos fichiers Formstack Documents d’origine',
    body: 'Formstack Documents, auparavant WebMerge, fonctionne avec des modèles Word, PowerPoint, PDF et CSV. Retrouvez le fichier d’origine de chacun. Commencez par le document que vous envoyez le plus souvent.',
  },
  {
    tag: 'Étape 2',
    title: 'Enregistrez chaque modèle WebMerge en PDF',
    body: 'L’éditeur PDF de Formester part d’un PDF. Ouvrez votre fichier Word ou PowerPoint, supprimez les anciens champs de fusion, comme {$FirstName}, puis enregistrez-le en PDF.',
  },
  {
    tag: 'Étape 3',
    title: 'Placez les champs de votre formulaire Formester sur le PDF',
    body: 'Ouvrez l’éditeur PDF sur votre formulaire Formester et importez le PDF. Déposez chaque champ du formulaire à l’endroit prévu pour la réponse. Les champs de fusion de Formstack Documents ne sont pas repris.',
    link: lp('/features/document-generation/'),
    linkText: 'Génération de documents dans Formester (en anglais)',
  },
  {
    tag: 'Étape 4',
    title: 'Choisissez où Formester envoie le PDF',
    body: 'Envoyez le PDF terminé par e-mail, proposez-le en téléchargement ou enregistrez-le dans Google Drive. Envoyez une réponse de test et comparez le résultat avec votre ancien document avant de résilier Formstack.',
    link: lp('/features/form-to-pdf/'),
    linkText: 'Du formulaire au PDF dans Formester (en anglais)',
  },
]

// Section: features. Formester plans from constants/plan.js. Formstack: formstack.com/pricing, /features and
// /integrations, checked 29 Dec 2026. Rows Formstack doesn't state publicly are left out.
const featureComparison = {
  heading: 'Formester et Formstack : les fonctionnalités comparées',
  intro:
    'Les prix sont en dollars américains par mois, en facturation annuelle. Une coche indique où Formester offre plus ou coûte moins cher.',
  betterLabel: 'Meilleur ici :',
  columns: {
    feature: 'Fonctionnalité',
    ours: { name: 'Formester', logo: '/img/compare-logos/formester.png' },
    theirs: { name: 'Formstack', logo: '/img/compare-logos/formstack.png' },
  },
  groups: [
    {
      title: 'Créer des formulaires',
      rows: [
        {
          label: 'Logique conditionnelle',
          ours: [
            { text: 'Logique conditionnelle', href: lp('/features/conditional-logic/') },
            ' dans toutes les offres. Saut de pages et règles ET/OU à partir de Personal, 12 $',
          ],
          theirs: 'Afficher ou masquer des champs',
        },
        {
          label: 'Créateur de formulaire IA',
          ours: [
            { text: 'Générateur de formulaire IA', href: lp('/ai-form-generator/') },
            ' dans toutes les offres, 2 formulaires par jour avec Free',
          ],
          theirs: 'Oui',
        },
        {
          label: 'Paiements',
          ours: [
            { text: 'Paiements en ligne', href: lp('/features/online-payments/') },
            ' dans toutes les offres, avec Stripe, PayPal et Authorize.Net',
          ],
          theirs: 'Stripe, PayPal, Authorize.Net, Braintree et d’autres',
        },
        {
          label: 'Signatures',
          ours: [
            { text: 'Champ de signature', href: lp('/features/electronic-signature/') },
            ' dans toutes les offres, y compris Free',
          ],
          theirs: 'Signatures électroniques illimitées avec Suite, 250 $',
        },
        {
          label: 'Enregistrer et reprendre',
          ours: [
            { text: 'Enregistrer et reprendre', href: lp('/features/save-and-continue/') },
            ' avec Business, 45 $',
          ],
          theirs: 'Oui',
        },
        {
          label: 'Envois partiels',
          ours: [
            { text: 'Envois partiels (en anglais)', href: lp('/features/partial-submissions/') },
            ' avec Business, 45 $',
          ],
          theirs: 'Oui',
        },
      ],
    },
    {
      title: 'Après l’envoi du formulaire',
      rows: [
        {
          label: 'Approbations',
          ours: [
            { text: 'Étapes d’approbation', href: lp('/features/approvals/') },
            ' dans toutes les offres, y compris Free',
          ],
          theirs: 'À partir de Suite, 250 $',
          oursIsBetter: true,
        },
        {
          label: 'Documents PDF',
          ours: [
            { text: 'Éditeur PDF (en anglais)', href: lp('/features/document-generation/') },
            ' avec Business, 45 $, sans plafond mensuel',
          ],
          theirs: 'À partir de Suite, 250 $, avec 250 envois de documents par mois',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Connexions, sécurité et support',
      rows: [
        {
          label: 'Intégrations',
          ours: [
            'Slack, Gmail, Notion, Zapier et 1 feuille Google Sheets avec Free. HubSpot avec Personal. Salesforce avec Business. ',
            { text: 'Voir toutes les intégrations', href: lp('/integrations/') },
          ],
          theirs: 'Plus de 300 intégrations',
        },
        {
          label: 'Salesforce',
          ours: 'Envoie les réponses vers Salesforce, avec Business, 45 $',
          theirs: 'Intégration, plus des produits distincts conçus dans Salesforce',
        },
        {
          label: 'Accès à l’API',
          ours: 'Business, 45 $',
          theirs: 'Option payante, ou Enterprise avec tarif sur mesure',
        },
        {
          label: 'HIPAA',
          ours: [
            { text: 'Formulaires HIPAA (en anglais)', href: lp('/hipaa-compliant-form-builder/') },
            ' dans l’offre Enterprise, avec un BAA signé',
          ],
          theirs: 'Option payante pour Forms et Suite',
        },
        {
          label: 'Support',
          ours: 'Support par chat dans toutes les offres, y compris Free',
          theirs:
            'Assistant IA 24 h/24 et 7 j/7. Conseillers du lundi au vendredi, de 8 h à 16 h, heure de l’Est (États-Unis)',
        },
      ],
    },
  ],
  notes: [
    [
      'Formester propose aussi des ',
      { text: 'formulaires hors ligne', href: lp('/features/offline-forms/') },
      ' et des ',
      { text: 'champs préremplis (en anglais)', href: lp('/features/pre-fill-fields/') },
      ' dans toutes les offres, ainsi que des ',
      { text: 'traductions de formulaire (en anglais)', href: lp('/features/multi-language-form-translations/') },
      ' avec Business.',
    ],
  ],
}

// Section: integrations. Each card links to a page that already shows up for "formstack <tool> integration" searches.
const integrationsTitle = [
  { text: 'Remplacez vos intégrations Formstack ', highlight: false, color: '#475467', bold: false },
  { text: 'par Formester', highlight: true, color: '#475467', bold: false },
]
const integrationCards = [
  {
    tag: 'Offre Free',
    tagColor: 'violet',
    title: 'Google Sheets',
    body: 'Ajoutez chaque réponse Formester à une feuille de calcul, sur une nouvelle ligne. Free connecte 1 feuille, et les offres payantes n’ont pas de limite.',
    link: lp('/integrations/google-sheets/'),
    linkText: 'Intégration Google Sheets',
  },
  {
    tag: 'Offre Free',
    tagColor: 'violet',
    title: 'Slack',
    body: 'Publiez les nouvelles réponses Formester dans un canal Slack, pour que votre équipe les voie sans ouvrir une autre application.',
    link: lp('/integrations/slack/'),
    linkText: 'Intégration Slack',
  },
  {
    tag: 'Offre Free',
    tagColor: 'violet',
    title: 'Gmail',
    body: 'Envoyez les e-mails Formester depuis votre propre adresse Gmail, y compris les demandes d’approbation.',
    link: lp('/integrations/gmail/'),
    linkText: 'Intégration Gmail (en anglais)',
  },
  {
    tag: 'Offre Business',
    tagColor: 'green',
    title: 'Salesforce',
    body: 'Créez un lead, un contact ou un autre enregistrement Salesforce à partir de chaque réponse Formester.',
    link: lp('/integrations/salesforce/'),
    linkText: 'Intégration Salesforce (en anglais)',
  },
  {
    tag: 'Offre Business',
    tagColor: 'green',
    title: 'Asana',
    body: 'Créez une tâche Asana à partir de chaque réponse Formester, avec les réponses déjà renseignées.',
    link: lp('/integrations/asana/'),
    linkText: 'Intégration Asana (en anglais)',
  },
  {
    tag: 'Offre Free',
    tagColor: 'violet',
    title: 'Webhooks et Zapier',
    body: 'Envoyez les réponses Formester vers votre propre système avec un webhook, ou vers des milliers d’applications avec Zapier. Free inclut 1 webhook.',
    link: lp('/integrations/webhook/'),
    linkText: 'Intégration webhook (en anglais)',
  },
]

// Section: which to pick.
const pickGuide = {
  heading: 'Formester ou Formstack : lequel choisir ?',
  intro:
    'Choisissez Formester si vous voulez des formulaires, des approbations et des PDF sans payer Suite. Formstack convient mieux si votre équipe travaille dans Salesforce ou a besoin d’un produit de signature.',
  cards: [
    {
      icon: IconListChecks,
      title: 'Vous avez besoin d’approbations avec un petit budget',
      paragraphs: [
        'Choisissez Formester. Les approbations sont dans toutes les offres, à partir de 100 exécutions de workflow par mois avec Free. Formstack inclut les approbations à partir de Suite, à 250 $ par mois.',
      ],
    },
    {
      icon: IconFileCheck,
      title: 'Vous transformez les envois en PDF',
      paragraphs: [
        'Choisissez Formester Business, à 45 $ par mois en facturation annuelle. Un client remplit votre formulaire d’admission, et Formester lui envoie par e-mail le contrat finalisé en PDF. Il n’y a pas de plafond mensuel de PDF.',
      ],
    },
    {
      icon: IconUsersPlus,
      title: 'Plus de trois personnes créent des formulaires',
      paragraphs: [
        'Choisissez Formester Business, qui inclut 25 membres d’équipe. Formstack Suite inclut 3 utilisateurs créateurs, et vous pouvez payer pour en ajouter.',
      ],
    },
    {
      icon: IconHeart,
      title: 'Vous collectez des données de santé',
      paragraphs: [
        [
          'Les deux peuvent convenir. Formstack vend HIPAA en option sur Forms et Suite. Formester signe un Business Associate Agreement (BAA) avec Enterprise, dont le tarif est sur mesure. En savoir plus sur les ',
          { text: 'formulaires HIPAA de Formester (en anglais)', href: lp('/hipaa-compliant-form-builder/') },
          '.',
        ],
      ],
    },
  ],
  stay: {
    icon: IconCompass,
    title: 'Quand rester chez Formstack',
    reasons: [
      'Il vous faut un fournisseur avec SOC 2 ou ISO 27001. Formester n’a encore ni l’un ni l’autre.',
      'Votre équipe crée et gère ses formulaires dans Salesforce. Formester Business peut envoyer les réponses vers Salesforce, mais vous créez les formulaires dans Formester.',
      'Il vous faut des documents finalisés au format Word. Formester crée uniquement des PDF.',
      'Vous envoyez des contrats à faire signer. Suite inclut Formstack Sign avec des signatures électroniques illimitées. Formester a un champ de signature dans le formulaire.',
    ],
  },
}

// Section: switch. Steps match the app's import screen (import-form-layout.vue) and lib/migrator/formstack.rb.
const moveSteps = {
  badge: 'Migration',
  heading: 'Transférez vos formulaires Formstack vers Formester',
  intro:
    'Inutile de reconstruire vos formulaires Formstack à la main. Formester copie les questions, les pages et la logique, un formulaire à la fois.',
  buttons: [{ id: 'start', text: 'Commencer gratuitement', link: SIGN_UP_URL, type: 'Primary' }],
  steps: [
    {
      title: 'Choisissez Importer depuis Formstack',
      description: [
        'Dans Formester, créez un formulaire, cliquez sur ',
        { strong: 'Importer un formulaire' },
        ', puis sur ',
        { strong: 'Importer depuis Formstack' },
        '. Vous pouvez aussi aller directement sur la ',
        { text: 'page d’import Formstack', href: FORMSTACK_IMPORT_URL, newTab: true },
        '.',
      ],
      visual: { button: 'Importer depuis Formstack' },
    },
    {
      title: 'Collez votre jeton d’accès Formstack et choisissez un formulaire',
      description: [
        'Votre offre Formstack doit inclure l’accès à l’API. Formester utilise le jeton pour l’import et ne le conserve jamais. Choisissez votre formulaire dans la liste et cliquez sur ',
        { strong: 'Générer le formulaire' },
        '. Pas d’accès à l’API ? Importez votre formulaire en PDF ou décrivez-le, et ',
        { text: 'l’IA le crée pour vous', href: lp('/ai-form-generator/') },
        '.',
      ],
      visual: {
        fields: [
          { label: 'Jeton d’accès personnel Formstack', value: '••••••••••••7c1e' },
          { label: 'Sélectionner un formulaire', value: 'Admission client', select: true },
        ],
        button: 'Générer le formulaire',
      },
    },
    {
      title: 'Vérifiez votre nouveau formulaire Formester',
      description:
        'Formester copie vos questions, sauts de page, champs obligatoires et règles d’affichage. Les champs de signature, de notation, de grille matricielle, de tableau et d’import de fichiers sont repris aussi. Rajoutez les champs de paiement et de produit, puis mettez à jour les règles qui les utilisent. Les règles qui utilisent ET ou OU fonctionnent à partir de Formester Personal, à 12 $ par mois en facturation annuelle.',
      visual: {
        items: [
          { text: 'Questions et pages', status: 'Importé', done: true },
          { text: 'Règles pour afficher ou masquer', status: 'Importé', done: true },
          { text: 'Champs de paiement et de produit', status: 'À rajouter', done: false },
        ],
      },
    },
    {
      title: 'Partagez le nouveau formulaire Formester',
      description:
        'Configurez vos approbations et vos PDF dans Formester, puis envoyez une réponse de test. Téléchargez vos anciens envois depuis Formstack avant de résilier, car l’import copie uniquement le formulaire. Remplacez ensuite le lien ou le formulaire Formstack intégré à votre site.',
      visual: {
        items: [
          { text: 'Réponse de test reçue', status: 'Fait', done: true },
          { text: 'Anciens envois téléchargés', status: 'Fait', done: true },
          { text: 'Nouveau formulaire sur votre site', status: 'Fait', done: true },
        ],
      },
    },
  ],
}

const testimonialsHeading = [
  { text: 'Ce que disent les équipes ', highlight: false, color: '#475467', bold: false },
  { text: 'sur G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  // Verbatim excerpts from public G2 reviews (g2.com/products/formester/reviews), retrieved 13 Oct 2026.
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

const relatedTitle = [
  { text: 'Comparez les concurrents de Formstack ', highlight: false, color: '#475467', bold: false },
  { text: 'et ses alternatives', highlight: true, color: '#475467', bold: false },
]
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

const faqTitle = [{ text: 'Questions sur l’alternative Formstack', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Existe-t-il une alternative gratuite à Formstack ?',
    body: 'Oui. Formester a une offre gratuite avec formulaires et réponses illimités, un champ de signature et des paiements avec Stripe, PayPal ou Authorize.Net. Elle inclut aussi le créateur de formulaire IA et 100 exécutions de workflow par mois pour les approbations. Les documents PDF sont dans Formester Business, à 45 $ par mois en facturation annuelle.',
  },
  {
    id: 2,
    header: 'Quelle est la meilleure alternative à Formstack ?',
    body: 'Tout dépend de votre usage de Formstack. Formester convient aux équipes qui ont besoin de formulaires, d’approbations et de PDF remplis automatiquement dans une seule offre, à 45 $ par mois en facturation annuelle. Docupilot convient aux équipes qui ont seulement besoin de documents. FormAssembly mérite un coup d’œil si votre équipe travaille dans Salesforce.',
  },
  {
    id: 3,
    header: 'Combien coûte Formstack ?',
    body: 'Formstack Forms coûte 83 $ par mois en facturation annuelle, ou 99 $ en paiement mensuel. Formstack Suite coûte 250 $ par mois en facturation annuelle, ou 299 $ en paiement mensuel. Formstack n’a pas d’offre gratuite, mais propose un essai gratuit de 14 jours de Formstack Forms.',
  },
  {
    id: 4,
    header: 'Comment s’appelle Formstack aujourd’hui ? Formstack, est-ce Intellistack ?',
    body: 'Intellistack est l’entreprise derrière Formstack. Elle a abandonné le nom Formstack pour Intellistack en juin 2025. Ses produits portent toujours le nom Formstack, dont Formstack Forms, Formstack Documents et Formstack Sign.',
  },
  {
    id: 5,
    header: 'Quels sont les inconvénients de Formstack ?',
    body: 'Les principaux inconvénients de Formstack sont son prix et les limites de ses offres. Formstack n’a pas d’offre gratuite. Formstack Forms autorise 1 utilisateur créateur, 25 formulaires et 1 000 envois par formulaire. Les approbations et la génération de documents nécessitent l’offre Suite, à 250 $ par mois en facturation annuelle.',
  },
  {
    id: 6,
    header: 'Puis-je transférer mes formulaires de Formstack vers Formester ?',
    body: 'Oui. Dans Formester, choisissez Importer un formulaire, puis Importer depuis Formstack, collez votre jeton d’accès Formstack et choisissez un formulaire. Pour obtenir le jeton, votre offre Formstack doit inclure l’accès à l’API. Sans cet accès, importez votre formulaire en PDF et l’IA de Formester le crée pour vous. L’offre Free inclut 2 formulaires IA par jour.',
  },
  {
    id: 7,
    header: 'Formester a-t-il des approbations comme Formstack ?',
    body: 'Oui. Formester a une étape d’approbation qui envoie un e-mail à chaque approbateur, et les approbateurs n’ont pas besoin de compte. Vous pouvez ajouter plusieurs niveaux, comme un responsable puis le service financier. Les approbations sont dans toutes les offres Formester, avec 100 exécutions de workflow par mois avec Free et 10 000 avec Business.',
  },
  {
    id: 8,
    header: 'Quelle est une bonne alternative à Formstack Documents (WebMerge) ?',
    body: 'Formester est une bonne alternative à Formstack Documents si vous créez des PDF à partir des réponses d’un formulaire. Vous importez votre propre PDF ou vous en concevez un, puis vous y placez les champs du formulaire. Chaque envoi remplit le PDF, et Formester l’envoie par e-mail, l’enregistre dans Google Drive ou le propose en téléchargement. Cela fait partie de Formester Business, à 45 $ par mois en facturation annuelle.',
  },
  {
    id: 9,
    header: 'Formester est-il conforme à HIPAA comme Formstack ?',
    body: 'Oui, avec l’offre Enterprise de Formester, qui inclut un Business Associate Agreement (BAA) signé. Formstack vend HIPAA en option sur ses offres Forms et Suite.',
  },
  {
    id: 10,
    header: 'Lequel est le meilleur, Formstack ou Jotform ?',
    body: 'Jotform est préférable si vous voulez une offre gratuite ou une grande bibliothèque de modèles. Formstack est préférable si votre équipe travaille dans Salesforce ou a besoin de documents finalisés au format Word.',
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
    { property: 'article:modified_time', content: '2026-12-29' },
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
