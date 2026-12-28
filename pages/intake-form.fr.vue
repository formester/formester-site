<template>
  <div class="if-page">
    <AiHero
      ref="hero"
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
      :label="`Plus de ${TEAM_COUNT} équipes nous font confiance dans le monde`"
      showTrustBadges
      class="page-component-item"
    />

    <CardGrid
      id="templates"
      eyebrow="Modèles"
      description="Choisissez celui qui se rapproche le plus de votre activité, puis changez les questions, les couleurs et le logo. Tous les modèles sont gratuits. Les modèles sont en anglais."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Voir tous les
      <NuxtLink :to="lp('/templates/categories/intake-forms/')">modèles de fiche client (en anglais)</NuxtLink>. Vous
      recueillez des données de patients ? Nous proposons aussi des
      <NuxtLink :to="lp('/hipaa-compliant-form-builder/')">formulaires conformes à la HIPAA (en anglais)</NuxtLink> avec
      un BAA signé.
    </p>

    <section id="example" class="if-sample page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Exemple" :title="sampleTitle" :description="sampleDescription" />
        <div class="if-sample__grid">
          <div class="if-sample__form">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/fc78cc6d3e815b12_sample-client-intake-form.webp"
              alt="Exemple de fiche client créée dans Formester et remplie pour une boulangerie, avec entreprise, service, objectif du projet, budget, date de début, import de fichiers et signature"
              width="900"
              height="2331"
              loading="lazy"
            />
          </div>
          <ul class="if-sample__list">
            <li v-for="item in sampleQuestions" :key="item.question" class="if-sample__item">
              <h3 class="if-sample__question">{{ item.question }}</h3>
              <p class="if-sample__why">{{ item.why }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="Comment ça marche"
      heading="Comment créer une fiche client en ligne"
      description="Décrivez votre formulaire dans le générateur de formulaire IA de Formester, utilisez un modèle ou partez d’un formulaire vierge. Vous pouvez modifier chaque question avant qu’un client ne la voie."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <section id="pdf-to-online-form" class="if-pdf page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Du papier au web" :title="pdfTitle" :description="pdfDescription" />
        <div class="if-pdf__grid">
          <figure class="if-pdf__figure">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/36a6a3a22d85204c_paper-intake-form.webp"
              alt="Une fiche client papier d’un studio d’architecture d’intérieur, avec une case vide pour chaque réponse"
              width="1100"
              height="944"
              loading="lazy"
              class="if-shot"
            />
            <figcaption>Le PDF que nous avons importé</figcaption>
          </figure>
          <LucideIcon name="arrow-right" :size="28" class="if-pdf__arrow" />
          <figure class="if-pdf__figure">
            <img
              src="https://formester-strapi.s3.ap-south-1.amazonaws.com/c5f8a7e3e22f71f2_online-intake-form-from-pdf.webp"
              alt="La même fiche en ligne dans Formester, avec des champs pour le prénom, le nom, l’e-mail et le téléphone"
              width="1100"
              height="944"
              loading="lazy"
              class="if-shot"
            />
            <figcaption>Le formulaire en ligne que Formester en a tiré</figcaption>
          </figure>
        </div>
        <div class="if-pdf__action">
          <FButton variant="secondary" size="lg" @click="hero.fillPrompt(PDF_PROMPT)">Essayer avec votre PDF</FButton>
        </div>
      </div>
    </section>

    <AlternatingRows
      id="answers"
      eyebrow="Une fois la fiche remplie"
      background="var(--gray-25, #fcfcfd)"
      :title="answersTitle"
      :rows="answersRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="compare"
      eyebrow="Comparaison"
      colThem="Google Forms"
      colThem2="PDF par e-mail"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Vous regardez aussi d’autres outils ? Lisez notre liste des
      <NuxtLink :to="lp('/blog/best-client-intake-form-software/')"
        >meilleurs logiciels de fiche client (en anglais)</NuxtLink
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
      heading="Obtenez les informations avant le premier appel"
      description="Créez votre fiche client gratuitement, envoyez un lien et gardez les réponses de tous vos clients au même endroit."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FButton from '@/components/UI/FButton.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import LucideIcon from '@/components/LucideIcon.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const PAGE_URL = 'https://formester.com/fr/fiche-client/'
const META_TITLE = 'Fiche client en ligne : créez-la gratuitement | Formester'
const META_DESCRIPTION =
  'Décrivez votre fiche client ou importez un PDF. L’IA crée le formulaire, vous l’ajustez et partagez le lien. Commencez gratuitement.'
const DATE_MODIFIED = '2026-12-24'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const PDF_PROMPT = 'Transforme mon PDF en formulaire en ligne. Garde les mêmes questions.'

const hero = useTemplateRef('hero')

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

const heroTitle = [
  { text: 'Créez votre ', highlight: false, color: '#000000', bold: false },
  { text: 'fiche client', highlight: true, color: '#000000', bold: false },
  { text: ' en ligne gratuitement', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Dites ce que vous devez savoir sur un nouveau client, un projet ou un fournisseur, et l’IA crée la fiche client. Vous pouvez aussi importer le PDF que vous utilisez aujourd’hui.'
const heroPlaceholder =
  'Décrivez votre fiche. Exemple : une fiche client pour un studio de design, avec des questions sur les services, le budget et la date de début.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Nouveau client',
    text: 'Crée une fiche client pour un studio de design. Demande le nom, l’e-mail, l’entreprise, le service souhaité, les objectifs du projet, la fourchette de budget, la date de début, un import de fichiers pour le logo ou le brief et une signature.',
  },
  {
    id: 2,
    label: 'Demande de projet',
    text: 'Crée une fiche projet pour les demandes des autres équipes. Demande le nom et l’e-mail du demandeur, le nom du projet, le problème à résoudre, la date limite, le budget et les fichiers utiles.',
  },
  {
    id: 3,
    label: 'Nouveau fournisseur',
    text: 'Crée une fiche fournisseur. Demande le nom de l’entreprise, la personne à contacter, l’e-mail, le téléphone, l’adresse professionnelle, les services proposés, le site web, un import de fichiers pour les documents et une signature.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Offre Free' },
  { id: 2, text: 'Sans carte bancaire' },
  { id: 3, text: 'Vos clients n’ont pas besoin de compte' },
]

const templatesTitle = plain('Modèles gratuits de fiche client')
const template = (title, body, slug) => ({ title, body, link: lp(`/templates/${slug}/`), linkText: 'Voir le modèle' })
const templateCards = [
  template(
    'Fiche client',
    'Pour les agences, les consultants et les coachs. Demande les coordonnées, l’entreprise, la formule et la date de début.',
    'client-intake-form',
  ),
  template(
    'Fiche projet',
    'Pour les nouvelles demandes de projet. Réunit les informations clés, le budget et le calendrier au même endroit.',
    'project-intake-form-12251',
  ),
  template(
    'Fiche fournisseur',
    'Pour les nouveaux fournisseurs. Réunit les coordonnées, les services et les accords.',
    'vendor-intake-form-12268',
  ),
  template(
    'Demande marketing',
    'Pour les demandes de campagne. Pose des questions sur le projet, ses objectifs et le budget.',
    'marketing-intake-form-12264',
  ),
  template(
    'Fiche client pour avocats',
    'Pour les cabinets spécialisés en dommages corporels. Réunit les informations sur la blessure et le dossier.',
    'personal-injury-intake-form-12255',
  ),
  template(
    'Fiche acquéreur immobilier',
    'Pour les agents immobiliers. Demande aux acheteurs leur budget et le type de logement souhaité.',
    'real-estate-buyer-intake-form-12262',
  ),
  template(
    'Fiche candidat',
    'Pour les équipes de recrutement. Réunit les informations de chaque candidat dans un formulaire.',
    'recruiting-intake-form-12257',
  ),
  template(
    'Fiche client pour coachs',
    'Pour les coachs et les entraîneurs. Demande l’objectif du client et son niveau d’activité.',
    'coaching-intake-form',
  ),
  template(
    'Fiche client pour salon de coiffure',
    'Pour les salons de coiffure. Demande l’historique des cheveux et les préférences du client.',
    'salon-client-intake-form-12260',
  ),
]

const sampleTitle = plain('Un exemple de fiche client, et la raison de chaque question')
const sampleDescription =
  'Les clients abandonnent les formulaires trop longs. Demandez seulement ce qu’il vous faut avant le premier appel et gardez le reste pour plus tard.'
const sampleQuestions = [
  {
    question: 'Nom et e-mail',
    why: 'Il vous les faut pour répondre. Rendez-les obligatoires, pour ne jamais recevoir une fiche sans moyen de répondre.',
  },
  {
    question: 'Entreprise',
    why: 'Vous pouvez vous renseigner sur l’entreprise avant l’échange. Laissez la question facultative, car certains clients n’en ont pas.',
  },
  {
    question: 'De quoi avez-vous besoin ?',
    why: 'Proposez vos services sous forme de choix. Le client répond d’un geste et vous pouvez trier les demandes par service.',
  },
  {
    question: 'Que doit vous apporter ce projet ?',
    why: 'Un client peut demander un nouveau site alors qu’il veut plus de réservations. Cette question vous donne le véritable objectif.',
  },
  {
    question: 'Fourchette de budget',
    why: 'Proposez des fourchettes, pour que l’on puisse répondre sans montant exact. Vous savez vite si le projet vous convient.',
  },
  {
    question: 'Quand souhaitez-vous commencer ?',
    why: 'Vous pouvez vérifier votre agenda avant de dire oui.',
  },
  {
    question: 'Fichiers utiles',
    why: 'Demandez le logo, le brief ou les photos dès maintenant, pour ne pas avoir à les réclamer par e-mail.',
  },
  {
    question: 'Signature',
    why: 'Ajoutez-la quand le client doit accepter quelque chose, comme vos conditions. Sinon, retirez-la.',
  },
]

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='if-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Créer une fiche gratuite', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Écrivez vos questions',
    description:
      'Commencez par les coordonnées, puis posez vos questions sur le projet. Utilisez une question à choix quand vous connaissez déjà les réponses probables, et rendez obligatoires celles dont vous ne pouvez pas vous passer.',
    rawHtml: shot(
      '9e397fa6a4f34ffc_step-1-questions',
      1180,
      600,
      'Une fiche nouveau client dans l’éditeur Formester, avec les choix de la question sur le besoin du client',
    ),
  },
  {
    id: 2,
    title: 'Demandez des fichiers et une signature',
    description:
      'Ajoutez un champ d’import de fichiers pour les documents et un champ de signature si le client doit signer. Les deux sont inclus dans l’offre Free, avec 100 Mo de stockage.',
    rawHtml: shot(
      '60ff30ead3b48eed_step-2-files-signature',
      1180,
      600,
      'Champs d’import de fichiers et de signature d’une fiche client dans l’éditeur Formester',
    ),
  },
  {
    id: 3,
    title: 'Choisissez qui reçoit un e-mail',
    description:
      'Ajoutez les personnes à prévenir quand une nouvelle fiche arrive. Avec une offre payante, vous pouvez ajouter une règle, pour que les demandes de branding aillent à une personne et les demandes de site web à une autre.',
    rawHtml: shot(
      '89016df0ac4730d1_step-3-emails',
      1100,
      336,
      'Notifications par e-mail dans Formester, avec une personne qui reçoit un e-mail juste après chaque envoi',
    ),
  },
  {
    id: 4,
    title: 'Publiez et envoyez le lien',
    description:
      'Il vous faut un compte gratuit pour publier. Copiez ensuite le lien dans vos e-mails, intégrez le formulaire à votre site ou imprimez un QR code pour l’accueil.',
    rawHtml: shot(
      '2437b1ffd114d17a_step-4-share',
      1040,
      489,
      'L’onglet de partage dans Formester avec le lien de la fiche, un bouton pour générer le QR code et des icônes de réseaux sociaux',
    ),
  },
]

