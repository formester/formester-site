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
      :label="`Más de ${TEAM_COUNT} equipos confían en nosotros en todo el mundo`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <StatsBanner
      variant="band"
      eyebrow="Por qué importa"
      heading="Cuando se cae la señal, tu recopilación de datos sigue"
      :stats="c2_stats"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Cómo funciona"
      description="Los formularios sin conexión funcionan por completo en el dispositivo, así que la falta de conexión nunca detiene a quien responde ni te cuesta una respuesta."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <AlternatingRows
      eyebrow="Del modo sin conexión a la nube"
      :title="c4_title"
      :rows="c4_rows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Dónde lo usan los equipos"
      description="Donde la conexión falla, los formularios sin conexión permiten que tu equipo siga recopilando datos limpios y completos."
      columns="3"
      :title="c5_title"
      :cards="c5_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      :heading="c6_heading"
      :testimonials="c6_testimonials"
      note="Los testimonios se tradujeron del inglés."
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Empieza gratis"
      heading="Sigue recopilando datos, haya conexión o no"
      description="Crea un formulario, activa el modo sin conexión y deja que tu equipo recopile respuestas en cualquier lugar. Cada envío se sincroniza en cuanto vuelven a tener conexión."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.es'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Lleva tus formularios sin conexión al campo y sigue recopilando datos aunque no haya señal. Formester guarda cada envío en el dispositivo y lo sincroniza automáticamente en cuanto vuelve la conexión, así que no se pierde nada.'
const c0_mockupHtml =
  "\u003Cstyle>.of-badge{display:inline-flex;align-items:center;gap:5px;font-size:9.5px;font-weight:700;border-radius:999px;padding:4px 9px;line-height:1;white-space:nowrap;}.of-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0;}.of-state-off{animation:ofOff 7s ease-in-out infinite;}.of-state-sync{animation:ofSync 7s ease-in-out infinite;}.of-queue-row{display:flex;align-items:center;gap:9px;padding:9px 11px;border:1px solid #eaecf0;border-radius:9px;background:#fff;}.of-qmeta{display:flex;flex-direction:column;gap:2px;min-width:0;}.of-qname{font-size:11.5px;font-weight:600;color:#101828;line-height:1.1;}.of-qsub{font-size:9.5px;color:#697586;line-height:1.1;}.of-qtag{margin-left:auto;font-size:9px;font-weight:700;border-radius:999px;padding:3px 8px;line-height:1;white-space:nowrap;}.of-q-pend{color:#b54708;background:#fffaeb;animation:ofPend 7s ease-in-out infinite;}.of-q-done{color:#027a48;background:#ecfdf3;opacity:0;animation:ofDone 7s ease-in-out infinite;}.of-bar{position:absolute;inset:0;border-radius:inherit;}@keyframes ofOff{0%,40%{opacity:1;}52%,100%{opacity:0;position:absolute;}}@keyframes ofSync{0%,40%{opacity:0;}52%,100%{opacity:1;}}@keyframes ofPend{0%,46%{opacity:1;}58%,100%{opacity:0;}}@keyframes ofDone{0%,46%{opacity:0;}58%,100%{opacity:1;}}@media (prefers-reduced-motion:reduce){.of-state-off,.of-q-pend{animation:none!important;opacity:1!important;}.of-state-sync,.of-q-done{animation:none!important;opacity:0!important;}}\u003C/style><div style='max-width:430px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;line-height:1.1;'>Inspección de obra · app de campo</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:11px;text-align:left;'><div style='display:grid;'><span class='of-badge of-state-off' style='grid-area:1/1;color:#b54708;background:#fffaeb;'><span class='of-dot' style='background:#f79009;'></span>Sin conexión: guardando en el dispositivo</span><span class='of-badge of-state-sync' style='grid-area:1/1;color:#027a48;background:#ecfdf3;'><span class='of-dot' style='background:#12b76a;'></span>De nuevo en línea: 3 respuestas sincronizadas</span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S1</span><div class='of-qmeta'><span class='of-qname'>Obra A: tablero del puente</span><span class='of-qsub'>Guardado 09:14</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>En cola</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Sincronizado</span></span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#7c4ce0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S2</span><div class='of-qmeta'><span class='of-qname'>Obra B: drenaje</span><span class='of-qsub'>Guardado 09:31</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>En cola</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Sincronizado</span></span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#9a73ea;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S3</span><div class='of-qmeta'><span class='of-qname'>Obra C: señalización</span><span class='of-qsub'>Guardado 10:02</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>En cola</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Sincronizado</span></span></div></div></div>"
