<template>
  <div class="features-page">
    <featureHero />
    <featureContainer v-for="feature in features1" :key="feature.heading" :feature="feature" />
    <Testimonials :testimonials="randomTestimonials" />
    <featureContainer v-for="feature in features2" :key="feature.heading" :feature="feature" />
    <ThreeStepsCreateForm />
    <TemplateSection />
    <CallToActionSection />
  </div>
</template>

<script setup>
import featureHero from '@/components/features/featureHero.vue'
import featureContainer from '@/components/features/featureContainer.vue'
import { allTestimonials } from '@/constants/testimonials'
import Testimonials from '@/components/Testimonial.vue'
import TemplateSection from '@/components/TemplateSection.vue'

const PAGE_URL = 'https://formester.com/fr/fonctionnalites/'
const TITLE = 'Fonctionnalités de formulaire en ligne | Formester'
const DESCRIPTION =
  'Découvrez les fonctionnalités de formulaire de Formester : backend HTML, réponse automatique, anti-spam, analyses, logique conditionnelle et signature.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const features1 = [
  {
    heading: 'Backend de formulaire HTML',
    description:
      'Faire fonctionner vos formulaires HTML n’a jamais été aussi simple. Il suffit de pointer votre formulaire vers notre point de terminaison pour recevoir des envois en quelques minutes. En utilisateur avancé, vous gardez le contrôle total de l’apparence de votre formulaire web.',
    img: 'html-form',
    contents: [
      {
        title: 'Contrôle total',
        description:
          'Plus d’inquiétude si votre formulaire ne ressemble pas à votre site. Avec Formester, tout est sous contrôle. Stylisez vos formulaires et donnez-leur l’apparence que vous voulez. Aucune intégration ni aucun JavaScript requis.',
        img: 'control',
      },
      {
        title: 'Notification en temps réel',
        description:
          'Recevez une notification en temps réel à chaque envoi de formulaire. Gardez la main sur votre activité. Vous pouvez configurer Formester pour vous prévenir sur Slack, Gmail ou ailleurs.',
        img: 'notification',
      },
      {
        title: 'Intégration facile',
        description:
          'Si vous cherchez un formulaire qui fonctionne tout de suite, Formester est fait pour vous. Copiez simplement notre extrait de code et lancez-vous. Il faut moins de 5 minutes pour avoir un formulaire opérationnel sur votre site.',
        img: 'embedding',
      },
    ],
    link: 'html-form-backend',
  },
  {
    heading: 'Réponse automatique',
    description:
      'Envoyez automatiquement des réponses personnalisées à vos clients à chaque envoi de formulaire. Les e-mails se créent facilement avec notre éditeur d’e-mails intuitif. Vous pouvez aussi les personnaliser pour qu’ils partent de votre adresse e-mail personnelle.',
    img: 'auto-responder',
    contents: [
      {
        title: 'Marque blanche',
        description:
          'Donnez un ton personnel à vos e-mails en utilisant l’adresse e-mail de votre entreprise. Vous pouvez aussi choisir entre des e-mails HTML et des e-mails en texte brut.',
        img: 'label',
      },
      {
        title: 'Réponse personnalisée',
        description:
          'Les notifications peuvent inclure des champs issus des envois. Montrez à vos utilisateurs qu’ils comptent, avec des messages qui semblent écrits par de vraies personnes et non par un robot.',
        img: 'response',
      },
      {
        title: 'Suivi en temps réel',
        description:
          'Surveillez la façon dont les gens interagissent avec votre réponse automatique. Analysez des indicateurs utiles comme le taux d’ouverture et les clics sur les liens pour mieux comprendre le comportement des utilisateurs. Servez-vous de ces données pour adapter votre communication.',
        img: 'tracking',
      },
    ],
    link: 'autoresponder-email',
    bgPink: true,
  },
  {
    heading: 'Protection anti-spam',
    description:
      'Les formulaires web sont une cible facile pour le spam. Utilisez notre reCAPTCHA en un clic pour limiter le spam et garder votre liste propre, ou configurez votre propre Google reCAPTCHA pour un meilleur contrôle.',
    img: 'spam-protection',
    contents: [
      {
        title: 'reCAPTCHA en un clic',
        description:
          'Avec notre reCAPTCHA en un clic, bloquez le spam en quelques minutes. L’utilisateur est dirigé vers une page épurée sur Formester où il est vérifié comme humain.',
        img: 'one-click-recaptcha',
      },
      {
        title: 'reCAPTCHA personnalisé',
        description:
          'Gardez l’utilisateur sur la même page et augmentez vos chances de conversion. Notre philosophie a toujours été de garder les choses simples tout en donnant assez de contrôle à ceux qui en ont besoin.',
        img: 'custom-recaptcha',
      },
      {
        title: 'Filtres intelligents',
        description:
          'Notre base de données devient plus intelligente chaque jour. Nous utilisons l’apprentissage automatique pour repérer les envois de spam. Chacun de vos formulaires améliore nos prédictions.',
        img: 'filter',
      },
    ],
    link: 'spam-protection',
  },
]

