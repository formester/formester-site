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

    <CardGrid
      eyebrow="Das bekommen Sie"
      description="Formular erstellen, Zahlung erhalten und Bestellung verwalten, alles an einem Ort und ohne mehrere Tools zu verbinden."
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StatsBanner
      variant="band"
      heading="Sichere Zahlungen, denen Ihre Kunden vertrauen"
      :stats="c3_stats"
      class="page-component-item"
    />

    <AlternatingRows eyebrow="So funktioniert es" :title="c4_title" :rows="c4_rows" class="page-component-item" />

    <CardGrid
      eyebrow="Anwendungsfälle aus der Praxis"
      columns="3"
      :title="c5_title"
      :cards="c5_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      :heading="c6_heading"
      :testimonials="c6_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Zahlungen in Ihren Formularen annehmen"
      description="Zahlungsfeld hinzufügen, Stripe, PayPal oder Authorize.net verbinden und veröffentlichen."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.de'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Fügen Sie jedem Formular ein Zahlungsfeld hinzu und nehmen Sie Geld mit Stripe, PayPal oder Authorize.net an. Sicherer, PCI-konformer Checkout, ohne zusätzliche Gebühren von Formester.'
const c0_mockupHtml =
  "<div style='max-width:560px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Kasse</span></div><div style='padding:18px;text-align:left;'><div style='display:flex;justify-content:space-between;font-size:13px;color:#475467;padding:7px 0;'><span>Workshop-Ticket × 1</span><span style='color:#101828;'>$50.00</span></div><div style='display:flex;justify-content:space-between;font-size:13px;color:#475467;padding:7px 0;border-bottom:1px solid #eaecf0;'><span>Zusatz: Material</span><span style='color:#101828;'>$20.00</span></div><div style='display:flex;justify-content:space-between;align-items:center;padding:11px 0;'><span style='font-size:13px;font-weight:600;color:#101828;'>Gesamt</span><span style='font-size:18px;font-weight:700;color:#6434d0;letter-spacing:-.02em;'>$70.00</span></div><div style='display:flex;align-items:center;gap:8px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;margin-bottom:10px;'><span style='width:26px;height:18px;border-radius:4px;background:linear-gradient(135deg,#6434d0,#7c4ce0);'></span><span style='font-size:13px;color:#101828;letter-spacing:1px;'>•••• •••• •••• 4242</span><span style='margin-left:auto;font-size:12px;color:#98a2b3;'>12/26</span></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>$70.00 bezahlen</div><div style='display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;font-size:11px;color:#697586;'><span style='font-weight:600;color:#475467;'>Stripe</span><span>·</span><span style='font-weight:600;color:#475467;'>PayPal</span><span>·</span><span style='font-weight:600;color:#475467;'>Authorize.net</span><span style='margin-left:4px;color:#027a48;'>· PCI-konform</span></div></div></div>"
