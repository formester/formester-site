<template>
  <div>
    <AiHero
      type="Form"
      buttonText="Generar mi formulario de contrato"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Más de ${TEAM_COUNT} equipos de todo el mundo confían en nosotros`"
      showTrustBadges
      class="page-component-item"
    />

    <StickyStepsSection
      id="how-it-works"
      badge="Cómo funciona"
      heading="Cómo crear un contrato online"
      description="Formester es un generador de contratos basado en formularios. Tu cliente completa un formulario y lo firma en pantalla, y sus respuestas y su firma electrónica rellenan tu contrato en PDF. Crear el formulario y recoger firmas electrónicas es gratis. El PDF del contrato firmado requiere el plan Business."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <section id="example" class="cg-example page-component-item">
      <div class="cg-example__inner">
        <SectionHeader eyebrow="Resultado real" :title="exampleTitle" :description="exampleDescription" />
        <figure class="cg-example__figure">
          <img
            src="https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp"
            alt="Un contrato en blanco de servicios freelance junto al mismo PDF completado con las respuestas del formulario de un cliente y su firma dibujada"
            width="1440"
            height="755"
            loading="lazy"
            class="cg-example__img"
          />
          <figcaption class="cg-example__caption">
            Izquierda: el PDF del contrato que subes. Derecha: el mismo PDF después de que un cliente completa el
            formulario y firma.
          </figcaption>
        </figure>
        <p class="cg-example__more">
          ¿Comparando herramientas? Mira cómo se compara Formester con
          <NuxtLink :to="lp('/blog/best-document-generation-software/')"
            >otras herramientas de generación de documentos (en inglés)</NuxtLink
          >.
        </p>
      </div>
    </section>

    <CardGrid
      id="templates"
      eyebrow="Plantillas de contratos"
      description="Cada plantilla trae el formulario y su PDF del contrato ya conectados. Abre una, cambia el texto y la marca, y comparte el enlace. El formulario es gratis y el PDF completado requiere un plan de pago. Las plantillas están en inglés."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="templatesTitle"
      :cards="templateCards"
      class="cg-templates page-component-item"
    />
    <div class="cg-more">
      <p class="cg-more__list">
        Más plantillas con PDF (en inglés):
        <NuxtLink :to="lp('/templates/business-quote-agreement-57744/')">cotización comercial</NuxtLink>,
        <NuxtLink :to="lp('/templates/construction-quote-agreement-57742/')">cotización de construcción</NuxtLink>,
        <NuxtLink :to="lp('/templates/roofing-quote-agreement-57743/')">cotización de techos</NuxtLink>,
        <NuxtLink :to="lp('/templates/landscaping-quote-agreement-58317/')">cotización de jardinería</NuxtLink>,
        <NuxtLink :to="lp('/templates/painting-quote-agreement-58334/')">cotización de pintura</NuxtLink>,
        <NuxtLink :to="lp('/templates/cleaning-quote-agreement-58333/')">cotización de limpieza</NuxtLink> y
        <NuxtLink :to="lp('/templates/prenuptial-agreement-pdf-form-template-49910/')">acuerdo prenupcial</NuxtLink>.
      </p>
      <NuxtLink :to="lp('/templates/categories/contract/')" class="cg-more__link">
        Ver todas las plantillas de contratos (en inglés) <span aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>

    <CardGrid
      id="delivery"
      eyebrow="Entrega"
      description="El PDF del contrato se crea cuando el cliente envía el formulario. Envíalo a quienes lo necesitan o guárdalo donde trabaja tu equipo."
      columns="3"
      :title="deliveryTitle"
      :cards="deliveryCards"
      class="page-component-item"
    />

    <CardGrid
      id="ai"
      eyebrow="Generador de contratos con IA"
      description="La IA te ahorra la preparación. El texto del contrato lo escribes y lo revisas tú."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="aiTitle"
      :cards="aiCards"
      class="page-component-item"
    />

    <CardGrid
      id="details"
      eyebrow="Datos del contrato"
      description="Los campos de formulario que ya conoces cubren las partes del contrato que cambian de un cliente a otro."
      columns="3"
      :title="detailsTitle"
      :cards="detailCards"
      class="page-component-item"
    />

    <CardGrid
      id="who-uses-it"
      eyebrow="Quién lo usa"
      description="Cualquiera que envía el mismo acuerdo a distintas personas y necesita que cada una lo complete y lo firme."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="whoTitle"
      :cards="whoCards"
      class="page-component-item"
    />

    <section id="compare" class="cg-compare page-component-item">
      <div class="cg-compare__inner">
        <SectionHeader
          eyebrow="Comparación de generadores de contratos"
          :title="compareTitle"
          :description="compareDescription"
        />
        <div class="cg-compare__scroll">
          <table class="cg-compare__table">
            <thead>
              <tr>
                <th scope="col">Herramienta</th>
                <th scope="col">Cómo se crea el contrato</th>
                <th scope="col">Qué debes saber</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in compareRows" :key="row.tool">
                <th scope="row">{{ row.tool }}</th>
                <td>{{ row.how }}</td>
                <td>{{ row.know }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="cg-compare__note">
          Los planes y los límites cambian, así que revisa la página de precios de cada herramienta antes de elegir.
          ¿Evalúas Jotform para algo más que contratos? Lee nuestra página de
          <NuxtLink :to="lp('/jotform-alternative/')">alternativa a Jotform</NuxtLink>.
        </p>
      </div>
    </section>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <p class="cg-legal page-component-item">
      Formester ofrece software, no asesoría legal. Las plantillas y los formularios creados con IA son un punto de
      partida, así que pide a un abogado que revise cualquier contrato importante antes de usarlo.
    </p>

    <CtaDark
      badge="Gratis para empezar"
      heading="Convierte tu próximo acuerdo con un cliente en un PDF firmado"
      description="Crea gratis el formulario del contrato, conecta el PDF de tu contrato en el plan Business y comparte un solo enlace."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.es'
import * as englishPlans from '@/constants/plan'
import AiHero from '@/components/features/AiHero.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=es'
const PAGE_URL = 'https://formester.com/es/generador-de-contratos/'
const META_TITLE = 'Generador de contratos online gratis | Formester'
const META_DESCRIPTION =
  'Generador de contratos online: elige una plantilla, la IA crea el formulario, recoge firmas electrónicas y obtén el PDF firmado. Gratis; PDF firmado en Business'
const DATE_MODIFIED = '2026-12-23'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp'

const BRAND = '#6434d0'
const BRAND_BG = '#f0ebfa'

// "$45" -> "45", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

const pill = (text, fg, bg) =>
  `<span style='font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const mockBox = (label, detail) =>
  `<div style='background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:11px 12px;text-align:left;'><div style='font-size:11px;color:#697586;margin-bottom:4px;'>${label}</div><div style='font-size:12px;color:#101828;line-height:1.45;'>${detail}</div></div>`

