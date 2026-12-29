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
      :label="`Mais de ${TEAM_COUNT} equipes no mundo todo confiam no Formester`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <StatsBanner
      variant="band"
      eyebrow="Por que importa"
      heading="Quando o sinal cai, a coleta de dados continua"
      :stats="c2_stats"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Como funciona"
      description="O formulário offline funciona inteiramente no dispositivo. Assim, a falta de conexão nunca impede uma pessoa de responder nem faz você perder um envio."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <AlternatingRows eyebrow="Do offline ao online" :title="c4_title" :rows="c4_rows" class="page-component-item" />

    <CardGrid
      eyebrow="Onde as equipes usam"
      description="Em qualquer lugar com conexão instável, o formulário offline permite que sua equipe continue coletando dados limpos e completos."
      columns="3"
      :title="c5_title"
      :cards="c5_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      note="Os depoimentos foram traduzidos do inglês."
      :heading="c6_heading"
      :testimonials="c6_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Comece grátis"
      heading="Continue coletando dados, com ou sem conexão"
      description="Crie um formulário, ative o modo offline e deixe sua equipe registrar respostas em qualquer lugar. Cada envio sincroniza assim que a pessoa volta a ficar online."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
const lp = useLocalePath()
import { TEAM_COUNT } from '@/constants/userCount.pt'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_description =
  'Leve seu formulário offline para o campo e continue coletando dados sem nenhum sinal. O Formester salva cada resposta no dispositivo e sincroniza automaticamente assim que a conexão volta, então nada se perde.'
const c0_mockupHtml =
  "\u003Cstyle>.of-badge{display:inline-flex;align-items:center;gap:5px;font-size:9.5px;font-weight:700;border-radius:999px;padding:4px 9px;line-height:1;white-space:nowrap;}.of-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0;}.of-state-off{animation:ofOff 7s ease-in-out infinite;}.of-state-sync{animation:ofSync 7s ease-in-out infinite;}.of-queue-row{display:flex;align-items:center;gap:9px;padding:9px 11px;border:1px solid #eaecf0;border-radius:9px;background:#fff;}.of-qmeta{display:flex;flex-direction:column;gap:2px;min-width:0;}.of-qname{font-size:11.5px;font-weight:600;color:#101828;line-height:1.1;}.of-qsub{font-size:9.5px;color:#697586;line-height:1.1;}.of-qtag{margin-left:auto;font-size:9px;font-weight:700;border-radius:999px;padding:3px 8px;line-height:1;white-space:nowrap;}.of-q-pend{color:#b54708;background:#fffaeb;animation:ofPend 7s ease-in-out infinite;}.of-q-done{color:#027a48;background:#ecfdf3;opacity:0;animation:ofDone 7s ease-in-out infinite;}.of-bar{position:absolute;inset:0;border-radius:inherit;}@keyframes ofOff{0%,40%{opacity:1;}52%,100%{opacity:0;position:absolute;}}@keyframes ofSync{0%,40%{opacity:0;}52%,100%{opacity:1;}}@keyframes ofPend{0%,46%{opacity:1;}58%,100%{opacity:0;}}@keyframes ofDone{0%,46%{opacity:0;}58%,100%{opacity:1;}}@media (prefers-reduced-motion:reduce){.of-state-off,.of-q-pend{animation:none!important;opacity:1!important;}.of-state-sync,.of-q-done{animation:none!important;opacity:0!important;}}\u003C/style><div style='max-width:430px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;line-height:1.1;'>Inspeção de obra · app de campo</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:11px;text-align:left;'><div style='display:grid;'><span class='of-badge of-state-off' style='grid-area:1/1;color:#b54708;background:#fffaeb;'><span class='of-dot' style='background:#f79009;'></span>Offline: salvando no dispositivo</span><span class='of-badge of-state-sync' style='grid-area:1/1;color:#027a48;background:#ecfdf3;'><span class='of-dot' style='background:#12b76a;'></span>De volta online: 3 respostas sincronizadas</span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S1</span><div class='of-qmeta'><span class='of-qname'>Local A: tabuleiro da ponte</span><span class='of-qsub'>Salvo às 09:14</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>Na fila</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Sincronizado</span></span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#7c4ce0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S2</span><div class='of-qmeta'><span class='of-qname'>Local B: drenagem</span><span class='of-qsub'>Salvo às 09:31</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>Na fila</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Sincronizado</span></span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#9a73ea;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S3</span><div class='of-qmeta'><span class='of-qname'>Local C: sinalização</span><span class='of-qsub'>Salvo às 10:02</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>Na fila</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Sincronizado</span></span></div></div></div>"
