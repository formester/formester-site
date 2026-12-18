<template>
  <div>
    <HeroV2
      fullHeight
      description="Créez des formulaires simples ou automatisez des workflows en plusieurs étapes pour les demandes, les validations, les paiements et les documents. Gratuit et sans code."
      trustText="Réponses illimitées · Une aide humaine quand vous en avez besoin"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      :title="heroTitle"
      :buttons="signupButtons"
      class="page-component-item"
    />

    <FeatureShowcase class="page-component-item" />

    <TrustSeals
      label="Des entreprises de premier plan nous font confiance"
      :heading="`Plus de ${USER_COUNT} entreprises utilisent Formester`"
      description="Les équipes utilisent Formester pour collecter des données, créer des documents et automatiser le travail qui suit."
      showTrustBadges
      compact
      style="background-color: #fbfcfe"
      class="page-component-item"
    />

    <AiFormBuilderMotionSection class="page-component-item" />

    <CardCarousel
      badge="Pour toutes les équipes"
      heading="Un seul outil. Tous vos workflows."
      description="Découvrez comment Formester aide votre entreprise à grandir et à se développer efficacement."
      :usecases="usecases"
      class="page-component-item"
    />

    <IntegrationsShowcase title="S’intègre aux outils que vous utilisez déjà." class="page-component-item" />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <FaqSection :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Prêt en une minute"
      heading="Publiez votre prochain formulaire avant que votre café refroidisse."
      description="Formulaires et réponses illimités dans toutes les offres, avec une aide humaine quand vous en avez besoin."
      :trustText="`Plus de ${USER_COUNT} entreprises · Réponses illimitées · Support en direct`"
      :buttons="signupButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
// French home page (FMST-2786), translated from pages/index.vue. When the
// English page changes, `node scripts/check-translations.mjs` lists this page.
import CardCarousel from '@/components/v2/CardCarousel.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/v2/FeatureShowcase.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import AiFormBuilderMotionSection from '@/components/v2/AiFormBuilderMotionSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import { USER_COUNT } from '@/constants/userCount.fr'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const PAGE_URL = 'https://formester.com/fr/'
const TITLE = 'Créer un formulaire en ligne gratuit | Formester'
const DESCRIPTION =
  'Créez des formulaires en ligne gratuits avec l’IA, recevez des réponses illimitées, automatisez validations, paiements et PDF. Sans code ni carte bancaire.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const m = useMessages()

const heroTitle = [
  { id: 1, text: 'Créez des formulaires en ligne pour ', highlight: false },
  { id: 2, text: 'chaque processus de votre entreprise', highlight: true },
]

const signupButtons = [
  { id: 1, link: m.value.links.signup, text: 'Créer un formulaire gratuit', type: 'Primary', showArrow: true },
]

const usecases = [
  {
    id: 13,
    category: 'Ressources humaines',
    description:
      'Collectez des documents, préparez la paie et automatisez les questionnaires d’accueil, pour plusieurs services à la fois.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#CA8A04"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF9C3',
  },
  {
    id: 15,
    category: 'Marketing',
    description:
      'Générez des leads, recueillez les inscriptions à vos événements et menez vos enquêtes de satisfaction client sans difficulté.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#D97706"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF3C7',
  },
  {
    id: 18,
    category: 'Éducation',
    description:
      'Créez des quiz, des sondages et des formulaires de feedback pour vos élèves et vos équipes avec un éditeur glisser-déposer facile à prendre en main.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#16A34A"><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12v5c3.33 2 8.67 2 12 0v-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#DCFCE7',
  },
  {
    id: 14,
    category: 'Informatique et opérations',
    description: 'Simplifiez les tickets internes, le suivi des bugs et les demandes de matériel.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#7C3AED"><rect x="2" y="3" width="20" height="5" rx="1" stroke="currentColor" stroke-width="1.8"/><rect x="2" y="11" width="20" height="5" rx="1" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="5.5" r="1" fill="currentColor"/><circle cx="6" cy="13.5" r="1" fill="currentColor"/></svg>',
    iconBg: '#EDE9FE',
  },
  {
    id: 16,
    category: 'Santé',
    description:
      'Recueillez en toute sécurité les fiches d’admission des patients, les formulaires de consentement et les demandes de rendez-vous.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#0D9488"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#CCFBF1',
  },
  {
    id: 17,
    category: 'Immobilier',
    description:
      'Gérez les dossiers de location, l’arrivée des nouveaux locataires et les états des lieux au même endroit.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#B45309"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF3C7',
  },
]