// Hero: the live AI form generator. It builds the contract form; the PDF is set up in the PDF Editor (Business).
const heroTitle = [
  {
    text: 'Generador de contratos que convierte un formulario sencillo en ',
    highlight: false,
    color: '#000000',
    bold: false,
  },
  { text: 'un contrato en PDF firmado', highlight: true, color: '#000000', bold: false },
]
const heroDescription =
  'Con este generador de contratos, describe tu contrato y la IA crea el formulario que tu cliente completa y firma. Conecta el PDF de tu contrato y cada respuesta firmada se convierte en un contrato completado que llega a ti y a tu cliente.'
const heroPlaceholder =
  'Describe tu contrato. Ejemplo: Un contrato de diseño web freelance con datos del cliente, alcance del proyecto, honorarios, fecha de inicio, condiciones de pago y una firma.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Contrato freelance',
    text: 'Crea un formulario de contrato freelance de diseño web con nombre del cliente, correo, empresa, alcance del proyecto, honorarios, fecha de inicio, condiciones de pago, una casilla de términos y un campo de firma.',
  },
  {
    id: 2,
    label: 'Acuerdo de confidencialidad',
    text: 'Crea un formulario de acuerdo de confidencialidad con el nombre de la otra parte, la empresa, la dirección, el motivo para compartir la información, una casilla de aceptación y un campo de firma.',
  },
  {
    id: 3,
    label: 'Contrato de servicios',
    text: 'Crea un formulario de contrato de servicios para una agencia de marketing con datos del cliente, servicios, tarifa mensual, fecha de inicio del contrato, condiciones de pago y un campo de firma.',
  },
  {
    id: 4,
    label: 'Contrato de arrendamiento',
    text: 'Crea un formulario de contrato de arrendamiento de vivienda con nombre del inquilino, datos de contacto, dirección de la propiedad, renta mensual, depósito, fechas de inicio y fin del contrato y un campo de firma.',
  },
  {
    id: 5,
    label: 'Contrato de fotografía',
    text: 'Crea un formulario de contrato de servicios de fotografía con datos del cliente, fecha del evento, lugar, paquete, tarifa, depósito, una casilla de condiciones de uso y un campo de firma.',
  },
  {
    id: 6,
    label: 'Contrato de trabajo',
    text: 'Crea un formulario de contrato de trabajo con nombre del empleado, puesto, fecha de inicio, salario, lugar de trabajo, una casilla de aceptación y un campo de firma.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Formularios de contrato y firmas electrónicas gratis' },
  { id: 2, text: 'Sin tarjeta de crédito' },
  { id: 3, text: 'PDF de contratos firmados en Business' },
]