const features2 = [
  {
    heading: 'Analyses puissantes',
    description:
      'Comprenez comment les utilisateurs interagissent avec votre formulaire. Trouvez des pistes pour améliorer l’engagement et augmenter la conversion. Repérez les tendances pour voir où les utilisateurs abandonnent et ce qui fonctionne chez vous.',
    img: 'powerful-analytics',
    contents: [
      {
        title: 'Mieux connaître vos clients',
        description:
          'Les données peuvent être filtrées par source de trafic, appareil, localisation, navigateur, système d’exploitation et d’autres facteurs importants. Avec votre compte d’analyse, vous pouvez étudier le comportement des utilisateurs et les statistiques dans le temps.',
        img: 'knowing-your-customers',
      },
      {
        title: 'Suivez votre trafic en l’analysant',
        description:
          'Le panneau de trafic vous montre en détail d’où viennent vos visiteurs, quelles plateformes technologiques ils utilisent et quels appareils ils emploient pour interagir avec votre formulaire.',
        img: 'analyzing-traffic',
      },
      {
        title: 'Obtenez des informations essentielles',
        description:
          'Le taux de conversion est essentiel. Quand il est bas, vous avez beaucoup de vues mais peu d’interactions. Cela indique que vos questions sont trop longues ou qu’il y a une marge d’amélioration.',
        img: 'insight',
      },
    ],
    link: 'form-analytics',
  },
  {
    heading: 'Logique conditionnelle',
    description:
      'Affichez ou masquez des questions et sautez des pages entières selon les réponses précédentes, pour que chacun ne voie que ce qui le concerne. Définissez les règles en quelques clics, sans code.',
    img: 'conditional-logic',
    contents: [
      {
        title: 'Passer à d’autres pages',
        description:
          'Pour collecter les données les plus fiables pour votre étude, vous pouvez poser des questions qui ne concernent pas chaque utilisateur et leur permettre de passer les pages sans intérêt pour eux dans votre sondage.',
        img: 'skip-to-other-pages',
      },
      {
        title: 'Passer aux questions de suivi',
        description:
          'Pour de meilleurs résultats, laissez vos répondants passer les questions qui ne les concernent pas dans votre sondage.',
        img: 'skip-to-follow-up-questions',
      },
      {
        title: 'Logique de saut',
        description:
          'Affichez uniquement les questions auxquelles vos répondants doivent répondre. Il suffit d’indiquer les conditions et de choisir dans la liste déroulante les champs à masquer.',
        img: 'skip-logic',
      },
    ],
    link: 'conditional-logic',
    bgPink: true,
  },
  {
    heading: 'Signature numérique',
    description:
      'Ajoutez facilement la signature électronique à votre formulaire en ligne avec Formester. La signature électronique est de plus en plus répandue ces dernières années, car elle offre un moyen pratique et efficace de signer des documents. Les signatures manuscrites traditionnelles peuvent le plus souvent être remplacées par des signatures électroniques.',
    img: 'digital-signature',
    contents: [
      {
        title: 'Rapidité et efficacité',
        description:
          'Obtenir une signature plus vite est l’un de ses plus grands avantages. Signer ce formulaire par voie électronique ne prend que quelques minutes.',
        img: 'speed-efficiency',
      },
      {
        title: 'Documents professionnels',
        description:
          'Créez des documents à l’aspect professionnel, avec l’identité visuelle et le logo de votre entreprise. Avec la fonction de domaine personnalisé, vous pouvez aller encore plus loin dans la personnalisation.',
        img: 'professional-document',
      },
      {
        title: 'Partage facile',
        description:
          'Un partage en un clic pour envoyer des documents à un ou à cent utilisateurs en moins d’une minute. Ils reçoivent le document dans leur boîte de réception, avec un lien pour le signer et le finaliser.',
        img: 'easy-sharing',
      },
    ],
    link: 'electronic-signature',
  },
]

// The English quotes are picked by id; these are their French translations.
// Names, job titles and companies stay in English.
const frenchQuotes = {
  1: 'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore ce logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et sur ceux de mon mari par des formulaires Formester.',
  2: 'Formester est vraiment facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour les appels à communications, les inscriptions de prospects, les retours d’expérience et les sondages, et rien ne pourrait être plus simple.',
  3: 'Chez Rumie, nous utilisons Formester pour recueillir les retours de nos éducateurs et de nos bénévoles. C’est intuitif, rapide et facile à partager.',
  4: 'Formester est assez simple pour les non-développeurs et assez sophistiqué pour les développeurs. Pouvoir choisir entre simplicité et complexité est, à mon avis, l’une des forces de ce produit. De plus, le fondateur est disponible pour répondre aux questions et aux doutes, ce qui n’arrive pas tous les jours.',
  5: 'Je cherchais depuis longtemps un produit pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé de nombreux logiciels et beaucoup se sont révélés difficiles à utiliser et longs à prendre en main. Formester, lui, était très simple à configurer, et l’utilisation est fluide ! Je le recommande vivement !',
  6: 'J’apprécie vraiment Formester. C’est clair et direct, et il fait bien ce qu’il est censé faire.',
}

// Get random testimonials
let randomTestimonials = (await allTestimonials).map((t) => ({ ...t, content: frenchQuotes[t.id] ?? t.content }))
const randIndex = Math.floor(Math.random() * (randomTestimonials.length - 2))
randomTestimonials = randomTestimonials.slice(randIndex, randIndex + 2)

// SEO
useLocalizedHead()

useHead({
  title: TITLE,
  meta: [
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
  ],
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
})

// JSON-LD
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'Corporation',
    '@id': 'https://acornglobus.com',
    name: 'Formester',
    description:
      'Inscrivez-vous dès maintenant pour essayer le meilleur créateur de formulaires sans code ! Créez de superbes formulaires HTML avec le créateur de formulaires HTML en ligne de Formester, facile à utiliser. Lancez-vous dès aujourd’hui !',
    logo: 'https://formester.com/logo.png',
    url: 'https://formester.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Delaware',
      addressCountry: 'United States',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': 'https://acornglobus.com',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Accueil',
        item: 'https://formester.com/fr/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Fonctionnalités',
        item: PAGE_URL,
      },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/features.css"></style>