const c0_title = [
  {
    id: 4815,
    text: 'Formularios sin conexión ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4814,
    text: 'para recopilar respuestas sin internet',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1583,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1582,
    link: 'https://youtu.be/R1TDRabLWHM',
    text: 'Ver demo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 92,
  text: 'Formularios sin conexión',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_stats = [
  {
    id: 95,
    value: 'Cero',
    label: 'internet necesario para llenar el formulario',
  },
  {
    id: 96,
    value: 'Auto',
    label: 'sincronización en cuanto vuelves a tener conexión',
  },
  {
    id: 97,
    value: 'Nada',
    label: 'se pierde: cada envío queda en el dispositivo',
  },
]
const c3_title = [
  {
    id: 4810,
    text: 'Hechos para seguir funcionando ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4806,
    text: 'estés donde estés',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 630,
    tag: 'Funciona sin señal',
    tagColor: 'violet',
    title: 'Llena formularios totalmente sin conexión',
    body: 'Abre el formulario una vez y seguirá funcionando sin Wi-Fi ni datos móviles. Las personas responden con normalidad, incluso en sótanos, lugares remotos y zonas sin cobertura.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;background:#fff;'><span style='width:24px;height:24px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M1 1l22 22'/><path d='M16.7 13.3a5 5 0 0 0-7.4 0'/><path d='M5 9.5a11 11 0 0 1 4-2.4'/><path d='M19.6 9.5A11 11 0 0 0 13 6.4'/><path d='M12 20h.01'/></svg></span><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.1;'>Sin conexión: se sigue recopilando</span></div>",
    icon: null,
  },
  {
    id: 631,
    tag: 'Sincronización automática',
    tagColor: 'green',
    title: 'Se sincroniza en el momento en que vuelves a conectarte',
    body: 'En cuanto el dispositivo encuentra una conexión, cada respuesta en cola se sube automáticamente. Sin exportar a mano y sin acordarte de pulsar un botón.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;background:#fff;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2'><path d='M21 12a9 9 0 0 0-9-9 9 9 0 0 0-6.7 3'/><path d='M3 12a9 9 0 0 0 9 9 9 9 0 0 0 6.7-3'/><path d='M21 3v5h-5'/><path d='M3 21v-5h5'/></svg></span><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.1;'>3 respuestas sincronizadas</span></div>",
    icon: null,
  },
  {
    id: 632,
    tag: 'Sin pérdidas',
    tagColor: 'blue',
    title: 'Cada envío queda a salvo',
    body: 'Las respuestas se guardan de forma segura en el dispositivo hasta que se sincronizan. Aunque cierres la app o se acabe la batería, tus datos siguen ahí, esperando para subirse.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:14px;height:14px;border-radius:4px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='3'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-weight:600;'>Guardado en el dispositivo</span><span style='margin-left:auto;color:#697586;'>3 envíos</span></div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:3px 8px;'>Cifrado y seguro</span></div></div>",
    icon: null,
  },
]
const c4_title = [
  {
    id: 4807,
    text: 'De la zona sin cobertura al panel ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4808,
    text: 'sin perder un solo envío',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_rows = [
  {
    id: 95,
    kicker: null,
    title: 'Las personas llenan el formulario sin internet',
    body: 'Instala el formulario como app o ábrelo una vez con conexión y llévalo a donde quieras. Las personas responden igual que en línea: el formulario se comporta igual sin señal.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);overflow:hidden;'><div style='display:flex;align-items:center;gap:7px;padding:10px 13px;background:#fffaeb;border-bottom:1px solid #fde7b0;'><span style='width:6px;height:6px;border-radius:50%;background:#f79009;flex-shrink:0;'></span><span style='font-size:10px;font-weight:700;color:#b54708;line-height:1;'>Sin conexión</span></div><div style='padding:14px;display:flex;flex-direction:column;gap:10px;text-align:left;'><div><div style='font-size:10px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Nombre del inspector</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 10px;font-size:11.5px;line-height:1.1;color:#101828;'>Priya Sharma</div></div><div><div style='font-size:10px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Estado general</div><div style='border:1px solid #6434d0;background:#fbfaff;border-radius:8px;padding:8px 10px;font-size:11.5px;line-height:1.1;color:#101828;'>Bueno</div></div></div></div>",
  },
  {
    id: 96,
    kicker: null,
    title: 'Cada respuesta se guarda en el dispositivo y queda en cola',
    body: 'A medida que las personas envían sus respuestas, se guardan de forma segura en el dispositivo y se ponen en fila para subirse. La cola crece durante el día, sin necesidad de red y sin perder nada.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:9px 11px;background:#fff;'><span style='width:22px;height:22px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 6v6l4 2'/><circle cx='12' cy='12' r='9'/></svg></span><span style='font-size:11px;font-weight:600;color:#101828;line-height:1.1;'>Envío guardado</span><span style='margin-left:auto;font-size:9px;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;line-height:1;'>En cola</span></div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:9px 11px;background:#fff;'><span style='width:22px;height:22px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 6v6l4 2'/><circle cx='12' cy='12' r='9'/></svg></span><span style='font-size:11px;font-weight:600;color:#101828;line-height:1.1;'>Envío guardado</span><span style='margin-left:auto;font-size:9px;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;line-height:1;'>En cola</span></div><div style='font-size:10px;color:#697586;line-height:1.3;padding-left:2px;'>2 envíos esperando sincronizarse</div></div>",
  },
  {
    id: 97,
    kicker: null,
    title: 'Todo se sube automáticamente cuando vuelves a tener conexión',
    body: 'Al volver a tener cobertura, la cola se vacía sola y cada respuesta llega a tu panel de Formester, lista para revisar, exportar o enviar a tu flujo de trabajo.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);overflow:hidden;'><div style='display:flex;align-items:center;gap:7px;padding:10px 13px;background:#ecfdf3;border-bottom:1px solid #c7e9d3;'><span style='width:6px;height:6px;border-radius:50%;background:#12b76a;flex-shrink:0;'></span><span style='font-size:10px;font-weight:700;color:#027a48;line-height:1;'>De nuevo en línea: sincronizado</span></div><div style='padding:14px;display:flex;flex-direction:column;gap:9px;text-align:left;'><div style='display:flex;align-items:center;gap:9px;'><span style='width:22px;height:22px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-size:11.5px;font-weight:600;color:#101828;line-height:1.1;'>3 respuestas sincronizadas</span></div><div style='font-size:10px;color:#697586;line-height:1.3;'>Todos los envíos de campo ya están en tu panel.</div></div></div>",
  },
]
const c5_title = [
  {
    id: 4809,
    text: 'Pensados para trabajar ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4812,
    text: 'fuera de la red',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_cards = [
  {
    id: 627,
    tag: 'Encuestas de campo',
    tagColor: 'violet',
    title: 'Encuestas en el campo',
    body: 'Haz encuestas puerta a puerta, agrícolas o de investigación en zonas remotas. Recopila cada respuesta en el dispositivo y sincroniza todo el lote cuando vuelvas a tener cobertura.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M9 11l3 3 8-8'/><path d='M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9'/></svg></span><div style='font-size:11px;line-height:1.3;color:#475467;'>48 encuestas recopiladas <span style='font-weight:700;color:#101828;'>sin conexión</span></div></div>",
    icon: null,
  },
  {
    id: 628,
    tag: 'Eventos',
    tagColor: 'green',
    title: 'Eventos con Wi-Fi inestable',
    body: 'Recopila registros, escaneos de leads y opiniones en congresos y recintos donde la red se satura con la multitud, sin perder ni un registro.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='border:1px solid #6434d0;background:#fbfaff;border-radius:8px;padding:7px 10px;font-size:11px;line-height:1.1;color:#101828;'>Lead del stand: capturado</div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;'>En cola · se sincroniza después</span></div></div>",
    icon: null,
  },
  {
    id: 629,
    tag: 'Inspecciones',
    tagColor: 'blue',
    title: 'Inspecciones remotas',
    body: 'Documenta visitas a obra, revisiones de seguridad y auditorías de activos en lugares sin cobertura. Las fotos y las respuestas quedan a salvo en el dispositivo hasta que se suben.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>Lista de verificación</span><span style='margin-left:auto;color:#697586;'>12 / 12 listos</span></div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>Guardado en el dispositivo</span></div></div>",
    link: lp('/inspection-form-builder/'),
    linkText: 'Crear un formulario de inspección',
    icon: null,
  },
]
const c6_heading = [
  {
    id: 4813,
    text: 'Los equipos confían en Formester para no perder ninguna respuesta',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_testimonials = [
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
      'Llevaba mucho tiempo buscando un producto para enviar boletines y encuestas a mi base de datos. Probé muchos programas distintos y a muchos les encontré difíciles de usar y lentos de aprender. Pero Formester fue muy fácil de configurar y su uso es muy fluido. ¡Lo recomiendo mucho!',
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
      'El generador de formularios con IA de Formester cambió lo rápido que creamos formularios. El creador de arrastrar y soltar junto con las plantillas generadas con IA me permite montar una encuesta o una votación en minutos, no en horas. La lógica condicional, la carga de archivos y las integraciones sin fricción lo hacen muy versátil, y las opciones de personalización permiten que cada formulario encaje con nuestra marca. Su equipo de soporte también es excepcional. Es la única herramienta de formularios y encuestas que recomendamos.',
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
      'Uso Formester para crear mis formularios y me ha impresionado por completo. La plataforma está llena de funciones… Lo que realmente los distingue es su excelente atención al cliente (suelen responder en menos de 10 minutos). El precio también es muy razonable… ¡Muy recomendado!\n',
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
      'Formester es una de las mejores herramientas de encuestas subestimadas que existen… Es muy personalizable… Su soporte es genial… Se lo recomiendo a cualquiera que busque una alternativa a los creadores de formularios de siempre.',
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
const c7_title = [
  {
    id: 4811,
    text: 'Preguntas frecuentes sobre formularios sin conexión',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2394,
    header: '¿Cómo funcionan los formularios sin conexión en Formester?',
    body: 'Cuando no hay internet, el formulario sigue funcionando y guarda cada respuesta en el dispositivo. En cuanto vuelves a tener conexión, cada envío guardado se sincroniza automáticamente con tu cuenta de Formester, sin subir nada a mano.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2395,
    header: '¿Puedo usar formularios sin conexión en celulares y tablets?',
    body: 'Sí. El creador de formularios sin conexión de Formester funciona en Android, iOS, tablets y laptops. Incluso puedes instalar el formulario como app, para que se abra y recopile datos en cualquier lugar, con o sin conexión.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2396,
    header: '¿Se guardarán mis datos si el dispositivo se apaga?',
    body: 'Sí. Cada envío se guarda localmente en el dispositivo y queda a salvo hasta que se sincroniza en línea, así que una batería agotada o una app cerrada nunca te cuestan una respuesta.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2397,
    header: '¿Los formularios sin conexión se sincronizan solos cuando hay internet?',
    body: 'Sí. En cuanto el dispositivo vuelve a conectarse, todas las respuestas en cola se suben solas. No tienes que acordarte de pulsar nada: los envíos simplemente aparecen en tu panel.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2398,
    header: '¿Qué sectores se benefician más de los formularios sin conexión?',
    body: 'Cualquier equipo que recopile datos lejos de una señal confiable: servicio en campo y construcción, salud y visitas a domicilio, educación, eventos y comercio minorista. Los formularios sin conexión mantienen la recopilación de datos en lugares remotos y zonas con poca red.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2399,
    header: '¿Hace falta programar para crear formularios sin conexión?',
    body: 'No. Crea tu formulario con el creador de arrastrar y soltar de Formester, activa el modo sin conexión en los ajustes avanzados del formulario y compártelo, sin configuración técnica ni código.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1580,
    link: 'https://app.formester.com/users/sign_up?locale=es',
    text: 'Empezar gratis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1581,
    link: lp('/pricing/'),
    text: 'Ver precios',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const PAGE_URL = 'https://formester.com/es/formularios-sin-conexion/'
const TITLE = 'Formularios sin conexión: recopila respuestas sin internet'
const DESCRIPTION =
  'Formularios sin conexión: recopila respuestas sin internet y sincronízalas al volver la conexión. Ideal para encuestas de campo, eventos e inspecciones.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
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
    {
      hid: 'keywords',
      name: 'keywords',
      content: 'formularios sin conexión, formularios offline, recopilar datos sin internet, formulario sin internet',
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
        name: '¿Cómo funcionan los formularios sin conexión en Formester?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Cuando no hay internet, el formulario sigue funcionando y guarda cada respuesta en el dispositivo. En cuanto vuelves a tener conexión, cada envío guardado se sincroniza automáticamente con tu cuenta de Formester, sin subir nada a mano.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Puedo usar formularios sin conexión en celulares y tablets?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. El creador de formularios sin conexión de Formester funciona en Android, iOS, tablets y laptops. Incluso puedes instalar el formulario como app, para que se abra y recopile datos en cualquier lugar, con o sin conexión.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Se guardarán mis datos si el dispositivo se apaga?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. Cada envío se guarda localmente en el dispositivo y queda a salvo hasta que se sincroniza en línea, así que una batería agotada o una app cerrada nunca te cuestan una respuesta.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Los formularios sin conexión se sincronizan solos cuando hay internet?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sí. En cuanto el dispositivo vuelve a conectarse, todas las respuestas en cola se suben solas. No tienes que acordarte de pulsar nada: los envíos simplemente aparecen en tu panel.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Qué sectores se benefician más de los formularios sin conexión?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Cualquier equipo que recopile datos lejos de una señal confiable: servicio en campo y construcción, salud y visitas a domicilio, educación, eventos y comercio minorista. Los formularios sin conexión mantienen la recopilación de datos en lugares remotos y zonas con poca red.',
          '@type': 'Answer',
        },
      },
      {
        name: '¿Hace falta programar para crear formularios sin conexión?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'No. Crea tu formulario con el creador de arrastrar y soltar de Formester, activa el modo sin conexión en los ajustes avanzados del formulario y compártelo, sin configuración técnica ni código.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