const c0_title = [
  {
    id: 4824,
    text: 'Zahlungsformular erstellen und ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4825,
    text: 'direkt im Formular bezahlen lassen',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1586,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1587,
    link: 'https://youtu.be/y1yigKeFmF4',
    text: 'Demo ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 93,
  text: 'Online-Zahlungen',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 4818,
    text: 'Zahlungen und Bestellungen ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4819,
    text: 'automatisch abwickeln',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 633,
    tag: 'Zahlungsanbieter',
    tagColor: 'violet',
    title: 'Stripe, PayPal & Authorize.net',
    body: 'Verbinden Sie den Zahlungsanbieter, den Sie schon nutzen, in wenigen Minuten und nehmen Sie weltweit sichere Zahlungen an.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/stripe.svg' width='22' height='22' alt='Stripe' style='border-radius:5px;'/>Stripe<span style='margin-left:auto;font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Verbunden</span></div><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/paypal.svg' width='22' height='22' alt='PayPal' style='border-radius:5px;'/>PayPal</div><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/authorize-net.webp' width='22' height='22' alt='Authorize.net' style='border-radius:5px;'/>Authorize.net</div></div>",
    icon: null,
  },
  {
    id: 634,
    tag: 'Alles in einem',
    tagColor: 'blue',
    title: 'Formulare, Zahlungen und Bestellungen an einem Ort',
    body: 'Formular erstellen, Zahlung erhalten und Bestellung verwalten, ohne zwischen Tools zu wechseln.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;'><span style='width:30px;height:30px;border-radius:8px;background:#f0ebfa;color:#6434d0;display:flex;align-items:center;justify-content:center;font-weight:700;'>F</span><span style='font-size:18px;color:#d0d5dd;'>→</span><span style='width:30px;height:30px;border-radius:8px;background:#eff8ff;color:#175cd3;display:flex;align-items:center;justify-content:center;font-weight:700;'>$</span><span style='font-size:12px;color:#697586;margin-left:4px;'>Formular → Zahlung → Bestellung</span></div>",
    icon: null,
  },
  {
    id: 635,
    tag: 'Übersicht',
    tagColor: 'green',
    title: 'Zahlungen in Echtzeit verfolgen',
    body: 'Behalten Sie jede Transaktion im Blick, erkennen Sie fehlgeschlagene Zahlungen und behalten Sie Ihren Cashflow in einem Dashboard im Griff.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#101828;'><span>Acme Co</span><span>$70.00</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Bezahlt</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#697586;'><span>J. Lee</span><span>$50.00</span><span style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:2px 8px;'>Fehlgeschlagen</span></div></div>",
    icon: null,
  },
]
const c3_stats = [
  {
    id: 100,
    value: '3',
    label: 'Zahlungsanbieter: Stripe, PayPal, Authorize.net',
  },
  {
    id: 98,
    value: 'PCI',
    label: 'konformer Checkout',
  },
  {
    id: 99,
    value: '$0',
    label: 'Zusatzgebühren von Formester',
  },
  {
    id: 101,
    value: `${USER_COUNT}+`,
    label: 'Nutzer weltweit',
  },
]
const c4_title = [
  {
    id: 4816,
    text: 'Vom Zahlungsfeld bis zur ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4817,
    text: 'vollständigen Zahlung',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_rows = [
  {
    id: 98,
    kicker: 'Erstellen',
    title: 'Zahlungsfeld in jedes Formular einfügen',
    body: 'Ziehen Sie ein Zahlungselement in ein neues oder bestehendes Formular, legen Sie den Betrag fest oder lassen Sie Befragte ihn wählen, und wählen Sie Ihren Zahlungsanbieter.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:16px;'><div style='display:flex;align-items:center;gap:9px;margin-bottom:11px;'><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #eaecf0;border-radius:8px;padding:5px 10px;'>+ Elemente hinzufügen</span><span style='font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#98a2b3;'>Zahlung</span></div><div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;box-shadow:0 4px 12px rgba(100,52,208,.18);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Stripe<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Wird gezogen</span></div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Paypal</div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Authorize.net</div></div><div style='text-align:center;color:#b9a6ec;font-size:18px;line-height:1;margin:9px 0;'>↓</div><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 12px;box-shadow:0 0 0 4px #f0ebfa;'><div style='font-size:11px;color:#697586;margin-bottom:7px;'>Zu zahlender Betrag</div><div style='display:flex;align-items:center;gap:7px;'><span style='font-size:12.5px;font-weight:600;color:#101828;border:1px solid #eaecf0;border-radius:7px;padding:6px 9px;'>USD ▾</span><span style='flex:1;font-size:13px;color:#101828;border:1px solid #eaecf0;border-radius:7px;padding:6px 10px;'>90.00</span><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:8px;padding:7px 16px;'>Bezahlen</span></div></div></div>",
  },
  {
    id: 99,
    kicker: 'Verwalten',
    title: 'Jede Transaktion verfolgen und abgleichen',
    body: 'Jede Einreichung enthält Zahlungsstatus, Betrag und Zahlungsanbieter. Der Abgleich ist also nur ein Blick ins Dashboard.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:16px;'><div style='font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#697586;margin-bottom:10px;'>Zahlungen</div><div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#101828;'><span>Workshop · Acme</span><span style='font-weight:600;'>$70.00</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Bezahlt</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#101828;'><span>Spende · M. Roe</span><span style='font-weight:600;'>$25.00</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Bezahlt</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#697586;'><span>Bestellung · J. Lee</span><span style='font-weight:600;'>$50.00</span><span style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:2px 8px;'>Fehlgeschlagen</span></div></div></div>",
  },
]
const c5_title = [
  {
    id: 4822,
    text: 'Wofür Teams ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4823,
    text: 'Geld einnehmen',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_cards = [
  {
    id: 636,
    tag: 'Events',
    tagColor: 'blue',
    title: 'Event-Anmeldung',
    body: 'Erheben Sie Ticket- und Anmeldegebühren direkt bei der Anmeldung, ohne separaten Zahlungsschritt.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 639,
    tag: 'Bestellungen',
    tagColor: 'green',
    title: 'Produktbestellungen',
    body: 'Machen Sie aus einem Bestellformular einen Checkout mit Stripe, PayPal oder Authorize.net und wickeln Sie mehr Bestellungen online ab.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 637,
    tag: 'Mitgliedschaften',
    tagColor: 'violet',
    title: 'Mitgliedschaftsverlängerungen',
    body: 'Lassen Sie Mitglieder in einem Formular verlängern und bezahlen, damit Abonnements ohne Hin und Her aktuell bleiben.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 638,
    tag: 'Gemeinnützige',
    tagColor: 'amber',
    title: 'Spenden sammeln',
    body: 'Nehmen Sie sichere Online-Spenden an und bieten Sie Unterstützern eine schnelle, vertrauenswürdige Möglichkeit zu spenden.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 640,
    tag: 'Dienstleistungen',
    tagColor: 'rose',
    title: 'Serviceanfragen',
    body: 'Nehmen Sie die Zahlung gleich mit der Anfrage entgegen, damit Kunden in einem Schritt buchen und bezahlen.',
    mockHtml: null,
    icon: null,
  },
]
const c6_heading = [
  {
    id: 4820,
    text: 'Unternehmen lassen sich mit Formester bezahlen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_testimonials = [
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
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester gehört zu den besten unterschätzten Umfrage-Tools… Es lässt sich extrem gut anpassen… Der Support ist großartig… Ich empfehle es jedem, der eine Alternative zu den üblichen Formular-Tools sucht.',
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
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist meiner Meinung nach eine der Stärken des Produkts. Dazu kommt, dass der Gründer Fragen und Zweifel beantwortet, was nicht jeden Tag vorkommt.',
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
      'Ich nutze Formester zum Erstellen meiner Formulare und bin rundum beeindruckt. Die Plattform bietet viele Funktionen… Was sie wirklich abhebt, ist der hervorragende Kundenservice (Antworten meist innerhalb von 10 Minuten). Auch die Preise sind sehr fair… Absolut empfehlenswert!\n',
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
]
const c7_title = [
  {
    id: 4821,
    text: 'Häufige Fragen zu Online-Zahlungen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2405,
    header: 'Wie nehme ich Zahlungen in einem Formular an?',
    body: 'Fügen Sie einem beliebigen Formular ein Zahlungselement hinzu, verbinden Sie Ihren Zahlungsanbieter (Stripe, PayPal oder Authorize.net), legen Sie den Betrag fest und veröffentlichen Sie das Formular. Befragte bezahlen direkt beim Absenden.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2401,
    header: 'Welche Zahlungsanbieter werden unterstützt?',
    body: 'Formester unterstützt Stripe, PayPal und Authorize.net, sodass Sie den Anbieter nutzen können, den Sie bereits haben.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2402,
    header: 'Erhebt Formester zusätzliche Transaktionsgebühren?',
    body: 'Nein. Formester erhebt keine Transaktionsgebühren. Sie zahlen nur die üblichen Bearbeitungsgebühren Ihres Zahlungsanbieters.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2400,
    header: 'Sind Zahlungen sicher und PCI-konform?',
    body: 'Ja. Zahlungen laufen über Ihren Zahlungsanbieter in einem sicheren, PCI-konformen Checkout. Kartendaten verarbeitet also der Anbieter, sie werden nicht in Ihrem Formular gespeichert.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2403,
    header: 'Wofür kann ich Zahlungen einsammeln?',
    body: 'Für alles, was in ein Formular passt: Event- und Anmeldegebühren, Produktbestellungen, Spenden, Mitgliedschaftsverlängerungen und kostenpflichtige Serviceanfragen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2404,
    header: 'Sind Online-Zahlungen im Free-Tarif verfügbar?',
    body: 'Ja, Sie können kostenlos mit dem Einsammeln von Zahlungen beginnen. Sie zahlen nur die üblichen Bearbeitungsgebühren Ihres Zahlungsanbieters.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1584,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1585,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

const TITLE = 'Zahlungsformular erstellen mit Stripe & PayPal | Formester'
const DESCRIPTION =
  'Zahlungsformular erstellen: Zahlungsfeld einfügen und Zahlungen per Stripe, PayPal oder Authorize.net annehmen. PCI-konform, ohne Formester-Gebühren.'
const PAGE_URL = 'https://formester.com/de/zahlungsformular-erstellen/'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-15T10:45:47.584Z' },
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
        'Zahlungsformular erstellen, Online-Zahlungsformular, Formular mit Zahlungsfunktion, Bezahlformular erstellen, Formular mit PayPal',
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
        name: 'Wie nehme ich Zahlungen in einem Formular an?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Fügen Sie einem beliebigen Formular ein Zahlungselement hinzu, verbinden Sie Ihren Zahlungsanbieter (Stripe, PayPal oder Authorize.net), legen Sie den Betrag fest und veröffentlichen Sie das Formular. Befragte bezahlen direkt beim Absenden.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Welche Zahlungsanbieter werden unterstützt?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Formester unterstützt Stripe, PayPal und Authorize.net, sodass Sie den Anbieter nutzen können, den Sie bereits haben.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Erhebt Formester zusätzliche Transaktionsgebühren?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Nein. Formester erhebt keine Transaktionsgebühren. Sie zahlen nur die üblichen Bearbeitungsgebühren Ihres Zahlungsanbieters.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Sind Zahlungen sicher und PCI-konform?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Zahlungen laufen über Ihren Zahlungsanbieter in einem sicheren, PCI-konformen Checkout. Kartendaten verarbeitet also der Anbieter, sie werden nicht in Ihrem Formular gespeichert.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Wofür kann ich Zahlungen einsammeln?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Für alles, was in ein Formular passt: Event- und Anmeldegebühren, Produktbestellungen, Spenden, Mitgliedschaftsverlängerungen und kostenpflichtige Serviceanfragen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Sind Online-Zahlungen im Free-Tarif verfügbar?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja, Sie können kostenlos mit dem Einsammeln von Zahlungen beginnen. Sie zahlen nur die üblichen Bearbeitungsgebühren Ihres Zahlungsanbieters.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
