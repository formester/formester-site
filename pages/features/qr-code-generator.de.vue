<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="Kostenlos starten. Der QR-Code-Generator ist in jedem Tarif enthalten."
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

    <StickyStepsSection
      badge="RSVP-QR-Code"
      heading="So erstellen Sie einen RSVP-QR-Code"
      description="Einen langen Link von einer Papiereinladung abzutippen dauert, und manche Gäste lassen es dann ganz. Mit einem QR-Code öffnet sich Ihr RSVP-Formular direkt nach dem Scannen. Mit denselben Schritten geht es auch für eine Umfrage, eine Anmeldung oder ein Feedback-Formular."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    >
      <template #body="{ step }">
        <template v-if="step.link">
          {{ step.before }}<NuxtLink :to="lp(step.link)" class="qr-step-link">{{ step.linkText }}</NuxtLink
          >{{ step.description }}
        </template>
        <template v-else>{{ step.description }}</template>
      </template>
    </StickyStepsSection>

    <CardGrid
      eyebrow="Druck"
      description="Einen gedruckten Code können Sie nicht mehr ändern. Prüfen Sie deshalb vorher diese Punkte."
      columns="4"
      :title="printTitle"
      :cards="printCards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Das bekommen Sie"
      :description="c2_description"
      columns="4"
      background="var(--bg-grey-50)"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Wo er überzeugt"
      description="Die Leute scannen den Code auf einem Poster, einem Tisch oder einer Verpackung, und Ihr Formular öffnet sich auf ihrem Handy."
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
      heading="Erstellen Sie Ihren RSVP-QR-Code"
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

