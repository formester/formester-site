<template>
  <div>
    <HeroV2
      :description="c0_description"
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
      :label="`Más de ${TEAM_COUNT} equipos en todo el mundo confían en nosotros`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Por qué importa"
      :description="c2_description"
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Cómo funciona"
      heading="Configura tu respuesta automática en tres pasos"
      description="Agrega una respuesta automática, escribe el mensaje con @field recall y conecta tu correo: después Formester lo envía solo en cada envío del formulario."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Dónde lo usan los equipos"
      description="Donde un formulario cierra una conversación, una respuesta automática la mantiene viva: confirma, tranquiliza y le dice a la gente qué sigue."
      columns="4"
      :title="c4_title"
      :cards="c4_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      note="Los testimonios se tradujeron del inglés."
      :heading="c5_heading"
      :testimonials="c5_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Empieza gratis"
      heading="Responde a cada persona que llena tu formulario, sin hacer nada"
      description="Agrega una respuesta automática, escribe el correo una sola vez con @field recall y deja que Formester envíe una respuesta personalizada en cada envío."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
const lp = useLocalePath()
import { TEAM_COUNT } from '@/constants/userCount.es'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_description =
  'Escribe una sola vez tu confirmación o tu agradecimiento y Formester envía esta respuesta automática al correo de cada persona en cuanto envía el formulario. Incluye sus propias respuestas con @field recall, adjunta una copia de su respuesta y responde desde tu propia dirección, siempre de forma automática.'
const c0_mockupHtml =
  "\u003Cstyle>.ar-btn{position:relative;overflow:hidden;}.ar-press{animation:arPress 6s ease-in-out infinite;}@keyframes arPress{0%,6%{transform:scale(1);}10%{transform:scale(.96);}14%,100%{transform:scale(1);}}.ar-sent{opacity:0;animation:arSent 6s ease-in-out infinite;}@keyframes arSent{0%,12%{opacity:0;}18%,100%{opacity:1;}}.ar-mail{opacity:0;transform:translateY(14px);animation:arMail 6s ease-in-out infinite;}@keyframes arMail{0%,16%{opacity:0;transform:translateY(14px);}26%,100%{opacity:1;transform:translateY(0);}}.ar-check{transform:scale(.4);opacity:0;animation:arCheck 6s ease-in-out infinite;}@keyframes arCheck{0%,28%{transform:scale(.4);opacity:0;}36%{transform:scale(1.15);opacity:1;}42%,100%{transform:scale(1);opacity:1;}}@media (prefers-reduced-motion:reduce){.ar-press,.ar-sent,.ar-mail,.ar-check{animation:none !important;opacity:1 !important;transform:none !important;}}\u003C/style><div style='max-width:420px;margin:0 auto;display:flex;flex-direction:column;gap:14px;'><div style='background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:11px 15px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:8px;font-size:11px;line-height:1;color:#697586;'>formester.com/f/contact</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:11px;text-align:left;'><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Nombre</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>Jordan Reyes</div></div><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Correo</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>jordan@brightlabs.co</div></div><button class='ar-btn ar-press' style='margin-top:2px;width:100%;border:0;border-radius:9px;background:#6434d0;color:#fff;font-size:12.5px;font-weight:700;line-height:1;padding:11px 0;cursor:default;'>Enviar</button><div class='ar-sent' style='display:flex;align-items:center;justify-content:center;gap:6px;font-size:10.5px;font-weight:600;line-height:1;color:#027a48;'><span style='width:14px;height:14px;border-radius:50%;background:#ecfdf3;display:inline-flex;align-items:center;justify-content:center;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='#027a48' stroke-width='3'><path d='M5 12l4 4L19 6'/></svg></span>Enviado · la respuesta automática va en camino</div></div></div><div style='display:flex;justify-content:center;color:#b9a6ec;'><svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2.4'><path d='M12 5v14M5 12l7 7 7-7'/></svg></div><div class='ar-mail' style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);padding:14px 16px;text-align:left;'><div style='display:flex;align-items:center;gap:10px;'><span style='width:34px;height:34px;border-radius:9px;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='17' height='17' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M4 4h16v16H4z'/><path d='m4 6 8 6 8-6'/></svg></span><div style='display:flex;flex-direction:column;gap:2px;min-width:0;'><div style='font-size:12.5px;font-weight:700;line-height:1.2;color:#101828;'>Gracias por tu envío</div><div style='font-size:10.5px;line-height:1.2;color:#697586;'>Bright Labs &lt;hello@brightlabs.co&gt;</div></div><span class='ar-check' style='margin-left:auto;width:24px;height:24px;border-radius:50%;background:#ecfdf3;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='#027a48' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span></div><div style='margin-top:11px;font-size:11.5px;line-height:1.55;color:#475467;'>Hola <span style='font-weight:700;color:#101828;'>Jordan</span>, recibimos tu mensaje y alguien de nuestro equipo te escribirá pronto. Adjuntamos una copia de tu respuesta para tus registros.</div></div></div>"
