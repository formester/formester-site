<template>
  <div>
    <HeroTabShowcase
      description="Une meilleure alternative à SurveyMonkey : pas de frais cachés, un accès complet et un contrôle total sur vos sondages."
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

    <StandoutFeatureDetail :title="c4_title" :itemList="c4_itemList" class="page-component-item" />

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

    <FeatureDetailsSection :title="c8_title" :itemList="c8_itemList" class="page-component-item" />

    <SimpleStepsCreate :title="c9_title" :itemList="c9_itemList" class="page-component-item" />

    <TemplateSection
      :title="c10_title"
      :button="c10_button"
      :specificTemplate="c10_specificTemplate"
      class="page-component-item"
    />

    <TestimonialsV2
      description="Découvrez ce que nos clients disent de Formester."
      version="home"
      note="Les témoignages ont été traduits de l’anglais."
      :heading="c11_heading"
      :testimonials="c11_testimonials"
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="Connectez vos formulaires à plus de 1000 applications."
      :title="c12_title"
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
import FeatureDetailsSection from '@/components/features/FeatureDetailsSection.vue'
import HeroTabShowcase from '@/components/home/HeroTabShowcase/HeroTabShowcase.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import SimpleStepsCreate from '@/components/features/SimpleStepsCreate.vue'
import StandoutFeatureDetail from '@/components/features/StandoutFeatureDetail.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_title = [
  {
    id: 3398,
    text: 'Formester, une alternative SurveyMonkey gratuite ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = [
  {
    id: 1103,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: null,
  },
]
const c0_clickTriggers = [
  {
    id: 1785,
    text: 'Gratuit pour toujours',
  },
  {
    id: 1786,
    text: 'Accès immédiat',
  },
  {
    id: 1787,
    text: 'Tarifs honnêtes',
  },
]
const c0_tabCardContent = [
  {
    id: 105,
    navTitle: 'Image de marque complète',
    title: 'Personnalisez sans limites',
    image: {
      id: 3502,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3993,
        name: '3_2 screen mockup.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '3_2_screen_mockup_18b37388a3',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1206.8,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_2_screen_mockup_18b37388a3.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:21.027Z',
        updatedAt: '2025-09-19T02:23:21.027Z',
      },
    },
    feature: [
      {
        id: 180,
        featureTitle: 'Ajoutez logos, polices et mises en page',
        icon: {
          id: 3531,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 181,
        featureTitle: 'Ni pièges à l’upgrade, ni options payantes',
        icon: {
          id: 3530,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 186,
        featureTitle: 'Inspirez confiance grâce à votre design',
        icon: {
          id: 3532,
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
    id: 107,
    navTitle: 'Meilleure analyse',
    title: 'Des analyses qui vous appartiennent vraiment',
    image: {
      id: 3504,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3991,
        name: 'Automations.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Automations_a701cf46ed',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1074.86,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Automations_a701cf46ed.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:19.856Z',
        updatedAt: '2025-09-19T02:23:19.856Z',
      },
    },
    feature: [
      {
        id: 179,
        featureTitle: 'Obtenez des rapports sans frais supplémentaires',
        icon: {
          id: 3534,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 184,
        featureTitle: 'Exportez vos données instantanément',
        icon: {
          id: 3537,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 182,
        featureTitle: 'Gardez le contrôle total de vos réponses',
        icon: {
          id: 3536,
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
    id: 104,
    navTitle: 'Un vrai support',
    title: 'De vraies personnes qui vous aident',
    image: {
      id: 3503,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3994,
        name: 'CustomPDFs.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Custom_PD_Fs_14c4ded17e',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1312.3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Custom_PD_Fs_14c4ded17e.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:21.115Z',
        updatedAt: '2025-09-19T02:23:21.115Z',
      },
    },
    feature: [
      {
        id: 185,
        featureTitle: 'Des réponses rapides qui résolvent vos problèmes',
        icon: {
          id: 3535,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 178,
        featureTitle: 'Disponible avec toutes les offres',
        icon: {
          id: 3533,
          imageAlt: 'icône de validation',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 187,
        featureTitle: 'Ni file d’attente de tickets, ni délais',
        icon: {
          id: 3538,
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
    id: 3386,
    text: `Plus de ${USER_COUNT} utilisateurs dans le monde nous font confiance`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 3395,
    text: 'Pourquoi chercher une alternative à SurveyMonkey ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1318,
    header: 'Limites cachées dans l’offre gratuite',
    body: 'Beaucoup d’utilisateurs découvrent trop tard que l’offre gratuite de SurveyMonkey met leurs données derrière un paywall. Formester vous donne un accès complet à vos résultats, même avec l’offre gratuite, sans restriction cachée.',
    body_markdown:
      'Beaucoup d’utilisateurs découvrent trop tard que l’offre gratuite de SurveyMonkey met leurs données derrière un paywall. Formester vous donne un accès complet à vos résultats, même avec l’offre gratuite, sans restriction cachée.',
    list: [],
  },
  {
    id: 1317,
    header: 'Coûts imprévus et tarifs peu clairs',
    body: 'Des utilisateurs de SurveyMonkey signalent des prélèvements inattendus, des renouvellements automatiques et des difficultés pour se faire rembourser. Chez Formester, les tarifs restent simples, transparents et prévisibles. Ce que vous voyez est ce que vous payez.',
    body_markdown:
      'Des utilisateurs de SurveyMonkey signalent des prélèvements inattendus, des renouvellements automatiques et des difficultés pour se faire rembourser. Chez Formester, les tarifs restent simples, transparents et prévisibles. Ce que vous voyez est ce que vous payez.',
    list: [],
  },
  {
    id: 1322,
    header: 'Une personnalisation sans limites',
    body: 'SurveyMonkey limite la personnalisation de l’image de marque sur les offres d’entrée de gamme. Formester vous laisse toute liberté, des domaines personnalisés et des polices jusqu’aux mises en page aux couleurs de votre marque, même pour les petites équipes.',
    body_markdown:
      'SurveyMonkey limite la personnalisation de l’image de marque sur les offres d’entrée de gamme. Formester vous laisse toute liberté, des domaines personnalisés et des polices jusqu’aux mises en page aux couleurs de votre marque, même pour les petites équipes.',
    list: [],
  },
  {
    id: 1321,
    header: 'Un compte et des accès que vous maîtrisez',
    body: 'Fini le risque d’être bloqué ou de perdre votre travail. Avec Formester, votre compte, vos données et vos autorisations restent sous votre contrôle, avec un accès fiable et une authentification sécurisée.',
    body_markdown:
      'Fini le risque d’être bloqué ou de perdre votre travail. Avec Formester, votre compte, vos données et vos autorisations restent sous votre contrôle, avec un accès fiable et une authentification sécurisée.',
    list: [],
  },
  {
    id: 1319,
    header: 'Un support client qui aide vraiment',
    body: 'Des utilisateurs de SurveyMonkey se plaignent de longs délais et d’une aide limitée. Formester propose un vrai support humain, avec des solutions rapides et concrètes, même pour les utilisateurs gratuits.',
    body_markdown:
      'Des utilisateurs de SurveyMonkey se plaignent de longs délais et d’une aide limitée. Formester propose un vrai support humain, avec des solutions rapides et concrètes, même pour les utilisateurs gratuits.',
    list: [],
  },
  {
    id: 1320,
    header: 'Des remboursements équitables et des offres flexibles',
    body: 'Pas de renouvellements cachés ni de ruses de facturation. Formester envoie des rappels avant le renouvellement, permet de passer facilement à une offre inférieure et assure la transparence des remboursements.',
    body_markdown:
      'Pas de renouvellements cachés ni de ruses de facturation. Formester envoie des rappels avant le renouvellement, permet de passer facilement à une offre inférieure et assure la transparence des remboursements.',
    list: [],
  },
]
const c4_title = [
  {
    id: 3390,
    text: 'Formester ou SurveyMonkey',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c4_itemList = [
  {
    id: 2160,
    title: 'Formester',
    description:
      'Formester rend la création de sondages simple, transparente et puissante. Créez des sondages à vos couleurs, accélérez la création avec l’IA et gérez vos données en toute confiance, avec des tarifs honnêtes et un support réactif.',
    description_markdown:
      'Formester rend la création de sondages simple, transparente et puissante. Créez des sondages à vos couleurs, accélérez la création avec l’IA et gérez vos données en toute confiance, avec des tarifs honnêtes et un support réactif.',
    icon: null,
    cardImage: {
      id: 3477,
      imageAlt: 'Capture d’écran de l’éditeur de formulaires Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3980,
        name: 'Landing Page.svg',
        alternativeText: null,
        caption: null,
        width: 1140,
        height: 954,
        formats: null,
        hash: 'Landing_Page_d9ed9426b5',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1586.02,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Landing_Page_d9ed9426b5.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-16T17:02:02.257Z',
        updatedAt: '2025-09-16T17:02:02.257Z',
      },
    },
  },
  {
    id: 2161,
    title: 'SurveyMonkey',
    description:
      'SurveyMonkey propose des outils de sondage classiques, mais frustre souvent ses utilisateurs avec des fonctionnalités verrouillées, des frais cachés et un support limité. Les équipes en croissance se heurtent à des limites floues et à des offres rigides.',
    description_markdown:
      'SurveyMonkey propose des outils de sondage classiques, mais frustre souvent ses utilisateurs avec des fonctionnalités verrouillées, des frais cachés et un support limité. Les équipes en croissance se heurtent à des limites floues et à des offres rigides.',
    icon: null,
    cardImage: {
      id: 3479,
      imageAlt: 'Capture d’écran de SurveyMonkey',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4026,
        name: 'a screenshot of surveymonkey.png',
        alternativeText: 'Capture d’écran de SurveyMonkey',
        caption: 'Capture d’écran de SurveyMonkey',
        width: 1140,
        height: 948,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'large_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'large_a screenshot of surveymonkey.png',
            path: null,
            size: 302.83,
            width: 1000,
            height: 832,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'small_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'small_a screenshot of surveymonkey.png',
            path: null,
            size: 101.81,
            width: 500,
            height: 416,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'medium_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'medium_a screenshot of surveymonkey.png',
            path: null,
            size: 188.68,
            width: 750,
            height: 624,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'thumbnail_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'thumbnail_a screenshot of surveymonkey.png',
            path: null,
            size: 22.7,
            width: 188,
            height: 156,
          },
        },
        hash: 'a_screenshot_of_surveymonkey_66e04de48c',
        ext: '.png',
        mime: 'image/png',
        size: 103.69,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/a_screenshot_of_surveymonkey_66e04de48c.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-13T03:48:56.250Z',
        updatedAt: '2025-10-13T03:48:56.250Z',
      },
    },
  },
]
const c5_title = [
  {
    id: 3394,
    text: 'Quelles différences ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_title = [
  {
    id: 3391,
    text: 'Et pour les fonctionnalités avancées ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_title = [
  {
    id: 3392,
    text: 'Comparatif des tarifs',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
// Tableaux comparatifs. Informations sur le concurrent tirées de ses pages tarifs et d’aide, octobre 2026.
// Offres et prix Formester tirés de constants/plan.js et de formester.com/pricing.
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Offres gratuites',
    title: c5_title,
    description:
      'Ce que vous obtenez pour 0 $ sur chaque plateforme. Les informations sur SurveyMonkey viennent de ses pages tarifs américaines, octobre 2026. Tous les prix sont en dollars américains (USD).',
    cols: [
      { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
      { key: 'sm-basic', brand: 'SurveyMonkey', plan: 'Basic (gratuit)' },
    ],
    rows: [
      { label: 'Sondages et formulaires', values: ['Illimités', 'Illimités'] },
      { label: 'Questions par sondage', values: ['Illimitées', '10'] },
      { label: 'Réponses', values: ['Illimitées', 'Limitées, quantité indiquée après l’inscription'] },
      { label: 'Création avec l’IA', values: ['2 formulaires par jour', 'Inclus'] },
      { label: 'Logique de saut', values: ['À partir de Personal, 12 $/mois', 'Limitée'] },
      { label: 'Accepter des paiements', values: ['Inclus', 'Limité'] },
      { label: 'Import de fichiers', values: ['100 Mo de stockage', 'Limité'] },
      { label: 'Ajouter votre logo', values: ['Inclus', 'Offres payantes uniquement'] },
      { label: 'Exporter les réponses', values: ['Export CSV', 'Offres payantes uniquement'] },
      { label: 'E-mail de confirmation aux répondants', values: ['Inclus', 'Offres payantes uniquement'] },
      { label: 'Intégrer à votre site web', values: ['Inclus', 'Inclus'] },
      { label: 'Intégration Zapier', values: ['Inclus', 'Inclus'] },
      { label: 'Support', values: ['Chat en direct avec l’équipe', 'Bot d’aide'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Fonctionnalités avancées',
    title: c6_title,
    description:
      'L’offre la moins chère qui inclut chaque fonctionnalité. Les prix de Formester sont par mois, facturés annuellement. SurveyMonkey Standard est facturé mensuellement ; Advantage et Premier sont facturés annuellement.',
    cols: [
      { key: 'fm', brand: 'Offre nécessaire', plan: 'Formester', label: 'Formester', us: true },
      { key: 'sm', brand: 'Offre nécessaire', plan: 'SurveyMonkey', label: 'SurveyMonkey' },
    ],
    rows: [
      { label: 'Retirer la marque', values: ['Personal, 12 $/mois', 'Premier, 139 $/mois'] },
      { label: 'Sondages multilingues', values: ['Business, 45 $/mois', 'Premier, 139 $/mois'] },
      { label: 'Accepter des paiements', values: ['Free', 'Advantage, 39 $/mois'] },
      { label: 'Import de fichiers', values: ['Free', 'Advantage, 39 $/mois'] },
      { label: 'Variables personnalisées (champs masqués)', values: ['Free', 'Advantage, 39 $/mois'] },
      { label: 'Exporter les réponses', values: ['Free', 'Standard ou Advantage, à partir de 39 $/mois'] },
      { label: 'Logique de saut', values: ['Personal, 12 $/mois', 'Basic (gratuit), limitée'] },
      {
        label: 'Comptes d’équipe',
        values: [
          'Business, 45 $/mois, 25 membres',
          'Team Advantage, 30 $ par utilisateur/mois, 3 utilisateurs ou plus',
        ],
      },
    ],
  },
  {
    id: 'pricing',
    eyebrow: 'Tarifs',
    title: c7_title,
    description:
      'Les offres payantes côte à côte, en dollars américains (USD). Les prix de SurveyMonkey viennent de surveymonkey.com/pricing, octobre 2026. Formester propose aussi une offre gratuite avec des réponses illimitées.',
    cols: [
      { key: 'sm-standard', brand: 'SurveyMonkey', plan: 'Standard' },
      { key: 'sm-advantage', brand: 'SurveyMonkey', plan: 'Advantage' },
      { key: 'sm-premier', brand: 'SurveyMonkey', plan: 'Premier' },
      { key: 'fm-personal', brand: 'Formester', plan: 'Personal', us: true },
      { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
    ],
    rows: [
      { label: 'Prix par mois, facturé annuellement', values: ['Non proposé', '39 $', '139 $', '12 $', '45 $'] },
      {
        label: 'Prix par mois, facturé mensuellement',
        values: ['149 $', 'Non proposé', 'Non proposé', '13 $', '49 $'],
      },
      {
        label: 'Réponses incluses',
        values: ['1 000 par mois', '15 000 par an', '40 000 par an', 'Illimitées', 'Illimitées'],
      },
      {
        label: 'Réponses supplémentaires',
        values: ['0,15 $ chacune', '0,15 $ chacune', '0,15 $ chacune', 'Inutiles', 'Inutiles'],
      },
      { label: 'Utilisateurs', values: ['1', '1', '1', '1', '25 membres d’équipe'] },
      { label: 'Retirer la marque', values: ['Non inclus', 'Non inclus', 'Inclus', 'Inclus', 'Inclus'] },
    ],
  },
]
const c8_title = [
  {
    id: 3389,
    text: 'Pourquoi choisir Formester ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_itemList = [
  {
    id: 2159,
    title: 'Un support à l’écoute',
    description: 'De vraies personnes répondent vite et vous aident à résoudre vos problèmes, sans file d’attente.',
    description_markdown:
      'De vraies personnes répondent vite et vous aident à résoudre vos problèmes, sans file d’attente.',
    icon: null,
    cardImage: {
      id: 3476,
      imageAlt: 'Support client',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3941,
        name: 'Group 1321320921.png',
        alternativeText: null,
        caption: null,
        width: 1752,
        height: 1530,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320921_29857e6145.png',
            hash: 'large_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'large_Group 1321320921.png',
            path: null,
            size: 101.59,
            width: 1000,
            height: 873,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320921_29857e6145.png',
            hash: 'small_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'small_Group 1321320921.png',
            path: null,
            size: 29.67,
            width: 500,
            height: 437,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320921_29857e6145.png',
            hash: 'medium_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'medium_Group 1321320921.png',
            path: null,
            size: 62.22,
            width: 750,
            height: 655,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320921_29857e6145.png',
            hash: 'thumbnail_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320921.png',
            path: null,
            size: 6.55,
            width: 179,
            height: 156,
          },
        },
        hash: 'Group_1321320921_29857e6145',
        ext: '.png',
        mime: 'image/png',
        size: 42.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320921_29857e6145.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:27.912Z',
        updatedAt: '2025-09-05T04:52:27.912Z',
      },
    },
  },
  {
    id: 2162,
    title: 'Une création de sondages vraiment simple',
    description:
      'Créez des sondages professionnels en quelques secondes grâce à l’IA. Aucun outil verrouillé, aucun paywall caché.',
    description_markdown: `Créez des formulaires en quelques secondes avec notre **[générateur de formulaire IA](${lp('/ai-form-generator/')})**. Pas de longue prise en main, juste des résultats rapides et professionnels.`,
    icon: null,
    cardImage: {
      id: 3478,
      imageAlt: 'Une création de formulaires vraiment simple',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3943,
        name: 'Group 1321320923.png',
        alternativeText: null,
        caption: null,
        width: 1703,
        height: 1495,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320923_3ebb521448.png',
            hash: 'large_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'large_Group 1321320923.png',
            path: null,
            size: 160.28,
            width: 1000,
            height: 878,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320923_3ebb521448.png',
            hash: 'small_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'small_Group 1321320923.png',
            path: null,
            size: 54.31,
            width: 500,
            height: 439,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320923_3ebb521448.png',
            hash: 'medium_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'medium_Group 1321320923.png',
            path: null,
            size: 102.79,
            width: 750,
            height: 658,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320923_3ebb521448.png',
            hash: 'thumbnail_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320923.png',
            path: null,
            size: 11.32,
            width: 178,
            height: 156,
          },
        },
        hash: 'Group_1321320923_3ebb521448',
        ext: '.png',
        mime: 'image/png',
        size: 65.06,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320923_3ebb521448.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:28.041Z',
        updatedAt: '2025-09-05T04:52:28.041Z',
      },
    },
  },
  {
    id: 2158,
    title: 'Des fonctionnalités avancées qui comptent',
    description:
      'De la logique pilotée par l’IA aux sondages multilingues, Formester vous donne tout ce dont vous avez besoin, sans conditions cachées.',
    description_markdown:
      'De la logique pilotée par l’IA aux sondages multilingues, Formester vous donne tout ce dont vous avez besoin, sans conditions cachées.',
    icon: null,
    cardImage: {
      id: 3475,
      imageAlt: 'Des fonctionnalités puissantes',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3942,
        name: 'Group 1321320920.png',
        alternativeText: null,
        caption: null,
        width: 1784,
        height: 1498,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320920_a85d6d58ed.png',
            hash: 'large_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'large_Group 1321320920.png',
            path: null,
            size: 121.68,
            width: 1000,
            height: 840,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320920_a85d6d58ed.png',
            hash: 'small_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'small_Group 1321320920.png',
            path: null,
            size: 36.84,
            width: 500,
            height: 420,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320920_a85d6d58ed.png',
            hash: 'medium_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'medium_Group 1321320920.png',
            path: null,
            size: 76.74,
            width: 750,
            height: 630,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320920_a85d6d58ed.png',
            hash: 'thumbnail_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320920.png',
            path: null,
            size: 8.29,
            width: 186,
            height: 156,
          },
        },
        hash: 'Group_1321320920_a85d6d58ed',
        ext: '.png',
        mime: 'image/png',
        size: 54.13,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320920_a85d6d58ed.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:27.985Z',
        updatedAt: '2025-09-05T04:52:27.985Z',
      },
    },
  },
  {
    id: 2163,
    title: 'Des tarifs justes et transparents',
    description:
      'Pas de renouvellements surprise ni de pièges à l’upgrade. Des tarifs clairs et annoncés d’avance, à chaque fois.',
    description_markdown: `Profitez de fonctionnalités puissantes à des prix cohérents. Pas de frais cachés, pas d’offres gonflées. Vous ne payez que la valeur que vous utilisez. **[Voir les tarifs](${lp('/pricing/')})**...`,
    icon: null,
    cardImage: {
      id: 3480,
      imageAlt: 'Croissance de l’entreprise',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3944,
        name: 'Group 1321320922.png',
        alternativeText: null,
        caption: null,
        width: 1617,
        height: 1410,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320922_c99ac0d65a.png',
            hash: 'large_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'large_Group 1321320922.png',
            path: null,
            size: 315.52,
            width: 1000,
            height: 872,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320922_c99ac0d65a.png',
            hash: 'small_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'small_Group 1321320922.png',
            path: null,
            size: 106.47,
            width: 500,
            height: 436,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320922_c99ac0d65a.png',
            hash: 'medium_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'medium_Group 1321320922.png',
            path: null,
            size: 197.41,
            width: 750,
            height: 654,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320922_c99ac0d65a.png',
            hash: 'thumbnail_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320922.png',
            path: null,
            size: 21.76,
            width: 179,
            height: 156,
          },
        },
        hash: 'Group_1321320922_c99ac0d65a',
        ext: '.png',
        mime: 'image/png',
        size: 189.72,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320922_c99ac0d65a.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:28.999Z',
        updatedAt: '2025-09-05T04:52:28.999Z',
      },
    },
  },
]
const c9_title = [
  {
    id: 3393,
    text: 'Comment changer d’outil ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_itemList = [
  {
    id: 2166,
    title: 'Créez avec l’IA',
    description: 'Créez des sondages complets en un instant avec le générateur de sondages IA de Formester.',
    description_markdown: 'Créez des sondages complets en un instant avec le générateur de sondages IA de Formester.',
    icon: null,
    cardImage: {
      id: 3482,
      imageAlt: 'Capture d’écran de l’éditeur de formulaires Formester',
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
    id: 2165,
    title: 'Personnalisez',
    description:
      'Adaptez le sondage à votre marque avec des polices, des couleurs, des mises en page et une logique avancée.',
    description_markdown:
      'Adaptez le sondage à votre marque avec des polices, des couleurs, des mises en page et une logique avancée.',
    icon: null,
    cardImage: {
      id: 3481,
      imageAlt: 'Capture d’écran de l’éditeur de formulaires Formester',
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
    id: 2164,
    title: 'Partagez et intégrez',
    description: 'Publiez partout avec des liens, des intégrations ou des domaines personnalisés.',
    description_markdown: 'Publiez partout avec des liens, des intégrations ou des domaines personnalisés.',
    icon: null,
    cardImage: {
      id: 3483,
      imageAlt: 'Capture d’écran de l’éditeur de formulaires Formester',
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
const c10_title = [
  {
    id: 3396,
    text: 'Démarrez avec plus de 500 modèles gratuits',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c10_button = {
  id: 1102,
  link: lp('/templates/'),
  text: 'Voir plus de modèles',
  type: 'Primary',
  showArrow: null,
}
const c10_specificTemplate = [
  {
    id: 1783,
    text: 'general-job-application-form-17390',
  },
  {
    id: 1782,
    text: 'customer-feedback-form-31840',
  },
  {
    id: 1784,
    text: 'art-class-registration-form-29336',
  },
]
const c11_heading = [
  {
    id: 3387,
    text: 'Témoignages d’utilisateurs',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c11_testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester est vraiment facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour les appels à communications, les inscriptions de prospects, les retours et les sondages, et ça ne pourrait pas être plus simple.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'photo-of-vue-conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'photo-of-vue-conference',
        caption: 'photo-of-vue-conference',
        width: 80,
        height: 80,
        formats: null,
        hash: 'vueconf_1bc3dc0827',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.07,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vueconf_1bc3dc0827.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.731Z',
        updatedAt: '2024-12-01T07:47:11.024Z',
      },
    },
  },
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'J’apprécie vraiment Formester. L’outil est épuré et direct, et il fait bien ce qu’il est censé faire.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'tedx-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'tedx-logo',
        caption: 'tedx-logo',
        width: 109,
        height: 38,
        formats: null,
        hash: 'tedx_2fce0eee2e',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.09,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_2fce0eee2e.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.941Z',
        updatedAt: '2024-12-01T07:50:31.505Z',
      },
    },
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'J’avais essayé environ quatre outils de quiz pour notre tunnel de génération de leads avant celui-ci, et franchement, c’est le seul que je n’ai pas fini par détester. L’IA a fait presque tout le travail et la personnalisation fonctionne vraiment.',
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logo of orion',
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
      'Le générateur de formulaires IA de Formester a transformé notre rapidité de création. L’éditeur par glisser-déposer associé aux modèles générés par l’IA me permet de lancer un sondage en quelques minutes, pas en quelques heures. La logique conditionnelle, l’import de fichiers et les intégrations fluides le rendent très polyvalent, et les options de personnalisation permettent à chaque formulaire de coller parfaitement à notre image de marque. Leur équipe de support est aussi exceptionnelle. C’est le seul outil de formulaires et de sondages que nous recommandons',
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
      'Nous sommes en activité depuis plus de trente ans et nous n’avons jamais été satisfaits de nos formulaires avant de découvrir Formester. Aujourd’hui, nos clients prennent plaisir à remplir et à envoyer des formulaires en ligne. Si vous cherchez une plateforme pour créer des formulaires en ligne, ne cherchez plus : Formester est la meilleure. Vos clients vous remercieront !',
    createdAt: '2025-06-29T23:31:21.818Z',
    updatedAt: '2025-10-31T04:02:08.868Z',
    publishedAt: '2025-06-29T23:31:27.535Z',
    companyLogo: {
      id: 3651,
      imageAlt: 'pixelworks-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4093,
        name: 'pixelworks-logo.png',
        alternativeText: 'pixelworks-logo',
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
      'Très intuitif, et les sondages ont un vrai aspect professionnel dès le départ. Surtout, j’ai demandé une échelle de notation personnalisée et elle était livrée en quelques heures. Un support formidable, nettement meilleur que celui de Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'summit-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'summit-logo',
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
      'Formester est assez simple pour ceux qui ne sont pas développeurs et assez sophistiqué pour les développeurs. Pouvoir choisir entre simplicité et complexité est selon moi l’une des forces de ce produit. De plus, le fondateur est disponible pour répondre aux questions et aux doutes, ce qui n’arrive pas tous les jours.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'wato-coding-hub-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'wato-coding-hub-logo',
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
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester est l’un des meilleurs outils de sondage sous-estimés… Il est extrêmement personnalisable… Leur support est formidable… Je le recommande absolument à tous ceux qui cherchent une alternative aux outils de formulaires habituels.',
    createdAt: '2025-06-29T23:30:04.374Z',
    updatedAt: '2025-10-31T04:00:30.746Z',
    publishedAt: '2025-06-29T23:30:06.260Z',
    companyLogo: {
      id: 3648,
      imageAlt: 'eastview-logo-header',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4097,
        name: 'eastview-logo-header-300x120 1.png',
        alternativeText: 'eastview-logo-header',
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
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'J’utilise Formester pour créer mes formulaires et je suis vraiment impressionnée. La plateforme est riche en fonctionnalités… Ce qui les distingue vraiment, c’est leur service client exceptionnel (réponses généralement en moins de 10 minutes). Les tarifs sont aussi très raisonnables… Je le recommande vivement !',
    createdAt: '2025-06-29T23:29:19.225Z',
    updatedAt: '2025-10-31T04:00:58.697Z',
    publishedAt: '2025-06-29T23:29:21.134Z',
    companyLogo: {
      id: 3649,
      imageAlt: 'brightpath-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4094,
        name: 'brightpath-logo.png',
        alternativeText: 'brightpath-logo',
        caption: 'brightpath-logo',
        width: 200,
        height: 49,
        formats: null,
        hash: 'brightpath_logo_6ef0922a60',
        ext: '.png',
        mime: 'image/png',
        size: 2.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/brightpath_logo_6ef0922a60.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.712Z',
        updatedAt: '2025-10-31T04:00:11.712Z',
      },
    },
  },
]
const c12_title = [
  {
    id: 3388,
    text: 'Automatisez vos workflows comme un pro',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c13_title = [
  {
    id: 3397,
    text: 'Questions fréquentes',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c13_faqList = [
  {
    id: 1326,
    header: '1. Formester est-il vraiment gratuit, ou devrai-je payer plus tard pour voir mes données ?',
    body: 'Oui, l’offre gratuite de Formester est vraiment gratuite. Vous pouvez créer et partager vos sondages, et consulter toutes les réponses, sans rien payer. Il n’y a ni limites cachées ni paywall surprise qui bloque vos données après la collecte. Vous ne passez à une offre payante que si vous choisissez d’accéder à des fonctionnalités avancées, jamais pour débloquer les fonctions de base.',
    body_markdown:
      'Oui, l’offre gratuite de Formester est vraiment gratuite. Vous pouvez créer et partager vos sondages, et consulter toutes les réponses, sans rien payer. Il n’y a ni limites cachées ni paywall surprise qui bloque vos données après la collecte. Vous ne passez à une offre payante que si vous choisissez d’accéder à des fonctionnalités avancées, jamais pour débloquer les fonctions de base.',
    list: [],
  },
  {
    id: 1323,
    header: '2. En quoi les tarifs de Formester diffèrent-ils de ceux de SurveyMonkey ?',
    body: 'Formester applique des tarifs transparents et fixes. Vous savez exactement ce que vous paierez chaque mois, et chaque offre indique clairement ce qu’elle inclut. Pas de renouvellements automatiques sans rappel, pas de mises à niveau forcées, pas de frais inattendus. Ce que vous voyez est exactement ce que vous obtenez.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1327,
    header: '3. Perdrai-je l’accès à mes données de sondage si j’annule ou si je passe à une offre inférieure ?',
    body: 'Non. Vous gardez toujours l’accès à vos données existantes, même si vous passez à une offre inférieure ou si vous annulez votre abonnement. Formester ne verrouille ni ne supprime jamais vos réponses. Vous pouvez tout exporter à tout moment.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1325,
    header: '4. Formester limite-t-il le nombre de réponses ou de questions avec l’offre gratuite ?',
    body: 'Non. Contrairement à SurveyMonkey, qui limite l’affichage à quelques réponses, Formester vous permet de collecter et de consulter un nombre illimité de réponses avec l’offre gratuite. Vous avez à tout moment une visibilité complète sur vos résultats.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1324,
    header: '5. Le support client de Formester est-il fiable ?',
    body: 'Formester propose un support direct et humain par chat et par e-mail. Notre temps de réponse moyen est de quelques heures au plus, et nous aidons les utilisateurs de toutes les offres, pas seulement les clients premium. Vous obtenez toujours une aide rapide et concrète.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1328,
    header: '6. Et si j’ai besoin d’une logique de sondage ou d’analyses avancées ?',
    body: 'La logique conditionnelle, les règles de saut et les embranchements sont inclus à partir de l’offre Personal, à 12 $ par mois facturés annuellement. Toutes les offres, y compris Free, incluent les statistiques du formulaire, l’analyse des abandons et l’export CSV de vos réponses.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1329,
    header: '7. Recevrai-je des rappels avant les renouvellements ou les changements d’offre ?',
    body: 'Oui. Formester envoie des rappels clairs avant les renouvellements. Vous pouvez changer d’offre, la mettre en pause ou passer à une offre inférieure à tout moment depuis votre tableau de bord. Pas de renouvellements surprise ni de clauses de renouvellement cachées.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1331,
    header: '8. Qu’est-ce qui rend Formester plus adapté aux équipes et aux organisations ?',
    body: 'Formester permet la collaboration en temps réel : les équipes peuvent créer, relire et analyser des sondages ensemble. Vous pouvez gérer les autorisations, partager l’accès et modifier les sondages à plusieurs sans jongler entre plusieurs comptes.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1330,
    header: '9. Formester propose-t-il des remboursements si je me trompe d’offre ?',
    body: 'Oui. Si vous choisissez la mauvaise offre par erreur ou si vous n’êtes pas satisfait, notre équipe de support peut procéder à un remboursement équitable. Nous croyons à des tarifs honnêtes et à une facturation transparente.',
    body_markdown: null,
    list: [],
  },
]
const c14_ctaValue = {
  id: 67,
  description:
    'Accédez à l’IA avancée, à des formulaires illimités et plus encore. Consultez les tarifs pour en savoir plus.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'fr',
  title: [
    {
      id: 393,
      text: 'Prêt à créer le formulaire parfait ?',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,
      link: 'https://app.formester.com/users/sign_up?locale=fr',
      text: 'Commencer gratuitement',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}

useLocalizedHead()

useHead({
  title: 'Alternative SurveyMonkey gratuite : Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/fr/alternative-surveymonkey/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2025-10-13T06:11:11.881Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Les limites et frais cachés de SurveyMonkey vous pèsent ? Passez à Formester : accès complet aux données, tarifs clairs, meilleur support.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Alternative SurveyMonkey gratuite : Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/fr/alternative-surveymonkey/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Alternative SurveyMonkey gratuite : Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Les limites et frais cachés de SurveyMonkey vous pèsent ? Passez à Formester : accès complet aux données, tarifs clairs, meilleur support.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Logo de Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/fr/alternative-surveymonkey/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Alternative SurveyMonkey gratuite : Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Les limites et frais cachés de SurveyMonkey vous pèsent ? Passez à Formester : accès complet aux données, tarifs clairs, meilleur support.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Logo de Formester',
    },
    {
      hid: 'twitter:card',
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      hid: 'apple-mobile-web-app-title',
      name: 'apple-mobile-web-app-title',
      content: 'Formester',
    },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'alternative surveymonkey',
        'alternative à surveymonkey',
        'alternative gratuite à surveymonkey',
        'surveymonkey gratuit',
        'créer un sondage',
        'surveymonkey',
      ],
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/surveymonkey-alternative.css"></style>
