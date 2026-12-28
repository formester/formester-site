<template>
  <div>
    <HeroTabShowcase
      description="Vous cherchez une alternative à Typeform ? Formester vous offre une liberté totale de conception, des workflows avancés et un vrai rapport qualité-prix dans chaque offre."
      hideIcons
      :title="c0_title"
      :button="c0_button"
      :clickTriggers="c0_clickTriggers"
      :tabCardContent="c0_tabCardContent"
      class="page-component-item"
    />

    <TrustSeals :title="c1_title" :logos="c1_logos" class="page-component-item" />

    <Trustbadges :title="c2_title" :badges="c2_badges" class="page-component-item" />

    <FaqSection :title="c3_title" :faqList="c3_faqList" class="page-component-item" />

    <section v-for="table in compareTables" :id="table.id" :key="table.id" class="alt-cmp page-component-item">
      <div class="alt-cmp__inner">
        <SectionHeader :eyebrow="table.eyebrow" :title="table.title" :description="table.description" />
        <table class="alt-cmp__table" :class="`alt-cmp__table--${table.cols.length}`">
          <thead>
            <tr>
              <th scope="col"><span class="alt-cmp__sr">Fonctionnalité</span></th>
              <th v-for="col in table.cols" :key="col.key" scope="col" :class="{ 'alt-cmp__us': col.us }">
                <span class="alt-cmp__brand">{{ col.brand }}</span>
                {{ col.plan }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in table.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td
                v-for="(col, i) in table.cols"
                :key="col.key"
                :data-label="col.label || `${col.brand} ${col.plan}`"
                :class="{ 'alt-cmp__us': col.us }"
              >
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <MostUsedFeatures :itemList="c7_itemList" :heading="c7_heading" class="page-component-item" />

    <SimpleStepsCreate :title="c8_title" :itemList="c8_itemList" class="page-component-item" />

    <TemplateSection
      description="Partez de modèles gratuits de formulaires, de sondages et de quiz. Les modèles sont en anglais."
      :title="c9_title"
      :button="c9_button"
      :specificTemplate="c9_specificTemplate"
      class="page-component-item"
    />

    <TestimonialsV2
      description="Voyez pourquoi les clients choisissent Formester plutôt que Typeform, à chaque fois."
      note="Les témoignages ont été traduits de l’anglais."
      version="home"
      :heading="c10_heading"
      :testimonials="c10_testimonials"
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="Automatisez vos workflows sans écrire une ligne de code."
      :title="c11_title"
      class="page-component-item"
    />

    <Usecase
      description="Faites-en plus avec Formester."
      :title="c12_title"
      :usecase="c12_usecase"
      class="page-component-item"
    />

    <FaqSection :title="c13_title" :faqList="c13_faqList" class="page-component-item" />

    <CallToActionSection :ctaValue="c14_ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.fr'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroTabShowcase from '@/components/home/HeroTabShowcase/HeroTabShowcase.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import MostUsedFeatures from '@/components/home/MostUsedFeatures.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import SimpleStepsCreate from '@/components/features/SimpleStepsCreate.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import Usecase from '@/components/home/Usecases/Usecase.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/fr/alternative-typeform/'
const TITLE = 'Alternative Typeform gratuite : Formester, plus pour moins'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const DESCRIPTION =
  'Formester est une alternative Typeform gratuite : création par IA, design libre, domaines personnalisés, tous les types de champs sans surcoût, et plus encore.'

const c0_title = [
  {
    id: 2419,
    text: 'Formester, l’alternative Typeform qui en fait plus !',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = []
const c0_clickTriggers = []
const c0_tabCardContent = [
  {
    id: 38,
    navTitle: 'Création',
    title: 'Aucune limite sur les champs essentiels',
    image: {
      id: 2701,
      imageAlt: 'créateur de formulaires',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3984,
        name: '1.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '1_9f642a307b',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1300.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_9f642a307b.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:17:17.235Z',
        updatedAt: '2025-09-18T13:17:17.235Z',
      },
    },
    feature: [
      {
        id: 48,
        featureTitle:
          'Recevez des paiements et des fichiers avec l’offre Free. La logique de base pour afficher ou masquer des questions est aussi gratuite, et la logique avancée commence avec l’offre Personal.',
        icon: {
          id: 2709,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 47,
        featureTitle: 'Accédez à tous les types de champs, sans frais cachés.',
        icon: {
          id: 2710,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 46,
        featureTitle: 'Profitez d’outils avancés sans changer d’offre.',
        icon: {
          id: 2708,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 39,
    navTitle: 'Design',
    title: 'Un design à votre façon',
    image: {
      id: 2702,
      imageAlt: 'Capture d’écran de l’interface de création de formulaires de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3985,
        name: '2.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '2_e6efc9a171',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1285.31,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_e6efc9a171.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:17:48.574Z',
        updatedAt: '2025-09-18T13:17:48.574Z',
      },
    },
    feature: [
      {
        id: 50,
        featureTitle: 'Choisissez une mise en page en cartes ou sur une seule page.',
        icon: {
          id: 2711,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 52,
        featureTitle: 'Intégrez vos formulaires à n’importe quel site, sans accroc.',
        icon: {
          id: 2713,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 49,
        featureTitle: 'Reprenez facilement vos polices, couleurs et logos.',
        icon: {
          id: 2712,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 41,
    navTitle: 'Statistiques',
    title: 'Suivez et améliorez avec les statistiques',
    image: {
      id: 2703,
      imageAlt: 'statistiques',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3986,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '3_2332fe7668',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1074.86,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_2332fe7668.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:18:07.090Z',
        updatedAt: '2025-09-18T13:18:07.090Z',
      },
    },
    feature: [
      {
        id: 57,
        featureTitle: 'Repérez tout de suite où les gens abandonnent.',
        icon: {
          id: 2719,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 56,
        featureTitle: 'Consultez chaque réponse dans un tableau des envois.',
        icon: {
          id: 2717,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 55,
        featureTitle: 'Exportez vos données à tout moment pour une analyse plus poussée.',
        icon: {
          id: 2718,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 40,
    navTitle: 'Automatisations',
    title: 'Connectez vos outils facilement',
    image: {
      id: 2704,
      imageAlt: 'automatisations',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3987,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '3_7d3331b2bd',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1074.86,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_7d3331b2bd.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:18:24.848Z',
        updatedAt: '2025-09-18T13:18:24.848Z',
      },
    },
    feature: [
      {
        id: 53,
        featureTitle: 'Utilisez de puissantes intégrations avec Slack, Sheets et Zapier.',
        icon: {
          id: 2714,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 51,
        featureTitle: 'Automatisez des tâches et gagnez des heures de travail.',
        icon: {
          id: 2715,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 54,
        featureTitle: 'Restez efficace grâce à des déclencheurs simples et intelligents.',
        icon: {
          id: 2716,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
]
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 1407,
    text: `Utilisé par plus de ${USER_COUNT} utilisateurs dans le monde`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 2882,
    text: 'Pourquoi chercher une alternative à Typeform ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1267,
    header: 'Des tarifs élevés',
    body: 'Typeform fait partie des créateurs de formulaires les plus chers : il est difficile pour les petites entreprises ou les équipes attentives à leur budget d’accéder aux fonctionnalités avancées sans le faire exploser.',
    body_markdown:
      'Typeform fait partie des créateurs de formulaires les plus chers : il est difficile pour les petites entreprises ou les équipes attentives à leur budget d’accéder aux fonctionnalités avancées sans le faire exploser.',
    list: [],
  },
  {
    id: 1277,
    header: 'Une offre gratuite limitée',
    body: 'La version gratuite limite le nombre de questions et de réponses. Elle suffit rarement pour des sondages ou des quiz simples et oblige à passer à une offre payante plus tôt que prévu.',
    body_markdown:
      'La version gratuite limite le nombre de questions et de réponses. Elle suffit rarement pour des sondages ou des quiz simples et oblige à passer à une offre payante plus tôt que prévu.',
    list: [],
  },
  {
    id: 1278,
    header: 'Des fonctionnalités limitées sur les offres d’entrée de gamme',
    body: 'L’analyse des abandons, les formulaires multilingues et le suivi Google Analytics demandent tous l’offre Business, à 91 $ par mois, facturés annuellement.',
    body_markdown:
      'L’analyse des abandons, les formulaires multilingues et le suivi Google Analytics demandent tous l’offre Business, à 91 $ par mois, facturés annuellement.',
    list: [],
  },
  {
    id: 1279,
    header: 'Des inquiétudes sur la confidentialité des données',
    body: 'Toutes les données sont stockées sur les serveurs de Typeform, et le contrôle complet de la localisation des données n’existe qu’avec l’offre Enterprise, ce qui inquiète les organisations attachées à la confidentialité.',
    body_markdown:
      'Toutes les données sont stockées sur les serveurs de Typeform, et le contrôle complet de la localisation des données n’existe qu’avec l’offre Enterprise, ce qui inquiète les organisations attachées à la confidentialité.',
    list: [],
  },
  {
    id: 1280,
    header: 'Les défauts d’une seule question à la fois',
    body: 'Certains l’apprécient, mais beaucoup de personnes le trouvent lent et frustrant : on ne peut pas relire ou modifier facilement plusieurs réponses.',
    body_markdown:
      'Certains l’apprécient, mais beaucoup de personnes le trouvent lent et frustrant : on ne peut pas relire ou modifier facilement plusieurs réponses.',
    list: [],
  },
]
const c4_title = [
  {
    id: 1413,
    text: 'Comparaison des offres gratuites',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_title = [
  {
    id: 3056,
    text: 'Et pour les fonctionnalités avancées ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_title = [
  {
    id: 1414,
    text: 'Comparaison des tarifs',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
// Comparison tables. Competitor facts from the competitor's own pricing and help pages, as of October 2026.
// Formester plans and prices as on the English page; the amounts are the same, only the format is French.
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Offres gratuites',
    title: c4_title,
    description: 'Ce que vous obtenez pour 0 $ sur chaque plateforme.',
    cols: [
      { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
      { key: 'tf-free', brand: 'Typeform', plan: 'Free' },
    ],
    rows: [
      { label: 'Formulaires', values: ['Illimités', 'Illimités'] },
      { label: 'Réponses', values: ['Illimitées', '10 par mois'] },
      { label: 'Logique conditionnelle', values: ['Afficher ou masquer des questions', 'Incluse'] },
      { label: 'Champs masqués', values: ['Inclus', 'Inclus'] },
      { label: 'Création de formulaires par IA', values: ['2 formulaires par jour', 'Incluse'] },
      { label: 'Paiements avec Stripe ou PayPal', values: ['Inclus', 'Offres payantes uniquement'] },
      { label: 'Import de fichiers', values: ['100 Mo de stockage', 'Offres payantes uniquement'] },
      { label: 'Champ de signature', values: ['Inclus', 'Offres payantes uniquement'] },
      { label: 'Protection anti-spam reCAPTCHA', values: ['Incluse', 'Offres payantes uniquement'] },
      { label: 'Analyse des abandons', values: ['Incluse', 'Dès Business, 91 $/mois'] },
      { label: 'Suppression de la marque', values: ['Dès Personal, 12 $/mois', 'Dès Plus, 56 $/mois'] },
      { label: 'Téléchargement des réponses', values: ['Export CSV', 'Export vers un tableur'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Fonctionnalités avancées',
    title: c5_title,
    description:
      'L’offre la moins chère qui inclut chaque fonctionnalité. Les prix sont par mois, facturés annuellement.',
    cols: [
      { key: 'fm', brand: 'Offre nécessaire', plan: 'Formester', label: 'Formester', us: true },
      { key: 'tf', brand: 'Offre nécessaire', plan: 'Typeform', label: 'Typeform' },
    ],
    rows: [
      { label: 'Domaine personnalisé', values: ['Business, 45 $/mois', 'Enterprise uniquement'] },
      { label: 'Formulaires multilingues', values: ['Business, 45 $/mois', 'Business, 91 $/mois'] },
      { label: 'Google Analytics et Tag Manager', values: ['Personal, 12 $/mois', 'Business, 91 $/mois'] },
      { label: 'Kit de marque', values: ['Personal, 12 $/mois', 'Plus, 56 $/mois'] },
      { label: 'Paiements', values: ['Free', 'Basic, 28 $/mois'] },
      { label: 'Réponses inachevées', values: ['Business, 45 $/mois', 'Basic, 28 $/mois'] },
      { label: 'Accès à l’API', values: ['Business, 45 $/mois', 'Free'] },
      { label: 'Support par chat en direct', values: ['Free', 'Plus, 56 $/mois'] },
      { label: 'Support prioritaire', values: ['Business, 45 $/mois', 'Business, 91 $/mois'] },
    ],
  },
  {
    id: 'pricing',
    eyebrow: 'Tarifs',
    title: c6_title,
    description:
      'Les offres payantes côte à côte, en dollars américains (USD). Formester propose aussi une offre gratuite avec des réponses illimitées.',
    cols: [
      { key: 'tf-basic', brand: 'Typeform', plan: 'Basic' },
      { key: 'tf-plus', brand: 'Typeform', plan: 'Plus' },
      { key: 'tf-business', brand: 'Typeform', plan: 'Business' },
      { key: 'fm-personal', brand: 'Formester', plan: 'Personal', us: true },
      { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
    ],
    rows: [
      { label: 'Prix par mois, facturé annuellement', values: ['28 $', '56 $', '91 $', '12 $', '45 $'] },
      { label: 'Prix par mois, facturé mensuellement', values: ['39 $', '79 $', '129 $', '13 $', '49 $'] },
      {
        label: 'Réponses incluses par mois',
        values: ['100', '1 000', '10 000', 'Illimitées', 'Illimitées'],
      },
      { label: 'Utilisateurs', values: ['1', '3', '5', '1', '25 membres d’équipe'] },
      { label: 'Formulaires', values: ['Illimités', 'Illimités', 'Illimités', 'Illimités', 'Illimités'] },
      { label: 'Stockage des fichiers importés', values: ['1 Go', '2 Go', '4 Go', '1 Go', '50 Go'] },
      { label: 'Suppression de la marque', values: ['Non incluse', 'Incluse', 'Incluse', 'Incluse', 'Incluse'] },
    ],
  },
]
const c7_itemList = [
  {
    id: 2051,
    title: 'Domaines personnalisés',
    description: 'Hébergez vos formulaires sur votre propre domaine pour une expérience entièrement à vos couleurs.',
    description_markdown: null,
    icon: {
      id: 2722,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3782,
        name: '25785696.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '25785696_afa4df307a',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.95,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/25785696_afa4df307a.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:14:10.776Z',
        updatedAt: '2025-08-04T18:14:10.776Z',
      },
    },
    cardImage: {
      id: 2727,
      imageAlt: 'domaine personnalisé',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3926,
        name: '3_2 screen mockup (1).png',
        alternativeText: null,
        caption: null,
        width: 1174,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'large_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'large_3_2 screen mockup (1).png',
            path: null,
            size: 479.58,
            width: 1000,
            height: 991,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'small_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'small_3_2 screen mockup (1).png',
            path: null,
            size: 157.26,
            width: 500,
            height: 496,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'medium_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'medium_3_2 screen mockup (1).png',
            path: null,
            size: 304.74,
            width: 750,
            height: 744,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'thumbnail_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'thumbnail_3_2 screen mockup (1).png',
            path: null,
            size: 25.86,
            width: 157,
            height: 156,
          },
        },
        hash: '3_2_screen_mockup_1_8fdc29c7b2',
        ext: '.png',
        mime: 'image/png',
        size: 152.74,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_2_screen_mockup_1_8fdc29c7b2.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:06.467Z',
        updatedAt: '2025-09-03T01:29:06.467Z',
      },
    },
  },
  {
    id: 2053,
    title: 'Intégration facile',
    description: 'Ajoutez vos formulaires à n’importe quel site avec un simple extrait de code à copier-coller.',
    description_markdown: null,
    icon: {
      id: 2723,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3780,
        name: '2.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '2_a478ca0bb9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3.27,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_a478ca0bb9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T17:58:22.034Z',
        updatedAt: '2025-08-04T17:58:22.034Z',
      },
    },
    cardImage: {
      id: 2729,
      imageAlt: 'intégration',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3917,
        name: '3.png',
        alternativeText: null,
        caption: null,
        width: 593,
        height: 582,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_3_decaab2d39.png',
            hash: 'small_3_decaab2d39',
            mime: 'image/png',
            name: 'small_3.png',
            path: null,
            size: 150.95,
            width: 500,
            height: 491,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_3_decaab2d39.png',
            hash: 'thumbnail_3_decaab2d39',
            mime: 'image/png',
            name: 'thumbnail_3.png',
            path: null,
            size: 21.23,
            width: 159,
            height: 156,
          },
        },
        hash: '3_decaab2d39',
        ext: '.png',
        mime: 'image/png',
        size: 37.79,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_decaab2d39.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:33.473Z',
        updatedAt: '2025-09-03T01:28:33.473Z',
      },
    },
  },
  {
    id: 2052,
    title: 'Tableau des envois',
    description: 'Gérez toutes les réponses dans un tableau de bord simple et organisé.',
    description_markdown: null,
    icon: {
      id: 2724,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3785,
        name: '25785680.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '25785680_52367487a0',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.78,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/25785680_52367487a0.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:17:52.340Z',
        updatedAt: '2025-08-04T18:17:52.340Z',
      },
    },
    cardImage: {
      id: 2728,
      imageAlt: 'envois de formulaire',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3918,
        name: '2.png',
        alternativeText: null,
        caption: null,
        width: 593,
        height: 582,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_2_fd98de152d.png',
            hash: 'small_2_fd98de152d',
            mime: 'image/png',
            name: 'small_2.png',
            path: null,
            size: 128.28,
            width: 500,
            height: 491,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_2_fd98de152d.png',
            hash: 'thumbnail_2_fd98de152d',
            mime: 'image/png',
            name: 'thumbnail_2.png',
            path: null,
            size: 21.94,
            width: 159,
            height: 156,
          },
        },
        hash: '2_fd98de152d',
        ext: '.png',
        mime: 'image/png',
        size: 32.84,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_fd98de152d.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:35.734Z',
        updatedAt: '2025-09-03T01:28:35.734Z',
      },
    },
  },
  {
    id: 2055,
    title: 'Une logique sans limites',
    description:
      'Créez des formulaires plus intelligents avec des embranchements, des sauts de questions et des parcours conditionnels.',
    description_markdown: null,
    icon: {
      id: 2721,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3791,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '3_1533ef9e10',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 2.16,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_1533ef9e10.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:40:03.187Z',
        updatedAt: '2025-08-04T18:40:03.187Z',
      },
    },
    cardImage: {
      id: 2725,
      imageAlt: 'formulaires dynamiques',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3927,
        name: 'Frame 1171277235 (1).png',
        alternativeText: null,
        caption: null,
        width: 1186,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Frame_1171277235_1_c16d2e459b.png',
            hash: 'large_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'large_Frame 1171277235 (1).png',
            path: null,
            size: 467.48,
            width: 1000,
            height: 981,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Frame_1171277235_1_c16d2e459b.png',
            hash: 'small_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'small_Frame 1171277235 (1).png',
            path: null,
            size: 134.14,
            width: 500,
            height: 491,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Frame_1171277235_1_c16d2e459b.png',
            hash: 'medium_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'medium_Frame 1171277235 (1).png',
            path: null,
            size: 275.66,
            width: 750,
            height: 736,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Frame_1171277235_1_c16d2e459b.png',
            hash: 'thumbnail_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'thumbnail_Frame 1171277235 (1).png',
            path: null,
            size: 21.74,
            width: 159,
            height: 156,
          },
        },
        hash: 'Frame_1171277235_1_c16d2e459b',
        ext: '.png',
        mime: 'image/png',
        size: 135.6,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Frame_1171277235_1_c16d2e459b.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:07.487Z',
        updatedAt: '2025-09-03T01:29:07.487Z',
      },
    },
  },
  {
    id: 2054,
    title: 'Évolue avec votre équipe',
    description: 'Collaborez, partagez l’accès et grandissez sans atteindre de plafond d’utilisation.',
    description_markdown: null,
    icon: {
      id: 2720,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3781,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '3_a6e59b0281',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3.45,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_a6e59b0281.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T17:59:10.101Z',
        updatedAt: '2025-08-04T17:59:10.101Z',
      },
    },
    cardImage: {
      id: 2726,
      imageAlt: 'collaboration en équipe',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3925,
        name: 'Frame 1171277237 (2).png',
        alternativeText: null,
        caption: null,
        width: 1186,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Frame_1171277237_2_a21405b429.png',
            hash: 'large_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'large_Frame 1171277237 (2).png',
            path: null,
            size: 466.87,
            width: 1000,
            height: 981,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Frame_1171277237_2_a21405b429.png',
            hash: 'small_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'small_Frame 1171277237 (2).png',
            path: null,
            size: 140.42,
            width: 500,
            height: 491,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Frame_1171277237_2_a21405b429.png',
            hash: 'medium_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'medium_Frame 1171277237 (2).png',
            path: null,
            size: 281.6,
            width: 750,
            height: 736,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Frame_1171277237_2_a21405b429.png',
            hash: 'thumbnail_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'thumbnail_Frame 1171277237 (2).png',
            path: null,
            size: 23.54,
            width: 159,
            height: 156,
          },
        },
        hash: 'Frame_1171277237_2_a21405b429',
        ext: '.png',
        mime: 'image/png',
        size: 109.78,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Frame_1171277237_2_a21405b429.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:06.157Z',
        updatedAt: '2025-09-03T01:29:06.157Z',
      },
    },
  },
]
const c7_heading = [
  {
    id: 2424,
    text: 'Pourquoi choisir Formester ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_title = [
  {
    id: 2421,
    text: 'Comment changer ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_itemList = [
  {
    id: 2056,
    title: 'Importer',
    description:
      'Collez l’URL de votre Typeform ou laissez l’IA le recréer en quelques secondes. Importez sans perdre de temps ni d’énergie.',
    description_markdown:
      'Collez l’URL de votre Typeform ou laissez l’IA le recréer en quelques secondes. Importez sans perdre de temps ni d’énergie.',
    icon: null,
    cardImage: {
      id: 2705,
      imageAlt: 'Capture d’écran du créateur de formulaires de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3913,
        name: 'Group 105.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_105_5b6d5586e0.png',
            hash: 'large_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'large_Group 105.png',
            path: null,
            size: 72.08,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_105_5b6d5586e0.png',
            hash: 'small_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'small_Group 105.png',
            path: null,
            size: 27.9,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_105_5b6d5586e0.png',
            hash: 'medium_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'medium_Group 105.png',
            path: null,
            size: 49.34,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_105_5b6d5586e0.png',
            hash: 'thumbnail_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'thumbnail_Group 105.png',
            path: null,
            size: 8.93,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_105_5b6d5586e0',
        ext: '.png',
        mime: 'image/png',
        size: 18.97,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_105_5b6d5586e0.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:30.672Z',
        updatedAt: '2025-09-03T01:28:30.672Z',
      },
    },
  },
  {
    id: 2057,
    title: 'Personnaliser',
    description:
      'Ajoutez vos logos, polices et couleurs, ou hébergez le formulaire sur votre domaine. Chaque formulaire reflète l’identité de votre marque.',
    description_markdown:
      'Ajoutez vos logos, polices et couleurs, ou hébergez le formulaire sur votre domaine. Chaque formulaire reflète l’identité de votre marque.',
    icon: null,
    cardImage: {
      id: 2706,
      imageAlt: 'Capture d’écran du créateur de formulaires de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3919,
        name: 'Group 103.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_103_fbf4745295.png',
            hash: 'large_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'large_Group 103.png',
            path: null,
            size: 206.49,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_103_fbf4745295.png',
            hash: 'small_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'small_Group 103.png',
            path: null,
            size: 68.18,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_103_fbf4745295.png',
            hash: 'medium_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'medium_Group 103.png',
            path: null,
            size: 129.6,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_103_fbf4745295.png',
            hash: 'thumbnail_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'thumbnail_Group 103.png',
            path: null,
            size: 19.27,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_103_fbf4745295',
        ext: '.png',
        mime: 'image/png',
        size: 57.98,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_103_fbf4745295.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:38.635Z',
        updatedAt: '2025-09-03T01:28:38.635Z',
      },
    },
  },
  {
    id: 2058,
    title: 'Intégrer',
    description:
      'Partagez un lien, intégrez le formulaire à votre site ou envoyez-le par e-mail. Suivez les réponses et connectez vos applications préférées.',
    description_markdown:
      'Partagez un lien, intégrez le formulaire à votre site ou envoyez-le par e-mail. Suivez les réponses et connectez vos applications préférées.',
    icon: null,
    cardImage: {
      id: 2707,
      imageAlt: 'Capture d’écran du créateur de formulaires de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3915,
        name: 'Group 104.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_104_2494059987.png',
            hash: 'large_Group_104_2494059987',
            mime: 'image/png',
            name: 'large_Group 104.png',
            path: null,
            size: 102.29,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_104_2494059987.png',
            hash: 'small_Group_104_2494059987',
            mime: 'image/png',
            name: 'small_Group 104.png',
            path: null,
            size: 37.21,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_104_2494059987.png',
            hash: 'medium_Group_104_2494059987',
            mime: 'image/png',
            name: 'medium_Group 104.png',
            path: null,
            size: 67,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_104_2494059987.png',
            hash: 'thumbnail_Group_104_2494059987',
            mime: 'image/png',
            name: 'thumbnail_Group 104.png',
            path: null,
            size: 10.96,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_104_2494059987',
        ext: '.png',
        mime: 'image/png',
        size: 24.85,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_104_2494059987.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:32.911Z',
        updatedAt: '2025-09-03T01:28:32.911Z',
      },
    },
  },
]
const c9_title = [
  {
    id: 2420,
    text: 'Plus de 500 modèles gratuits',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_button = {
  id: 1059,
  link: lp('/templates/'),
  text: 'Voir plus de modèles',
  type: 'Primary',
  showArrow: null,
}
const c9_specificTemplate = [
  {
    id: 1694,
    text: 'general-job-application-form-17390',
  },
  {
    id: 1693,
    text: 'customer-feedback-form-31840',
  },
  {
    id: 1692,
    text: 'art-class-registration-form-29336',
  },
]
const c10_heading = [
  {
    id: 1406,
    text: 'Témoignages de clients',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c10_testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'J’ai testé environ 4 outils de quiz pour notre tunnel de génération de leads avant celui-ci, et franchement, c’est le seul que je n’ai pas fini par détester. L’IA a fait l’essentiel du travail et la personnalisation fonctionne vraiment.',
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logo d’Orion',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4092,
        name: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x.png',
        alternativeText: null,
        caption: null,
        width: 200,
        height: 86,
        formats: null,
        hash: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd',
        ext: '.png',
        mime: 'image/png',
        size: 3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-29T17:02:25.502Z',
        updatedAt: '2025-10-29T17:02:25.502Z',
      },
    },
  },
  {
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      'Le générateur de formulaires IA de Formester a transformé la vitesse à laquelle nous créons des formulaires. Le créateur par glisser-déposer, associé aux modèles générés par l’IA, me permet de lancer un sondage en quelques minutes, pas en quelques heures. La logique conditionnelle, l’import de fichiers et les intégrations fluides le rendent très polyvalent, et les options de personnalisation permettent à chaque formulaire de refléter parfaitement notre marque. Leur équipe de support est excellente aussi. C’est le seul outil de formulaires et de sondages que nous recommandons.',
    createdAt: '2025-06-29T23:23:10.541Z',
    updatedAt: '2026-05-03T09:30:00.533Z',
    publishedAt: '2026-05-03T09:30:00.530Z',
    companyLogo: {
      id: 3652,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 38,
    name: 'Bob',
    position: 'Senior Web Developer',
    organization: 'PixelWorks Innovations',
    comment:
      'Nous sommes en activité depuis plus de trente ans et nous n’avons jamais été satisfaits de nos formulaires, jusqu’à ce que nous trouvions Formester. Aujourd’hui, nos clients prennent plaisir à remplir et à envoyer des formulaires en ligne. Si vous cherchez une plateforme pour créer des formulaires en ligne, cherchez ailleurs, c’est inutile : Formester est la meilleure. Vos clients vous remercieront !',
    createdAt: '2025-06-29T23:31:21.818Z',
    updatedAt: '2025-10-31T04:02:08.868Z',
    publishedAt: '2025-06-29T23:31:27.535Z',
    companyLogo: {
      id: 3651,
      imageAlt: 'logo de PixelWorks',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4093,
        name: 'pixelworks-logo.png',
        alternativeText: 'logo de PixelWorks',
        caption: 'pixelworks-logo',
        width: 200,
        height: 35,
        formats: null,
        hash: 'pixelworks_logo_4c4b983d1f',
        ext: '.png',
        mime: 'image/png',
        size: 1.31,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/pixelworks_logo_4c4b983d1f.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.709Z',
        updatedAt: '2025-10-31T04:00:11.709Z',
      },
    },
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Très intuitif, et les sondages ont un rendu vraiment professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et ils l’ont livrée en quelques heures. Un support remarquable, bien meilleur que celui de Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'logo de SummitCloud',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'logo de SummitCloud',
        caption: 'summit-logo',
        width: 200,
        height: 26,
        formats: null,
        hash: 'summit_logo_f5bfb8ce29',
        ext: '.png',
        mime: 'image/png',
        size: 1.42,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/summit_logo_f5bfb8ce29.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.826Z',
        updatedAt: '2025-10-31T04:00:11.826Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'logo de Wato Coding Hub',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'logo de Wato Coding Hub',
        caption: 'wato-coding-hub-logo',
        width: 80,
        height: 81,
        formats: null,
        hash: 'wato_coding_hub_e054f0ea9d',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.88,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/wato_coding_hub_e054f0ea9d.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.738Z',
        updatedAt: '2024-12-01T07:49:13.371Z',
      },
    },
  },
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Je cherchais depuis longtemps un produit pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé de nombreux logiciels, et beaucoup étaient difficiles à utiliser et longs à maîtriser. Formester, lui, a été très simple à configurer, et son utilisation est fluide ! Je le recommande vivement !',
    createdAt: '2024-06-18T03:52:39.354Z',
    updatedAt: '2025-01-22T02:57:47.756Z',
    publishedAt: '2024-06-18T03:52:43.800Z',
    companyLogo: {
      id: 226,
      imageAlt: 'logo de Suggesterfy',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1683,
        name: 'suggesterfy_logo.webp',
        alternativeText: 'logo de Suggesterfy',
        caption: 'suggesterfy-logo',
        width: 100,
        height: 50,
        formats: null,
        hash: 'suggesterfy_logo_d1d7f996b9',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.91,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/suggesterfy_logo_d1d7f996b9.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.921Z',
        updatedAt: '2024-12-01T07:49:52.459Z',
      },
    },
  },
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester est l’un des meilleurs outils de sondage sous-estimés… Il est extrêmement personnalisable… Leur support est génial… Je le recommande absolument à toute personne qui cherche une alternative aux créateurs de formulaires habituels.',
    createdAt: '2025-06-29T23:30:04.374Z',
    updatedAt: '2025-10-31T04:00:30.746Z',
    publishedAt: '2025-06-29T23:30:06.260Z',
    companyLogo: {
      id: 3648,
      imageAlt: 'logo d’Eastview',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4097,
        name: 'eastview-logo-header-300x120 1.png',
        alternativeText: 'logo d’Eastview',
        caption: 'eastview-logo-header',
        width: 200,
        height: 80,
        formats: null,
        hash: 'eastview_logo_header_300x120_1_d9c231e93b',
        ext: '.png',
        mime: 'image/png',
        size: 3.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/eastview_logo_header_300x120_1_d9c231e93b.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.854Z',
        updatedAt: '2025-10-31T04:00:11.854Z',
      },
    },
  },
]
const c11_title = [
  {
    id: 2422,
    text: 'Connectez vos applications préférées !',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c12_title = [
  {
    id: 2423,
    text: 'Conçu pour chaque besoin !',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c12_usecase = [
  {
    id: 72,
    title: 'Collecte d’avis',
    description:
      'Recueillez des avis en ligne comme hors ligne. Résumez les réponses et prenez de meilleures décisions.',
    image: {
      id: 3934,
      name: '1 1.png',
      alternativeText: null,
      caption: null,
      width: 682,
      height: 521,
      formats: {
        small: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_1_1_ac7717b4d8.png',
          hash: 'small_1_1_ac7717b4d8',
          mime: 'image/png',
          name: 'small_1 1.png',
          path: null,
          size: 351.25,
          width: 500,
          height: 382,
        },
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_1_1_ac7717b4d8.png',
          hash: 'thumbnail_1_1_ac7717b4d8',
          mime: 'image/png',
          name: 'thumbnail_1 1.png',
          path: null,
          size: 73.19,
          width: 204,
          height: 156,
        },
      },
      hash: '1_1_ac7717b4d8',
      ext: '.png',
      mime: 'image/png',
      size: 128.17,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_1_ac7717b4d8.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-03T01:40:08.609Z',
      updatedAt: '2025-09-03T01:40:08.609Z',
    },
  },
  {
    id: 71,
    title: 'Évaluation en ligne',
    description: 'Créez des quiz ou des examens avancés avec notation automatique pour automatiser l’évaluation.',
    image: {
      id: 3936,
      name: '6 1.png',
      alternativeText: null,
      caption: null,
      width: 682,
      height: 521,
      formats: {
        small: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_6_1_a1ce314aef.png',
          hash: 'small_6_1_a1ce314aef',
          mime: 'image/png',
          name: 'small_6 1.png',
          path: null,
          size: 445.28,
          width: 500,
          height: 382,
        },
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_6_1_a1ce314aef.png',
          hash: 'thumbnail_6_1_a1ce314aef',
          mime: 'image/png',
          name: 'thumbnail_6 1.png',
          path: null,
          size: 87.96,
          width: 204,
          height: 156,
        },
      },
      hash: '6_1_a1ce314aef',
      ext: '.png',
      mime: 'image/png',
      size: 178.77,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/6_1_a1ce314aef.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-03T01:40:08.983Z',
      updatedAt: '2025-09-03T01:40:08.983Z',
    },
  },
  {
    id: 74,
    title: 'Recueillir des candidatures',
    description:
      'Recueillez des documents et des fichiers. Utilisez la logique pour filtrer et classer les candidats dans le formulaire.',
    image: {
      id: 3521,
      name: 'amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
      alternativeText: null,
      caption: null,
      width: 5472,
      height: 3648,
      formats: {
        large: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'large_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'large_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 107.44,
          width: 1000,
          height: 667,
        },
        small: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'small_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'small_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 35.32,
          width: 500,
          height: 333,
        },
        medium: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'medium_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'medium_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 68.62,
          width: 750,
          height: 500,
        },
        thumbnail: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'thumbnail_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'thumbnail_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 9.96,
          width: 234,
          height: 156,
        },
      },
      hash: 'amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
      ext: '.jpg',
      mime: 'image/jpeg',
      size: 5795.68,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-06-11T11:09:51.434Z',
      updatedAt: '2025-06-11T11:09:51.434Z',
    },
  },
  {
    id: 73,
    title: 'Recevoir des paiements',
    description:
      'Acceptez des paiements sécurisés via vos formulaires, suivez les transactions et gérez les commandes sans outil supplémentaire.',
    image: {
      id: 3899,
      name: 'online payments.png',
      alternativeText: 'paiements en ligne',
      caption: 'online payments',
      width: 500,
      height: 333,
      formats: {
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_online_payments_dee4f23b6e.png',
          hash: 'thumbnail_online_payments_dee4f23b6e',
          mime: 'image/png',
          name: 'thumbnail_online payments.png',
          path: null,
          size: 64.16,
          width: 234,
          height: 156,
        },
      },
      hash: 'online_payments_dee4f23b6e',
      ext: '.png',
      mime: 'image/png',
      size: 58.3,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/online_payments_dee4f23b6e.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-01T03:13:33.239Z',
      updatedAt: '2025-09-01T03:13:33.239Z',
    },
  },
]
const c13_title = [
  {
    id: 1409,
    text: 'FAQ',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c13_faqList = [
  {
    id: 1086,
    header: 'Puis-je garder la même apparence que dans Typeform ?',
    body: 'Vous pouvez faire encore plus. Avec Formester, vous personnalisez entièrement la mise en page, les couleurs, les polices et même votre propre domaine.',
    body_markdown:
      'Vous pouvez faire encore plus. Avec Formester, vous personnalisez entièrement la mise en page, les couleurs, les polices et même votre propre domaine.\n\n',
    list: [],
  },
  {
    id: 1087,
    header: 'Formester propose-t-il les mêmes fonctionnalités que Typeform ?',
    body: 'Formester couvre les fonctionnalités essentielles que les équipes utilisent dans Typeform, comme la logique, les champs masqués, les paiements et l’intégration. Il ajoute aussi un champ de signature dans toutes les offres et des documents PDF générés à partir des envois avec l’offre Business.\n\n',
    body_markdown:
      'Formester couvre les fonctionnalités essentielles que les équipes utilisent dans Typeform, comme la logique, les champs masqués, les paiements et l’intégration. Il ajoute aussi un champ de signature dans toutes les offres et des documents PDF générés à partir des envois avec l’offre Business.\n\n',
    list: [],
  },
  {
    id: 1088,
    header: 'Et si j’ai déjà créé tous mes formulaires dans Typeform ?',
    body: 'Vous pouvez facilement les importer dans votre compte Formester, au moment de créer un formulaire.\n\n',
    body_markdown:
      'Vous pouvez facilement les importer dans votre compte Formester, au moment de créer un formulaire.\n\n',
    list: [],
  },
  {
    id: 1092,
    header: 'Mes formulaires auront-ils un rendu professionnel ?',
    body: 'Absolument. Les formulaires Formester sont épurés, adaptés aux mobiles et conçus pour refléter parfaitement votre marque.\n\n',
    body_markdown:
      'Absolument. Les formulaires Formester sont épurés, adaptés aux mobiles et conçus pour refléter parfaitement votre marque.\n\n',
    list: [],
  },
  {
    id: 1089,
    header: 'Quel support vais-je obtenir ?',
    body: 'Vous êtes aidé par de vraies personnes. Pas de robots, pas d’attente : des réponses quand vous en avez besoin.',
    body_markdown:
      'Vous êtes aidé par de vraies personnes. Pas de robots, pas d’attente : des réponses quand vous en avez besoin.',
    list: [],
  },
  {
    id: 1090,
    header: 'Puis-je essayer Formester avant de payer ?',
    body: 'Oui. L’offre Free de Formester comprend des formulaires et des réponses illimités, l’import de fichiers et les paiements. La logique de base pour afficher ou masquer des questions est aussi gratuite, et la logique avancée commence avec l’offre Personal.',
    body_markdown:
      'Oui. L’offre Free de Formester comprend des formulaires et des réponses illimités, l’import de fichiers et les paiements. La logique de base pour afficher ou masquer des questions est aussi gratuite, et la logique avancée commence avec l’offre Personal.',
    list: [],
  },
  {
    id: 1091,
    header: 'Qu’est-ce qui rend Formester meilleur que Typeform ?',
    body: 'Plus de contrôle, de meilleurs tarifs, une prise en main plus simple et un vrai support. Vous n’êtes pas un utilisateur parmi d’autres : vous êtes accompagné.',
    body_markdown:
      'Plus de contrôle, de meilleurs tarifs, une prise en main plus simple et un vrai support. Vous n’êtes pas un utilisateur parmi d’autres : vous êtes accompagné.',
    list: [],
  },
]
// Only the first button renders; without a link it opens the French sign-up.
const c14_ctaValue = {
  description:
    'Profitez d’une IA avancée, de formulaires illimités et plus encore. Consultez les tarifs pour en savoir plus.',
  title: [{ text: 'Prêt à créer votre formulaire idéal ?' }],
  buttons: [{ text: 'Commencer gratuitement' }],
}

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2025-09-24T00:59:03.370Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'alternative typeform',
        'alternative à typeform',
        'meilleure alternative typeform',
        'alternative typeform gratuite',
        'typeform',
        'créateur de formulaires',
        'alternative gratuite à typeform',
      ],
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/typeform-alternative.css"></style>