const HERO_QR =
  "<svg viewBox='0 0 21 21' width='100%' height='100%' shape-rendering='crispEdges' style='display:block;'><rect x='0' y='0' width='1' height='1' fill='#101828'/><rect x='1' y='0' width='1' height='1' fill='#101828'/><rect x='2' y='0' width='1' height='1' fill='#101828'/><rect x='3' y='0' width='1' height='1' fill='#101828'/><rect x='4' y='0' width='1' height='1' fill='#101828'/><rect x='5' y='0' width='1' height='1' fill='#101828'/><rect x='6' y='0' width='1' height='1' fill='#101828'/><rect x='11' y='0' width='1' height='1' fill='#6434d0'/><rect x='12' y='0' width='1' height='1' fill='#101828'/><rect x='14' y='0' width='1' height='1' fill='#101828'/><rect x='15' y='0' width='1' height='1' fill='#101828'/><rect x='16' y='0' width='1' height='1' fill='#101828'/><rect x='17' y='0' width='1' height='1' fill='#101828'/><rect x='18' y='0' width='1' height='1' fill='#101828'/><rect x='19' y='0' width='1' height='1' fill='#101828'/><rect x='20' y='0' width='1' height='1' fill='#101828'/><rect x='0' y='1' width='1' height='1' fill='#101828'/><rect x='6' y='1' width='1' height='1' fill='#101828'/><rect x='10' y='1' width='1' height='1' fill='#6434d0'/><rect x='14' y='1' width='1' height='1' fill='#101828'/><rect x='20' y='1' width='1' height='1' fill='#101828'/><rect x='0' y='2' width='1' height='1' fill='#101828'/><rect x='2' y='2' width='1' height='1' fill='#101828'/><rect x='3' y='2' width='1' height='1' fill='#101828'/><rect x='4' y='2' width='1' height='1' fill='#101828'/><rect x='6' y='2' width='1' height='1' fill='#101828'/><rect x='8' y='2' width='1' height='1' fill='#101828'/><rect x='9' y='2' width='1' height='1' fill='#6434d0'/><rect x='14' y='2' width='1' height='1' fill='#101828'/><rect x='16' y='2' width='1' height='1' fill='#101828'/><rect x='17' y='2' width='1' height='1' fill='#101828'/><rect x='18' y='2' width='1' height='1' fill='#101828'/><rect x='20' y='2' width='1' height='1' fill='#101828'/><rect x='0' y='3' width='1' height='1' fill='#101828'/><rect x='2' y='3' width='1' height='1' fill='#101828'/><rect x='3' y='3' width='1' height='1' fill='#101828'/><rect x='4' y='3' width='1' height='1' fill='#101828'/><rect x='6' y='3' width='1' height='1' fill='#101828'/><rect x='11' y='3' width='1' height='1' fill='#101828'/><rect x='12' y='3' width='1' height='1' fill='#101828'/><rect x='14' y='3' width='1' height='1' fill='#101828'/><rect x='16' y='3' width='1' height='1' fill='#101828'/><rect x='17' y='3' width='1' height='1' fill='#101828'/><rect x='18' y='3' width='1' height='1' fill='#101828'/><rect x='20' y='3' width='1' height='1' fill='#101828'/><rect x='0' y='4' width='1' height='1' fill='#101828'/><rect x='2' y='4' width='1' height='1' fill='#101828'/><rect x='3' y='4' width='1' height='1' fill='#101828'/><rect x='4' y='4' width='1' height='1' fill='#101828'/><rect x='6' y='4' width='1' height='1' fill='#101828'/><rect x='8' y='4' width='1' height='1' fill='#101828'/><rect x='10' y='4' width='1' height='1' fill='#101828'/><rect x='11' y='4' width='1' height='1' fill='#101828'/><rect x='14' y='4' width='1' height='1' fill='#101828'/><rect x='16' y='4' width='1' height='1' fill='#101828'/><rect x='17' y='4' width='1' height='1' fill='#101828'/><rect x='18' y='4' width='1' height='1' fill='#101828'/><rect x='20' y='4' width='1' height='1' fill='#101828'/><rect x='0' y='5' width='1' height='1' fill='#101828'/><rect x='6' y='5' width='1' height='1' fill='#101828'/><rect x='8' y='5' width='1' height='1' fill='#101828'/><rect x='9' y='5' width='1' height='1' fill='#101828'/><rect x='10' y='5' width='1' height='1' fill='#101828'/><rect x='14' y='5' width='1' height='1' fill='#101828'/><rect x='20' y='5' width='1' height='1' fill='#101828'/><rect x='0' y='6' width='1' height='1' fill='#101828'/><rect x='1' y='6' width='1' height='1' fill='#101828'/><rect x='2' y='6' width='1' height='1' fill='#101828'/><rect x='3' y='6' width='1' height='1' fill='#101828'/><rect x='4' y='6' width='1' height='1' fill='#101828'/><rect x='5' y='6' width='1' height='1' fill='#101828'/><rect x='6' y='6' width='1' height='1' fill='#101828'/><rect x='8' y='6' width='1' height='1' fill='#101828'/><rect x='10' y='6' width='1' height='1' fill='#101828'/><rect x='12' y='6' width='1' height='1' fill='#101828'/><rect x='14' y='6' width='1' height='1' fill='#101828'/><rect x='15' y='6' width='1' height='1' fill='#101828'/><rect x='16' y='6' width='1' height='1' fill='#101828'/><rect x='17' y='6' width='1' height='1' fill='#101828'/><rect x='18' y='6' width='1' height='1' fill='#101828'/><rect x='19' y='6' width='1' height='1' fill='#101828'/><rect x='20' y='6' width='1' height='1' fill='#101828'/><rect x='10' y='7' width='1' height='1' fill='#101828'/><rect x='11' y='7' width='1' height='1' fill='#101828'/><rect x='12' y='7' width='1' height='1' fill='#101828'/><rect x='2' y='8' width='1' height='1' fill='#101828'/><rect x='3' y='8' width='1' height='1' fill='#6434d0'/><rect x='6' y='8' width='1' height='1' fill='#101828'/><rect x='8' y='8' width='1' height='1' fill='#101828'/><rect x='9' y='8' width='1' height='1' fill='#101828'/><rect x='13' y='8' width='1' height='1' fill='#101828'/><rect x='14' y='8' width='1' height='1' fill='#6434d0'/><rect x='15' y='8' width='1' height='1' fill='#101828'/><rect x='16' y='8' width='1' height='1' fill='#101828'/><rect x='19' y='8' width='1' height='1' fill='#101828'/><rect x='20' y='8' width='1' height='1' fill='#101828'/><rect x='1' y='9' width='1' height='1' fill='#101828'/><rect x='5' y='9' width='1' height='1' fill='#101828'/><rect x='7' y='9' width='1' height='1' fill='#101828'/><rect x='12' y='9' width='1' height='1' fill='#101828'/><rect x='13' y='9' width='1' height='1' fill='#6434d0'/><rect x='14' y='9' width='1' height='1' fill='#101828'/><rect x='17' y='9' width='1' height='1' fill='#101828'/><rect x='18' y='9' width='1' height='1' fill='#101828'/><rect x='19' y='9' width='1' height='1' fill='#101828'/><rect x='0' y='10' width='1' height='1' fill='#101828'/><rect x='4' y='10' width='1' height='1' fill='#101828'/><rect x='5' y='10' width='1' height='1' fill='#101828'/><rect x='6' y='10' width='1' height='1' fill='#101828'/><rect x='7' y='10' width='1' height='1' fill='#101828'/><rect x='11' y='10' width='1' height='1' fill='#101828'/><rect x='12' y='10' width='1' height='1' fill='#6434d0'/><rect x='16' y='10' width='1' height='1' fill='#101828'/><rect x='17' y='10' width='1' height='1' fill='#101828'/><rect x='18' y='10' width='1' height='1' fill='#101828'/><rect x='19' y='10' width='1' height='1' fill='#101828'/><rect x='0' y='11' width='1' height='1' fill='#6434d0'/><rect x='3' y='11' width='1' height='1' fill='#101828'/><rect x='4' y='11' width='1' height='1' fill='#101828'/><rect x='8' y='11' width='1' height='1' fill='#101828'/><rect x='9' y='11' width='1' height='1' fill='#101828'/><rect x='10' y='11' width='1' height='1' fill='#101828'/><rect x='15' y='11' width='1' height='1' fill='#101828'/><rect x='16' y='11' width='1' height='1' fill='#101828'/><rect x='19' y='11' width='1' height='1' fill='#101828'/><rect x='20' y='11' width='1' height='1' fill='#101828'/><rect x='1' y='12' width='1' height='1' fill='#101828'/><rect x='2' y='12' width='1' height='1' fill='#101828'/><rect x='3' y='12' width='1' height='1' fill='#101828'/><rect x='6' y='12' width='1' height='1' fill='#101828'/><rect x='7' y='12' width='1' height='1' fill='#101828'/><rect x='9' y='12' width='1' height='1' fill='#101828'/><rect x='11' y='12' width='1' height='1' fill='#101828'/><rect x='12' y='12' width='1' height='1' fill='#101828'/><rect x='13' y='12' width='1' height='1' fill='#101828'/><rect x='14' y='12' width='1' height='1' fill='#101828'/><rect x='18' y='12' width='1' height='1' fill='#101828'/><rect x='19' y='12' width='1' height='1' fill='#101828'/><rect x='20' y='12' width='1' height='1' fill='#101828'/><rect x='10' y='13' width='1' height='1' fill='#101828'/><rect x='11' y='13' width='1' height='1' fill='#101828'/><rect x='12' y='13' width='1' height='1' fill='#101828'/><rect x='13' y='13' width='1' height='1' fill='#101828'/><rect x='16' y='13' width='1' height='1' fill='#101828'/><rect x='17' y='13' width='1' height='1' fill='#101828'/><rect x='18' y='13' width='1' height='1' fill='#101828'/><rect x='0' y='14' width='1' height='1' fill='#101828'/><rect x='1' y='14' width='1' height='1' fill='#101828'/><rect x='2' y='14' width='1' height='1' fill='#101828'/><rect x='3' y='14' width='1' height='1' fill='#101828'/><rect x='4' y='14' width='1' height='1' fill='#101828'/><rect x='5' y='14' width='1' height='1' fill='#101828'/><rect x='6' y='14' width='1' height='1' fill='#101828'/><rect x='10' y='14' width='1' height='1' fill='#101828'/><rect x='11' y='14' width='1' height='1' fill='#101828'/><rect x='15' y='14' width='1' height='1' fill='#101828'/><rect x='16' y='14' width='1' height='1' fill='#101828'/><rect x='20' y='14' width='1' height='1' fill='#101828'/><rect x='0' y='15' width='1' height='1' fill='#101828'/><rect x='6' y='15' width='1' height='1' fill='#101828'/><rect x='8' y='15' width='1' height='1' fill='#101828'/><rect x='9' y='15' width='1' height='1' fill='#101828'/><rect x='13' y='15' width='1' height='1' fill='#101828'/><rect x='14' y='15' width='1' height='1' fill='#101828'/><rect x='15' y='15' width='1' height='1' fill='#101828'/><rect x='19' y='15' width='1' height='1' fill='#101828'/><rect x='0' y='16' width='1' height='1' fill='#101828'/><rect x='2' y='16' width='1' height='1' fill='#101828'/><rect x='3' y='16' width='1' height='1' fill='#101828'/><rect x='4' y='16' width='1' height='1' fill='#101828'/><rect x='6' y='16' width='1' height='1' fill='#101828'/><rect x='10' y='16' width='1' height='1' fill='#101828'/><rect x='11' y='16' width='1' height='1' fill='#101828'/><rect x='12' y='16' width='1' height='1' fill='#101828'/><rect x='17' y='16' width='1' height='1' fill='#6434d0'/><rect x='18' y='16' width='1' height='1' fill='#101828'/><rect x='19' y='16' width='1' height='1' fill='#101828'/><rect x='0' y='17' width='1' height='1' fill='#101828'/><rect x='2' y='17' width='1' height='1' fill='#101828'/><rect x='3' y='17' width='1' height='1' fill='#101828'/><rect x='4' y='17' width='1' height='1' fill='#101828'/><rect x='6' y='17' width='1' height='1' fill='#101828'/><rect x='9' y='17' width='1' height='1' fill='#101828'/><rect x='10' y='17' width='1' height='1' fill='#101828'/><rect x='12' y='17' width='1' height='1' fill='#101828'/><rect x='15' y='17' width='1' height='1' fill='#101828'/><rect x='16' y='17' width='1' height='1' fill='#6434d0'/><rect x='17' y='17' width='1' height='1' fill='#101828'/><rect x='20' y='17' width='1' height='1' fill='#101828'/><rect x='0' y='18' width='1' height='1' fill='#101828'/><rect x='2' y='18' width='1' height='1' fill='#101828'/><rect x='3' y='18' width='1' height='1' fill='#101828'/><rect x='4' y='18' width='1' height='1' fill='#101828'/><rect x='6' y='18' width='1' height='1' fill='#101828'/><rect x='8' y='18' width='1' height='1' fill='#101828'/><rect x='9' y='18' width='1' height='1' fill='#101828'/><rect x='12' y='18' width='1' height='1' fill='#101828'/><rect x='13' y='18' width='1' height='1' fill='#101828'/><rect x='14' y='18' width='1' height='1' fill='#101828'/><rect x='15' y='18' width='1' height='1' fill='#6434d0'/><rect x='19' y='18' width='1' height='1' fill='#101828'/><rect x='20' y='18' width='1' height='1' fill='#101828'/><rect x='0' y='19' width='1' height='1' fill='#101828'/><rect x='6' y='19' width='1' height='1' fill='#101828'/><rect x='11' y='19' width='1' height='1' fill='#101828'/><rect x='12' y='19' width='1' height='1' fill='#101828'/><rect x='13' y='19' width='1' height='1' fill='#101828'/><rect x='17' y='19' width='1' height='1' fill='#101828'/><rect x='18' y='19' width='1' height='1' fill='#101828'/><rect x='0' y='20' width='1' height='1' fill='#101828'/><rect x='1' y='20' width='1' height='1' fill='#101828'/><rect x='2' y='20' width='1' height='1' fill='#101828'/><rect x='3' y='20' width='1' height='1' fill='#101828'/><rect x='4' y='20' width='1' height='1' fill='#101828'/><rect x='5' y='20' width='1' height='1' fill='#101828'/><rect x='6' y='20' width='1' height='1' fill='#101828'/><rect x='8' y='20' width='1' height='1' fill='#101828'/><rect x='10' y='20' width='1' height='1' fill='#101828'/><rect x='11' y='20' width='1' height='1' fill='#101828'/><rect x='12' y='20' width='1' height='1' fill='#101828'/><rect x='15' y='20' width='1' height='1' fill='#101828'/><rect x='16' y='20' width='1' height='1' fill='#101828'/><rect x='17' y='20' width='1' height='1' fill='#101828'/><rect x='18' y='20' width='1' height='1' fill='#101828'/></svg>"