const pdfTitle = plain('Transformez votre fiche client PDF en formulaire en ligne')
const pdfDescription =
  'Une fiche papier doit être imprimée, remplie, puis ressaisie. Joignez votre PDF ou une photo de la fiche dans le générateur de formulaire IA de Formester, et l’IA recrée les questions sous forme de champs à remplir sur un téléphone.'

const answersTitle = plain('Gardez les réponses de tous vos clients au même endroit')
const answersRows = [
  {
    title: 'Une ligne par client',
    body: 'Ouvrez les résultats dans Formester pour voir toutes les personnes qui ont rempli la fiche. Cherchez un nom, filtrez par service ou exportez la liste en fichier CSV.',
    bullets: [
      { text: 'Envoyez une réponse automatique, pour que le client sache que vous avez reçu sa fiche.' },
      { text: 'Utilisez un workflow pour envoyer un e-mail de bienvenue et un questionnaire de suivi.' },
      { text: 'Enregistrez chaque fiche en PDF avec votre propre mise en page, avec l’offre Business.' },
    ],
    link: lp('/workflow-templates/client-intake-form-onboarding/'),
    linkText: 'Voir le workflow d’accueil des clients (en anglais)',
    mediaHtml: shot(
      '2fa30f60df48edf0_answers',
      1700,
      376,
      'Réponses à la fiche client dans Formester, avec une ligne par client indiquant le nom, l’e-mail, l’entreprise et le service souhaité',
    ),
  },
]

