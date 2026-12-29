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
      description="Choisissez le modèle le plus proche des demandes que vous recevez, puis changez les questions, les couleurs et le logo. Les modèles sont en anglais."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Voyez tous les
      <NuxtLink :to="lp('/templates/categories/contact-forms/')"
        >modèles de formulaires de contact (en anglais)</NuxtLink
      >, ou trouvez des idées de design dans ces
      <NuxtLink :to="lp('/blog/contact-form-design-tips-best-practices-and-examples/')"
        >exemples de formulaires de contact (en anglais)</NuxtLink
      >.
    </p>

    <StickyStepsSection
      id="how-it-works"
      badge="Comment ça marche"
      heading="Comment créer un formulaire de contact pour votre site"
      description="Commencez avec le champ en haut de cette page ou avec un modèle. Choisissez ensuite qui reçoit les réponses et ajoutez le formulaire à votre site."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <CardGrid
      id="websites"
      eyebrow="Compatible avec votre site"
      description="Copiez le code de l’onglet Embed et collez-le dans votre page. Le formulaire s’adapte aux téléphones et aux ordinateurs."
      columns="3"
      :title="websitesTitle"
      :cards="websiteCards"
      class="page-component-item"
    />
    <p class="if-note">
      Vous écrivez votre propre HTML ? Comparez les autres façons de
      <NuxtLink :to="lp('/blog/how-to-create-a-contact-form/')">créer un formulaire de contact (en anglais)</NuxtLink>.
    </p>

    <AlternatingRows
      id="responses"
      eyebrow="Après la prise de contact"
      background="var(--gray-25, #fcfcfd)"
      :title="responsesTitle"
      :rows="responsesRows"
      class="page-component-item"
    />
    <p class="if-note cfg-note">
      Avec l’offre Business, vous pouvez aussi envoyer
      <a :href="lp('/integrations/asana/') + '#capabilities'">les demandes de projet vers Asana (en anglais)</a> sous
      forme de nouvelles tâches.
    </p>

    <ComparisonTable
      id="compare"
      eyebrow="Comparatif"
      colThem="Jotform"
      colThem2="Contact Form 7"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Consultez la comparaison complète entre
      <NuxtLink :to="lp('/jotform-alternative/')">Formester et Jotform</NuxtLink>, ou comparez les
      <NuxtLink :to="lp('/blog/best-contact-form-plugins-for-wordpress/')"
        >extensions de formulaire de contact pour WordPress (en anglais)</NuxtLink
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
      badge="Gratuit pour commencer"
      heading="Ajoutez un formulaire de contact à votre site dès aujourd’hui"
      description="Créez votre formulaire gratuitement, choisissez qui reçoit les réponses et collez-le dans votre page."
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
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const PAGE_URL = 'https://formester.com/fr/creer-un-formulaire-de-contact/'
const META_TITLE = 'Créer un formulaire de contact gratuit | Formester'
const META_DESCRIPTION =
  'Créez un formulaire de contact gratuit pour votre site. Décrivez votre besoin, choisissez qui reçoit les réponses et ajoutez-le à WordPress, Wix ou ailleurs.'
const DATE_MODIFIED = '2026-12-29'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const IMAGE_BASE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]
const image = (file, width, height, alt, className = 'if-shot') =>
  `<img src='${IMAGE_BASE}${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='${className}' />`

const heroTitle = [
  { text: 'Créer un ', highlight: false, color: '#000000', bold: false },
  { text: 'formulaire de contact', highlight: true, color: '#000000', bold: false },
  { text: ' en ligne pour votre site', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Dites pourquoi on vous contacte, et l’IA crée le formulaire de contact. Ajoutez-le gratuitement à votre site et recevez un e-mail quand quelqu’un vous écrit.'
const heroPlaceholder =
  'Décrivez votre formulaire de contact. Exemple : Un formulaire de contact pour une entreprise de plomberie. Demande le nom, le téléphone, l’adresse et ce qu’il faut réparer.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Site d’entreprise',
    text: 'Crée un formulaire de contact pour le site d’une petite entreprise. Demande le nom, l’e-mail et le téléphone (facultatif). Ajoute une question sur le sujet avec Ventes, Assistance et Autre. Termine par un champ de message et un bouton Envoyer le message.',
  },
  {
    id: 2,
    label: 'Demande de devis',
    text: 'Crée un formulaire de demande de devis pour une entreprise de rénovation. Demande le nom, l’e-mail, le téléphone, le service souhaité, une fourchette de budget et la date de début des travaux. Ajoute un champ pour les détails du projet et un import de fichiers pour les photos.',
  },
  {
    id: 3,
    label: 'Service client',
    text: 'Crée un formulaire de contact pour le service client d’une boutique en ligne. Demande le nom, l’e-mail, le numéro de commande et le type de problème : Livraison, Retour, Article endommagé ou Autre. Ajoute un champ de message et un import de fichiers pour les photos.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Offre Free' },
  { id: 2, text: 'Sans carte bancaire' },
  { id: 3, text: 'Sans coder' },
]

