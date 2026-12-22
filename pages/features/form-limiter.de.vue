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
      eyebrow="Was Sie begrenzen können"
      :description="c2_description"
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Warum das wichtig ist"
      colUs="Mit dem Limit von Formester"
      colThem="Manuell schließen"
      :note="c3_note"
      :title="c3_title"
      :rows="c3_rows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Wo Teams es einsetzen"
      description="Überall, wo es eine feste Zahl oder eine Frist gibt, sorgen ein Antwortlimit und ein Enddatum für Fairness und Termintreue."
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
      heading="Limit setzen, Zeitraum planen, fertig"
      description="Legen Sie ein Antwortlimit und die Zeiten fest, zu denen Ihr Formular öffnet und schließt. Das Zählen übernimmt Formester."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.de'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_description =
  'Um Formular-Antworten zu begrenzen, legen Sie fest, wie viele Ihr Formular annimmt und in welchem Zeitraum es geöffnet bleibt. Formester zählt jeden Eintrag und schließt das Formular automatisch, sobald das Limit erreicht ist. Sie müssen nichts im Blick behalten, und es kommen keine überzähligen Antworten zusammen.'
const c0_mockupHtml =
  "\u003Cstyle>.fl-fill{width:42%;animation:flFill 7s ease-in-out infinite;}.fl-count{animation:flCount 7s ease-in-out infinite;}.fl-c1{animation-delay:0s;}.fl-open{animation:flOpen 7s ease-in-out infinite;}.fl-closed{opacity:0;transform:scale(.94);animation:flClosed 7s ease-in-out infinite;}.fl-bar{animation:flBar 7s ease-in-out infinite;}@keyframes flFill{0%{width:42%;}40%{width:100%;}100%{width:100%;}}@keyframes flBar{0%,38%{background:#6434d0;}48%,100%{background:#d92d20;}}@keyframes flCount{0%,38%{opacity:1;}46%,100%{opacity:0;}}@keyframes flOpen{0%,38%{opacity:1;}46%,100%{opacity:0;}}@keyframes flClosed{0%,42%{opacity:0;transform:scale(.94);}54%,100%{opacity:1;transform:scale(1);}}@media (prefers-reduced-motion:reduce){.fl-fill{width:100%!important;animation:none!important;}.fl-bar{background:#d92d20!important;animation:none!important;}.fl-count,.fl-open{opacity:0!important;animation:none!important;}.fl-closed{opacity:1!important;transform:scale(1)!important;animation:none!important;}}\u003C/style><div style='max-width:430px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;line-height:1;'>app.formester.com · Event-Anmeldung</span></div><div style='padding:20px 18px;text-align:left;'><div style='display:flex;align-items:baseline;gap:8px;margin-bottom:5px;'><span style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;line-height:1;'>Antworten</span><span style='margin-left:auto;display:flex;align-items:baseline;gap:3px;line-height:1;'><span class='fl-count fl-c1' style='font-size:24px;font-weight:800;color:#101828;line-height:1;'>100</span><span style='font-size:13px;font-weight:600;color:#98a2b3;line-height:1;'>/ 100</span></span></div><div style='height:12px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div class='fl-fill fl-bar' style='height:100%;border-radius:999px;'></div></div><div style='position:relative;margin-top:16px;min-height:128px;'><div class='fl-open' style='display:flex;flex-direction:column;gap:11px;'><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:5px;line-height:1.1;'>Ihr Name</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>Jordan Lee</div></div><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:5px;line-height:1.1;'>Plätze</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>2</div></div></div><div class='fl-closed' style='position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;border:1px solid #fecdca;background:#fef3f2;border-radius:12px;padding:16px;'><span style='width:38px;height:38px;border-radius:50%;background:#fee4e2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;'><svg width='19' height='19' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><rect x='4' y='10' width='16' height='10' rx='2'/><path d='M8 10V7a4 4 0 0 1 8 0v3'/></svg></span><span style='font-size:13.5px;font-weight:700;color:#b42318;line-height:1.2;text-align:center;'>Formular geschlossen: Limit erreicht</span><span style='font-size:11px;color:#b42318;line-height:1.3;text-align:center;opacity:.85;'>Danke! Für diese Veranstaltung sind alle Plätze vergeben.</span></div></div></div></div>"