const compareTitle = plain('Formester, Google Forms ou un PDF ?')
const compareDescription =
  'Google Forms convient pour quelques questions courtes. Ses limites apparaissent quand les clients doivent envoyer des fichiers ou signer un document.'
const compareRows = [
  {
    feature: 'Le client envoie des fichiers',
    us: 'Dans le formulaire, sans compte',
    them: 'Dans le formulaire, après connexion à Google',
    them2: 'En pièces jointes supplémentaires par e-mail',
  },
  {
    feature: 'Le client signe',
    us: 'Champ de signature, offre Free comprise',
    them: 'Pas de question de signature',
    them2: 'Imprime et scanne, ou utilise une application PDF',
  },
  {
    feature: 'Vos réponses',
    us: 'Un tableau avec recherche et filtres',
    them: 'Un résumé et une feuille Google Sheets',
    them2: 'Un fichier séparé par client',
  },
  {
    feature: 'Apparence',
    us: 'Vos couleurs, vos polices et votre logo',
    them: 'Image d’en-tête, couleur du thème et polices',
    them2: 'Tout ce que vous savez mettre en page',
  },
]

const testimonialsHeading = plain('Ce que l’on dit de Formester')
const testimonials = [
  {
    id: 1,
    name: 'Jennifer Kerr B.',
    position: 'Founder & President, small business (G2 review)',
    comment:
      'Avec Formester, il est super facile de créer des formulaires et d’en partager le lien avec nos clients, nos membres et notre personnel.',
  },
  {
    id: 2,
    name: 'Bob L',
    position: 'Trustpilot review',
    comment:
      '… des clients qui AIMENT vraiment remplir et envoyer des formulaires en ligne. … Votre organisation aura l’air professionnelle et vos clients vous remercieront !',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'J’ai essayé 5 ou 6 autres solutions … Pour la mise en page et la flexibilité des formulaires, Formester était meilleur que toutes les autres.',
  },
  {
    id: 4,
    name: 'J Smith',
    position: 'Trustpilot review',
    comment:
      'C’est de loin le meilleur créateur de formulaires en ligne que j’aie rencontré, et j’en ai utilisé beaucoup ces dix dernières années !!',
  },
  {
    id: 5,
    name: 'Linda S.',
    position: 'PhD Researcher (Capterra review)',
    comment: 'Je n’ai plus à passer des heures à créer des formulaires, car l’IA le fait pour moi.',
  },
  {
    id: 6,
    name: 'Ferenc Nagy',
    position: 'Trustpilot review',
    comment:
      'J’ai pu personnaliser entièrement mon formulaire de devis selon mes besoins. J’imagine mal un meilleur programme de création de formulaires.',
  },
  {
    id: 7,
    name: 'BDunc',
    position: 'Trustpilot review',
    comment:
      'Ce programme est exactement ce qu’il nous fallait pour notre formulaire de configuration et de prix ! Super facile à créer et simple à utiliser.',
  },
  {
    id: 8,
    name: 'John Kelly',
    position: 'Trustpilot review',
    comment:
      'Je n’aime pas parler à une machine ou à une IA, mais ici on parle à une personne en temps réel … Je le recommande vivement !',
  },
]

