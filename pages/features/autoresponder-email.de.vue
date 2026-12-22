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
      :label="`Von über ${TEAM_COUNT} Teams weltweit genutzt`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Warum das wichtig ist"
      :description="c2_description"
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="So funktioniert es"
      heading="Bestätigungsmail in drei Schritten einrichten"
      description="Autoresponder hinzufügen, die Antwort mit @Feld-Abruf schreiben und Ihr E-Mail-Konto verbinden. Danach sendet Formester die Bestätigungsmail bei jeder Einreichung automatisch."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Wo Teams es einsetzen"
      description="Überall, wo ein Formular ein Gespräch beendet, hält eine automatische Antwort es am Laufen: Sie bestätigt, beruhigt und zeigt, wie es weitergeht."
      columns="4"
      :title="c4_title"
      :cards="c4_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      :heading="c5_heading"
      :testimonials="c5_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Jede Person bekommt automatisch eine Antwort"
      description="Fügen Sie einen Autoresponder hinzu, schreiben Sie die Bestätigungsmail einmal mit @Feld-Abruf, und Formester sendet bei jeder Einreichung eine persönliche Antwort."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.de'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Schreiben Sie Ihre Bestätigungsmail oder Danke-Nachricht einmal, und Formester sendet sie jeder Person im Moment des Absendens. Mit @Feld-Abruf übernehmen Sie deren eigene Antworten, hängen eine Kopie der Einreichung an und antworten von Ihrer eigenen Adresse. Automatisch, jedes Mal.'
const c0_mockupHtml =
  "\u003Cstyle>.ar-btn{position:relative;overflow:hidden;}.ar-press{animation:arPress 6s ease-in-out infinite;}@keyframes arPress{0%,6%{transform:scale(1);}10%{transform:scale(.96);}14%,100%{transform:scale(1);}}.ar-sent{opacity:0;animation:arSent 6s ease-in-out infinite;}@keyframes arSent{0%,12%{opacity:0;}18%,100%{opacity:1;}}.ar-mail{opacity:0;transform:translateY(14px);animation:arMail 6s ease-in-out infinite;}@keyframes arMail{0%,16%{opacity:0;transform:translateY(14px);}26%,100%{opacity:1;transform:translateY(0);}}.ar-check{transform:scale(.4);opacity:0;animation:arCheck 6s ease-in-out infinite;}@keyframes arCheck{0%,28%{transform:scale(.4);opacity:0;}36%{transform:scale(1.15);opacity:1;}42%,100%{transform:scale(1);opacity:1;}}@media (prefers-reduced-motion:reduce){.ar-press,.ar-sent,.ar-mail,.ar-check{animation:none !important;opacity:1 !important;transform:none !important;}}\u003C/style><div style='max-width:420px;margin:0 auto;display:flex;flex-direction:column;gap:14px;'><div style='background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:11px 15px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:8px;font-size:11px;line-height:1;color:#697586;'>formester.com/f/contact</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:11px;text-align:left;'><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Name</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>Jordan Reyes</div></div><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>E-Mail</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>jordan@brightlabs.co</div></div><button class='ar-btn ar-press' style='margin-top:2px;width:100%;border:0;border-radius:9px;background:#6434d0;color:#fff;font-size:12.5px;font-weight:700;line-height:1;padding:11px 0;cursor:default;'>Absenden</button><div class='ar-sent' style='display:flex;align-items:center;justify-content:center;gap:6px;font-size:10.5px;font-weight:600;line-height:1;color:#027a48;'><span style='width:14px;height:14px;border-radius:50%;background:#ecfdf3;display:inline-flex;align-items:center;justify-content:center;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='#027a48' stroke-width='3'><path d='M5 12l4 4L19 6'/></svg></span>Abgeschickt · Bestätigungsmail ist unterwegs</div></div></div><div style='display:flex;justify-content:center;color:#b9a6ec;'><svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2.4'><path d='M12 5v14M5 12l7 7 7-7'/></svg></div><div class='ar-mail' style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);padding:14px 16px;text-align:left;'><div style='display:flex;align-items:center;gap:10px;'><span style='width:34px;height:34px;border-radius:9px;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='17' height='17' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M4 4h16v16H4z'/><path d='m4 6 8 6 8-6'/></svg></span><div style='display:flex;flex-direction:column;gap:2px;min-width:0;'><div style='font-size:12.5px;font-weight:700;line-height:1.2;color:#101828;'>Danke für Ihre Einreichung</div><div style='font-size:10.5px;line-height:1.2;color:#697586;'>Bright Labs &lt;hello@brightlabs.co&gt;</div></div><span class='ar-check' style='margin-left:auto;width:24px;height:24px;border-radius:50%;background:#ecfdf3;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='#027a48' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span></div><div style='margin-top:11px;font-size:11.5px;line-height:1.55;color:#475467;'>Hallo <span style='font-weight:700;color:#101828;'>Jordan</span>, wir haben Ihre Nachricht erhalten und melden uns in Kürze. Eine Kopie Ihrer Antwort liegt zu Ihrer Dokumentation bei.</div></div></div>"