const c0_title = [
  {
    id: 4767,
    text: 'Formular-Antworten begrenzen und ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4766,
    text: 'automatisch schließen',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1562,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1563,
    link: 'https://youtu.be/FtqDS0H9hdk',
    text: 'Demo ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 87,
  text: 'Formular-Limit',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_description =
  'Begrenzen Sie die Zahl der Antworten, planen Sie, wann das Formular öffnet und schließt, oder nutzen Sie beides. Sobald eines der Limits erreicht ist, schließt Formester das Formular für Sie und zeigt stattdessen eine klare Meldung an.'
const c2_title = [
  {
    id: 4765,
    text: 'Zwei Wege, Ihr Formular ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4760,
    text: 'zu steuern',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 591,
    tag: 'Antwortlimit',
    tagColor: 'violet',
    title: 'Höchstzahl der Antworten festlegen',
    body: 'Legen Sie fest, wie viele Einträge Sie annehmen. Formester zählt jede Antwort und stoppt das Formular im selben Moment, in dem Ihr Limit erreicht ist. So sammeln Sie nie zu viele Antworten.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:baseline;gap:6px;line-height:1;'><span style='font-size:11px;font-weight:600;color:#475467;line-height:1;'>Limit</span><span style='margin-left:auto;font-size:13px;font-weight:700;color:#101828;line-height:1;'>96<span style='color:#98a2b3;font-weight:600;'> / 100</span></span></div><div style='height:9px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:96%;height:100%;background:#6434d0;border-radius:999px;'></div></div><div style='font-size:10px;color:#697586;line-height:1.2;'>Schließt automatisch bei 100</div></div>",
    icon: null,
  },
  {
    id: 592,
    tag: 'Start- und Enddatum',
    tagColor: 'blue',
    title: 'Start- und Enddatum planen',
    body: 'Wählen Sie Datum und Uhrzeit, ab denen Antworten angenommen werden, und ein Enddatum, an dem Schluss ist. Lassen Sie ein Feld leer, damit das Formular mit der Veröffentlichung öffnet oder offen bleibt, bis Sie es manuell schließen.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:18px;height:18px;border-radius:5px;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-weight:600;'>Öffnet</span><span style='margin-left:auto;color:#697586;'>1. Juni, 9:00 Uhr</span></div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:18px;height:18px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M18 6 6 18M6 6l12 12'/></svg></span><span style='font-weight:600;'>Schließt</span><span style='margin-left:auto;color:#697586;'>7. Juni, 18:00 Uhr</span></div></div>",
    icon: null,
  },
  {
    id: 593,
    tag: 'Automatisch schließen',
    tagColor: 'green',
    title: 'Eine klare Meldung, wenn es geschlossen ist',
    body: 'Sobald das Limit oder das Enddatum erreicht ist, sehen Besucher statt des offenen Formulars eine Meldung, dass es geschlossen ist. So wissen Nachzügler, dass sie es knapp verpasst haben, und es entstehen keine halb ausgefüllten Einträge.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;align-items:center;gap:7px;border:1px solid #fecdca;background:#fef3f2;border-radius:10px;padding:12px;'><span style='width:26px;height:26px;border-radius:50%;background:#fee4e2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><rect x='4' y='10' width='16' height='10' rx='2'/><path d='M8 10V7a4 4 0 0 1 8 0v3'/></svg></span><span style='font-size:11.5px;font-weight:700;color:#b42318;line-height:1.2;text-align:center;'>Dieses Formular ist jetzt geschlossen</span></div>",
    icon: null,
  },
]
const c3_note =
  'Ohne Limit schützt Sie nur jemand, der ständig die Zahl der Antworten aktualisiert, vor zu vielen Einträgen. Formester übernimmt das Zählen und schließt das Formular, sobald das Limit oder das Enddatum erreicht ist.'
const c3_title = [
  {
    id: 4763,
    text: 'Formular mit Limit oder ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4758,
    text: 'selbst im Blick behalten',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_rows = [
  {
    id: 83,
    feature: 'Schließen beim Limit',
    us: 'Schließt automatisch beim Limit',
    them: 'Sie beobachten die Zahl und schließen es selbst',
  },
  {
    id: 81,
    feature: 'Geplantes Öffnen und Schließen',
    us: 'Start- und Enddatum vorab festlegen',
    them: 'Ein- und Ausschalten nicht vergessen',
  },
  {
    id: 79,
    feature: 'Zu viele Antworten über das Limit hinaus',
    us: 'Schließt beim Limit',
    them: 'Zusätzliche Einträge rutschen durch',
  },
  {
    id: 84,
    feature: 'Nachzügler',
    us: 'Sehen eine klare Meldung, dass es geschlossen ist',
    them: 'Senden in ein Formular, das schon zu sein sollte',
  },
  {
    id: 80,
    feature: 'Betreuung außerhalb der Arbeitszeit',
    us: 'Schließt um 2 Uhr nachts ohne Sie',
    them: 'Nur, wenn jemand zuschaut',
  },
  {
    id: 82,
    feature: 'Einrichtung',
    us: 'Ein paar Schalter unter Einstellungen, Zugriff & Zeitplan',
    them: 'Dauerhaft manuell überwachen',
  },
]
const c4_title = [
  {
    id: 4759,
    text: 'Gemacht für alles mit ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4762,
    text: 'begrenzter Kapazität',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 594,
    tag: 'Veranstaltungen',
    tagColor: 'violet',
    title: 'Veranstaltungen mit begrenzten Plätzen',
    body: 'Begrenzen Sie die Anmeldungen auf die Zahl Ihrer Plätze. Das Formular schließt sich von selbst, sobald alle vergeben sind, und der Raum wird nie überbucht.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:baseline;gap:6px;line-height:1;'><span style='font-size:11px;font-weight:600;color:#101828;line-height:1;'>Belegte Plätze</span><span style='margin-left:auto;font-size:12px;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>50 / 50</span></div><div style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:3px 8px;line-height:1;align-self:flex-start;'>Ausverkauft, geschlossen</div></div>",
    icon: null,
  },
  {
    id: 595,
    tag: 'Aktionen',
    tagColor: 'amber',
    title: 'Gewinnspiele für die ersten N',
    body: 'Belohnen Sie nur die ersten N Teilnehmenden. Legen Sie ein Limit und eine Frist fest, damit das Angebot endet, sobald das Kontingent aufgebraucht oder die Zeit abgelaufen ist. Spätere Einträge gibt es nicht.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>Nur die ersten 200</span><span style='margin-left:auto;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:2px 8px;'>183 vergeben</span></div><div style='height:8px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:91%;height:100%;background:#6434d0;border-radius:999px;'></div></div></div>",
    icon: null,
  },
  {
    id: 597,
    tag: 'Recruiting',
    tagColor: 'blue',
    title: 'Begrenzte Bewerbungen',
    body: 'Nehmen Sie keine Bewerbungen mehr an, sobald Sie eine überschaubare Shortlist haben. So prüft Ihr Team eine feste Anzahl statt einer endlosen Warteschlange.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>Bewerbungen</span><span style='margin-left:auto;color:#697586;'>75 / 75</span></div><div style='display:flex;align-items:center;gap:7px;font-size:10px;line-height:1.1;'><span style='font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>Shortlist komplett</span></div></div>",
    icon: null,
  },
  {
    id: 596,
    tag: 'Umfragen',
    tagColor: 'green',
    title: 'Umfragen mit festem Zeitfenster',
    body: 'Öffnen Sie eine Umfrage für ein festes Zeitfenster, damit alle Antworten im selben Zeitraum eingehen. Einheitlicher Zeitpunkt hält Ihre Daten sauber und vergleichbar.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:16px;height:16px;border-radius:4px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/></svg></span><span style='font-weight:600;'>Geöffnet</span><span style='margin-left:auto;color:#697586;'>Mo bis Fr</span></div><div style='font-size:10px;color:#697586;line-height:1.2;'>Gleicher Zeitraum für alle</div></div>",
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4761,
    text: 'Teams behalten mit Formester die Kontrolle',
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
      'Ich ziehe meine Formulare von Paperform um, wo ich seit über 4 Jahren Nutzerin bin. Bisher bin ich begeistert von der Software! Die Paperform-Einbettungen und Pop-ups auf meinen Websites und denen meines Mannes habe ich bereits durch Formester-Formulare ersetzt.',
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
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Call for Papers, Lead-Anmeldungen, Feedback und Umfragen, und einfacher geht es nicht.',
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
      'Formester ist einfach genug für Menschen ohne Programmierkenntnisse und ausgefeilt genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist meiner Meinung nach eine der Stärken dieses Produkts. Außerdem beantwortet der Gründer Fragen und Zweifel persönlich, was nicht alltäglich ist.',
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
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und es dauerte lange, sie zu lernen. Formester dagegen war supereinfach einzurichten, und die Bedienung ist reibungslos! Ich kann es nur empfehlen!',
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
    comment: 'Ich mag Formester sehr. Es ist übersichtlich und geradlinig und erledigt gut, wofür es gedacht ist.',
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
      'Der KI-Formular-Generator von Formester hat verändert, wie schnell wir Formulare bauen. Mit dem Drag-and-drop-Builder und KI-generierten Vorlagen erstelle ich eine Umfrage in Minuten statt Stunden. Bedingte Logik, Datei-Uploads und nahtlose Integrationen machen es extrem vielseitig, und dank der Anpassungsoptionen passt jedes Formular perfekt zu unserem Branding. Auch das Support-Team ist hervorragend. Es ist das einzige Formular- und Umfragetool, das wir empfehlen.',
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
      'Ich nutze Formester, um Formulare zu erstellen, und bin rundum beeindruckt. Die Plattform bietet viele Funktionen … Was sie wirklich auszeichnet, ist der hervorragende Kundenservice (Antworten meist innerhalb von 10 Minuten). Auch die Preise sind sehr fair … Absolut empfehlenswert!\n',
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
      'Formester ist eines der besten unterschätzten Umfragetools … Es lässt sich extrem anpassen … Der Support ist großartig … Ich empfehle es jedem, der eine Alternative zu den üblichen Formular-Erstellern sucht.',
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
    text: 'Häufige Fragen zum Formular-Limit',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2364,
    header: 'Was ist das Formular-Limit von Formester?',
    body: 'Mit einem Formular-Limit steuern Sie, wie viele Personen Ihr Formular absenden können und wann es geöffnet bleibt. Mit dem Formular-Limit von Formester legen Sie für jedes Online-Formular ein Antwortlimit sowie ein Start- und Enddatum fest. Sobald das Limit erreicht ist, schließt sich das Formular automatisch.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2365,
    header: 'Kann ich für ein Formester-Formular ein Zeitlimit festlegen?',
    body: 'Ja. Wählen Sie Start- und Enddatum mit Uhrzeit, damit das Formester-Formular nur in einem bestimmten Zeitfenster verfügbar ist. Lassen Sie den Start leer, damit es mit der Veröffentlichung öffnet, oder das Ende, damit Sie so lange Antworten sammeln, bis Sie es manuell schließen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2366,
    header: 'Wie begrenze ich Formular-Einreichungen in Formester?',
    body: 'Öffnen Sie Ihr Formular in Formester, gehen Sie zu „Einstellungen“ und dann zu „Zugriff & Zeitplan“. Aktivieren Sie das Startdatum, das Enddatum oder das Einreichungslimit und geben Sie dann die Daten oder die Zahl ein. Sie können alle drei zusammen nutzen, um zu steuern, wie lange und wie oft das Formular abgesendet werden kann.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2369,
    header: 'Kann Formester nach einer festgelegten Zahl von Antworten keine Einreichungen mehr annehmen?',
    body: 'Ja. Legen Sie eine Höchstzahl für Antworten fest, damit nach einer bestimmten Anzahl von Einträgen keine Einreichungen mehr angenommen werden. Formester zählt jede Antwort und schließt das Formular, sobald das Limit erreicht ist. So sammeln Sie nie mehr Antworten, als Sie geplant haben.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2367,
    header: 'Schließt sich ein Formester-Formular beim Antwortlimit automatisch?',
    body: 'Ja. Sobald Ihr Formular das Antwortlimit oder das Enddatum erreicht, schließt es sich automatisch, ohne dass Sie etwas tun müssen. Wer danach kommt, sieht statt des Formulars Ihre Meldung, dass es geschlossen ist.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2368,
    header: 'Ist das Formular-Limit von Formester kostenlos?',
    body: 'Ja. Formester bietet das Formular-Limit im Free-Tarif an. Sie können also kostenlos Antworten begrenzen und Öffnungs- und Schließzeiten planen.',
    body_markdown: null,
    list: [],
  },
]
const lp = useLocalePath()

const c7_buttons = [
  {
    id: 1560,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1561,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const TITLE = 'Formular-Antworten begrenzen und Zeitraum planen | Formester'
const DESCRIPTION =
  'Formular-Antworten begrenzen: Limit und Zeitraum festlegen. Formester schließt das Formular automatisch, sobald das Limit erreicht ist. Kostenlos, ohne Code.'
const PAGE_URL = 'https://formester.com/de/formular-antworten-begrenzen/'
const META_IMAGE =
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_form_limiter_feature_page_hero_image_792b6a6df6.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-15T10:45:50.650Z' },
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
      content:
        'Formular Antworten begrenzen, Formular Zeitlimit, Formular automatisch schließen, Anmeldungen begrenzen, Formular Enddatum',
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
        name: 'Was ist das Formular-Limit von Formester?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Mit einem Formular-Limit steuern Sie, wie viele Personen Ihr Formular absenden können und wann es geöffnet bleibt. Mit dem Formular-Limit von Formester legen Sie für jedes Online-Formular ein Antwortlimit sowie ein Start- und Enddatum fest. Sobald das Limit erreicht ist, schließt sich das Formular automatisch.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann ich für ein Formester-Formular ein Zeitlimit festlegen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Wählen Sie Start- und Enddatum mit Uhrzeit, damit das Formester-Formular nur in einem bestimmten Zeitfenster verfügbar ist. Lassen Sie den Start leer, damit es mit der Veröffentlichung öffnet, oder das Ende, damit Sie so lange Antworten sammeln, bis Sie es manuell schließen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Wie begrenze ich Formular-Einreichungen in Formester?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Öffnen Sie Ihr Formular in Formester, gehen Sie zu „Einstellungen“ und dann zu „Zugriff & Zeitplan“. Aktivieren Sie das Startdatum, das Enddatum oder das Einreichungslimit und geben Sie dann die Daten oder die Zahl ein. Sie können alle drei zusammen nutzen, um zu steuern, wie lange und wie oft das Formular abgesendet werden kann.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann Formester nach einer festgelegten Zahl von Antworten keine Einreichungen mehr annehmen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Legen Sie eine Höchstzahl für Antworten fest, damit nach einer bestimmten Anzahl von Einträgen keine Einreichungen mehr angenommen werden. Formester zählt jede Antwort und schließt das Formular, sobald das Limit erreicht ist. So sammeln Sie nie mehr Antworten, als Sie geplant haben.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Schließt sich ein Formester-Formular beim Antwortlimit automatisch?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Sobald Ihr Formular das Antwortlimit oder das Enddatum erreicht, schließt es sich automatisch, ohne dass Sie etwas tun müssen. Wer danach kommt, sieht statt des Formulars Ihre Meldung, dass es geschlossen ist.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Ist das Formular-Limit von Formester kostenlos?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Formester bietet das Formular-Limit im Free-Tarif an. Sie können also kostenlos Antworten begrenzen und Öffnungs- und Schließzeiten planen.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
