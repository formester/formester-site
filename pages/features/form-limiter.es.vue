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
      eyebrow="Qué puedes limitar"
      :description="c2_description"
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Por qué importa"
      colUs="Con el limitador de Formester"
      colThem="Cerrarlo a mano"
      :note="c3_note"
      :title="c3_title"
      :rows="c3_rows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Dónde lo usan los equipos"
      description="En cualquier caso con un número fijo o una fecha límite, un tope de respuestas y una fecha de cierre mantienen todo justo y a tiempo."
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
      heading="Ponle un tope, prográmalo y olvídate"
      description="Define un límite de respuestas y las fechas en que se abre y se cierra tu formulario, y deja que Formester haga la cuenta."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
const lp = useLocalePath()
import { TEAM_COUNT } from '@/constants/userCount.es'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_description =
  'Limitar las respuestas de un formulario es muy simple: define cuántas acepta tu formulario y en qué fechas está abierto. Formester cuenta cada envío y cierra el formulario solo al llegar al límite, sin vigilarlo a mano y sin recibir de más.'
const c0_mockupHtml =
  "\u003Cstyle>.fl-fill{width:42%;animation:flFill 7s ease-in-out infinite;}.fl-count{animation:flCount 7s ease-in-out infinite;}.fl-c1{animation-delay:0s;}.fl-open{animation:flOpen 7s ease-in-out infinite;}.fl-closed{opacity:0;transform:scale(.94);animation:flClosed 7s ease-in-out infinite;}.fl-bar{animation:flBar 7s ease-in-out infinite;}@keyframes flFill{0%{width:42%;}40%{width:100%;}100%{width:100%;}}@keyframes flBar{0%,38%{background:#6434d0;}48%,100%{background:#d92d20;}}@keyframes flCount{0%,38%{opacity:1;}46%,100%{opacity:0;}}@keyframes flOpen{0%,38%{opacity:1;}46%,100%{opacity:0;}}@keyframes flClosed{0%,42%{opacity:0;transform:scale(.94);}54%,100%{opacity:1;transform:scale(1);}}@media (prefers-reduced-motion:reduce){.fl-fill{width:100%!important;animation:none!important;}.fl-bar{background:#d92d20!important;animation:none!important;}.fl-count,.fl-open{opacity:0!important;animation:none!important;}.fl-closed{opacity:1!important;transform:scale(1)!important;animation:none!important;}}\u003C/style><div style='max-width:430px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;line-height:1;'>app.formester.com · Registro al evento</span></div><div style='padding:20px 18px;text-align:left;'><div style='display:flex;align-items:baseline;gap:8px;margin-bottom:5px;'><span style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;line-height:1;'>Respuestas</span><span style='margin-left:auto;display:flex;align-items:baseline;gap:3px;line-height:1;'><span class='fl-count fl-c1' style='font-size:24px;font-weight:800;color:#101828;line-height:1;'>100</span><span style='font-size:13px;font-weight:600;color:#98a2b3;line-height:1;'>/ 100</span></span></div><div style='height:12px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div class='fl-fill fl-bar' style='height:100%;border-radius:999px;'></div></div><div style='position:relative;margin-top:16px;min-height:128px;'><div class='fl-open' style='display:flex;flex-direction:column;gap:11px;'><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:5px;line-height:1.1;'>Tu nombre</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>Jordan Lee</div></div><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:5px;line-height:1.1;'>Lugares</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>2</div></div></div><div class='fl-closed' style='position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;border:1px solid #fecdca;background:#fef3f2;border-radius:12px;padding:16px;'><span style='width:38px;height:38px;border-radius:50%;background:#fee4e2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;'><svg width='19' height='19' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><rect x='4' y='10' width='16' height='10' rx='2'/><path d='M8 10V7a4 4 0 0 1 8 0v3'/></svg></span><span style='font-size:13.5px;font-weight:700;color:#b42318;line-height:1.2;text-align:center;'>Formulario cerrado: límite alcanzado</span><span style='font-size:11px;color:#b42318;line-height:1.3;text-align:center;opacity:.85;'>¡Gracias! Se completó el cupo de este evento.</span></div></div></div></div>"