const testimonialsHeading = [{ id: 1, text: 'Ce que nos utilisateurs disent de Formester', highlight: false }]

// Translated from the English reviews on pages/index.vue; the section says so.
// Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    comment:
      'J’ai longtemps cherché un produit pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé beaucoup de logiciels, et bon nombre étaient difficiles à utiliser et longs à prendre en main. Formester, lui, a été très facile à configurer, et il est très agréable à utiliser ! Je le recommande vivement !',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
  },
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment: 'J’aime beaucoup Formester. C’est clair et simple, et ça fait bien ce que c’est censé faire.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore le logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester est très facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour nos appels à communications, l’inscription de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
  },
  {
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    comment:
      'Le générateur de formulaires IA de Formester a changé la vitesse à laquelle nous créons des formulaires. Avec l’éditeur glisser-déposer et les modèles générés par l’IA, je peux créer un sondage ou un sondage express en quelques minutes, pas en quelques heures. La logique conditionnelle, l’import de fichiers et des intégrations qui fonctionnent sans accroc le rendent très polyvalent, et les options de personnalisation donnent à chaque formulaire les couleurs de notre marque. Leur équipe support est exceptionnelle aussi. C’est le seul outil de formulaires et de sondages que nous recommandons.',
  },
  {
    id: 38,
    name: 'Bob',
    position: 'Senior Web Developer',
    comment:
      'Nous existons depuis plus de trente ans et nous n’avions jamais été satisfaits de nos formulaires avant de trouver Formester. Aujourd’hui, nos clients prennent vraiment plaisir à remplir et envoyer des formulaires en ligne. Si vous cherchez une plateforme pour créer des formulaires en ligne... ne cherchez plus : Formester est le meilleur. Vos clients vous remercieront !',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    comment:
      'J’utilise Formester pour créer mes formulaires et je suis très impressionné. La plateforme est riche en fonctionnalités… Ce qui les distingue vraiment, c’est leur service client exceptionnel (réponses en général en moins de 10 minutes). Les tarifs sont aussi très raisonnables… Je recommande vivement !',
  },
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    comment:
      'Formester est l’un des meilleurs outils de sondage sous-estimés… Il est extrêmement personnalisable… Leur support est génial… Je le recommande vivement à tous ceux qui cherchent une alternative aux créateurs de formulaires habituels.',
  },
]

