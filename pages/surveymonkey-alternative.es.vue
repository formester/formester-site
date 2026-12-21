<template>
  <div>
    <HeroTabShowcase
      description="Una alternativa a SurveyMonkey sin costos ocultos, con acceso completo y control total sobre tus encuestas."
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

    <FeatureDetailsSection :title="c8_title" :itemList="c8_itemList" class="page-component-item" />

    <SimpleStepsCreate :title="c9_title" :itemList="c9_itemList" class="page-component-item" />

    <TemplateSection
      description="Las plantillas están en inglés."
      :title="c10_title"
      :button="c10_button"
      :specificTemplate="c10_specificTemplate"
      class="page-component-item"
    />

    <TestimonialsV2
      description="Lo que dicen nuestros clientes sobre Formester"
      version="home"
      :heading="c11_heading"
      :testimonials="c11_testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="¡Conecta tus formularios con más de 1.000 apps!"
      :title="c12_title"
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
    text: 'Formester, una alternativa a SurveyMonkey gratis ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = [
  {
    id: 1103,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar, es gratis',
    type: 'Primary',
    showArrow: null,
  },
]
const c0_clickTriggers = [
  {
    id: 1785,
    text: 'Gratis para siempre',
  },
  {
    id: 1786,
    text: 'Acceso inmediato',
  },
  {
    id: 1787,
    text: 'Precios claros',
  },
]
const c0_tabCardContent = [
  {
    id: 105,
    navTitle: 'Marca completa',
    title: 'Personaliza sin límites',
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
        featureTitle: 'Agrega logotipos, fuentes y diseños',
        icon: {
          id: 3531,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 181,
        featureTitle: 'Sin trampas de actualización ni extras',
        icon: {
          id: 3530,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 186,
        featureTitle: 'Genera confianza con tu diseño',
        icon: {
          id: 3532,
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
    id: 107,
    navTitle: 'Mejores análisis',
    title: 'Datos que de verdad son tuyos',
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
        featureTitle: 'Obtén informes sin cargos extra',
        icon: {
          id: 3534,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 184,
        featureTitle: 'Exporta los datos al instante',
        icon: {
          id: 3537,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 182,
        featureTitle: 'Mantén el control total de las respuestas',
        icon: {
          id: 3536,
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
    id: 104,
    navTitle: 'Soporte real',
    title: 'Personas que de verdad ayudan',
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
        featureTitle: 'Respuestas rápidas que resuelven problemas',
        icon: {
          id: 3535,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 178,
        featureTitle: 'Disponible en todos los planes',
        icon: {
          id: 3533,
          imageAlt: 'icono de verificación',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 187,
        featureTitle: 'Sin filas de tickets ni demoras',
        icon: {
          id: 3538,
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
    id: 3386,
    text: `Más de ${USER_COUNT} usuarios de todo el mundo confían en nosotros`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 3395,
    text: '¿Por qué buscar una alternativa a SurveyMonkey?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1318,
    header: 'Límites ocultos en el plan gratuito',
    body: 'Muchas personas descubren demasiado tarde que el plan gratuito de SurveyMonkey bloquea sus datos tras un pago. Formester te da acceso completo a tus resultados, incluso en el plan Free, sin restricciones ocultas.',
    body_markdown:
      'Muchas personas descubren demasiado tarde que el plan gratuito de SurveyMonkey bloquea sus datos tras un pago. Formester te da acceso completo a tus resultados, incluso en el plan Free, sin restricciones ocultas.',
    list: [],
  },
  {
    id: 1317,
    header: 'Costos inesperados y precios poco claros',
    body: 'Quienes usan SurveyMonkey cuentan que reciben cobros inesperados, renovaciones automáticas y problemas con los reembolsos. Formester mantiene los precios simples, transparentes y predecibles. Lo que ves es lo que pagas.',
    body_markdown:
      'Quienes usan SurveyMonkey cuentan que reciben cobros inesperados, renovaciones automáticas y problemas con los reembolsos. Formester mantiene los precios simples, transparentes y predecibles. Lo que ves es lo que pagas.',
    list: [],
  },
  {
    id: 1322,
    header: 'Personalización sin límites',
    body: 'SurveyMonkey limita la marca en los planes más bajos. Formester te da libertad total, desde dominios y fuentes personalizados hasta diseños con tu marca, incluso para equipos pequeños.',
    body_markdown:
      'SurveyMonkey limita la marca en los planes más bajos. Formester te da libertad total, desde dominios y fuentes personalizados hasta diseños con tu marca, incluso para equipos pequeños.',
    list: [],
  },
  {
    id: 1321,
    header: 'Una cuenta y un acceso que controlas tú',
    body: 'Se acabó quedarte fuera de tu cuenta o perder tu trabajo. Con Formester, tu cuenta, tus datos y tus permisos siguen bajo tu control, con acceso confiable y autenticación segura.',
    body_markdown:
      'Se acabó quedarte fuera de tu cuenta o perder tu trabajo. Con Formester, tu cuenta, tus datos y tus permisos siguen bajo tu control, con acceso confiable y autenticación segura.',
    list: [],
  },
  {
    id: 1319,
    header: 'Soporte que de verdad ayuda',
    body: 'Quienes usan SurveyMonkey se quejan de las largas esperas y de la poca ayuda. Formester ofrece soporte humano real, con soluciones rápidas y útiles, incluso para quienes usan el plan gratuito.',
    body_markdown:
      'Quienes usan SurveyMonkey se quejan de las largas esperas y de la poca ayuda. Formester ofrece soporte humano real, con soluciones rápidas y útiles, incluso para quienes usan el plan gratuito.',
    list: [],
  },
  {
    id: 1320,
    header: 'Reembolsos justos y planes flexibles',
    body: 'Sin renovaciones ocultas ni trucos de facturación. Formester envía recordatorios antes de renovar, permite pasar a un plan inferior con facilidad y es transparente con los reembolsos.',
    body_markdown:
      'Sin renovaciones ocultas ni trucos de facturación. Formester envía recordatorios antes de renovar, permite pasar a un plan inferior con facilidad y es transparente con los reembolsos.',
    list: [],
  },
]
const c4_title = [
  {
    id: 3390,
    text: 'Formester frente a SurveyMonkey',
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
      'Formester hace que crear encuestas sea simple, transparente y potente. Crea encuestas con tu marca, usa IA para hacerlo más rápido y gestiona tus datos con confianza, con precios claros y soporte que responde.',
    description_markdown:
      'Formester hace que crear encuestas sea simple, transparente y potente. Crea encuestas con tu marca, usa IA para hacerlo más rápido y gestiona tus datos con confianza, con precios claros y soporte que responde.',
    icon: null,
    cardImage: {
      id: 3477,
      imageAlt: 'captura de pantalla del creador de formularios de Formester',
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
      'SurveyMonkey ofrece herramientas de encuestas tradicionales, pero con frecuencia frustra a sus usuarios con funciones bloqueadas, cargos ocultos y poco soporte. Los equipos en crecimiento se topan con límites poco claros y planes rígidos.',
    description_markdown:
      'SurveyMonkey ofrece herramientas de encuestas tradicionales, pero con frecuencia frustra a sus usuarios con funciones bloqueadas, cargos ocultos y poco soporte. Los equipos en crecimiento se topan con límites poco claros y planes rígidos.',
    icon: null,
    cardImage: {
      id: 3479,
      imageAlt: 'captura de pantalla de SurveyMonkey',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4026,
        name: 'a screenshot of surveymonkey.png',
        alternativeText: 'a screenshot of surveymonkey',
        caption: 'a screenshot of surveymonkey',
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
    text: '¿Cuál es la diferencia?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_title = [
  {
    id: 3391,
    text: '¿Y las funciones avanzadas?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_title = [
  {
    id: 3392,
    text: 'Comparación de precios',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
// Comparison tables.
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Planes gratuitos',
    title: c5_title,
    description:
      'Lo que recibes por US$0 en cada plataforma. Los datos de SurveyMonkey vienen de sus páginas de precios de Estados Unidos, a octubre de 2026.',
    cols: [
      { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
      { key: 'sm-basic', brand: 'SurveyMonkey', plan: 'Basic (gratis)' },
    ],
    rows: [
      { label: 'Encuestas y formularios', values: ['Ilimitados', 'Ilimitados'] },
      { label: 'Preguntas por encuesta', values: ['Ilimitadas', '10'] },
      { label: 'Respuestas', values: ['Ilimitadas', 'Limitadas, la cantidad se muestra después de registrarte'] },
      { label: 'Crear con IA', values: ['2 formularios al día', 'Incluido'] },
      { label: 'Lógica para omitir preguntas', values: ['Desde Personal, US$12/mes', 'Limitada'] },
      { label: 'Aceptar pagos', values: ['Incluido', 'Limitado'] },
      { label: 'Carga de archivos', values: ['100 MB de almacenamiento', 'Limitada'] },
      { label: 'Agregar tu logotipo', values: ['Incluido', 'Solo en planes de pago'] },
      { label: 'Exportar respuestas', values: ['Exportación a CSV', 'Solo en planes de pago'] },
      { label: 'Correo de confirmación para quienes responden', values: ['Incluido', 'Solo en planes de pago'] },
      { label: 'Insertar en tu sitio web', values: ['Incluido', 'Incluido'] },
      { label: 'Integración con Zapier', values: ['Incluida', 'Incluida'] },
      { label: 'Soporte', values: ['Chat en vivo con el equipo', 'Bot de ayuda'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Funciones avanzadas',
    title: c6_title,
    description:
      'El plan más barato que incluye cada función. Los precios de Formester son por mes, con facturación anual. SurveyMonkey Standard se factura cada mes; Advantage y Premier, cada año.',
    cols: [
      { key: 'fm', brand: 'El plan que necesitas', plan: 'Formester', label: 'Formester', us: true },
      { key: 'sm', brand: 'El plan que necesitas', plan: 'SurveyMonkey', label: 'SurveyMonkey' },
    ],
    rows: [
      { label: 'Quitar la marca', values: ['Personal, US$12/mes', 'Premier, US$139/mes'] },
      { label: 'Encuestas multilingües', values: ['Business, US$45/mes', 'Premier, US$139/mes'] },
      { label: 'Aceptar pagos', values: ['Free', 'Advantage, US$39/mes'] },
      { label: 'Carga de archivos', values: ['Free', 'Advantage, US$39/mes'] },
      { label: 'Variables personalizadas (campos ocultos)', values: ['Free', 'Advantage, US$39/mes'] },
      { label: 'Exportar respuestas', values: ['Free', 'Standard o Advantage, desde US$39/mes'] },
      { label: 'Lógica para omitir preguntas', values: ['Personal, US$12/mes', 'Basic (gratis), limitada'] },
      {
        label: 'Cuentas de equipo',
        values: ['Business, US$45/mes, 25 miembros', 'Team Advantage, US$30 por usuario al mes, 3 o más usuarios'],
      },
    ],
  },
  {
    id: 'pricing',
    eyebrow: 'Precios',
    title: c7_title,
    description:
      'Los planes de pago lado a lado, en dólares estadounidenses (USD). Los precios de SurveyMonkey vienen de surveymonkey.com/pricing, a octubre de 2026. Formester también tiene un plan gratuito con respuestas ilimitadas.',
    cols: [
      { key: 'sm-standard', brand: 'SurveyMonkey', plan: 'Standard' },
      { key: 'sm-advantage', brand: 'SurveyMonkey', plan: 'Advantage' },
      { key: 'sm-premier', brand: 'SurveyMonkey', plan: 'Premier' },
      { key: 'fm-personal', brand: 'Formester', plan: 'Personal', us: true },
      { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
    ],
    rows: [
      {
        label: 'Precio por mes, con facturación anual',
        values: ['No disponible', 'US$39', 'US$139', 'US$12', 'US$45'],
      },
      {
        label: 'Precio por mes, con facturación mensual',
        values: ['US$149', 'No disponible', 'No disponible', 'US$13', 'US$49'],
      },
      {
        label: 'Respuestas incluidas',
        values: ['1.000 al mes', '15.000 al año', '40.000 al año', 'Ilimitadas', 'Ilimitadas'],
      },
      {
        label: 'Respuestas adicionales',
        values: ['US$0,15 cada una', 'US$0,15 cada una', 'US$0,15 cada una', 'No hacen falta', 'No hacen falta'],
      },
      { label: 'Usuarios', values: ['1', '1', '1', '1', '25 miembros del equipo'] },
      { label: 'Quitar la marca', values: ['No incluido', 'No incluido', 'Incluido', 'Incluido', 'Incluido'] },
    ],
  },
]
const c8_title = [
  {
    id: 3389,
    text: '¿Por qué elegir Formester?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_itemList = [
  {
    id: 2159,
    title: 'Soporte que se preocupa',
    description:
      'Personas reales responden rápido y te ayudan a resolver los problemas, sin hacerte esperar en una fila.',
    description_markdown:
      'Personas reales responden rápido y te ayudan a resolver los problemas, sin hacerte esperar en una fila.',
    icon: null,
    cardImage: {
      id: 3476,
      imageAlt: 'Soporte al cliente',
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
    title: 'Crear encuestas de verdad es simple',
    description: 'Crea encuestas profesionales en segundos con IA. Sin herramientas bloqueadas ni pagos ocultos.',
    description_markdown: `Crea formularios en segundos con nuestro **[creador de formularios con IA](${lp('/ai-form-generator/')})**. Sin curva de aprendizaje, solo resultados rápidos y profesionales.`,
    icon: null,
    cardImage: {
      id: 3478,
      imageAlt: 'Crear formularios de verdad es simple',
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
    title: 'Funciones avanzadas que importan',
    description:
      'Desde lógica con IA hasta encuestas multilingües, Formester te da todo lo que necesitas sin condiciones ocultas.',
    description_markdown:
      'Desde lógica con IA hasta encuestas multilingües, Formester te da todo lo que necesitas sin condiciones ocultas.',
    icon: null,
    cardImage: {
      id: 3475,
      imageAlt: 'funciones potentes',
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
    title: 'Precios justos y transparentes',
    description: 'Sin renovaciones sorpresa ni trampas de actualización. Precios claros y por adelantado, siempre.',
    description_markdown: `Funciones potentes a precios que tienen sentido. Sin cargos ocultos ni planes inflados. Pagas solo por el valor que usas. **[Ver precios](${lp('/pricing/')})**...`,
    icon: null,
    cardImage: {
      id: 3480,
      imageAlt: 'crecimiento del negocio',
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
    text: '¿Cómo cambiar?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_itemList = [
  {
    id: 2166,
    title: 'Crea con IA',
    description: 'Crea encuestas completas al instante con el creador de encuestas con IA de Formester.',
    description_markdown: 'Crea encuestas completas al instante con el creador de encuestas con IA de Formester.',
    icon: null,
    cardImage: {
      id: 3482,
      imageAlt: 'captura de pantalla del creador de formularios de Formester',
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
    title: 'Personaliza',
    description: 'Adáptala a tu marca con fuentes, colores, diseños y lógica avanzada.',
    description_markdown: 'Adáptala a tu marca con fuentes, colores, diseños y lógica avanzada.',
    icon: null,
    cardImage: {
      id: 3481,
      imageAlt: 'captura de pantalla del creador de formularios de Formester',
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
    title: 'Comparte e inserta',
    description: 'Publica donde quieras con enlaces, código para insertar o dominios personalizados.',
    description_markdown: 'Publica donde quieras con enlaces, código para insertar o dominios personalizados.',
    icon: null,
    cardImage: {
      id: 3483,
      imageAlt: 'captura de pantalla del creador de formularios de Formester',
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
    text: 'Empieza con más de 500 plantillas gratis',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c10_button = {
  id: 1102,
  link: lp('/templates/'),
  text: 'Ver más plantillas',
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
    text: 'Lo que cuentan nuestros clientes',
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
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de leads, opiniones y encuestas, y no puede ser más sencillo.',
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
    comment: 'Me gusta mucho Formester. Es limpio y directo, y hace muy bien lo que tiene que hacer.',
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
      'Antes de esta probé unas 4 herramientas de quizzes para nuestro embudo de leads y, la verdad, es la única que no terminé odiando. La IA hizo la mayor parte del trabajo y la personalización funciona de verdad.',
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
      'El generador de formularios con IA de Formester cambió la rapidez con la que creamos formularios. El creador de arrastrar y soltar junto con las plantillas generadas con IA me permite armar una encuesta o una votación en minutos, no en horas. La lógica condicional, la carga de archivos y las integraciones fluidas lo hacen muy versátil, y las opciones de personalización permiten que cada formulario se ajuste a nuestra marca a la perfección. Su equipo de soporte también es excepcional. Es la única herramienta de formularios y encuestas que recomendamos',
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
      'Llevamos más de treinta años en el negocio y nunca estuvimos conformes con nuestros formularios hasta que encontramos Formester. Ahora nuestros clientes disfrutan de verdad completando y enviando formularios online. Si buscas una plataforma para crear formularios online… no busques más: Formester es la mejor. ¡Tus clientes te lo agradecerán!',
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
      'Muy intuitivo, y las encuestas se ven realmente profesionales desde el principio. Lo más importante: pedí una escala de calificación personalizada y la lanzaron en cuestión de horas. Un soporte excelente, claramente mejor que el de Jotform.',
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
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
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
      'Formester es una de las mejores herramientas de encuestas subestimadas que hay… Es muy personalizable… Su soporte es genial… Se la recomiendo a cualquiera que busque una alternativa a los creadores de formularios de siempre.',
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
      'Uso Formester para crear mis formularios y me tiene realmente impresionado. La plataforma está llena de funciones… Lo que de verdad los distingue es su atención al cliente excepcional (suelen responder en menos de 10 minutos). El precio también es muy razonable… ¡Muy recomendable!\n',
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
    text: '¡Automatiza flujos de trabajo como un profesional!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c13_title = [
  {
    id: 3397,
    text: 'Preguntas frecuentes',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c13_faqList = [
  {
    id: 1326,
    header: '1. ¿Formester es de verdad gratis, o tendré que pagar después para ver mis datos?',
    body: 'Sí, el plan gratuito de Formester es gratis de verdad. Puedes crear y compartir encuestas, y ver todas las respuestas, sin pagar. No hay límites ocultos ni pagos sorpresa que bloqueen tus datos después de recibir respuestas. Solo cambias de plan cuando decides usar funciones avanzadas, nunca para desbloquear las básicas.',
    body_markdown:
      'Sí, el plan gratuito de Formester es gratis de verdad. Puedes crear y compartir encuestas, y ver todas las respuestas, sin pagar. No hay límites ocultos ni pagos sorpresa que bloqueen tus datos después de recibir respuestas. Solo cambias de plan cuando decides usar funciones avanzadas, nunca para desbloquear las básicas.',
    list: [],
  },
  {
    id: 1323,
    header: '2. ¿En qué se diferencia el precio de Formester del de SurveyMonkey?',
    body: 'Formester usa precios transparentes y fijos. Sabes exactamente cuánto pagarás cada mes, y cada plan muestra con claridad lo que incluye. No hay renovaciones automáticas sin aviso, ni actualizaciones forzadas, ni cobros inesperados. Lo que ves es exactamente lo que recibes.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1327,
    header: '3. ¿Perderé el acceso a los datos de mis encuestas si cancelo o paso a un plan inferior?',
    body: 'No. Siempre conservarás el acceso a tus datos, aunque pases a un plan inferior o canceles tu suscripción. Formester nunca bloquea ni borra tus respuestas. Puedes exportar todo cuando quieras.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1325,
    header: '4. ¿Formester limita el número de respuestas o de preguntas en el plan gratuito?',
    body: 'No. A diferencia de SurveyMonkey, que limita ver más de unas pocas respuestas, Formester te deja recibir y revisar respuestas ilimitadas en el plan gratuito. Siempre ves todos tus resultados.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1324,
    header: '5. ¿Qué tan confiable es el soporte de Formester?',
    body: 'Formester ofrece soporte directo y humano por chat y por correo. Nuestro tiempo de respuesta promedio es de pocas horas, y ayudamos a quienes usan cualquier plan, no solo a los clientes premium. Siempre recibirás ayuda rápida y útil.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1328,
    header: '6. ¿Y si necesito lógica o análisis avanzados en mis encuestas?',
    body: 'La lógica condicional, las reglas para omitir preguntas y las ramificaciones están incluidas desde el plan Personal, a US$12 al mes con facturación anual. Todos los planes, incluido Free, tienen análisis de formularios, análisis de abandono y exportación de tus respuestas a CSV.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1329,
    header: '7. ¿Recibiré recordatorios antes de las renovaciones o los cambios de plan?',
    body: 'Sí. Formester envía recordatorios claros antes de renovar. Puedes cambiar, pausar o bajar de plan cuando quieras desde tu panel. No hay renovaciones sorpresa ni cláusulas de renovación ocultas.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1331,
    header: '8. ¿Qué hace que Formester sea mejor para equipos u organizaciones?',
    body: 'Formester permite colaborar en tiempo real, así que los equipos pueden crear, revisar y analizar encuestas juntos. Puedes gestionar permisos, compartir el acceso y editar encuestas en equipo sin tener que manejar varias cuentas.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1330,
    header: '9. ¿Formester ofrece reembolsos si me equivoco al elegir un plan?',
    body: 'Sí. Si eliges el plan equivocado por error o no quedas satisfecho, nuestro equipo de soporte puede tramitar un reembolso justo. Creemos en los precios honestos y en la facturación transparente.',
    body_markdown: null,
    list: [],
  },
]
const c14_ctaValue = {
  id: 67,
  description: 'Accede a IA avanzada, formularios ilimitados y más. Mira los precios para ver los detalles.',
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
      text: 'Empezar, es gratis',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}

const PAGE_URL = 'https://formester.com/es/alternativa-a-surveymonkey/'
const TITLE = 'Alternativa a SurveyMonkey gratis | Formester'
const DESCRIPTION =
  '¿Cansado de los límites y los costos ocultos de SurveyMonkey? Pásate a Formester: acceso total a tus datos, precios claros y mejor soporte en todos los planes.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2025-10-13T06:11:11.881Z' },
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
        'alternativa a surveymonkey',
        'alternativa surveymonkey gratis',
        'surveymonkey alternativa',
        'crear encuestas',
        'surveymonkey',
      ],
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/surveymonkey-alternative.css"></style>