const templatesTitle = plain('Formulaires de contact gratuits pour votre site')
const template = (title, body, slug, file, height, alt) => ({
  title,
  body,
  mockHtml: image(file, 1600, height, alt, 'cfg-form'),
  link: lp(`/templates/${slug}/`),
  linkText: 'Voir le modèle',
})
const templateCards = [
  template(
    'Formulaire de contact simple',
    'Pour tout site où une seule personne lit les réponses.',
    'contact-form-template-1660',
    '922c8ca1e01a4135_simple-contact-form.fr',
    1300,
    'Formulaire de contact simple avec nom, e-mail, téléphone, une question et un champ pour les détails',
  ),
  template(
    'Formulaire de contact avec sujets',
    'Pour les équipes qui répondent aux questions commerciales, d’assistance et de presse.',
    'contact-form',
    '3f9c6d95b6d94a22_contact-form-with-topics.fr',
    1302,
    'Formulaire de contact avec une liste de sujets, pour que la bonne personne lise la réponse',
  ),
  template(
    'Formulaire de demande',
    'Pour les entreprises avec plusieurs services ou agences.',
    'inquiry-form',
    '0e0ce69093a7d8e6_inquiry-form-by-department.fr',
    1318,
    'Formulaire de demande où le visiteur choisit un service et une agence',
  ),
  template(
    'Formulaire de demande de devis',
    'Pour les services dont le prix dépend du travail à faire.',
    'quote-form',
    '0cfcd768c04dbbd6_quote-request-form.fr',
    1282,
    'Formulaire de demande de devis avec le service, le budget, le délai et les détails du projet',
  ),
  template(
    'Formulaire de rappel',
    'Pour les visiteurs qui préfèrent parler au téléphone.',
    'call-back-form-template',
    '0c0ab84cda633abf_callback-request-form.fr',
    1076,
    'Formulaire de rappel avec un numéro de téléphone, une date et une heure',
  ),
  template(
    'Formulaire d’assistance',
    'Pour les problèmes de produit, avec une place pour une photo.',
    'technical-support-form-3069',
    'a6d36b03738d9b1f_support-contact-form.fr',
    1450,
    'Formulaire d’assistance technique avec le produit, la version, le problème et une photo',
  ),
]

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Créer un formulaire gratuit', type: 'Primary' }]
// Real screenshots from the Formester app (demo data).
const howSteps = [
  {
    id: 1,
    title: 'Vérifiez les questions',
    description:
      'Le nom, l’e-mail et le message suffisent pour la plupart des sites. Ajoutez une question sur le sujet si des personnes différentes répondent aux ventes et à l’assistance.',
    rawHtml: image(
      'c533c5f4d2f661a6_step-1-questions',
      1300,
      760,
      'Un formulaire de contact dans l’éditeur Formester, avec les réglages de la question sur le sujet ouverts',
    ),
  },
  {
    id: 2,
    title: 'Choisissez qui reçoit les réponses',
    description:
      'Vous recevez un e-mail pour chaque nouvelle réponse. Pour l’envoyer aussi à vos collègues, ouvrez Automate, puis Email Notifications, et ajoutez leurs adresses.',
    rawHtml: image(
      '52599de590344ea1_step-2-emails',
      1300,
      400,
      'Notifications par e-mail dans Formester avec une personne qui reçoit chaque réponse aussitôt',
    ),
  },
  {
    id: 3,
    title: 'Rédigez une réponse automatique',
    description:
      'La réponse automatique indique que vous avez bien reçu le message et quand vous répondrez. Elle part de votre propre compte e-mail, alors connectez-le d’abord.',
    rawHtml: image(
      '3f9142df199bd5bf_step-3-reply',
      1300,
      1009,
      'Une réponse automatique dans Formester qui remercie le visiteur et annonce une réponse sous un jour ouvré',
    ),
  },
  {
    id: 4,
    title: 'Ajoutez-le à votre site',
    description:
      'Publiez le formulaire et ouvrez l’onglet Embed. Affichez-le dans la page, en pop-up ou en barre latérale, puis cliquez sur View code et copiez le code.',
    rawHtml: image(
      'cbc1fcf1adc41f8b_step-4-embed',
      1300,
      760,
      'L’onglet Embed de Formester avec un aperçu du formulaire de contact et une liste de créateurs de sites',
    ),
  },
]

