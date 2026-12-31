<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="Inserta formularios sin límite, gratis para empezar"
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
      label="Organizaciones líderes confían en nosotros"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CalloutDiagram
      eyebrow="Cómo funciona"
      description="Copia el código de inserción, pégalo donde quieras el formulario y Formester lo muestra dentro de la página. Cada respuesta llega directo a tu panel."
      :mockHtml="c2_mockHtml"
      :title="c2_title"
      :pins="c2_pins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Cómo se inserta"
      description="La inserción es solo un script y un div, así que funciona en cualquier lugar donde puedas pegar HTML. Un par de opciones hacen que el formulario quede bien integrado en tu página."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Dónde te ayuda"
      description="Al insertar el formulario, las personas siguen en la página que ya están leyendo y lo llenan en contexto, sin irse a otro lado."
      columns="3"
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
      heading="Inserta tu primer formulario en minutos"
      description="Crea un formulario, copia el código de inserción y pégalo en tu sitio: se muestra dentro de la página y cada respuesta llega a tu panel de Formester."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CalloutDiagram from '@/components/v2/CalloutDiagram.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Copia un código de inserción, pégalo en tu sitio y el formulario aparece dentro de la página: sin programar y sin redirecciones. Funciona con WordPress, Shopify, Webflow, Framer y cualquier CMS.'
const c0_mockupHtml =
  "\u003Cstyle>@keyframes ef-paste{0%,18%{opacity:0;transform:translateY(8px) scale(.96)}34%,100%{opacity:1;transform:translateY(0) scale(1)}}@keyframes ef-caret{0%,46%{opacity:1}50%,100%{opacity:0}}@keyframes ef-glow{0%,18%{box-shadow:0 0 0 0 rgba(100,52,208,0)}34%{box-shadow:0 0 0 4px rgba(100,52,208,.18)}60%,100%{box-shadow:0 0 0 0 rgba(100,52,208,0)}}.ef-form{animation:ef-paste 5s ease-in-out infinite}.ef-slot{animation:ef-glow 5s ease-in-out infinite}.ef-caret{animation:ef-caret 1s step-end infinite}@media (prefers-reduced-motion:reduce){.ef-form{animation:none;opacity:1;transform:none}.ef-slot{animation:none}.ef-caret{animation:none;opacity:0}}\u003C/style><div style='display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center;max-width:620px;margin:0 auto;'><div style='background:#14121f;border:1px solid #2a2740;border-radius:14px;box-shadow:0 24px 80px rgba(15,14,26,.22),0 8px 24px rgba(15,14,26,.12);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:10px 13px;background:#1c1930;border-bottom:1px solid #2a2740;'><span style='width:10px;height:10px;border-radius:50%;background:#ff6058;'></span><span style='width:10px;height:10px;border-radius:50%;background:#ffbd2e;'></span><span style='width:10px;height:10px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:7px;font-size:11px;line-height:1;color:#8b87a8;font-family:ui-monospace,Menlo,monospace;'>embed.html</span></div><pre style='margin:0;padding:15px 15px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;line-height:1.7;color:#c8c4e0;white-space:pre-wrap;word-break:break-all;'><span style='color:#8b87a8;'>&lt;script</span> <span style='color:#9db4ff;'>src</span>=<span style='color:#7ee0b8;'>&quot;formester.com/embed.js&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/script&gt;</span>\n<span style='color:#8b87a8;'>&lt;div</span> <span style='color:#9db4ff;'>data-formester</span>=<span style='color:#7ee0b8;'>&quot;contact&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/div&gt;</span><span class='ef-caret' style='color:#b9a6ec;'>&#9608;</span></pre></div><div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 24px 80px rgba(15,14,26,.14),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:9px;height:9px;border-radius:50%;background:#d0d5dd;'></span><span style='flex:1;height:13px;border-radius:6px;background:#eef0f3;'></span></div><div style='padding:13px;'><div style='font-size:12px;line-height:1.2;font-weight:700;color:#101828;margin-bottom:3px;'>Ponte en contacto</div><div style='font-size:9px;line-height:1.3;color:#697586;margin-bottom:10px;'>yoursite.com / contact</div><div class='ef-form ef-slot' style='border:1px solid #e9e4f5;border-radius:10px;padding:11px;background:#fff;'><div style='font-size:8px;line-height:1;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#6434d0;margin-bottom:8px;'>Formulario de contacto</div><div style='font-size:8px;line-height:1.1;color:#475467;margin-bottom:3px;'>Correo</div><div style='height:20px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:8px;'></div><div style='font-size:8px;line-height:1.1;color:#475467;margin-bottom:3px;'>Mensaje</div><div style='height:32px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:9px;'></div><div style='background:#6434d0;color:#fff;font-size:9px;line-height:1;font-weight:600;text-align:center;border-radius:6px;padding:8px 0;'>Enviar</div></div></div></div></div>"
