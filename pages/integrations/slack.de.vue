<template>
  <div>
    <HeroV2
      description="Mit der Slack-Integration von Formester landet jede neue Einreichung direkt im Channel oder in der Direktnachricht Ihrer Wahl. Ihr Team reagiert in Minuten statt in Tagen."
      trustText="✓ Native Integration · ✓ Per Channel oder Direktnachricht · ✓ In wenigen Minuten eingerichtet"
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
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Warum verbinden"
      description="Schluss mit dem ständigen Blick ins Dashboard. Einreichungen kommen dorthin, wo Ihr Team ohnehin schreibt."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="So funktioniert es"
      heading="Slack in 4 Schritten verbinden"
      description="Einmal verbinden, dann verwalten Sie alle Slack-Benachrichtigungen zu Ihren Formularen in der Formester-App in Slack."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      :heading="c4_heading"
      :testimonials="c4_testimonials"
      class="page-component-item"
    />

    <IntegrationsGrid
      title="Weitere Integrationen entdecken"
      :integrations="c5_integrations"
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Formular-Benachrichtigungen dort, wo Ihr Team arbeitet"
      description="Verbinden Sie Slack in wenigen Minuten und verpassen Sie keine Einreichung mehr."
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
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='/integrations/slack.png' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>#neue-leads · Slack</span></div><div style='padding:12px 14px;'><div style='font-size:10px;font-weight:700;color:#697586;margin-bottom:8px;'># neue-leads</div><div style='display:flex;gap:9px;'><span style='width:30px;height:30px;border-radius:8px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><img src='/formester-icon.svg' alt='' style='width:17px;'/></span><div style='flex:1;'><div style='font-size:11px;'><b style='color:#101828;'>Formester</b> <span style='font-size:9px;color:#98a2b3;'>APP · gerade eben</span></div><div class='iw__anim' style='border:1px solid #eaecf0;border-left:3px solid #6434d0;border-radius:8px;padding:8px 11px;margin-top:6px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:4px;'>Neue Einreichung: Kontaktformular</div><div style='font-size:10.5px;color:#475467;line-height:1.6;'>Name&nbsp;&nbsp;<b>Jonas Keller</b><br/>E-Mail  <b>jonas@verge.dev</b><br/>Tarif  <b>Team</b></div></div></div></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Nachricht gesendet<small>gerade eben · #neue-leads</small></span></div></div></div>"
const c0_title = [
  {
    id: 5241,
    text: 'Slack-Benachrichtigung',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5240,
    text: ' bei jeder Formulareinreichung',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1839,
    link: 'https://help.formester.com/en/article/slack-integration-aierxk/',
    text: 'Einrichtungsanleitung lesen (Englisch)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1838,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 179,
  text: 'Slack',
  tag: 'Integrationen',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5237,
    text: 'Ihr Team erfährt es ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5236,
    text: 'sofort',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 911,
    tag: 'Tempo',
    tagColor: 'violet',
    title: 'In Minuten reagieren',
    body: 'Leads, Anfragen und Anmeldungen erscheinen in Slack, sobald sie abgesendet werden. Wer schneller nachfasst, gewinnt Aufträge.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 912,
    tag: 'Sichtbarkeit',
    tagColor: 'blue',
    title: 'Das ganze Team sieht es',
    body: 'Posten Sie in einen gemeinsamen Channel, damit nichts davon abhängt, dass eine einzelne Person ihr Postfach prüft.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 913,
    tag: 'Routing',
    tagColor: 'green',
    title: 'Channel oder Direktnachricht',
    body: 'Senden Sie die Benachrichtigungen jedes Formulars an den richtigen Channel oder als Direktnachricht an eine einzelne Person.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 914,
    tag: 'Kein Aufwand',
    tagColor: 'amber',
    title: 'Kein manuelles Nachsehen',
    body: 'Sie müssen die Ergebnisseite nicht mehr neu laden. Jede Einreichung meldet sich von selbst.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 341,
    title: 'Slack im Dashboard hinzufügen',
    description:
      'Öffnen Sie im Dashboard Integrationen → Messaging, suchen Sie Slack und klicken Sie auf „Integration hinzufügen“.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Alle</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Messaging</span><span>CRM</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/slack.png' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Slack</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Erhalten Sie sofort eine Channel-Benachrichtigung bei jeder neuen Einreichung.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Integration hinzufügen</span></div></div></div></div>",
    image: null,
  },
  {
    id: 339,
    title: 'Slack-Workspace verbinden',
    description:
      'Wählen Sie, welche Formester-Organisation Sie verbinden möchten, klicken Sie auf „Mit Slack verbinden“ und erlauben Sie der Formester-App den Zugriff in Slack.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Organisation auswählen</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Organisation</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'>Organisation von Acme Inc<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Mit Slack verbinden</span></div></div></div></div>",
    image: null,
  },
  {
    id: 338,
    title: 'Formester-App in Slack öffnen',
    description: 'Öffnen Sie in Slack die Formester-App und gehen Sie zu „Manage Notifications“.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='display:flex;align-items:center;gap:8px;margin-bottom:9px;'><span style='width:22px;height:22px;border-radius:6px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;'><img src='/formester-icon.svg' alt='' style='width:13px;'/></span><span style='font-size:12px;font-weight:700;color:#101828;'>Formester</span><span style='font-size:8.5px;font-weight:700;color:#697586;background:#f2f4f7;border-radius:4px;padding:2px 5px;line-height:1;'>APP</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin-bottom:7px;'>Manage Notifications</div><div style='display:flex;justify-content:space-between;align-items:center;border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;margin-bottom:8px;'>Kontaktformular<span style='color:#697586;'>→ # neue-leads</span></div><span style='display:inline-flex;font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 14px;line-height:1;'>+ Add Notification</span></div></div></div>",
    image: null,
  },
  {
    id: 340,
    title: 'Benachrichtigung hinzufügen',
    description:
      'Klicken Sie auf „Add Notification“ und beantworten Sie zwei Fragen: welches Formular und welcher Chat oder Channel die Einreichungen erhalten soll. Neue Antworten werden ab dann automatisch gepostet.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Add Notification</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Formular auswählen</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'>Kontaktformular<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Einreichungen senden an</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'># neue-leads<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Hinzufügen</span></div></div></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_heading = []
const c4_testimonials = [
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist meiner Ansicht nach eine der Stärken des Produkts. Außerdem beantwortet der Gründer Fragen und Zweifel, was nicht alltäglich ist.',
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
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und langsam zu erlernen. Formester dagegen war super einfach einzurichten, und die Bedienung ist nahtlos. Ich kann es nur empfehlen!',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Ich ziehe meine Formulare von Paperform um, wo ich seit über 4 Jahren Nutzerin bin. Bisher gefällt mir die Software richtig gut! Auf meinen Websites und denen meines Mannes habe ich die eingebetteten Paperform-Formulare und Popups schon durch Formester-Formulare ersetzt.',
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
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Call for Papers, Lead-Registrierungen, Feedback und Umfragen, und einfacher geht es nicht.',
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
const c5_integrations = [
  {
    id: 294,
    name: 'Google Sheets',
    description: 'Übertragen Sie jede Formulareinreichung in Echtzeit an Google Sheets.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 295,
    name: 'Zapier',
    description: 'Verbinden Sie Ihre Formulare über Zapier mit über 8.000 Apps.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 296,
    name: 'HubSpot CRM',
    description: 'Übertragen Sie neue Leads aus Formularen sofort an HubSpot CRM.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 297,
    name: 'Webhook',
    description: 'Senden Sie Formulardaten per Webhook sofort an jedes Tool.',
    link: lp('/integrations/webhook/'),
  },
  {
    id: 298,
    name: 'Asana',
    description: 'Erstellen Sie aus Formulareinreichungen automatisch Asana-Aufgaben.',
    link: lp('/integrations/asana/'),
  },
  {
    id: 299,
    name: 'Monday.com',
    description: 'Senden Sie Formulareinreichungen automatisch an Ihre Monday.com-Boards.',
    link: lp('/integrations/monday/'),
  },
]
const c6_title = [
  {
    id: 5238,
    text: 'Häufige Fragen zur Slack-Integration',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2812,
    header: 'Was macht die Slack-Integration?',
    body: 'Sie postet jedes Mal eine Nachricht in einem Slack-Channel oder einer Direktnachricht Ihrer Wahl, wenn jemand Ihr Formular absendet. So kann Ihr Team sofort reagieren.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2808,
    header: 'Wie verbinde ich Slack mit meinem Formular?',
    body: 'Öffnen Sie im Dashboard Integrationen → Messaging und klicken Sie bei Slack auf „Integration hinzufügen“. Wählen Sie Ihre Formester-Organisation und erlauben Sie den Zugriff in Slack. Öffnen Sie dann die Formester-App in Slack und fügen Sie eine Benachrichtigung hinzu: Wählen Sie das Formular und den Chat oder Channel, der sie erhalten soll.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2809,
    header: 'Kann ich verschiedene Formulare an verschiedene Channels senden?',
    body: 'Ja. Jede Benachrichtigung verknüpft ein Formular mit einem Chat oder Channel, und in der Formester-App in Slack können Sie beliebig viele Benachrichtigungen hinzufügen.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2810,
    header: 'Was tun, wenn keine Benachrichtigungen mehr ankommen?',
    body: 'Prüfen Sie Ihre Benachrichtigungen in der Formester-App in Slack oder verbinden Sie die Integration auf der Seite „Integrationen“ in Ihrem Dashboard neu. Ihre Einreichungen sind in jedem Fall sicher in Formester gespeichert.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2811,
    header: 'Was ist Formester?',
    body: 'Formester ist ein Online-Formular-Builder, mit dem Sie per Drag-and-drop-Editor oder KI Formulare, Umfragen und Quiz erstellen. Er verbindet sich mit den Tools, die Ihr Team schon nutzt, zum Beispiel Google Sheets, Slack, HubSpot und Zapier. So fließen Ihre Formulardaten dorthin, wo Sie sie brauchen.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1836,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1837,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Slack-Integration für Online-Formulare | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/de/slack-integration/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-14T15:17:10.523Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Slack-Benachrichtigungen für jede Formulareinreichung, sofort in einem Channel oder als Direktnachricht. Ohne Code, in rund zwei Minuten verbunden.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Slack-Integration für Online-Formulare | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/de/slack-integration/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Slack-Integration für Online-Formulare | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Slack-Benachrichtigungen für jede Formulareinreichung, sofort in einem Channel oder als Direktnachricht. Ohne Code, in rund zwei Minuten verbunden.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Slack-Integration von Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/de/slack-integration/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Slack-Integration für Online-Formulare | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Slack-Benachrichtigungen für jede Formulareinreichung, sofort in einem Channel oder als Direktnachricht. Ohne Code, in rund zwei Minuten verbunden.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Slack-Integration von Formester',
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
        'Slack Integration',
        'Slack Benachrichtigungen',
        'Slack Benachrichtigung bei Formulareinreichung',
        'Formester Slack',
      ],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c6_faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
      { '@type': 'ListItem', position: 2, name: 'Integrationen', item: 'https://formester.com/de/integrationen/' },
      { '@type': 'ListItem', position: 3, name: 'Slack', item: 'https://formester.com/de/slack-integration/' },
    ],
  },
])
</script>