const c0_title = [
  {
    id: 4602,
    text: 'Jede Einreichung bekommt ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4601,
    text: 'sofort eine Bestätigungsmail',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1492,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1493,
    link: 'https://youtu.be/gllVMDqryog',
    text: 'Demo ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 69,
  text: 'Bestätigungsmail',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_description =
  'Direkt nach dem Absenden ist das Interesse am größten. Eine automatische Antwort bestätigt den Eingang, sagt, was als Nächstes passiert, und lässt jedes Formular wie ein echtes Gespräch wirken.'
const c2_title = [
  {
    id: 4595,
    text: 'Eine Antwort, die ankommt, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4598,
    text: 'bevor der Tab geschlossen ist',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 458,
    tag: 'Sofortige Bestätigung',
    tagColor: 'violet',
    title: 'Sie wissen, dass es angekommen ist',
    body: 'Kein Rätseln mehr, ob das Formular funktioniert hat. Die Antwort landet in der Sekunde des Absendens im Posteingang, sodass Befragte darauf vertrauen, dass ihre Nachricht, Bestellung oder Buchung bei Ihnen angekommen ist.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span><div style='font-size:11.5px;font-weight:600;line-height:1.2;color:#101828;'>Wir haben Ihre Einreichung erhalten</div><span style='margin-left:auto;font-size:9px;font-weight:700;line-height:1;color:#697586;'>jetzt</span></div>",
    icon: null,
  },
  {
    id: 461,
    tag: 'Erwartungen klären',
    tagColor: 'blue',
    title: 'Die nächste Frage vorab beantworten',
    body: 'Sagen Sie, wie es weitergeht: wann Sie antworten, wo die Angaben zu finden sind, was in der Zwischenzeit zu tun ist. Weniger Nachfragen wie „Ist das angekommen?“ und ein ruhigerer Posteingang für Ihr Team.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>Wir antworten innerhalb von 24 Stunden</div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>Ihre Kopie ist angehängt</div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>Hilfe nötig? Antworten Sie einfach hier</div></div>",
    icon: null,
  },
  {
    id: 462,
    tag: 'Im eigenen Auftritt',
    tagColor: 'green',
    title: 'Sieht aus, als käme sie von Ihnen',
    body: 'Senden Sie von Ihrer eigenen Gmail-, Outlook- oder SMTP-Adresse, mit Ihren Worten und Ihrem Namen. Die Antwort wirkt persönlich und professionell, nicht wie eine automatische Rückmeldung.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:26px;height:26px;border-radius:7px;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;line-height:1;flex-shrink:0;'>BL</span><div style='display:flex;flex-direction:column;gap:2px;min-width:0;'><span style='font-size:11px;font-weight:600;line-height:1.2;color:#101828;'>Bright Labs</span><span style='font-size:10px;line-height:1.2;color:#697586;'>hello@brightlabs.co</span></div></div>",
    icon: null,
  },
]
const c3_steps = [
  {
    id: 114,
    title: 'Autoresponder hinzufügen',
    description:
      'Sobald Ihr Formular veröffentlicht ist, öffnen Sie Automate → Auto Responder → Add Autoresponder. Dort liegen alle Antworten für dieses Formular.',
    rawHtml:
      "<div style='display:flex;flex-wrap:wrap;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;line-height:1.1;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><span style='font-size:12px;color:#697586;'>Automate</span><span style='color:#b9a6ec;font-weight:700;'>&#8594;</span><span style='font-size:12px;color:#697586;'>Auto Responder</span><span style='margin-left:auto;display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#fff;background:#6434d0;border-radius:6px;padding:5px 9px;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3'><path d='M12 5v14M5 12h14'/></svg>Hinzufügen</span></div>",
    image: null,
  },
  {
    id: 113,
    title: 'Antwort mit @Feld-Abruf schreiben',
    description:
      'Schreiben Sie Betreff und Text, und tippen Sie @, um jede abgeschickte Antwort direkt einzufügen: @Name, @E-Mail, alles aus dem Formular. Hängen Sie auf Wunsch eine Kopie der Einreichung an und lassen Sie die KI einen ersten Entwurf schreiben.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:11.5px;line-height:1.3;color:#101828;background:#fff;'>Betreff: Danke, <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@Name</span>!</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:11.5px;line-height:1.45;color:#475467;background:#fff;'>Hallo <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@Name</span>, wir haben Ihre Nachricht an <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@E-Mail</span> erhalten und antworten bald.</div></div>",
    image: null,
  },
  {
    id: 115,
    title: 'E-Mail-Konto verbinden und aktivieren',
    description:
      'Verbinden Sie Gmail, Outlook oder Ihren eigenen SMTP-Server per OAuth und speichern Sie. Ab jetzt löst jede Einreichung Ihre Antwort automatisch aus. Bei Bedarf fügen Sie eine Verzögerung oder bedingte Regeln hinzu.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:9px;padding:8px 11px;'><span style='width:22px;height:22px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M4 4h16v16H4z'/><path d='m4 6 8 6 8-6'/></svg></span><span style='font-size:12px;font-weight:600;line-height:1.1;color:#101828;'>Gmail verbunden</span><span style='margin-left:auto;font-size:9.5px;font-weight:700;line-height:1;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>OAuth</span></div><div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:9px;padding:8px 11px;'><span style='font-size:12px;font-weight:600;line-height:1.1;color:#101828;'>Autoresponder aktiv</span><span style='margin-left:auto;width:34px;height:19px;border-radius:999px;background:#6434d0;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;right:2px;width:15px;height:15px;border-radius:50%;background:#fff;'></span></span></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 4596,
    text: 'Ein Autoresponder, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4597,
    text: 'jede Art von Formular',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 457,
    tag: 'Anmeldungen',
    tagColor: 'violet',
    title: 'Event-Anmeldungen',
    body: 'Senden Sie Bestätigungsmails mit Eventdetails, Tickets oder einer Kalendereinladung, sobald sich jemand anmeldet, damit Teilnehmende alles zur Hand haben.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Sie sind angemeldet</span><span style='margin-left:auto;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>Ticket #A24</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Fr., 14. Juni · 18:00 Uhr · Details in der Mail</div></div>",
    icon: null,
  },
  {
    id: 456,
    tag: 'Lead-Magneten',
    tagColor: 'blue',
    title: 'Geschützte Inhalte und Nachfassen',
    body: 'Liefern Sie Leitfaden, Preisliste oder Fallstudie automatisch aus und melden Sie sich danach mit den nächsten Schritten. So wird aus einem neuen Lead ein Gespräch, ganz ohne Aufwand.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 3v12M8 11l4 4 4-4'/><path d='M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2'/></svg></span><div style='font-size:11px;font-weight:600;line-height:1.2;color:#101828;'>Ihr Leitfaden ist angehängt</div></div>",
    icon: null,
  },
  {
    id: 460,
    tag: 'Support',
    tagColor: 'green',
    title: 'Hilfe- und Kontaktanfragen',
    body: 'Antworten Sie automatisch mit Ticketnummer, erwarteter Antwortzeit und einem Link zu hilfreichen Ressourcen, damit sich Menschen vom ersten Moment an gehört fühlen.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Ticket eröffnet</span><span style='margin-left:auto;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;line-height:1;'>#4821</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Übliche Antwortzeit: unter 4 Stunden</div></div>",
    icon: null,
  },
  {
    id: 459,
    tag: 'Buchungen',
    tagColor: 'amber',
    title: 'Bestellungen und Termine',
    body: 'Bestätigen Sie einen Kauf oder einen gebuchten Termin mit Bestellübersicht oder Termindetails, plus einer Kopie der Einreichung für die eigenen Unterlagen.',
    link: lp('/features/form-to-pdf/'),
    linkText: 'Jede Antwort als PDF senden (Englisch)',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Buchung bestätigt</span><span style='margin-left:auto;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>10:30 Uhr</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Zusammenfassung &amp; Beleg angehängt</div></div>",
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4599,
    text: 'Teams halten ihre Befragten mit Formester auf dem Laufenden',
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
      'Ich stelle meine Formulare von Paperform um, wo ich über 4 Jahre Nutzerin war. Bisher gefällt mir die Software sehr! Ich habe bereits die Paperform-Einbettungen und Popups auf meinen Websites und denen meines Mannes durch Formester-Formulare ersetzt.',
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
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Call for Papers, Lead-Anmeldungen, Feedback und Umfragen, und es könnte nicht einfacher sein.',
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
      'Formester ist einfach genug für Menschen ohne Programmierkenntnisse und ausgereift genug für Entwickler. Die Wahl zwischen Einfachheit und Komplexität ist meiner Meinung nach eine der Stärken des Produkts. Außerdem beantwortet der Gründer Fragen und Zweifel, was nicht jeden Tag vorkommt.',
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
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und langsam zu erlernen. Formester dagegen war super einfach einzurichten, und die Bedienung ist nahtlos! Ich empfehle es uneingeschränkt!',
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
    comment: 'Formester gefällt mir sehr. Es ist übersichtlich und unkompliziert und erledigt gut, was es tun soll.',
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
      'Der KI-Formular-Generator von Formester hat verändert, wie schnell wir Formulare erstellen. Mit dem Drag-and-drop-Builder und KI-generierten Vorlagen habe ich eine Umfrage oder Abstimmung in Minuten statt Stunden aufgesetzt. Bedingte Logik, Datei-Uploads und nahtlose Integrationen machen es unglaublich vielseitig, und mit den Anpassungsoptionen passt jedes Formular perfekt zu unserem Branding. Auch das Support-Team ist hervorragend. Es ist das einzige Formular- und Umfragetool, das wir empfehlen.',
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
      'Ich nutze Formester zum Erstellen meiner Formulare und bin rundum beeindruckt. Die Plattform ist voller Funktionen… Was sie wirklich auszeichnet, ist der hervorragende Kundenservice (Antworten meist innerhalb von 10 Minuten). Auch die Preise sind sehr fair… Absolute Empfehlung!\n',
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
      'Formester ist eines der besten unterschätzten Umfragetools… Es lässt sich extrem gut anpassen… Der Support ist großartig… Ich empfehle es allen, die eine Alternative zu den üblichen Formular-Erstellern suchen.',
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
    text: 'Häufige Fragen zur Bestätigungsmail',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2244,
    header: 'Was ist eine Autoresponder-E-Mail?',
    body: 'Das ist eine E-Mail, die Formester automatisch an die Person sendet, die gerade Ihr Formular abgeschickt hat: eine Bestätigungsmail, eine Danke-Nachricht oder ein Follow-up. Sie schreiben sie einmal, und jede Person erhält ihre Antwort im Moment des Absendens, ganz ohne Handarbeit.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2245,
    header: 'Wie richte ich einen Autoresponder für mein Formular ein?',
    body: 'Veröffentlichen Sie Ihr Formular und öffnen Sie dann Automate → Auto Responder → Add Autoresponder. Schreiben Sie Betreff und Text, wählen Sie das Feld mit der E-Mail-Adresse der antwortenden Person, verbinden Sie Ihr Versandkonto und speichern Sie. Ab dann wird die Antwort bei jeder Einreichung von selbst gesendet.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2246,
    header: 'Kann ich die eigenen Antworten der Person in die Bestätigungsmail einfügen?',
    body: 'Ja. Mit @Feld-Abruf fügen Sie jede abgeschickte Antwort direkt in Betreff oder Text ein: Tippen Sie @ und wählen Sie das Feld, zum Beispiel @Name oder @E-Mail. Jede Antwort wird mit den Angaben der jeweiligen Person personalisiert, und Sie können auch eine vollständige Kopie der Einreichung anhängen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2247,
    header: 'An welche E-Mail-Adresse sendet der Autoresponder?',
    body: 'Das bestimmen Sie. Verweisen Sie den Autoresponder auf das E-Mail-Feld Ihres Formulars, und Formester sendet die Antwort an die Adresse, die die Person eingegeben hat. Eine Mailingliste oder manuelles Nachschlagen ist nicht nötig.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2250,
    header: 'Kann ich die Antwort von meiner eigenen Domain senden?',
    body: 'Ja. Verbinden Sie Gmail, Outlook oder Ihren eigenen SMTP-Server per OAuth, damit die Antworten von Ihrer eigenen Absenderadresse kommen. Außerdem können Sie zwischen HTML- und Nur-Text-E-Mails wählen, für einen gepflegten, professionellen Eindruck.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2248,
    header: 'Kann ich die Antwort verzögern oder nur unter bestimmten Bedingungen senden?',
    body: 'Ja. Fügen Sie eine Verzögerung von wenigen Minuten bis zu mehreren Tagen hinzu, damit die Antwort im richtigen Moment ankommt, und nutzen Sie bedingte Regeln, um die E-Mail nur zu senden oder zu ändern, je nachdem, was die Person geantwortet hat.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2249,
    header: 'Ist der Autoresponder kostenlos?',
    body: 'Ja. Erstellen Sie ein Formular, richten Sie einen Autoresponder ein und senden Sie automatische Antworten kostenlos, ohne Code und ohne zusätzliche Tools.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1490,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1491,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const TITLE = 'Bestätigungsmail für Formulare: automatisch senden'
const DESCRIPTION =
  'Bestätigungsmail im Formular einrichten: Formester sendet Ihre Bestätigung oder Danke-Mail bei jeder Einreichung automatisch, mit den Antworten der Person.'
const PAGE_URL = 'https://formester.com/de/bestaetigungsmail-formular/'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-15T10:45:52.368Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Formester Logo' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formester Logo' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'Bestätigungsmail Formular, Bestätigungsmail automatisch senden, Autoresponder Formular, automatische Antwort Formular, Danke-Mail Formular',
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
        name: 'Was ist eine Autoresponder-E-Mail?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Das ist eine E-Mail, die Formester automatisch an die Person sendet, die gerade Ihr Formular abgeschickt hat: eine Bestätigungsmail, eine Danke-Nachricht oder ein Follow-up. Sie schreiben sie einmal, und jede Person erhält ihre Antwort im Moment des Absendens, ganz ohne Handarbeit.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Wie richte ich einen Autoresponder für mein Formular ein?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Veröffentlichen Sie Ihr Formular und öffnen Sie dann Automate → Auto Responder → Add Autoresponder. Schreiben Sie Betreff und Text, wählen Sie das Feld mit der E-Mail-Adresse der antwortenden Person, verbinden Sie Ihr Versandkonto und speichern Sie. Ab dann wird die Antwort bei jeder Einreichung von selbst gesendet.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann ich die eigenen Antworten der Person in die Bestätigungsmail einfügen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Mit @Feld-Abruf fügen Sie jede abgeschickte Antwort direkt in Betreff oder Text ein: Tippen Sie @ und wählen Sie das Feld, zum Beispiel @Name oder @E-Mail. Jede Antwort wird mit den Angaben der jeweiligen Person personalisiert, und Sie können auch eine vollständige Kopie der Einreichung anhängen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'An welche E-Mail-Adresse sendet der Autoresponder?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Das bestimmen Sie. Verweisen Sie den Autoresponder auf das E-Mail-Feld Ihres Formulars, und Formester sendet die Antwort an die Adresse, die die Person eingegeben hat. Eine Mailingliste oder manuelles Nachschlagen ist nicht nötig.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann ich die Antwort von meiner eigenen Domain senden?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Verbinden Sie Gmail, Outlook oder Ihren eigenen SMTP-Server per OAuth, damit die Antworten von Ihrer eigenen Absenderadresse kommen. Außerdem können Sie zwischen HTML- und Nur-Text-E-Mails wählen, für einen gepflegten, professionellen Eindruck.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann ich die Antwort verzögern oder nur unter bestimmten Bedingungen senden?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Fügen Sie eine Verzögerung von wenigen Minuten bis zu mehreren Tagen hinzu, damit die Antwort im richtigen Moment ankommt, und nutzen Sie bedingte Regeln, um die E-Mail nur zu senden oder zu ändern, je nachdem, was die Person geantwortet hat.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Ist der Autoresponder kostenlos?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Erstellen Sie ein Formular, richten Sie einen Autoresponder ein und senden Sie automatische Antworten kostenlos, ohne Code und ohne zusätzliche Tools.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