// Section: how it works. Real screenshots from the Formester app (demo data).
const howButtons = [{ link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true }]
// Images live in the CMS media library (Blog posts/how-to-auto-fill-and-sign-pdfs-with-a-form).
const SHOT_URLS = {
  'form-with-signature':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/021d1a77ccdba7fe_form-with-signature.webp',
  'pdf-editor-start-options':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/f810e3fb01516ce9_pdf-editor-start-options.webp',
  'pdf-editor-place-fields':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  'pdf-settings': 'https://formester-strapi.s3.ap-south-1.amazonaws.com/64abf4909be9a42e_pdf-settings.webp',
}
const shot = (file, w, h, alt) =>
  `<img src='${SHOT_URLS[file]}' alt='${alt}' width='${w}' height='${h}' loading='lazy' class='cg-step-img' />`
const howSteps = [
  {
    title: 'Crea el formulario del contrato',
    description:
      'Genéralo con la IA de arriba, parte de una plantilla de contrato o agrega los campos tú mismo: nombre del cliente, proyecto, honorarios, fecha de inicio y un campo de firma.',
    rawHtml: shot(
      'form-with-signature',
      1280,
      1440,
      'Un formulario de Formester para un contrato freelance con nombre del cliente, correo, empresa, proyecto, fecha de inicio, honorarios y un campo de firma',
    ),
  },
  {
    title: 'Agrega el PDF de tu contrato',
    description:
      'Abre el editor de PDF en el formulario. Sube el contrato que ya usas, diseña uno desde cero o descríbelo y deja que la IA arme un primer borrador. El editor de PDF forma parte del plan Business.',
    rawHtml: shot(
      'pdf-editor-start-options',
      1280,
      545,
      'El editor de PDF de Formester preguntando cómo crear el PDF: empezar desde cero, subir un PDF o crear con IA',
    ),
  },
  {
    title: 'Coloca las respuestas y la firma',
    description:
      'Arrastra cada campo del formulario a la línea donde va su respuesta y coloca el campo de firma en la línea de la firma.',
    rawHtml: shot(
      'pdf-editor-place-fields',
      1280,
      980,
      'Campos de formulario colocados en un contrato de servicios freelance subido al editor de PDF de Formester, con un recuadro de firma en la línea de la firma',
    ),
  },
  {
    title: 'Comparte el enlace',
    description:
      'Envía el enlace del formulario a tu cliente. Cuando firma y envía, Formester crea el PDF del contrato completado y lo manda adonde elegiste.',
    rawHtml: shot(
      'pdf-settings',
      1280,
      794,
      'Ajustes de PDF de Formester con la descarga para quien responde activada, un nombre de archivo PDF personalizado y PDF conectado como tipo de PDF predeterminado',
    ),
  },
]

// Section: blank vs filled proof.
const exampleTitle = [
  { text: 'Un contrato, ', highlight: false, color: '#475467', bold: false },
  { text: 'completado por cada cliente', highlight: true, color: '#475467', bold: false },
]
const exampleDescription =
  'Preparas el contrato una sola vez. Cada cliente que completa el formulario recibe el mismo contrato con sus propios datos y su firma en su lugar.'

