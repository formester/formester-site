<template>
  <div class="if-page">
    <AiHero
      type="Form"
      buttonText="Créer mon formulaire"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Plus de ${USER_COUNT} utilisateurs dans le monde`"
      showTrustBadges
      class="page-component-item"
    />

    <CardGrid
      id="templates"
      eyebrow="Modèles"
      description="Choisissez celui qui se rapproche le plus de ce que vous inspectez, puis changez les questions, les couleurs et le logo. Tous les modèles sont gratuits. Les modèles sont en anglais."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Voir tous les
      <NuxtLink :to="lp('/templates/categories/inspection-forms/')"
        >modèles de formulaires d’inspection (en anglais)</NuxtLink
      >.
    </p>

    <section id="example" class="if-sample page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Exemple" :title="sampleTitle" :description="sampleDescription" />
        <div class="insp-sample">
          <div v-for="part in sampleParts" :key="part.image" class="insp-sample__part">
            <div class="insp-sample__frame">
              <img
                :src="`https://formester-strapi.s3.ap-south-1.amazonaws.com/${part.image}.webp`"
                :alt="part.alt"
                width="900"
                :height="part.height"
                loading="lazy"
              />
            </div>
            <ul class="if-sample__list">
              <li v-for="item in part.questions" :key="item.question" class="if-sample__item">
                <h3 class="if-sample__question">{{ item.question }}</h3>
                <p class="if-sample__why">{{ item.why }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="offline" class="insp-offline page-component-item">
      <div class="if-inner insp-offline__grid">
        <div>
          <SectionHeader
            eyebrow="Fonctionne hors ligne"
            align="left"
            spacing="none"
            :title="offlineTitle"
            :description="offlineDescription"
          />
          <ol class="insp-offline__steps">
            <li v-for="step in offlineSteps" :key="step.title">
              <h3>{{ step.title }}</h3>
              <p>{{ step.body }}</p>
            </li>
          </ol>
          <p class="insp-offline__more">
            En savoir plus sur les <NuxtLink :to="lp('/features/offline-forms/')">formulaires hors ligne</NuxtLink>, ou
            comparer les
            <NuxtLink :to="lp('/blog/best-offline-form-builders/')"
              >meilleurs créateurs de formulaires hors ligne (en anglais)</NuxtLink
            >.
          </p>
        </div>
        <div class="insp-offline__phones">
          <figure v-for="phone in offlinePhones" :key="phone.image">
            <img
              :src="`https://formester-strapi.s3.ap-south-1.amazonaws.com/${phone.image}.webp`"
              :alt="phone.alt"
              width="720"
              height="1451"
              loading="lazy"
            />
            <figcaption>{{ phone.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="Comment ça marche"
      heading="Comment créer un formulaire d’inspection"
      description="Décrivez votre formulaire dans le générateur de formulaire IA de Formester, utilisez un modèle ou partez d’un formulaire vierge. Vous pouvez modifier chaque question avant que votre équipe ne la voie."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="answers"
      eyebrow="Avant et après la visite"
      background="var(--gray-25, #fcfcfd)"
      :title="answersTitle"
      :rows="answersRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="compare"
      eyebrow="Comparaison"
      colThem="Google Forms"
      colThem2="Liste papier"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Vous regardez aussi d’autres outils ? Lisez notre liste des
      <NuxtLink :to="lp('/blog/best-field-service-form-software/')"
        >meilleurs logiciels de formulaires pour le terrain (en anglais)</NuxtLink
      >.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Commencer gratuitement"
      heading="Faites votre prochaine inspection sans papier"
      description="Créez votre formulaire d’inspection gratuitement, partagez un lien avec votre équipe et gardez tous les rapports au même endroit."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.fr'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const PAGE_URL = 'https://formester.com/fr/application-inspection/'
const META_TITLE = 'Application d’inspection hors ligne, gratuite | Formester'
const META_DESCRIPTION =
  'Créez vos formulaires d’inspection gratuitement : liste de contrôle, photos et signatures, à remplir sur un téléphone, même sans internet.'
const DATE_MODIFIED = '2026-12-29'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

const heroTitle = [
  { text: 'Application d’inspection', highlight: true, color: '#000000', bold: false },
  { text: ' gratuite pour créer vos formulaires', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Dites ce que votre équipe inspecte, et l’IA crée le formulaire. Les inspecteurs le remplissent sur leur téléphone, même sans internet, et tous les rapports sont enregistrés au même endroit.'
const heroPlaceholder =
  'Décrivez votre formulaire. Exemple : une inspection de sécurité hebdomadaire d’un entrepôt, avec une liste de contrôle, des photos et une signature.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Sécurité du chantier',
    text: 'Crée un formulaire d’inspection de sécurité pour un chantier. Demande le site, l’inspecteur et la date. Ajoute une liste avec Conforme, Non conforme et N/A pour les sorties, les extincteurs, l’éclairage, le stockage, le matériel et les équipements de protection. Demande ensuite chaque problème trouvé, des photos, le résultat global et une signature.',
  },
  {
    id: 2,
    label: 'Véhicule',
    text: 'Crée un formulaire d’inspection de véhicule pour une flotte de livraison. Demande le conducteur, le numéro du véhicule, la date et le kilométrage. Ajoute une liste avec Conforme et Non conforme pour les pneus, les freins, les feux, les rétroviseurs et les niveaux. Demande ensuite des remarques, des photos des dégâts et une signature.',
  },
  {
    id: 3,
    label: 'Logement en location',
    text: 'Crée un état des lieux d’entrée pour un logement en location. Demande l’adresse, le nom du locataire et la date. Ajoute une note sur l’état de chaque pièce, un champ de remarques, des photos et les signatures du locataire et du propriétaire.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Offre Free' },
  { id: 2, text: 'Sans carte bancaire' },
  { id: 3, text: 'Fonctionne hors ligne' },
]

const templatesTitle = plain('Modèles gratuits de formulaires d’inspection')
const template = (title, body, slug) => ({ title, body, link: lp(`/templates/${slug}/`), linkText: 'Voir le modèle' })
const templateCards = [
  template(
    'Rapport d’inspection',
    'Pour les logements, les sites et le matériel. Note ce que vous avez vérifié, ce qui n’allait pas et qui va le réparer.',
    'inspection-report-template',
  ),
  template(
    'Liste d’inspection de véhicule',
    'Pour les flottes et les conducteurs. Couvre les contrôles avant et après le trajet.',
    'vehicle-inspection-checklist',
  ),
  template(
    'Inspection de chantier',
    'Pour les équipes du bâtiment. Suit les équipements de protection et les dangers sur le chantier.',
    'job-site-inspection-form-25351',
  ),
  template(
    'État des lieux d’entrée',
    'Pour les propriétaires et les gestionnaires. Note l’état du logement le jour de l’entrée.',
    'move-in-inspection-checklist',
  ),
  template(
    'Inspection incendie',
    'Pour les bâtiments et les lieux de travail. Note les contrôles du matériel, les remarques de sécurité et les photos.',
    'fire-inspection-form-2567',
  ),
  template(
    'Inspection d’extincteur',
    'Pour les équipes sécurité et maintenance. Une courte liste pour chaque extincteur.',
    'fire-extinguisher-inspection-form-25350',
  ),
  template(
    'Inspection de chariot élévateur',
    'Pour les entrepôts. Vérifie que le chariot est sûr avant le début du poste.',
    'forklift-inspection-form-25347',
  ),
  template(
    'Inspection de harnais',
    'Pour le travail en hauteur. Note l’état de chaque harnais.',
    'safety-harness-inspection-form-17383',
  ),
  template(
    'Inspection de toiture',
    'Pour les couvreurs et les propriétaires. Note l’état d’un toit.',
    'roof-inspection-form-25348',
  ),
]

const sampleTitle = plain('Un exemple de formulaire d’inspection, et la raison de chaque question')
const sampleDescription =
  'Une personne qui n’était pas sur place doit pouvoir lire le rapport et savoir ce qui n’allait pas et qui s’en occupe. L’exemple est en anglais.'
const sampleParts = [
  {
    image: 'd443cac6f20c37b4_sample-1-checklist',
    height: 1235,
    alt: 'Haut d’un rapport d’inspection créé dans Formester pour un entrepôt, avec un point non conforme dans la liste',
    questions: [
      {
        question: 'Site, inspecteur et date',
        why: 'Ils vous permettent de retrouver le rapport plus tard. Rendez-les obligatoires, pour qu’aucun rapport n’arrive sans eux.',
      },
      {
        question: 'Liste de contrôle',
        why: 'Mettez tous les points dans une grille avec Conforme, Non conforme et N/A. L’inspecteur touche l’écran une fois par point, et N/A montre que rien n’a été oublié.',
      },
      {
        question: 'Des noms courts pour chaque point',
        why: 'La plupart des inspecteurs lisent la liste sur un téléphone, et un nom court tient sur une ligne.',
      },
    ],
  },
  {
    image: '95748ed8a9ee6007_sample-2-findings',
    height: 1235,
    alt: 'Un constat du rapport d’inspection, avec le lieu du problème, ce que l’inspecteur a vu, sa gravité, la personne chargée de la réparation et la date limite',
    questions: [
      {
        question: 'Constats',
        why: 'Chaque problème a sa propre entrée. S’il y en a plusieurs, l’inspecteur en ajoute une autre avec un bouton.',
      },
      {
        question: 'Est-ce grave ?',
        why: 'Élevée, moyenne ou faible : votre équipe sait quoi réparer en premier.',
      },
      {
        question: 'Qui s’en occupe, et pour quand ?',
        why: 'Un problème sans nom ni date s’oublie facilement.',
      },
    ],
  },
  {
    image: '910fb1f245514aa5_sample-3-sign-off',
    height: 1235,
    alt: 'Fin du rapport d’inspection, avec un import de photos, le résultat global et les signatures de l’inspecteur et du responsable du site',
    questions: [
      {
        question: 'Photos des problèmes',
        why: 'La personne qui répare voit ce qui ne va pas avant d’arriver. Les inspecteurs peuvent ajouter plusieurs photos à la fois.',
      },
      {
        question: 'Résultat global',
        why: 'Vous pourrez ensuite filtrer pour voir tous les sites non conformes.',
      },
      {
        question: 'Signatures',
        why: 'Elles montrent qui a fait l’inspection, et que le responsable du site ou le propriétaire a vu le rapport.',
      },
    ],
  },
]

const offlineTitle = plain('Inspectez toute la journée sans internet')
const offlineDescription =
  'Dans les sous-sols, sur les toits et sur les sites isolés, il n’y a souvent pas de réseau. Formester garde chaque rapport sur le téléphone jusqu’à ce qu’il puisse être envoyé.'
const offlineSteps = [
  {
    title: 'Avant de partir',
    body: 'Activez l’option Work offline dans les paramètres du formulaire, puis ouvrez-le sur chaque téléphone tant que vous avez internet.',
  },
  {
    title: 'Sur place',
    body: 'Remplissez et envoyez les rapports l’un après l’autre. Le nombre dans le coin indique combien sont en attente.',
  },
  {
    title: 'De retour en ligne',
    body: 'Rouvrez le formulaire, et les rapports en attente sont envoyés dans vos résultats.',
  },
]
const offlinePhones = [
  {
    image: '3f6970f6db43cfee_offline-1-fill-in',
    alt: 'Un rapport d’inspection rempli sur un téléphone en mode avion, avec deux rapports précédents en attente d’envoi',
    caption: 'Remplir un rapport sans réseau',
  },
  {
    image: '196c3fc256fb5675_offline-2-saved',
    alt: 'Un téléphone en mode avion qui indique que le rapport est enregistré et sera envoyé dès qu’il y aura internet',
    caption: '3 rapports en attente d’envoi',
  },
]

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='if-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Créer un formulaire gratuit', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Ajoutez votre liste de contrôle',
    description:
      'Utilisez un champ Matrix pour la liste. Écrivez une ligne pour chaque point à inspecter, avec Conforme, Non conforme et N/A en colonnes.',
    rawHtml: shot(
      'df2a0409a82debd0_step-1-checklist',
      1180,
      600,
      'Un rapport d’inspection dans l’éditeur Formester, avec les réglages de la liste ouverts',
    ),
  },
  {
    id: 2,
    title: 'Posez des questions sur chaque problème',
    description:
      'Placez les questions sur un problème dans un champ Repeater Field, pour que l’inspecteur puisse en ajouter autant qu’il en trouve. Ajoutez ensuite un champ File Upload pour les photos et un champ Signature. L’offre Free comprend 100 Mo de stockage.',
    rawHtml: shot(
      'cf4387130dcdb073_step-2-findings',
      1180,
      600,
      'Les questions sur les constats d’un rapport d’inspection dans l’éditeur Formester',
    ),
  },
  {
    id: 3,
    title: 'Activez Work offline',
    description:
      'Cette option garde les rapports quand il n’y a pas d’internet. Elle se trouve dans les paramètres du formulaire, sous Navigation and display.',
    rawHtml: shot(
      '0dc1a21ef94aeb0d_step-3-work-offline',
      1000,
      620,
      'Paramètres de navigation dans Formester, avec l’option Work offline activée',
    ),
  },
  {
    id: 4,
    title: 'Partagez-le avec vos inspecteurs',
    description:
      'Il vous faut un compte gratuit pour publier. Envoyez le lien à votre équipe, ou imprimez le QR code et collez-le sur la machine, le véhicule ou la porte à inspecter.',
    rawHtml: shot(
      '5940199698b37c0a_step-4-share',
      1040,
      486,
      'L’onglet de partage dans Formester, avec le lien du formulaire et un bouton pour générer le QR code',
    ),
  },
]

const answersTitle = plain('Remplacez le bloc-notes et l’armoire à dossiers')
const answersRows = [
  {
    title: 'Partez de la liste papier que vous utilisez aujourd’hui',
    body: 'Joignez un PDF ou une photo de votre liste dans le cadre en haut de cette page. L’IA transforme les questions en champs que votre équipe peut remplir sur un téléphone.',
    bullets: [
      { text: 'Vérifiez les questions et changez ce que vous voulez avant de publier.' },
      {
        text: 'Pas encore de liste ? Notre modèle de rapport d’inspection existe aussi en PDF vierge et en fichier Word, en anglais.',
      },
    ],
    link: lp('/templates/inspection-report-template/'),
    linkText: 'Voir le modèle de rapport d’inspection (en anglais)',
    mediaHtml: shot(
      '5848fd0d81a370e6_paper-inspection-report',
      1100,
      898,
      'La première page d’un rapport d’inspection papier vierge, avec une liste de zones à cocher',
    ),
  },
  {
    title: 'Voyez toutes les inspections dans un tableau',
    body: 'Ouvrez les résultats dans Formester pour voir chaque site, inspecteur, date et résultat. Cherchez un site, filtrez par résultat ou exportez la liste en fichier CSV.',
    bullets: [
      { text: 'Recevez un e-mail dès qu’un rapport arrive.' },
      {
        text: 'Utilisez un workflow pour prévenir les bonnes personnes quand une inspection n’est pas conforme, et envoyer un formulaire d’action corrective.',
      },
      { text: 'Enregistrez chaque rapport en PDF avec votre propre mise en page, avec l’offre Business.' },
    ],
    link: lp('/workflow-templates/inspection-checklist-corrective-action/'),
    linkText: 'Voir le workflow d’action corrective (en anglais)',
    mediaHtml: shot(
      'c7208172f18f3008_inspection-results',
      1500,
      384,
      'Rapports d’inspection dans Formester, avec une ligne par site indiquant l’inspecteur, la date et le résultat global',
    ),
  },
]

const compareTitle = plain('Formester, Google Forms ou le papier ?')
const compareDescription =
  'Le papier suffit pour un seul contrôle. Un formulaire en ligne aide quand vous avez plusieurs sites, plusieurs inspecteurs ou d’anciens rapports à retrouver.'
const compareRows = [
  {
    feature: 'Sans internet',
    us: 'Garde les rapports sur le téléphone et les envoie plus tard',
    them: 'A besoin d’une connexion',
    them2: 'Fonctionne partout',
  },
  {
    feature: 'Photos',
    us: 'Dans le formulaire, sans compte',
    them: 'Dans le formulaire, après connexion à Google',
    them2: 'Séparées du rapport',
  },
  {
    feature: 'Signature',
    us: 'Champ de signature, offre Free comprise',
    them: 'Pas de question de signature',
    them2: 'Signé à la main',
  },
  {
    feature: 'Retrouver un ancien rapport',
    us: 'Un tableau avec recherche et filtres',
    them: 'Un résumé et une feuille Google Sheets',
    them2: 'Chercher dans le classeur',
  },
]

const testimonialsHeading = plain('Ce que l’on dit de Formester')
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'J’ai enfin trouvé Formester, et tant mieux. Pour la mise en page et la flexibilité des formulaires, Formester était meilleur que tous les autres.',
  },
  {
    id: 2,
    name: 'Bob L',
    position: 'Trustpilot review',
    comment:
      'Formester est le meilleur. Votre organisation aura l’air professionnelle et vos clients vous remercieront !',
  },
  {
    id: 3,
    name: 'BDunc',
    position: 'Trustpilot review',
    comment:
      'Ce programme est exactement ce qu’il nous fallait pour notre formulaire de configuration et de prix ! Super facile à créer et simple à utiliser.',
  },
  {
    id: 4,
    name: 'Jennifer Kerr B.',
    position: 'Founder & President, small business (G2 review)',
    comment: 'Formester a vraiment pensé à tout ce qui peut aider l’utilisateur comme l’entreprise. Merci beaucoup !!',
  },
  {
    id: 5,
    name: 'Ferenc Nagy',
    position: 'Trustpilot review',
    comment:
      'Formester est une entreprise incroyablement professionnelle. Ils sont très serviables et aident à résoudre rapidement tous les problèmes.',
  },
  {
    id: 6,
    name: 'John Kelly',
    position: 'Trustpilot review',
    comment:
      'Je connais peu d’entreprises qui feraient comme l’équipe de Formester. Ils sont tout simplement formidables et une vraie bénédiction pour nous.',
  },
]