const faqList = [
  {
    header: 'Qu’est-ce qu’un créateur de formulaires en ligne ?',
    body: 'C’est un outil qui permet de créer des formulaires sans coder. Formester est un créateur de formulaires en ligne avec IA : vous créez des formulaires, des sondages, des quiz et des workflows, vous collectez des réponses, vous automatisez des tâches et vous connectez vos formulaires à vos outils préférés.',
  },
  {
    header: 'Comment créer un formulaire en ligne gratuit ?',
    body: 'Avec Formester, vous commencez gratuitement, sans carte bancaire. Décrivez votre formulaire dans un prompt simple et l’IA le crée en entier, ou construisez-le vous-même dans l’éditeur glisser-déposer. Ajustez ensuite les champs et le design, puis partagez votre formulaire.',
  },
  {
    header: 'Formester est-il gratuit ?',
    body: 'Oui. Formester propose une offre gratuite pour créer et partager des formulaires avec les fonctionnalités essentielles. Vous pouvez passer à une offre supérieure à tout moment pour l’automatisation avancée, les intégrations et des limites d’utilisation plus élevées.',
  },
  {
    header: 'En quoi Formester est-il différent de Google Forms ou de Typeform ?',
    body: 'Formester propose des fonctionnalités avancées comme la création de formulaires par IA, la logique conditionnelle, l’encaissement de paiements, l’automatisation et des intégrations plus poussées, qui vont au-delà d’outils de base comme Google Forms et Typeform.',
  },
  {
    header: 'Puis-je créer des formulaires avec l’IA ?',
    body: 'Oui. Le créateur de formulaires IA de Formester génère des formulaires complets à partir de prompts simples. Vous personnalisez ensuite les champs, la logique et le design dans un éditeur glisser-déposer facile à utiliser.',
  },
  {
    header: 'Puis-je encaisser des paiements avec mes formulaires ?',
    body: 'Oui. Vous pouvez créer des formulaires de paiement pour encaisser des frais, des commandes et des abonnements grâce à des intégrations de paiement sécurisées. Formester vous permet d’encaisser des paiements de façon flexible et d’automatiser le processus.',
  },
  {
    header: 'Formester s’intègre-t-il à d’autres outils ?',
    body: 'Oui. Formester s’intègre à des outils populaires comme Google Sheets, Zapier, des CRM, des plateformes d’e-mailing et bien d’autres. Vous automatisez ainsi vos workflows et gérez vos données efficacement.',
  },
  {
    header: 'Formester est-il sûr pour collecter des données ?',
    body: 'Oui. Formester utilise une infrastructure sécurisée et des pratiques de protection des données pour protéger les envois de vos formulaires. Vous pouvez gérer les autorisations, les accès et les données en toute sécurité.',
  },
  {
    header: 'Qui peut utiliser Formester ?',
    body: 'Formester est conçu pour les entreprises, les marketeurs, les équipes RH, les enseignants, les startups et les créateurs qui veulent créer des formulaires intelligents et automatiser la collecte de données sans coder.',
  },
  {
    header: 'Faut-il savoir coder pour utiliser Formester ?',
    body: 'Non. Formester est un créateur de formulaires en ligne sans code, avec une interface glisser-déposer intuitive. Vous pouvez créer des formulaires, ajouter de la logique conditionnelle, automatiser des workflows et gérer les réponses sans aucune connaissance technique.',
  },
  {
    header: 'Puis-je personnaliser le design de mes formulaires ?',
    body: 'Oui. Vous pouvez personnaliser entièrement vos formulaires aux couleurs de votre marque avec des thèmes, des mises en page, des couleurs et des réglages de champs. Formester vous permet de créer des formulaires professionnels qui s’accordent avec votre site et l’identité de votre entreprise.',
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-12-18T00:00:00.000Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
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
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'créer un formulaire en ligne, formulaire en ligne gratuit, créateur de formulaire, générateur de formulaire, formulaire en ligne, créer un formulaire',
    },
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'fr',
    },
    {
      '@type': 'Organization',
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
          addressCountry: 'USA',
        },
      ],
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      url: PAGE_URL,
      name: 'Formester',
      image: 'https://formester.com/logo.svg',
      inLanguage: 'fr',
      description:
        'Formester est un créateur de formulaires en ligne avec IA. Il aide les entreprises et les créateurs à concevoir des formulaires, des sondages et des workflows avec automatisation, intégrations et un éditeur glisser-déposer.',
      offers: {
        '@type': 'Offer',
        url: 'https://formester.com/fr/tarifs/',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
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

<style scoped>
.page-component-item:nth-child(odd):not(:first-child):not(.cta-dark) {
  background-color: var(--gray-100);
}

.page-component-item:nth-child(even):not(.cta-dark) {
  background-color: var(--white);
}
</style>