const websitesTitle = plain('Ajoutez un formulaire de contact à n’importe quel site')
const websiteCards = [
  {
    title: 'WordPress',
    body: 'Installez l’extension Formester ou collez le code dans une page.',
    link: lp('/blog/how-to-add-a-wordpress-contact-form-without-a-plugin/'),
    linkText: 'Guide WordPress (en anglais)',
  },
  {
    title: 'Wix',
    body: 'Utilisez l’application Formester pour Wix ou collez le code.',
    link: lp('/blog/how-to-embed-online-forms-in-wix-website/'),
    linkText: 'Guide Wix (en anglais)',
  },
  {
    title: 'Shopify',
    body: 'Collez le code dans une section Custom Liquid de votre boutique.',
    link: lp('/blog/how-to-add-custom-forms-in-shopify/'),
    linkText: 'Guide Shopify (en anglais)',
  },
  {
    title: 'Webflow',
    body: 'Faites glisser un élément Embed sur la page et collez le code.',
    link: lp('/blog/how-to-add-a-form-to-webflow/'),
    linkText: 'Guide Webflow (en anglais)',
  },
  {
    title: 'Canva',
    body: 'Choisissez Embed dans Elements et collez le code.',
    link: lp('/blog/how-to-add-a-contact-us-form-to-canva-website/'),
    linkText: 'Guide Canva (en anglais)',
  },
  {
    title: 'Tout autre site',
    body: 'Collez le code partout où votre site accepte du HTML, ou partagez un lien vers le formulaire.',
    link: lp('/features/embed-forms/'),
    linkText: 'Voir comment intégrer un formulaire',
  },
]

const responsesTitle = plain('Toutes les réponses au même endroit')
const responsesRows = [
  {
    title: 'Retrouvez n’importe quelle réponse plus tard',
    body: 'Les e-mails se perdent dans la boîte de réception. Formester enregistre aussi chaque réponse dans un tableau : toute votre équipe voit qui a écrit et ce qui a été demandé.',
    bullets: [
      { text: 'Cherchez un nom ou filtrez par sujet.' },
      { text: 'Téléchargez la liste au format CSV.' },
      { text: 'Activez reCAPTCHA ou Cloudflare Turnstile pour bloquer le spam, même avec l’offre Free.' },
    ],
    link: lp('/features/spam-protection/'),
    linkText: 'Voir comment bloquer le spam (en anglais)',
    mediaHtml: image(
      'a32d9a98aef9b6f9_results',
      1300,
      450,
      'Réponses à un formulaire de contact dans Formester, avec le nom, l’e-mail, le sujet et le message sur chaque ligne',
    ),
  },
  {
    title: 'Envoyez les réponses vers vos outils',
    body: 'Connectez le formulaire une seule fois, et chaque nouvelle réponse est ajoutée pour vous. Vous n’avez pas à recopier les noms et les adresses e-mail à la main.',
    bullets: [
      { text: 'Google Sheets, Slack, Notion et Mailchimp fonctionnent avec l’offre Free.' },
      { text: 'HubSpot est inclus dans les offres payantes.' },
      { text: 'Utilisez Zapier pour connecter d’autres applications.' },
    ],
    link: lp('/blog/how-to-send-contact-form-data-to-google-sheets-free/'),
    linkText: 'Envoyer les réponses vers Google Sheets (en anglais)',
    mediaHtml: image(
      '20443b22c6b5f96e_integrations',
      1300,
      760,
      'L’onglet des intégrations de Formester avec Airtable, Asana, Google Drive, Google Sheets et HubSpot',
    ),
  },
]

const compareTitle = plain('Formester, Jotform ou Contact Form 7 ?')
const compareDescription =
  'Jotform propose une offre gratuite avec des limites mensuelles. Contact Form 7 est une extension gratuite si votre site utilise WordPress.'
