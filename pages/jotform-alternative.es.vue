<template>
  <div>
    <JotformAlternativeHero v-bind="hero" />
    <JotformAlternativeTrustBar v-bind="trustBar" />
    <JotformAlternativeComparisonTable v-bind="comparison" />
    <JotformAlternativeReasons v-bind="reasons" />
    <JotformAlternativePickGuide v-bind="pickGuide" />
    <JotformAlternativeMoveSteps v-bind="moveSteps" />
    <TestimonialsV2
      version="home"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Los testimonios se tradujeron del inglés."
    />
    <IntegrationsShowcase v-bind="integrations" />
    <JotformAlternativeClosingBanner v-bind="closingBanner" />
    <FaqSection v-bind="faq" />
    <JotformAlternativeOtherAlternatives v-bind="otherAlternatives" />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.es'
import IconCalendar from '@/components/icons/IconCalendar.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconDollar from '@/components/icons/IconDollar.vue'
import IconGridFour from '@/components/icons/IconGridFour.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconPen from '@/components/icons/IconPen.vue'
import IconRowsStack from '@/components/icons/IconRowsStack.vue'
import IconUsers from '@/components/icons/IconUsers.vue'
import IconUsersPlus from '@/components/icons/IconUsersPlus.vue'
import IconWifiOff from '@/components/icons/IconWifiOff.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'

// The compare section on this page replaces the shared MoreComparisons strip.
definePageMeta({ hideMoreComparisons: true })

const PAGE_URL = 'https://formester.com/es/alternativa-a-jotform/'
const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const JOTFORM_IMPORT_URL = 'https://app.formester.com/forms/create/import/jotform'
const PAGE_TITLE = 'Alternativa a Jotform gratis: formularios y respuestas sin tope'
const PAGE_HEADING = [
  { text: 'Una alternativa a Jotform gratis ' },
  { text: 'sin límite de respuestas', highlight: true },
]
const PAGE_DESCRIPTION =
  'Formester es una alternativa a Jotform gratis con formularios y respuestas ilimitados y pagos en el plan Free. Compara precios e importa tus formularios.'
const SOCIAL_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const lp = useLocalePath()

const hero = {
  eyebrow: 'Formester vs Jotform',
  heading: PAGE_HEADING,
  subheading:
    'Con el plan gratis de Formester tienes formularios ilimitados, respuestas ilimitadas y cobro de pagos. El plan gratis de Jotform se queda en 5 formularios y 100 envíos al mes.',
  primaryCta: { text: 'Prueba Formester gratis', href: SIGN_UP_URL },
  secondaryCta: { text: 'Ver precios', href: lp('/pricing/') },
  notes: ['Gratis para siempre', 'Sin tarjeta de crédito'],
}

const trustBar = {
  line: `Más de ${TEAM_COUNT} equipos confían en Formester`,
  seals: [
    {
      name: 'G2',
      rating: '4,8',
      href: 'https://www.g2.com/products/formester/reviews',
      label: 'Formester en G2: 4,8 estrellas',
    },
    {
      name: 'Capterra',
      rating: '5,0',
      href: 'https://www.capterra.com/p/166904/Formester/',
      label: 'Formester en Capterra: 5,0 estrellas',
    },
    {
      name: 'Trustpilot',
      rating: '4,7',
      href: 'https://www.trustpilot.com/review/formester.com',
      label: 'Formester en Trustpilot: 4,7 estrellas',
    },
    {
      name: 'Product Hunt',
      href: 'https://www.producthunt.com/products/formester',
      label: 'Formester en Product Hunt',
    },
  ],
}

