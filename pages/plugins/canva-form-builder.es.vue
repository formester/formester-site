<template>
  <div>
    <HeroV2
      description="Crea tu formulario en Canva: personaliza e inserta formularios en tu sitio web de Canva en minutos. Sin programar. Recopila contactos, opiniones y pagos de forma segura con Formester."
      :trustText="`✓ Plan gratis · ✓ Límites de envíos más altos · ✓ Más de ${USER_COUNT} usuarios confían en nosotros`"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      :mockupHtml="c0_mockupHtml"
      layout="split"
      :title="c0_title"
      :buttons="c0_buttons"
      :badge="c0_badge"
      :tabCardContent="c0_tabCardContent"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Más de ${TEAM_COUNT} equipos recopilan datos en la web con Formester`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Por qué Formester para Canva</span>
                <h2>¿Por qué elegir nuestro plugin de formularios para Canva?</h2>
              </div>
              <div class="fpl-grid fpl-grid--3">
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <circle cx="9" cy="6" r="1" />
                      <circle cx="9" cy="12" r="1" />
                      <circle cx="9" cy="18" r="1" />
                      <circle cx="15" cy="6" r="1" />
                      <circle cx="15" cy="12" r="1" />
                      <circle cx="15" cy="18" r="1" /></svg
                  ></span>
                  <h4>Crea formularios rellenables</h4>
                  <p>
                    Agrega formularios interactivos y rellenables a tu sitio web de Canva sin programar. Personaliza
                    colores, fuentes, diseños y campos para que combinen con tu marca.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" /></svg
                  ></span>
                  <h4>Plantillas prediseñadas</h4>
                  <p>
                    ¡Ahorra tiempo con plantillas de formularios listas para Canva! Elige entre formularios de contacto,
                    de opinión, de registro, de inscripción a eventos y más.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" /></svg
                  ></span>
                  <h4>Inserción sencilla</h4>
                  <p>
                    ¡Insertar formularios en Canva es muy fácil! Solo copia el código de inserción de Formester y pégalo
                    en tu sitio web de Canva.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section fpl-section--grey" id="how">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Cómo funciona</span>
                <h2>Cómo agregar formularios a tu sitio web de Canva en minutos</h2>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">1</span>
                  <h3>Crea un formulario en Formester</h3>
                  <p>
                    Usa el creador de formularios de Formester con arrastrar y soltar o el
                    <a :href="lp('/ai-form-generator/')">generador de formularios con IA</a> para diseñar tu formulario
                    en minutos. Elige entre <a :href="lp('/templates/')">plantillas prediseñadas (en inglés)</a> o crea
                    un formulario a medida desde cero.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_997_615467a3c6.svg"
                    alt="Crea un formulario en Formester"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">2</span>
                  <h3>Personalízalo para que combine con tu sitio web de Canva</h3>
                  <p>
                    Ajusta diseños, colores y fuentes para que se integren con tu sitio web de Canva. Agrega funciones
                    inteligentes como lógica condicional, formularios de varios pasos y
                    <a :href="lp('/features/file-upload-forms/')">carga de archivos (en inglés)</a>.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_1002_00ffc80a3e.svg"
                    alt="Personalízalo para que combine con tu sitio web de Canva"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">3</span>
                  <h3>Inserta el formulario en Canva</h3>
                  <p>
                    Cuando tu formulario esté listo, abre <strong>Canva Apps</strong> y busca
                    <strong>Formester</strong>. Copia la URL de tu formulario desde Formester, pégala en el plugin y
                    selecciona <strong>Add to Design</strong>. Tu formulario se insertará al instante en tu sitio web de
                    Canva.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/1_7b50914059.svg"
                    alt="Inserta el formulario en Canva"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">4</span>
                  <h3>Recopila respuestas y analiza los datos</h3>
                  <p>
                    ¡Empieza a recibir envíos en tiempo real! Usa el
                    <a :href="lp('/features/form-analytics/')">análisis de formularios integrado (en inglés)</a> de
                    Formester para seguir las respuestas. Conecta tus formularios con Google Sheets para organizar los
                    datos y armar reportes fácilmente.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_1004_26e69201de.svg"
                    alt="Recopila respuestas y analiza los datos"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Avanzado</span>
                <h2>Funciones avanzadas del formulario en Canva</h2>
              </div>
              <div class="fpl-grid">
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <path d="M2 10h20" /></svg
                  ></span>
                  <h4>Cobro seguro de pagos</h4>
                  <p>
                    Convierte tus formularios de Canva en formularios de pedido, páginas de donación o formularios de
                    inscripción aceptando
                    <a :href="lp('/features/online-payments/')">pagos seguros con PayPal y Stripe (en inglés)</a>. No
                    necesitas ninguna configuración extra: activa los pagos y empieza a cobrar.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg
                  ></span>
                  <h4>Respuestas automáticas por correo</h4>
                  <p>
                    Envía correos de confirmación automáticos a los usuarios después de que envíen un formulario con la
                    <a :href="lp('/features/autoresponder-email/')">respuesta automática por correo (en inglés)</a>.
                    Puedes personalizar estos correos con mensajes, archivos adjuntos o instrucciones de seguimiento.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg
                  ></span>
                  <h4>Protección contra spam y bots</h4>
                  <p>
                    Protege tus formularios del spam y de los envíos falsos con reCAPTCHA, Turnstile y
                    <a :href="lp('/features/spam-protection/')">protección avanzada contra spam (en inglés)</a>. Así
                    recibes solo respuestas auténticas, sin complicaciones.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" /></svg
                  ></span>
                  <h4>Formularios que cumplen con el RGPD</h4>
                  <p>
                    Mantén seguros los datos de los usuarios y cumple con las normas de privacidad. Formester hace que
                    tus formularios cumplan con los estándares del RGPD, para que recopiles información con confianza.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialWall
      description="Opiniones reales de equipos que usan Formester para recopilar datos en sus sitios y aplicaciones."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c5_title"
      :pickedReviews="c5_pickedReviews"
      :excludedReviews="c5_excludedReviews"
      class="page-component-item"
    />

    <IntegrationsGrid title="Explora más plugins" :integrations="c6_integrations" class="page-component-item" />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Gratis para empezar"
      heading="Agrega formularios a tu sitio web de Canva hoy"
      description="Crea tu primer formulario, insértalo en tu sitio web de Canva y empieza a recopilar contactos y pagos con el plan gratis."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT, TEAM_COUNT } from '@/constants/userCount.es'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/es/formulario-canva/'
const TITLE = 'Formulario en Canva: crea e inserta gratis | Formester'
const DESCRIPTION =
  'Crea un formulario en Canva e insértalo en tu sitio web. Sin programar, seguro y compatible con el RGPD. Empieza gratis hoy.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'
const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'

const c0_mockupHtml =
  '<img src="https://formester-strapi.s3.ap-south-1.amazonaws.com/an_illustration_of_formester_s_form_plugin_for_canva_website_201e30c38c.svg" alt="Plugin de formularios de Formester para un sitio web de Canva" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto"/>'
const c0_title = [
  {
    id: 5278,
    text: 'Formulario en Canva online para ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5279,
    text: 'sitios web que convierten',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1864,
    link: SIGN_UP_URL,
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1865,
    link: '#how',
    text: 'Mira cómo funciona',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 184,
  text: 'Canva',
  tag: 'Plugins',
  link: lp('/plugins/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c5_title = [
  {
    id: 5274,
    text: 'Les encanta a quienes crean ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5275,
    text: 'sitios web en Canva',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_pickedReviews = []
const c5_excludedReviews = []
const c6_integrations = [
  {
    id: 324,
    name: 'WordPress',
    description: 'Inserta formularios en tu sitio de WordPress',
    link: lp('/plugins/wordpress/'),
  },
  {
    id: 325,
    name: 'Shopify',
    description: 'Agrega formularios a tu tienda de Shopify',
    link: lp('/plugins/shopify-form-builder/'),
  },
  {
    id: 326,
    name: 'Wix',
    description: 'Pon formularios en tu sitio de Wix',
    link: lp('/plugins/wix-forms/'),
  },
]
const c7_title = [
  {
    id: 5276,
    text: 'Preguntas frecuentes sobre el ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5277,
    text: 'formulario en Canva',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const faqs = [
  {
    id: 2838,
    header: '¿Puedo crear formularios interactivos en Canva con Formester?',
    body: 'Sí. Con el creador de formularios de Formester para Canva puedes crear formularios interactivos y rellenables para tu sitio web de Canva sin programar. La configuración toma solo unos minutos.',
  },
  {
    id: 2839,
    header: '¿Cómo conecto los formularios de Canva con Google Sheets?',
    body: 'Puedes conectar tus formularios de Canva con Google Sheets mediante las integraciones de Formester. Una vez activada, todos los envíos del formulario se guardan automáticamente en tu hoja de cálculo.',
  },
  {
    id: 2842,
    header: '¿Formester permite cargar archivos en los formularios de Canva?',
    body: 'Sí. Tus visitantes pueden subir archivos como imágenes, currículums y PDF directamente desde tus formularios de Canva con Formester.',
  },
  {
    id: 2840,
    header: '¿Los formularios de Formester en Canva funcionan bien en el celular?',
    body: 'Sí. Todos los formularios creados con nuestro creador de formularios online para Canva funcionan sin problemas en computadora, tableta y celular.',
  },
  {
    id: 2841,
    header: '¿Necesito saber programar para agregar formularios a mi sitio web de Canva?',
    body: 'No. Puedes crear tu formulario, copiar el código de inserción y pegarlo en tu sitio web de Canva. No se necesitan conocimientos técnicos.',
  },
  {
    id: 2843,
    header: '¿Cómo evita Formester el spam en los formularios de Canva?',
    body: 'Formester protege tus formularios de Canva con herramientas integradas como reCAPTCHA y Turnstile, que bloquean los bots y reducen los envíos no deseados.',
  },
]
const c7_faqList = faqs.map((f) => ({ ...f, body_markdown: f.body, list: [] }))
const c8_buttons = [
  {
    id: 1863,
    link: SIGN_UP_URL,
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1862,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'Secondary',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-17T07:13:42.177Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Formulario en Canva de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formulario en Canva de Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'formulario en Canva',
        'formularios en Canva',
        'insertar formulario en Canva',
        'formulario para sitio web de Canva',
        'formularios sin código',
      ],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    type: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.header,
        acceptedAnswer: { '@type': 'Answer', text: f.body },
      })),
    }),
  },
  {
    '@context': 'https://schema.org',
    type: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Plugins', item: 'https://formester.com/plugins/' },
        { '@type': 'ListItem', position: 2, name: 'Canva', item: PAGE_URL },
      ],
    }),
  },
])
</script>

<style scoped src="../../assets/css/pages/canva-form-builder.css"></style>
