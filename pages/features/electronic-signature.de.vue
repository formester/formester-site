<template>
  <div>
    <HeroV2
      description="Elektronische Unterschrift erstellen: Fügen Sie einem Formular ein Unterschriftsfeld hinzu und holen Sie die Unterschrift rechtsgültig zusammen mit der Einreichung ein. Ideal für Verträge, Vereinbarungen, Einverständniserklärungen und Freigaben."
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
      label="Das Vertrauen führender Organisationen"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CalloutDiagram
      eyebrow="Aufbau"
      description="Eine Unterschrift in einem Formester-Formular ist mehr als ein Bild: Sie wird mit den Angaben gespeichert, die sie gültig und nachvollziehbar machen."
      :mockHtml="c2_mockHtml"
      :title="c2_title"
      :pins="c2_pins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Warum Teams sie nutzen"
      description="Holen Sie Unterschriften direkt mit der Einreichung ein, ohne Drucken, Scannen oder Nachfragen nach einer handschriftlichen Unterschrift."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="So funktioniert es"
      heading="Elektronische Unterschriften in drei Schritten einholen"
      description="Fügen Sie das Feld hinzu, veröffentlichen Sie das Formular und lassen Sie sich benachrichtigen."
      background="#f9fafb"
      :steps="c4_steps"
      :buttons="c4_buttons"
      class="page-component-item"
    />

    <CardGrid eyebrow="Anwendungsfälle" columns="4" :title="c5_title" :cards="c5_cards" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      :heading="c6_heading"
      :testimonials="c6_testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Holen Sie Unterschriften in Ihren Formularen ein"
      description="Fügen Sie das Unterschriftsfeld hinzu, veröffentlichen Sie das Formular und erhalten Sie mit jeder Einreichung eine rechtsgültige elektronische Unterschrift."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CalloutDiagram from '@/components/v2/CalloutDiagram.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_mockupHtml =
  "<div style='max-width:540px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Dienstleistungsvertrag</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Vollständiger Name</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 13px;box-shadow:0 0 0 4px #f0ebfa;'><div style='font-size:12px;color:#475467;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;'><span>Unterschrift</span><span style='font-size:10px;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;'>Hier unterschreiben</span></div><div style='background:#fbfaff;border:1px dashed #d6c9f5;border-radius:8px;height:54px;display:flex;align-items:center;justify-content:center;'>\u003Cstyle>@import url('https://fonts.googleapis.com/css2?family=Sacramento&display=swap');\u003C/style><span style='font-family:Sacramento,\"Segoe Script\",\"Brush Script MT\",cursive;font-size:42px;color:#15132b;line-height:1;display:inline-block;transform:rotate(-3deg);'>Jordan Lee</span></div></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>Absenden &amp; unterschreiben</div></div></div>"
