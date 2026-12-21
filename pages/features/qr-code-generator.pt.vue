<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="Gere QR codes para seus formulários, grátis para começar"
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
      :label="`Mais de ${TEAM_COUNT} equipes, criadores e organizadores de eventos confiam em nós`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="O que você recebe"
      :description="c2_description"
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Como funciona"
      heading="Gere o QR code do seu formulário em quatro passos"
      description="Crie o formulário, gere o QR code, personalize e compartilhe. As pessoas escaneiam para abrir o formulário, e cada resposta chega direto ao Formester."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Onde funciona melhor"
      description="Um QR code encontra as pessoas no mundo físico, em um cartaz, em uma mesa ou em uma embalagem, e abre seu formulário no aparelho que já está na mão delas."
      columns="2"
      :title="c4_title"
      :cards="c4_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      note="Os depoimentos foram traduzidos do inglês."
      :heading="c5_heading"
      :testimonials="c5_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Grátis para começar"
      heading="Compartilhe seu formulário com um scan"
      :description="c7_description"
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Com o gerador de QR code, crie um código para qualquer formulário, pesquisa ou página de RSVP do Formester. Personalize estilo, cor e formato, baixe e coloque em cartazes, panfletos ou embalagens. As pessoas escaneiam com o celular e o formulário abre na hora, sem digitar link.'
const c0_mockupHtml =
  "\u003Cstyle>@keyframes qr-scan{0%,8%{top:6%;opacity:0}14%{opacity:1}50%{top:88%;opacity:1}56%{opacity:0}100%{top:88%;opacity:0}}@keyframes qr-phone{0%,52%{opacity:0;transform:translateY(10px) scale(.97)}66%,100%{opacity:1;transform:translateY(0) scale(1)}}@keyframes qr-beam{0%,52%{opacity:0}66%,100%{opacity:1}}@keyframes qr-blank{0%,60%{opacity:1}70%,100%{opacity:0}}.qr-line{animation:qr-scan 5.5s ease-in-out infinite}.qr-phoneform{animation:qr-phone 5.5s ease-in-out infinite}.qr-beam{animation:qr-beam 5.5s ease-in-out infinite}.qr-blank{animation:qr-blank 5.5s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.qr-line{animation:none;opacity:0}.qr-phoneform{animation:none;opacity:1;transform:none}.qr-beam{animation:none;opacity:1}.qr-blank{animation:none;opacity:0}}\u003C/style><div style='display:grid;grid-template-columns:auto auto auto;gap:14px;align-items:center;justify-content:center;max-width:560px;margin:0 auto;'><div style='background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.14),0 8px 24px rgba(15,14,26,.06);padding:16px;'><div style='font-size:9px;line-height:1;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#6434d0;margin-bottom:10px;text-align:center;'>Escaneie para abrir</div><div style='position:relative;width:140px;height:140px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;'><div style='position:absolute;inset:9px;'><svg viewBox='0 0 21 21' width='100%' height='100%' shape-rendering='crispEdges' style='display:block;'><rect x='0' y='0' width='1' height='1' fill='#101828'/><rect x='1' y='0' width='1' height='1' fill='#101828'/><rect x='2' y='0' width='1' height='1' fill='#101828'/><rect x='3' y='0' width='1' height='1' fill='#101828'/><rect x='4' y='0' width='1' height='1' fill='#101828'/><rect x='5' y='0' width='1' height='1' fill='#101828'/><rect x='6' y='0' width='1' height='1' fill='#101828'/><rect x='11' y='0' width='1' height='1' fill='#6434d0'/><rect x='12' y='0' width='1' height='1' fill='#101828'/><rect x='14' y='0' width='1' height='1' fill='#101828'/><rect x='15' y='0' width='1' height='1' fill='#101828'/><rect x='16' y='0' width='1' height='1' fill='#101828'/><rect x='17' y='0' width='1' height='1' fill='#101828'/><rect x='18' y='0' width='1' height='1' fill='#101828'/><rect x='19' y='0' width='1' height='1' fill='#101828'/><rect x='20' y='0' width='1' height='1' fill='#101828'/><rect x='0' y='1' width='1' height='1' fill='#101828'/><rect x='6' y='1' width='1' height='1' fill='#101828'/><rect x='10' y='1' width='1' height='1' fill='#6434d0'/><rect x='14' y='1' width='1' height='1' fill='#101828'/><rect x='20' y='1' width='1' height='1' fill='#101828'/><rect x='0' y='2' width='1' height='1' fill='#101828'/><rect x='2' y='2' width='1' height='1' fill='#101828'/><rect x='3' y='2' width='1' height='1' fill='#101828'/><rect x='4' y='2' width='1' height='1' fill='#101828'/><rect x='6' y='2' width='1' height='1' fill='#101828'/><rect x='8' y='2' width='1' height='1' fill='#101828'/><rect x='9' y='2' width='1' height='1' fill='#6434d0'/><rect x='14' y='2' width='1' height='1' fill='#101828'/><rect x='16' y='2' width='1' height='1' fill='#101828'/><rect x='17' y='2' width='1' height='1' fill='#101828'/><rect x='18' y='2' width='1' height='1' fill='#101828'/><rect x='20' y='2' width='1' height='1' fill='#101828'/><rect x='0' y='3' width='1' height='1' fill='#101828'/><rect x='2' y='3' width='1' height='1' fill='#101828'/><rect x='3' y='3' width='1' height='1' fill='#101828'/><rect x='4' y='3' width='1' height='1' fill='#101828'/><rect x='6' y='3' width='1' height='1' fill='#101828'/><rect x='11' y='3' width='1' height='1' fill='#101828'/><rect x='12' y='3' width='1' height='1' fill='#101828'/><rect x='14' y='3' width='1' height='1' fill='#101828'/><rect x='16' y='3' width='1' height='1' fill='#101828'/><rect x='17' y='3' width='1' height='1' fill='#101828'/><rect x='18' y='3' width='1' height='1' fill='#101828'/><rect x='20' y='3' width='1' height='1' fill='#101828'/><rect x='0' y='4' width='1' height='1' fill='#101828'/><rect x='2' y='4' width='1' height='1' fill='#101828'/><rect x='3' y='4' width='1' height='1' fill='#101828'/><rect x='4' y='4' width='1' height='1' fill='#101828'/><rect x='6' y='4' width='1' height='1' fill='#101828'/><rect x='8' y='4' width='1' height='1' fill='#101828'/><rect x='10' y='4' width='1' height='1' fill='#101828'/><rect x='11' y='4' width='1' height='1' fill='#101828'/><rect x='14' y='4' width='1' height='1' fill='#101828'/><rect x='16' y='4' width='1' height='1' fill='#101828'/><rect x='17' y='4' width='1' height='1' fill='#101828'/><rect x='18' y='4' width='1' height='1' fill='#101828'/><rect x='20' y='4' width='1' height='1' fill='#101828'/><rect x='0' y='5' width='1' height='1' fill='#101828'/><rect x='6' y='5' width='1' height='1' fill='#101828'/><rect x='8' y='5' width='1' height='1' fill='#101828'/><rect x='9' y='5' width='1' height='1' fill='#101828'/><rect x='10' y='5' width='1' height='1' fill='#101828'/><rect x='14' y='5' width='1' height='1' fill='#101828'/><rect x='20' y='5' width='1' height='1' fill='#101828'/><rect x='0' y='6' width='1' height='1' fill='#101828'/><rect x='1' y='6' width='1' height='1' fill='#101828'/><rect x='2' y='6' width='1' height='1' fill='#101828'/><rect x='3' y='6' width='1' height='1' fill='#101828'/><rect x='4' y='6' width='1' height='1' fill='#101828'/><rect x='5' y='6' width='1' height='1' fill='#101828'/><rect x='6' y='6' width='1' height='1' fill='#101828'/><rect x='8' y='6' width='1' height='1' fill='#101828'/><rect x='10' y='6' width='1' height='1' fill='#101828'/><rect x='12' y='6' width='1' height='1' fill='#101828'/><rect x='14' y='6' width='1' height='1' fill='#101828'/><rect x='15' y='6' width='1' height='1' fill='#101828'/><rect x='16' y='6' width='1' height='1' fill='#101828'/><rect x='17' y='6' width='1' height='1' fill='#101828'/><rect x='18' y='6' width='1' height='1' fill='#101828'/><rect x='19' y='6' width='1' height='1' fill='#101828'/><rect x='20' y='6' width='1' height='1' fill='#101828'/><rect x='10' y='7' width='1' height='1' fill='#101828'/><rect x='11' y='7' width='1' height='1' fill='#101828'/><rect x='12' y='7' width='1' height='1' fill='#101828'/><rect x='2' y='8' width='1' height='1' fill='#101828'/><rect x='3' y='8' width='1' height='1' fill='#6434d0'/><rect x='6' y='8' width='1' height='1' fill='#101828'/><rect x='8' y='8' width='1' height='1' fill='#101828'/><rect x='9' y='8' width='1' height='1' fill='#101828'/><rect x='13' y='8' width='1' height='1' fill='#101828'/><rect x='14' y='8' width='1' height='1' fill='#6434d0'/><rect x='15' y='8' width='1' height='1' fill='#101828'/><rect x='16' y='8' width='1' height='1' fill='#101828'/><rect x='19' y='8' width='1' height='1' fill='#101828'/><rect x='20' y='8' width='1' height='1' fill='#101828'/><rect x='1' y='9' width='1' height='1' fill='#101828'/><rect x='5' y='9' width='1' height='1' fill='#101828'/><rect x='7' y='9' width='1' height='1' fill='#101828'/><rect x='12' y='9' width='1' height='1' fill='#101828'/><rect x='13' y='9' width='1' height='1' fill='#6434d0'/><rect x='14' y='9' width='1' height='1' fill='#101828'/><rect x='17' y='9' width='1' height='1' fill='#101828'/><rect x='18' y='9' width='1' height='1' fill='#101828'/><rect x='19' y='9' width='1' height='1' fill='#101828'/><rect x='0' y='10' width='1' height='1' fill='#101828'/><rect x='4' y='10' width='1' height='1' fill='#101828'/><rect x='5' y='10' width='1' height='1' fill='#101828'/><rect x='6' y='10' width='1' height='1' fill='#101828'/><rect x='7' y='10' width='1' height='1' fill='#101828'/><rect x='11' y='10' width='1' height='1' fill='#101828'/><rect x='12' y='10' width='1' height='1' fill='#6434d0'/><rect x='16' y='10' width='1' height='1' fill='#101828'/><rect x='17' y='10' width='1' height='1' fill='#101828'/><rect x='18' y='10' width='1' height='1' fill='#101828'/><rect x='19' y='10' width='1' height='1' fill='#101828'/><rect x='0' y='11' width='1' height='1' fill='#6434d0'/><rect x='3' y='11' width='1' height='1' fill='#101828'/><rect x='4' y='11' width='1' height='1' fill='#101828'/><rect x='8' y='11' width='1' height='1' fill='#101828'/><rect x='9' y='11' width='1' height='1' fill='#101828'/><rect x='10' y='11' width='1' height='1' fill='#101828'/><rect x='15' y='11' width='1' height='1' fill='#101828'/><rect x='16' y='11' width='1' height='1' fill='#101828'/><rect x='19' y='11' width='1' height='1' fill='#101828'/><rect x='20' y='11' width='1' height='1' fill='#101828'/><rect x='1' y='12' width='1' height='1' fill='#101828'/><rect x='2' y='12' width='1' height='1' fill='#101828'/><rect x='3' y='12' width='1' height='1' fill='#101828'/><rect x='6' y='12' width='1' height='1' fill='#101828'/><rect x='7' y='12' width='1' height='1' fill='#101828'/><rect x='9' y='12' width='1' height='1' fill='#101828'/><rect x='11' y='12' width='1' height='1' fill='#101828'/><rect x='12' y='12' width='1' height='1' fill='#101828'/><rect x='13' y='12' width='1' height='1' fill='#101828'/><rect x='14' y='12' width='1' height='1' fill='#101828'/><rect x='18' y='12' width='1' height='1' fill='#101828'/><rect x='19' y='12' width='1' height='1' fill='#101828'/><rect x='20' y='12' width='1' height='1' fill='#101828'/><rect x='10' y='13' width='1' height='1' fill='#101828'/><rect x='11' y='13' width='1' height='1' fill='#101828'/><rect x='12' y='13' width='1' height='1' fill='#101828'/><rect x='13' y='13' width='1' height='1' fill='#101828'/><rect x='16' y='13' width='1' height='1' fill='#101828'/><rect x='17' y='13' width='1' height='1' fill='#101828'/><rect x='18' y='13' width='1' height='1' fill='#101828'/><rect x='0' y='14' width='1' height='1' fill='#101828'/><rect x='1' y='14' width='1' height='1' fill='#101828'/><rect x='2' y='14' width='1' height='1' fill='#101828'/><rect x='3' y='14' width='1' height='1' fill='#101828'/><rect x='4' y='14' width='1' height='1' fill='#101828'/><rect x='5' y='14' width='1' height='1' fill='#101828'/><rect x='6' y='14' width='1' height='1' fill='#101828'/><rect x='10' y='14' width='1' height='1' fill='#101828'/><rect x='11' y='14' width='1' height='1' fill='#101828'/><rect x='15' y='14' width='1' height='1' fill='#101828'/><rect x='16' y='14' width='1' height='1' fill='#101828'/><rect x='20' y='14' width='1' height='1' fill='#101828'/><rect x='0' y='15' width='1' height='1' fill='#101828'/><rect x='6' y='15' width='1' height='1' fill='#101828'/><rect x='8' y='15' width='1' height='1' fill='#101828'/><rect x='9' y='15' width='1' height='1' fill='#101828'/><rect x='13' y='15' width='1' height='1' fill='#101828'/><rect x='14' y='15' width='1' height='1' fill='#101828'/><rect x='15' y='15' width='1' height='1' fill='#101828'/><rect x='19' y='15' width='1' height='1' fill='#101828'/><rect x='0' y='16' width='1' height='1' fill='#101828'/><rect x='2' y='16' width='1' height='1' fill='#101828'/><rect x='3' y='16' width='1' height='1' fill='#101828'/><rect x='4' y='16' width='1' height='1' fill='#101828'/><rect x='6' y='16' width='1' height='1' fill='#101828'/><rect x='10' y='16' width='1' height='1' fill='#101828'/><rect x='11' y='16' width='1' height='1' fill='#101828'/><rect x='12' y='16' width='1' height='1' fill='#101828'/><rect x='17' y='16' width='1' height='1' fill='#6434d0'/><rect x='18' y='16' width='1' height='1' fill='#101828'/><rect x='19' y='16' width='1' height='1' fill='#101828'/><rect x='0' y='17' width='1' height='1' fill='#101828'/><rect x='2' y='17' width='1' height='1' fill='#101828'/><rect x='3' y='17' width='1' height='1' fill='#101828'/><rect x='4' y='17' width='1' height='1' fill='#101828'/><rect x='6' y='17' width='1' height='1' fill='#101828'/><rect x='9' y='17' width='1' height='1' fill='#101828'/><rect x='10' y='17' width='1' height='1' fill='#101828'/><rect x='12' y='17' width='1' height='1' fill='#101828'/><rect x='15' y='17' width='1' height='1' fill='#101828'/><rect x='16' y='17' width='1' height='1' fill='#6434d0'/><rect x='17' y='17' width='1' height='1' fill='#101828'/><rect x='20' y='17' width='1' height='1' fill='#101828'/><rect x='0' y='18' width='1' height='1' fill='#101828'/><rect x='2' y='18' width='1' height='1' fill='#101828'/><rect x='3' y='18' width='1' height='1' fill='#101828'/><rect x='4' y='18' width='1' height='1' fill='#101828'/><rect x='6' y='18' width='1' height='1' fill='#101828'/><rect x='8' y='18' width='1' height='1' fill='#101828'/><rect x='9' y='18' width='1' height='1' fill='#101828'/><rect x='12' y='18' width='1' height='1' fill='#101828'/><rect x='13' y='18' width='1' height='1' fill='#101828'/><rect x='14' y='18' width='1' height='1' fill='#101828'/><rect x='15' y='18' width='1' height='1' fill='#6434d0'/><rect x='19' y='18' width='1' height='1' fill='#101828'/><rect x='20' y='18' width='1' height='1' fill='#101828'/><rect x='0' y='19' width='1' height='1' fill='#101828'/><rect x='6' y='19' width='1' height='1' fill='#101828'/><rect x='11' y='19' width='1' height='1' fill='#101828'/><rect x='12' y='19' width='1' height='1' fill='#101828'/><rect x='13' y='19' width='1' height='1' fill='#101828'/><rect x='17' y='19' width='1' height='1' fill='#101828'/><rect x='18' y='19' width='1' height='1' fill='#101828'/><rect x='0' y='20' width='1' height='1' fill='#101828'/><rect x='1' y='20' width='1' height='1' fill='#101828'/><rect x='2' y='20' width='1' height='1' fill='#101828'/><rect x='3' y='20' width='1' height='1' fill='#101828'/><rect x='4' y='20' width='1' height='1' fill='#101828'/><rect x='5' y='20' width='1' height='1' fill='#101828'/><rect x='6' y='20' width='1' height='1' fill='#101828'/><rect x='8' y='20' width='1' height='1' fill='#101828'/><rect x='10' y='20' width='1' height='1' fill='#101828'/><rect x='11' y='20' width='1' height='1' fill='#101828'/><rect x='12' y='20' width='1' height='1' fill='#101828'/><rect x='15' y='20' width='1' height='1' fill='#101828'/><rect x='16' y='20' width='1' height='1' fill='#101828'/><rect x='17' y='20' width='1' height='1' fill='#101828'/><rect x='18' y='20' width='1' height='1' fill='#101828'/></svg></div><div class='qr-line' style='position:absolute;left:6%;right:6%;height:3px;border-radius:3px;background:#6434d0;box-shadow:0 0 10px 2px rgba(100,52,208,.5);'></div></div></div><div class='qr-beam' style='display:flex;flex-direction:column;align-items:center;gap:5px;color:#6434d0;'><svg width='34' height='18' viewBox='0 0 34 18' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M2 9h28M22 3l8 6-8 6'/></svg><span style='font-size:8.5px;line-height:1;font-weight:600;'>abre</span></div><div style='width:118px;background:#14121f;border-radius:20px;padding:8px;box-shadow:0 24px 80px rgba(15,14,26,.2),0 8px 24px rgba(15,14,26,.1);'><div style='background:#fff;border-radius:13px;overflow:hidden;'><div style='height:14px;background:#f9fafb;border-bottom:1px solid #eaecf0;display:flex;align-items:center;justify-content:center;'><span style='width:30px;height:4px;border-radius:3px;background:#d0d5dd;'></span></div><div style='padding:11px 11px 13px;position:relative;min-height:118px;'><div class='qr-blank' style='position:absolute;left:11px;right:11px;top:11px;'><div style='height:7px;width:64%;background:#e4e7ec;border-radius:3px;margin-bottom:7px;'></div><div style='height:5px;width:42%;background:#eef0f3;border-radius:3px;'></div></div><div class='qr-phoneform'><div style='font-size:10px;line-height:1.2;font-weight:700;color:#101828;margin-bottom:2px;'>RSVP do evento</div><div style='font-size:7px;line-height:1.3;color:#697586;margin-bottom:10px;'>formester.com / rsvp</div><div style='font-size:7px;line-height:1;color:#475467;margin-bottom:3px;'>Seu nome</div><div style='height:15px;border:1px solid #d0d5dd;border-radius:5px;margin-bottom:8px;'></div><div style='font-size:7px;line-height:1;color:#475467;margin-bottom:3px;'>Vai comparecer?</div><div style='display:flex;gap:5px;margin-bottom:10px;'><div style='flex:1;height:15px;border-radius:5px;background:#6434d0;'></div><div style='flex:1;height:15px;border:1px solid #d0d5dd;border-radius:5px;'></div></div><div style='background:#6434d0;color:#fff;font-size:8px;line-height:1;font-weight:600;text-align:center;border-radius:5px;padding:7px 0;'>Confirmar</div></div></div></div></div></div>"
