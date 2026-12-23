<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="Verfügbar im Business-Tarif"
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
      label="Von führenden Organisationen genutzt"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Warum es sich lohnt"
      description="Mit dem Zwischenspeichern entfällt der Druck, alles in einem Zug zu schaffen. So beginnen mehr Menschen auch längere Formulare, behalten ihre Antworten und kommen zurück, um sie abzuschließen."
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="So funktioniert es"
      heading="Formular zwischenspeichern in vier einfachen Schritten"
      description="Aktivieren Sie die Funktion für Ihr Formular, und Ihre Befragten können jederzeit pausieren und weitermachen. Ein Konto ist nicht nötig."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <CardGrid eyebrow="Anwendungsfälle" columns="4" :title="c4_title" :cards="c4_cards" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      :heading="c5_heading"
      :testimonials="c5_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Verfügbar im Business-Tarif"
      heading="Damit mehr Menschen Ihre längsten Formulare abschließen"
      description="Aktivieren Sie das Zwischenspeichern, teilen Sie Ihr Formular und lassen Sie Ihre Befragten weitermachen, wann es ihnen passt."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Lange Formulare und Anträge müssen nicht in einer Sitzung fertig werden. Befragte können das Formular zwischenspeichern, erhalten einen Link zum Fortsetzen und machen genau dort weiter, wo sie aufgehört haben. Alle Antworten bleiben erhalten.'
const c0_mockupHtml =
  "<div style='max-width:520px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Mitgliedsantrag</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#697586;'><span>Schritt 3 von 6</span><span style='font-weight:600;color:#472594;'>50 % abgeschlossen</span></div><div style='height:6px;border-radius:999px;background:#eaecf0;overflow:hidden;'><span style='display:block;height:100%;width:50%;background:#6434d0;border-radius:999px;'></span></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Vollständiger Name</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Organisation</div><div style='font-size:13px;color:#101828;'>Acme Co.</div></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Berufserfahrung in Jahren</div><div style='font-size:13px;color:#98a2b3;'>In Bearbeitung…</div></div><div style='display:flex;align-items:center;gap:10px;'><span style='flex:1;border:1px solid #6434d0;color:#472594;font-size:13px;font-weight:600;text-align:center;border-radius:10px;padding:11px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;gap:7px;'><svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z'/><path d='M17 21v-8H7v8'/><path d='M7 3v5h8'/></svg>Speichern &amp; später fortsetzen</span><span style='flex:1;background:#6434d0;color:#fff;font-size:13px;font-weight:600;text-align:center;border-radius:10px;padding:11px;'>Weiter</span></div><div style='margin-top:4px;display:flex;align-items:flex-start;gap:10px;border:1px solid #d3f0e0;background:#ecfdf3;border-radius:12px;padding:11px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#fff;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><div style='flex:1;min-width:0;'><div style='font-size:12px;font-weight:600;color:#054f31;'>Link zum Fortsetzen an jordan@acme.co gesendet</div><div style='display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-size:11px;color:#175cd3;background:#fff;border:1px solid #d3f0e0;border-radius:999px;padding:4px 10px;max-width:100%;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='#175cd3' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1'/><path d='M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'/></svg><span style='overflow:hidden;text-overflow:ellipsis;white-space:nowrap;'>forms.formester.com/r/8t1h…</span></div></div></div></div></div>"