// Section: contract templates that ship with a connected PDF (constants/pdf-templates.js).
const templatesTitle = [
  { text: 'Plantillas de contratos gratis con ', highlight: false, color: '#475467', bold: false },
  { text: 'el PDF listo', highlight: true, color: '#475467', bold: false },
]
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com'
const pdfPreview = (file, alt) =>
  `<img src='${S3}/${file}' alt='${alt}' width='354' height='500' loading='lazy' class='cg-pdf-preview' />`
const templateCards = [
  {
    tag: 'Freelance',
    tagColor: 'violet',
    title: 'Contrato freelance',
    body: 'Cliente, proyecto, honorarios y fecha de inicio van en un contrato freelance con la firma del cliente.',
    mockHtml: pdfPreview(
      'small_freelance_contract_page_0001_3533bd09dc.jpg',
      'Primera página del PDF del contrato freelance que viene con la plantilla',
    ),
    link: lp('/templates/freelance-contract-51961/'),
    linkText: 'Usar esta plantilla',
  },
  {
    tag: 'Diseño web',
    tagColor: 'blue',
    title: 'Contrato de diseño web',
    body: 'Alcance, plazos y condiciones de pago de un proyecto de sitio web, firmados por tu cliente.',
    mockHtml: pdfPreview(
      'small_webdesign_contract_page_0001_a5724cfdf8.jpg',
      'Primera página del PDF del contrato de diseño web que viene con la plantilla',
    ),
    link: lp('/templates/web-design-contract-51964/'),
    linkText: 'Usar esta plantilla',
  },
  {
    tag: 'NDA',
    tagColor: 'green',
    title: 'Acuerdo de confidencialidad (NDA)',
    body: 'La otra parte agrega sus datos y firma, y cada envío produce un NDA terminado.',
    mockHtml: pdfPreview(
      'small_nda_agreement_page_0001_97536e320e.jpg',
      'Primera página del PDF del acuerdo de confidencialidad que viene con la plantilla',
    ),
    link: lp('/templates/nda-agreement-pdf-form-template-49898/'),
    linkText: 'Usar esta plantilla',
  },
  {
    tag: 'Servicios',
    tagColor: 'amber',
    title: 'Acuerdo de sociedad',
    body: 'Socios, participaciones y responsabilidades en un solo acuerdo que firma cada socio.',
    mockHtml: pdfPreview(
      'small_business_contract_page_0001_e468fdaeab.jpg',
      'Primera página del PDF del acuerdo de sociedad que viene con la plantilla',
    ),
    link: lp('/templates/partnership-agreement-pdf-form-template-49909/'),
    linkText: 'Usar esta plantilla',
  },
  {
    tag: 'Ventas',
    tagColor: 'rose',
    title: 'Contrato de compraventa de un auto',
    body: 'Comprador, vendedor, vehículo y precio en un contrato de compraventa que firman ambas partes.',
    mockHtml: pdfPreview(
      'small_vehicle_sale_agreement_page_0001_a2c2f4198b.jpg',
      'Primera página del PDF del contrato de compraventa de un auto que viene con la plantilla',
    ),
    link: lp('/templates/private-car-sale-agreement-pdf-form-49928/'),
    linkText: 'Usar esta plantilla',
  },
  {
    tag: 'RR. HH.',
    tagColor: 'blue',
    title: 'Contrato de trabajo',
    body: 'Puesto, sueldo y fecha de inicio de una nueva contratación, firmados antes de su primer día.',
    mockHtml: pdfPreview(
      'small_employement_agreement_page_0001_04e655927e.jpg',
      'Primera página del PDF del contrato de trabajo que viene con la plantilla',
    ),
    link: lp('/templates/employee-agreement-pdf-form-49926/'),
    linkText: 'Usar esta plantilla',
  },
  {
    tag: 'Creativos',
    tagColor: 'violet',
    title: 'Contrato de servicios de fotografía',
    body: 'Un contrato que tus clientes de fotografía completan y firman antes de que reserves la sesión.',
    mockHtml: pdfPreview(
      'small_photo_agreement_page_0001_80bc50bf8e.jpg',
      'Primera página del PDF del contrato de servicios de fotografía que viene con la plantilla',
    ),
    link: lp('/templates/photography-services-contract-template-51951/'),
    linkText: 'Usar esta plantilla',
  },
  {
    tag: 'Cotización',
    tagColor: 'green',
    title: 'Contrato de cotización de servicios',
    body: 'Servicios y precios que tu cliente revisa, acepta y firma en un solo paso.',
    mockHtml: pdfPreview(
      'small_service_quote_agreement_page_0001_b89b89c5aa.jpg',
      'Primera página del PDF del contrato de cotización de servicios que viene con la plantilla',
    ),
    link: lp('/templates/service-quote-agreement-57745/'),
    linkText: 'Usar esta plantilla',
  },
  {
    tag: 'Construcción',
    tagColor: 'amber',
    title: 'Contrato de construcción',
    body: 'Alcance, precio, calendario de pagos y plazos para una obra o una remodelación.',
    mockHtml: pdfPreview(
      'small_construction_contract1_page_0001_aab4848c50.jpg',
      'Primera página del PDF que viene con la plantilla: Contrato de construcción',
    ),
    link: lp('/templates/construction-contract-agreement-pdf-form-50101/'),
    linkText: 'Usar esta plantilla',
  },
  {
    tag: 'Empresa',
    tagColor: 'violet',
    title: 'Acuerdo operativo de LLC',
    body: 'Funciones de los socios, participaciones y cómo se toman las decisiones.',
    mockHtml: pdfPreview(
      'small_operating_agreement_page_0001_7d630d49e0.jpg',
      'Primera página del PDF que viene con la plantilla: Acuerdo operativo de LLC',
    ),
    link: lp('/templates/llc-operating-agreement-pdf-form-50096/'),
    linkText: 'Usar esta plantilla',
  },
  {
    tag: 'Ventas',
    tagColor: 'rose',
    title: 'Cotización de venta',
    body: 'Precios, fechas de entrega y condiciones de pago para que tu cliente los revise.',
    mockHtml: pdfPreview(
      'small_sales_quote_page_0001_d838a87e52.jpg',
      'Primera página del PDF que viene con la plantilla: Cotización de venta',
    ),
    link: lp('/templates/sales-quote-agreement-58328/'),
    linkText: 'Usar esta plantilla',
  },
  {
    tag: 'Catering',
    tagColor: 'green',
    title: 'Cotización de catering',
    body: 'Opciones de menú, precio por persona y costo del personal para un evento.',
    mockHtml: pdfPreview(
      'small_caterign_page_0001_55f8d412c1.jpg',
      'Primera página del PDF que viene con la plantilla: Cotización de catering',
    ),
    link: lp('/templates/catering-quote-agreement-58330/'),
    linkText: 'Usar esta plantilla',
  },
]

