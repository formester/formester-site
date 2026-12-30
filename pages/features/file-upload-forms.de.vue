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
      label="Von führenden Organisationen genutzt"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="So funktioniert es"
      heading="Formular mit Datei-Upload in drei Schritten erstellen"
      description="Fügen Sie das Feld hinzu, legen Sie fest, was hochgeladen werden darf, und sammeln Sie jede Datei in Ihrem Dashboard."
      background="#f9fafb"
      :steps="c2_steps"
      :buttons="c2_buttons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Was Sie bekommen"
      description="Erstellen Sie das Formular, legen Sie die Regeln fest, und lassen Sie Ihre Befragten Dateien anhängen. Jeder Upload landet bei der zugehörigen Einreichung und steht bereit, wenn Sie ihn brauchen."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <CardGrid eyebrow="Wo es hilft" columns="4" :title="c4_title" :cards="c4_cards" class="page-component-item" />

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
      heading="Dateien direkt in Ihren Formularen sammeln"
      description="Fügen Sie ein Datei-Upload-Feld hinzu, legen Sie Dateitypen und Größenlimit fest und veröffentlichen Sie das Formular. Die Dateien landen sicher in Ihrem Dashboard und stehen zum Download bereit."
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
  'Ein Formular mit Datei-Upload erstellen Sie ganz einfach: Fügen Sie ein Upload-Feld hinzu, und Ihre Befragten hängen Dokumente, Bilder und mehr an ihre Einreichung an. Legen Sie die erlaubten Dateitypen und das Größenlimit fest, und finden Sie jede Datei in Ihrem Dashboard.'
const c0_mockupHtml =
  "<div style='max-width:520px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Upload</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Vollständiger Name</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px dashed #b9a6ec;background:#fbfaff;border-radius:12px;padding:20px 14px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;'><span style='width:38px;height:38px;border-radius:50%;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 16V4'/><path d='M6 10l6-6 6 6'/><path d='M4 20h16'/></svg></span><div style='font-size:13px;font-weight:600;color:#101828;'>Dateien hierher ziehen oder <span style='color:#6434d0;'>durchsuchen</span></div><div style='font-size:11px;color:#98a2b3;'>PDF, PNG, JPG · bis zu 25 MB</div></div><div style='display:flex;align-items:center;gap:10px;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>PDF</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>portfolio.pdf</div><div style='font-size:10px;color:#98a2b3;'>2,4 MB</div></div><span style='width:20px;height:20px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span></div><div style='display:flex;align-items:center;gap:10px;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>JPG</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>headshot.jpg</div><div style='height:5px;border-radius:999px;background:#eaecf0;margin-top:5px;overflow:hidden;'><span style='display:block;height:100%;width:68%;background:#6434d0;border-radius:999px;'></span></div></div><span style='font-size:10px;color:#697586;'>68%</span></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>Absenden</div></div></div>"
