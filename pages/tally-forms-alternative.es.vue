<template>
  <div>
    <HeroTabShowcase
      description="¿Buscas una alternativa a Tally? Formester ofrece personalización avanzada, lógica potente y capacidad para crecer con cualquier negocio."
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
              <th scope="col"><span class="tfa-sr">Característica</span></th>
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
      description="Descubre lo que dicen nuestros clientes sobre su experiencia con Formester. Los testimonios se tradujeron del inglés."
      version="home"
      note="Los testimonios se tradujeron del inglés."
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
import { USER_COUNT } from '@/constants/userCount.es'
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
    text: 'Formester, una alternativa a Tally gratis para crear formularios ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = [
  {
    id: 1091,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: null,
  },
]
const c0_clickTriggers = []
const c0_tabCardContent = [
  {
    id: 72,
    navTitle: 'Creador con IA',
    title: 'Crea formularios al instante',
    image: {
      id: 2899,
      imageAlt: 'captura del creador de formularios con IA de Formester',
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
        featureTitle: 'Usa la IA para crear y editar formularios en segundos, sin trabajo manual.',
        icon: {
          id: 2909,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
        featureTitle: 'Genera quizzes, encuestas y formularios de captación de forma automática.',
        icon: {
          id: 2910,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
        featureTitle: 'Ahorra horas frente a crear los formularios a mano.',
        icon: {
          id: 2911,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
    navTitle: 'Varios idiomas',
    title: 'Personaliza cada detalle',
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
        featureTitle: 'Usa plantillas totalmente personalizables para cualquier propósito.',
        icon: {
          id: 2903,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
        featureTitle: 'Ajusta campos, diseños y marca a tu estilo.',
        icon: {
          id: 2904,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
        featureTitle: 'Controla tipografías, colores y logotipos para lograr un aspecto profesional.',
        icon: {
          id: 2905,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
    navTitle: 'PDF y carga de archivos',
    title: 'Ahorra tiempo con plantillas listas',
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
        featureTitle: 'Usa plantillas gratuitas listas para usar, pensadas para cada necesidad.',
        icon: {
          id: 2906,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
        featureTitle: 'Lanza encuestas, quizzes o formularios en minutos.',
        icon: {
          id: 2907,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
        featureTitle: 'Evita empezar desde cero en los casos de uso más comunes.',
        icon: {
          id: 2908,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
    navTitle: 'Trabajo en equipo',
    title: 'Recopila y gestiona con eficiencia',
    image: {
      id: 2902,
      imageAlt: 'Recopila y gestiona con eficiencia',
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
        featureTitle: 'Sigue las respuestas en tiempo real y evita el spam.',
        icon: {
          id: 2912,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
        featureTitle: 'Envía notificaciones automáticas a ti y a quienes responden.',
        icon: {
          id: 2913,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
        featureTitle: 'Captura cada envío y mantente organizado sin esfuerzo.',
        icon: {
          id: 2914,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'icono de verificación',
            caption: 'icono de verificación',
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
    text: `Más de ${USER_COUNT} usuarios satisfechos`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 2859,
    text: '¿Por qué buscar una alternativa a Tally?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1265,
    header: 'Correos a quienes responden en el plan gratuito',
    body: 'El plan gratuito de Tally tiene formularios y envíos ilimitados, pero los correos a quienes responden y el análisis de abandono requieren Tally Pro, a US$24/mes. Ambos están incluidos en el plan Free de Formester.',
    body_markdown:
      'El plan gratuito de Tally tiene formularios y envíos ilimitados, pero los correos a quienes responden y el análisis de abandono requieren Tally Pro, a US$24/mes. Ambos están incluidos en el plan Free de Formester.',
    list: [],
  },
  {
    id: 1295,
    header: 'Personalización avanzada limitada',
    body: 'El diseño, la marca, el CSS personalizado y las opciones de dominio están restringidos en Tally. Con Formester controlas por completo el aspecto de tus formularios y creas formularios cuidados, con tu marca, que reflejan la identidad de tu negocio.',
    body_markdown:
      'El diseño, la marca, el CSS personalizado y las opciones de dominio están restringidos en Tally. Con Formester controlas por completo el aspecto de tus formularios y creas formularios cuidados, con tu marca, que reflejan la identidad de tu negocio.',
    list: [],
  },
  {
    id: 1296,
    header: 'PDF a partir de tus envíos',
    body: 'Formester Business convierte cada envío en un PDF con tu propio diseño, como un contrato completado o un resumen de ingreso. Cuesta US$45/mes con facturación anual.',
    body_markdown:
      'Formester Business convierte cada envío en un PDF con tu propio diseño, como un contrato completado o un resumen de ingreso. Cuesta US$45/mes con facturación anual.',
    list: [],
  },
  {
    id: 1297,
    header: 'Menor precio en las mejoras más comunes',
    body: 'Quitar la marca y agregar el seguimiento con GA4 cuestan US$12/mes en Formester Personal y US$24/mes en Tally Pro, con facturación anual. Formester Personal también verifica los correos de quienes responden, algo que Tally reserva para Business, a US$74/mes.',
    body_markdown:
      'Quitar la marca y agregar el seguimiento con GA4 cuestan US$12/mes en Formester Personal y US$24/mes en Tally Pro, con facturación anual. Formester Personal también verifica los correos de quienes responden, algo que Tally reserva para Business, a US$74/mes.',
    list: [],
  },
  {
    id: 1298,
    header: 'Recopilación de datos y analítica',
    body: 'Tally ofrece informes básicos, pero Formester ofrece analítica avanzada, datos en tiempo real y visualización de datos, para que entiendas a fondo las respuestas y tomes decisiones informadas.',
    body_markdown:
      'Tally ofrece informes básicos, pero Formester ofrece analítica avanzada, datos en tiempo real y visualización de datos, para que entiendas a fondo las respuestas y tomes decisiones informadas.',
    list: [],
  },
]
const c4_title = [
  {
    id: 1608,
    text: '¿Cuál es la diferencia?',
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
      'Formester es un creador de formularios con IA y funciones avanzadas como lógica condicional, carga de archivos y formularios de varias páginas. Gestiona a todo tu equipo con facilidad. Es la alternativa a Tally ideal para los negocios que se toman en serio sus formularios.',
    description_markdown:
      'Formester es un creador de formularios con IA y funciones avanzadas como lógica condicional, carga de archivos y formularios de varias páginas. Gestiona a todo tu equipo con facilidad. Es la alternativa a Tally ideal para los negocios que se toman en serio sus formularios.',
    icon: null,
    cardImage: {
      id: 2502,
      imageAlt: 'captura del creador de formularios de Formester',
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
      'Tally es un creador de formularios con formularios y envíos ilimitados en su plan gratuito. Quitar la marca, usar dominios propios, sumar miembros al equipo y recibir envíos parciales requiere Tally Pro, a US$24/mes con facturación anual.',
    description_markdown:
      'Tally es un creador de formularios con formularios y envíos ilimitados en su plan gratuito. Quitar la marca, usar dominios propios, sumar miembros al equipo y recibir envíos parciales requiere Tally Pro, a US$24/mes con facturación anual.',
    icon: null,
    cardImage: {
      id: 2503,
      imageAlt: 'captura del creador de formularios de tally.so',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3947,
        name: 'a screenshot of tally.so form builder.png',
        alternativeText: 'captura del creador de formularios de tally.so',
        caption: 'captura del creador de formularios de tally.so',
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
// Comparison tables. Tally figures from tally.so/pricing and tally.so/features.
// Formester figures from constants/plan.js and formester.com/pricing.
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Planes gratuitos',
    title: [
      { text: 'Comparación de ', highlight: false },
      { text: 'planes gratuitos', highlight: true },
    ],
    description: '',
    cols: [{ label: 'Formester Free', us: true }, { label: 'Tally Free' }],
    rows: [
      { label: 'Formularios', values: ['Ilimitados', 'Ilimitados'] },
      { label: 'Respuestas', values: ['Ilimitadas', 'Ilimitadas'] },
      { label: 'Creación de formularios con IA', values: ['Incluida, 2 formularios al día', 'Incluida'] },
      { label: 'Lógica condicional', values: ['Mostrar u ocultar preguntas', 'Incluida'] },
      { label: 'Firmas', values: ['Incluidas', 'Incluidas'] },
      { label: 'Pagos', values: ['Stripe, PayPal y Authorize.Net', 'Stripe'] },
      { label: 'Carga de archivos', values: ['100 MB de almacenamiento en total', 'Hasta 10 MB por archivo'] },
      {
        label: 'Cerrar un formulario al llegar a un límite de respuestas o a una fecha',
        values: ['Incluido', 'Incluido'],
      },
      { label: 'Correos a quienes responden', values: ['Incluidos', 'Plan Pro, US$24/mes'] },
      { label: 'Análisis de abandono', values: ['Incluido', 'Plan Pro, US$24/mes'] },
      { label: 'Google Sheets', values: ['1 hoja conectada', 'Incluido'] },
      { label: 'Webhooks', values: ['1 webhook', 'Incluidos'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Funciones de pago',
    title: [
      { text: '¿Y las ', highlight: false },
      { text: 'funciones avanzadas?', highlight: true },
    ],
    description: 'Precios en dólares estadounidenses (USD) por mes, con facturación anual.',
    cols: [{ label: 'Formester', us: true }, { label: 'Tally' }],
    rows: [
      {
        label: 'Planes de pago',
        values: [
          'Personal US$12 (US$13 con pago mensual), Business US$45 (US$49 con pago mensual)',
          'Pro US$24 (US$29 con pago mensual), Business US$74 (US$89 con pago mensual)',
        ],
      },
      { label: 'Quitar la marca', values: ['Personal, US$12/mes', 'Pro, US$24/mes'] },
      {
        label: 'Seguimiento de analítica',
        values: ['Personal, US$12/mes (GA4 y Google Tag Manager)', 'Pro, US$24/mes (GA4 y Meta Pixel)'],
      },
      { label: 'Verificación del correo de quienes responden', values: ['Personal, US$12/mes', 'Business, US$74/mes'] },
      { label: 'Dominio propio', values: ['Business, US$45/mes', 'Pro, US$24/mes'] },
      { label: 'Miembros del equipo', values: ['25 en Business, US$45/mes', 'Ilimitados en Pro, US$24/mes'] },
      { label: 'Envíos parciales', values: ['Business, US$45/mes', 'Pro, US$24/mes'] },
      {
        label: 'Carga de archivos más grandes',
        values: ['1 GB en Personal, 50 GB en Business', 'Sin límite de tamaño por archivo en Pro, US$24/mes'],
      },
      {
        label: 'PDF de cada envío',
        values: [
          'PDF personalizado con tu propio diseño, Business, US$45/mes',
          'Exportación a PDF con el diseño del formulario, Free',
        ],
      },
      { label: 'Acceso a la API', values: ['Business, US$45/mes', 'Free'] },
    ],
  },
]
const c7_title = [
  {
    id: 2506,
    text: '¿Cómo cambiar?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_itemList = [
  {
    id: 2080,
    title: 'Crea o importa',
    description:
      'Formester te permite empezar más rápido que Tally. Usa la IA para crear formularios en segundos o importa tus Google Forms sin complicaciones.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 2888,
      imageAlt: 'captura del creador de formularios de Formester',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_105_5b6d5586e0.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2081,
    title: 'Personaliza los campos',
    description:
      'A diferencia de Tally, Formester te da control total. Arrastra y suelta campos, agrega lógica, ajusta los diseños y aplica tu marca para que los formularios sean realmente tuyos.',
    description_markdown:
      'A diferencia de Tally, Formester te da control total. Arrastra y suelta campos, agrega lógica, ajusta los diseños y aplica tu marca para que los formularios sean realmente tuyos.',
    icon: null,
    cardImage: {
      id: 2889,
      imageAlt: 'captura del creador de formularios de Formester',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_103_fbf4745295.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2082,
    title: 'Recibe envíos',
    description:
      'Comparte tus formularios y reúne respuestas en tiempo real. Consulta analítica avanzada, mira dónde abandonan las personas y envía notificaciones automáticas.',
    description_markdown:
      'Comparte tus formularios y reúne respuestas en tiempo real. Consulta analítica avanzada, mira dónde abandonan las personas y envía notificaciones automáticas.',
    icon: null,
    cardImage: {
      id: 2890,
      imageAlt: 'captura del creador de formularios de Formester',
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
    title: 'Marca personalizada',
    description:
      'Haz que cada formulario se sienta tuyo. Personaliza logotipos, colores, tipografías y diseños para que tus formularios coincidan con tu marca.',
    description_markdown: null,
    icon: {
      id: 2894,
      imageAlt: 'icono de lápiz',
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
    title: 'Protección antispam inteligente',
    description:
      'Mantén limpios tus envíos. Formester usa IA para bloquear el spam y proteger tus formularios sin configuración extra.',
    description_markdown: null,
    icon: {
      id: 2891,
      imageAlt: 'icono de formulario',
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
    title: 'Notificaciones automáticas',
    description:
      'Mantente al tanto. Envía correos personalizados a ti y a quienes responden, con notificaciones condicionales y automáticas en cada envío.',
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
    title: 'Analítica avanzada',
    description:
      'Descubre qué funciona. Sigue los puntos de abandono, el comportamiento de las personas y el rendimiento de cada campo para optimizar tus formularios. Estos datos no están disponibles en los planes gratuitos de Tally.',
    description_markdown:
      'Descubre qué funciona. Sigue los puntos de abandono, el comportamiento de las personas y el rendimiento de cada campo para optimizar tus formularios. Estos datos no están disponibles en los planes gratuitos de Tally.',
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
    text: '¿Por qué elegir Formester?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_heading = [
  {
    id: 1598,
    text: 'Historias de usuarios',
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
      'Antes de esta probé unas 4 herramientas de quizzes para nuestro embudo de captación de leads y, la verdad, es la única que no terminé odiando. La IA hizo la mayor parte del trabajo y la personalización funciona de verdad.',
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logotipo de Orion',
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
      'El generador de formularios con IA de Formester cambió la rapidez con la que creamos formularios. El creador de arrastrar y soltar junto con las plantillas generadas por IA me permite armar una encuesta o una votación en minutos, no en horas. La lógica condicional, la carga de archivos y las integraciones sin fricción lo hacen muy versátil, y las opciones de personalización hacen que cada formulario coincida con nuestra marca. Su equipo de soporte también es excepcional. Es la única herramienta de formularios y encuestas que recomendamos',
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
      'Llevamos más de treinta años en el negocio y nunca estuvimos conformes con nuestros formularios hasta que encontramos Formester. Ahora nuestros clientes disfrutan de verdad al completar y enviar formularios online. Si buscas una plataforma para crear formularios online, no busques más: Formester es la mejor. ¡Tus clientes te lo agradecerán!',
    createdAt: '2025-06-29T23:31:21.818Z',
    updatedAt: '2025-10-31T04:02:08.868Z',
    publishedAt: '2025-06-29T23:31:27.535Z',
    companyLogo: {
      id: 3651,
      imageAlt: 'logotipo de PixelWorks',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4093,
        name: 'pixelworks-logo.png',
        alternativeText: 'logotipo de PixelWorks',
        caption: 'logotipo de PixelWorks',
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
    comment: 'Me gusta mucho Formester. Es limpio y directo, y hace bien lo que tiene que hacer.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'logotipo de TEDx',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'logotipo de TEDx',
        caption: 'logotipo de TEDx',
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
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registros de leads, comentarios y encuestas, y no podría ser más sencillo.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'foto de Vue Conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'foto de Vue Conference',
        caption: 'foto de Vue Conference',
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
      'Muy intuitivo, y las encuestas se ven realmente profesionales desde el primer momento. Lo más importante: pedí una escala de calificación personalizada y la entregaron en pocas horas. Un soporte estelar, sin duda mejor que el de Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'logotipo de SummitCloud',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'logotipo de SummitCloud',
        caption: 'logotipo de SummitCloud',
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
    text: 'Preguntas frecuentes',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c10_faqList = [
  {
    id: 1146,
    header: '¿Por qué Formester es una mejor alternativa a Tally.so?',
    body: 'Formester es la herramienta ideal para los negocios que necesitan funciones avanzadas. Ofrece lógica condicional, carga de archivos y control total sobre la creación de formularios y los envíos.',
    body_markdown:
      'Formester es la herramienta ideal para los negocios que necesitan funciones avanzadas. Ofrece lógica condicional, carga de archivos y control total sobre la creación de formularios y los envíos.',
    list: [],
  },
  {
    id: 1147,
    header: '¿Puedo pasar de Tally a Formester?',
    body: 'Sí. Puedes recrear tus formularios con facilidad usando nuestro creador de arrastrar y soltar, los campos inteligentes y el plan gratuito para empezar.',
    body_markdown:
      'Sí. Puedes recrear tus formularios con facilidad usando nuestro creador de arrastrar y soltar, los campos inteligentes y el plan gratuito para empezar.',
    list: [],
  },
  {
    id: 1145,
    header: '¿Formester sirve para negocios con equipos?',
    body: 'Por supuesto. Nuestra plataforma de creación de formularios permite que los equipos controlen por completo el acceso, los envíos y la colaboración. Esto la distingue de muchos creadores de formularios online básicos.',
    body_markdown:
      'Por supuesto. Nuestra plataforma de creación de formularios permite que los equipos controlen por completo el acceso, los envíos y la colaboración. Esto la distingue de muchos creadores de formularios online básicos.',
    list: [],
  },
  {
    id: 1148,
    header: '¿Necesito conocimientos técnicos para usar Formester?',
    body: 'Para nada. Crear formularios con Formester es sencillo gracias a las herramientas de arrastrar y soltar, las funciones de IA y el soporte en tiempo real que te guía.',
    body_markdown:
      'Para nada. Crear formularios con Formester es sencillo gracias a las herramientas de arrastrar y soltar, las funciones de IA y el soporte en tiempo real que te guía.',
    list: [],
  },
]
const c11_title = [
  {
    id: 1599,
    text: 'Más de',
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
    text: 'usuarios en todo el mundo confían en nosotros',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c11_badges = []
const c12_ctaValue = {
  id: 67,
  description: 'Accede a IA avanzada, formularios ilimitados y más. Consulta los precios para ver los detalles.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: '¿Listo para crear tu formulario perfecto?',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,
      link: 'https://app.formester.com/users/sign_up?locale=es',
      text: 'Empezar gratis',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}

useLocalizedHead()

const TITLE = 'Alternativa a Tally gratis: Formester, más funciones'
const DESCRIPTION =
  '¿Buscas una alternativa a Tally? Formester es un creador de formularios con IA, lógica condicional, carga de archivos y un plan gratuito.'
const PAGE_URL = 'https://formester.com/es/alternativa-a-tally/'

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
      content: 'Formester',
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
        'alternativa a tally',
        'alternativa a tally gratis',
        'alternativa a tally.so',
        'alternativa tally',
        'tally formularios',
        'tally.so precios',
      ],
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/tally-forms-alternative.css"></style>
