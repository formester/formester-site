<template>
  <div>
    <HeroV2
      :description="heroDescription"
      trustText="✓ OAuth nativo · ✓ Asignación de campos del público · ✓ Doble opt-in"
      blobColorA="#fff7d6"
      blobColorB="#f5eeff"
      blobColorC="#fff1dc"
      :mockupHtml="heroMockupHtml"
      layout="split"
      :title="heroTitle"
      :buttons="heroButtons"
      :badge="heroBadge"
      :tabCardContent="[]"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Más de ${TEAM_COUNT} equipos en todo el mundo confían en nosotros`"
      :showTrustBadges="false"
      :title="[]"
      :logos="[]"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Por qué conectarlos"
      description="Convierte cada respuesta de formulario en un contacto de Mailchimp listo para tus campañas, sin exportar ni copiar y pegar."
      columns="2"
      :title="benefitsTitle"
      :cards="benefitCards"
      class="page-component-item"
    />

    <StickyStepsSection
      id="setup"
      badge="Cómo funciona"
      heading="Conecta un formulario con Mailchimp en 3 pasos"
      description="Elige un público, asigna tus campos y empieza a hacer crecer tu lista de correo."
      background="#f9fafb"
      :steps="setupSteps"
      :buttons="[]"
      class="page-component-item"
    />

    <CardGrid
      id="use-cases"
      columns="2"
      :title="useCaseTitle"
      description="La misma configuración sirve para cualquier formulario que pida un correo."
      :cards="useCaseCards"
      class="page-component-item"
    />

    <section id="alternatives" class="mc-section page-component-item">
      <div class="mc-inner">
        <SectionHeader
          title="¿Buscas una alternativa a Typeform, Google Forms o Formsite con Mailchimp?"
          description="Tienes una herramienta de formularios y un público en Mailchimp. Así cambia la conexión con Mailchimp de una herramienta a otra."
        />
        <div class="mc-scroll" style="--swipe-hint: 'Desliza hacia los lados para ver todas las columnas →'">
          <table class="mc-table">
            <thead>
              <tr>
                <th></th>
                <th class="mc-us">Formester</th>
                <th>Typeform</th>
                <th>Google Forms</th>
                <th>Formsite</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in comparisonRows" :key="row.feature">
                <th scope="row">{{ row.feature }}</th>
                <td class="mc-us">{{ row.formester }}</td>
                <td>{{ row.typeform }}</td>
                <td>{{ row.googleForms }}</td>
                <td>{{ row.formsite }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mc-note">
          Los datos de la competencia vienen de las páginas de ayuda públicas de cada herramienta (en inglés) y pueden
          cambiar:
          <a href="https://mailchimp.com/help/connect-disconnect-typeform/" target="_blank" rel="noopener">Typeform</a>,
          <a
            href="https://support.formsite.com/hc/en-us/articles/47127190418579-Mailchimp"
            target="_blank"
            rel="noopener"
            >Formsite</a
          >. Google Forms no tiene una opción propia para Mailchimp, así que lo que obtienes depende de la herramienta
          que agregues. Si quieres ver paso a paso el camino con Typeform, lee
          <a :href="lp('/blog/typeform-mailchimp-integration/')">cómo conectar Typeform con Mailchimp (en inglés)</a>.
        </p>
      </div>
    </section>

    <section id="google-forms" class="mc-section mc-section--alt page-component-item">
      <div class="mc-inner mc-inner--narrow">
        <SectionHeader title="De Google Forms a Mailchimp" />
        <p class="mc-text">
          Google Forms no tiene una opción para Mailchimp. Para llevar las respuestas a un público, vinculas el
          formulario a una hoja de Google Sheets y conectas esa hoja con Mailchimp mediante Zapier, un Apps Script o una
          extensión. Es otra herramienta que configurar y otra cosa que puede dejar de funcionar.
        </p>
        <p class="mc-text">
          Si creas el formulario en Formester, conectas Mailchimp desde la pestaña Automatizar del formulario. Cada
          respuesta agrega o actualiza un contacto en tu público, con asignación de campos, etiquetas y doble opt-in si
          lo eliges.
        </p>
        <div class="mc-actions">
          <FButton variant="secondary" size="lg" :href="lp('/blog/google-forms-to-mailchimp/')">
            Ver la guía de Google Forms a Mailchimp (en inglés)
          </FButton>
        </div>
      </div>
    </section>

    <TestimonialsV2
      version="feature"
      note="Los testimonios se tradujeron del inglés."
      :heading="testimonialHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <IntegrationsGrid
      title="Explora más integraciones"
      :integrations="relatedIntegrations"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqs" class="page-component-item" />

    <CtaDark
      badge="Empieza gratis"
      heading="Haz crecer tu público de Mailchimp con cada formulario"
      description="Conéctalo una vez y deja que los envíos nuevos se organicen solos en Mailchimp."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.es'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const pageTitle = 'Formulario para Mailchimp: conecta cualquiera | Formester'
const pageDescription =
  'Envía tus formularios a Mailchimp. OAuth nativo, asignación de campos, etiquetas y doble opt-in. Más simple que Typeform o las extensiones de Google Forms.'
const pageUrl = 'https://formester.com/es/formulario-mailchimp/'

const heroDescription =
  'Convierte cualquier formulario en un formulario para Mailchimp: la integración nativa de Formester agrega o actualiza contactos en tu público con cada envío. Asigna campos, aplica etiquetas y elige entre suscripción inmediata o doble opt-in. Sin Zapier ni código.'

const heroMockupHtml = `
  <div class="raw-html-embed">
    <style>
      .mcw{font-family:Inter,ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px}
      .mcw *{box-sizing:border-box}
      .mcw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px}
      .mcw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06)}
      .mcw__logo img{width:31px;height:31px;object-fit:contain}
      .mcw__flow{display:flex;gap:5px}
      .mcw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:mcwdot 1.6s linear infinite}
      .mcw__dot:nth-child(2){animation-delay:.2s}.mcw__dot:nth-child(3){animation-delay:.4s}
      @keyframes mcwdot{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}}
      .mcw__window{overflow:hidden;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12)}
      .mcw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0}
      .mcw__control{width:10px;height:10px;border-radius:50%}.mcw__title{margin-left:8px;font-size:11px;color:#697586}
      .mcw__body{padding:14px}.mcw__person{display:flex;align-items:center;gap:10px;margin-bottom:11px}
      .mcw__avatar{display:inline-flex;width:36px;height:36px;align-items:center;justify-content:center;border-radius:50%;background:#ffe01b;color:#241c15;font-size:12px;font-weight:800}
      .mcw__name,.mcw__email{display:block}.mcw__name{font-size:12px;font-weight:700;color:#101828}.mcw__email{font-size:10px;color:#697586}
      .mcw__status{margin-left:auto;border-radius:999px;padding:4px 9px;background:#ecfdf3;color:#027a48;font-size:9.5px;font-weight:700}
      .mcw__details{overflow:hidden;border:1px solid #eaecf0;border-radius:9px}
      .mcw__row{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;border-bottom:1px solid #f2f4f7;font-size:11px}.mcw__row:last-child{border-bottom:0}
      .mcw__label{color:#697586}.mcw__value{color:#101828;font-weight:600;text-align:right}.mcw__tag{border-radius:999px;padding:3px 8px;background:#fff7d6;color:#6f5700;font-size:9.5px}
      .mcw__toast{position:absolute;right:-30px;bottom:-54px;display:flex;align-items:center;gap:9px;padding:9px 13px;border:1px solid #eaecf0;border-radius:12px;background:#fff;box-shadow:0 8px 24px rgba(15,14,26,.14);color:#101828;font-size:12px;font-weight:600;animation:mcwnew 5s ease-in-out infinite}
      .mcw__tick{display:inline-flex;width:22px;height:22px;align-items:center;justify-content:center;border-radius:7px;background:#11c15b;color:#fff;font-size:14px}.mcw__toast small{display:block;color:#697586;font-size:10px;font-weight:500}
      @keyframes mcwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}}
      @media(max-width:600px){.mcw__toast{right:-4px;bottom:-56px}}
    </style>
    <div class="mcw">
      <div class="mcw__pair">
        <span class="mcw__logo"><img src="/formester-icon.svg" alt="Formester"></span>
        <span class="mcw__flow"><span class="mcw__dot"></span><span class="mcw__dot"></span><span class="mcw__dot"></span></span>
        <span class="mcw__logo"><img src="/integrations/mailchimp.svg" alt="Mailchimp"></span>
      </div>
      <div class="mcw__window">
        <div class="mcw__bar">
          <span class="mcw__control" style="background:#ff6058"></span><span class="mcw__control" style="background:#ffbd2e"></span><span class="mcw__control" style="background:#27c93f"></span>
          <span class="mcw__title">Público del boletín · Mailchimp</span>
        </div>
        <div class="mcw__body">
          <div class="mcw__person">
            <span class="mcw__avatar">JK</span>
            <span><span class="mcw__name">Jonas Keller</span><span class="mcw__email">jonas@verge.dev</span></span>
            <span class="mcw__status">Suscrito</span>
          </div>
          <div class="mcw__details">
            <div class="mcw__row"><span class="mcw__label">Nombre</span><span class="mcw__value">Jonas</span></div>
            <div class="mcw__row"><span class="mcw__label">Empresa</span><span class="mcw__value">Verge</span></div>
            <div class="mcw__row"><span class="mcw__label">Etiquetas</span><span class="mcw__value mcw__tag">Novedades del producto</span></div>
          </div>
        </div>
      </div>
      <div class="mcw__toast"><span class="mcw__tick">✓</span><span>Contacto sincronizado<small>ahora mismo · Público del boletín</small></span></div>
    </div>
  </div>`

const heroTitle = [
  { id: 6101, text: 'Conecta tus formularios con ', highlight: false, color: '#475467', bold: false },
  { id: 6102, text: 'Mailchimp', highlight: true, color: '#475467', bold: false },
]

const heroButtons = [
  {
    id: 2101,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Conectar Mailchimp',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 2102,
    link: 'https://help.formester.com/en/article/mailchimp-integration-bpwmss/',
    text: 'Ver la guía (en inglés)',
    type: 'Secondary',
    showArrow: false,
  },
]

const heroBadge = { id: 241, text: 'Mailchimp', tag: 'Integraciones', link: lp('/integrations/') }

const benefitsTitle = [
  { id: 6104, text: 'Arma una lista ', highlight: false, color: '#475467', bold: false },
  { id: 6105, text: 'preparada para tus correos', highlight: true, color: '#475467', bold: false },
]

const benefitCards = [
  {
    id: 1101,
    tag: 'Más contactos',
    tagColor: 'violet',
    title: 'Agrega o actualiza contactos',
    body: 'Cada envío crea un contacto nuevo en Mailchimp o actualiza el que tiene el mismo correo, para que tu público se mantenga limpio.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1102,
    tag: 'Personalización',
    tagColor: 'blue',
    title: 'Asigna los campos del público',
    body: 'Lleva nombres, teléfonos, empresas y otras respuestas a los campos de Mailchimp que usan tus campañas.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1103,
    tag: 'Segmentación',
    tagColor: 'green',
    title: 'Aplica etiquetas de Mailchimp',
    body: 'Elige una o más etiquetas durante la configuración para que cada contacto sincronizado quede listo para el segmento y la campaña correctos.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1104,
    tag: 'Consentimiento',
    tagColor: 'amber',
    title: 'Elige cómo se suscriben',
    body: 'Suscribe a los contactos de inmediato o envíales el correo de doble opt-in de Mailchimp antes de que entren a tu público.',
    mockHtml: null,
    icon: null,
  },
]

const setupSteps = [
  {
    id: 501,
    title: 'Agrega Mailchimp y conecta tu cuenta',
    description:
      'Abre tu formulario, ve a Automatizar → Integraciones → Mailchimp e inicia sesión de forma segura con OAuth de Mailchimp.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Respuesta automática</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Integraciones</span><span>Webhooks</span></div><div style='overflow:hidden;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/mailchimp.svg' alt='' style='width:22px;height:22px;object-fit:contain;'><span style='font-size:12.5px;font-weight:700;color:#101828;'>Mailchimp</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Agrega o actualiza contactos en tu público de Mailchimp con los envíos de tus formularios.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Agregar integración</span></div></div></div></div>",
    image: null,
  },
  {
    id: 502,
    title: 'Elige un público y asigna los campos',
    description:
      'Elige tu público de Mailchimp y la pregunta del correo. Luego asigna los campos opcionales del público y selecciona las etiquetas que quieres aplicar.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Público de Mailchimp</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;'>Público del boletín<span style='color:#697586;'>⌄</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:9px 0 4px;'>Asignación de campos</div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>FNAME</span><span style='color:#9777e0;'>←</span><span style='color:#475467;'>Nombre</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>PHONE</span><span style='color:#9777e0;'>←</span><span style='color:#475467;'>Número de teléfono</span></div><div style='margin-top:9px;font-size:10.5px;color:#475467;'>Etiqueta <span style='display:inline-flex;margin-left:5px;border-radius:999px;padding:3px 8px;background:#fff7d6;color:#6f5700;font-weight:700;'>Novedades del producto</span></div></div></div>",
    image: null,
  },
  {
    id: 503,
    title: 'Elige el opt-in, guarda y prueba',
    description:
      'Usa la suscripción inmediata o el doble opt-in, sincroniza los envíos existentes si quieres y manda una respuesta de prueba.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Estado de la suscripción</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#101828;margin-bottom:6px;'><span style='width:12px;height:12px;border-radius:50%;border:4px solid #6434d0;box-sizing:border-box;'></span>Doble opt-in</div><div style='display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#475467;margin:10px 0;'>Sincronizar envíos existentes<span style='width:26px;height:15px;border-radius:999px;background:#6434d0;position:relative;display:inline-block;'><span style='position:absolute;top:2px;right:2px;width:11px;height:11px;border-radius:50%;background:#fff;'></span></span></div><div style='display:flex;align-items:center;gap:6px;margin-top:11px;font-size:10.5px;font-weight:700;color:#027a48;'><span style='display:inline-flex;width:18px;height:18px;align-items:center;justify-content:center;border-radius:6px;background:#ecfdf3;'>✓</span>Contacto sincronizado con Mailchimp</div></div></div>",
    image: null,
  },
]

const useCaseTitle = [
  { id: 6109, text: 'Formulario para Mailchimp:', highlight: false, color: '#475467', bold: false },
  { id: 6110, text: 'usos más populares', highlight: true, color: '#475467', bold: false },
]

const useCaseCards = [
  {
    id: 1105,
    tag: 'Boletín',
    tagColor: 'violet',
    title: 'Suscripción al boletín',
    body: 'Comparte un formulario corto de suscripción como enlace o insértalo en tu sitio. Cada suscripción se agrega a tu público, y el doble opt-in envía el correo de confirmación si así lo quieres.',
  },
  {
    id: 1106,
    tag: 'Lead magnet',
    tagColor: 'blue',
    title: 'Descarga de un lead magnet',
    body: 'Pide un correo antes de que alguien descargue una guía o una lista de verificación. Agrega una etiqueta como Ebook para enviar mensajes de seguimiento solo a esos lectores.',
  },
  {
    id: 1107,
    tag: 'Eventos',
    tagColor: 'green',
    title: 'Inscripción a eventos',
    body: 'Pide nombre, correo y empresa en un formulario de inscripción. Asígnalos a los campos del público y etiqueta cada contacto con el nombre del evento para enviar recordatorios y seguimientos.',
  },
  {
    id: 1108,
    tag: 'Formulario de contacto',
    tagColor: 'amber',
    title: 'Del formulario de contacto a tu público',
    body: 'Lleva también a Mailchimp a quienes te escriben. Etiquétalos como contactos para distinguirlos de los suscriptores del boletín, y asegúrate de que el formulario diga que recibirán correos.',
  },
]

const comparisonRows = [
  {
    feature: 'Conexión nativa con Mailchimp',
    formester: 'Sí',
    typeform: 'Sí',
    googleForms: 'No, necesita Zapier, Apps Script o una extensión',
    formsite: 'Sí (plan Professional)',
  },
  {
    feature: 'Cómo se conecta',
    formester: 'Inicio de sesión con OAuth de Mailchimp',
    typeform: 'Pantalla de autorización de Mailchimp',
    googleForms: 'Depende de la herramienta que agregues',
    formsite: 'Clave de API de Mailchimp',
  },
  {
    feature: 'Asignación de campos',
    formester: 'Sí',
    typeform: 'Sí',
    googleForms: 'En la herramienta que agregues',
    formsite: 'Sí',
  },
  {
    feature: 'Etiquetas',
    formester: 'Sí, una o más etiquetas por integración',
    typeform: 'Sí, una etiqueta para todos o etiquetas según las opciones elegidas',
    googleForms: 'En la herramienta que agregues',
    formsite: 'No aparece en su documentación',
  },
  {
    feature: 'Doble opt-in',
    formester: 'Sí, se elige por integración',
    typeform: 'No aparece en su documentación',
    googleForms: 'En la herramienta que agregues',
    formsite: 'Sigue la configuración de tu público',
  },
  {
    feature: '¿Necesita Zapier?',
    formester: 'No',
    typeform: 'No',
    googleForms: 'Normalmente sí, o un script',
    formsite: 'No',
  },
]

const testimonialHeading = [
  { id: 6106, text: 'Formularios en los que los equipos ', highlight: false },
  { id: 6107, text: 'confían para crecer', highlight: true },
]

const testimonials = [
  {
    id: 'platform-28',
    name: 'Bency M Kurian',
    position: 'Trustpilot',
    comment:
      'La función de arrastrar y soltar de Formester y sus plantillas prediseñadas hacen que crear formularios sea muy rápido y fácil. Sus amplias opciones de personalización te permiten adaptar los formularios a tus necesidades y a tu marca. La lógica condicional, la carga de archivos y las integraciones con herramientas populares como Mailchimp y Zapier también hacen que Formester sea muy versátil.\n\nTambién me impresionó su soporte excepcional. El equipo respondió mis preguntas con rapidez, conocimiento y amabilidad. Desde que empecé a usar Formester en diciembre de 2023, los desarrolladores agregaron la función de quiz y la posibilidad de poner varios campos en la misma fila.',
  },
  {
    id: 'suggesterfy',
    name: 'Deanna Bugalski',
    position: 'Founder and CEO, Suggesterfy',
    comment:
      'Busqué durante mucho tiempo un producto para enviar boletines y encuestas a mi base de datos. Probé muchos tipos de software y varios me parecieron difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar, ¡y es muy cómodo de usar! ¡Lo recomiendo mucho!',
  },
  {
    id: 'platform-1',
    name: 'Karthik B.',
    position: 'G2 · Social Media Manager · B2C, SaaS, EdTech',
    comment:
      'Formester ofrece muchísimas funciones y a mi desarrollador le encanta usarlo para integrarlo en varias páginas de marketing. Es rápido y fácil crear con arrastrar y soltar. Me permitió quitar la marca, a diferencia de Typeform, que muestra su marca incluso en los planes de pago. Su soporte es de primera.',
  },
]

const relatedIntegrations = [
  {
    id: 607,
    name: 'Pipedrive',
    description: 'Manda los envíos de tus formularios a Pipedrive como personas y tratos vinculados.',
    link: lp('/integrations/pipedrive/'),
  },
  {
    id: 601,
    name: 'HubSpot CRM',
    description: 'Lleva los leads nuevos de tus formularios a HubSpot CRM al instante.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 602,
    name: 'Google Sheets',
    description: 'Sincroniza cada envío de formulario con Google Sheets en tiempo real.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 603,
    name: 'Slack',
    description: 'Recibe avisos al instante en Slack cuando se envía un formulario.',
    link: lp('/integrations/slack/'),
  },
  {
    id: 604,
    name: 'Zapier',
    description: 'Conecta tus formularios con más de 8.000 apps mediante Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 606,
    name: 'Webhook',
    description: 'Envía los datos de tus formularios a cualquier herramienta al instante con webhooks.',
    link: lp('/integrations/webhook/'),
  },
]

const faqTitle = [
  {
    id: 6108,
    text: 'Preguntas frecuentes sobre el formulario para Mailchimp',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const faqs = [
  {
    id: 4101,
    header: '¿Qué es una integración de formularios con Mailchimp?',
    body: 'Una integración de formularios con Mailchimp conecta un creador de formularios con un público de Mailchimp. Con Formester, cada envío puede agregar un contacto nuevo o actualizar uno existente, asignar respuestas a los campos del público, aplicar etiquetas e iniciar automáticamente una suscripción inmediata o un proceso de doble opt-in.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4102,
    header: '¿Cómo conecto un formulario con Mailchimp?',
    body: 'Abre tu formulario en Formester, ve a Automatizar → Integraciones → Mailchimp, conecta tu cuenta de Mailchimp, elige un público y el campo de correo, asigna los campos opcionales, agrega etiquetas, selecciona un modo de opt-in y guarda.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4103,
    header: '¿Mailchimp tiene formularios?',
    body: 'Mailchimp incluye formularios de suscripción básicos. Formester te da un creador de formularios completo para formularios de contacto, de captación de leads, encuestas, quizzes y formularios de varios pasos, y luego envía los datos de contacto a tu público de Mailchimp automáticamente.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4104,
    header: '¿Puedo asignar campos personalizados del formulario a Mailchimp?',
    body: 'Sí. Elige la pregunta del formulario que tiene el correo del contacto y luego asigna las respuestas compatibles, como nombre, teléfono, empresa, cumpleaños y dirección, a los campos de tu público de Mailchimp.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4105,
    header: '¿Puedo agregar etiquetas a los contactos de Mailchimp?',
    body: 'Sí. Selecciona una o más etiquetas existentes de Mailchimp durante la configuración. Formester aplica esas etiquetas a cada contacto que sincroniza esa integración, así los suscriptores llegan listos para segmentar y para tus campañas.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4106,
    header: '¿La integración admite doble opt-in?',
    body: 'Sí. Elige doble opt-in para que Mailchimp envíe un correo de confirmación antes de suscribir al contacto, o suscripción inmediata cuando eso corresponda a tu proceso de consentimiento.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4107,
    header: '¿Se duplicarán los contactos que ya tengo en Mailchimp?',
    body: 'No. Formester usa el correo enviado para agregar o actualizar a la persona en tu público de Mailchimp. Un contacto existente se actualiza sin volver a suscribir en silencio a alguien que ya se había dado de baja.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4108,
    header: '¿Puedo sincronizar con Mailchimp los envíos que ya tengo?',
    body: 'Sí. Activa Sincronizar envíos existentes al configurar la integración, o usa Sincronizar ahora más adelante. Una sincronización manual puede incluir hasta los últimos 10.000 envíos que cumplan los requisitos.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4109,
    header: '¿Cómo conecto Typeform o Google Forms con Mailchimp?',
    body: 'Typeform tiene una conexión nativa con Mailchimp: abre la pestaña Connect, elige Mailchimp, autoriza tu cuenta, selecciona un público y asigna las preguntas a los campos del público. Google Forms no tiene una opción para Mailchimp, así que conectas su hoja de Google Sheets vinculada mediante Zapier, un Apps Script o una extensión. Si en cambio creas el formulario en Formester, ve a Automatizar → Integraciones → Mailchimp y conéctate con OAuth.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4110,
    header: '¿Formester o Typeform para Mailchimp?',
    body: 'Ambos se conectan con Mailchimp sin Zapier, asignan respuestas a los campos del público y admiten etiquetas. En Formester seleccionas una o más etiquetas que se aplican a cada contacto, eliges suscripción inmediata o doble opt-in y puedes sincronizar los envíos existentes. Typeform también puede etiquetar contactos según las opciones elegidas, y su página de ayuda sobre Mailchimp no describe un ajuste de doble opt-in.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4111,
    header: '¿Puedo usar Mailchimp con un formulario de contacto?',
    body: 'Sí. Crea un formulario de contacto con una pregunta de correo, conecta Mailchimp en las integraciones del formulario y asigna el correo y el nombre a tu público. Etiqueta esos contactos para distinguirlos de los suscriptores del boletín, y avisa en el formulario que recibirán correos.',
    body_markdown: '',
    list: [],
  },
]

const ctaButtons = [
  {
    id: 2103,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  { id: 2104, link: lp('/pricing/'), text: 'Ver precios', type: 'White', showArrow: false },
]

useLocalizedHead()
useHead({
  title: pageTitle,
  link: [{ hid: 'canonical', rel: 'canonical', href: pageUrl }],
  meta: [
    { property: 'article:modified_time', content: '2026-10-23T00:00:00.000Z' },
    { hid: 'description', name: 'description', content: pageDescription },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'formulario Mailchimp, formularios para Mailchimp, formulario de contacto Mailchimp, conectar formulario con Mailchimp, Formester Mailchimp',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: pageUrl },
    { hid: 'og:title', property: 'og:title', content: pageTitle },
    { hid: 'og:description', property: 'og:description', content: pageDescription },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Integración de formularios de Formester con Mailchimp' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:url', name: 'twitter:url', content: pageUrl },
    { hid: 'twitter:title', name: 'twitter:title', content: pageTitle },
    { hid: 'twitter:description', name: 'twitter:description', content: pageDescription },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Integración de formularios de Formester con Mailchimp',
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Cómo conectar un formulario con Mailchimp usando Formester',
    description:
      'Conecta un formulario de Formester con un público de Mailchimp, asigna campos y manda los envíos del formulario automáticamente.',
    step: setupSteps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
      url: `${pageUrl}#setup`,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
      { '@type': 'ListItem', position: 2, name: 'Integraciones', item: 'https://formester.com/es/integraciones/' },
      { '@type': 'ListItem', position: 3, name: 'Mailchimp', item: pageUrl },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/mailchimp.css"></style>