const c0_title = [
  {
    id: 4747,
    text: 'Formular mit Datei-Upload: ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4746,
    text: 'Dateien direkt im Formular sammeln',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1554,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1555,
    link: 'https://youtu.be/LwGDJm9m5rU',
    text: 'Demo ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 85,
  text: 'Datei-Upload-Formulare',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_steps = [
  {
    id: 147,
    title: 'Datei-Upload-Feld hinzufügen',
    description:
      'Öffnen Sie im Builder „Elemente hinzufügen“ und ziehen Sie das Feld „Datei-Upload“ in ein neues oder bestehendes Formular.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M12 16V4'/><path d='M6 10l6-6 6 6'/></svg></span>Datei-Upload<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Hinzufügen</span></div>",
    image: null,
  },
  {
    id: 145,
    title: 'Erlaubte Typen und Größenlimit festlegen',
    description:
      'Wählen Sie, welche Dateitypen Ihre Befragten anhängen dürfen, legen Sie eine maximale Größe fest und erlauben Sie bei Bedarf mehrere Dateien.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;gap:7px;align-items:center;flex-wrap:wrap;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PDF</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PNG</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>JPG</span><span style='font-size:11px;font-weight:600;color:#697586;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>+ jeder Typ</span></div><span style='display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:#6434d0;background:#f0ebfa;border-radius:999px;padding:4px 10px;align-self:flex-start;'>Max. 25 MB · mehrere Dateien</span></div>",
    image: null,
  },
  {
    id: 146,
    title: 'Dateien sammeln und abrufen',
    description:
      'Veröffentlichen Sie das Formular. Jede hochgeladene Datei wird sicher bei der Einreichung gespeichert und steht in Ihrem Dashboard zum Download bereit.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>PDF</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>portfolio.pdf</div><div style='font-size:10px;color:#98a2b3;'>Jordan Lee · 2,4 MB</div></div><span style='display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#6434d0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 4v12'/><path d='M6 10l6 6 6-6'/><path d='M4 20h16'/></svg>Herunterladen</span></div>",
    image: null,
  },
]
const c2_buttons = []
const c3_title = [
  {
    id: 4743,
    text: 'Alles, was Sie brauchen, um',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4740,
    text: 'Dateien online zu sammeln',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 577,
    tag: 'Jede Datei',
    tagColor: 'violet',
    title: 'Jeden Dateityp akzeptieren',
    body: 'Sammeln Sie PDFs, Bilder, Dokumente, Tabellen oder jede andere Datei. Bei Bedarf beschränken Sie das Feld auf bestimmte Dateitypen.',
    mockHtml:
      "<div style='display:flex;gap:7px;align-items:center;flex-wrap:wrap;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PDF</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>DOCX</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PNG</span><span style='font-size:11px;font-weight:600;color:#697586;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>+ weitere</span></div>",
    icon: null,
  },
  {
    id: 578,
    tag: 'Limits',
    tagColor: 'amber',
    title: 'Größenlimits festlegen',
    body: 'Legen Sie eine maximale Dateigröße fest, damit Einreichungen überschaubar bleiben und Sie nur erhalten, was Sie brauchen können.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#475467;'><span style='width:20px;height:20px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;'>↥</span>Bis zu 25 MB pro Datei</div>",
    icon: null,
  },
  {
    id: 579,
    tag: 'Mehrere',
    tagColor: 'blue',
    title: 'Mehrere Dateien erlauben',
    body: 'Lassen Sie Ihre Befragten mehrere Dateien in einem Feld anhängen. Ideal für Portfolios, Fotoserien und Dokumentenpakete.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#101828;'><span style='width:20px;height:20px;border-radius:5px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>JPG</span>cover.jpg</div><div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#697586;'><span style='width:20px;height:20px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>PDF</span>brief.pdf</div></div>",
    icon: null,
  },
  {
    id: 581,
    tag: 'Sicher',
    tagColor: 'green',
    title: 'Sicher gespeichert',
    body: 'Hochgeladene Dateien werden sicher übertragen und gespeichert, der richtigen Einreichung zugeordnet und sind nur für Sie sichtbar.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#475467;'><span style='width:20px;height:20px;border-radius:6px;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span>Verschlüsselt &amp; privat</div>",
    icon: null,
  },
  {
    id: 580,
    tag: 'Dashboard',
    tagColor: 'violet',
    title: 'Aus dem Dashboard herunterladen',
    body: 'Sie finden jede Datei direkt bei ihrer Einreichung und können sie jederzeit herunterladen. Kein Suchen im Postfach, kein Nachfragen nach Anhängen.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;border:1px solid #eaecf0;border-radius:8px;padding:7px 10px;font-size:12px;color:#101828;'><span style='width:20px;height:20px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>PDF</span>resume.pdf<span style='margin-left:auto;display:inline-flex;align-items:center;color:#6434d0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 4v12'/><path d='M6 10l6 6 6-6'/><path d='M4 20h16'/></svg></span></div>",
    icon: null,
  },
  {
    id: 582,
    tag: 'Überall',
    tagColor: 'rose',
    title: 'Auf jedem Gerät nutzbar',
    body: 'Ihre Befragten laden direkt vom Smartphone, Tablet oder Computer hoch: per Drag-and-drop am Desktop, per Tippen auf dem Handy.',
    mockHtml:
      "<div style='display:flex;gap:7px;align-items:center;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Desktop</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Mobil</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Tablet</span></div>",
    icon: null,
  },
]
const c4_title = [
  {
    id: 4742,
    text: 'Gemacht für Formulare, die',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4741,
    text: 'einen Anhang brauchen',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 585,
    tag: 'Recruiting',
    tagColor: 'violet',
    title: 'Bewerbungen',
    body: 'Sammeln Sie mit jeder Bewerbung Lebensläufe, Anschreiben und Portfolios, alles der Bewerberin oder dem Bewerber zugeordnet.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 583,
    tag: 'Kreativ',
    tagColor: 'blue',
    title: 'Portfolio- und Foto-Einreichungen',
    body: 'Lassen Sie Bewerbende und Teilnehmende Bilder, Designdateien und Reels direkt im Formular hochladen.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 584,
    tag: 'Support',
    tagColor: 'amber',
    title: 'Dokumente und Unterlagen',
    body: 'Holen Sie unterschriebene Formulare, Ausweise, Belege und weitere Unterlagen ein, ohne E-Mail-Hin-und-her.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 586,
    tag: 'Service',
    tagColor: 'green',
    title: 'Angebote und Projekt-Briefings',
    body: 'Lassen Sie Kundinnen und Kunden Spezifikationen, Referenzen und Material anhängen, wenn sie ein Angebot anfragen oder ein Projekt starten.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4744,
    text: 'Teams sammeln Dateien mit Formester',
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
    id: 4745,
    text: 'Häufige Fragen zu Formularen mit Datei-Upload',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 'no-google-account',
    header: 'Können Kunden Dateien ohne Google-Konto hochladen?',
    body: 'Ja. Kunden können Dateien über ein öffentliches Formester-Formular ohne Google-Konto und ohne Formester-Konto hochladen. Google Forms verlangt für Datei-Uploads eine Anmeldung bei Google. Bei Formester hängen Kunden ihre Dateien ohne Anmeldung direkt an ihre Einreichung an.',
    body_markdown: null,
    list: [],
    linkText: 'Formester mit Google Forms vergleichen',
    linkUrl: lp('/google-forms-alternative/'),
  },
  {
    id: 'free-plan-storage',
    header: 'Sind Datei-Uploads im Free-Tarif von Formester enthalten?',
    body: 'Ja. Der Free-Tarif von Formester enthält Datei-Uploads mit 100 MB Speicherplatz. Der Personal-Tarif enthält 1 GB, der Business-Tarif 50 GB.',
    body_markdown: null,
    list: [],
    linkText: 'Preise ansehen',
    linkUrl: lp('/pricing/'),
  },
  {
    id: 2353,
    header: 'Wie füge ich einem Formular ein Datei-Upload-Feld hinzu?',
    body: 'Öffnen Sie im Formester Builder „Elemente hinzufügen“ und ziehen Sie das Feld „Datei-Upload“ ins Formular. Legen Sie die erlaubten Dateitypen und das Größenlimit fest und veröffentlichen Sie das Formular. Ihre Befragten können dann beim Absenden Dateien anhängen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2354,
    header: 'Welche Dateitypen können hochgeladen werden?',
    body: 'Jeder Dateityp: PDFs, Bilder, Dokumente, Tabellen und mehr. Sie können das Feld auch auf bestimmte Dateitypen beschränken, damit Ihre Befragten nur anhängen, was Sie brauchen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2355,
    header: 'Kann ich die Dateigröße begrenzen?',
    body: 'Ja. Legen Sie am Feld eine maximale Dateigröße fest, damit Einreichungen überschaubar bleiben und Sie nur Dateien erhalten, die Sie brauchen können.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2352,
    header: 'Können Befragte mehr als eine Datei hochladen?',
    body: 'Ja. Erlauben Sie am Feld mehrere Dateien, damit Ihre Befragten mehrere auf einmal anhängen können. Praktisch für Portfolios, Fotoserien und Dokumentenpakete.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2356,
    header: 'Wo landen die hochgeladenen Dateien?',
    body: 'Jede Datei wird sicher bei ihrer Einreichung in Ihrem Dashboard gespeichert. Dort können Sie sie jederzeit ansehen und herunterladen, ohne im Postfach zu suchen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2357,
    header: 'Sind hochgeladene Dateien sicher?',
    body: 'Ja. Dateien werden sicher übertragen und gespeichert, der richtigen Einreichung zugeordnet und sind nur für Sie sichtbar.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1552,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1553,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const TITLE = 'Formular mit Datei-Upload erstellen | Formester'
const DESCRIPTION =
  'Formular mit Datei-Upload erstellen: Upload-Feld hinzufügen, Dateitypen und Größenlimit festlegen. Mehrere Dateien, sicher gespeichert, im Dashboard abrufbar.'
const PAGE_URL = 'https://formester.com/de/formular-mit-datei-upload/'
const META_IMAGE =
  'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_file_upload_forms_feature_page_hero_image_5d51be5e50.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-15T10:45:48.195Z' },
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
        'Formular mit Datei Upload, Datei-Upload Formular, Formular Dateien hochladen, Upload-Feld Formular, Online-Formular mit Anhang',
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
        name: 'Können Kunden Dateien ohne Google-Konto hochladen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Kunden können Dateien über ein öffentliches Formester-Formular ohne Google-Konto und ohne Formester-Konto hochladen. Google Forms verlangt für Datei-Uploads eine Anmeldung bei Google. Bei Formester hängen Kunden ihre Dateien ohne Anmeldung direkt an ihre Einreichung an.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Sind Datei-Uploads im Free-Tarif von Formester enthalten?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Der Free-Tarif von Formester enthält Datei-Uploads mit 100 MB Speicherplatz. Der Personal-Tarif enthält 1 GB, der Business-Tarif 50 GB.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Wie füge ich einem Formular ein Datei-Upload-Feld hinzu?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Öffnen Sie im Formester Builder „Elemente hinzufügen“ und ziehen Sie das Feld „Datei-Upload“ ins Formular. Legen Sie die erlaubten Dateitypen und das Größenlimit fest und veröffentlichen Sie das Formular. Ihre Befragten können dann beim Absenden Dateien anhängen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Welche Dateitypen können hochgeladen werden?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Jeder Dateityp: PDFs, Bilder, Dokumente, Tabellen und mehr. Sie können das Feld auch auf bestimmte Dateitypen beschränken, damit Ihre Befragten nur anhängen, was Sie brauchen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann ich die Dateigröße begrenzen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Legen Sie am Feld eine maximale Dateigröße fest, damit Einreichungen überschaubar bleiben und Sie nur Dateien erhalten, die Sie brauchen können.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Können Befragte mehr als eine Datei hochladen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Erlauben Sie am Feld mehrere Dateien, damit Ihre Befragten mehrere auf einmal anhängen können. Praktisch für Portfolios, Fotoserien und Dokumentenpakete.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Wo landen die hochgeladenen Dateien?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Jede Datei wird sicher bei ihrer Einreichung in Ihrem Dashboard gespeichert. Dort können Sie sie jederzeit ansehen und herunterladen, ohne im Postfach zu suchen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Sind hochgeladene Dateien sicher?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Dateien werden sicher übertragen und gespeichert, der richtigen Einreichung zugeordnet und sind nur für Sie sichtbar.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
