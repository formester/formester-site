<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="✓ Native Integration · ✓ Im Free-Tarif enthalten · ✓ In 2 Minuten eingerichtet"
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
      description="Schluss mit dem Kopieren von Antworten per Hand. Formester führt eine aktuelle, strukturierte Liste in der Tabelle, die Ihr Team ohnehin nutzt."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="So funktioniert es"
      heading="Google Sheets in 3 Schritten verbinden"
      description="Vom Formular zur Tabelle in rund zwei Minuten. Ohne Code und ohne Zapier."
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
      heading="Übertragen Sie Ihre Formulare noch heute an Google Sheets"
      description="Im Free-Tarif in wenigen Minuten verbunden. Folgen Sie der Schritt-für-Schritt-Anleitung und sammeln Sie strukturierte Daten automatisch."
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

const c0_description =
  'Verbinden Sie Ihr Formular mit Google Sheets, und jede Einreichung landet automatisch in Ihrer Tabelle. Kein Abtippen, keine CSV-Exporte. In unter zwei Minuten eingerichtet.'
const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle> .gsw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .gsw *{box-sizing:border-box;} .gsw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .gsw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .gsw__logo img{width:30px;height:30px;object-fit:contain;} .gsw__flow{display:flex;align-items:center;gap:5px;} .gsw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:gswd 1.6s linear infinite;} .gsw__dot:nth-child(2){animation-delay:.2s}.gsw__dot:nth-child(3){animation-delay:.4s} @keyframes gswd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .gsw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .gsw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .gsw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .gsw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .gsw__r{display:grid;grid-template-columns:34px 1.2fr 1.5fr .9fr;font-size:11.5px;color:#475467;border-bottom:1px solid #f2f4f7;} .gsw__r>span{padding:8px 11px;border-right:1px solid #f2f4f7;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .gsw__r>span:first-child{background:#f9fafb;color:#98a2b3;text-align:center;font-weight:600;} .gsw__r>span:last-child{border-right:none;} .gsw__r--head>span{background:#e7f4ec;color:#0f6b3c;font-weight:700;font-size:11px;} .gsw__r--head>span:first-child{background:#e7f4ec;color:#0f6b3c;} .gsw__r--new>span{background:#f2fbf6;color:#101828;} .gsw__r--new>span:first-child{color:#0f6b3c;} .gsw__r--new{animation:gswnew 5s ease-in-out infinite;} @keyframes gswnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} .gsw__tabs{display:flex;align-items:stretch;gap:1px;padding:0 10px;background:#fff;border-top:1px solid #e7eaee;} .gsw__plus{display:inline-flex;align-items:center;justify-content:center;width:16px;color:#5f6368;font-size:13px;line-height:1;margin-right:5px;} .gsw__tabs span.tab{display:inline-flex;align-items:center;font-size:10px;padding:7px 11px;color:#5f6368;line-height:1;} .gsw__tabs .on{background:#e4e9f7;color:#1f2a50;font-weight:700;} .gsw__caret{font-size:7px;margin-left:5px;color:#44507e;} @media(max-width:600px){.gsw__toast{right:-4px !important;bottom:-30px !important;}} .gsw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:gswnew 5s ease-in-out infinite;} .gsw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .gsw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} \u003C/style> <div class='gsw'> <div class='gsw__pair'> <span class='gsw__logo'><img src='/formester-icon.svg' alt='Formester'/></span> <span class='gsw__flow'><span class='gsw__dot'></span><span class='gsw__dot'></span><span class='gsw__dot'></span></span> <span class='gsw__logo'><img src='/integrations/google-sheets.png' alt='Google Sheets'/></span> </div> <div class='gsw__win'> <div class='gsw__bar'><span class='gsw__cdot' style='background:#ff6058'></span><span class='gsw__cdot' style='background:#ffbd2e'></span><span class='gsw__cdot' style='background:#27c93f'></span><span class='gsw__title'>Event-Anmeldungen · Google Sheets</span></div> <div class='gsw__r gsw__r--head'><span></span><span>Name</span><span>E-Mail</span><span>Ticket</span></div> <div class='gsw__r'><span>1</span><span>Priya Sharma</span><span>priya@lumen.co</span><span>Standard</span></div> <div class='gsw__r'><span>2</span><span>Daniel Reyes</span><span>daniel@corewave.io</span><span>VIP</span></div> <div class='gsw__r'><span>3</span><span>Mia Okafor</span><span>mia@habitat.org</span><span>Standard</span></div> <div class='gsw__r gsw__r--new'><span>4</span><span>Jonas Keller</span><span>jonas@verge.dev</span><span>VIP</span></div> <div class='gsw__tabs'><span class='gsw__plus'>+</span><span class='tab on'>Antworten<span class='gsw__caret'>&#9662;</span></span><span class='tab'>Übersicht</span></div> </div> <div class='gsw__toast'><span class='gsw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Neue Antwort übertragen<small>gerade eben · Zeile 4</small></span></div> </div></div>"
const c0_title = [
  {
    id: 5164,
    text: 'Formularantworten direkt an ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5165,
    text: 'Google Sheets',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5163,
    text: ' senden',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1786,
    link: 'https://help.formester.com/en/article/google-sheets-integration-qd98d2/',
    text: 'Einrichtungsanleitung lesen (Englisch)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1787,
    link: 'https://youtu.be/Hdezp07UgDo',
    text: 'Demo ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 166,
  text: 'Google Sheets',
  tag: 'Integrationen',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5161,
    text: 'Ihre Formulardaten, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5160,
    text: 'automatisch strukturiert',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 859,
    tag: 'Echtzeit-Sync',
    tagColor: 'violet',
    title: 'Daten sofort übertragen',
    body: 'Jede Formularantwort geht im Moment des Absendens an Google Sheets. So bleiben Ihre Daten aktuell, ganz ohne manuelle Eingabe.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 860,
    tag: 'Leads verfolgen',
    tagColor: 'blue',
    title: 'Leads live im Blick',
    body: 'Sammeln Sie Anfragen, Demo-Wünsche und Anmeldungen in einer Live-Tabelle. So fassen Sie schneller nach und behalten Ihre Pipeline sauber im Blick.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 861,
    tag: 'Genauigkeit',
    tagColor: 'green',
    title: 'Fehlerfreie Datensätze',
    body: 'Vermeiden Sie Tippfehler und verlorene Einträge. Übertragene Einreichungen werden zu korrekten, strukturierten Zeilen, ohne menschliche Fehler.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 862,
    tag: 'Berichte',
    tagColor: 'amber',
    title: 'Automatisierte Berichte',
    body: 'Werten Sie Antworten sofort mit Formeln, Pivot-Tabellen und Dashboards aus, ohne Daten von Hand zu exportieren.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 297,
    title: 'Google Sheets im Tab „Automatisieren“ hinzufügen',
    description:
      'Öffnen Sie Ihr Formular, gehen Sie zu Automatisieren → Integrationen, suchen Sie Google Sheets und klicken Sie auf „Integration hinzufügen“.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Autoresponder</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Integrationen</span><span>Webhooks</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/google-sheets.png' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Google Sheets</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Synchronisieren Sie Ihre Formulardaten automatisch mit einer Tabelle.</div><div style='display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#697586;text-decoration:underline;'>Anleitung ansehen</span><span style='color:#6434d0;font-weight:700;'>+ Integration hinzufügen</span></div></div></div></div>",
    image: null,
  },
  {
    id: 298,
    title: 'Google-Konto verbinden',
    description:
      'Wählen Sie ein Konto oder fügen Sie ein neues hinzu. Melden Sie sich mit Google an und erlauben Sie einmal den Zugriff. Keine API-Schlüssel, kein Code.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:6px;'>Google-Konto</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#697586;display:flex;justify-content:space-between;align-items:center;'>Google-Konto auswählen<span style='font-size:8px;color:#697586;'>&#9650;</span></div><div style='border:1px solid #eaecf0;border-radius:8px;margin-top:6px;overflow:hidden;box-shadow:0 4px 10px rgba(15,14,26,.05);'><div style='padding:8px 11px;font-size:10.5px;color:#101828;border-bottom:1px solid #f2f4f7;'>sie@firma.de</div><div style='padding:8px 11px;font-size:10.5px;color:#6434d0;font-weight:700;'>+ Neues Konto hinzufügen</div></div></div></div>",
    image: null,
  },
  {
    id: 296,
    title: 'Tabelle auswählen und integrieren',
    description:
      'Erstellen Sie eine neue Tabelle oder fügen Sie die URL einer bestehenden ein. Auch frühere Einreichungen lassen sich übertragen. Klicken Sie auf „Integrieren“, und jede Antwort landet als saubere Zeile in der Tabelle.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Option auswählen</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#475467;margin-bottom:5px;'><span style='width:12px;height:12px;border-radius:50%;border:1.5px solid #cdd5df;flex-shrink:0;'></span>Neue Tabelle erstellen</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#101828;margin-bottom:9px;'><span style='width:12px;height:12px;border-radius:50%;border:4px solid #6434d0;flex-shrink:0;box-sizing:border-box;'></span>Bestehende Tabelle verwenden</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin-bottom:4px;'>Tabellen-URL<span style='color:#e02b2b;'>*</span></div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>https://docs.google.com/spreadsheets/d/1AtrHw</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#475467;margin:9px 0 11px;'><span style='width:13px;height:13px;border-radius:4px;background:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span>Bestehende Einreichungen zur Tabelle hinzufügen</div><div style='display:flex;gap:8px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Integrieren</span><span style='font-size:10.5px;font-weight:600;color:#475467;border:1px solid #eaecf0;border-radius:7px;padding:7px 14px;line-height:1;'>Abbrechen</span></div></div></div>",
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
    id: 219,
    name: 'Slack',
    description: 'Erhalten Sie eine Slack-Nachricht in jedem Channel, sobald ein Formular abgesendet wird.',
    link: lp('/integrations/slack/'),
  },
  {
    id: 218,
    name: 'Zapier',
    description: 'Senden Sie Formularantworten mit automatisierten Zapier-Workflows an über 8.000 Apps.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 217,
    name: 'HubSpot CRM',
    description: 'Machen Sie aus Formulareinreichungen automatisch HubSpot-Kontakte und Deals.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 222,
    name: 'Google Analytics',
    description: 'Verfolgen Sie Formularaufrufe, Starts und Abschlüsse in Google Analytics 4.',
    link: lp('/integrations/google-analytics/'),
  },
  {
    id: 220,
    name: 'Webhook',
    description: 'Senden Sie jede Einreichung für eigene Workflows an einen beliebigen Endpunkt.',
    link: lp('/integrations/webhook/'),
  },
  {
    id: 221,
    name: 'Stripe',
    description: 'Nehmen Sie Zahlungen, Spenden und Abonnements direkt in Ihren Formularen an.',
    link: lp('/integrations/stripe/'),
  },
]
const c6_title = [
  {
    id: 5162,
    text: 'Häufige Fragen zu Google Sheets und Formularen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2739,
    header: 'Was ist ein Formular-Builder für Google Sheets?',
    body: 'Ein Formular-Builder, der Antworten automatisch an Google Sheets überträgt, sodass Sie keine Daten von Hand kopieren müssen. Formester sendet jede Einreichung direkt in die Tabelle Ihrer Wahl.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2740,
    header: 'Wie sende ich Formulardaten an Google Sheets?',
    body: 'Verknüpfen Sie Ihr Formular über die Google-Sheets-Integration von Formester mit einer Tabelle: Öffnen Sie den Tab „Automatisieren“ des Formulars, wählen Sie Google Sheets, verbinden Sie Ihr Google-Konto und wählen Sie eine Tabelle.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2741,
    header: 'Kann ich ein Kontaktformular kostenlos mit Google Sheets verknüpfen?',
    body: 'Ja. Mit Formester senden Sie Daten aus Kontaktformularen im Free-Tarif an Google Sheets.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2742,
    header: 'Kann ich mehrere Formulare mit demselben Google Sheet verbinden?',
    body: 'Ja. Sie können mehrere Formulare verbinden und deren Antworten in verschiedenen Tabs derselben Tabelle ordnen.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2744,
    header: 'Was passiert, wenn ich in Google Sheets eine Zeile lösche?',
    body: 'Die Einreichung bleibt sicher in Formester, wird in Google Sheets aber nicht wiederhergestellt. Maßgeblich bleibt Ihr Formester-Dashboard.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2743,
    header: 'Was tun, wenn mein Formular keine Daten mehr an Google Sheets sendet?',
    body: 'Verbinden Sie die Integration im Tab „Automatisieren“ des Formulars neu. Bleibt das Problem bestehen, wenden Sie sich an unser Support-Team. Wir helfen Ihnen bei der Lösung.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2745,
    header: 'Was ist Formester?',
    body: 'Formester ist ein Online-Formular-Builder, mit dem Sie per Drag-and-drop-Editor oder KI Formulare, Umfragen und Quiz erstellen. Er verbindet sich mit den Tools, die Ihr Team schon nutzt, zum Beispiel Google Sheets, Slack, HubSpot und Zapier. So fließen Ihre Formulardaten dorthin, wo Sie sie brauchen.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1784,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1785,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Google Sheets-Formular: Antworten live in Sheets | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/de/google-sheets-formular/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-14T15:16:45.288Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Verbinden Sie Ihr Formular mit Google Sheets und übertragen Sie jede Einreichung in Echtzeit. Kein Abtippen, keine Exporte. In unter zwei Minuten eingerichtet.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Google Sheets-Formular: Antworten live in Sheets | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/de/google-sheets-formular/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Google Sheets-Formular: Antworten live in Sheets | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Verbinden Sie Ihr Formular mit Google Sheets und übertragen Sie jede Einreichung in Echtzeit. Kein Abtippen, keine Exporte. In unter zwei Minuten eingerichtet.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Google-Sheets-Integration von Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/de/google-sheets-formular/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Google Sheets-Formular: Antworten live in Sheets | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Verbinden Sie Ihr Formular mit Google Sheets und übertragen Sie jede Einreichung in Echtzeit. Kein Abtippen, keine Exporte. In unter zwei Minuten eingerichtet.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Google-Sheets-Integration von Formester',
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
        'Google Sheets Formular',
        'Formularantworten an Google Sheets senden',
        'Formular in Tabelle übertragen',
        'Formester Google Sheets',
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
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Google Sheets',
        item: 'https://formester.com/de/google-sheets-formular/',
      },
    ],
  },
])
</script>