const compareRows = [
  {
    feature: 'Où ça fonctionne',
    us: 'Tout site, ou sous forme de lien',
    them: 'Tout site, ou sous forme de lien',
    them2: 'Sites WordPress',
  },
  {
    feature: 'Formulaires avec l’offre gratuite',
    us: 'Illimités',
    them: '5',
    them2: 'Pas d’offres, l’extension est gratuite',
  },
  {
    feature: 'Réponses avec l’offre gratuite',
    us: 'Illimités',
    them: '100 par mois',
    them2: 'Envoyées à votre adresse e-mail',
  },
  {
    feature: 'Réponse automatique',
    us: 'Avec votre propre message',
    them: 'Avec votre propre message',
    them2: 'Avec votre propre message',
  },
  {
    feature: 'Où les réponses sont enregistrées',
    us: 'Dans un tableau avec recherche et filtres',
    them: 'Dans votre compte, jusqu’à 500 avec l’offre gratuite',
    them2: 'Nécessite une autre extension, comme Flamingo',
  },
]

const testimonialsHeading = plain('Ce que l’on dit de Formester')
const testimonials = [
  {
    id: 1,
    name: 'Mark J.',
    position: 'Webmaster, small business (G2 review)',
    comment:
      'Formester est une solution complète, simple à intégrer, de formulaire vers e-mail, qui offre toutes les fonctions dont mon site a besoin.',
  },
  {
    id: 2,
    name: 'Dr. Michele Ross',
    position: 'Founder, Infused Health',
    comment:
      'J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'J’ai enfin trouvé Formester, et tant mieux. Pour la mise en page et la flexibilité des formulaires, Formester était meilleur que tous les autres.',
  },
]

const faqTitle = plain('Questions sur le formulaire de contact')
const faqList = [
  {
    id: 1,
    header: 'Qu’est-ce qu’un formulaire de contact en ligne ?',
    body: 'Un formulaire de contact en ligne est un court formulaire sur votre site qui permet de vous envoyer un message. Vous n’avez pas à afficher votre adresse e-mail, et vous choisissez les informations à demander.',
  },
  {
    id: 2,
    header: 'Le générateur de formulaire de contact de Formester est-il gratuit ?',
    body: 'Oui. L’offre Free de Formester comprend un nombre illimité de formulaires et de réponses, les notifications par e-mail et le générateur de formulaire IA. Les formulaires gratuits affichent un petit badge « Made with Formester », que vous pouvez retirer avec une offre payante.',
  },
  {
    id: 3,
    header: 'Puis-je créer un formulaire de contact pour mon site sans coder ?',
    body: 'Oui. Décrivez le formulaire ou choisissez un modèle dans Formester, puis modifiez-le en cliquant sur les questions. Pour l’ajouter à votre site, vous copiez un seul code et le collez dans votre page.',
  },
  {
    id: 4,
    header: 'Où arrivent les réponses à mon formulaire de contact Formester ?',
    body: 'Formester vous envoie chaque nouvelle réponse par e-mail et l’enregistre dans vos résultats. Vous pouvez ajouter d’autres destinataires, ou envoyer les réponses vers Google Sheets, Slack et d’autres outils.',
  },
  {
    id: 5,
    header: 'Comment éviter le spam sur mon formulaire de contact ?',
    body: 'Ajoutez reCAPTCHA ou Cloudflare Turnstile à votre formulaire Formester. Les deux sont inclus dans l’offre Free. Les offres payantes ont aussi une protection anti-spam par IA, qui vérifie le contenu du message.',
  },
  {
    id: 6,
    header: 'Peut-on joindre un fichier à un formulaire de contact Formester ?',
    body: 'Oui. Ajoutez une question d’import de fichiers pour des photos, des captures d’écran ou des documents. L’offre Free comprend 100 Mo de stockage de fichiers.',
  },
  {
    id: 7,
    header: 'Puis-je utiliser un formulaire de contact sans site web ?',
    body: 'Oui. Chaque formulaire Formester a son propre lien et son QR code. Mettez le lien dans votre signature d’e-mail ou votre profil sur les réseaux sociaux, et imprimez le QR code sur une affiche ou une carte de visite.',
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
    name: 'Générateur de formulaire de contact Formester',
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
      { '@type': 'ListItem', position: 2, name: 'Créer un formulaire de contact', item: PAGE_URL },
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
/* Same height for every form picture, whatever the length of the form. */
.if-page :deep(.cfg-form) {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 5 / 4;
  object-fit: cover;
  object-position: top;
  border-radius: 12px;
}
.cfg-note {
  max-width: none;
  background: var(--gray-25, #fcfcfd);
}
</style>