const c0_title = [
  {
    id: 4850,
    text: 'Gerador de QR code para ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4851,
    text: 'abrir seu formulário com um scan',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1599,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1598,
    link: 'https://youtu.be/rpn0tptMRnc',
    text: 'Ver demonstração',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 96,
  text: 'Gerador de QR code',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_description =
  'Gere um QR code para qualquer formulário em segundos, ajuste o estilo ao seu design e baixe pronto para imprimir ou exibir na tela. As pessoas escaneiam e o formulário abre, sem link para digitar e sem atrito.'
const c2_title = [
  {
    id: 4846,
    text: 'Tudo o que você precisa para ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4845,
    text: 'compartilhar um formulário por scan',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 651,
    tag: 'Um scan',
    tagColor: 'violet',
    title: 'QR code na hora para qualquer formulário',
    body: 'Transforme qualquer formulário, pesquisa ou página de RSVP do Formester em um QR code com um clique. As pessoas apontam a câmera do celular e seu formulário abre na hora, sem app e sem digitar link.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:12px;'><div style='display:grid;grid-template-columns:repeat(5,7px);grid-template-rows:repeat(5,7px);gap:2px;flex-shrink:0;'><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#6434d0;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div></div><svg width='18' height='14' viewBox='0 0 28 16' fill='none' stroke='#6434d0' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M2 8h22M18 3l6 5-6 5'/></svg><div style='font-size:11px;line-height:1.2;font-weight:600;color:#101828;'>Formulário abre</div></div>",
    icon: null,
  },
  {
    id: 654,
    tag: 'Com a sua marca',
    tagColor: 'blue',
    title: 'Personalize estilo, cor e formato',
    body: 'Combine o QR code com a sua marca ou peça impressa: ajuste estilo e cor e baixe no formato de que você precisa, para ele ficar bem em um panfleto, um cartaz ou na tela.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:10px;'><div style='display:flex;gap:6px;'><span style='width:18px;height:18px;border-radius:50%;background:#6434d0;border:2px solid #fff;box-shadow:0 0 0 1px #d6ccf2;'></span><span style='width:18px;height:18px;border-radius:50%;background:#101828;'></span><span style='width:18px;height:18px;border-radius:50%;background:#0e7090;'></span></div><span style='width:1px;height:20px;background:#eaecf0;'></span><div style='display:flex;gap:5px;'><span style='font-size:9.5px;line-height:1;font-weight:700;color:#472594;background:#f0ebfa;border-radius:6px;padding:4px 7px;'>PNG</span><span style='font-size:9.5px;line-height:1;font-weight:700;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:6px;padding:4px 7px;'>SVG</span></div></div>",
    icon: null,
  },
  {
    id: 653,
    tag: 'Pronto para imprimir',
    tagColor: 'green',
    title: 'Baixe e imprima onde quiser',
    body: 'Baixe o QR code e coloque em cartazes, panfletos, convites, embalagens ou displays de mesa. Ele continua nítido em qualquer tamanho, então é lido sem problemas, seja em um cartão ou em um banner.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;background:#fff;'><span style='width:24px;height:24px;border-radius:7px;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M12 3v12m0 0l-4-4m4 4l4-4M5 21h14'/></svg></span><span style='font-size:11px;line-height:1.2;font-weight:600;color:#101828;'>qr-rsvp.png · baixado</span></div>",
    icon: null,
  },
  {
    id: 655,
    tag: 'Sem configuração',
    tagColor: 'amber',
    title: 'Nenhum trabalho técnico',
    body: 'Sem programar, sem ferramenta de QR code separada e sem precisar saber de design. O código fica junto do seu formulário, então atualizar o formulário nunca muda o código que você já imprimiu.',
    mockHtml:
      "<div style='display:flex;flex-wrap:wrap;gap:6px;'><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Sem código</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Sem outra ferramenta</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Um clique</span></div>",
    icon: null,
  },
  {
    id: 656,
    tag: 'Qualquer celular',
    tagColor: 'rose',
    title: 'Funciona em todo aparelho',
    body: 'A câmera de qualquer smartphone ou um app leitor de QR code abre o formulário: iPhone, Android ou tablet. O próprio formulário é totalmente responsivo, então fica certo assim que carrega na tela da pessoa.',
    mockHtml:
      "<div style='display:flex;align-items:flex-end;gap:8px;'><div style='width:22px;height:38px;border:1px solid #6434d0;border-radius:5px;background:#faf8ff;'></div><div style='width:34px;height:30px;border:1px solid #d0d5dd;border-radius:5px;'></div><div style='width:46px;height:26px;border:1px solid #d0d5dd;border-radius:5px;'></div></div>",
    icon: null,
  },
  {
    id: 652,
    tag: 'Respostas mais rápidas',
    tagColor: 'violet',
    title: 'Colete respostas na hora',
    body: 'As pessoas respondem no momento em que veem o código, em um evento, na saída de uma loja ou em uma embalagem, em vez de lembrar de um endereço depois. Cada scan que vira resposta aparece no seu painel.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:10px;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;background:#fff;'><div style='width:40px;height:40px;border-radius:50%;background:conic-gradient(#6434d0 0 76%,#e9e4f5 76% 100%);display:flex;align-items:center;justify-content:center;flex-shrink:0;'><div style='width:27px;height:27px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:9px;line-height:1;font-weight:700;color:#6434d0;'>1.284</div></div><div style='font-size:11px;line-height:1.4;color:#475467;'>scans viraram <span style='font-weight:700;color:#101828;'>respostas</span></div></div>",
    icon: null,
  },
]
const c3_steps = [
  {
    id: 154,
    title: 'Crie seu formulário, pesquisa ou página de RSVP',
    description:
      'Crie no Formester o que você quer que as pessoas preencham: um RSVP de evento, uma pesquisa de feedback, uma página de doação ou qualquer formulário.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:7px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M4 4h16v16H4z'/><path d='M8 9h8M8 13h5'/></svg></span><div style='font-size:12px;line-height:1.2;font-weight:600;color:#101828;'>Formulário de RSVP · pronto</div></div>",
    image: null,
  },
  {
    id: 155,
    title: 'Gere o QR code',
    description:
      'Com o formulário pronto, clique em Gerar QR code e o Formester cria na hora um código ligado direto a ele.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:11px;'><span style='display:flex;align-items:center;gap:7px;background:#6434d0;color:#fff;font-size:11.5px;line-height:1;font-weight:600;border-radius:8px;padding:9px 12px;box-shadow:0 4px 12px rgba(100,52,208,.18);'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.4'><path d='M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v6M14 20h6'/></svg>Gerar QR code</span><svg width='20' height='14' viewBox='0 0 28 16' fill='none' stroke='#b9a6ec' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M2 8h22M18 3l6 5-6 5'/></svg><div style='display:grid;grid-template-columns:repeat(5,5px);grid-template-rows:repeat(5,5px);gap:2px;'><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#6434d0;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div></div></div>",
    image: null,
  },
  {
    id: 156,
    title: 'Personalize estilo, cor e formato',
    description:
      'Ajuste o estilo e a cor do QR code para combinar com a sua marca e escolha o formato de download de que você precisa para impressão ou tela.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:9px;'><span style='font-size:11.5px;line-height:1;font-weight:600;color:#101828;width:46px;'>Cor</span><span style='display:flex;gap:6px;'><span style='width:18px;height:18px;border-radius:50%;background:#6434d0;border:2px solid #fff;box-shadow:0 0 0 1.5px #6434d0;'></span><span style='width:18px;height:18px;border-radius:50%;background:#101828;'></span><span style='width:18px;height:18px;border-radius:50%;background:#0e7090;'></span></span></div><div style='display:flex;align-items:center;gap:9px;'><span style='font-size:11.5px;line-height:1;font-weight:600;color:#101828;width:46px;'>Formato</span><span style='display:flex;gap:5px;'><span style='font-size:9.5px;line-height:1;font-weight:700;color:#472594;background:#f0ebfa;border-radius:6px;padding:4px 8px;'>PNG</span><span style='font-size:9.5px;line-height:1;font-weight:700;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:6px;padding:4px 8px;'>SVG</span></span></div></div>",
    image: null,
  },
  {
    id: 157,
    title: 'Baixe e compartilhe onde quiser',
    description:
      'Baixe seu QR code e coloque em panfletos, cartazes, convites, embalagens ou e-mails. As pessoas escaneiam para abrir o formulário e as respostas chegam ao Formester.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><div style='font-size:12px;line-height:1.2;font-weight:600;color:#101828;'>Em cartazes, panfletos e embalagens</div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 4844,
    text: 'Coloque um formulário com QR code ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4848,
    text: 'onde as pessoas já estão',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 657,
    tag: 'Eventos e RSVPs',
    tagColor: 'violet',
    title: 'RSVP em convites e cartazes',
    body: 'Casamentos, workshops e eventos corporativos tornam a confirmação de presença trabalhosa. Coloque um QR code de RSVP em convites ou cartazes e os convidados confirmam presença em segundos, pelo celular.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 659,
    tag: 'Feedback',
    tagColor: 'blue',
    title: 'Feedback no momento da experiência',
    body: 'Coloque o QR code de uma pesquisa de feedback na saída da loja, em recibos, em mesas ou em embalagens. Os clientes escaneiam e dão a opinião na hora, e você recebe muito mais respostas.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 658,
    tag: 'Arrecadação',
    tagColor: 'green',
    title: 'Doações com um único scan',
    body: 'Ligue um formulário de doação a um QR code e imprima em panfletos, banners ou programas de eventos. Os apoiadores escaneiam e doam na hora, ideal para arrecadações e campanhas offline.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 660,
    tag: 'Educação',
    tagColor: 'amber',
    title: 'Pesquisas em sala de aula ou em um workshop',
    body: 'Distribua uma pesquisa por QR code durante uma aula, uma sessão ou um workshop. Os participantes escaneiam e respondem na hora, no próprio aparelho, o que aumenta a participação e acelera a coleta de dados.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4847,
    text: 'Equipes compartilham formulários por QR code com o Formester',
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
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamada de trabalhos, cadastros de leads, feedback e pesquisas, e não poderia ser mais simples.',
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
      'Procurei por muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software e achei muitos deles difíceis de usar e lentos de aprender. Mas o Formester foi super fácil de configurar e a usabilidade é perfeita! Recomendo muito!',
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
      'A IA para criar formulários do Formester mudou a rapidez com que montamos formulários. O criador de arrastar e soltar, junto com os modelos gerados por IA, me permite montar uma pesquisa ou enquete em minutos, não em horas. Lógica condicional, upload de arquivos e integrações sem atrito deixam a ferramenta muito versátil, e as opções de personalização fazem cada formulário combinar perfeitamente com a nossa marca. A equipe de suporte também é excepcional. É a única ferramenta de formulários e pesquisas que recomendamos',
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
      'Uso o Formester para criar formulários e estou muito impressionado. A plataforma é rica em recursos… O que realmente os diferencia é o atendimento excepcional (respostas geralmente em até 10 minutos). O preço também é muito razoável… Recomendo muito!',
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
      'O Formester é uma das melhores ferramentas de pesquisa subestimadas que existem… É extremamente personalizável… O suporte deles é ótimo… Recomendo de olhos fechados para quem procura uma alternativa aos criadores de formulários de sempre.',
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
    comment: 'Eu gosto muito do Formester. É limpo e direto, e faz bem o que deve fazer.',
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
    id: 4849,
    text: 'Perguntas frequentes sobre o gerador de QR code',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2418,
    header: 'Como criar um QR code para o meu formulário?',
    body: 'Crie seu formulário, pesquisa ou página de RSVP no Formester e use a opção Gerar QR code para criar um QR code ligado a ele. Personalize o estilo, baixe e coloque onde as pessoas possam escanear para abrir seu formulário.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2423,
    header: 'Posso criar um QR code de RSVP grátis para eventos?',
    body: 'Sim. Você pode criar um QR code de RSVP grátis para inscrições em eventos, casamentos ou encontros. Os convidados escaneiam com a câmera do celular e confirmam presença em segundos, sem digitar link e sem instalar app.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2420,
    header: 'Onde posso usar meu QR code depois de criá-lo?',
    body: 'Em qualquer lugar onde as pessoas possam vê-lo. Coloque em cartazes, panfletos, convites, embalagens, displays de mesa, e-mails, sites ou redes sociais. Quem escanear vai direto para o seu formulário ou página.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2421,
    header: 'Posso personalizar o design do meu QR code?',
    body: 'Sim. Você pode ajustar o estilo, a cor e o formato do QR code e baixá-lo para combinar com a sua marca ou com o design da peça impressa.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2422,
    header: 'O gerador de QR code é grátis?',
    body: 'Sim. Você pode gerar e baixar QR codes para seus formulários, pesquisas e páginas de RSVP de graça.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2419,
    header: 'O QR code funciona em todos os aparelhos?',
    body: 'Sim. Os QR codes podem ser lidos pela câmera de qualquer smartphone ou por um app leitor de QR code e funcionam bem em iPhone, Android e tablets.',
    body_markdown: null,
    list: [],
  },
]
const c7_description =
  'Gere um QR code para seu formulário, pesquisa ou RSVP, personalize e baixe para cartazes, panfletos ou embalagens. As pessoas escaneiam para abrir o formulário e responder na hora.'
const c7_buttons = [
  {
    id: 1596,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1597,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const PAGE_URL = 'https://formester.com/pt/gerador-de-qr-code/'
const TITLE = 'Gerador de QR code grátis para formulários | Formester'
const DESCRIPTION =
  'Gerador de QR code: transforme qualquer formulário em um código que abre no celular. Personalize estilo, cor e formato e use em cartazes e panfletos.'
const META_IMAGE =
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_qr_code_generator_feature_page_hero_image_7965672c7a.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-15T10:45:45.017Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: TITLE },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: TITLE },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content: 'gerador de qr code, qr code grátis, criar qr code, qr code para formulário, qr code rsvp',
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
        name: 'Como criar um QR code para o meu formulário?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Crie seu formulário, pesquisa ou página de RSVP no Formester e use a opção Gerar QR code para criar um QR code ligado a ele. Personalize o estilo, baixe e coloque onde as pessoas possam escanear para abrir seu formulário.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Posso criar um QR code de RSVP grátis para eventos?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Você pode criar um QR code de RSVP grátis para inscrições em eventos, casamentos ou encontros. Os convidados escaneiam com a câmera do celular e confirmam presença em segundos, sem digitar link e sem instalar app.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Onde posso usar meu QR code depois de criá-lo?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Em qualquer lugar onde as pessoas possam vê-lo. Coloque em cartazes, panfletos, convites, embalagens, displays de mesa, e-mails, sites ou redes sociais. Quem escanear vai direto para o seu formulário ou página.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Posso personalizar o design do meu QR code?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Você pode ajustar o estilo, a cor e o formato do QR code e baixá-lo para combinar com a sua marca ou com o design da peça impressa.',
          '@type': 'Answer',
        },
      },
      {
        name: 'O gerador de QR code é grátis?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Você pode gerar e baixar QR codes para seus formulários, pesquisas e páginas de RSVP de graça.',
          '@type': 'Answer',
        },
      },
      {
        name: 'O QR code funciona em todos os aparelhos?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sim. Os QR codes podem ser lidos pela câmera de qualquer smartphone ou por um app leitor de QR code e funcionam bem em iPhone, Android e tablets.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
