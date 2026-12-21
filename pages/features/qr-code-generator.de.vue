<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="QR-Codes für Ihre Formulare erstellen, kostenlos starten"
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
      :label="`Von über ${TEAM_COUNT} Teams, Kreativen und Veranstaltern genutzt`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Das bekommen Sie"
      :description="c2_description"
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="So funktioniert es"
      heading="QR-Code für Ihr Formular in vier Schritten erstellen"
      description="Erstellen Sie Ihr Formular, generieren Sie den QR-Code, passen Sie ihn an und teilen Sie ihn. Die Leute scannen ihn, um das Formular zu öffnen. Jede Antwort landet direkt in Formester."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Wo er überzeugt"
      description="Ein QR-Code erreicht Menschen in der realen Welt, auf einem Poster, einem Tisch oder einer Verpackung, und öffnet Ihr Formular auf dem Gerät, das sie ohnehin in der Hand halten."
      columns="2"
      :title="c4_title"
      :cards="c4_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      :heading="c5_heading"
      :testimonials="c5_testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Teilen Sie Ihr Formular mit einem Scan"
      :description="c7_description"
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
const lp = useLocalePath()
import { TEAM_COUNT } from '@/constants/userCount.de'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_description =
  'Mit unserem QR-Code-Generator erstellen Sie einen QR-Code für jedes Formester-Formular, jede Umfrage und jede Anmeldeseite. Passen Sie Stil, Farbe und Format an, laden Sie ihn herunter und bringen Sie ihn auf Poster, Flyer oder Verpackungen. Die Leute scannen ihn mit dem Smartphone und das Formular öffnet sich sofort, ohne dass jemand einen Link eintippen muss.'