// Section: who uses it. No stats, only the situations the page is built for.
const whoTitle = [
  { text: 'Quién usa este ', highlight: false, color: '#475467', bold: false },
  { text: 'generador de contratos', highlight: true, color: '#475467', bold: false },
]
const whoCards = [
  {
    tag: 'Freelancers',
    tagColor: 'violet',
    title: 'Consigue una firma antes de empezar',
    body: 'Envía el mismo contrato freelance o de diseño web a cada cliente nuevo. Agrega sus datos y firma, y tú recibes el PDF terminado.',
  },
  {
    tag: 'Agencias',
    tagColor: 'blue',
    title: 'Un contrato de servicios, muchos clientes',
    body: 'Mantén un solo contrato para tus servicios recurrentes y proyectos. Cada cliente completa su empresa, alcance y honorarios, y tu equipo recibe una copia firmada.',
  },
  {
    tag: 'Pequeñas empresas',
    tagColor: 'green',
    title: 'Arrendamientos, NDA y papeleo de contratación',
    body: 'Recoge NDA, contratos de arrendamiento y contratos de trabajo firmados desde un enlace, sin imprimir ni escanear.',
  },
]

// Section: comparison. Based on each vendor's public pages (Square Contracts, Jotform Sign, Docusign pricing), Oct 2026.
const compareTitle = [
  { text: 'Generador de contratos: ', highlight: false, color: '#475467', bold: false },
  { text: 'Formester frente a Square, Jotform y Docusign', highlight: true, color: '#475467', bold: false },
]
const compareDescription = 'Cada herramienta parte de un lugar distinto. Elige la que se parece a cómo ya trabajas.'
const compareRows = [
  {
    tool: 'Formester',
    how: 'Tu cliente completa un formulario y lo firma, y las respuestas rellenan tu contrato en PDF.',
    know: 'Crear el formulario y recoger firmas electrónicas es gratis. El PDF completado y firmado requiere el plan Business.',
  },
  {
    tool: 'Square Contracts',
    how: 'Crea y personaliza contratos desde el panel de Square.',
    know: 'Square anuncia que crear contratos es gratis. Está pensado para negocios que ya usan Square.',
  },
  {
    tool: 'Jotform',
    how: 'Parte de una biblioteca de plantillas de acuerdos y recoge firmas con Jotform Sign.',
    know: 'Una biblioteca grande de plantillas. Los límites de firmas y envíos dependen de tu plan de Jotform.',
  },
  {
    tool: 'Docusign',
    how: 'Sube un documento que escribiste en otro lugar, agrega campos de firma y envíalo a firmar.',
    know: 'Pensado para firmar y administrar acuerdos. Su plan Personal incluye 5 sobres al mes.',
  },
]