const c0_title = [
  {
    id: 4871,
    text: 'Formulare ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4870,
    text: 'zwischenspeichern',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 4872,
    text: ' und später fortsetzen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1607,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Formular erstellen',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1606,
    link: 'https://youtu.be/8t1hNh3s8bk',
    text: 'Demo ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 98,
  text: 'Zwischenspeichern',
  tag: 'Business',
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 4867,
    text: 'Lange Formulare,',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4865,
    text: ' abgeschlossen im eigenen Tempo',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 675,
    tag: 'Abschluss',
    tagColor: 'violet',
    title: 'Weniger abgebrochene Formulare',
    body: 'Wer eine Pause machen und zurückkommen kann, schließt das Formular viel eher ab, statt auf halbem Weg aufzugeben.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 677,
    tag: 'Kontinuität',
    tagColor: 'blue',
    title: 'Antworten bleiben erhalten',
    body: 'Alle bisherigen Eingaben werden gespeichert. Ihre Befragten müssen also nichts noch einmal eintippen.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 676,
    tag: 'Komfort',
    tagColor: 'green',
    title: 'Von überall weitermachen',
    body: 'Über einen Link machen Ihre Befragten an einem anderen Tag oder auf einem anderen Gerät genau dort weiter, wo sie aufgehört haben.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 680,
    tag: 'Länge',
    tagColor: 'amber',
    title: 'Gemacht für lange Formulare',
    body: 'Anträge, Anmeldungen und ausführliche Umfragen wirken machbar, wenn man sie in mehreren Sitzungen abschließen kann.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 678,
    tag: 'Erlebnis',
    tagColor: 'rose',
    title: 'Weniger Zeitdruck',
    body: 'Ihre Befragten können vor dem Weitermachen Angaben zusammensuchen oder Fakten prüfen. Das führt zu genaueren, durchdachteren Antworten.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 679,
    tag: 'Datenqualität',
    tagColor: 'violet',
    title: 'Vollständigere Antworten',
    body: 'Wer zurückkommt, füllt meist jeden Abschnitt aus. So erhalten Sie gehaltvollere und besser nutzbare Einreichungen.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 161,
    title: 'Zwischenspeichern aktivieren',
    description:
      'Aktivieren Sie im Builder das Zwischenspeichern für Ihr Formular. Beim Ausfüllen sehen Ihre Befragten dann eine Option zum Speichern.',
    rawHtml:
      "<div style='display:inline-flex;align-items:center;gap:9px;font-size:13px;color:#101828;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;background:#fff;'><span style='width:32px;height:19px;border-radius:999px;background:#6434d0;position:relative;'><span style='position:absolute;top:2px;right:2px;width:15px;height:15px;border-radius:50%;background:#fff;'></span></span>Zwischenspeichern · Ein</div>",
    image: null,
  },
  {
    id: 158,
    title: 'Befragte speichern ihren Stand',
    description:
      'Mittendrin klickt eine Person auf „Speichern & später fortsetzen“, und ihre bisherigen Antworten werden sicher gespeichert.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#697586;'><span>Schritt 3 von 6</span><span style='font-weight:600;color:#472594;'>50 %</span></div><div style='height:6px;border-radius:999px;background:#eaecf0;overflow:hidden;'><span style='display:block;height:100%;width:50%;background:#6434d0;border-radius:999px;'></span></div><span style='align-self:flex-start;display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:9px;padding:8px 12px;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z'/><path d='M17 21v-8H7v8'/><path d='M7 3v5h8'/></svg>Speichern &amp; später fortsetzen</span></div>",
    image: null,
  },
  {
    id: 160,
    title: 'Sie erhalten einen Link zum Fortsetzen',
    description:
      'Es entsteht ein eindeutiger Link, der oft per E-Mail gesendet wird. Er führt direkt zum gespeicherten Stand zurück.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:28px;height:28px;border-radius:7px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1'/><path d='M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'/></svg></span><div style='flex:1;min-width:0;'><div style='font-size:12px;font-weight:600;color:#101828;'>Link zum Fortsetzen</div><div style='font-size:11px;color:#697586;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;'>forms.formester.com/r/8t1h…</div></div><span style='font-size:11px;font-weight:600;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;'>Per E-Mail gesendet</span></div>",
    image: null,
  },
  {
    id: 159,
    title: 'Später abschließen, wo sie aufgehört haben',
    description:
      'Wenn es passt, öffnet der Link das Formular mit allen Antworten an ihrem Platz. Ihre Befragten füllen den Rest aus und senden ab.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;'><span style='flex:1;display:inline-flex;align-items:center;gap:7px;border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12px;color:#475467;'><span style='width:18px;height:18px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span>Stand geladen</span><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:9px;padding:9px 16px;'>Absenden</span></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 4864,
    text: 'Wo sich Zwischenspeichern',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4866,
    text: ' wirklich auszahlt',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 671,
    tag: 'Anträge',
    tagColor: 'violet',
    title: 'Mitgliedsanträge und Bewerbungen',
    body: 'Lassen Sie Bewerbende Unterlagen und Angaben über mehrere Sitzungen zusammentragen, statt ein langes Formular abzubrechen.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 674,
    tag: 'Anmeldung',
    tagColor: 'green',
    title: 'Anmeldung zu Events und Programmen',
    body: 'Alle melden sich in ihrem eigenen Tempo an und kommen zurück, um vor dem Absenden Details zu bestätigen oder weitere Teilnehmende hinzuzufügen.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 673,
    tag: 'Umfragen',
    tagColor: 'blue',
    title: 'Lange Umfragen und Studien',
    body: 'Sorgen Sie für vollständige Antworten in ausführlichen Umfragen: Ihre Befragten können pausieren und weitermachen, ohne Antworten zu verlieren.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 672,
    tag: 'Onboarding',
    tagColor: 'amber',
    title: 'Aufnahme von Kunden und Patienten',
    body: 'Aufnahmeformulare mit vielen Abschnitten werden fertig, wenn man sie zwischenspeichern und dann fortsetzen kann, wenn es passt.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4868,
    text: 'Teams sammeln mit Formester vollständigere Antworten',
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
      'Ich nutze Formester zum Erstellen meiner Formulare und bin rundum beeindruckt. Die Plattform bietet eine Fülle an Funktionen… Was sie wirklich auszeichnet, ist der außergewöhnliche Kundenservice (Antworten meist innerhalb von 10 Minuten). Auch die Preise sind sehr fair… Absolut empfehlenswert!\n',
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
      'Formester ist eines der besten unterschätzten Umfrage-Tools überhaupt… Es lässt sich extrem gut anpassen… Der Support ist großartig… Ich empfehle es uneingeschränkt jedem, der eine Alternative zu den üblichen Formular-Erstellern sucht.',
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
    id: 4869,
    text: 'Häufige Fragen zum Zwischenspeichern',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2430,
    header: 'Was bedeutet es, ein Formular zwischenzuspeichern?',
    body: 'Befragte speichern ihren Stand mitten im Formular und machen später über einen Link weiter. Alle bereits eingegebenen Antworten sind noch da.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2431,
    header: 'Wie kommen Befragte zu einem gespeicherten Formular zurück?',
    body: 'Beim Speichern entsteht ein eindeutiger Link zum Fortsetzen, der oft an die E-Mail-Adresse der Person gesendet wird. Er öffnet das Formular genau an der Stelle, an der sie aufgehört hat.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2432,
    header: 'Bleiben die Antworten erhalten, wenn jemand die Seite verlässt?',
    body: 'Ja. Alles, was vor dem Speichern eingegeben wurde, bleibt erhalten. Niemand muss etwas noch einmal eintippen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2433,
    header: 'Kann man das Formular auf einem anderen Gerät abschließen?',
    body: 'Ja. Der Link zum Fortsetzen funktioniert auf jedem Gerät. Man kann also auf dem Smartphone anfangen und später am Computer weitermachen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2434,
    header: 'Für welche Formulare eignet sich das am besten?',
    body: 'Ideal ist es für lange Formulare wie Anträge, Anmeldungen, Aufnahmeformulare und ausführliche Umfragen, die sich nicht immer in einer Sitzung abschließen lassen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2435,
    header: 'Ist das Zwischenspeichern in allen Tarifen verfügbar?',
    body: 'Das Zwischenspeichern ist im Business-Tarif verfügbar. Details finden Sie auf der Preisseite.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1604,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Formular erstellen',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1605,
    link: lp('/pricing'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Formulare zwischenspeichern und fortsetzen | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/de/formular-zwischenspeichern/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:48.793Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Befragte speichern lange Formulare und Umfragen zwischen und machen später über einen Link weiter. Antworten bleiben erhalten, mehr Menschen schließen ab.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formulare zwischenspeichern und fortsetzen | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/de/formular-zwischenspeichern/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formulare zwischenspeichern und fortsetzen | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Befragte speichern lange Formulare und Umfragen zwischen und machen später über einen Link weiter. Antworten bleiben erhalten, mehr Menschen schließen ab.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_save_and_continue_feature_page_hero_image_f931790ea9.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formulare zwischenspeichern und fortsetzen | Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/de/formular-zwischenspeichern/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formulare zwischenspeichern und fortsetzen | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Befragte speichern lange Formulare und Umfragen zwischen und machen später über einen Link weiter. Antworten bleiben erhalten, mehr Menschen schließen ab.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_save_and_continue_feature_page_hero_image_f931790ea9.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formulare zwischenspeichern und fortsetzen | Formester',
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
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_save_and_continue_feature_page_hero_image_f931790ea9.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: ['Formular zwischenspeichern'],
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
        name: 'Was bedeutet es, ein Formular zwischenzuspeichern?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Befragte speichern ihren Stand mitten im Formular und machen später über einen Link weiter. Alle bereits eingegebenen Antworten sind noch da.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Wie kommen Befragte zu einem gespeicherten Formular zurück?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Beim Speichern entsteht ein eindeutiger Link zum Fortsetzen, der oft an die E-Mail-Adresse der Person gesendet wird. Er öffnet das Formular genau an der Stelle, an der sie aufgehört hat.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Bleiben die Antworten erhalten, wenn jemand die Seite verlässt?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Alles, was vor dem Speichern eingegeben wurde, bleibt erhalten. Niemand muss etwas noch einmal eintippen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann man das Formular auf einem anderen Gerät abschließen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Der Link zum Fortsetzen funktioniert auf jedem Gerät. Man kann also auf dem Smartphone anfangen und später am Computer weitermachen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Für welche Formulare eignet sich das am besten?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ideal ist es für lange Formulare wie Anträge, Anmeldungen, Aufnahmeformulare und ausführliche Umfragen, die sich nicht immer in einer Sitzung abschließen lassen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Ist das Zwischenspeichern in allen Tarifen verfügbar?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Das Zwischenspeichern ist im Business-Tarif verfügbar. Details finden Sie auf der Preisseite.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