const c0_mockupHtml =
  "\u003Cstyle>@keyframes qr-scan{0%,8%{top:6%;opacity:0}14%{opacity:1}50%{top:88%;opacity:1}56%{opacity:0}100%{top:88%;opacity:0}}@keyframes qr-phone{0%,52%{opacity:0;transform:translateY(10px) scale(.97)}66%,100%{opacity:1;transform:translateY(0) scale(1)}}@keyframes qr-beam{0%,52%{opacity:0}66%,100%{opacity:1}}@keyframes qr-blank{0%,60%{opacity:1}70%,100%{opacity:0}}.qr-line{animation:qr-scan 5.5s ease-in-out infinite}.qr-phoneform{animation:qr-phone 5.5s ease-in-out infinite}.qr-beam{animation:qr-beam 5.5s ease-in-out infinite}.qr-blank{animation:qr-blank 5.5s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.qr-line{animation:none;opacity:0}.qr-phoneform{animation:none;opacity:1;transform:none}.qr-beam{animation:none;opacity:1}.qr-blank{animation:none;opacity:0}}\u003C/style><div style='display:grid;grid-template-columns:auto auto auto;gap:14px;align-items:center;justify-content:center;max-width:560px;margin:0 auto;'><div style='background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.14),0 8px 24px rgba(15,14,26,.06);padding:16px;'><div style='font-size:9px;line-height:1;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#6434d0;margin-bottom:10px;text-align:center;'>Zum Öffnen scannen</div><div style='position:relative;width:140px;height:140px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;'><div style='position:absolute;inset:9px;'><svg viewBox='0 0 21 21' width='100%' height='100%' shape-rendering='crispEdges' style='display:block;'><rect x='0' y='0' width='1' height='1' fill='#101828'/><rect x='1' y='0' width='1' height='1' fill='#101828'/><rect x='2' y='0' width='1' height='1' fill='#101828'/><rect x='3' y='0' width='1' height='1' fill='#101828'/><rect x='4' y='0' width='1' height='1' fill='#101828'/><rect x='5' y='0' width='1' height='1' fill='#101828'/><rect x='6' y='0' width='1' height='1' fill='#101828'/><rect x='11' y='0' width='1' height='1' fill='#6434d0'/><rect x='12' y='0' width='1' height='1' fill='#101828'/><rect x='14' y='0' width='1' height='1' fill='#101828'/><rect x='15' y='0' width='1' height='1' fill='#101828'/><rect x='16' y='0' width='1' height='1' fill='#101828'/><rect x='17' y='0' width='1' height='1' fill='#101828'/><rect x='18' y='0' width='1' height='1' fill='#101828'/><rect x='19' y='0' width='1' height='1' fill='#101828'/><rect x='20' y='0' width='1' height='1' fill='#101828'/><rect x='0' y='1' width='1' height='1' fill='#101828'/><rect x='6' y='1' width='1' height='1' fill='#101828'/><rect x='10' y='1' width='1' height='1' fill='#6434d0'/><rect x='14' y='1' width='1' height='1' fill='#101828'/><rect x='20' y='1' width='1' height='1' fill='#101828'/><rect x='0' y='2' width='1' height='1' fill='#101828'/><rect x='2' y='2' width='1' height='1' fill='#101828'/><rect x='3' y='2' width='1' height='1' fill='#101828'/><rect x='4' y='2' width='1' height='1' fill='#101828'/><rect x='6' y='2' width='1' height='1' fill='#101828'/><rect x='8' y='2' width='1' height='1' fill='#101828'/><rect x='9' y='2' width='1' height='1' fill='#6434d0'/><rect x='14' y='2' width='1' height='1' fill='#101828'/><rect x='16' y='2' width='1' height='1' fill='#101828'/><rect x='17' y='2' width='1' height='1' fill='#101828'/><rect x='18' y='2' width='1' height='1' fill='#101828'/><rect x='20' y='2' width='1' height='1' fill='#101828'/><rect x='0' y='3' width='1' height='1' fill='#101828'/><rect x='2' y='3' width='1' height='1' fill='#101828'/><rect x='3' y='3' width='1' height='1' fill='#101828'/><rect x='4' y='3' width='1' height='1' fill='#101828'/><rect x='6' y='3' width='1' height='1' fill='#101828'/><rect x='11' y='3' width='1' height='1' fill='#101828'/><rect x='12' y='3' width='1' height='1' fill='#101828'/><rect x='14' y='3' width='1' height='1' fill='#101828'/><rect x='16' y='3' width='1' height='1' fill='#101828'/><rect x='17' y='3' width='1' height='1' fill='#101828'/><rect x='18' y='3' width='1' height='1' fill='#101828'/><rect x='20' y='3' width='1' height='1' fill='#101828'/><rect x='0' y='4' width='1' height='1' fill='#101828'/><rect x='2' y='4' width='1' height='1' fill='#101828'/><rect x='3' y='4' width='1' height='1' fill='#101828'/><rect x='4' y='4' width='1' height='1' fill='#101828'/><rect x='6' y='4' width='1' height='1' fill='#101828'/><rect x='8' y='4' width='1' height='1' fill='#101828'/><rect x='10' y='4' width='1' height='1' fill='#101828'/><rect x='11' y='4' width='1' height='1' fill='#101828'/><rect x='14' y='4' width='1' height='1' fill='#101828'/><rect x='16' y='4' width='1' height='1' fill='#101828'/><rect x='17' y='4' width='1' height='1' fill='#101828'/><rect x='18' y='4' width='1' height='1' fill='#101828'/><rect x='20' y='4' width='1' height='1' fill='#101828'/><rect x='0' y='5' width='1' height='1' fill='#101828'/><rect x='6' y='5' width='1' height='1' fill='#101828'/><rect x='8' y='5' width='1' height='1' fill='#101828'/><rect x='9' y='5' width='1' height='1' fill='#101828'/><rect x='10' y='5' width='1' height='1' fill='#101828'/><rect x='14' y='5' width='1' height='1' fill='#101828'/><rect x='20' y='5' width='1' height='1' fill='#101828'/><rect x='0' y='6' width='1' height='1' fill='#101828'/><rect x='1' y='6' width='1' height='1' fill='#101828'/><rect x='2' y='6' width='1' height='1' fill='#101828'/><rect x='3' y='6' width='1' height='1' fill='#101828'/><rect x='4' y='6' width='1' height='1' fill='#101828'/><rect x='5' y='6' width='1' height='1' fill='#101828'/><rect x='6' y='6' width='1' height='1' fill='#101828'/><rect x='8' y='6' width='1' height='1' fill='#101828'/><rect x='10' y='6' width='1' height='1' fill='#101828'/><rect x='12' y='6' width='1' height='1' fill='#101828'/><rect x='14' y='6' width='1' height='1' fill='#101828'/><rect x='15' y='6' width='1' height='1' fill='#101828'/><rect x='16' y='6' width='1' height='1' fill='#101828'/><rect x='17' y='6' width='1' height='1' fill='#101828'/><rect x='18' y='6' width='1' height='1' fill='#101828'/><rect x='19' y='6' width='1' height='1' fill='#101828'/><rect x='20' y='6' width='1' height='1' fill='#101828'/><rect x='10' y='7' width='1' height='1' fill='#101828'/><rect x='11' y='7' width='1' height='1' fill='#101828'/><rect x='12' y='7' width='1' height='1' fill='#101828'/><rect x='2' y='8' width='1' height='1' fill='#101828'/><rect x='3' y='8' width='1' height='1' fill='#6434d0'/><rect x='6' y='8' width='1' height='1' fill='#101828'/><rect x='8' y='8' width='1' height='1' fill='#101828'/><rect x='9' y='8' width='1' height='1' fill='#101828'/><rect x='13' y='8' width='1' height='1' fill='#101828'/><rect x='14' y='8' width='1' height='1' fill='#6434d0'/><rect x='15' y='8' width='1' height='1' fill='#101828'/><rect x='16' y='8' width='1' height='1' fill='#101828'/><rect x='19' y='8' width='1' height='1' fill='#101828'/><rect x='20' y='8' width='1' height='1' fill='#101828'/><rect x='1' y='9' width='1' height='1' fill='#101828'/><rect x='5' y='9' width='1' height='1' fill='#101828'/><rect x='7' y='9' width='1' height='1' fill='#101828'/><rect x='12' y='9' width='1' height='1' fill='#101828'/><rect x='13' y='9' width='1' height='1' fill='#6434d0'/><rect x='14' y='9' width='1' height='1' fill='#101828'/><rect x='17' y='9' width='1' height='1' fill='#101828'/><rect x='18' y='9' width='1' height='1' fill='#101828'/><rect x='19' y='9' width='1' height='1' fill='#101828'/><rect x='0' y='10' width='1' height='1' fill='#101828'/><rect x='4' y='10' width='1' height='1' fill='#101828'/><rect x='5' y='10' width='1' height='1' fill='#101828'/><rect x='6' y='10' width='1' height='1' fill='#101828'/><rect x='7' y='10' width='1' height='1' fill='#101828'/><rect x='11' y='10' width='1' height='1' fill='#101828'/><rect x='12' y='10' width='1' height='1' fill='#6434d0'/><rect x='16' y='10' width='1' height='1' fill='#101828'/><rect x='17' y='10' width='1' height='1' fill='#101828'/><rect x='18' y='10' width='1' height='1' fill='#101828'/><rect x='19' y='10' width='1' height='1' fill='#101828'/><rect x='0' y='11' width='1' height='1' fill='#6434d0'/><rect x='3' y='11' width='1' height='1' fill='#101828'/><rect x='4' y='11' width='1' height='1' fill='#101828'/><rect x='8' y='11' width='1' height='1' fill='#101828'/><rect x='9' y='11' width='1' height='1' fill='#101828'/><rect x='10' y='11' width='1' height='1' fill='#101828'/><rect x='15' y='11' width='1' height='1' fill='#101828'/><rect x='16' y='11' width='1' height='1' fill='#101828'/><rect x='19' y='11' width='1' height='1' fill='#101828'/><rect x='20' y='11' width='1' height='1' fill='#101828'/><rect x='1' y='12' width='1' height='1' fill='#101828'/><rect x='2' y='12' width='1' height='1' fill='#101828'/><rect x='3' y='12' width='1' height='1' fill='#101828'/><rect x='6' y='12' width='1' height='1' fill='#101828'/><rect x='7' y='12' width='1' height='1' fill='#101828'/><rect x='9' y='12' width='1' height='1' fill='#101828'/><rect x='11' y='12' width='1' height='1' fill='#101828'/><rect x='12' y='12' width='1' height='1' fill='#101828'/><rect x='13' y='12' width='1' height='1' fill='#101828'/><rect x='14' y='12' width='1' height='1' fill='#101828'/><rect x='18' y='12' width='1' height='1' fill='#101828'/><rect x='19' y='12' width='1' height='1' fill='#101828'/><rect x='20' y='12' width='1' height='1' fill='#101828'/><rect x='10' y='13' width='1' height='1' fill='#101828'/><rect x='11' y='13' width='1' height='1' fill='#101828'/><rect x='12' y='13' width='1' height='1' fill='#101828'/><rect x='13' y='13' width='1' height='1' fill='#101828'/><rect x='16' y='13' width='1' height='1' fill='#101828'/><rect x='17' y='13' width='1' height='1' fill='#101828'/><rect x='18' y='13' width='1' height='1' fill='#101828'/><rect x='0' y='14' width='1' height='1' fill='#101828'/><rect x='1' y='14' width='1' height='1' fill='#101828'/><rect x='2' y='14' width='1' height='1' fill='#101828'/><rect x='3' y='14' width='1' height='1' fill='#101828'/><rect x='4' y='14' width='1' height='1' fill='#101828'/><rect x='5' y='14' width='1' height='1' fill='#101828'/><rect x='6' y='14' width='1' height='1' fill='#101828'/><rect x='10' y='14' width='1' height='1' fill='#101828'/><rect x='11' y='14' width='1' height='1' fill='#101828'/><rect x='15' y='14' width='1' height='1' fill='#101828'/><rect x='16' y='14' width='1' height='1' fill='#101828'/><rect x='20' y='14' width='1' height='1' fill='#101828'/><rect x='0' y='15' width='1' height='1' fill='#101828'/><rect x='6' y='15' width='1' height='1' fill='#101828'/><rect x='8' y='15' width='1' height='1' fill='#101828'/><rect x='9' y='15' width='1' height='1' fill='#101828'/><rect x='13' y='15' width='1' height='1' fill='#101828'/><rect x='14' y='15' width='1' height='1' fill='#101828'/><rect x='15' y='15' width='1' height='1' fill='#101828'/><rect x='19' y='15' width='1' height='1' fill='#101828'/><rect x='0' y='16' width='1' height='1' fill='#101828'/><rect x='2' y='16' width='1' height='1' fill='#101828'/><rect x='3' y='16' width='1' height='1' fill='#101828'/><rect x='4' y='16' width='1' height='1' fill='#101828'/><rect x='6' y='16' width='1' height='1' fill='#101828'/><rect x='10' y='16' width='1' height='1' fill='#101828'/><rect x='11' y='16' width='1' height='1' fill='#101828'/><rect x='12' y='16' width='1' height='1' fill='#101828'/><rect x='17' y='16' width='1' height='1' fill='#6434d0'/><rect x='18' y='16' width='1' height='1' fill='#101828'/><rect x='19' y='16' width='1' height='1' fill='#101828'/><rect x='0' y='17' width='1' height='1' fill='#101828'/><rect x='2' y='17' width='1' height='1' fill='#101828'/><rect x='3' y='17' width='1' height='1' fill='#101828'/><rect x='4' y='17' width='1' height='1' fill='#101828'/><rect x='6' y='17' width='1' height='1' fill='#101828'/><rect x='9' y='17' width='1' height='1' fill='#101828'/><rect x='10' y='17' width='1' height='1' fill='#101828'/><rect x='12' y='17' width='1' height='1' fill='#101828'/><rect x='15' y='17' width='1' height='1' fill='#101828'/><rect x='16' y='17' width='1' height='1' fill='#6434d0'/><rect x='17' y='17' width='1' height='1' fill='#101828'/><rect x='20' y='17' width='1' height='1' fill='#101828'/><rect x='0' y='18' width='1' height='1' fill='#101828'/><rect x='2' y='18' width='1' height='1' fill='#101828'/><rect x='3' y='18' width='1' height='1' fill='#101828'/><rect x='4' y='18' width='1' height='1' fill='#101828'/><rect x='6' y='18' width='1' height='1' fill='#101828'/><rect x='8' y='18' width='1' height='1' fill='#101828'/><rect x='9' y='18' width='1' height='1' fill='#101828'/><rect x='12' y='18' width='1' height='1' fill='#101828'/><rect x='13' y='18' width='1' height='1' fill='#101828'/><rect x='14' y='18' width='1' height='1' fill='#101828'/><rect x='15' y='18' width='1' height='1' fill='#6434d0'/><rect x='19' y='18' width='1' height='1' fill='#101828'/><rect x='20' y='18' width='1' height='1' fill='#101828'/><rect x='0' y='19' width='1' height='1' fill='#101828'/><rect x='6' y='19' width='1' height='1' fill='#101828'/><rect x='11' y='19' width='1' height='1' fill='#101828'/><rect x='12' y='19' width='1' height='1' fill='#101828'/><rect x='13' y='19' width='1' height='1' fill='#101828'/><rect x='17' y='19' width='1' height='1' fill='#101828'/><rect x='18' y='19' width='1' height='1' fill='#101828'/><rect x='0' y='20' width='1' height='1' fill='#101828'/><rect x='1' y='20' width='1' height='1' fill='#101828'/><rect x='2' y='20' width='1' height='1' fill='#101828'/><rect x='3' y='20' width='1' height='1' fill='#101828'/><rect x='4' y='20' width='1' height='1' fill='#101828'/><rect x='5' y='20' width='1' height='1' fill='#101828'/><rect x='6' y='20' width='1' height='1' fill='#101828'/><rect x='8' y='20' width='1' height='1' fill='#101828'/><rect x='10' y='20' width='1' height='1' fill='#101828'/><rect x='11' y='20' width='1' height='1' fill='#101828'/><rect x='12' y='20' width='1' height='1' fill='#101828'/><rect x='15' y='20' width='1' height='1' fill='#101828'/><rect x='16' y='20' width='1' height='1' fill='#101828'/><rect x='17' y='20' width='1' height='1' fill='#101828'/><rect x='18' y='20' width='1' height='1' fill='#101828'/></svg></div><div class='qr-line' style='position:absolute;left:6%;right:6%;height:3px;border-radius:3px;background:#6434d0;box-shadow:0 0 10px 2px rgba(100,52,208,.5);'></div></div></div><div class='qr-beam' style='display:flex;flex-direction:column;align-items:center;gap:5px;color:#6434d0;'><svg width='34' height='18' viewBox='0 0 34 18' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M2 9h28M22 3l8 6-8 6'/></svg><span style='font-size:8.5px;line-height:1;font-weight:600;'>öffnet</span></div><div style='width:118px;background:#14121f;border-radius:20px;padding:8px;box-shadow:0 24px 80px rgba(15,14,26,.2),0 8px 24px rgba(15,14,26,.1);'><div style='background:#fff;border-radius:13px;overflow:hidden;'><div style='height:14px;background:#f9fafb;border-bottom:1px solid #eaecf0;display:flex;align-items:center;justify-content:center;'><span style='width:30px;height:4px;border-radius:3px;background:#d0d5dd;'></span></div><div style='padding:11px 11px 13px;position:relative;min-height:118px;'><div class='qr-blank' style='position:absolute;left:11px;right:11px;top:11px;'><div style='height:7px;width:64%;background:#e4e7ec;border-radius:3px;margin-bottom:7px;'></div><div style='height:5px;width:42%;background:#eef0f3;border-radius:3px;'></div></div><div class='qr-phoneform'><div style='font-size:10px;line-height:1.2;font-weight:700;color:#101828;margin-bottom:2px;'>Anmeldung</div><div style='font-size:7px;line-height:1.3;color:#697586;margin-bottom:10px;'>formester.com / anmeldung</div><div style='font-size:7px;line-height:1;color:#475467;margin-bottom:3px;'>Ihr Name</div><div style='height:15px;border:1px solid #d0d5dd;border-radius:5px;margin-bottom:8px;'></div><div style='font-size:7px;line-height:1;color:#475467;margin-bottom:3px;'>Teilnahme?</div><div style='display:flex;gap:5px;margin-bottom:10px;'><div style='flex:1;height:15px;border-radius:5px;background:#6434d0;'></div><div style='flex:1;height:15px;border:1px solid #d0d5dd;border-radius:5px;'></div></div><div style='background:#6434d0;color:#fff;font-size:8px;line-height:1;font-weight:600;text-align:center;border-radius:5px;padding:7px 0;'>Anmelden</div></div></div></div></div></div>"