// Section: delivery. Each card is a real place in the app where the Connected PDF is sent or stored.
const deliveryTitle = [
  { text: 'Adónde va el contrato ', highlight: false, color: '#475467', bold: false },
  { text: 'firmado', highlight: true, color: '#475467', bold: false },
]
const deliveryCards = [
  {
    tag: 'Copia del cliente',
    tagColor: 'violet',
    title: 'Enviado por correo a quien firma',
    body: 'Adjunta el PDF del contrato a la respuesta automática, para que tu cliente reciba su copia firmada en cuanto envíe el formulario.',
    mockHtml: mockBox('Respuesta automática', 'Tu contrato firmado va adjunto'),
    link: lp('/features/autoresponder-email/'),
    linkText: 'Correos de respuesta automática (en inglés)',
  },
  {
    tag: 'Tu copia',
    tagColor: 'blue',
    title: 'Enviado a tu bandeja de entrada',
    body: 'Tu correo de notificación lleva el mismo PDF, con un nombre armado a partir de las respuestas, para que lo archives con los datos del cliente.',
    mockHtml: mockBox('Nombre del archivo PDF', 'Contrato - @Nombre del cliente'),
    link: lp('/features/email-notification-for-form-submission/'),
    linkText: 'Notificaciones por correo (en inglés)',
  },
  {
    tag: 'Página de agradecimiento',
    tagColor: 'green',
    title: 'Descargado al instante',
    body: 'Muestra un botón de descarga en la página de agradecimiento, para que tu cliente guarde el contrato firmado justo después de enviarlo.',
    mockHtml: mockBox('Página de agradecimiento', 'Descargar PDF'),
  },
  {
    tag: 'Google Drive',
    tagColor: 'green',
    title: 'Archivado en Google Drive',
    body: 'Guarda cada contrato firmado en una carpeta de Drive, con una subcarpeta por cliente si quieres.',
    mockHtml: mockBox('Carpeta de Drive', 'Contratos / @Empresa'),
    link: lp('/integrations/google-drive/'),
    linkText: 'Integración con Google Drive (en inglés)',
  },
  {
    tag: 'Flujos de trabajo',
    tagColor: 'amber',
    title: 'Revisado por tu equipo',
    body: 'Agrega un paso de aprobación para que alguien de tu equipo revise el contrato firmado, y luego un paso de enviar correo que adjunta el PDF.',
    mockHtml: `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('Aprobación', BRAND, BRAND_BG)}${pill('Enviar correo', '#175cd3', '#eff8ff')}</div>`,
    link: lp('/features/workflows/'),
    linkText: 'Flujos de trabajo (en inglés)',
  },
  {
    tag: 'Respuestas',
    tagColor: 'rose',
    title: 'Descargado después, uno o varios',
    body: 'Cada envío firmado se queda en las respuestas de tu formulario. Descarga un PDF de contrato o selecciona varios y descárgalos juntos.',
    mockHtml: mockBox('Descargar PDF', '12 envíos seleccionados'),
    link: lp('/features/form-to-pdf/'),
    linkText: 'Formulario a PDF (en inglés)',
  },
]