const faqTitle = plain('Questions sur la fiche client')
const faqList = [
  {
    id: 1,
    header: 'Qu’est-ce qu’une fiche client ?',
    body: 'Une fiche client réunit les informations dont vous avez besoin avant de travailler avec quelqu’un. Elle demande en général les coordonnées, le besoin du client, son budget et la date de début souhaitée. On l’appelle aussi fiche de renseignement client ou questionnaire client.',
  },
  {
    id: 2,
    header: 'La création d’une fiche client avec Formester est-elle gratuite ?',
    body: 'Oui. L’offre Free de Formester comprend des formulaires illimités, des réponses illimitées, les signatures et 100 Mo de stockage. Les formulaires gratuits affichent un petit badge « Made with Formester », que vous pouvez retirer avec une offre payante.',
  },
  {
    id: 3,
    header: 'Puis-je créer une fiche client sur Formester sans m’inscrire ?',
    body: 'Sur cette page de Formester, vous pouvez créer une fiche client et en voir l’aperçu sans compte. Pour la publier et recueillir des réponses, il vous faut un compte gratuit. Aucune carte bancaire n’est demandée.',
  },
  {
    id: 4,
    header: 'Les clients ont-ils besoin d’un compte Formester pour remplir la fiche ?',
    body: 'Non. Les clients ouvrent votre lien Formester sur un téléphone ou un ordinateur, remplissent la fiche et l’envoient. Ils n’ont ni à se connecter ni à installer quoi que ce soit.',
  },
  {
    id: 5,
    header: 'Formester peut-il transformer un document Word en fiche client en ligne ?',
    body: 'Oui, si vous enregistrez d’abord le document Word en PDF. Le générateur de formulaire IA de Formester lit les PDF et les images jusqu’à 10 Mo chacun, mais pas les fichiers Word.',
  },
  {
    id: 6,
    header: 'Une fiche client Formester peut-elle afficher des questions différentes selon le client ?',
    body: 'Oui, avec toutes les offres payantes. La logique conditionnelle de Formester affiche ou masque une question selon une réponse précédente. Par exemple, seuls les clients qui choisissent « Site web » voient la question sur leur site actuel.',
  },
  {
    id: 7,
    header: 'Les clients peuvent-ils enregistrer une fiche Formester et la terminer plus tard ?',
    body: 'Oui, avec l’offre Business. Formester enregistre ce qu’ils ont déjà rempli, et ils peuvent revenir terminer la fiche.',
  },
  {
    id: 8,
    header: 'Puis-je utiliser Formester pour des fiches patient ?',
    body: 'Oui. Formester propose des formulaires conformes à la HIPAA, avec un Business Associate Agreement (BAA) signé, dans l’offre Enterprise. Parlez-nous-en avant de recueillir des données de patients, et nous mettrons tout en place avec vous.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Créer une fiche gratuite', type: 'Primary', showArrow: true }]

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
    name: 'Générateur de fiche client Formester',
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
      { '@type': 'ListItem', position: 2, name: 'Fiche client', item: PAGE_URL },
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