const c0_title = [
  {
    id: 4850,
    text: 'Machen Sie Ihr Formular ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4851,
    text: 'zum QR-Code zum Scannen und Öffnen',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1599,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1598,
    link: 'https://youtu.be/rpn0tptMRnc',
    text: 'Demo ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 96,
  text: 'QR-Code-Generator',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_description =
  'Erstellen Sie in Sekunden einen QR-Code für jedes Formular, passen Sie ihn an Ihr Design an und laden Sie ihn druck- oder bildschirmfertig herunter. Die Leute scannen und das Formular öffnet sich, ohne Link zum Eintippen und ohne Hürden.'
const c2_title = [
  {
    id: 4846,
    text: 'Alles, was Sie brauchen, um ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4845,
    text: 'ein Formular per Scan zu teilen',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 651,
    tag: 'Ein Scan',
    tagColor: 'violet',
    title: 'Sofort ein QR-Code für jedes Formular',
    body: 'Machen Sie jedes Formester-Formular, jede Umfrage und jede Anmeldeseite mit einem Klick zum QR-Code. Die Leute richten die Handykamera darauf und Ihr Formular öffnet sich sofort, ohne App und ohne Link eintippen.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:12px;'><div style='display:grid;grid-template-columns:repeat(5,7px);grid-template-rows:repeat(5,7px);gap:2px;flex-shrink:0;'><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#6434d0;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div></div><svg width='18' height='14' viewBox='0 0 28 16' fill='none' stroke='#6434d0' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M2 8h22M18 3l6 5-6 5'/></svg><div style='font-size:11px;line-height:1.2;font-weight:600;color:#101828;'>Formular öffnet sich</div></div>",
    icon: null,
  },
  {
    id: 654,
    tag: 'Im Markenlook',
    tagColor: 'blue',
    title: 'Stil, Farbe und Format anpassen',
    body: 'Passen Sie den QR-Code an Ihre Marke oder Ihr Druckstück an: Ändern Sie Stil und Farbe und laden Sie ihn im passenden Format herunter, damit er auf Flyer, Poster oder Bildschirm gut aussieht.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:10px;'><div style='display:flex;gap:6px;'><span style='width:18px;height:18px;border-radius:50%;background:#6434d0;border:2px solid #fff;box-shadow:0 0 0 1px #d6ccf2;'></span><span style='width:18px;height:18px;border-radius:50%;background:#101828;'></span><span style='width:18px;height:18px;border-radius:50%;background:#0e7090;'></span></div><span style='width:1px;height:20px;background:#eaecf0;'></span><div style='display:flex;gap:5px;'><span style='font-size:9.5px;line-height:1;font-weight:700;color:#472594;background:#f0ebfa;border-radius:6px;padding:4px 7px;'>PNG</span><span style='font-size:9.5px;line-height:1;font-weight:700;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:6px;padding:4px 7px;'>SVG</span></div></div>",
    icon: null,
  },
  {
    id: 653,
    tag: 'Druckfertig',
    tagColor: 'green',
    title: 'Herunterladen und überall drucken',
    body: 'Laden Sie den QR-Code herunter und setzen Sie ihn auf Poster, Flyer, Einladungen, Verpackungen oder Tischaufsteller. Er bleibt in jeder Größe scharf und lässt sich zuverlässig scannen, ob auf einer Karte oder einem Banner.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;background:#fff;'><span style='width:24px;height:24px;border-radius:7px;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M12 3v12m0 0l-4-4m4 4l4-4M5 21h14'/></svg></span><span style='font-size:11px;line-height:1.2;font-weight:600;color:#101828;'>qr-rsvp.png · heruntergeladen</span></div>",
    icon: null,
  },
  {
    id: 655,
    tag: 'Ohne Einrichtung',
    tagColor: 'amber',
    title: 'Ganz ohne Technik',
    body: 'Kein Programmieren, kein separates QR-Tool und keine Designkenntnisse nötig. Der Code liegt neben Ihrem Formular. Wenn Sie das Formular dahinter ändern, bleibt der bereits gedruckte Code gültig.',
    mockHtml:
      "<div style='display:flex;flex-wrap:wrap;gap:6px;'><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Kein Code</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Kein Extra-Tool</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Ein Klick</span></div>",
    icon: null,
  },
  {
    id: 656,
    tag: 'Jedes Handy',
    tagColor: 'rose',
    title: 'Scannbar auf jedem Gerät',
    body: 'Jede Smartphone-Kamera und jede QR-Scanner-App öffnet das Formular, auf iPhone, Android oder Tablet. Das Formular selbst ist vollständig responsiv und sieht deshalb sofort richtig aus, wenn es auf dem Bildschirm erscheint.',
    mockHtml:
      "<div style='display:flex;align-items:flex-end;gap:8px;'><div style='width:22px;height:38px;border:1px solid #6434d0;border-radius:5px;background:#faf8ff;'></div><div style='width:34px;height:30px;border:1px solid #d0d5dd;border-radius:5px;'></div><div style='width:46px;height:26px;border:1px solid #d0d5dd;border-radius:5px;'></div></div>",
    icon: null,
  },
  {
    id: 652,
    tag: 'Schnellere Antworten',
    tagColor: 'violet',
    title: 'Antworten direkt vor Ort sammeln',
    body: 'Die Leute antworten genau in dem Moment, in dem sie den Code sehen, bei einer Veranstaltung, am Ladenausgang oder auf der Verpackung, statt sich später an eine URL zu erinnern. Jeder Scan, der zu einer Antwort führt, landet in Ihrem Dashboard.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:10px;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;background:#fff;'><div style='width:40px;height:40px;border-radius:50%;background:conic-gradient(#6434d0 0 76%,#e9e4f5 76% 100%);display:flex;align-items:center;justify-content:center;flex-shrink:0;'><div style='width:27px;height:27px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:9px;line-height:1;font-weight:700;color:#6434d0;'>1.284</div></div><div style='font-size:11px;line-height:1.4;color:#475467;'>Scans wurden zu <span style='font-weight:700;color:#101828;'>Antworten</span></div></div>",
    icon: null,
  },
]
const c3_steps = [
  {
    id: 154,
    title: 'Formular, Umfrage oder Anmeldeseite erstellen',
    description:
      'Erstellen Sie in Formester, was die Leute ausfüllen sollen: eine Veranstaltungsanmeldung, eine Feedback-Umfrage, eine Spendenseite oder ein beliebiges Formular.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:7px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M4 4h16v16H4z'/><path d='M8 9h8M8 13h5'/></svg></span><div style='font-size:12px;line-height:1.2;font-weight:600;color:#101828;'>Anmeldeformular · fertig</div></div>",
    image: null,
  },
  {
    id: 155,
    title: 'QR-Code erstellen',
    description:
      'Sobald Ihr Formular fertig ist, klicken Sie auf „QR-Code generieren“. Formester erstellt sofort einen Code, der direkt auf das Formular verweist.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:11px;'><span style='display:flex;align-items:center;gap:7px;background:#6434d0;color:#fff;font-size:11.5px;line-height:1;font-weight:600;border-radius:8px;padding:9px 12px;box-shadow:0 4px 12px rgba(100,52,208,.18);'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.4'><path d='M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v6M14 20h6'/></svg>QR-Code generieren</span><svg width='20' height='14' viewBox='0 0 28 16' fill='none' stroke='#b9a6ec' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M2 8h22M18 3l6 5-6 5'/></svg><div style='display:grid;grid-template-columns:repeat(5,5px);grid-template-rows:repeat(5,5px);gap:2px;'><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#6434d0;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div></div></div>",
    image: null,
  },
  {
    id: 156,
    title: 'Stil, Farbe und Format anpassen',
    description:
      'Passen Sie Stil und Farbe des QR-Codes an Ihre Marke an und wählen Sie dann das Download-Format für Druck oder Bildschirm.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:9px;'><span style='font-size:11.5px;line-height:1;font-weight:600;color:#101828;width:56px;'>Farbe</span><span style='display:flex;gap:6px;'><span style='width:18px;height:18px;border-radius:50%;background:#6434d0;border:2px solid #fff;box-shadow:0 0 0 1.5px #6434d0;'></span><span style='width:18px;height:18px;border-radius:50%;background:#101828;'></span><span style='width:18px;height:18px;border-radius:50%;background:#0e7090;'></span></span></div><div style='display:flex;align-items:center;gap:9px;'><span style='font-size:11.5px;line-height:1;font-weight:600;color:#101828;width:56px;'>Format</span><span style='display:flex;gap:5px;'><span style='font-size:9.5px;line-height:1;font-weight:700;color:#472594;background:#f0ebfa;border-radius:6px;padding:4px 8px;'>PNG</span><span style='font-size:9.5px;line-height:1;font-weight:700;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:6px;padding:4px 8px;'>SVG</span></span></div></div>",
    image: null,
  },
  {
    id: 157,
    title: 'Herunterladen und überall teilen',
    description:
      'Laden Sie Ihren QR-Code herunter und fügen Sie ihn in Flyer, Poster, Einladungen, Verpackungen oder E-Mails ein. Die Leute scannen ihn, um das Formular zu öffnen, und ihre Antworten landen in Formester.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><div style='font-size:12px;line-height:1.2;font-weight:600;color:#101828;'>Auf Postern, Flyern und Verpackungen</div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 4844,
    text: 'Bringen Sie Ihr scanbares Formular ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4848,
    text: 'dorthin, wo die Leute ohnehin sind',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 657,
    tag: 'Events und Anmeldungen',
    tagColor: 'violet',
    title: 'Anmeldungen auf Einladungen und Postern',
    body: 'Bei Hochzeiten, Workshops und Firmenveranstaltungen sind Zusagen mühsam einzusammeln. Setzen Sie einen QR-Code für die Anmeldung auf Einladungen oder Poster, und Gäste bestätigen ihre Teilnahme in Sekunden per Handy.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 659,
    tag: 'Feedback',
    tagColor: 'blue',
    title: 'Feedback genau dort, wo es entsteht',
    body: 'Platzieren Sie einen QR-Code für eine Feedback-Umfrage an Ladenausgängen, auf Kassenbons, auf Tischen oder auf Verpackungen. Kundinnen und Kunden scannen und teilen ihre Meinung sofort, sodass Sie deutlich mehr Antworten erhalten.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 658,
    tag: 'Spendensammlung',
    tagColor: 'green',
    title: 'Spenden mit einem einzigen Scan',
    body: 'Verknüpfen Sie ein Spendenformular mit einem QR-Code und drucken Sie ihn auf Flyer, Banner oder Veranstaltungsprogramme. Unterstützende scannen und spenden sofort, ideal für Spendenaktionen und Offline-Kampagnen.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 660,
    tag: 'Bildung',
    tagColor: 'amber',
    title: 'Umfragen im Unterricht oder im Workshop',
    body: 'Verteilen Sie eine Umfrage per QR-Code im Unterricht, in einer Sitzung oder in einem Workshop. Teilnehmende scannen und füllen sie sofort auf dem eigenen Gerät aus. Das steigert die Beteiligung und beschleunigt die Datenerhebung.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4847,
    text: 'Teams teilen Formulare mit Formester per QR-Code',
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
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Beitragseinreichungen, die Erfassung von Leads, Feedback und Umfragen. Einfacher geht es nicht.',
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
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und langsam zu erlernen. Formester dagegen war super einfach einzurichten, und die Bedienung ist nahtlos! Ich kann es nur empfehlen!',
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
      'Der KI-Formular-Generator von Formester hat verändert, wie schnell wir Formulare bauen. Der Drag-and-drop-Builder zusammen mit KI-generierten Vorlagen bedeutet, dass ich eine Umfrage in Minuten statt in Stunden aufsetzen kann. Bedingte Logik, Datei-Uploads und nahtlose Integrationen machen das Tool unglaublich vielseitig, und mit den Anpassungsoptionen passt jedes Formular perfekt zu unserem Branding. Auch das Support-Team ist hervorragend. Es ist das einzige Formular- und Umfrage-Tool, das wir empfehlen.',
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
      'Ich nutze Formester zum Erstellen meiner Formulare und bin rundum beeindruckt. Die Plattform bietet viele Funktionen … Was Formester wirklich auszeichnet, ist der hervorragende Kundenservice (Antworten meist innerhalb von 10 Minuten). Auch die Preise sind sehr fair … Absolut empfehlenswert!\n',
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
      'Formester ist eines der besten unterschätzten Umfrage-Tools, die es gibt … Es lässt sich extrem gut anpassen … Der Support ist großartig … Ich empfehle es uneingeschränkt allen, die eine Alternative zu den üblichen Formular-Erstellern suchen.',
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
    comment: 'Formester gefällt mir sehr. Es ist übersichtlich und unkompliziert und macht gut, was es tun soll.',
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
    text: 'Häufige Fragen zum QR-Code-Generator',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2418,
    header: 'Wie erstelle ich einen QR-Code für mein Formular?',
    body: 'Erstellen Sie Ihr Formular, Ihre Umfrage oder Ihre Anmeldeseite in Formester und nutzen Sie dann die Option „QR-Code generieren“, um einen QR-Code dafür zu erstellen. Passen Sie den Stil an, laden Sie ihn herunter und platzieren Sie ihn überall dort, wo die Leute ihn scannen und Ihr Formular öffnen können.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2423,
    header: 'Kann ich kostenlos einen QR-Code für Veranstaltungsanmeldungen erstellen?',
    body: 'Ja. Sie können kostenlos einen QR-Code für Veranstaltungsanmeldungen, Hochzeiten oder Treffen erstellen. Gäste scannen ihn mit der Handykamera und bestätigen ihre Teilnahme in Sekunden, ohne Link zum Eintippen und ohne App-Installation.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2420,
    header: 'Wo kann ich meinen QR-Code nach dem Erstellen verwenden?',
    body: 'Überall, wo ihn Leute sehen können. Fügen Sie ihn in Poster, Flyer, Einladungen, Verpackungen, Tischaufsteller, E-Mails, Websites oder Social Media ein. Wer ihn scannt, gelangt direkt zu Ihrem Formular oder Ihrer Seite.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2421,
    header: 'Kann ich das Design meines QR-Codes anpassen?',
    body: 'Ja. Sie können Stil, Farbe und Format des QR-Codes anpassen und ihn so herunterladen, dass er zu Ihrer Marke oder Ihrem Druckdesign passt.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2422,
    header: 'Ist der QR-Code-Generator kostenlos?',
    body: 'Ja. Sie können QR-Codes für Ihre Formulare, Umfragen und Anmeldeseiten kostenlos erstellen und herunterladen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2419,
    header: 'Funktioniert der QR-Code auf allen Geräten?',
    body: 'Ja. QR-Codes lassen sich mit jeder Smartphone-Kamera oder QR-Scanner-App scannen und funktionieren reibungslos auf iPhone, Android und Tablets.',
    body_markdown: null,
    list: [],
  },
]
const c7_description =
  'Erstellen Sie einen QR-Code für Ihr Formular, Ihre Umfrage oder Ihre Anmeldung, passen Sie ihn an und laden Sie ihn für Poster, Flyer oder Verpackungen herunter. Die Leute scannen ihn, um das Formular zu öffnen und sofort zu antworten.'
const c7_buttons = [
  {
    id: 1596,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1597,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

const TITLE = 'QR-Code-Generator für Formulare und Umfragen | Formester'
const DESCRIPTION =
  'QR-Code-Generator für Formulare: Machen Sie jedes Formular zum QR-Code, passen Sie ihn an und laden Sie ihn für Poster, Flyer oder Verpackungen herunter.'
const PAGE_URL = 'https://formester.com/de/qr-code-generator/'
const META_IMAGE =
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_qr_code_generator_feature_page_hero_image_7965672c7a.png'

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-15T10:45:45.017Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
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
      content: ['QR-Code-Generator', 'QR-Code erstellen', 'QR-Code für Formular', 'QR-Code Generator kostenlos'],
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
        name: 'Wie erstelle ich einen QR-Code für mein Formular?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Erstellen Sie Ihr Formular, Ihre Umfrage oder Ihre Anmeldeseite in Formester und nutzen Sie dann die Option „QR-Code generieren“, um einen QR-Code dafür zu erstellen. Passen Sie den Stil an, laden Sie ihn herunter und platzieren Sie ihn überall dort, wo die Leute ihn scannen und Ihr Formular öffnen können.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann ich kostenlos einen QR-Code für Veranstaltungsanmeldungen erstellen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Sie können kostenlos einen QR-Code für Veranstaltungsanmeldungen, Hochzeiten oder Treffen erstellen. Gäste scannen ihn mit der Handykamera und bestätigen ihre Teilnahme in Sekunden, ohne Link zum Eintippen und ohne App-Installation.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Wo kann ich meinen QR-Code nach dem Erstellen verwenden?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Überall, wo ihn Leute sehen können. Fügen Sie ihn in Poster, Flyer, Einladungen, Verpackungen, Tischaufsteller, E-Mails, Websites oder Social Media ein. Wer ihn scannt, gelangt direkt zu Ihrem Formular oder Ihrer Seite.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann ich das Design meines QR-Codes anpassen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Sie können Stil, Farbe und Format des QR-Codes anpassen und ihn so herunterladen, dass er zu Ihrer Marke oder Ihrem Druckdesign passt.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Ist der QR-Code-Generator kostenlos?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Sie können QR-Codes für Ihre Formulare, Umfragen und Anmeldeseiten kostenlos erstellen und herunterladen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Funktioniert der QR-Code auf allen Geräten?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. QR-Codes lassen sich mit jeder Smartphone-Kamera oder QR-Scanner-App scannen und funktionieren reibungslos auf iPhone, Android und Tablets.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