// Section: AI. The AI form generator builds questions; Create with AI lays out the PDF around existing fields.
const aiTitle = [
  { text: 'Deja que la IA cree el formulario ', highlight: false, color: '#475467', bold: false },
  { text: 'y el diseño', highlight: true, color: '#475467', bold: false },
]
const aiCards = [
  {
    tag: 'Generador de formularios con IA · Free',
    tagColor: 'violet',
    title: 'Describe el contrato y obtén el formulario',
    body: 'Escribe una frase sobre el acuerdo. La IA agrega las preguntas que hacen falta, como nombres, alcance, honorarios, fechas, una casilla de términos y un campo de firma. Edita lo que quieras antes de compartirlo.',
    mockHtml: mockBox(
      'Describe tu formulario',
      'Un contrato de diseño web freelance con datos del cliente, alcance, honorarios, fecha de inicio y una firma.',
    ),
    link: '#ai-form-builder',
    linkText: 'Pruébalo arriba',
  },
  {
    tag: 'Crear con IA · Business',
    tagColor: 'blue',
    title: 'Describe el documento y obtén un primer diseño',
    body: 'En el editor de PDF, la IA arma títulos, bloques de texto y un recuadro de firma, ya vinculados a los campos de tu formulario. El texto del contrato lo agregas o lo revisas tú.',
    mockHtml: mockBox(
      'Describe tu PDF',
      'Un contrato freelance de una página con nuestro logotipo, datos del cliente, los honorarios y una línea de firma.',
    ),
    link: lp('/features/document-generation/'),
    linkText: 'Ver el editor de PDF (en inglés)',
  },
]

// Section: contract details the form can carry into the PDF.
const detailsTitle = [
  { text: 'Completa las partes ', highlight: false, color: '#475467', bold: false },
  { text: 'que cambian', highlight: true, color: '#475467', bold: false },
]
const detailCards = [
  {
    tag: 'Prellenado',
    tagColor: 'violet',
    title: 'Envíalo con las condiciones ya completadas',
    body: '¿Ya acordaron los honorarios y las fechas? Prellena esas respuestas y comparte el enlace, así tu cliente solo agrega sus datos y firma.',
    mockHtml: mockBox('Enlace prellenado', 'Honorarios: US$4.500 · Inicio: 3 nov'),
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Campos prellenados (en inglés)',
  },
  {
    tag: 'Cálculos',
    tagColor: 'blue',
    title: 'Honorarios que se suman solos',
    body: 'Un campo de cálculo obtiene el total, por ejemplo una tarifa por hora multiplicada por las horas, y el resultado se imprime en el contrato.',
    mockHtml: mockBox('Honorarios totales', '@Tarifa × @Horas'),
    link: lp('/features/calculating-fields/'),
    linkText: 'Campos de cálculo (en inglés)',
  },
  {
    tag: 'Plan Business',
    tagColor: 'green',
    title: 'PDF con firma digital',
    body: 'El ajuste Firmar PDF agrega un certificado digital de Formester a cada PDF de contrato, para que quien lo recibe vea de dónde viene el archivo.',
    mockHtml: mockBox('Firmar PDF', 'Activado'),
  },
]

const testimonialsHeading = [
  { text: 'Lo que dicen los equipos ', highlight: false, color: '#475467', bold: false },
  { text: 'en G2', highlight: true, color: '#475467', bold: false },
]
// Translated from the English G2 excerpts on pages/contract-generator.vue; the section says so.
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment: 'Las opciones de PDF y de correo son sólidas y fáciles de usar. ¡El soporte es inmejorable!',
  },
  {
    id: 2,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Su soporte es de primera. Responden rápido a cualquier consulta y también ayudan con dudas técnicas y con la solución de problemas.',
  },
  {
    id: 3,
    name: 'Verified user in Hospital & Health Care',
    position: 'Small business (G2 review)',
    comment:
      'Tener un solo lugar para crear distintos tipos de formularios y recoger respuestas hace más fácil esta parte de mi trabajo.',
  },
]