const c0_description =
  'Sie laden zu einer Veranstaltung ein und müssen wissen, wer kommt. Erstellen Sie in Formester ein RSVP-Formular und machen Sie daraus einen QR-Code für Ihre Einladung. Ihre Gäste scannen ihn, das Formular öffnet sich auf dem Handy, und Sie sehen alle Zu- und Absagen an einem Ort. Mit Umfragen und Feedback-Formularen geht das genauso.'
const c0_mockupHtml =
  "\u003Cstyle>@keyframes qr-scan{0%,8%{top:6%;opacity:0}14%{opacity:1}50%{top:88%;opacity:1}56%{opacity:0}100%{top:88%;opacity:0}}@keyframes qr-phone{0%,52%{opacity:0;transform:translateY(10px) scale(.97)}66%,100%{opacity:1;transform:translateY(0) scale(1)}}@keyframes qr-beam{0%,52%{opacity:0}66%,100%{opacity:1}}@keyframes qr-blank{0%,60%{opacity:1}70%,100%{opacity:0}}.qr-line{animation:qr-scan 5.5s ease-in-out infinite}.qr-phoneform{animation:qr-phone 5.5s ease-in-out infinite}.qr-beam{animation:qr-beam 5.5s ease-in-out infinite}.qr-blank{animation:qr-blank 5.5s ease-in-out infinite}@media (max-width:400px){.qr-hero{zoom:.85}}@media (prefers-reduced-motion:reduce){.qr-line{animation:none;opacity:0}.qr-phoneform{animation:none;opacity:1;transform:none}.qr-beam{animation:none;opacity:1}.qr-blank{animation:none;opacity:0}}\u003C/style><div class='qr-hero' style='display:grid;grid-template-columns:auto auto auto;gap:14px;align-items:center;justify-content:center;max-width:560px;margin:0 auto;'><div style='background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.14),0 8px 24px rgba(15,14,26,.06);padding:16px;'><div style='font-size:9px;line-height:1;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#6434d0;margin-bottom:10px;text-align:center;'>Zum Öffnen scannen</div><div style='position:relative;width:140px;height:140px;margin:0 auto;background:#fff;border-radius:8px;overflow:hidden;'><div style='position:absolute;inset:9px;'><svg viewBox='0 0 21 21' width='100%' height='100%' shape-rendering='crispEdges' style='display:block;'><rect x='0' y='0' width='1' height='1' fill='#101828'/><rect x='1' y='0' width='1' height='1' fill='#101828'/><rect x='2' y='0' width='1' height='1' fill='#101828'/><rect x='3' y='0' width='1' height='1' fill='#101828'/><rect x='4' y='0' width='1' height='1' fill='#101828'/><rect x='5' y='0' width='1' height='1' fill='#101828'/><rect x='6' y='0' width='1' height='1' fill='#101828'/><rect x='11' y='0' width='1' height='1' fill='#6434d0'/><rect x='12' y='0' width='1' height='1' fill='#101828'/><rect x='14' y='0' width='1' height='1' fill='#101828'/><rect x='15' y='0' width='1' height='1' fill='#101828'/><rect x='16' y='0' width='1' height='1' fill='#101828'/><rect x='17' y='0' width='1' height='1' fill='#101828'/><rect x='18' y='0' width='1' height='1' fill='#101828'/><rect x='19' y='0' width='1' height='1' fill='#101828'/><rect x='20' y='0' width='1' height='1' fill='#101828'/><rect x='0' y='1' width='1' height='1' fill='#101828'/><rect x='6' y='1' width='1' height='1' fill='#101828'/><rect x='10' y='1' width='1' height='1' fill='#6434d0'/><rect x='14' y='1' width='1' height='1' fill='#101828'/><rect x='20' y='1' width='1' height='1' fill='#101828'/><rect x='0' y='2' width='1' height='1' fill='#101828'/><rect x='2' y='2' width='1' height='1' fill='#101828'/><rect x='3' y='2' width='1' height='1' fill='#101828'/><rect x='4' y='2' width='1' height='1' fill='#101828'/><rect x='6' y='2' width='1' height='1' fill='#101828'/><rect x='8' y='2' width='1' height='1' fill='#101828'/><rect x='9' y='2' width='1' height='1' fill='#6434d0'/><rect x='14' y='2' width='1' height='1' fill='#101828'/><rect x='16' y='2' width='1' height='1' fill='#101828'/><rect x='17' y='2' width='1' height='1' fill='#101828'/><rect x='18' y='2' width='1' height='1' fill='#101828'/><rect x='20' y='2' width='1' height='1' fill='#101828'/><rect x='0' y='3' width='1' height='1' fill='#101828'/><rect x='2' y='3' width='1' height='1' fill='#101828'/><rect x='3' y='3' width='1' height='1' fill='#101828'/><rect x='4' y='3' width='1' height='1' fill='#101828'/><rect x='6' y='3' width='1' height='1' fill='#101828'/><rect x='11' y='3' width='1' height='1' fill='#101828'/><rect x='12' y='3' width='1' height='1' fill='#101828'/><rect x='14' y='3' width='1' height='1' fill='#101828'/><rect x='16' y='3' width='1' height='1' fill='#101828'/><rect x='17' y='3' width='1' height='1' fill='#101828'/><rect x='18' y='3' width='1' height='1' fill='#101828'/><rect x='20' y='3' width='1' height='1' fill='#101828'/><rect x='0' y='4' width='1' height='1' fill='#101828'/><rect x='2' y='4' width='1' height='1' fill='#101828'/><rect x='3' y='4' width='1' height='1' fill='#101828'/><rect x='4' y='4' width='1' height='1' fill='#101828'/><rect x='6' y='4' width='1' height='1' fill='#101828'/><rect x='8' y='4' width='1' height='1' fill='#101828'/><rect x='10' y='4' width='1' height='1' fill='#101828'/><rect x='11' y='4' width='1' height='1' fill='#101828'/><rect x='14' y='4' width='1' height='1' fill='#101828'/><rect x='16' y='4' width='1' height='1' fill='#101828'/><rect x='17' y='4' width='1' height='1' fill='#101828'/><rect x='18' y='4' width='1' height='1' fill='#101828'/><rect x='20' y='4' width='1' height='1' fill='#101828'/><rect x='0' y='5' width='1' height='1' fill='#101828'/><rect x='6' y='5' width='1' height='1' fill='#101828'/><rect x='8' y='5' width='1' height='1' fill='#101828'/><rect x='9' y='5' width='1' height='1' fill='#101828'/><rect x='10' y='5' width='1' height='1' fill='#101828'/><rect x='14' y='5' width='1' height='1' fill='#101828'/><rect x='20' y='5' width='1' height='1' fill='#101828'/><rect x='0' y='6' width='1' height='1' fill='#101828'/><rect x='1' y='6' width='1' height='1' fill='#101828'/><rect x='2' y='6' width='1' height='1' fill='#101828'/><rect x='3' y='6' width='1' height='1' fill='#101828'/><rect x='4' y='6' width='1' height='1' fill='#101828'/><rect x='5' y='6' width='1' height='1' fill='#101828'/><rect x='6' y='6' width='1' height='1' fill='#101828'/><rect x='8' y='6' width='1' height='1' fill='#101828'/><rect x='10' y='6' width='1' height='1' fill='#101828'/><rect x='12' y='6' width='1' height='1' fill='#101828'/><rect x='14' y='6' width='1' height='1' fill='#101828'/><rect x='15' y='6' width='1' height='1' fill='#101828'/><rect x='16' y='6' width='1' height='1' fill='#101828'/><rect x='17' y='6' width='1' height='1' fill='#101828'/><rect x='18' y='6' width='1' height='1' fill='#101828'/><rect x='19' y='6' width='1' height='1' fill='#101828'/><rect x='20' y='6' width='1' height='1' fill='#101828'/><rect x='10' y='7' width='1' height='1' fill='#101828'/><rect x='11' y='7' width='1' height='1' fill='#101828'/><rect x='12' y='7' width='1' height='1' fill='#101828'/><rect x='2' y='8' width='1' height='1' fill='#101828'/><rect x='3' y='8' width='1' height='1' fill='#6434d0'/><rect x='6' y='8' width='1' height='1' fill='#101828'/><rect x='8' y='8' width='1' height='1' fill='#101828'/><rect x='9' y='8' width='1' height='1' fill='#101828'/><rect x='13' y='8' width='1' height='1' fill='#101828'/><rect x='14' y='8' width='1' height='1' fill='#6434d0'/><rect x='15' y='8' width='1' height='1' fill='#101828'/><rect x='16' y='8' width='1' height='1' fill='#101828'/><rect x='19' y='8' width='1' height='1' fill='#101828'/><rect x='20' y='8' width='1' height='1' fill='#101828'/><rect x='1' y='9' width='1' height='1' fill='#101828'/><rect x='5' y='9' width='1' height='1' fill='#101828'/><rect x='7' y='9' width='1' height='1' fill='#101828'/><rect x='12' y='9' width='1' height='1' fill='#101828'/><rect x='13' y='9' width='1' height='1' fill='#6434d0'/><rect x='14' y='9' width='1' height='1' fill='#101828'/><rect x='17' y='9' width='1' height='1' fill='#101828'/><rect x='18' y='9' width='1' height='1' fill='#101828'/><rect x='19' y='9' width='1' height='1' fill='#101828'/><rect x='0' y='10' width='1' height='1' fill='#101828'/><rect x='4' y='10' width='1' height='1' fill='#101828'/><rect x='5' y='10' width='1' height='1' fill='#101828'/><rect x='6' y='10' width='1' height='1' fill='#101828'/><rect x='7' y='10' width='1' height='1' fill='#101828'/><rect x='11' y='10' width='1' height='1' fill='#101828'/><rect x='12' y='10' width='1' height='1' fill='#6434d0'/><rect x='16' y='10' width='1' height='1' fill='#101828'/><rect x='17' y='10' width='1' height='1' fill='#101828'/><rect x='18' y='10' width='1' height='1' fill='#101828'/><rect x='19' y='10' width='1' height='1' fill='#101828'/><rect x='0' y='11' width='1' height='1' fill='#6434d0'/><rect x='3' y='11' width='1' height='1' fill='#101828'/><rect x='4' y='11' width='1' height='1' fill='#101828'/><rect x='8' y='11' width='1' height='1' fill='#101828'/><rect x='9' y='11' width='1' height='1' fill='#101828'/><rect x='10' y='11' width='1' height='1' fill='#101828'/><rect x='15' y='11' width='1' height='1' fill='#101828'/><rect x='16' y='11' width='1' height='1' fill='#101828'/><rect x='19' y='11' width='1' height='1' fill='#101828'/><rect x='20' y='11' width='1' height='1' fill='#101828'/><rect x='1' y='12' width='1' height='1' fill='#101828'/><rect x='2' y='12' width='1' height='1' fill='#101828'/><rect x='3' y='12' width='1' height='1' fill='#101828'/><rect x='6' y='12' width='1' height='1' fill='#101828'/><rect x='7' y='12' width='1' height='1' fill='#101828'/><rect x='9' y='12' width='1' height='1' fill='#101828'/><rect x='11' y='12' width='1' height='1' fill='#101828'/><rect x='12' y='12' width='1' height='1' fill='#101828'/><rect x='13' y='12' width='1' height='1' fill='#101828'/><rect x='14' y='12' width='1' height='1' fill='#101828'/><rect x='18' y='12' width='1' height='1' fill='#101828'/><rect x='19' y='12' width='1' height='1' fill='#101828'/><rect x='20' y='12' width='1' height='1' fill='#101828'/><rect x='10' y='13' width='1' height='1' fill='#101828'/><rect x='11' y='13' width='1' height='1' fill='#101828'/><rect x='12' y='13' width='1' height='1' fill='#101828'/><rect x='13' y='13' width='1' height='1' fill='#101828'/><rect x='16' y='13' width='1' height='1' fill='#101828'/><rect x='17' y='13' width='1' height='1' fill='#101828'/><rect x='18' y='13' width='1' height='1' fill='#101828'/><rect x='0' y='14' width='1' height='1' fill='#101828'/><rect x='1' y='14' width='1' height='1' fill='#101828'/><rect x='2' y='14' width='1' height='1' fill='#101828'/><rect x='3' y='14' width='1' height='1' fill='#101828'/><rect x='4' y='14' width='1' height='1' fill='#101828'/><rect x='5' y='14' width='1' height='1' fill='#101828'/><rect x='6' y='14' width='1' height='1' fill='#101828'/><rect x='10' y='14' width='1' height='1' fill='#101828'/><rect x='11' y='14' width='1' height='1' fill='#101828'/><rect x='15' y='14' width='1' height='1' fill='#101828'/><rect x='16' y='14' width='1' height='1' fill='#101828'/><rect x='20' y='14' width='1' height='1' fill='#101828'/><rect x='0' y='15' width='1' height='1' fill='#101828'/><rect x='6' y='15' width='1' height='1' fill='#101828'/><rect x='8' y='15' width='1' height='1' fill='#101828'/><rect x='9' y='15' width='1' height='1' fill='#101828'/><rect x='13' y='15' width='1' height='1' fill='#101828'/><rect x='14' y='15' width='1' height='1' fill='#101828'/><rect x='15' y='15' width='1' height='1' fill='#101828'/><rect x='19' y='15' width='1' height='1' fill='#101828'/><rect x='0' y='16' width='1' height='1' fill='#101828'/><rect x='2' y='16' width='1' height='1' fill='#101828'/><rect x='3' y='16' width='1' height='1' fill='#101828'/><rect x='4' y='16' width='1' height='1' fill='#101828'/><rect x='6' y='16' width='1' height='1' fill='#101828'/><rect x='10' y='16' width='1' height='1' fill='#101828'/><rect x='11' y='16' width='1' height='1' fill='#101828'/><rect x='12' y='16' width='1' height='1' fill='#101828'/><rect x='17' y='16' width='1' height='1' fill='#6434d0'/><rect x='18' y='16' width='1' height='1' fill='#101828'/><rect x='19' y='16' width='1' height='1' fill='#101828'/><rect x='0' y='17' width='1' height='1' fill='#101828'/><rect x='2' y='17' width='1' height='1' fill='#101828'/><rect x='3' y='17' width='1' height='1' fill='#101828'/><rect x='4' y='17' width='1' height='1' fill='#101828'/><rect x='6' y='17' width='1' height='1' fill='#101828'/><rect x='9' y='17' width='1' height='1' fill='#101828'/><rect x='10' y='17' width='1' height='1' fill='#101828'/><rect x='12' y='17' width='1' height='1' fill='#101828'/><rect x='15' y='17' width='1' height='1' fill='#101828'/><rect x='16' y='17' width='1' height='1' fill='#6434d0'/><rect x='17' y='17' width='1' height='1' fill='#101828'/><rect x='20' y='17' width='1' height='1' fill='#101828'/><rect x='0' y='18' width='1' height='1' fill='#101828'/><rect x='2' y='18' width='1' height='1' fill='#101828'/><rect x='3' y='18' width='1' height='1' fill='#101828'/><rect x='4' y='18' width='1' height='1' fill='#101828'/><rect x='6' y='18' width='1' height='1' fill='#101828'/><rect x='8' y='18' width='1' height='1' fill='#101828'/><rect x='9' y='18' width='1' height='1' fill='#101828'/><rect x='12' y='18' width='1' height='1' fill='#101828'/><rect x='13' y='18' width='1' height='1' fill='#101828'/><rect x='14' y='18' width='1' height='1' fill='#101828'/><rect x='15' y='18' width='1' height='1' fill='#6434d0'/><rect x='19' y='18' width='1' height='1' fill='#101828'/><rect x='20' y='18' width='1' height='1' fill='#101828'/><rect x='0' y='19' width='1' height='1' fill='#101828'/><rect x='6' y='19' width='1' height='1' fill='#101828'/><rect x='11' y='19' width='1' height='1' fill='#101828'/><rect x='12' y='19' width='1' height='1' fill='#101828'/><rect x='13' y='19' width='1' height='1' fill='#101828'/><rect x='17' y='19' width='1' height='1' fill='#101828'/><rect x='18' y='19' width='1' height='1' fill='#101828'/><rect x='0' y='20' width='1' height='1' fill='#101828'/><rect x='1' y='20' width='1' height='1' fill='#101828'/><rect x='2' y='20' width='1' height='1' fill='#101828'/><rect x='3' y='20' width='1' height='1' fill='#101828'/><rect x='4' y='20' width='1' height='1' fill='#101828'/><rect x='5' y='20' width='1' height='1' fill='#101828'/><rect x='6' y='20' width='1' height='1' fill='#101828'/><rect x='8' y='20' width='1' height='1' fill='#101828'/><rect x='10' y='20' width='1' height='1' fill='#101828'/><rect x='11' y='20' width='1' height='1' fill='#101828'/><rect x='12' y='20' width='1' height='1' fill='#101828'/><rect x='15' y='20' width='1' height='1' fill='#101828'/><rect x='16' y='20' width='1' height='1' fill='#101828'/><rect x='17' y='20' width='1' height='1' fill='#101828'/><rect x='18' y='20' width='1' height='1' fill='#101828'/></svg></div><div class='qr-line' style='position:absolute;left:6%;right:6%;height:3px;border-radius:3px;background:#6434d0;box-shadow:0 0 10px 2px rgba(100,52,208,.5);'></div></div></div><div class='qr-beam' style='display:flex;flex-direction:column;align-items:center;gap:5px;color:#6434d0;'><svg width='34' height='18' viewBox='0 0 34 18' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M2 9h28M22 3l8 6-8 6'/></svg><span style='font-size:8.5px;line-height:1;font-weight:600;'>öffnet</span></div><div style='width:118px;background:#14121f;border-radius:20px;padding:8px;box-shadow:0 24px 80px rgba(15,14,26,.2),0 8px 24px rgba(15,14,26,.1);'><div style='background:#fff;border-radius:13px;overflow:hidden;'><div style='height:14px;background:#f9fafb;border-bottom:1px solid #eaecf0;display:flex;align-items:center;justify-content:center;'><span style='width:30px;height:4px;border-radius:3px;background:#d0d5dd;'></span></div><div style='padding:11px 11px 13px;position:relative;min-height:118px;'><div class='qr-blank' style='position:absolute;left:11px;right:11px;top:11px;'><div style='height:7px;width:64%;background:#e4e7ec;border-radius:3px;margin-bottom:7px;'></div><div style='height:5px;width:42%;background:#eef0f3;border-radius:3px;'></div></div><div class='qr-phoneform'><div style='font-size:10px;line-height:1.2;font-weight:700;color:#101828;margin-bottom:2px;'>Anmeldung</div><div style='font-size:7px;line-height:1.3;color:#697586;margin-bottom:10px;'>formester.com / anmeldung</div><div style='font-size:7px;line-height:1;color:#475467;margin-bottom:3px;'>Ihr Name</div><div style='height:15px;border:1px solid #d0d5dd;border-radius:5px;margin-bottom:8px;'></div><div style='font-size:7px;line-height:1;color:#475467;margin-bottom:3px;'>Teilnahme?</div><div style='display:flex;gap:5px;margin-bottom:10px;'><div style='flex:1;height:15px;border-radius:5px;background:#6434d0;'></div><div style='flex:1;height:15px;border:1px solid #d0d5dd;border-radius:5px;'></div></div><div style='background:#6434d0;color:#fff;font-size:8px;line-height:1;font-weight:600;text-align:center;border-radius:5px;padding:7px 0;'>Anmelden</div></div></div></div></div></div>"