const c0_title = [
  {
    id: 4602,
    text: 'Cada envío de formulario recibe ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4601,
    text: 'una respuesta automática al instante',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1492,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1493,
    link: 'https://youtu.be/gllVMDqryog',
    text: 'Ver demo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 69,
  text: 'Respuesta automática',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_description =
  'El momento en que alguien envía el formulario es cuando más le importa. Una respuesta automática confirma que lo recibiste, aclara qué sigue y hace que cada formulario se sienta como una conversación real.'
const c2_title = [
  {
    id: 4595,
    text: 'Una respuesta que llega ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4598,
    text: 'antes de que cierren la pestaña',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 458,
    tag: 'Confirmación al instante',
    tagColor: 'violet',
    title: 'Saben que sí se envió',
    body: 'Se acabó la duda de si el formulario funcionó. La respuesta llega a su bandeja de entrada en cuanto lo envían, así que confían en que su mensaje, su pedido o su reserva sí te llegó.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span><div style='font-size:11.5px;font-weight:600;line-height:1.2;color:#101828;'>Recibimos tu envío</div><span style='margin-left:auto;font-size:9px;font-weight:700;line-height:1;color:#697586;'>ahora</span></div>",
    icon: null,
  },
  {
    id: 461,
    tag: 'Define expectativas',
    tagColor: 'blue',
    title: 'Responde antes de que pregunten',
    body: 'Cuéntales qué pasa después: cuándo les vas a responder, dónde encontrar sus datos, qué hacer mientras tanto. Menos correos de “¿lo recibieron?” y una bandeja más tranquila para tu equipo.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>Te responderemos en menos de 24 horas</div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>Tu copia va adjunta</div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>¿Necesitas ayuda? Responde a este correo</div></div>",
    icon: null,
  },
  {
    id: 462,
    tag: 'Con tu marca',
    tagColor: 'green',
    title: 'Se ve como si lo enviaras tú',
    body: 'Envía desde tu propia dirección de Gmail, Outlook o SMTP, con tus palabras y tu nombre. La respuesta se siente personal y profesional, no como un rebote automático.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:26px;height:26px;border-radius:7px;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;line-height:1;flex-shrink:0;'>BL</span><div style='display:flex;flex-direction:column;gap:2px;min-width:0;'><span style='font-size:11px;font-weight:600;line-height:1.2;color:#101828;'>Bright Labs</span><span style='font-size:10px;line-height:1.2;color:#697586;'>hello@brightlabs.co</span></div></div>",
    icon: null,
  },
]
const c3_steps = [
  {
    id: 114,
    title: 'Agrega una respuesta automática',
    description:
      'Con tu formulario publicado, abre Automatizar → Respuesta automática → Agregar respuesta automática. Ahí viven todas las respuestas de este formulario.',
    rawHtml:
      "<div style='display:flex;flex-wrap:wrap;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;line-height:1.1;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><span style='font-size:12px;color:#697586;'>Automatizar</span><span style='color:#b9a6ec;font-weight:700;'>&#8594;</span><span style='font-size:12px;color:#697586;'>Respuesta automática</span><span style='margin-left:auto;display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#fff;background:#6434d0;border-radius:6px;padding:5px 9px;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3'><path d='M12 5v14M5 12h14'/></svg>Agregar</span></div>",
    image: null,
  },
  {
    id: 113,
    title: 'Escribe la respuesta con @field recall',
    description:
      'Escribe el asunto y el mensaje, y luego escribe @ para insertar cualquier respuesta enviada: @Nombre, @Correo, lo que haya en el formulario. Si quieres, adjunta una copia de su respuesta y deja que la IA te redacte un primer borrador.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:11.5px;line-height:1.3;color:#101828;background:#fff;'>Asunto: ¡Gracias, <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@Nombre</span>!</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:11.5px;line-height:1.45;color:#475467;background:#fff;'>Hola <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@Nombre</span>, recibimos tu mensaje en <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@Correo</span> y te responderemos pronto.</div></div>",
    image: null,
  },
  {
    id: 115,
    title: 'Conecta tu correo y activa',
    description:
      'Vincula Gmail, Outlook o tu propio SMTP mediante OAuth y guarda. Desde ese momento, cada envío activa tu respuesta automáticamente; si lo necesitas, agrega un retraso o reglas condicionales.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:9px;padding:8px 11px;'><span style='width:22px;height:22px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M4 4h16v16H4z'/><path d='m4 6 8 6 8-6'/></svg></span><span style='font-size:12px;font-weight:600;line-height:1.1;color:#101828;'>Gmail conectado</span><span style='margin-left:auto;font-size:9.5px;font-weight:700;line-height:1;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>OAuth</span></div><div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:9px;padding:8px 11px;'><span style='font-size:12px;font-weight:600;line-height:1.1;color:#101828;'>Respuesta automática activa</span><span style='margin-left:auto;width:34px;height:19px;border-radius:999px;background:#6434d0;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;right:2px;width:15px;height:15px;border-radius:50%;background:#fff;'></span></span></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 4596,
    text: 'Una respuesta automática, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4597,
    text: 'para todo tipo de formulario',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 457,
    tag: 'Registros',
    tagColor: 'violet',
    title: 'Inscripciones a eventos',
    body: 'Envía correos de confirmación con los detalles del evento, entradas o una invitación de calendario en cuanto alguien se registra, para que los asistentes tengan todo a la mano.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Ya estás registrado</span><span style='margin-left:auto;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>Entrada #A24</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Vie 14 jun · 6:00 p. m. · detalles adentro</div></div>",
    icon: null,
  },
  {
    id: 456,
    tag: 'Lead magnets',
    tagColor: 'blue',
    title: 'Contenido con acceso por formulario y seguimiento',
    body: 'Entrega la guía, los precios o el caso de éxito de forma automática y da seguimiento con los siguientes pasos, para convertir un lead nuevo en una conversación sin mover un dedo.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 3v12M8 11l4 4 4-4'/><path d='M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2'/></svg></span><div style='font-size:11px;font-weight:600;line-height:1.2;color:#101828;'>Tu guía va adjunta</div></div>",
    icon: null,
  },
  {
    id: 460,
    tag: 'Soporte',
    tagColor: 'green',
    title: 'Solicitudes de ayuda y contacto',
    body: 'Responde automáticamente con un número de ticket, el tiempo estimado de respuesta y un enlace a recursos útiles, para que la gente se sienta escuchada desde el primer momento.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Ticket abierto</span><span style='margin-left:auto;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;line-height:1;'>#4821</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Tiempo de respuesta habitual: menos de 4 horas</div></div>",
    icon: null,
  },
  {
    id: 459,
    tag: 'Reservas',
    tagColor: 'amber',
    title: 'Pedidos y citas',
    body: 'Confirma una compra o un horario reservado con el resumen del pedido o los detalles de la cita, y una copia de su respuesta para sus registros.',
    link: lp('/features/form-to-pdf/'),
    linkText: 'Envía un PDF de cada respuesta (en inglés)',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Reserva confirmada</span><span style='margin-left:auto;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>10:30 AM</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Resumen y recibo adjuntos</div></div>",
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4599,
    text: 'Los equipos mantienen informada a su gente con Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_testimonials = [
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Estoy migrando mis formularios desde Paperform, que usé durante más de 4 años. ¡Hasta ahora me encanta! Ya reemplacé con formularios de Formester los formularios insertados y las ventanas emergentes de Paperform en mis sitios y en los de mi esposo.',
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
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Busqué durante mucho tiempo un producto para enviar boletines y encuestas a mi base de datos. Probé muchos tipos de software y varios me parecieron difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar, ¡y es muy cómodo de usar! ¡Lo recomiendo mucho!',
    createdAt: '2024-06-18T03:52:39.354Z',
    updatedAt: '2025-01-22T02:57:47.756Z',
    publishedAt: '2024-06-18T03:52:43.800Z',
    companyLogo: {
      id: 226,
      imageAlt: 'suggesterfy-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1683,
        name: 'suggesterfy_logo.webp',
        alternativeText: 'suggesterfy-logo',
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
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      'El generador de formularios con IA de Formester cambió lo rápido que creamos formularios. El creador de arrastrar y soltar junto con las plantillas generadas por IA me permite armar una encuesta o una votación en minutos, no en horas. La lógica condicional, la carga de archivos y las integraciones lo hacen muy versátil, y las opciones de personalización permiten que cada formulario coincida con nuestra marca. Su equipo de soporte también es excepcional. Es la única herramienta de formularios y encuestas que recomendamos.',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Uso Formester para crear mis formularios y estoy muy impresionado. La plataforma tiene muchísimas funciones… Lo que de verdad los distingue es su atención al cliente (suelen responder en menos de 10 minutos). El precio también es muy razonable… ¡Muy recomendado!',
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
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester es una de las mejores herramientas de encuestas subestimadas que hay… Es muy personalizable… Su soporte es genial… Se lo recomiendo a cualquiera que busque una alternativa a los creadores de formularios de siempre.',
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
]
const c6_title = [
  {
    id: 4600,
    text: 'Preguntas frecuentes sobre la respuesta automática',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2244,
    header: '¿Qué es una respuesta automática por correo?',
    body: 'Es un correo que Formester envía automáticamente a la persona que acaba de enviar tu formulario: una confirmación, un agradecimiento o un seguimiento. Lo escribes una sola vez y cada persona recibe su respuesta en cuanto envía el formulario, sin trabajo manual.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2245,
    header: '¿Cómo configuro una respuesta automática en mi formulario?',
    body: 'Publica tu formulario y abre Automatizar → Respuesta automática → Agregar respuesta automática. Escribe el asunto y el mensaje, elige el campo que contiene el correo de quien responde, conecta tu cuenta de envío y guarda. Desde ese momento la respuesta se envía sola en cada envío del formulario.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2246,
    header: '¿Puedo incluir las respuestas de cada persona en el mensaje?',
    body: 'Sí. Usa @field recall para insertar cualquier respuesta enviada directamente en el asunto o en el mensaje: escribe @ y elige el campo, como @Nombre o @Correo. Cada respuesta se personaliza con los datos de esa persona, y también puedes adjuntar una copia completa de su envío.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2247,
    header: '¿A qué dirección de correo se envía la respuesta automática?',
    body: 'Tú decides. Indica el campo de correo de tu formulario y Formester envía la respuesta a la dirección que esa persona escribió. No necesitas una lista de correo ni buscar nada a mano.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2250,
    header: '¿Puedo enviar la respuesta desde mi propio dominio?',
    body: 'Sí. Conecta Gmail, Outlook o tu propio servidor SMTP mediante OAuth para que las respuestas salgan desde tu dirección de marca. También puedes elegir entre correos en HTML o en texto sin formato para lograr un aspecto cuidado y profesional.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2248,
    header: '¿Puedo retrasar la respuesta o enviarla solo bajo ciertas condiciones?',
    body: 'Sí. Agrega un retraso de unos minutos a varios días para que la respuesta llegue en el momento justo, y usa reglas condicionales para enviar el correo, o cambiarlo, según lo que respondió la persona.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2249,
    header: '¿La respuesta automática es gratis?',
    body: 'Sí. Crea un formulario, configura una respuesta automática y empieza a enviar respuestas automáticas gratis, sin código y sin herramientas adicionales.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1490,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1491,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Respuesta automática de formulario por correo | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/es/respuesta-automatica-formulario/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:52.368Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Configura una respuesta automática de formulario: Formester envía un correo al instante en cada envío. Personalízalo con @field recall y adjunta la respuesta.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Respuesta automática de formulario por correo | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/es/respuesta-automatica-formulario/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Respuesta automática de formulario por correo | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Configura una respuesta automática de formulario: Formester envía un correo al instante en cada envío. Personalízalo con @field recall y adjunta la respuesta.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester Logo',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/es/respuesta-automatica-formulario/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Respuesta automática de formulario por correo | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Configura una respuesta automática de formulario: Formester envía un correo al instante en cada envío. Personalízalo con @field recall y adjunta la respuesta.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formester Logo',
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
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'respuesta automática formulario',
        'respuesta automática de formulario',
        'correo automático al enviar formulario',
        'autorespuesta formulario',
      ],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    url: 'https://formester.com',
    logo: 'https://formester.com/logo.svg',
    name: 'Formester',
    '@type': 'Organization',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        name: '¿Qué es una respuesta automática por correo?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Es un correo que Formester envía automáticamente a la persona que acaba de enviar tu formulario: una confirmación, un agradecimiento o un seguimiento. Lo escribes una sola vez y cada persona recibe su respuesta en cuanto envía el formulario, sin trabajo manual.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Cómo configuro una respuesta automática en mi formulario?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Publica tu formulario y abre Automatizar → Respuesta automática → Agregar respuesta automática. Escribe el asunto y el mensaje, elige el campo que contiene el correo de quien responde, conecta tu cuenta de envío y guarda. Desde ese momento la respuesta se envía sola en cada envío del formulario.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Puedo incluir las respuestas de cada persona en el mensaje?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Usa @field recall para insertar cualquier respuesta enviada directamente en el asunto o en el mensaje: escribe @ y elige el campo, como @Nombre o @Correo. Cada respuesta se personaliza con los datos de esa persona, y también puedes adjuntar una copia completa de su envío.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿A qué dirección de correo se envía la respuesta automática?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Tú decides. Indica el campo de correo de tu formulario y Formester envía la respuesta a la dirección que esa persona escribió. No necesitas una lista de correo ni buscar nada a mano.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Puedo enviar la respuesta desde mi propio dominio?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Conecta Gmail, Outlook o tu propio servidor SMTP mediante OAuth para que las respuestas salgan desde tu dirección de marca. También puedes elegir entre correos en HTML o en texto sin formato para lograr un aspecto cuidado y profesional.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Puedo retrasar la respuesta o enviarla solo bajo ciertas condiciones?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Agrega un retraso de unos minutos a varios días para que la respuesta llegue en el momento justo, y usa reglas condicionales para enviar el correo, o cambiarlo, según lo que respondió la persona.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿La respuesta automática es gratis?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Crea un formulario, configura una respuesta automática y empieza a enviar respuestas automáticas gratis, sin código y sin herramientas adicionales.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