const faqTitle = [
  { text: 'Preguntas sobre el generador de contratos', highlight: false, color: '#475467', bold: false },
]
const faqList = [
  {
    id: 1,
    header: '¿Cómo creo un contrato online?',
    body: 'Crea un formulario que pida los datos del contrato y una firma, o genéralo con IA. Después abre el editor de PDF en ese formulario y sube el PDF de tu contrato, parte de una plantilla o diseña uno desde cero. Coloca cada respuesta en la página y comparte el enlace del formulario. Cada vez que un cliente lo completa y firma, Formester crea el PDF del contrato completado.',
  },
  {
    id: 2,
    header: '¿Qué es un generador de contratos online?',
    body: 'Un generador de contratos online es una herramienta para crear un contrato en tu navegador y conseguir que lo firmen. En Formester, el generador de contratos es un formulario: tu cliente completa sus datos y dibuja su firma electrónica, y cada envío rellena tu contrato en PDF. Preparas el texto del contrato una vez y lo reutilizas con cada cliente.',
  },
  {
    id: 3,
    header: '¿Puedo hacer un contrato gratis?',
    body: 'Sí, puedes empezar gratis. En el plan Free puedes crear el formulario del contrato, generarlo con IA y recoger firmas electrónicas. Convertir cada respuesta firmada en un PDF de contrato completado requiere el plan Business. El precio actual está en la página de precios.',
  },
  {
    id: 4,
    header: '¿Qué tipos de contratos puedo crear?',
    body: 'Cualquier acuerdo en el que la otra persona agrega sus datos y firma. Hay plantillas con el PDF listo para trabajo freelance, diseño web, NDA, sociedades, empleo, fotografía, construcción y cotizaciones. Para un contrato de arrendamiento, sube tu propio PDF y conéctalo a un formulario.',
  },
  {
    id: 5,
    header: '¿Cómo firman el contrato los clientes?',
    body: 'Dibujan una firma electrónica en el campo de firma del formulario con el mouse, el panel táctil o el dedo, en un celular o una computadora. Después la firma electrónica aparece en el recuadro de firma del PDF del contrato.',
  },
  {
    id: 6,
    header: '¿Un contrato firmado online es legalmente vinculante?',
    body: 'Las firmas electrónicas suelen aceptarse para los acuerdos cotidianos en muchos países, por ejemplo bajo la ley ESIGN de EE. UU. y las reglas eIDAS de la UE. Formester guarda cada firma con la hora de envío y la dirección IP. Los requisitos varían según el tipo de documento y el país, así que consulta con un abogado cuando haya mucho en juego.',
  },
  {
    id: 7,
    header: '¿Puedo usar mi propio contrato?',
    body: 'Sí. Elige “Subir PDF” en el editor de PDF y tu contrato pasa a ser la base de la plantilla. Después arrastra cada campo del formulario a la línea donde va su respuesta, incluida la firma.',
  },
  {
    id: 8,
    header: '¿La IA puede escribir un contrato por mí?',
    body: 'La IA crea por ti el formulario del contrato, y en el editor de PDF “Crear con IA” arma un primer borrador del documento alrededor de los campos de tu formulario. No da asesoría legal, así que escribe o revisa tú el texto del contrato y pide a un abogado que revise todo lo importante.',
  },
  {
    id: 9,
    header: '¿Qué formato tiene el contrato terminado?',
    body: 'Cada contrato firmado es un PDF. Puedes nombrar cada archivo a partir de las respuestas, por ejemplo “Contrato - Nombre del cliente”, y en el plan Business puedes agregar un certificado digital de Formester a cada PDF.',
  },
  {
    id: 11,
    header: '¿Puedo hacer un contrato falso o de ejemplo?',
    body: 'Sí, para practicar. Abre una plantilla, complétala con nombres y montos inventados y prueba todo el flujo, incluidos la firma y el PDF. Eso sí, un contrato de ejemplo no es un acuerdo legal. No presentes un contrato falso como real ante nadie. Para un contrato que sí vas a usar, parte de una plantilla, completa las condiciones reales y pide a un abogado que lo revise.',
  },
  {
    id: 10,
    header: '¿Dónde se guardan los contratos firmados?',
    body: 'Cada envío firmado se queda en las respuestas de tu formulario, y desde ahí puedes descargar su PDF del contrato cuando quieras. También puedes enviar el PDF por correo a ti y a tu cliente y guardar una copia en Google Drive.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Empezar gratis', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Ver precios', type: 'White', showArrow: false },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: META_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Generador de contratos de Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: [
      {
        '@type': 'Offer',
        name: 'Free: crea el formulario del contrato y recoge firmas electrónicas',
        price: '0',
        priceCurrency: 'USD',
      },
      {
        '@type': 'Offer',
        name: 'Business: PDF de contratos firmados',
        price: amount(englishPlans.businessYearly),
        priceCurrency: 'USD',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://formester.com/es/' },
      { '@type': 'ListItem', position: 2, name: 'Generador de contratos', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style src="../assets/css/pages/contract-generator.global.css"></style>

<style scoped src="../assets/css/pages/contract-generator.css"></style>