const faqTitle = plain('Questions sur les formulaires d’inspection')
const faqList = [
  {
    id: 1,
    header: 'Qu’est-ce qu’un formulaire d’inspection ?',
    body: 'Un formulaire d’inspection est une liste de points à vérifier sur un site, un véhicule ou un équipement. L’inspecteur note chaque point, décrit les problèmes et signe. Le formulaire rempli devient le rapport d’inspection.',
  },
  {
    id: 2,
    header: 'La création de formulaires d’inspection avec Formester est-elle gratuite ?',
    body: 'Oui. L’offre Free de Formester comprend des formulaires illimités, des réponses illimitées, les signatures, les formulaires hors ligne et 100 Mo de stockage. Si vos inspecteurs prennent beaucoup de photos, il vous faudra peut-être l’espace supplémentaire d’une offre payante.',
  },
  {
    id: 3,
    header: 'Puis-je utiliser Formester comme application d’inspection mobile ?',
    body: 'Oui. Un formulaire Formester s’ouvre dans le navigateur du téléphone et, avec Work offline activé, les inspecteurs peuvent l’ajouter à l’écran d’accueil et l’ouvrir comme une application. Il n’y a rien à télécharger dans une boutique d’applications.',
  },
  {
    id: 4,
    header: 'Combien d’inspections puis-je faire hors ligne avec Formester avant d’avoir besoin d’internet ?',
    body: 'Dans Formester, vous pouvez enregistrer plusieurs rapports à la suite hors ligne. Le formulaire indique combien sont en attente. Rouvrez-le quand vous avez une connexion, et attendez que les rapports soient envoyés avant d’effacer les données du navigateur.',
  },
  {
    id: 5,
    header: 'Plusieurs inspecteurs peuvent-ils utiliser le même formulaire Formester ?',
    body: 'Oui. Partagez un lien, et chaque inspecteur remplit le formulaire sur son propre téléphone. Aucun compte Formester n’est nécessaire, et tous les rapports arrivent dans le même tableau.',
  },
  {
    id: 6,
    header: 'Un formulaire Formester peut-il afficher d’autres questions quand un point n’est pas conforme ?',
    body: 'Oui, avec toutes les offres, y compris Free. La logique conditionnelle de Formester affiche ou masque une question selon une réponse précédente. Par exemple, les questions sur les réparations n’apparaissent que si le résultat global est « Non conforme ».',
  },
  {
    id: 7,
    header: 'Puis-je enregistrer un rapport d’inspection Formester en PDF ?',
    body: 'Oui, avec l’offre Business. Vous concevez le PDF avec votre logo et votre mise en page, et Formester le remplit avec les réponses de chaque inspection.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Créer un formulaire gratuit', type: 'Primary', showArrow: true }]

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
    { property: 'og:image', content: META_IMAGE },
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
    name: 'Application d’inspection Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
      { '@type': 'ListItem', position: 2, name: 'Application d’inspection', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped src="../assets/css/pages/intake-form.css"></style>
<style scoped>
.insp-sample {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-8);
}
.insp-sample__frame {
  margin-bottom: var(--space-6);
  padding: var(--space-4);
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  background: var(--violet-50);
}
.insp-sample__frame img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px;
  box-shadow: var(--shadow-lg);
}
.insp-offline {
  padding: var(--space-16) var(--space-6);
  background: var(--bg-primary);
}
.insp-offline__grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: var(--space-12);
  align-items: center;
}
.insp-offline__steps {
  margin: var(--space-8) 0 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.insp-offline__steps li {
  position: relative;
  padding-left: 52px;
  counter-increment: step;
}
.insp-offline__steps li + li {
  margin-top: var(--space-6);
}
.insp-offline__steps li::before {
  content: counter(step);
  position: absolute;
  top: 0;
  left: 0;
  width: 34px;
  height: 34px;
  border-radius: var(--r-full);
  background: var(--violet-50);
  color: var(--violet-500);
  font-weight: 600;
  line-height: 34px;
  text-align: center;
}
.insp-offline__steps h3 {
  margin: 0 0 var(--space-1);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--fg-1);
}
.insp-offline__steps p {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: var(--fg-2);
}
.insp-offline__more {
  margin: var(--space-8) 0 0;
  color: var(--fg-2);
}
.insp-offline__more a {
  color: var(--violet-500);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.insp-offline__phones {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-8);
  padding: var(--space-8);
  border-radius: var(--r-2xl);
  background: var(--violet-50);
}
.insp-offline__phones figure {
  margin: 0;
}
.insp-offline__phones img {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 18px 28px rgb(29 20 51 / 18%));
}
.insp-offline__phones figcaption {
  margin-top: var(--space-4);
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
  color: var(--fg-2);
}
@media (max-width: 480px) {
  .insp-offline__phones {
    gap: var(--space-4);
    padding: var(--space-4);
  }
}
@media (max-width: 800px) {
  .insp-sample,
  .insp-offline__grid {
    grid-template-columns: 1fr;
  }
}
</style>