const c0_title = [
  {
    id: 4731,
    text: 'Inserta un formulario ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4730,
    text: 'en cualquier página web',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1547,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1546,
    link: 'https://youtu.be/Nv02z49EfT0',
    text: 'Ver demo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 83,
  text: 'Insertar formularios',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_mockHtml =
  "<div style='max-width:360px;margin:0 auto;display:flex;flex-direction:column;gap:13px;'><div style='background:#14121f;border:1px solid #2a2740;border-radius:12px;overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#1c1930;border-bottom:1px solid #2a2740;'><span style='width:9px;height:9px;border-radius:50%;background:#ff6058;'></span><span style='width:9px;height:9px;border-radius:50%;background:#ffbd2e;'></span><span style='width:9px;height:9px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:6px;font-size:10px;line-height:1;color:#8b87a8;font-family:ui-monospace,Menlo,monospace;'>embed.html</span></div><pre style='margin:0;padding:12px 13px;font-family:ui-monospace,Menlo,monospace;font-size:10.5px;line-height:1.65;color:#c8c4e0;white-space:pre-wrap;word-break:break-all;'><span style='color:#8b87a8;'>&lt;script</span> <span style='color:#9db4ff;'>src</span>=<span style='color:#7ee0b8;'>&quot;formester.com/embed.js&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/script&gt;</span>\n<span style='color:#8b87a8;'>&lt;div</span> <span style='color:#9db4ff;'>data-formester</span>=<span style='color:#7ee0b8;'>&quot;contact&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/div&gt;</span></pre></div><div style='display:flex;align-items:center;justify-content:center;gap:7px;color:#6434d0;font-size:11px;line-height:1;font-weight:600;'><span style='width:30px;height:1px;background:#d6ccf2;'></span>se muestra así<span style='width:30px;height:1px;background:#d6ccf2;'></span></div><div style='background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 12px 36px rgba(15,14,26,.1);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:9px;height:9px;border-radius:50%;background:#d0d5dd;'></span><span style='flex:1;height:12px;border-radius:6px;background:#eef0f3;'></span></div><div style='padding:13px;'><div style='font-size:12px;line-height:1.2;font-weight:700;color:#101828;margin-bottom:2px;'>Ponte en contacto</div><div style='font-size:9.5px;line-height:1.3;color:#697586;margin-bottom:11px;'>yoursite.com / contact</div><div style='border:1px solid #e9e4f5;border-radius:9px;padding:11px;'><div style='font-size:9px;line-height:1.1;color:#475467;margin-bottom:3px;'>Correo</div><div style='height:20px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:8px;'></div><div style='font-size:9px;line-height:1.1;color:#475467;margin-bottom:3px;'>Mensaje</div><div style='height:30px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:9px;'></div><div style='background:#6434d0;color:#fff;font-size:10px;line-height:1;font-weight:600;text-align:center;border-radius:6px;padding:8px 0;'>Enviar</div></div></div></div></div>"
const c2_title = [
  {
    id: 4729,
    text: 'Del código ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4723,
    text: 'a un formulario activo en tu sitio',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_pins = [
  {
    id: 73,
    label: '1 · Copia el código',
    body: 'Abre la pestaña Embed y haz clic en Get Code. Obtienes un script pequeño y un div, sin claves de API y sin plugins que instalar.',
  },
  {
    id: 74,
    label: '2 · Pégalo en tu página',
    body: 'Ponlo en el HTML de tu página donde quieras el formulario, ya sea en WordPress, Shopify, Webflow, Framer o un sitio programado a mano.',
  },
  {
    id: 75,
    label: '3 · El formulario se muestra en la página',
    body: 'Formester reemplaza el div con tu formulario activo, con el estilo de tu sitio y ajustado a la página con Auto Height.',
  },
  {
    id: 76,
    label: '4 · Las respuestas llegan a Formester',
    body: 'Cada envío llega a tu panel con notificaciones, filtro de spam y exportaciones, sin que tengas que tener un servidor.',
  },
]
const c3_title = [
  {
    id: 4728,
    text: 'Un solo código, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4722,
    text: 'a tu manera de insertarlo',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 558,
    tag: 'En la página',
    tagColor: 'violet',
    title: 'Se muestra dentro de tu página',
    body: 'El formulario aparece justo donde lo pegas, en el cuerpo de una página o entrada, y los visitantes lo llenan sin salir de tu sitio.',
    mockHtml:
      "<div style='border:1px solid #eaecf0;border-radius:9px;overflow:hidden;'><div style='height:7px;background:#eef0f3;'></div><div style='padding:9px;'><div style='height:6px;width:60%;background:#e4e7ec;border-radius:3px;margin-bottom:8px;'></div><div style='border:1px solid #e9e4f5;border-radius:7px;padding:8px;background:#faf8ff;'><div style='height:14px;border:1px solid #d0d5dd;border-radius:5px;margin-bottom:6px;'></div><div style='background:#6434d0;height:14px;border-radius:5px;'></div></div><div style='height:6px;width:80%;background:#e4e7ec;border-radius:3px;margin-top:8px;'></div></div></div>",
    icon: null,
  },
  {
    id: 560,
    tag: 'Embed Mode',
    tagColor: 'blue',
    title: 'Se integra en tu diseño',
    body: 'Activa Embed Mode para quitar los elementos de la página independiente y que el formulario se vea parte de tu sitio, con tus colores, tus fuentes y tu diseño.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;'><span style='font-size:11px;line-height:1;font-weight:600;color:#101828;'>Embed Mode</span><span style='margin-left:auto;width:34px;height:18px;border-radius:999px;background:#6434d0;position:relative;display:inline-block;'><span style='position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span></div>",
    icon: null,
  },
  {
    id: 561,
    tag: 'Auto Height',
    tagColor: 'green',
    title: 'Sin barras de desplazamiento ni espacios vacíos',
    body: 'Auto Height ajusta el tamaño al formulario, así que no hay barra de desplazamiento interna ni espacio vacío: crece y se reduce con el contenido.',
    mockHtml:
      "<div style='display:flex;align-items:flex-end;gap:8px;'><div style='display:flex;flex-direction:column;align-items:center;gap:4px;'><div style='width:26px;height:24px;border:1px dashed #b9a6ec;border-radius:6px;'></div><span style='font-size:8px;line-height:1;color:#697586;'>corto</span></div><svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2.4'><path d='M5 12h14M13 6l6 6-6 6'/></svg><div style='display:flex;flex-direction:column;align-items:center;gap:4px;'><div style='width:26px;height:40px;border:1px solid #6434d0;border-radius:6px;background:#faf8ff;'></div><span style='font-size:8px;line-height:1;color:#6434d0;font-weight:600;'>ajustado</span></div></div>",
    icon: null,
  },
  {
    id: 562,
    tag: 'Cualquier plataforma',
    tagColor: 'amber',
    title: 'Funciona con cualquier CMS',
    body: 'Pega el mismo código en WordPress, Shopify, Webflow, Framer o una página programada a mano: en cualquier lugar que acepte HTML o una etiqueta script.',
    mockHtml:
      "<div style='display:flex;flex-wrap:wrap;gap:6px;'><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>WordPress</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Shopify</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Webflow</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Framer</span></div>",
    icon: null,
  },
  {
    id: 559,
    tag: 'Sin código',
    tagColor: 'violet',
    title: 'Copiar, pegar y listo',
    body: 'Sin conectar APIs, sin plugins que instalar y sin servidor que mantener. Si puedes pegar una línea de HTML, puedes insertar un formulario de Formester.',
    mockHtml:
      "<div style='font-family:ui-monospace,Menlo,monospace;font-size:11px;line-height:1.5;color:#475467;'><span style='color:#98a2b3;'>&lt;div</span> <span style='color:#6434d0;font-weight:600;'>data-formester</span>=<span style='color:#027a48;'>\"contact\"</span><span style='color:#98a2b3;'>&gt;&lt;/div&gt;</span></div>",
    icon: null,
  },
  {
    id: 563,
    tag: 'Adaptable',
    tagColor: 'rose',
    title: 'Se ve bien en todas las pantallas',
    body: 'Los formularios insertados son totalmente adaptables y se ajustan solos a celular, tableta y computadora, sin puntos de corte extra que configurar.',
    mockHtml:
      "<div style='display:flex;align-items:flex-end;gap:8px;'><div style='width:40px;height:30px;border:1px solid #d0d5dd;border-radius:5px;'></div><div style='width:22px;height:30px;border:1px solid #d0d5dd;border-radius:5px;'></div><div style='width:14px;height:24px;border:1px solid #6434d0;border-radius:4px;background:#faf8ff;'></div></div>",
    link: '/responsive-form-builder/',
    linkText: 'Más sobre formularios adaptables',
    icon: null,
  },
]
const c4_title = [
  {
    id: 4726,
    text: 'Pon un formulario ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4725,
    text: 'justo donde están tus visitantes',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 564,
    tag: 'Páginas de destino',
    tagColor: 'violet',
    title: 'Captación de contactos en contexto',
    body: 'Inserta un formulario de contacto justo debajo de tu oferta para que los visitantes se registren sin redirección: menos clics y menos abandonos.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 568,
    tag: 'Páginas de contacto',
    tagColor: 'blue',
    title: 'Formularios de contacto que no se mueven',
    body: 'Pon un formulario de contacto en tu página de contacto para que te escriban sin salir de ella, con los mensajes llegando directo a Formester.',
    link: '/blog/how-to-create-a-contact-form/',
    linkText: 'Cómo crear un formulario de contacto (en inglés)',
    mockHtml: null,
    icon: null,
  },
  {
    id: 566,
    tag: 'Ayuda y opiniones',
    tagColor: 'green',
    title: 'Formularios de opinión dentro del producto',
    body: 'Inserta un formulario breve de opinión o soporte en las páginas de producto y ayuda para recibir comentarios justo cuando alguien tiene algo que decir.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 565,
    tag: 'Boletín',
    tagColor: 'amber',
    title: 'Suscripciones en cada página',
    body: 'Pon un formulario de suscripción al boletín en tu página de inicio, el pie del blog o la barra lateral para hacer crecer tu lista donde estén tus lectores.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 569,
    tag: 'Eventos',
    tagColor: 'rose',
    title: 'Registros en la página del evento',
    body: 'Inserta un formulario de registro en la propia página del evento para que los visitantes se apunten justo donde leen los detalles.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 567,
    tag: 'Empleo',
    tagColor: 'violet',
    title: 'Postulaciones en páginas de empleo',
    body: 'Agrega un formulario de postulación a tu página de empleo para que los candidatos envíen sus datos y archivos sin salir de la oferta.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4724,
    text: 'Los equipos insertan formularios de Formester en todos sus sitios',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester es muy fácil de usar y una alternativa excepcional a Typeform. Lo usamos para convocatorias de ponencias, registro de contactos, comentarios y encuestas, y no podría ser más simple.',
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
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Busqué durante mucho tiempo un producto para enviar boletines y encuestas a mi base de datos. Probé muchísimos programas y muchos me parecieron difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar y se usa sin ningún problema. ¡Lo recomiendo mucho!',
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
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      'El generador de formularios con IA de Formester cambió lo rápido que creamos formularios. El constructor de arrastrar y soltar junto con las plantillas generadas con IA me permite montar una encuesta o una votación en minutos, no en horas. La lógica condicional, la carga de archivos y las integraciones lo hacen muy versátil, y las opciones de personalización permiten que cada formulario encaje con nuestra marca. Su equipo de soporte también es excepcional. Es la única herramienta de formularios y encuestas que recomendamos.',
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
      'Uso Formester para crear mis formularios y estoy muy impresionado. La plataforma tiene muchísimas funciones… Lo que realmente los distingue es su excelente servicio al cliente (suelen responder en menos de 10 minutos). El precio también es muy razonable… ¡Muy recomendado!\n',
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
      'Formester es una de las mejores herramientas de encuestas poco valoradas que hay… Es muy personalizable… Su soporte es genial… Lo recomiendo totalmente a quien busque una alternativa a los creadores de formularios de siempre.',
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
]
const c6_title = [
  {
    id: 4727,
    text: 'Preguntas frecuentes sobre insertar formularios',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2342,
    header: '¿Qué es un formulario insertado?',
    body: 'Un formulario insertado es un formulario que se coloca directamente dentro de una de tus páginas web con un pequeño fragmento de HTML o un script. Los visitantes lo llenan en la propia página, sin que los redirijan a otra página de Formester.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2343,
    header: '¿Cómo inserto un formulario en mi sitio web?',
    body: 'Crea tu formulario en Formester, abre la pestaña Embed, haz clic en Get Code para copiar el código y pégalo en el HTML de tu página donde quieras que aparezca el formulario. Publica la página y el formulario queda activo: las respuestas llegan directo a tu panel de Formester.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2340,
    header: '¿Cómo inserto un formulario de contacto?',
    body: 'Crea un formulario de contacto, genera su código de inserción y pégalo en tu página de contacto. Los visitantes envían su mensaje sin salir de tu sitio y cada envío llega a Formester.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2341,
    header: '¿Puedo personalizar el diseño del formulario insertado?',
    body: 'Sí. Dale al formulario los colores, las fuentes y el diseño de tu sitio, y usa Embed Mode y Auto Height para que se integre en la página en lugar de quedar en una caja de tamaño fijo.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2345,
    header: '¿Los formularios insertados funcionan en WordPress, Shopify u otras plataformas?',
    body: 'Sí. El mismo código funciona en WordPress, Shopify, Webflow, Framer o cualquier sitio web o CMS que te permita pegar HTML o una etiqueta script, sin necesidad de plugins.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2344,
    header: '¿Los formularios insertados se ven bien en el celular?',
    body: 'Sí. Los formularios insertados son totalmente adaptables y se ajustan solos a celular, tableta y computadora, y Auto Height evita espacios vacíos y barras de desplazamiento.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1544,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1545,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Insertar formulario en página web con código para copiar',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/es/insertar-formulario-en-pagina-web/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:44.405Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Inserta un formulario en tu página web sin programar: copia el código y pégalo. Funciona con WordPress, Shopify, Webflow, Framer y cualquier CMS.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Insertar formulario en página web con código para copiar',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/es/insertar-formulario-en-pagina-web/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Insertar formulario en página web con código para copiar',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Inserta un formulario en tu página web sin programar: copia el código y pégalo. Funciona con WordPress, Shopify, Webflow, Framer y cualquier CMS.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Insertar formulario en página web con código para copiar',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/es/insertar-formulario-en-pagina-web/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Insertar formulario en página web con código para copiar',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Inserta un formulario en tu página web sin programar: copia el código y pégalo. Funciona con WordPress, Shopify, Webflow, Framer y cualquier CMS.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Insertar formulario en página web con código para copiar',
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
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: ['insertar formulario en página web', 'incrustar formulario', 'formulario de contacto para web'],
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
        name: '¿Qué es un formulario insertado?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Un formulario insertado es un formulario que se coloca directamente dentro de una de tus páginas web con un pequeño fragmento de HTML o un script. Los visitantes lo llenan en la propia página, sin que los redirijan a otra página de Formester.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Cómo inserto un formulario en mi sitio web?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Crea tu formulario en Formester, abre la pestaña Embed, haz clic en Get Code para copiar el código y pégalo en el HTML de tu página donde quieras que aparezca el formulario. Publica la página y el formulario queda activo: las respuestas llegan directo a tu panel de Formester.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Cómo inserto un formulario de contacto?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Crea un formulario de contacto, genera su código de inserción y pégalo en tu página de contacto. Los visitantes envían su mensaje sin salir de tu sitio y cada envío llega a Formester.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Puedo personalizar el diseño del formulario insertado?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Dale al formulario los colores, las fuentes y el diseño de tu sitio, y usa Embed Mode y Auto Height para que se integre en la página en lugar de quedar en una caja de tamaño fijo.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Los formularios insertados funcionan en WordPress, Shopify u otras plataformas?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. El mismo código funciona en WordPress, Shopify, Webflow, Framer o cualquier sitio web o CMS que te permita pegar HTML o una etiqueta script, sin necesidad de plugins.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Los formularios insertados se ven bien en el celular?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Los formularios insertados son totalmente adaptables y se ajustan solos a celular, tableta y computadora, y Auto Height evita espacios vacíos y barras de desplazamiento.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