const c0_title = [
  {
    id: 4767,
    text: 'Limita las respuestas de un formulario ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4766,
    text: 'y ciérralo al llegar al tope',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1562,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1563,
    link: 'https://youtu.be/FtqDS0H9hdk',
    text: 'Ver demo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 87,
  text: 'Limitador de formularios',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_description =
  'Limita el número de respuestas, programa cuándo se abre y se cierra el formulario, o haz las dos cosas. Cuando se alcanza cualquiera de los dos límites, Formester cierra el formulario por ti y muestra un mensaje claro en su lugar.'
const c2_title = [
  {
    id: 4765,
    text: 'Dos formas de ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4760,
    text: 'controlar tu formulario',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 591,
    tag: 'Tope de respuestas',
    tagColor: 'violet',
    title: 'Define un máximo de respuestas',
    body: 'Decide cuántos envíos vas a aceptar. Formester cuenta cada respuesta y detiene el formulario en el instante en que llegas al tope, así nunca recibes de más.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:baseline;gap:6px;line-height:1;'><span style='font-size:11px;font-weight:600;color:#475467;line-height:1;'>Límite</span><span style='margin-left:auto;font-size:13px;font-weight:700;color:#101828;line-height:1;'>96<span style='color:#98a2b3;font-weight:600;'> / 100</span></span></div><div style='height:9px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:96%;height:100%;background:#6434d0;border-radius:999px;'></div></div><div style='font-size:10px;color:#697586;line-height:1.2;'>Se cierra solo al llegar a 100</div></div>",
    icon: null,
  },
  {
    id: 592,
    tag: 'Fechas de apertura y cierre',
    tagColor: 'blue',
    title: 'Programa una fecha de inicio y de fin',
    body: 'Elige una fecha y hora de inicio para empezar a recibir respuestas y una fecha de fin para dejar de recibirlas. Deja un campo en blanco para abrir al publicar o para que siga abierto hasta que lo cierres a mano.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:18px;height:18px;border-radius:5px;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-weight:600;'>Abre</span><span style='margin-left:auto;color:#697586;'>1 jun, 9:00 a. m.</span></div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:18px;height:18px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M18 6 6 18M6 6l12 12'/></svg></span><span style='font-weight:600;'>Cierra</span><span style='margin-left:auto;color:#697586;'>7 jun, 6:00 p. m.</span></div></div>",
    icon: null,
  },
  {
    id: 593,
    tag: 'Cierre automático',
    tagColor: 'green',
    title: 'Un mensaje claro cuando se cierra',
    body: 'Cuando se llega al tope o a la fecha de fin, los visitantes ven un mensaje de formulario cerrado en lugar del formulario abierto. Así, quienes llegan tarde saben que ya se les pasó, y no quedan envíos a medias.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;align-items:center;gap:7px;border:1px solid #fecdca;background:#fef3f2;border-radius:10px;padding:12px;'><span style='width:26px;height:26px;border-radius:50%;background:#fee4e2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><rect x='4' y='10' width='16' height='10' rx='2'/><path d='M8 10V7a4 4 0 0 1 8 0v3'/></svg></span><span style='font-size:11.5px;font-weight:700;color:#b42318;line-height:1.2;text-align:center;'>Este formulario ya está cerrado</span></div>",
    icon: null,
  },
]
const c3_note =
  'Sin un limitador, lo único que te separa de recibir respuestas de más es que alguien actualice el conteo de respuestas. Formester hace la cuenta y cierra el formulario en cuanto se llega al tope o a la fecha de fin.'
const c3_title = [
  {
    id: 4763,
    text: 'Formularios con tope vs. ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4758,
    text: 'vigilarlos tú mismo',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_rows = [
  {
    id: 83,
    feature: 'Cierre al llegar al tope',
    us: 'Se cierra solo al llegar al límite',
    them: 'Tú vigilas el conteo y lo cierras',
  },
  {
    id: 81,
    feature: 'Apertura y cierre programados',
    us: 'Defines las fechas de inicio y fin desde el principio',
    them: 'Tienes que acordarte de abrirlo y cerrarlo',
  },
  {
    id: 79,
    feature: 'Respuestas de más pasado el límite',
    us: 'Se cierra al llegar al límite',
    them: 'Se cuelan envíos de más',
  },
  {
    id: 84,
    feature: 'Quienes llegan tarde',
    us: 'Ven un mensaje claro de cierre',
    them: 'Envían a un formulario que ya debería estar cerrado',
  },
  {
    id: 80,
    feature: 'Cobertura fuera de horario',
    us: 'Se cierra a las 2 a. m. sin ti',
    them: 'Solo cuando alguien está pendiente',
  },
  {
    id: 82,
    feature: 'Configuración',
    us: 'Unos pocos interruptores en Settings, Access and scheduling',
    them: 'Vigilancia manual para siempre',
  },
]
const c4_title = [
  {
    id: 4759,
    text: 'Hecho para todo lo que tiene ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4762,
    text: 'un cupo fijo',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 594,
    tag: 'Eventos',
    tagColor: 'violet',
    title: 'Eventos con lugares limitados',
    body: 'Limita los registros al número de lugares que tienes. El formulario se cierra solo cuando se llena, así nunca sobrevendes la sala.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:baseline;gap:6px;line-height:1;'><span style='font-size:11px;font-weight:600;color:#101828;line-height:1;'>Lugares ocupados</span><span style='margin-left:auto;font-size:12px;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>50 / 50</span></div><div style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:3px 8px;line-height:1;align-self:flex-start;'>Agotado · cerrado</div></div>",
    icon: null,
  },
  {
    id: 595,
    tag: 'Promociones',
    tagColor: 'amber',
    title: 'Sorteos para los primeros N',
    body: 'Premia solo a las primeras N personas que respondan. Define el tope y una fecha límite para que la oferta se cierre en cuanto se acabe el cupo o el tiempo, sin participaciones tardías.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>Solo los primeros 200</span><span style='margin-left:auto;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:2px 8px;'>183 reclamados</span></div><div style='height:8px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:91%;height:100%;background:#6434d0;border-radius:999px;'></div></div></div>",
    icon: null,
  },
  {
    id: 597,
    tag: 'Contratación',
    tagColor: 'blue',
    title: 'Solicitudes con tope',
    body: 'Deja de recibir solicitudes cuando ya reuniste una preselección manejable, para que tu equipo revise un lote fijo y no una fila interminable.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>Solicitudes</span><span style='margin-left:auto;color:#697586;'>75 / 75</span></div><div style='display:flex;align-items:center;gap:7px;font-size:10px;line-height:1.1;'><span style='font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>Preselección completa</span></div></div>",
    icon: null,
  },
  {
    id: 596,
    tag: 'Encuestas',
    tagColor: 'green',
    title: 'Encuestas con plazo',
    body: 'Abre una encuesta durante un plazo definido para que todas las respuestas lleguen en el mismo periodo. Un mismo periodo mantiene tus datos limpios y comparables.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:16px;height:16px;border-radius:4px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/></svg></span><span style='font-weight:600;'>Abierta</span><span style='margin-left:auto;color:#697586;'>Lun a vie</span></div><div style='font-size:10px;color:#697586;line-height:1.2;'>El mismo plazo para todos</div></div>",
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4761,
    text: 'Los equipos mantienen el control con Formester',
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
    id: 4764,
    text: 'Preguntas frecuentes sobre el limitador de formularios',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2364,
    header: '¿Qué es el limitador de formularios de Formester?',
    body: 'Un limitador de formularios te permite controlar cuántas personas pueden enviar tu formulario y cuándo está abierto. Con el limitador de Formester puedes definir un tope de respuestas y una fecha de inicio y de fin en cualquier formulario online. Cuando se llega al límite, el formulario se cierra solo.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2365,
    header: '¿Puedo poner un límite de tiempo a un formulario de Formester?',
    body: 'Sí. Elige una fecha y hora de inicio y una fecha y hora de fin para que el formulario de Formester esté disponible solo durante un plazo concreto. Deja el inicio en blanco para abrirlo en el momento en que lo publicas, o deja el fin en blanco para seguir recibiendo respuestas hasta que lo cierres a mano.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2366,
    header: '¿Cómo limito los envíos de un formulario en Formester?',
    body: 'Abre tu formulario en Formester, ve a Settings y luego a Access and scheduling. Activa la fecha de apertura, la fecha de cierre o el límite de envíos, y escribe las fechas o el número. Puedes usar los tres a la vez para controlar por cuánto tiempo y cuántas veces se puede enviar el formulario.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2369,
    header: '¿Puede Formester dejar de recibir envíos al llegar a un número de respuestas?',
    body: 'Sí. Define un máximo de respuestas para dejar de recibir envíos después de cierto número. Formester cuenta cada respuesta y cierra el formulario en cuanto se llega al tope, así nunca recibes más de lo que planeaste.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2367,
    header: '¿Un formulario de Formester se cierra solo al llegar al límite de respuestas?',
    body: 'Sí. Cuando tu formulario llega al límite de respuestas o a la fecha de fin, se cierra automáticamente sin que hagas nada, y quienes lleguen después ven tu mensaje de cierre en lugar del formulario.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2368,
    header: '¿El limitador de formularios de Formester es gratis?',
    body: 'Sí. Formester incluye el limitador de formularios en su plan Free, así que puedes empezar a limitar respuestas y a programar la apertura y el cierre sin ningún costo.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1560,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1561,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Limitar respuestas de un formulario y programar su cierre',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/es/limitar-respuestas-de-formulario/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:50.650Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Limitar las respuestas de un formulario y programar cuándo se abre y se cierra. Formester lo cierra solo al llegar al límite. Gratis y sin código.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Limitar respuestas de un formulario y programar su cierre',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/es/limitar-respuestas-de-formulario/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Limitar respuestas de un formulario y programar su cierre',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Limitar las respuestas de un formulario y programar cuándo se abre y se cierra. Formester lo cierra solo al llegar al límite. Gratis y sin código.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_form_limiter_feature_page_hero_image_792b6a6df6.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Limitar respuestas de un formulario y programar su cierre',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/es/limitar-respuestas-de-formulario/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Limitar respuestas de un formulario y programar su cierre',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Limitar las respuestas de un formulario y programar cuándo se abre y se cierra. Formester lo cierra solo al llegar al límite. Gratis y sin código.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_form_limiter_feature_page_hero_image_792b6a6df6.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Limitar respuestas de un formulario y programar su cierre',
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
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_form_limiter_feature_page_hero_image_792b6a6df6.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'limitar respuestas de formulario',
        'limitar envíos de formulario',
        'cerrar formulario automáticamente',
        'programar cierre de formulario',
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
        name: '¿Qué es el limitador de formularios de Formester?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Un limitador de formularios te permite controlar cuántas personas pueden enviar tu formulario y cuándo está abierto. Con el limitador de Formester puedes definir un tope de respuestas y una fecha de inicio y de fin en cualquier formulario online. Cuando se llega al límite, el formulario se cierra solo.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Puedo poner un límite de tiempo a un formulario de Formester?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Elige una fecha y hora de inicio y una fecha y hora de fin para que el formulario de Formester esté disponible solo durante un plazo concreto. Deja el inicio en blanco para abrirlo en el momento en que lo publicas, o deja el fin en blanco para seguir recibiendo respuestas hasta que lo cierres a mano.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Cómo limito los envíos de un formulario en Formester?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Abre tu formulario en Formester, ve a Settings y luego a Access and scheduling. Activa la fecha de apertura, la fecha de cierre o el límite de envíos, y escribe las fechas o el número. Puedes usar los tres a la vez para controlar por cuánto tiempo y cuántas veces se puede enviar el formulario.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Puede Formester dejar de recibir envíos al llegar a un número de respuestas?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Define un máximo de respuestas para dejar de recibir envíos después de cierto número. Formester cuenta cada respuesta y cierra el formulario en cuanto se llega al tope, así nunca recibes más de lo que planeaste.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Un formulario de Formester se cierra solo al llegar al límite de respuestas?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Cuando tu formulario llega al límite de respuestas o a la fecha de fin, se cierra automáticamente sin que hagas nada, y quienes lleguen después ven tu mensaje de cierre en lugar del formulario.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿El limitador de formularios de Formester es gratis?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Formester incluye el limitador de formularios en su plan Free, así que puedes empezar a limitar respuestas y a programar la apertura y el cierre sin ningún costo.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