const c0_title = [
  {
    id: 4702,
    text: 'Elektronische Unterschrift erstellen ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4703,
    text: 'direkt im Formular',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1535,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1534,
    link: 'https://youtu.be/HilFL6niZzk',
    text: 'Demo ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 80,
  text: 'Elektronische Unterschrift',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_mockHtml =
  "<div style='max-width:380px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.1);overflow:hidden;'><div style='display:flex;align-items:center;justify-content:space-between;padding:11px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='font-size:12px;font-weight:600;color:#101828;'>Dienstleistungsvertrag</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;'>Unterschrieben</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:13px;'><div><div style='font-size:11px;color:#697586;margin-bottom:6px;'>Unterschrift</div><div style='background:#fbfaff;border:1px solid #eee9fb;border-radius:8px;height:50px;display:flex;align-items:center;justify-content:center;'>\u003Cstyle>@import url('https://fonts.googleapis.com/css2?family=Sacramento&display=swap');\u003C/style><span style='font-family:Sacramento,\"Segoe Script\",\"Brush Script MT\",cursive;font-size:36px;color:#15132b;line-height:1;display:inline-block;transform:rotate(-3deg);'>Jordan Lee</span></div></div><div style='display:flex;align-items:center;gap:9px;'><span style='width:28px;height:28px;border-radius:50%;background:#6434d0;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;'>JL</span><div><div style='font-size:12.5px;font-weight:600;color:#101828;'>Jordan Lee</div><div style='font-size:11px;color:#697586;'>jordan@acme.co</div></div></div><div style='display:flex;align-items:center;justify-content:space-between;border-top:1px solid #f2f4f7;padding-top:11px;'><span style='font-size:11.5px;color:#697586;'>Unterschrieben am 12.06.2026 · 14:14 Uhr</span><span style='display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#027a48;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg>Rechtsgültig</span></div></div></div>"
const c2_title = [
  {
    id: 4698,
    text: 'Was jede unterschriebene Einreichung',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4697,
    text: 'festhält',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_pins = [
  {
    id: 70,
    label: 'Die Unterschrift',
    body: 'Mit Maus, Trackpad oder Finger gezeichnet oder getippt und als Teil der Einreichung erfasst.',
  },
  {
    id: 69,
    label: 'Identität des Unterzeichners',
    body: 'Name und E-Mail-Adresse des Unterzeichners werden zu jeder Unterschrift gespeichert.',
  },
  {
    id: 72,
    label: 'Zeitstempel',
    body: 'Datum und Uhrzeit der Unterschrift werden automatisch gespeichert.',
  },
  {
    id: 71,
    label: 'Sicher & gültig',
    body: 'Verschlüsselt und rechtsverbindlich, damit Verträge und Einverständniserklärungen auch später Bestand haben.',
  },
]
const c3_title = [
  {
    id: 4696,
    text: 'Schneller und sicherer als',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4695,
    text: 'Unterschriften auf Papier',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 527,
    tag: 'Tempo',
    tagColor: 'violet',
    title: 'Unterschreiben und absenden in einem Schritt',
    body: 'Fügen Sie einem Formular ein Feld für die elektronische Unterschrift hinzu und erhalten Sie die Unterschrift mit jeder Einreichung, ohne zusätzlichen Umweg.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 529,
    tag: 'Sicherheit',
    tagColor: 'green',
    title: 'Verschlüsselt & rechtsverbindlich',
    body: 'Unterschriften sind verschlüsselt und rechtsgültig und lassen sich viel schwerer fälschen oder verlieren als ein Papierformular.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 528,
    tag: 'Mobil',
    tagColor: 'blue',
    title: 'Auf jedem Gerät unterschreiben',
    body: 'Die Unterschrift gelingt per Maus, Trackpad oder Finger, am Smartphone, Tablet oder Computer.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 530,
    tag: 'Gestaltung',
    tagColor: 'violet',
    title: 'Passt zum Stil Ihres Formulars',
    body: 'Passen Sie Größe, Farbe und Platzierung des Felds an, damit sich das Unterschreiben wie Teil Ihrer Marke anfühlt.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 532,
    tag: 'Teilen',
    tagColor: 'amber',
    title: 'An eine Person oder an Hunderte senden',
    body: 'Teilen Sie einen Link mit einem Klick. Die Empfänger erhalten das Dokument per E-Mail, unterschreiben und schließen es ab.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 531,
    tag: 'Benachrichtigungen',
    tagColor: 'rose',
    title: 'Sofort wissen, wenn unterschrieben wurde',
    body: 'Sie werden bei Abschluss benachrichtigt, und der Unterzeichner erhält eine Bestätigung mit einer Kopie.',
    mockHtml: null,
    icon: null,
  },
]
const c4_steps = [
  {
    id: 134,
    title: 'Unterschriftsfeld hinzufügen',
    description:
      'Öffnen Sie im Builder „Elemente hinzufügen“ und ziehen Sie das Unterschriftsfeld an die gewünschte Stelle.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;font-weight:700;'>✒</span>Unterschrift<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Hinzufügen</span></div>",
    image: null,
  },
  {
    id: 136,
    title: 'Speichern und veröffentlichen',
    description:
      'Ist das Formular fertig, klicken Sie auf „Speichern“ und „Veröffentlichen“. Dann teilen Sie den Link oder binden das Formular in Ihre Website ein.',
    rawHtml:
      "<div style='display:flex;gap:8px;align-items:center;'><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:8px;padding:8px 16px;'>Veröffentlichen</span><span style='flex:1;min-width:0;overflow-wrap:anywhere;border:1px solid #d0d5dd;border-radius:8px;padding:8px 12px;font-size:12px;color:#697586;'>formester.com/f/agreement</span></div>",
    image: null,
  },
  {
    id: 135,
    title: 'Benachrichtigt werden & auswerten',
    description:
      'Erhalten Sie zu jeder neuen unterschriebenen Antwort eine E-Mail, exportieren Sie nach Excel oder Google Sheets oder sehen Sie sich die Statistiken in Formester an.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><div style='font-size:12px;font-weight:600;color:#101828;'>Vertrag unterschrieben · Jordan Lee</div></div>",
    image: null,
  },
]
const c4_buttons = []
const c5_title = [
  {
    id: 4694,
    text: 'Gemacht für Dokumente, die',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4699,
    text: 'eine Unterschrift brauchen',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_cards = [
  {
    id: 533,
    tag: 'Geschäft',
    tagColor: 'violet',
    title: 'Verträge & Vereinbarungen',
    body: 'Schließen Sie Geschäfte schneller ab: Kunden unterschreiben Dienstleistungsverträge von überall, mit rechtsverbindlichem Nachweis.',
    mockHtml: null,
    icon: null,
    link: lp('/contract-generator/'),
    linkText: 'Vertrag erstellen',
  },
  {
    id: 534,
    tag: 'Einwilligung',
    tagColor: 'green',
    title: 'Einverständniserklärungen',
    body: 'Holen Sie die Einwilligung von Eltern oder Kunden für Veranstaltungen und Behandlungen ein, regelkonform und dokumentiert.',
    link: lp('/consent-form-generator/'),
    linkText: 'Einverständniserklärung erstellen',
    mockHtml: null,
    icon: null,
  },
  {
    id: 536,
    tag: 'Recht',
    tagColor: 'blue',
    title: 'Rechtsdokumente',
    body: 'Eidesstattliche Erklärungen, Haftungsverzichte und andere Rechtsformulare werden schnell unterschrieben und sicher gespeichert.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 535,
    tag: 'Onboarding',
    tagColor: 'amber',
    title: 'Kunden-Onboarding',
    body: 'Senden Sie Verträge und Vereinbarungen zur Unterschrift und starten Sie jede Zusammenarbeit professionell.',
    mockHtml: null,
    icon: null,
  },
]
const c6_heading = [
  {
    id: 4700,
    text: 'Teams unterschreiben mit Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_testimonials = [
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und langsam zu erlernen. Formester dagegen war sehr einfach einzurichten, und die Bedienung ist nahtlos! Ich kann es nur empfehlen!',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Ich wechsle gerade mit meinen Formularen von Paperform, wo ich seit über 4 Jahren Nutzerin bin. Bisher gefällt mir die Software sehr! Auf meinen Websites und denen meines Mannes habe ich die eingebetteten Paperform-Formulare und Popups schon durch Formester-Formulare ersetzt.',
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
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester ist einfach genug für Menschen ohne Programmierkenntnisse und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist meiner Meinung nach eine der Stärken des Produkts. Außerdem steht der Gründer für Fragen und Zweifel zur Verfügung, was nicht alltäglich ist.',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Ich nutze Formester, um Formulare zu erstellen, und bin rundum beeindruckt. Die Plattform bietet viele Funktionen … Besonders hebt sich der außergewöhnliche Kundenservice ab (Antworten in der Regel innerhalb von 10 Minuten). Auch die Preise sind sehr fair … Sehr empfehlenswert!\n',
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
      'Formester ist eines der besten unterschätzten Umfrage-Tools … Es lässt sich extrem gut anpassen … Der Support ist großartig … Ich empfehle es jedem, der eine Alternative zu den üblichen Formular-Erstellern sucht.',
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
    id: 4701,
    text: 'Häufige Fragen zur elektronischen Unterschrift',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2320,
    header: 'Was ist ein Feld für die elektronische Unterschrift?',
    body: 'Es ist ein Formularelement, mit dem Befragte per Zeichnen oder Tippen unterschreiben können, als Teil ihrer Einreichung. So erhalten Sie die Unterschrift und die Formulardaten gemeinsam.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2321,
    header: 'Sind mit Formester eingeholte Unterschriften rechtsverbindlich?',
    body: 'Ja. Jede Unterschrift ist rechtsgültig und wird mit der Identität des Unterzeichners und einem Zeitstempel gespeichert. Das hält bei Verträgen, Einverständniserklärungen und Vereinbarungen Bestand.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2322,
    header: 'Ist das sicher?',
    body: 'Unterschriften werden verschlüsselt und sicher gespeichert, und lassen sich viel schwerer fälschen oder verlieren als ein Papierformular.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2323,
    header: 'Kann man auch mobil unterschreiben?',
    body: 'Ja. Das Unterschriftsfeld funktioniert auf jedem Gerät. Man kann am Smartphone, Tablet oder Computer per Maus, Trackpad oder Finger unterschreiben.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2324,
    header: 'Wofür kann ich Formulare mit elektronischer Unterschrift nutzen?',
    body: 'Für Verträge und Vereinbarungen, Einverständniserklärungen, Rechtsdokumente wie Haftungsverzichte und eidesstattliche Erklärungen sowie Kunden-Onboarding, also für alles, was eine Unterschrift braucht.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2325,
    header: 'Gibt es das Unterschriftsfeld im Free-Tarif?',
    body: 'Ja, Sie können ein Unterschriftsfeld hinzufügen und kostenlos Unterschriften einholen.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1532,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1533,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Elektronische Unterschrift erstellen im Formular | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/de/elektronische-unterschrift-erstellen/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:55.705Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Elektronische Unterschrift erstellen: Unterschriftsfeld hinzufügen, rechtsgültige Unterschriften mit der Einreichung erhalten. Verschlüsselt, mobil.',
    },
    {
      hid: 'og:site_name',
      property: 'og:site_name',
      content: 'Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/de/elektronische-unterschrift-erstellen/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Elektronische Unterschrift erstellen im Formular | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Elektronische Unterschrift erstellen: Unterschriftsfeld hinzufügen, rechtsgültige Unterschriften mit der Einreichung erhalten. Verschlüsselt, mobil.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester-Logo',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/de/elektronische-unterschrift-erstellen/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Elektronische Unterschrift erstellen im Formular | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Elektronische Unterschrift erstellen: Unterschriftsfeld hinzufügen, rechtsgültige Unterschriften mit der Einreichung erhalten. Verschlüsselt, mobil.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formester-Logo',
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
        name: 'Was ist ein Feld für die elektronische Unterschrift?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Es ist ein Formularelement, mit dem Befragte per Zeichnen oder Tippen unterschreiben können, als Teil ihrer Einreichung. So erhalten Sie die Unterschrift und die Formulardaten gemeinsam.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Sind mit Formester eingeholte Unterschriften rechtsverbindlich?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Jede Unterschrift ist rechtsgültig und wird mit der Identität des Unterzeichners und einem Zeitstempel gespeichert. Das hält bei Verträgen, Einverständniserklärungen und Vereinbarungen Bestand.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Ist das sicher?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Unterschriften werden verschlüsselt und sicher gespeichert, und lassen sich viel schwerer fälschen oder verlieren als ein Papierformular.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann man auch mobil unterschreiben?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Das Unterschriftsfeld funktioniert auf jedem Gerät. Man kann am Smartphone, Tablet oder Computer per Maus, Trackpad oder Finger unterschreiben.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Wofür kann ich Formulare mit elektronischer Unterschrift nutzen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Für Verträge und Vereinbarungen, Einverständniserklärungen, Rechtsdokumente wie Haftungsverzichte und eidesstattliche Erklärungen sowie Kunden-Onboarding, also für alles, was eine Unterschrift braucht.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Gibt es das Unterschriftsfeld im Free-Tarif?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja, Sie können ein Unterschriftsfeld hinzufügen und kostenlos Unterschriften einholen.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