const comparison = {
  heading: 'Formester vs Jotform: precios y funciones',
  intro:
    'Los precios están en dólares estadounidenses (USD) por mes, con pago anual. Una marca de verificación muestra dónde Formester te da más o cuesta menos.',
  betterLabel: 'Mejor aquí:',
  columns: {
    feature: 'Qué obtienes',
    ours: { name: 'Formester', logo: '/img/compare-logos/formester.png' },
    theirs: { name: 'Jotform', logo: '/img/compare-logos/jotform.png' },
  },
  groups: [
    {
      title: 'Precio y límites',
      rows: [
        {
          label: 'Precio mensual',
          ours: 'Free US$0, Personal US$12, Business US$45',
          theirs: 'Free US$0, Bronze US$34, Silver US$39, Gold US$99',
          oursIsBetter: true,
        },
        {
          label: 'Formularios',
          ours: 'Ilimitados en todos los planes',
          theirs: '5 en Free, 25 en Bronze, 50 en Silver, 100 en Gold',
          oursIsBetter: true,
        },
        {
          label: 'Respuestas por mes',
          ours: 'Ilimitadas en todos los planes',
          theirs: '100 en Free, 1.000 en Bronze, 2.500 en Silver, 10.000 en Gold',
          oursIsBetter: true,
        },
        {
          label: 'Almacenamiento de archivos',
          ours: '100 MB en Free, 1 GB en Personal, 50 GB en Business',
          theirs: '100 MB en Free, 1 GB en Bronze, 10 GB en Silver, 100 GB en Gold',
        },
        {
          label: 'Miembros del equipo',
          ours: 'Solo en Business, hasta 25',
          theirs: '1 usuario en todos los planes por debajo de Enterprise',
          oursIsBetter: true,
        },
        {
          label: 'Quitar la marca',
          ours: 'Desde Personal, US$12',
          theirs: 'Desde Bronze, US$34',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Pagos',
      rows: [
        {
          label: 'Pagos por mes',
          ours: [
            'Ilimitados en todos los planes, con ',
            { text: 'Stripe, PayPal y Authorize.Net', href: lp('/features/online-payments/') },
          ],
          theirs: '10 en Free, 100 en Bronze, 250 en Silver, 1.000 en Gold',
          oursIsBetter: true,
        },
        {
          label: 'Pasarelas de pago',
          ours: '3',
          theirs: '30 o más',
        },
        {
          label: 'Comisiones por pago',
          ours: 'Sin comisión. Tu pasarela cobra sus propias tarifas',
          theirs: 'Sin tarifa extra por transacción. Tu pasarela cobra sus propias tarifas',
        },
      ],
    },
    {
      title: 'Funciones de los formularios',
      rows: [
        {
          label: 'Lógica condicional',
          ours: [
            { text: 'Lógica condicional', href: lp('/features/conditional-logic/') },
            ' para mostrar u ocultar preguntas en Free. Reglas Y/O y saltos de página desde Personal',
          ],
          theirs: 'En todos los planes, también en Free',
        },
        {
          label: 'Firmas',
          ours: [
            { text: 'Campo de firma electrónica', href: lp('/features/electronic-signature/') },
            ' en todos los planes, también en Free',
          ],
          theirs: 'Campo de firma, más Jotform Sign con 10 documentos firmados al mes en Free',
        },
        {
          label: 'Formularios sin conexión',
          ours: 'En todos los planes, en el navegador o instalados como app',
          theirs: 'Con la app móvil de Jotform',
        },
        {
          label: 'Idiomas',
          ours: [
            {
              text: 'Traducciones de formularios (en inglés)',
              href: lp('/features/multi-language-form-translations/'),
            },
            ' en Business, con traducción por IA a más de 180 idiomas',
          ],
          theirs: 'Formularios en varios idiomas',
        },
        {
          label: 'Generador de formularios con IA',
          ours: [
            { text: 'Generador de formularios con IA', href: lp('/ai-form-generator/') },
            ' desde un prompt o un PDF en todos los planes, 2 al día en Free',
          ],
          theirs: 'Sí, también en Free',
        },
        {
          label: 'Dominio personalizado',
          ours: [
            { text: 'Tu propio dominio (en inglés)', href: lp('/features/custom-subdomains-for-form-url/') },
            ' en Business, US$45',
          ],
          theirs: 'Solo en Enterprise, con precio por cotización',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Integraciones y datos',
      rows: [
        {
          label: 'Integraciones',
          ours: [
            'Free: Slack, ',
            { text: 'Notion (en inglés)', href: lp('/integrations/notion/') },
            ', Zapier, Mailchimp y 1 Google Sheet. Personal suma HubSpot y Business suma Salesforce. ',
            { text: 'Ver todas las integraciones', href: lp('/integrations/') },
          ],
          theirs: 'Más de 200 integraciones',
        },
        {
          label: 'Google Analytics (GA4) y Tag Manager',
          ours: [
            { text: 'Google Analytics 4 (en inglés)', href: lp('/integrations/google-analytics/') },
            ' y ',
            { text: 'Google Tag Manager (en inglés)', href: lp('/integrations/google-tag-manager/') },
            ' desde Personal',
          ],
          theirs: 'Integración con GA4. Para Tag Manager, insertas el formulario en tu propio sitio',
        },
        {
          label: 'API y servidor MCP para herramientas de IA',
          ours: [
            { text: 'Servidor MCP (en inglés)', href: 'https://docs.formester.com/formester-mcp-server.html' },
            ' en todos los planes, para Claude, ChatGPT y otras. API REST en Business',
          ],
          theirs: 'Servidor MCP y API en todos los planes',
        },
        {
          label: 'HIPAA',
          ours: 'En Enterprise, con un Business Associate Agreement (BAA) firmado',
          theirs: 'Gold y Enterprise',
        },
      ],
    },
  ],
  notes: [
    'Con pago mensual, Formester cuesta US$13 en Personal y US$49 en Business. Jotform cuesta US$39 en Bronze, US$49 en Silver y US$129 en Gold. Formester y Jotform tienen un plan Enterprise con precio personalizado.',
  ],
}

const reasons = {
  heading: 'Por qué la gente busca una alternativa a Jotform',
  intro:
    'Jotform limita formularios, envíos y usuarios en cada plan, y para subir un límite hay que pagar el plan siguiente.',
  items: [
    {
      icon: IconGridFour,
      title: 'El plan gratis de Jotform es muy limitado',
      text: 'Jotform Free se queda en 5 formularios, 100 envíos al mes y 10 pagos al mes. Los envíos almacenados tienen un tope de 500 en total, incluidos los antiguos.',
    },
    {
      icon: IconDollar,
      title: 'El plan de pago más barato de Jotform cuesta más que el de Formester',
      text: 'Jotform Bronze cuesta US$34 al mes con pago anual, o US$39 con pago mensual. Formester Personal cuesta US$12 al mes con pago anual, con respuestas ilimitadas.',
    },
    {
      icon: IconChartColumns,
      title: 'Los planes de pago de Jotform también cuentan los envíos',
      text: 'Jotform Bronze permite 1.000 envíos al mes, Silver 2.500 y Gold 10.000. Un formulario popular puede obligarte a subir de plan.',
    },
    {
      icon: IconUsers,
      title: 'Los equipos en Jotform necesitan Enterprise',
      text: 'Jotform Bronze, Silver y Gold incluyen un solo usuario cada uno. Para sumar a alguien del equipo hay que pasar a Jotform Enterprise, con precio por cotización.',
    },
  ],
  footer: [
    'Para conocer Jotform más a fondo, lee nuestra ',
    { text: 'reseña de Jotform (en inglés)', href: lp('/blog/jotform-review/') },
    '.',
  ],
}

const pickGuide = {
  heading: 'Formester o Jotform: ¿cuál te conviene?',
  intro:
    'Formester es la alternativa a Jotform que te conviene si no quieres topes de formularios ni de respuestas. Jotform es mejor opción si necesitas lógica avanzada gratis, un flujo de firmas o una biblioteca de plantillas muy grande.',
  cards: [
    {
      icon: IconRowsStack,
      title: 'Muchos formularios o muchas respuestas',
      paragraphs: [
        'Elige Formester si siempre te quedas sin formularios o sin envíos del mes. En el plan gratis de Formester puedes publicar un formulario de contacto, una solicitud de empleo y una hoja de inscripción, sin tope de respuestas en ninguno.',
        'Formester sí limita el almacenamiento de archivos: 100 MB en Free, 1 GB en Personal y 50 GB en Business.',
      ],
    },
    {
      icon: IconCalendar,
      title: 'Inscripción a eventos con pagos',
      paragraphs: [
        'Formester acepta pagos de inscripciones a eventos en todos los planes, sin comisión. Agrega un campo de pago al formulario y conecta Stripe, PayPal o Authorize.Net.',
        [
          'Empieza con la ',
          {
            text: 'plantilla de inscripción a eventos (en inglés)',
            href: 'https://formester.com/templates/event-registration-form-1827/',
          },
          ', o compara herramientas en nuestra ',
          {
            text: 'guía de los mejores programas de inscripción (en inglés)',
            href: lp('/blog/best-registration-software/'),
          },
          '.',
        ],
      ],
    },
    {
      icon: IconWifiOff,
      title: 'Recolección de datos en campo sin conexión',
      paragraphs: [
        [
          'Formester tiene ',
          { text: 'formularios sin conexión', href: lp('/features/offline-forms/') },
          ' en todos los planes. Abre el formulario una vez con conexión, o instálalo como app, y recoge respuestas sin señal. Formester guarda las respuestas en el dispositivo y las sube cuando vuelve la conexión.',
        ],
        [
          'Jotform también funciona sin conexión con su app móvil. Comparamos más herramientas en la ',
          {
            text: 'guía de los mejores creadores de formularios sin conexión (en inglés)',
            href: lp('/blog/best-offline-form-builders/'),
          },
          '.',
        ],
      ],
    },
    {
      icon: IconHeart,
      title: 'Formularios que recogen datos de salud',
      paragraphs: [
        'Formester firma un Business Associate Agreement (BAA) de HIPAA solo en el plan Enterprise, y Enterprise tiene precio personalizado. Jotform ofrece HIPAA en Gold y Enterprise. Elige Jotform Gold, a US$99 al mes con pago anual, si necesitas un precio publicado.',
        [
          'Conoce el ',
          { text: 'creador de formularios HIPAA de Formester (en inglés)', href: lp('/hipaa-compliant-form-builder/') },
          ' y ',
          { text: 'qué planes de Jotform incluyen HIPAA (en inglés)', href: lp('/blog/is-jotform-hipaa-compliant/') },
          '.',
        ],
      ],
    },
    {
      icon: IconUsersPlus,
      title: 'Equipos que comparten formularios',
      paragraphs: [
        'Formester Business incluye 25 miembros del equipo, espacios de trabajo, colaboración en tiempo real y permisos que definen quién puede editar o ver. Business cuesta US$45 al mes con pago anual.',
        'Los planes Bronze, Silver y Gold de Jotform incluyen un usuario cada uno, así que un equipo necesita Jotform Enterprise, con precio por cotización.',
      ],
    },
    {
      icon: IconPen,
      title: 'Formularios con tu marca',
      paragraphs: [
        'Puedes agregar tu logo en todos los planes de Formester. Personal, a US$12 al mes con pago anual, quita la marca de Formester y suma un kit de marca para fuentes y colores. Business, a US$45, agrega tu propio dominio y una URL personalizada para el formulario.',
        'Jotform muestra su marca en el plan gratis. Puedes quitar la marca de Jotform desde Bronze, a US$34 al mes con pago anual.',
      ],
    },
  ],
  stay: {
    icon: IconCompass,
    title: 'Cuándo quedarte en Jotform',
    reasons: [
      'Necesitas lógica avanzada en un plan gratis. El plan Free de Formester puede mostrar u ocultar preguntas, pero las reglas Y/O y los saltos de página empiezan en Personal, a US$12 al mes con pago anual.',
      'Necesitas un flujo de firmas. Jotform Sign agrega registros de auditoría, firma en un orden fijo y plantillas de documentos. Formester te da un campo de firma dentro de un formulario.',
      'Quieres partir de una biblioteca de plantillas muy grande. Jotform tiene más de 20.000 plantillas.',
      'Necesitas un proveedor de pagos distinto de Stripe, PayPal o Authorize.Net. Jotform se conecta con 30 o más.',
    ],
  },
}

const moveSteps = {
  badge: 'Cámbiate',
  heading: 'Cómo pasarte desde Jotform',
  intro:
    'Formester tiene un importador de Jotform integrado, así que no tienes que rehacer cada formulario a mano. El importador copia un formulario a la vez y no admite cuentas de Jotform Enterprise.',
  buttons: [{ id: 'start', text: 'Prueba Formester gratis', link: SIGN_UP_URL, type: 'Primary' }],
  steps: [
    {
      title: 'Obtén tu clave API de Jotform',
      description: [
        'Para leer tus formularios, Formester necesita tu clave API de Jotform, un código privado de tu cuenta. Copia la clave desde la ',
        { text: 'página de API de tu cuenta de Jotform', href: 'https://www.jotform.com/myaccount/api' },
        '. Formester nunca guarda la clave.',
      ],
      visual: { fields: [{ label: 'JotForm API Key', value: '••••••••••••4f2a', action: 'Copiar' }] },
    },
    {
      title: 'Importa tu formulario de Jotform',
      description: [
        'En Formester, haz clic en ',
        { strong: 'Create New Form' },
        ', luego en ',
        { strong: 'Import Form' },
        ' y en ',
        { strong: 'Import from JotForm' },
        ', o ve directo a la ',
        { text: 'página de importación de Jotform', href: JOTFORM_IMPORT_URL, newTab: true },
        '. Pega tu clave API de Jotform, elige un formulario y haz clic en ',
        { strong: 'Generate Form' },
        '.',
      ],
      visual: {
        fields: [
          { label: 'JotForm Account Region', value: 'Standard (jotform.com)', select: true },
          { label: 'Select a Form', value: 'Inscripción a evento', select: true },
        ],
        button: 'Generate Form',
      },
    },
    {
      title: 'Agrega lo que el importador de Jotform no copia',
      description:
        'Formester importa preguntas, páginas, estilos y las reglas de lógica que puede reproducir. Agrega a mano los campos de pago y los widgets que falten, y revisa las fórmulas, las claves de reCAPTCHA y los campos de citas. Las reglas Y/O y los saltos de página requieren Formester Personal, a US$12 al mes con pago anual.',
      visual: {
        items: [
          { text: 'Preguntas y páginas', status: 'Importado', done: true },
          { text: 'Colores y fuentes', status: 'Importado', done: true },
          { text: 'Campo de pago', status: 'Agregar', done: false },
        ],
      },
    },
    {
      title: 'Cambia tu sitio al formulario de Formester',
      description:
        'Formester no importa los envíos de Jotform, así que descárgalos desde Jotform en CSV o Excel. Luego reemplaza en tu sitio el código de inserción de Jotform por el de Formester. Envía una respuesta de prueba antes de desactivar el formulario de Jotform.',
      visual: {
        items: [
          { text: 'Respuestas anteriores en CSV', status: 'Listo', done: true },
          { text: 'Código nuevo en tu sitio', status: 'Listo', done: true },
          { text: 'Respuesta de prueba recibida', status: 'Listo', done: true },
        ],
      },
    },
  ],
}

const otherAlternatives = {
  heading: 'Compara las mejores alternativas a Jotform',
  intro: [
    'Algunas otras alternativas a Jotform también permiten empezar gratis. Mira nuestra lista de las ',
    { text: 'mejores alternativas a Jotform (en inglés)', href: lp('/blog/best-jotform-alternatives/') },
    ', o compara Jotform con un competidor aquí abajo.',
  ],
  cta: 'Comparar',
  allLink: { text: 'Ver todas las comparaciones (en inglés)', href: lp('/vs/') },
  tiles: [
    {
      href: lp('/blog/google-forms-vs-jotform-the-comparison-everyone-asked-for/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/google-forms.png'],
      title: 'Jotform vs Google Forms',
      text: 'Google Forms va bien para quienes quieren una herramienta de formularios simple y gratis en Google Workspace (en inglés).',
    },
    {
      href: lp('/jotform-vs-typeform/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/typeform.png'],
      title: 'Jotform vs Typeform',
      text: 'Typeform va bien para quienes quieren formularios con una pregunta por pantalla (en inglés).',
    },
    {
      href: lp('/blog/jotform-vs-surveymonkey-forms-surveys-or-both/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/surveymonkey.png'],
      title: 'Jotform vs SurveyMonkey',
      text: 'SurveyMonkey va bien para quienes envían sobre todo encuestas y preguntas de opinión (en inglés).',
    },
    {
      href: lp('/jotform-vs-formstack/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/formstack.png'],
      title: 'Jotform vs Formstack',
      text: 'Compara precios, HIPAA e integraciones de Jotform y Formstack para equipos más grandes (en inglés).',
    },
  ],
}

const testimonialsHeading = [
  {
    id: 5724,
    text: 'Historias de usuarios',
    highlight: false,
    color: null,
    bold: null,
  },
]
const testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'Antes de esta probé como 4 herramientas de quizzes para nuestro embudo de captación de contactos y, sinceramente, es la única que no terminé odiando. La IA hizo casi todo el trabajo y la personalización funciona de verdad.',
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
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Muy intuitivo, y las encuestas se ven realmente profesionales desde el principio. Lo más importante: pedí una escala de calificación personalizada y la entregaron en pocas horas. Un soporte estelar, claramente mejor que el de Jotform.',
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
      'Formester es lo bastante simple para quienes no programan y lo bastante sofisticado para quienes sí. Diría que poder elegir entre simplicidad y complejidad es una de las fortalezas del producto. Además, el fundador está disponible para responder preguntas y dudas, algo que no pasa todos los días.',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Estoy migrando mis formularios desde Paperform, que usé durante más de 4 años. ¡Hasta ahora me encanta el software! Ya reemplacé con formularios de Formester los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo.',
    createdAt: '2024-06-18T03:47:14.605Z',
    updatedAt: '2025-01-22T02:57:30.159Z',
    publishedAt: '2024-06-18T03:47:18.889Z',
    companyLogo: {
      id: 227,
      imageAlt: 'Dr. Michele Ross',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1685,
        name: 'dr._michelelogo.webp',
        alternativeText: null,
        caption: null,
        width: 300,
        height: 59,
        formats: {
          thumbnail: {
            ext: '.webp',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_dr_michelelogo_2269ae2211.webp',
            hash: 'thumbnail_dr_michelelogo_2269ae2211',
            mime: 'image/webp',
            name: 'thumbnail_dr._michelelogo.webp',
            path: null,
            size: 5.58,
            width: 245,
            height: 48,
          },
        },
        hash: 'dr_michelelogo_2269ae2211',
        ext: '.webp',
        mime: 'image/webp',
        size: 5.87,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/dr_michelelogo_2269ae2211.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.944Z',
        updatedAt: '2024-08-01T14:38:23.944Z',
      },
    },
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    organization: null,
    comment:
      'El creador de formularios con IA de Formester tiene muchas opciones de personalización. Es muy fácil generar formularios online. Los formularios generados también son muy fáciles de usar y funcionan tanto en celular como en computadora. Además, permite crear nuestros propios temas personalizados. También se pueden cargar archivos en las encuestas. Me encanta la simplicidad con la que puedo crear formularios en un par de minutos sin saber programar. La interfaz es muy atractiva y fácil de usar. No hace falta experiencia previa.',
    createdAt: '2026-05-03T09:28:05.067Z',
    updatedAt: '2026-05-03T09:30:18.660Z',
    publishedAt: '2026-05-03T09:30:06.733Z',
    companyLogo: null,
  },
]

const integrations = {
  heading: 'Envía tus datos de Formester a las herramientas que usas',
  description: 'Conecta tus formularios de Formester con más de 1.000 apps',
}

const closingBanner = {
  heading: 'Prueba Formester antes de renovar Jotform',
  text: 'Importa uno de tus formularios de Jotform y envía una respuesta de prueba. Puedes registrarte en Formester sin tarjeta de crédito.',
  cta: { text: 'Prueba Formester gratis', href: SIGN_UP_URL },
}

const faqs = [
  {
    header: '¿Hay una alternativa gratis a Jotform?',
    body: 'Sí. Formester es una alternativa gratis a Jotform con formularios y respuestas ilimitados, cobro de pagos, campo de firma y formularios sin conexión. La lógica básica para mostrar u ocultar preguntas también es gratis. La lógica avanzada y quitar la marca de Formester empiezan en el plan Personal, a US$12 al mes con pago anual.',
  },
  {
    header: '¿Cuál es el mejor creador de formularios gratis?',
    body: 'Formester es una muy buena primera opción si necesitas formularios ilimitados, respuestas ilimitadas y cobro de pagos en un plan gratis. Vale la pena mirar Tally si además necesitas lógica Y/O gratis.',
  },
  {
    header: '¿Cuáles son las desventajas de Jotform?',
    body: 'Las principales desventajas de Jotform son los límites de sus planes. Jotform Free se queda en 5 formularios y 100 envíos al mes, y muestra la marca de Jotform en tus formularios. Los planes de pago también limitan los envíos: 1.000 al mes en Bronze, 2.500 en Silver y 10.000 en Gold. Bronze, Silver y Gold incluyen un usuario cada uno, así que los equipos necesitan Enterprise.',
  },
  {
    header: '¿Existe una versión gratis de Jotform?',
    body: 'Sí. Jotform tiene un plan gratis con 5 formularios, 100 envíos al mes, 100 MB de almacenamiento y 10 pagos al mes.',
  },
  {
    header: '¿Es mejor Google Forms o Jotform?',
    body: 'Google Forms es mejor para una encuesta simple y gratis que envía las respuestas a Google Sheets. Jotform es mejor cuando el formulario debe cobrar pagos o recoger firmas.',
  },
  {
    header: '¿Es mejor SurveyMonkey o Jotform?',
    body: 'SurveyMonkey es mejor para investigación, porque está hecho para encuestas y para analizar los resultados. Jotform es mejor para recoger pedidos, inscripciones, pagos y firmas. Formester también maneja pagos e inscripciones.',
  },
  {
    header: '¿Puedo cobrar pagos en el plan gratis de Formester?',
    body: 'Sí. El plan gratis de Formester acepta pagos con Stripe, PayPal y Authorize.Net. Agrega un campo de pago, conecta tu pasarela y publica el formulario. Formester no cobra comisión y tu pasarela de pago cobra sus tarifas habituales. El plan gratis de Jotform permite 10 pagos al mes.',
  },
  {
    header: '¿Qué tan seguro es Formester?',
    body: 'Formester cifra tus datos mientras se envían (TLS) y mientras están almacenados. Los pagos hechos con Stripe se protegen con cifrado AES-256. Además, una empresa externa hace cada año una prueba de penetración, en la que intenta entrar para encontrar puntos débiles. El anexo de procesamiento de datos (DPA) de Formester cubre el RGPD, el RGPD del Reino Unido y la CCPA, y establece que los datos de los clientes no se usan para publicidad, analítica ni entrenamiento de IA. Formester no tiene certificación SOC 2 ni ISO 27001. Para datos de salud, Formester firma un Business Associate Agreement (BAA) de HIPAA en Enterprise, mientras que Jotform ofrece HIPAA en Gold y Enterprise.',
  },
  {
    header: '¿Qué tipo de soporte ofrece Formester?',
    body: 'Formester ofrece soporte por correo y chat en todos los planes, también en Free. La mayoría de las respuestas llegan en menos de 10 minutos en horario laboral. Business y Enterprise suman ayuda personalizada para crear formularios, y Enterprise suma respuesta prioritaria y un gestor de cuenta asignado.',
  },
]

const faq = {
  title: 'Preguntas sobre Jotform y Formester',
  descriptionFallback: false,
  faqList: faqs,
  ctaButton: { text: 'Lee nuestro resumen de seguridad (en inglés)', link: lp('/security/') },
}

useLocalizedHead()

useHead({
  title: PAGE_TITLE,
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
      content: '2026-12-22T00:00:00.000Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: PAGE_TITLE,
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
      content: PAGE_TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: SOCIAL_IMAGE,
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
      content: PAGE_TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: SOCIAL_IMAGE,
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
      content: SOCIAL_IMAGE,
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'creador de formularios',
        'alternativa a jotform',
        'alternativa a jotform gratis',
        'alternativa gratis a jotform',
        'alternativas a jotform',
      ],
    },
  ],
})
useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        '@type': 'Organization',
        sameAs: ['https://twitter.com/formester', 'https://www.linkedin.com/company/formester/'],
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: PAGE_TITLE,
        '@type': 'WebPage',
        inLanguage: 'es',
        headline: PAGE_HEADING.map((part) => part.text).join(''),
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': `${PAGE_URL}#breadcrumb`,
        },
        dateModified: '2026-12-22',
        datePublished: '2024-06-07',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/es/',
            name: 'Inicio',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: PAGE_URL,
            name: 'Alternativa a Jotform',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: 'https://formester.com/',
        name: 'Formester',
        '@type': 'SoftwareApplication',
        offers: [
          {
            url: 'https://formester.com/es/precios/',
            name: 'Free',
            '@type': 'Offer',
            price: '0',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/es/precios/',
            name: 'Personal',
            '@type': 'Offer',
            price: '12',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/es/precios/',
            name: 'Business',
            '@type': 'Offer',
            price: '45',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description:
          'Creador de formularios con formularios y respuestas ilimitados en el plan gratis, cobro de pagos y formularios sin conexión.',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingCount: '450',
          ratingValue: '4.7',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        inLanguage: 'es',
        mainEntity: faqs.map((item) => ({
          name: item.header,
          '@type': 'Question',
          acceptedAnswer: { text: item.body, '@type': 'Answer' },
        })),
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>
