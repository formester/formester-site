<template>
  <div>
    <HeroV2
      description="Mit einem Stripe-Zahlungsformular verkaufen Sie Produkte, nehmen Buchungen an und sammeln Spenden, direkt im Formular. Stripe wickelt die Zahlung sicher ab, Sie veröffentlichen einfach das Formular."
      trustText="✓ Sicherer Stripe-Checkout · ✓ Dynamische Summen mit Berechnungen · ✓ Mehrere Währungen"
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
      description="Sie müssen keine Checkout-Seite bauen. Die Zahlung läuft direkt im Formular."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="So funktioniert es"
      heading="Stripe-Zahlungen in 3 Schritten einrichten"
      description="Integration hinzufügen, anmelden, Zahlungsfeld einfügen und Zahlungen annehmen."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <TestimonialWall
      description="Echte Bewertungen von G2, Trustpilot, Product Hunt und Capterra."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c4_title"
      :pickedReviews="c4_pickedReviews"
      :excludedReviews="c4_excludedReviews"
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
      heading="Nehmen Sie Zahlungen über Ihre Formulare an"
      description="Verbinden Sie Stripe und machen Sie aus jedem Formular einen Checkout: für Bestellungen, Buchungen, Spenden und mehr."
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
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='/integrations/stripe.svg' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>Checkout · Stripe</span></div><div style='padding:14px;text-align:center;'><div class='iw__anim' style='display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#ecfdf3;margin-bottom:8px;'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#11c15b' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></div><div style='font-size:13px;font-weight:700;color:#101828;'>Zahlung erfolgreich</div><div style='font-size:20px;font-weight:700;color:#101828;margin:4px 0 8px;'>49,00 $</div><div style='border-top:1px solid #f2f4f7;'><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Artikel</span><span style='color:#101828;font-weight:500;text-align:right;'>VIP-Ticket × 1</span></div><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Zahlungsart</span><span style='color:#101828;font-weight:500;text-align:right;'>Karte •••• 4242 · Stripe</span></div></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Zahlung eingegangen<small>gerade eben · 49,00 $</small></span></div></div></div>"
const c0_title = [
  {
    id: 5247,
    text: 'Zahlungen im Formular annehmen, mit ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5248,
    text: 'Stripe',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1842,
    link: 'https://help.formester.com/en/article/stripe-1nl4445/',
    text: 'Einrichtungsanleitung lesen (Englisch)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1843,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 180,
  text: 'Stripe',
  tag: 'Integrationen',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5245,
    text: 'Vom Formular zur ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5243,
    text: 'bezahlten Bestellung',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5242,
    text: ' in einem Schritt',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 916,
    tag: 'Umsatz',
    tagColor: 'violet',
    title: 'Direkt im Formular verkaufen',
    body: 'Bestell-, Anmelde- und Spendenformulare ziehen die Zahlung gleich beim Absenden ein, ohne Weiterleitung zu einem separaten Shop.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 915,
    tag: 'Flexibilität',
    tagColor: 'blue',
    title: 'Dynamische Summen',
    body: 'Kombinieren Sie das Zahlungsfeld mit Berechnungsfeldern. So passt sich der Betrag an Mengen, Optionen und Extras an.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 918,
    tag: 'Währungen',
    tagColor: 'green',
    title: 'USD, EUR, CAD und mehr',
    body: 'Rechnen Sie in der Währung ab, die Ihre Kundschaft erwartet, mit einem anpassbaren Zahlungsbutton.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 917,
    tag: 'Sicherheit',
    tagColor: 'amber',
    title: 'Sicherheit auf Stripe-Niveau',
    body: 'Kartendaten gehen direkt an das PCI-konforme Gateway von Stripe. Mit Ihren Formulardaten kommen sie nie in Berührung.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 344,
    title: 'Stripe im Tab „Zahlung“ hinzufügen',
    description:
      'Öffnen Sie im Dashboard Integrationen → Zahlung, suchen Sie Stripe und klicken Sie auf „Integration hinzufügen“.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>E-Mail</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Zahlung</span><span>CRM</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/stripe.svg' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Stripe</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Akzeptieren Sie Kartenzahlungen sicher mit der zuverlässigen und skalierbaren Zahlungsplattform von Stripe.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Integration hinzufügen</span></div></div></div></div>",
    image: null,
  },
  {
    id: 343,
    title: 'Per Anmeldung verbinden',
    description:
      'Melden Sie sich mit Ihrem Stripe-Konto an, um es zu verknüpfen. Achten Sie darauf, dass das Konto verifiziert ist, damit Auszahlungen funktionieren.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:12px 14px;'><div style='display:flex;align-items:center;gap:8px;'><img src='/integrations/stripe.svg' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Stripe</span><span style='margin-left:auto;font-size:9.5px;font-weight:700;color:#11c15b;border:1px solid #a6f4c5;border-radius:999px;padding:3px 10px;line-height:1;'>Erfolgreich</span></div><div style='font-size:10px;color:#697586;margin-top:8px;'>Konto-E-Mail: <b style='color:#101828;'>sie@ihrefirma.de</b></div></div></div></div>",
    image: null,
  },
  {
    id: 342,
    title: 'Zahlungsfeld hinzufügen, veröffentlichen und testen',
    description:
      'Fügen Sie ein Berechnungsfeld für die Summe hinzu, setzen Sie das Stripe-Zahlungselement ein und verweisen Sie darin mit @ auf die Summe. Führen Sie dann eine Transaktion im Testmodus durch, bevor Sie live gehen.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Stripe-Zahlungsfeld</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Betrag</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>@bestellsumme</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Währung</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'>USD<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Button-Text</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>Jetzt bezahlen</div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Speichern</span></div></div></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 5244,
    text: 'Was Teams über Formester sagen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c4_pickedReviews = []
const c4_excludedReviews = []
const c5_integrations = [
  {
    id: 300,
    name: 'PayPal',
    description: 'Nehmen Sie PayPal-Zahlungen direkt über Ihre Formulare an.',
    link: lp('/integrations/paypal/'),
  },
  {
    id: 301,
    name: 'Authorize.net',
    description: 'Nehmen Sie Kartenzahlungen über den gehosteten Checkout von Authorize.net an.',
    link: lp('/integrations/authorize-net/'),
  },
  {
    id: 302,
    name: 'Google Sheets',
    description: 'Übertragen Sie jede Formulareinreichung in Echtzeit an Google Sheets.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 304,
    name: 'HubSpot CRM',
    description: 'Übertragen Sie neue Leads aus Formularen sofort an HubSpot CRM.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 303,
    name: 'Zapier',
    description: 'Verbinden Sie Ihre Formulare über Zapier mit über 8.000 Apps.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 305,
    name: 'Slack',
    description: 'Erhalten Sie sofort eine Slack-Benachrichtigung, wenn ein neues Formular abgesendet wird.',
    link: lp('/integrations/slack/'),
  },
]
const c6_title = [
  {
    id: 5246,
    text: 'Häufige Fragen zur Stripe-Integration',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2817,
    header: 'Was macht die Stripe-Integration?',
    body: 'Sie fügt Ihrem Formular einen sicheren Stripe-Zahlungsschritt hinzu. So nehmen Sie Zahlungen für Produkte, Dienstleistungen, Spenden oder Anmeldungen direkt mit der Einreichung an.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2814,
    header: 'Wie füge ich einem Formular Stripe-Zahlungen hinzu?',
    body: 'Fügen Sie Stripe unter Integrationen → Zahlung hinzu und melden Sie sich an, um das Konto zu verbinden. Fügen Sie dann ein Berechnungsfeld für die Summe hinzu, setzen Sie das mit @ verknüpfte Stripe-Zahlungselement ein, wählen Sie eine Währung und veröffentlichen Sie das Formular.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2813,
    header: 'Kann sich der Betrag je nach Antworten ändern?',
    body: 'Ja. Verknüpfen Sie den Zahlungsbetrag mit einem Berechnungsfeld, und er passt sich dynamisch an Mengen, gewählte Artikel oder Optionen an.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2815,
    header: 'Welche Währungen werden unterstützt?',
    body: 'Sie können in USD, CAD, EUR und weiteren wichtigen Währungen abrechnen. Die Währung wählen Sie pro Zahlungsfeld.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2816,
    header: 'Wie teste ich vor dem Livegang?',
    body: 'Nutzen Sie den Testmodus von Stripe. Führen Sie damit Beispieltransaktionen durch und prüfen Sie Ihre Berechnungen mit verschiedenen Artikelkombinationen, bevor Sie Live-Zahlungen aktivieren.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2818,
    header: 'Was ist Formester?',
    body: 'Formester ist ein Online-Formular-Builder, mit dem Sie per Drag-and-drop-Editor oder KI Formulare, Umfragen und Quiz erstellen. Er verbindet sich mit den Tools, die Ihr Team schon nutzt, zum Beispiel Google Sheets, Slack, HubSpot und Zapier. So fließen Ihre Formulardaten dorthin, wo Sie sie brauchen.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1840,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1841,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Stripe-Zahlungsformulare: Stripe-Integration | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/de/stripe-zahlungsformular/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-14T15:17:12.576Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Nehmen Sie sichere Stripe-Zahlungen direkt im Formular an. Dynamische Summen, mehrere Währungen, anpassbarer Checkout, in wenigen Minuten eingerichtet.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Stripe-Zahlungsformulare: Stripe-Integration | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/de/stripe-zahlungsformular/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Stripe-Zahlungsformulare: Stripe-Integration | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Nehmen Sie sichere Stripe-Zahlungen direkt im Formular an. Dynamische Summen, mehrere Währungen, anpassbarer Checkout, in wenigen Minuten eingerichtet.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Stripe-Integration von Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/de/stripe-zahlungsformular/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Stripe-Zahlungsformulare: Stripe-Integration | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Nehmen Sie sichere Stripe-Zahlungen direkt im Formular an. Dynamische Summen, mehrere Währungen, anpassbarer Checkout, in wenigen Minuten eingerichtet.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Stripe-Integration von Formester',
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
      content: ['Stripe Zahlungsformular', 'Stripe Integration', 'Zahlungen im Formular annehmen', 'Formester Stripe'],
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
      { '@type': 'ListItem', position: 3, name: 'Stripe', item: 'https://formester.com/de/stripe-zahlungsformular/' },
    ],
  },
])
</script>
