<template>
  <div>
    <HeroTabShowcase
      description="¿Buscas una alternativa a Typeform? Formester te da libertad total de diseño, flujos de trabajo avanzados y valor real en cada plan."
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
              <th scope="col"><span class="alt-cmp__sr">Característica</span></th>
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
      description="Empieza con plantillas gratuitas de formularios, encuestas y quizzes. Las plantillas están en inglés."
      :title="c9_title"
      :button="c9_button"
      :specificTemplate="c9_specificTemplate"
      class="page-component-item"
    />

    <TestimonialsV2
      description="Mira por qué los clientes eligen Formester en lugar de Typeform. Los testimonios se tradujeron del inglés."
      version="home"
      note="Los testimonios se tradujeron del inglés."
      :heading="c10_heading"
      :testimonials="c10_testimonials"
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="Automatiza tus flujos de trabajo sin escribir código."
      :title="c11_title"
      class="page-component-item"
    />

    <Usecase
      description="Haz más con Formester."
      :title="c12_title"
      :usecase="c12_usecase"
      class="page-component-item"
    />

    <FaqSection :title="c13_title" :faqList="c13_faqList" class="page-component-item" />

    <CallToActionSection :ctaValue="c14_ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.es'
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

const c0_title = [
  {
    id: 2419,
    text: 'Formester, una alternativa a Typeform que hace más',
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
    navTitle: 'Creador',
    title: 'Sin límites en los campos esenciales',
    image: {
      id: 2701,
      imageAlt: 'creador de formularios',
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
          'Cobra pagos y recibe archivos con el plan Free. La lógica básica para mostrar u ocultar preguntas también es gratis, y la lógica avanzada empieza en el plan Personal.',
        icon: {
          id: 2709,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 47,
        featureTitle: 'Accede a todos los tipos de campo sin costos ocultos.',
        icon: {
          id: 2710,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 46,
        featureTitle: 'Obtén herramientas avanzadas sin cambiar de plan.',
        icon: {
          id: 2708,
          imageAlt: 'icono de verificación',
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
    navTitle: 'Diseño',
    title: 'Diseña a tu manera',
    image: {
      id: 2702,
      imageAlt: 'captura de la interfaz del creador de formularios de Formester',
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
        featureTitle: 'Elige formularios en tarjetas o en una sola página.',
        icon: {
          id: 2711,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 52,
        featureTitle: 'Inserta formularios en cualquier sitio web sin complicaciones.',
        icon: {
          id: 2713,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 49,
        featureTitle: 'Combina tipografías, colores y logotipos con facilidad.',
        icon: {
          id: 2712,
          imageAlt: 'icono de verificación',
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
    navTitle: 'Analítica',
    title: 'Mide y mejora con analítica',
    image: {
      id: 2703,
      imageAlt: 'analítica',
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
        featureTitle: 'Detecta al instante dónde abandonan las personas.',
        icon: {
          id: 2719,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 56,
        featureTitle: 'Consulta cada respuesta en una tabla de envíos.',
        icon: {
          id: 2717,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 55,
        featureTitle: 'Exporta los datos cuando quieras para analizarlos a fondo.',
        icon: {
          id: 2718,
          imageAlt: 'icono de verificación',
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
    navTitle: 'Automatizaciones',
    title: 'Conecta tus herramientas con facilidad',
    image: {
      id: 2704,
      imageAlt: 'automatizaciones',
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
        featureTitle: 'Usa integraciones potentes con Slack, Sheets y Zapier.',
        icon: {
          id: 2714,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 51,
        featureTitle: 'Automatiza tareas y ahorra horas de trabajo.',
        icon: {
          id: 2715,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 54,
        featureTitle: 'Trabaja con eficiencia con activadores simples e inteligentes.',
        icon: {
          id: 2716,
          imageAlt: 'icono de verificación',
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
    text: `Más de ${USER_COUNT} usuarios en todo el mundo`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 2882,
    text: '¿Por qué buscar una alternativa a Typeform?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1267,
    header: 'Precios altos',
    body: 'Typeform es uno de los creadores de formularios más caros, y a las pequeñas empresas o a los equipos con presupuesto ajustado les cuesta acceder a las funciones avanzadas sin estirar su presupuesto.',
    body_markdown:
      'Typeform es uno de los creadores de formularios más caros, y a las pequeñas empresas o a los equipos con presupuesto ajustado les cuesta acceder a las funciones avanzadas sin estirar su presupuesto.',
    list: [],
  },
  {
    id: 1277,
    header: 'Límites del plan gratuito',
    body: 'La versión gratuita limita el número de preguntas y respuestas, a menudo se queda corta para encuestas o quizzes básicos y obliga a cambiar de plan antes de lo esperado.',
    body_markdown:
      'La versión gratuita limita el número de preguntas y respuestas, a menudo se queda corta para encuestas o quizzes básicos y obliga a cambiar de plan antes de lo esperado.',
    list: [],
  },
  {
    id: 1278,
    header: 'Funciones limitadas en los planes más bajos',
    body: 'El análisis de abandono, los formularios en varios idiomas y el seguimiento con Google Analytics requieren el plan Business, que cuesta US$91 al mes con facturación anual.',
    body_markdown:
      'El análisis de abandono, los formularios en varios idiomas y el seguimiento con Google Analytics requieren el plan Business, que cuesta US$91 al mes con facturación anual.',
    list: [],
  },
  {
    id: 1279,
    header: 'Preocupaciones por la privacidad de los datos',
    body: 'Todos los datos se guardan en los servidores de Typeform, y el control total sobre dónde residen solo existe en el nivel Enterprise, lo que preocupa a las organizaciones atentas a la privacidad.',
    body_markdown:
      'Todos los datos se guardan en los servidores de Typeform, y el control total sobre dónde residen solo existe en el nivel Enterprise, lo que preocupa a las organizaciones atentas a la privacidad.',
    list: [],
  },
  {
    id: 1280,
    header: 'Desventajas del diseño de una pregunta a la vez',
    body: 'A algunas personas les gusta, pero muchas lo encuentran lento y frustrante, porque no permite revisar ni editar varias respuestas con facilidad.',
    body_markdown:
      'A algunas personas les gusta, pero muchas lo encuentran lento y frustrante, porque no permite revisar ni editar varias respuestas con facilidad.',
    list: [],
  },
]
const c4_title = [
  {
    id: 1413,
    text: 'Comparación de planes gratuitos',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_title = [
  {
    id: 3056,
    text: '¿Y las funciones avanzadas?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_title = [
  {
    id: 1414,
    text: 'Comparación de precios',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
// Comparison tables. Competitor facts from the competitor's own pricing and help pages, as of October 2026.
// Formester plans and prices from constants/plan.js and formester.com/pricing.
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Planes gratuitos',
    title: c4_title,
    description: 'Lo que obtienes por US$0 en cada plataforma.',
    cols: [
      { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
      { key: 'tf-free', brand: 'Typeform', plan: 'Free' },
    ],
    rows: [
      { label: 'Formularios', values: ['Ilimitados', 'Ilimitados'] },
      { label: 'Respuestas', values: ['Ilimitadas', '10 al mes'] },
      { label: 'Lógica condicional', values: ['Mostrar u ocultar preguntas', 'Incluida'] },
      { label: 'Campos ocultos', values: ['Incluidos', 'Incluidos'] },
      { label: 'Creación de formularios con IA', values: ['2 formularios al día', 'Incluida'] },
      { label: 'Pagos con Stripe o PayPal', values: ['Incluidos', 'Solo en planes de pago'] },
      { label: 'Carga de archivos', values: ['100 MB de almacenamiento', 'Solo en planes de pago'] },
      { label: 'Campo de firma', values: ['Incluido', 'Solo en planes de pago'] },
      { label: 'Protección antispam con reCAPTCHA', values: ['Incluida', 'Solo en planes de pago'] },
      { label: 'Análisis de abandono', values: ['Incluido', 'Desde Business, US$91/mes'] },
      { label: 'Quitar la marca', values: ['Desde Personal, US$12/mes', 'Desde Plus, US$56/mes'] },
      { label: 'Descargar respuestas', values: ['Exportación a CSV', 'Exportación a hoja de cálculo'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Funciones avanzadas',
    title: c5_title,
    description: 'El plan más barato que incluye cada función. Los precios son por mes, con facturación anual.',
    cols: [
      { key: 'fm', brand: 'Plan que necesitas', plan: 'Formester', label: 'Formester', us: true },
      { key: 'tf', brand: 'Plan que necesitas', plan: 'Typeform', label: 'Typeform' },
    ],
    rows: [
      { label: 'Dominio propio', values: ['Business, US$45/mes', 'Solo Enterprise'] },
      { label: 'Formularios en varios idiomas', values: ['Business, US$45/mes', 'Business, US$91/mes'] },
      { label: 'Google Analytics y Tag Manager', values: ['Personal, US$12/mes', 'Business, US$91/mes'] },
      { label: 'Kit de marca', values: ['Personal, US$12/mes', 'Plus, US$56/mes'] },
      { label: 'Pagos', values: ['Free', 'Basic, US$28/mes'] },
      { label: 'Respuestas parciales', values: ['Business, US$45/mes', 'Basic, US$28/mes'] },
      { label: 'Acceso a la API', values: ['Business, US$45/mes', 'Free'] },
      { label: 'Soporte por chat en vivo', values: ['Free', 'Plus, US$56/mes'] },
      { label: 'Soporte prioritario', values: ['Business, US$45/mes', 'Business, US$91/mes'] },
    ],
  },
  {
    id: 'pricing',
    eyebrow: 'Precios',
    title: c6_title,
    description:
      'Los planes de pago lado a lado, en dólares estadounidenses (USD). Formester también tiene un plan Free con respuestas ilimitadas.',
    cols: [
      { key: 'tf-basic', brand: 'Typeform', plan: 'Basic' },
      { key: 'tf-plus', brand: 'Typeform', plan: 'Plus' },
      { key: 'tf-business', brand: 'Typeform', plan: 'Business' },
      { key: 'fm-personal', brand: 'Formester', plan: 'Personal', us: true },
      { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
    ],
    rows: [
      { label: 'Precio por mes, con facturación anual', values: ['US$28', 'US$56', 'US$91', 'US$12', 'US$45'] },
      { label: 'Precio por mes, con facturación mensual', values: ['US$39', 'US$79', 'US$129', 'US$13', 'US$49'] },
      { label: 'Respuestas incluidas por mes', values: ['100', '1.000', '10.000', 'Ilimitadas', 'Ilimitadas'] },
      { label: 'Usuarios', values: ['1', '3', '5', '1', '25 miembros del equipo'] },
      { label: 'Formularios', values: ['Ilimitados', 'Ilimitados', 'Ilimitados', 'Ilimitados', 'Ilimitados'] },
      { label: 'Almacenamiento de archivos', values: ['1 GB', '2 GB', '4 GB', '1 GB', '50 GB'] },
      { label: 'Quitar la marca', values: ['No incluido', 'Incluido', 'Incluido', 'Incluido', 'Incluido'] },
    ],
  },
]
const c7_itemList = [
  {
    id: 2051,
    title: 'Dominios propios',
    description: 'Aloja los formularios en tu propio dominio para una experiencia con tu marca.',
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
      imageAlt: 'dominio propio',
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
    title: 'Inserción sencilla',
    description: 'Agrega formularios a cualquier sitio web con solo copiar y pegar un fragmento de código.',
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
      imageAlt: 'formulario insertado',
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
    title: 'Tabla de envíos',
    description: 'Gestiona todas las respuestas en un panel simple y ordenado.',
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
      imageAlt: 'envíos de formularios',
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
    title: 'Lógica sin límites',
    description: 'Crea formularios más inteligentes con ramificaciones, saltos y flujos condicionales.',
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
      imageAlt: 'formularios dinámicos',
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
    title: 'Crece con tu equipo',
    description: 'Colabora, comparte el acceso y crece sin toparte con límites de uso.',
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
      imageAlt: 'colaboración en equipo',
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
    text: '¿Por qué elegir Formester?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_title = [
  {
    id: 2421,
    text: '¿Cómo cambiarte?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_itemList = [
  {
    id: 2056,
    title: 'Importar',
    description:
      'Pega la URL de tu Typeform o usa la IA para recrearlo en segundos. Importa sin perder tiempo ni esfuerzo.',
    description_markdown:
      'Pega la URL de tu Typeform o usa la IA para recrearlo en segundos. Importa sin perder tiempo ni esfuerzo.',
    icon: null,
    cardImage: {
      id: 2705,
      imageAlt: 'captura del creador de formularios de Formester',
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
    title: 'Personalizar',
    description:
      'Agrega logotipos, tipografías y colores, o aloja en tu dominio. Haz que cada formulario refleje la identidad de tu marca.',
    description_markdown:
      'Agrega logotipos, tipografías y colores, o aloja en tu dominio. Haz que cada formulario refleje la identidad de tu marca.',
    icon: null,
    cardImage: {
      id: 2706,
      imageAlt: 'captura del creador de formularios de Formester',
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
    title: 'Insertar',
    description:
      'Comparte enlaces, inserta el formulario en tu sitio o envíalo por correo. Sigue las respuestas y conéctate con tus aplicaciones favoritas.',
    description_markdown:
      'Comparte enlaces, inserta el formulario en tu sitio o envíalo por correo. Sigue las respuestas y conéctate con tus aplicaciones favoritas.',
    icon: null,
    cardImage: {
      id: 2707,
      imageAlt: 'captura del creador de formularios de Formester',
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
    text: 'Más de 500 plantillas gratuitas',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_button = {
  id: 1059,
  link: lp('/templates/'),
  text: 'Ver más...',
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
    text: 'Lo que dicen nuestros clientes',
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
      'Antes de esta probé unas 4 herramientas de quizzes para nuestro embudo de leads y, la verdad, es la única que no terminé odiando. La IA hizo la mayor parte del trabajo y la personalización funciona de verdad.',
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
      'Llevamos más de treinta años en el negocio y nunca estuvimos conformes con nuestros formularios hasta que encontramos Formester. Ahora nuestros clientes disfrutan de verdad al completar y enviar formularios en línea. Si buscas una plataforma para crear formularios en línea, no busques más: Formester es la mejor. ¡Tus clientes te lo agradecerán!',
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
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Muy intuitivo, y las encuestas se ven realmente profesionales desde el principio. Lo más importante: pedí una escala de calificación personalizada y la lanzaron en cuestión de horas. Un soporte excelente, claramente mejor que el de Jotform.',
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
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'logotipo de Wato Coding Hub',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'logotipo de Wato Coding Hub',
        caption: 'logotipo de Wato Coding Hub',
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
      'Busqué durante mucho tiempo un producto con el que enviar boletines y encuestas a mi base de datos. Probé muchos tipos de software y encontré que varios eran difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar y su usabilidad es impecable. ¡Lo recomiendo mucho!',
    createdAt: '2024-06-18T03:52:39.354Z',
    updatedAt: '2025-01-22T02:57:47.756Z',
    publishedAt: '2024-06-18T03:52:43.800Z',
    companyLogo: {
      id: 226,
      imageAlt: 'logotipo de Suggesterfy',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1683,
        name: 'suggesterfy_logo.webp',
        alternativeText: 'logotipo de Suggesterfy',
        caption: 'logotipo de Suggesterfy',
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
      'Formester es una de las mejores herramientas de encuestas subestimadas que existen… Es extremadamente personalizable… Su soporte es genial… Se lo recomiendo sin dudar a cualquiera que busque una alternativa a los creadores de formularios de siempre.',
    createdAt: '2025-06-29T23:30:04.374Z',
    updatedAt: '2025-10-31T04:00:30.746Z',
    publishedAt: '2025-06-29T23:30:06.260Z',
    companyLogo: {
      id: 3648,
      imageAlt: 'logotipo de Eastview',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4097,
        name: 'eastview-logo-header-300x120 1.png',
        alternativeText: 'logotipo de Eastview',
        caption: 'logotipo de Eastview',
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
    text: '¡Conéctate con aplicaciones potentes!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c12_title = [
  {
    id: 2423,
    text: '¡Hecho para cualquier tarea!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c12_usecase = [
  {
    id: 72,
    title: 'Recopilación de opiniones',
    description: 'Recopila opiniones en línea y sin conexión. Resume las respuestas y toma mejores decisiones.',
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
    title: 'Evaluación en línea',
    description: 'Crea quizzes o exámenes avanzados con puntuación automática para automatizar la evaluación.',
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
    title: 'Recepción de solicitudes',
    description:
      'Recibe documentos y archivos. Usa la lógica para filtrar y clasificar a los postulantes dentro del formulario.',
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
    title: 'Cobro de pagos',
    description:
      'Acepta pagos seguros desde tus formularios, sigue las transacciones y gestiona pedidos sin herramientas adicionales.',
    image: {
      id: 3899,
      name: 'online payments.png',
      alternativeText: 'online payments',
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
    text: 'Preguntas frecuentes',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c13_faqList = [
  {
    id: 1086,
    header: '¿Puedo mantener el mismo aspecto que en Typeform?',
    body: 'Puedes hacer incluso más. Formester te permite personalizar por completo el diseño, los colores, las tipografías e incluso tu propio dominio.',
    body_markdown:
      'Puedes hacer incluso más. Formester te permite personalizar por completo el diseño, los colores, las tipografías e incluso tu propio dominio.\n\n',
    list: [],
  },
  {
    id: 1087,
    header: '¿Formester tiene las mismas funciones que Typeform?',
    body: 'Formester cubre las funciones básicas que los equipos usan en Typeform, como lógica, campos ocultos, pagos e inserciones. Además, suma un campo de firma en todos los planes y documentos PDF generados a partir de los envíos en el plan Business.\n\n',
    body_markdown:
      'Formester cubre las funciones básicas que los equipos usan en Typeform, como lógica, campos ocultos, pagos e inserciones. Además, suma un campo de firma en todos los planes y documentos PDF generados a partir de los envíos en el plan Business.\n\n',
    list: [],
  },
  {
    id: 1088,
    header: '¿Y si ya creé todos mis formularios en Typeform?',
    body: 'Puedes importarlos fácilmente a tu cuenta de Formester durante el proceso de creación del formulario.\n\n',
    body_markdown:
      'Puedes importarlos fácilmente a tu cuenta de Formester durante el proceso de creación del formulario.\n\n',
    list: [],
  },
  {
    id: 1092,
    header: '¿Mis formularios se verán profesionales?',
    body: 'Por supuesto. Los formularios de Formester son limpios, funcionan bien en celular y se adaptan perfectamente a tu marca.\n\n',
    body_markdown:
      'Por supuesto. Los formularios de Formester son limpios, funcionan bien en celular y se adaptan perfectamente a tu marca.\n\n',
    list: [],
  },
  {
    id: 1089,
    header: '¿Qué tipo de soporte recibiré?',
    body: 'Recibes ayuda real de personas reales. Sin bots y sin demoras: respuestas cuando las necesitas.',
    body_markdown: 'Recibes ayuda real de personas reales. Sin bots y sin demoras: respuestas cuando las necesitas.',
    list: [],
  },
  {
    id: 1090,
    header: '¿Puedo probar Formester antes de pagar?',
    body: 'Sí. El plan Free de Formester incluye formularios y respuestas ilimitados, carga de archivos y cobro de pagos. La lógica básica para mostrar u ocultar preguntas también es gratis, y la lógica avanzada empieza en el plan Personal.',
    body_markdown:
      'Sí. El plan Free de Formester incluye formularios y respuestas ilimitados, carga de archivos y cobro de pagos. La lógica básica para mostrar u ocultar preguntas también es gratis, y la lógica avanzada empieza en el plan Personal.',
    list: [],
  },
  {
    id: 1091,
    header: '¿Qué hace mejor a Formester que a Typeform?',
    body: 'Más control, mejores precios, una configuración más sencilla y soporte de verdad. No eres un usuario más: tienes respaldo.',
    body_markdown:
      'Más control, mejores precios, una configuración más sencilla y soporte de verdad. No eres un usuario más: tienes respaldo.',
    list: [],
  },
]
const c14_ctaValue = {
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
      link: 'https://app.formester.com/users/sign_up?locale=es',
      text: 'Empezar gratis',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}

useLocalizedHead()

const TITLE = 'Alternativa a Typeform gratis: Formester (más por menos)'
const DESCRIPTION =
  'Formester es una alternativa a Typeform gratis: creación con IA, control total del diseño, dominio propio y todos los tipos de campo sin pagar extra.'
const PAGE_URL = 'https://formester.com/es/alternativa-a-typeform/'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2025-09-24T00:59:03.370Z' },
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
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'alternativa a typeform, alternativa a typeform gratis, mejor alternativa a typeform, alternativa typeform, typeform gratis, creador de formularios',
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/typeform-alternative.css"></style>
