<template>
  <div>
    <HeroTabShowcase
      description="Une alternative Tally puissante, avec une personnalisation avancée, une logique conditionnelle solide et une évolutivité sans friction pour toute entreprise."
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

    <section v-for="tbl in compareTables" :id="tbl.id" :key="tbl.id" class="tfa-compare page-component-item">
      <div class="tfa-compare__inner">
        <SectionHeader :eyebrow="tbl.eyebrow" :title="tbl.title" :description="tbl.description" />
        <table class="tfa-table">
          <thead>
            <tr>
              <th scope="col"><span class="tfa-sr">Fonctionnalité</span></th>
              <th v-for="col in tbl.cols" :key="col.label" scope="col" :class="{ 'tfa-us': col.us }">
                {{ col.label }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in tbl.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td v-for="(col, i) in tbl.cols" :key="col.label" :data-label="col.label" :class="{ 'tfa-us': col.us }">
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <SimpleStepsCreate :title="c7_title" :itemList="c7_itemList" class="page-component-item" />

    <MostUsedFeatures :itemList="c8_itemList" :heading="c8_heading" class="page-component-item" />

    <TestimonialsV2
      description="Découvrez ce que nos clients disent de leur expérience avec Formester !"
      note="Les témoignages ont été traduits de l’anglais."
      version="home"
      :heading="c9_heading"
      :testimonials="c9_testimonials"
      class="page-component-item"
    />

    <FaqSection :title="c10_title" :faqList="c10_faqList" class="page-component-item" />

    <Trustbadges :title="c11_title" :badges="c11_badges" class="page-component-item" />

    <CallToActionSection :ctaValue="c12_ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.fr'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroTabShowcase from '@/components/home/HeroTabShowcase/HeroTabShowcase.vue'
import MostUsedFeatures from '@/components/home/MostUsedFeatures.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import SimpleStepsCreate from '@/components/features/SimpleStepsCreate.vue'
import StandoutFeatureDetail from '@/components/features/StandoutFeatureDetail.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_title = [
  {
    id: 2508,
    text: 'Formester, l’alternative Tally gratuite pour vos formulaires',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = [
  {
    id: 1091,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: null,
  },
]
const c0_clickTriggers = []
const c0_tabCardContent = [
  {
    id: 72,
    navTitle: 'Créateur de formulaires IA',
    title: 'Créez des formulaires instantanément',
    image: {
      id: 2899,
      imageAlt: 'Capture d’écran du créateur de formulaires IA de Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3982,
        name: '1.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '1_59b374ccda',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1300.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_59b374ccda.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:14:58.813Z',
        updatedAt: '2025-09-18T13:14:58.813Z',
      },
    },
    feature: [
      {
        id: 86,
        featureTitle: 'Utilisez l’IA pour créer et modifier des formulaires en quelques secondes, sans effort manuel.',
        icon: {
          id: 2909,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 81,
        featureTitle: 'Générez automatiquement des quiz, des sondages et des formulaires de prospection.',
        icon: {
          id: 2910,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 87,
        featureTitle: 'Gagnez des heures par rapport à une création manuelle des formulaires.',
        icon: {
          id: 2911,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
  {
    id: 73,
    navTitle: 'Prise en charge multilingue',
    title: 'Personnalisez chaque détail',
    image: {
      id: 2900,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3983,
        name: '2.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '2_9858e4a848',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1285.31,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_9858e4a848.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:15:18.791Z',
        updatedAt: '2025-09-18T13:15:18.791Z',
      },
    },
    feature: [
      {
        id: 79,
        featureTitle: 'Accédez à des modèles entièrement personnalisables, pour tous les usages.',
        icon: {
          id: 2903,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 85,
        featureTitle: 'Ajustez les champs, les mises en page et votre image de marque selon votre style.',
        icon: {
          id: 2904,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 83,
        featureTitle: 'Maîtrisez les polices, les couleurs et les logos pour un rendu professionnel.',
        icon: {
          id: 2905,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
  {
    id: 71,
    navTitle: 'PDF et import de fichiers',
    title: 'Gagnez du temps avec des modèles prêts à l’emploi',
    image: {
      id: 2901,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4000,
        name: 'CustomPDFs.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Custom_PD_Fs_540a7f8924',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 5222.94,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Custom_PD_Fs_540a7f8924.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:49.468Z',
        updatedAt: '2025-09-19T02:23:49.468Z',
      },
    },
    feature: [
      {
        id: 82,
        featureTitle: 'Utilisez des modèles gratuits et prêts à l’emploi, conçus pour tous les besoins.',
        icon: {
          id: 2906,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 84,
        featureTitle: 'Lancez des sondages, des quiz ou des formulaires en quelques minutes.',
        icon: {
          id: 2907,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 80,
        featureTitle: 'Évitez de partir de zéro pour les cas d’usage courants.',
        icon: {
          id: 2908,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
  {
    id: 74,
    navTitle: 'Collaboration en équipe',
    title: 'Collectez et gérez efficacement',
    image: {
      id: 2902,
      imageAlt: 'Collectez et gérez efficacement',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3998,
        name: 'Collaboration.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Collaboration_c73d6f0d4c',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3004.76,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Collaboration_c73d6f0d4c.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:23.032Z',
        updatedAt: '2025-09-19T02:23:23.032Z',
      },
    },
    feature: [
      {
        id: 88,
        featureTitle: 'Suivez les réponses en temps réel et bloquez le spam.',
        icon: {
          id: 2912,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 89,
        featureTitle: 'Envoyez des notifications automatiques à vous-même et aux répondants.',
        icon: {
          id: 2913,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 90,
        featureTitle: 'Recevez chaque envoi et restez organisé sans effort.',
        icon: {
          id: 2914,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'Icône de validation',
            caption: 'Icône de validation',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
]
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 2477,
    text: `Rejoignez plus de ${USER_COUNT} utilisateurs satisfaits`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 2859,
    text: 'Pourquoi chercher une alternative à Tally ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1265,
    header: 'E-mails aux répondants dans l’offre gratuite',
    body: 'L’offre gratuite de Tally inclut formulaires et envois illimités, mais les e-mails aux répondants et l’analyse des abandons demandent Tally Pro à 24 $/mois. Les deux font partie de l’offre gratuite de Formester.',
    body_markdown:
      'L’offre gratuite de Tally inclut formulaires et envois illimités, mais les e-mails aux répondants et l’analyse des abandons demandent Tally Pro à 24 $/mois. Les deux font partie de l’offre gratuite de Formester.',
    list: [],
  },
  {
    id: 1295,
    header: 'Personnalisation avancée limitée',
    body: 'Le design, l’image de marque, le CSS personnalisé et les domaines sont limités dans Tally. Formester vous laisse contrôler entièrement l’apparence de vos formulaires, pour des formulaires soignés et à l’image de votre entreprise.',
    body_markdown:
      'Le design, l’image de marque, le CSS personnalisé et les domaines sont limités dans Tally. Formester vous laisse contrôler entièrement l’apparence de vos formulaires, pour des formulaires soignés et à l’image de votre entreprise.',
    list: [],
  },
  {
    id: 1296,
    header: 'Des PDF à partir de vos envois',
    body: 'Formester Business transforme chaque envoi en PDF dans votre propre mise en page, comme un contrat rempli ou un récapitulatif d’admission. Il coûte 45 $/mois en facturation annuelle.',
    body_markdown:
      'Formester Business transforme chaque envoi en PDF dans votre propre mise en page, comme un contrat rempli ou un récapitulatif d’admission. Il coûte 45 $/mois en facturation annuelle.',
    list: [],
  },
  {
    id: 1297,
    header: 'Un prix plus bas pour les options courantes',
    body: 'Supprimer la marque et ajouter le suivi GA4 coûtent 12 $/mois avec Formester Personal et 24 $/mois avec Tally Pro, en facturation annuelle. Formester Personal vérifie aussi les e-mails des répondants, une option que Tally réserve à l’offre Business à 74 $/mois.',
    body_markdown:
      'Supprimer la marque et ajouter le suivi GA4 coûtent 12 $/mois avec Formester Personal et 24 $/mois avec Tally Pro, en facturation annuelle. Formester Personal vérifie aussi les e-mails des répondants, une option que Tally réserve à l’offre Business à 74 $/mois.',
    list: [],
  },
  {
    id: 1298,
    header: 'Collecte de données et analyses',
    body: 'Tally propose des rapports de base, tandis que Formester offre des analyses avancées, des informations en temps réel et de la visualisation de données, pour comprendre vos réponses en profondeur et prendre des décisions éclairées et concrètes.',
    body_markdown:
      'Tally propose des rapports de base, tandis que Formester offre des analyses avancées, des informations en temps réel et de la visualisation de données, pour comprendre vos réponses en profondeur et prendre des décisions éclairées et concrètes.',
    list: [],
  },
]
const c4_title = [
  {
    id: 1608,
    text: 'Quelle est la différence ?',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c4_itemList = [
  {
    id: 1963,
    title: 'Formester ',
    description:
      'Formester est un créateur de formulaires propulsé par l’IA, avec des fonctions avancées comme la logique conditionnelle, l’import de fichiers et les formulaires multipages. Gérez facilement toute votre équipe. C’est l’alternative Tally idéale pour les entreprises qui prennent leurs formulaires au sérieux.',
    description_markdown:
      'Formester est un créateur de formulaires propulsé par l’IA, avec des fonctions avancées comme la logique conditionnelle, l’import de fichiers et les formulaires multipages. Gérez facilement toute votre équipe. C’est l’alternative Tally idéale pour les entreprises qui prennent leurs formulaires au sérieux.',
    icon: null,
    cardImage: {
      id: 2502,
      imageAlt: 'Capture d’écran du créateur de formulaires Formester',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Landing_Page_d9ed9426b5.svg',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 1962,
    title: 'Tally.so',
    description:
      'Tally est un créateur de formulaires avec formulaires et envois illimités dans son offre gratuite. Supprimer la marque, utiliser un domaine personnalisé, ajouter des membres d’équipe et enregistrer les envois partiels demandent Tally Pro, 24 $/mois en facturation annuelle.',
    description_markdown:
      'Tally est un créateur de formulaires avec formulaires et envois illimités dans son offre gratuite. Supprimer la marque, utiliser un domaine personnalisé, ajouter des membres d’équipe et enregistrer les envois partiels demandent Tally Pro, 24 $/mois en facturation annuelle.',
    icon: null,
    cardImage: {
      id: 2503,
      imageAlt: 'Capture d’écran du créateur de formulaires Tally.so',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3947,
        name: 'Capture d’écran du créateur de formulaires Tally.so.png',
        alternativeText: 'Capture d’écran du créateur de formulaires Tally.so',
        caption: 'Capture d’écran du créateur de formulaires Tally.so',
        width: 1710,
        height: 1413,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_image_5_8fe5c74382.png',
            hash: 'large_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'large_image 5.png',
            path: null,
            size: 215.89,
            width: 1000,
            height: 826,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_image_5_8fe5c74382.png',
            hash: 'small_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'small_image 5.png',
            path: null,
            size: 67.21,
            width: 500,
            height: 413,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_image_5_8fe5c74382.png',
            hash: 'medium_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'medium_image 5.png',
            path: null,
            size: 134.83,
            width: 750,
            height: 620,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_image_5_8fe5c74382.png',
            hash: 'thumbnail_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'thumbnail_image 5.png',
            path: null,
            size: 14.49,
            width: 189,
            height: 156,
          },
        },
        hash: 'image_5_8fe5c74382',
        ext: '.png',
        mime: 'image/png',
        size: 168.21,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/image_5_8fe5c74382.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-08T03:30:32.972Z',
        updatedAt: '2025-09-08T03:30:42.971Z',
      },
    },
  },
]
// Comparison tables. Formester figures from constants/plan.js.
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Offres gratuites',
    title: [
      { text: 'Comparatif des ', highlight: false },
      { text: 'offres gratuites', highlight: true },
    ],
    description: '',
    cols: [{ label: 'Formester Free', us: true }, { label: 'Tally Free' }],
    rows: [
      { label: 'Formulaires', values: ['Illimités', 'Illimités'] },
      { label: 'Réponses', values: ['Illimitées', 'Illimitées'] },
      { label: 'Création de formulaires par IA', values: ['Incluse, 2 formulaires par jour', 'Incluse'] },
      { label: 'Logique conditionnelle', values: ['Afficher ou masquer des questions', 'Incluse'] },
      { label: 'Signatures', values: ['Incluses', 'Incluses'] },
      { label: 'Paiements', values: ['Stripe, PayPal et Authorize.Net', 'Stripe'] },
      { label: 'Import de fichiers', values: ['100 Mo de stockage au total', 'Jusqu’à 10 Mo par fichier'] },
      { label: 'Fermeture d’un formulaire à une limite de réponses ou à une date', values: ['Incluse', 'Incluse'] },
      { label: 'E-mails aux répondants', values: ['Inclus', 'Dès Pro, 24 $/mois'] },
      { label: 'Analyse des abandons', values: ['Incluse', 'Dès Pro, 24 $/mois'] },
      { label: 'Google Sheets', values: ['1 feuille connectée', 'Inclus'] },
      { label: 'Webhooks', values: ['1 webhook', 'Inclus'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Fonctionnalités payantes',
    title: [
      { text: 'Et pour les ', highlight: false },
      { text: 'fonctionnalités avancées ?', highlight: true },
    ],
    description: 'Tous les prix sont en dollars américains (USD), par mois et en facturation annuelle.',
    cols: [{ label: 'Formester', us: true }, { label: 'Tally' }],
    rows: [
      {
        label: 'Offres payantes',
        values: [
          'Personal 12 $ (13 $ en facturation mensuelle), Business 45 $ (49 $ en facturation mensuelle)',
          'Pro 24 $ (29 $ en facturation mensuelle), Business 74 $ (89 $ en facturation mensuelle)',
        ],
      },
      { label: 'Suppression de la marque', values: ['Dès Personal, 12 $/mois', 'Dès Pro, 24 $/mois'] },
      {
        label: 'Suivi analytique',
        values: ['Dès Personal, 12 $/mois (GA4 et Google Tag Manager)', 'Dès Pro, 24 $/mois (GA4 et Meta Pixel)'],
      },
      {
        label: 'Vérification des e-mails des répondants',
        values: ['Dès Personal, 12 $/mois', 'Dès Business, 74 $/mois'],
      },
      { label: 'Domaine personnalisé', values: ['Dès Business, 45 $/mois', 'Dès Pro, 24 $/mois'] },
      { label: 'Membres d’équipe', values: ['25 dès Business, 45 $/mois', 'Illimités dès Pro, 24 $/mois'] },
      { label: 'Envois partiels', values: ['Dès Business, 45 $/mois', 'Dès Pro, 24 $/mois'] },
      {
        label: 'Import de fichiers plus volumineux',
        values: ['1 Go avec Personal, 50 Go avec Business', 'Aucune limite de taille par fichier dès Pro, 24 $/mois'],
      },
      {
        label: 'PDF de chaque envoi',
        values: [
          'PDF personnalisé dans votre propre mise en page, dès Business, 45 $/mois',
          'Export PDF dans la mise en page du formulaire, offre Free',
        ],
      },
      { label: 'Accès à l’API', values: ['Dès Business, 45 $/mois', 'Offre Free'] },
    ],
  },
]
const c7_title = [
  {
    id: 2506,
    text: 'Comment passer à Formester ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_itemList = [
  {
    id: 2080,
    title: 'Créer ou importer',
    description:
      'Formester vous aide à démarrer plus vite que Tally. Utilisez l’IA pour créer des formulaires en quelques secondes ou importez vos Google Forms existants sans effort.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 2888,
      imageAlt: 'Capture d’écran du créateur de formulaires de Formester',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_105_5b6d5586e0.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2081,
    title: 'Personnaliser les champs',
    description:
      'Contrairement à Tally, Formester vous donne un contrôle total. Glissez-déposez les champs, ajoutez de la logique, ajustez les mises en page et appliquez votre image de marque pour des formulaires vraiment à vous.',
    description_markdown:
      'Contrairement à Tally, Formester vous donne un contrôle total. Glissez-déposez les champs, ajoutez de la logique, ajustez les mises en page et appliquez votre image de marque pour des formulaires vraiment à vous.',
    icon: null,
    cardImage: {
      id: 2889,
      imageAlt: 'Capture d’écran du créateur de formulaires de Formester',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_103_fbf4745295.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2082,
    title: 'Recueillir les envois',
    description:
      'Partagez vos formulaires et recueillez les réponses en temps réel. Suivez des analyses avancées, voyez où les utilisateurs abandonnent et envoyez des notifications automatiques.',
    description_markdown:
      'Partagez vos formulaires et recueillez les réponses en temps réel. Suivez des analyses avancées, voyez où les utilisateurs abandonnent et envoyez des notifications automatiques.',
    icon: null,
    cardImage: {
      id: 2890,
      imageAlt: 'Capture d’écran du créateur de formulaires de Formester',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_104_2494059987.png',
      width: null,
      height: null,
      image: null,
    },
  },
]
const c8_itemList = [
  {
    id: 2089,
    title: 'Image de marque personnalisée',
    description:
      'Donnez à chaque formulaire votre identité. Personnalisez logos, couleurs, polices et mises en page pour que vos formulaires collent parfaitement à votre marque.',
    description_markdown: null,
    icon: {
      id: 2894,
      imageAlt: 'Icône de stylo',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/pen_aab0275ee2.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2897,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_03e1f049a6.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2090,
    title: 'Protection anti-spam intelligente',
    description:
      'Gardez des envois propres. Formester utilise l’IA pour bloquer le spam et protéger vos formulaires, sans configuration supplémentaire.',
    description_markdown: null,
    icon: {
      id: 2891,
      imageAlt: 'Icône de formulaire',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/form_29962eaefb.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2898,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_fd98de152d.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2088,
    title: 'Notifications automatiques',
    description:
      'Restez informé. Envoyez des e-mails personnalisés à vous-même et aux répondants, avec des notifications conditionnelles et automatiques pour chaque envoi.',
    description_markdown: null,
    icon: {
      id: 2893,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_6dcfe8a588.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2896,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_decaab2d39.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2087,
    title: 'Analyses avancées',
    description:
      'Sachez ce qui fonctionne. Suivez les points d’abandon, le comportement des utilisateurs et la performance de chaque champ pour optimiser vos formulaires. Ces informations ne sont pas disponibles dans l’offre gratuite de Tally.',
    description_markdown:
      'Sachez ce qui fonctionne. Suivez les points d’abandon, le comportement des utilisateurs et la performance de chaque champ pour optimiser vos formulaires. Ces informations ne sont pas disponibles dans l’offre gratuite de Tally.',
    icon: {
      id: 2892,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/analytics_49e5ccdd6d.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2895,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4_fa90be04fa.png',
      width: null,
      height: null,
      image: null,
    },
  },
]
const c8_heading = [
  {
    id: 2507,
    text: 'Pourquoi choisir Formester ?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_heading = [
  {
    id: 1598,
    text: 'Témoignages d’utilisateurs',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_testimonials = [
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
      imageAlt: 'Logo d’Orion',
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
      imageAlt: 'Logo de PixelWorks',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4093,
        name: 'pixelworks-logo.png',
        alternativeText: 'Logo de PixelWorks',
        caption: 'Logo de PixelWorks',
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
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'J’apprécie vraiment Formester. C’est clair et direct, et il fait très bien ce qu’il est censé faire.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'Logo de TEDx',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'Logo de TEDx',
        caption: 'Logo de TEDx',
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
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester est vraiment facile à utiliser et c’est une alternative exceptionnelle à Typeform. Nous l’utilisons pour les appels à communications, les inscriptions de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'Logo de Vue Conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'Logo de Vue Conference',
        caption: 'Logo de Vue Conference',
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
      imageAlt: 'Logo de SummitCloud',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'Logo de SummitCloud',
        caption: 'Logo de SummitCloud',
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
]
const c10_title = [
  {
    id: 1609,
    text: 'FAQs',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c10_faqList = [
  {
    id: 1146,
    header: 'Pourquoi Formester est-il une meilleure alternative à Tally.so ?',
    body: 'Formester est l’outil idéal pour les entreprises qui ont besoin de fonctions avancées. Il offre la logique conditionnelle, l’import de fichiers et un contrôle total sur la création des formulaires et les envois.',
    body_markdown:
      'Formester est l’outil idéal pour les entreprises qui ont besoin de fonctions avancées. Il offre la logique conditionnelle, l’import de fichiers et un contrôle total sur la création des formulaires et les envois.',
    list: [],
  },
  {
    id: 1147,
    header: 'Puis-je passer de Tally à Formester ?',
    body: 'Oui. Vous pouvez recréer facilement vos formulaires grâce à notre créateur par glisser-déposer, à nos champs intelligents et à l’offre gratuite pour démarrer.',
    body_markdown:
      'Oui. Vous pouvez recréer facilement vos formulaires grâce à notre créateur par glisser-déposer, à nos champs intelligents et à l’offre gratuite pour démarrer.',
    list: [],
  },
  {
    id: 1145,
    header: 'Formester convient-il aux entreprises qui travaillent en équipe ?',
    body: 'Tout à fait. Notre plateforme permet aux équipes de contrôler entièrement les accès, les envois et la collaboration. C’est différent de nombreux créateurs de formulaires en ligne basiques.',
    body_markdown:
      'Tout à fait. Notre plateforme permet aux équipes de contrôler entièrement les accès, les envois et la collaboration. C’est différent de nombreux créateurs de formulaires en ligne basiques.',
    list: [],
  },
  {
    id: 1148,
    header: 'Ai-je besoin de compétences techniques pour utiliser Formester ?',
    body: 'Pas du tout. Créer des formulaires avec Formester est simple grâce aux outils de glisser-déposer, aux fonctions d’IA et à une assistance en temps réel pour vous guider.',
    body_markdown:
      'Pas du tout. Créer des formulaires avec Formester est simple grâce aux outils de glisser-déposer, aux fonctions d’IA et à une assistance en temps réel pour vous guider.',
    list: [],
  },
]
const c11_title = [
  {
    id: 1599,
    text: 'Adopté par plus de',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 1600,
    text: ` ${USER_COUNT} `,
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 1601,
    text: 'utilisateurs dans le monde',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c11_badges = []
const c12_ctaValue = {
  id: 67,
  description:
    'Profitez d’une IA avancée, de formulaires illimités et plus encore. Consultez les tarifs pour en savoir plus.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: 'Prêt à créer votre formulaire idéal ?',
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

const PAGE_URL = 'https://formester.com/fr/alternative-tally/'
const TITLE = 'Alternative Tally gratuite : Formester, formulaires en ligne'
const DESCRIPTION =
  'Une alternative Tally gratuite : Formester, créateur de formulaires IA avec logique conditionnelle, import de fichiers et offre gratuite.'

useLocalizedHead()

useHead({
  title: TITLE,
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2025-09-24T02:24:41.267Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: TITLE,
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: PAGE_URL,
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: DESCRIPTION,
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
      content: PAGE_URL,
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: DESCRIPTION,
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
        'alternative tally',
        'alternative à tally',
        'alternative tally gratuite',
        'alternative tally.so',
        'tally.so alternative',
        'tally forms',
        'tally formulaire',
      ],
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/tally-forms-alternative.css"></style>