const c0_title = [
  {
    id: 4815,
    text: 'Formulário offline: colete respostas ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4814,
    text: 'mesmo sem internet',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1583,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1582,
    link: 'https://youtu.be/R1TDRabLWHM',
    text: 'Ver demonstração',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 92,
  text: 'Formulário offline',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_stats = [
  {
    id: 95,
    value: 'Zero',
    label: 'de internet necessária para preencher o formulário',
  },
  {
    id: 96,
    value: 'Auto',
    label: 'sincroniza assim que você reconecta',
  },
  {
    id: 97,
    value: 'Nada',
    label: 'se perde: cada envio fica salvo no dispositivo',
  },
]
const c3_title = [
  {
    id: 4810,
    text: 'Feito para continuar funcionando ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4806,
    text: 'onde você estiver',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 630,
    tag: 'Funciona sem sinal',
    tagColor: 'violet',
    title: 'Preencha formulários totalmente offline',
    body: 'Abra o formulário uma vez e ele continua funcionando sem Wi-Fi nem dados móveis. As pessoas respondem normalmente, até em porões, locais remotos e áreas sem cobertura.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;background:#fff;'><span style='width:24px;height:24px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M1 1l22 22'/><path d='M16.7 13.3a5 5 0 0 0-7.4 0'/><path d='M5 9.5a11 11 0 0 1 4-2.4'/><path d='M19.6 9.5A11 11 0 0 0 13 6.4'/><path d='M12 20h.01'/></svg></span><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.1;'>Sem conexão: continua coletando</span></div>",
    icon: null,
  },
  {
    id: 631,
    tag: 'Sincronização automática',
    tagColor: 'green',
    title: 'Sincroniza no segundo em que você reconecta',
    body: 'Assim que o dispositivo encontra uma conexão, todas as respostas na fila são enviadas automaticamente. Sem exportar manualmente, sem precisar lembrar de apertar um botão.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;background:#fff;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2'><path d='M21 12a9 9 0 0 0-9-9 9 9 0 0 0-6.7 3'/><path d='M3 12a9 9 0 0 0 9 9 9 9 0 0 0 6.7-3'/><path d='M21 3v5h-5'/><path d='M3 21v-5h5'/></svg></span><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.1;'>3 respostas sincronizadas</span></div>",
    icon: null,
  },
  {
    id: 632,
    tag: 'Nada se perde',
    tagColor: 'blue',
    title: 'Cada envio fica seguro',
    body: 'As respostas ficam guardadas com segurança no dispositivo até sincronizarem. Mesmo que você feche o app ou a bateria acabe, seus dados continuam lá, esperando para serem enviados.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:14px;height:14px;border-radius:4px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='3'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-weight:600;'>Salvo no dispositivo</span><span style='margin-left:auto;color:#697586;'>3 envios</span></div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:3px 8px;'>Criptografado e seguro</span></div></div>",
    icon: null,
  },
]
const c4_title = [
  {
    id: 4807,
    text: 'Da área sem sinal ao painel ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4808,
    text: 'sem perder nenhum envio',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_rows = [
  {
    id: 95,
    kicker: null,
    title: 'As pessoas preenchem o formulário sem internet',
    body: 'Instale o formulário como app ou abra-o uma vez com conexão e leve-o para qualquer lugar. As pessoas respondem exatamente como fariam online: o formulário se comporta do mesmo jeito sem nenhum sinal.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);overflow:hidden;'><div style='display:flex;align-items:center;gap:7px;padding:10px 13px;background:#fffaeb;border-bottom:1px solid #fde7b0;'><span style='width:6px;height:6px;border-radius:50%;background:#f79009;flex-shrink:0;'></span><span style='font-size:10px;font-weight:700;color:#b54708;line-height:1;'>Offline: sem conexão</span></div><div style='padding:14px;display:flex;flex-direction:column;gap:10px;text-align:left;'><div><div style='font-size:10px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Nome do inspetor</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 10px;font-size:11.5px;line-height:1.1;color:#101828;'>Priya Sharma</div></div><div><div style='font-size:10px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Estado de conservação</div><div style='border:1px solid #6434d0;background:#fbfaff;border-radius:8px;padding:8px 10px;font-size:11.5px;line-height:1.1;color:#101828;'>Bom</div></div></div></div>",
  },
  {
    id: 96,
    kicker: null,
    title: 'Cada resposta é salva no dispositivo e entra na fila',
    body: 'Conforme as pessoas enviam, os envios são guardados com segurança no dispositivo e ficam na fila para upload. A fila cresce ao longo do dia, sem precisar de rede e sem perder nada.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:9px 11px;background:#fff;'><span style='width:22px;height:22px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 6v6l4 2'/><circle cx='12' cy='12' r='9'/></svg></span><span style='font-size:11px;font-weight:600;color:#101828;line-height:1.1;'>Envio salvo</span><span style='margin-left:auto;font-size:9px;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;line-height:1;'>Na fila</span></div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:9px 11px;background:#fff;'><span style='width:22px;height:22px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 6v6l4 2'/><circle cx='12' cy='12' r='9'/></svg></span><span style='font-size:11px;font-weight:600;color:#101828;line-height:1.1;'>Envio salvo</span><span style='margin-left:auto;font-size:9px;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;line-height:1;'>Na fila</span></div><div style='font-size:10px;color:#697586;line-height:1.3;padding-left:2px;'>2 envios aguardando sincronização</div></div>",
  },
  {
    id: 97,
    kicker: null,
    title: 'Tudo é enviado automaticamente quando você volta a ficar online',
    body: 'Ao voltar para uma área com cobertura, a fila se esvazia sozinha e cada resposta chega ao seu painel do Formester, pronta para revisar, exportar ou encaminhar para o seu fluxo de trabalho.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);overflow:hidden;'><div style='display:flex;align-items:center;gap:7px;padding:10px 13px;background:#ecfdf3;border-bottom:1px solid #c7e9d3;'><span style='width:6px;height:6px;border-radius:50%;background:#12b76a;flex-shrink:0;'></span><span style='font-size:10px;font-weight:700;color:#027a48;line-height:1;'>De volta online: sincronizado</span></div><div style='padding:14px;display:flex;flex-direction:column;gap:9px;text-align:left;'><div style='display:flex;align-items:center;gap:9px;'><span style='width:22px;height:22px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-size:11.5px;font-weight:600;color:#101828;line-height:1.1;'>3 respostas sincronizadas</span></div><div style='font-size:10px;color:#697586;line-height:1.3;'>Todos os envios de campo já estão no seu painel.</div></div></div>",
  },
]
const c5_title = [
  {
    id: 4809,
    text: 'Feito para o trabalho que acontece ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4812,
    text: 'fora da rede',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_cards = [
  {
    id: 627,
    tag: 'Pesquisas de campo',
    tagColor: 'violet',
    title: 'Pesquisas em campo',
    body: 'Faça pesquisas porta a porta, agrícolas ou acadêmicas em áreas remotas. Colete todas as respostas no dispositivo e sincronize o lote inteiro quando voltar a ter cobertura.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M9 11l3 3 8-8'/><path d='M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9'/></svg></span><div style='font-size:11px;line-height:1.3;color:#475467;'>48 pesquisas coletadas <span style='font-weight:700;color:#101828;'>offline</span></div></div>",
    icon: null,
  },
  {
    id: 628,
    tag: 'Eventos',
    tagColor: 'green',
    title: 'Eventos com Wi-Fi instável',
    body: 'Registre inscrições, leitura de contatos e feedback em congressos e locais onde a rede não aguenta a multidão, sem perder nenhuma inscrição.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='border:1px solid #6434d0;background:#fbfaff;border-radius:8px;padding:7px 10px;font-size:11px;line-height:1.1;color:#101828;'>Contato no estande: registrado</div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;'>Na fila · sincroniza depois</span></div></div>",
    icon: null,
  },
  {
    id: 629,
    tag: 'Inspeções',
    tagColor: 'blue',
    title: 'Inspeções em locais remotos',
    body: 'Documente visitas técnicas, verificações de segurança e auditorias de ativos em locais sem cobertura. Fotos e respostas ficam seguras no dispositivo até serem enviadas.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>Checklist</span><span style='margin-left:auto;color:#697586;'>12 / 12 concluídos</span></div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>Salvo no dispositivo</span></div></div>",
    link: lp('/inspection-form-builder/'),
    linkText: 'Criar um formulário de inspeção',
    icon: null,
  },
]
const c6_heading = [
  {
    id: 4813,
    text: 'Equipes confiam no Formester para registrar cada resposta',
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
      'Estou migrando meus formulários do Paperform, onde sou usuária há mais de 4 anos. Estou adorando o software até agora! Já substituí os formulários incorporados e pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester',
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
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamada de trabalhos, cadastro de leads, feedback e pesquisas, e não tem como ser mais simples.',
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
      'O Formester é simples o bastante para quem não é desenvolvedor e sofisticado o bastante para quem é. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para tirar dúvidas, o que não acontece todo dia.',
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
      'Procurei por muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software e achei muitos deles difíceis de usar e lentos para aprender. Mas o Formester foi superfácil de configurar, e a usabilidade é impecável! Recomendo muito!',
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
    comment: 'Gosto muito do Formester. É limpo, direto e faz muito bem o que se propõe a fazer.',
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
      'O gerador de formulários com IA do Formester mudou a rapidez com que criamos formulários. O editor de arrastar e soltar, junto com os modelos gerados por IA, me permite montar uma pesquisa ou enquete em minutos, não em horas. Lógica condicional, upload de arquivos e integrações sem atrito tornam a ferramenta muito versátil, e as opções de personalização deixam cada formulário com a nossa identidade visual. O suporte também é excepcional. É a única ferramenta de formulários e pesquisas que recomendamos',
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
      'Uso o Formester para criar meus formulários e fiquei muito impressionado. A plataforma é rica em recursos… O que realmente os diferencia é o atendimento excepcional (respostas geralmente em até 10 minutos). O preço também é bem razoável… Recomendo muito!\n',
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
      'O Formester é uma das melhores ferramentas de pesquisa subestimadas que existem… É extremamente personalizável… O suporte é ótimo… Recomendo a qualquer pessoa que procure uma alternativa aos criadores de formulários de sempre.',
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
    text: 'Perguntas frequentes sobre formulário offline',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2394,
    header: 'Como funciona o formulário offline no Formester?',
    body: 'Quando não há internet, o formulário continua funcionando e salva cada resposta no dispositivo. Assim que você volta a ficar online, todos os envios salvos são sincronizados automaticamente com a sua conta do Formester, sem upload manual.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2395,
    header: 'Posso usar formulários offline em celulares e tablets?',
    body: 'Sim. O criador de formulários offline do Formester funciona em Android, iOS, tablets e notebooks. Você pode até instalar o formulário como app, para abri-lo e coletar dados em qualquer lugar, com ou sem conexão.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2396,
    header: 'Meus dados serão salvos se o dispositivo desligar?',
    body: 'Sim. Cada envio é guardado localmente no dispositivo e fica seguro até ser sincronizado online. Por isso, uma bateria descarregada ou um app fechado nunca faz você perder um envio.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2397,
    header: 'O formulário offline sincroniza automaticamente quando há internet?',
    body: 'Sim. Assim que o dispositivo reconecta, todas as respostas na fila são enviadas sozinhas. Você não precisa lembrar de apertar nada: os envios simplesmente aparecem no seu painel.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2398,
    header: 'Quais setores mais se beneficiam do formulário offline?',
    body: 'Qualquer equipe que coleta dados longe de um sinal confiável: serviços de campo e construção, saúde e visitas domiciliares, educação, eventos e varejo. O formulário offline mantém a coleta de dados em locais remotos e áreas com pouca cobertura.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2399,
    header: 'É preciso saber programar para criar um formulário offline?',
    body: 'Não. Crie seu formulário com o editor de arrastar e soltar do Formester, ative o modo offline nas configurações avançadas do formulário e compartilhe. Não é preciso configuração técnica nem código.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1580,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1581,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Formulário offline: colete respostas sem internet',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/pt/formulario-offline/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:34.579Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Crie um formulário offline e colete respostas sem internet. Os envios ficam salvos no dispositivo e sincronizam sozinhos quando você volta a ficar online.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formulário offline: colete respostas sem internet',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/pt/formulario-offline/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formulário offline: colete respostas sem internet',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Crie um formulário offline e colete respostas sem internet. Os envios ficam salvos no dispositivo e sincronizam sozinhos quando você volta a ficar online.',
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
      content: 'https://formester.com/pt/formulario-offline/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formulário offline: colete respostas sem internet',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Crie um formulário offline e colete respostas sem internet. Os envios ficam salvos no dispositivo e sincronizam sozinhos quando você volta a ficar online.',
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
      content: ['formulário offline', 'formulário sem internet', 'coletar dados offline'],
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
        name: 'Como funciona o formulário offline no Formester?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Quando não há internet, o formulário continua funcionando e salva cada resposta no dispositivo. Assim que você volta a ficar online, todos os envios salvos são sincronizados automaticamente com a sua conta do Formester, sem upload manual.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Posso usar formulários offline em celulares e tablets?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. O criador de formulários offline do Formester funciona em Android, iOS, tablets e notebooks. Você pode até instalar o formulário como app, para abri-lo e coletar dados em qualquer lugar, com ou sem conexão.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Meus dados serão salvos se o dispositivo desligar?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Cada envio é guardado localmente no dispositivo e fica seguro até ser sincronizado online. Por isso, uma bateria descarregada ou um app fechado nunca faz você perder um envio.',
          '@type': 'Answer',
        },
      },
      {
        name: 'O formulário offline sincroniza automaticamente quando há internet?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Assim que o dispositivo reconecta, todas as respostas na fila são enviadas sozinhas. Você não precisa lembrar de apertar nada: os envios simplesmente aparecem no seu painel.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Quais setores mais se beneficiam do formulário offline?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Qualquer equipe que coleta dados longe de um sinal confiável: serviços de campo e construção, saúde e visitas domiciliares, educação, eventos e varejo. O formulário offline mantém a coleta de dados em locais remotos e áreas com pouca cobertura.',
          '@type': 'Answer',
        },
      },
      {
        name: 'É preciso saber programar para criar um formulário offline?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Não. Crie seu formulário com o editor de arrastar e soltar do Formester, ative o modo offline nas configurações avançadas do formulário e compartilhe. Não é preciso configuração técnica nem código.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