const c0_title = [
  {
    id: 4850,
    text: 'Kostenloser QR-Code-Generator ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4851,
    text: 'für RSVP, Formulare und Umfragen',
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
  'Jedes Formester-Formular kann einen eigenen QR-Code haben. Sie erstellen, gestalten und laden ihn dort herunter, wo Sie auch das Formular teilen.'
const c2_title = [
  {
    id: 4846,
    text: 'QR-Code erstellen ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4845,
    text: 'für jedes Formular und jede Umfrage',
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
    body: 'Machen Sie jedes veröffentlichte Formular zum QR-Code. Die Leute richten die Handykamera darauf, und das Formular öffnet sich, ohne dass sie eine App installieren müssen.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:12px;'><div style='display:grid;grid-template-columns:repeat(5,7px);grid-template-rows:repeat(5,7px);gap:2px;flex-shrink:0;'><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#6434d0;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div><div></div><div style='background:#14121f;'></div><div style='background:#14121f;'></div></div><svg width='18' height='14' viewBox='0 0 28 16' fill='none' stroke='#6434d0' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M2 8h22M18 3l6 5-6 5'/></svg><div style='font-size:11px;line-height:1.2;font-weight:600;color:#101828;'>Formular öffnet sich</div></div>",
    icon: null,
  },
  {
    id: 654,
    tag: 'Im Markenlook',
    tagColor: 'blue',
    title: 'Stil, Farbe und Format wählen',
    body: 'Wählen Sie aus zwei Stilen, nehmen Sie Schwarz oder die Primärfarbe Ihres Formulars und laden Sie den Code als PNG, JPEG, WebP oder SVG herunter.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:10px;'><div style='display:flex;gap:6px;'><span style='width:18px;height:18px;border-radius:50%;background:#6434d0;border:2px solid #fff;box-shadow:0 0 0 1px #d6ccf2;'></span><span style='width:18px;height:18px;border-radius:50%;background:#101828;'></span></div><span style='width:1px;height:20px;background:#eaecf0;'></span><div style='display:flex;gap:5px;'><span style='font-size:9.5px;line-height:1;font-weight:700;color:#472594;background:#f0ebfa;border-radius:6px;padding:4px 7px;'>PNG</span><span style='font-size:9.5px;line-height:1;font-weight:700;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:6px;padding:4px 7px;'>SVG</span></div></div>",
    icon: null,
  },
  {
    id: 655,
    tag: 'Ohne Einrichtung',
    tagColor: 'amber',
    title: 'Kein zusätzliches Tool',
    body: 'Der QR-Code gehört zu Ihrem Formular. Sie brauchen also kein separates QR-Tool.',
    mockHtml:
      "<div style='display:flex;flex-wrap:wrap;gap:6px;'><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Kein Code</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Kein Extra-Tool</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Ein Klick</span></div>",
    icon: null,
  },
  {
    id: 652,
    tag: 'Auswertung',
    tagColor: 'violet',
    title: 'Scans und Antworten sehen',
    body: 'Die Leute können antworten, während sie noch bei Ihrer Veranstaltung oder in Ihrem Laden sind. Die Auswertung Ihres Formulars zählt die QR-Scans, neben Aufrufen und Antworten.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:10px;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;background:#fff;'><div style='width:40px;height:40px;border-radius:50%;background:conic-gradient(#6434d0 0 76%,#e9e4f5 76% 100%);display:flex;align-items:center;justify-content:center;flex-shrink:0;'><div style='width:27px;height:27px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:9px;line-height:1;font-weight:700;color:#6434d0;'>48</div></div><div style='font-size:11px;line-height:1.4;color:#475467;'><span style='font-weight:700;color:#101828;'>QR-Scans</span></div></div>",
    icon: null,
  },
]
const c3_steps = [
  {
    id: 154,
    title: 'RSVP-Formular erstellen',
    before: 'Beginnen Sie mit der ',
    link: '/templates/rsvp-form-21586/',
    linkText: 'RSVP-Formularvorlage (Englisch)',
    description:
      '. Sie fragt nach dem Namen, ob der Gast kommt, wie viele Personen er mitbringt und was er nicht essen darf. Sie können eine Menüauswahl ergänzen oder Fragen entfernen, die Sie nicht brauchen.',
    rawHtml: `<div style='background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;margin-top:14px;max-width:360px;'><div style='font-size:14px;font-weight:700;color:#101828;margin-bottom:10px;'>RSVP-Formular</div><div style='margin-bottom:9px;'><div style='font-size:11px;color:#475467;margin-bottom:4px;'>Name</div><div style='border:1px solid #d0d5dd;border-radius:7px;padding:7px 9px;font-size:12px;color:#101828;'>Priya Shah</div></div><div style='margin-bottom:9px;'><div style='font-size:11px;color:#475467;margin-bottom:4px;'>Kommen Sie?</div><div style='border:1px solid #d0d5dd;border-radius:7px;padding:7px 9px;font-size:12px;color:#101828;'>Ja, ich komme</div></div><div style='margin-bottom:9px;'><div style='font-size:11px;color:#475467;margin-bottom:4px;'>Anzahl der Gäste</div><div style='border:1px solid #d0d5dd;border-radius:7px;padding:7px 9px;font-size:12px;color:#101828;'>2</div></div></div>`,
  },
  {
    id: 155,
    title: 'QR-Code generieren',
    description:
      'Veröffentlichen Sie das Formular und klicken Sie auf QR-Code generieren. Der Code führt direkt zu Ihrem Formular.',
    rawHtml: `<div style='background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;margin-top:14px;max-width:360px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;'><div><div style='font-size:13px;font-weight:600;color:#101828;'>QR-Code</div><div style='font-size:11.5px;color:#475467;margin-top:3px;line-height:1.4;'>Laden Sie einen QR-Code herunter, der auf Ihr Formular verweist.</div></div><span style='display:inline-block;white-space:nowrap;background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:8px;padding:9px 13px;'>QR-Code generieren</span></div>`,
  },
  {
    id: 156,
    title: 'An Ihre Einladung anpassen',
    description:
      'Wählen Sie einen der zwei Stile. Schalten Sie Primärfarbe verwenden ein, wenn der Code die Farbe Ihres Formulars haben soll.',
    rawHtml: `<div style='background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;margin-top:14px;max-width:360px;'><div style='font-size:12px;font-weight:600;color:#101828;margin-bottom:8px;'>Stile</div><div style='display:flex;gap:10px;'><div style='padding:9px;border-radius:9px;background:#fff;border:2px solid #6434d0;'><div style='width:54px;height:54px;filter:none;'>${HERO_QR}</div></div><div style='padding:9px;border-radius:9px;background:#101828;border:2px solid #eaecf0;'><div style='width:54px;height:54px;filter:grayscale(1) invert(1);'>${HERO_QR}</div></div></div><div style='display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:13px;'><div><div style='font-size:12px;font-weight:600;color:#101828;'>Primärfarbe verwenden</div><div style='font-size:11px;color:#475467;'>Fügt dem QR-Code-Stil Ihre Primärfarbe hinzu.</div></div><span style='width:32px;height:18px;border-radius:999px;background:#d0d5dd;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span></div></div>`,
  },
  {
    id: 157,
    title: 'Für den Druck herunterladen',
    description:
      'Wählen Sie unter Exportformat SVG, wenn der Code auf Papier kommt, denn SVG bleibt in jeder Größe scharf. PNG, JPEG und WebP gibt es auch.',
    rawHtml: `<div style='background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;margin-top:14px;max-width:360px;'><div style='display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;'><span style='font-size:12px;font-weight:600;color:#101828;'>Exportformat</span><span style='border:1px solid #d0d5dd;border-radius:7px;padding:6px 12px;font-size:12px;color:#101828;'>SVG</span></div><span style='display:inline-block;background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:8px;padding:9px 13px;'>QR-Code herunterladen</span></div>`,
  },
  {
    id: 158,
    title: 'Eine Einladung drucken und scannen',
    description:
      'Testen Sie eine gedruckte Einladung mit Ihrem eigenen Handy, bevor Sie den Rest drucken. Danach verschicken Sie die Einladungen, und die Antworten erscheinen in den Ergebnissen Ihres Formulars.',
    rawHtml: `<div style='background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;margin-top:14px;max-width:360px;display:flex;align-items:center;gap:16px;flex-wrap:wrap;background:#fffdf8;'><div style='width:78px;height:78px;flex-shrink:0;'>${HERO_QR}</div><div><div style='font-size:15px;font-weight:600;color:#101828;font-family:Georgia,serif;'>Priya &amp; Sam</div><div style='font-size:11.5px;color:#475467;margin-top:4px;line-height:1.5;'>Scannen und bis 1. März antworten</div></div></div>`,
  },
]
const c3_buttons = [
  {
    id: 1600,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'RSVP-QR-Code erstellen',
    type: 'Primary',
  },
]

const printTitle = [{ text: 'Bevor Sie Ihren RSVP-QR-Code drucken', highlight: false, color: '#475467', bold: false }]
const printCards = [
  {
    title: 'Beim selben Formular bleiben',
    body: 'Der Code enthält den Link zu Ihrem Formular. Die Fragen können Sie auch nach dem Druck noch ändern, solange Sie dasselbe Formular verwenden und es veröffentlicht bleibt.',
  },
  {
    title: 'Auch den Link abdrucken',
    body: 'Manche Gäste können oder möchten keinen Code scannen. Drucken Sie den Formular-Link klein darunter, damit sie ihn eintippen können.',
  },
  {
    title: 'Ein Enddatum festlegen',
    body: 'Ihr Caterer braucht eine endgültige Zahl. Schließen Sie das RSVP-Formular an einem bestimmten Datum oder wenn alle Plätze vergeben sind. Das geht auch im Free-Tarif.',
    link: lp('/features/form-limiter/'),
    linkText: 'Zum Formular-Limit',
  },
  {
    title: 'Gut scannbar halten',
    body: 'Lassen Sie rund um den Code etwas Platz frei und setzen Sie ihn nicht auf eine Falz. Wenn die Farbe Ihres Formulars hell ist, nehmen Sie die schwarze Version.',
  },
]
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
    tag: 'Events',
    tagColor: 'violet',
    title: 'Anmeldung am Eingang',
    body: 'Hängen Sie den Code an die Tür, damit sich die Leute bei der Ankunft mit dem eigenen Handy eintragen können.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 659,
    tag: 'Feedback',
    tagColor: 'blue',
    title: 'Feedback genau dort, wo es entsteht',
    body: 'Platzieren Sie einen QR-Code für eine Feedback-Umfrage an Ladenausgängen, auf Kassenbons, auf Tischen oder auf Verpackungen. Kundinnen und Kunden scannen ihn und antworten, solange der Besuch noch frisch ist.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 658,
    tag: 'Spendensammlung',
    tagColor: 'green',
    title: 'Spenden mit einem einzigen Scan',
    body: 'Verknüpfen Sie ein Spendenformular mit einem QR-Code und drucken Sie ihn auf Flyer, Banner oder Veranstaltungsprogramme. Unterstützende scannen ihn und spenden mit dem Handy.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 660,
    tag: 'Bildung',
    tagColor: 'amber',
    title: 'Umfragen im Unterricht oder im Workshop',
    body: 'Teilen Sie eine Umfrage per QR-Code im Unterricht, in einer Sitzung oder in einem Workshop. Alle scannen ihn und antworten auf dem eigenen Gerät.',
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
    id: 1,
    header: 'Wie erstelle ich einen QR-Code für RSVP?',
    body: 'Erstellen Sie in Formester ein RSVP-Formular und veröffentlichen Sie es. Klicken Sie auf „QR-Code generieren“, wählen Sie einen Stil und laden Sie den Code herunter. Fügen Sie ihn in Ihre Einladung ein, und Ihre Gäste können ihn scannen und antworten.',
  },
  {
    id: 2,
    header: 'Kann ich kostenlos einen RSVP-QR-Code für Veranstaltungen erstellen?',
    body: 'Ja. Im Free-Tarif können Sie das RSVP-Formular bauen, den QR-Code erstellen und ihn herunterladen. Das funktioniert für Hochzeiten, Workshops, Treffen und jede andere Veranstaltung.',
  },
  {
    id: 3,
    header: 'Läuft ein RSVP-QR-Code ab?',
    body: 'Der Code hat kein Enddatum. Er öffnet den Link zu Ihrem Formular und funktioniert deshalb, solange das Formular unter diesem Link veröffentlicht ist.',
  },
  {
    id: 4,
    header: 'Kann ich sehen, wie viele Leute den Code gescannt haben?',
    body: 'Ja. Die Auswertung Ihres Formulars zeigt, wie oft das Formular über den QR-Code geöffnet wurde, neben Aufrufen und Antworten.',
  },
  {
    id: 5,
    header: 'Kann ich das Design meines QR-Codes anpassen?',
    body: 'Ja. Wählen Sie einen von zwei Stilen und nehmen Sie Schwarz oder die Primärfarbe Ihres Formulars. Sie können den Code als PNG, JPEG, WebP oder SVG herunterladen.',
  },
  {
    id: 6,
    header: 'Wie erstelle ich einen QR-Code für mein Formular?',
    body: 'Öffnen Sie Ihr veröffentlichtes Formular und klicken Sie auf „QR-Code generieren“. Wählen Sie Stil und Dateiformat und laden Sie den Code herunter.',
  },
  {
    id: 7,
    header: 'Wo kann ich meinen QR-Code nach dem Erstellen verwenden?',
    body: 'Überall, wo ihn Leute sehen können. Setzen Sie ihn auf Poster, Flyer, Einladungen, Verpackungen, Tischaufsteller, in E-Mails, auf Websites oder in Social Media. Wer ihn scannt, gelangt direkt zu Ihrem Formular.',
  },
  {
    id: 8,
    header: 'Ist der QR-Code-Generator kostenlos?',
    body: 'Ja. Sie können QR-Codes für Ihre Formulare, Umfragen und RSVP-Formulare kostenlos erstellen und herunterladen.',
  },
  {
    id: 9,
    header: 'Funktioniert der QR-Code auf allen Geräten?',
    body: 'Ja. Der Code lässt sich mit der Handykamera oder einer QR-Scanner-App auf iPhone, Android und Tablets scannen.',
  },
]
const c7_description =
  'Erstellen Sie Ihr RSVP-Formular, laden Sie den QR-Code herunter und fügen Sie ihn in Ihre Einladung ein. Ihre Gäste scannen ihn und antworten mit dem Handy.'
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
  'Kostenloser QR-Code-Generator für RSVP, Formulare und Umfragen. Gäste scannen den Code und antworten am Handy. Als SVG für den Druck herunterladen.'
const PAGE_URL = 'https://formester.com/de/qr-code-generator/'
const META_IMAGE =
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_qr_code_generator_feature_page_hero_image_7965672c7a.png'

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-12-23T00:00:00.000Z' },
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
    mainEntity: c6_faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped>
.qr-step-link {
  color: var(--violet-500);
  text-decoration: underline;
}
</style>
