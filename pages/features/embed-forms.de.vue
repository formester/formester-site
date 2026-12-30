<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="Unbegrenzt viele Formulare einbinden, kostenlos starten"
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

    <CalloutDiagram
      eyebrow="So funktioniert es"
      description="Kopieren Sie den Einbettungscode und fügen Sie ihn dort ein, wo das Formular erscheinen soll. Formester zeigt es direkt in der Seite an, und jede Antwort landet sofort in Ihrem Dashboard."
      :mockHtml="c2_mockHtml"
      :title="c2_title"
      :pins="c2_pins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="So wird eingebunden"
      description="Die Einbettung besteht nur aus einem Skript und einem div. Sie passt überall, wo Sie HTML einfügen können, und ein paar Optionen sorgen dafür, dass das Formular sauber in Ihre Seite passt."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Wo es hilft"
      description="Ein eingebundenes Formular hält Besucher auf der Seite, die sie gerade lesen. Sie füllen es im Zusammenhang aus, statt wegzuklicken."
      columns="3"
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
      heading="Binden Sie Ihr erstes Formular in wenigen Minuten ein"
      description="Erstellen Sie ein Formular, kopieren Sie den Einbettungscode und fügen Sie ihn in Ihre Website ein. Das Formular erscheint direkt in der Seite, und jede Antwort landet in Ihrem Formester-Dashboard."
      :buttons="c7_buttons"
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
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_description =
  'Um ein Formular auf Ihre Website einzubinden, kopieren Sie einen Einbettungscode und fügen ihn in Ihre Seite ein. Das Formular erscheint direkt in der Seite, ohne Programmieren und ohne Weiterleitung. Es funktioniert mit WordPress, Shopify, Webflow, Framer und jedem CMS.'
const c0_mockupHtml =
  "\u003Cstyle>@keyframes ef-paste{0%,18%{opacity:0;transform:translateY(8px) scale(.96)}34%,100%{opacity:1;transform:translateY(0) scale(1)}}@keyframes ef-caret{0%,46%{opacity:1}50%,100%{opacity:0}}@keyframes ef-glow{0%,18%{box-shadow:0 0 0 0 rgba(100,52,208,0)}34%{box-shadow:0 0 0 4px rgba(100,52,208,.18)}60%,100%{box-shadow:0 0 0 0 rgba(100,52,208,0)}}.ef-form{animation:ef-paste 5s ease-in-out infinite}.ef-slot{animation:ef-glow 5s ease-in-out infinite}.ef-caret{animation:ef-caret 1s step-end infinite}@media (prefers-reduced-motion:reduce){.ef-form{animation:none;opacity:1;transform:none}.ef-slot{animation:none}.ef-caret{animation:none;opacity:0}}\u003C/style><div style='display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center;max-width:620px;margin:0 auto;'><div style='background:#14121f;border:1px solid #2a2740;border-radius:14px;box-shadow:0 24px 80px rgba(15,14,26,.22),0 8px 24px rgba(15,14,26,.12);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:10px 13px;background:#1c1930;border-bottom:1px solid #2a2740;'><span style='width:10px;height:10px;border-radius:50%;background:#ff6058;'></span><span style='width:10px;height:10px;border-radius:50%;background:#ffbd2e;'></span><span style='width:10px;height:10px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:7px;font-size:11px;line-height:1;color:#8b87a8;font-family:ui-monospace,Menlo,monospace;'>embed.html</span></div><pre style='margin:0;padding:15px 15px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;line-height:1.7;color:#c8c4e0;white-space:pre-wrap;word-break:break-all;'><span style='color:#8b87a8;'>&lt;script</span> <span style='color:#9db4ff;'>src</span>=<span style='color:#7ee0b8;'>&quot;formester.com/embed.js&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/script&gt;</span>\n<span style='color:#8b87a8;'>&lt;div</span> <span style='color:#9db4ff;'>data-formester</span>=<span style='color:#7ee0b8;'>&quot;contact&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/div&gt;</span><span class='ef-caret' style='color:#b9a6ec;'>&#9608;</span></pre></div><div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 24px 80px rgba(15,14,26,.14),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:9px;height:9px;border-radius:50%;background:#d0d5dd;'></span><span style='flex:1;height:13px;border-radius:6px;background:#eef0f3;'></span></div><div style='padding:13px;'><div style='font-size:12px;line-height:1.2;font-weight:700;color:#101828;margin-bottom:3px;'>Kontakt aufnehmen</div><div style='font-size:9px;line-height:1.3;color:#697586;margin-bottom:10px;'>ihre-website.de / kontakt</div><div class='ef-form ef-slot' style='border:1px solid #e9e4f5;border-radius:10px;padding:11px;background:#fff;'><div style='font-size:8px;line-height:1;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#6434d0;margin-bottom:8px;'>Kontaktformular</div><div style='font-size:8px;line-height:1.1;color:#475467;margin-bottom:3px;'>E-Mail</div><div style='height:20px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:8px;'></div><div style='font-size:8px;line-height:1.1;color:#475467;margin-bottom:3px;'>Nachricht</div><div style='height:32px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:9px;'></div><div style='background:#6434d0;color:#fff;font-size:9px;line-height:1;font-weight:600;text-align:center;border-radius:6px;padding:8px 0;'>Senden</div></div></div></div></div>"
const c0_title = [
  {
    id: 4731,
    text: 'Formular auf Website ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4730,
    text: 'einbinden, auf jeder Seite',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1547,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1546,
    link: 'https://youtu.be/Nv02z49EfT0',
    text: 'Demo ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 83,
  text: 'Formular einbinden',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_mockHtml =
  "<div style='max-width:360px;margin:0 auto;display:flex;flex-direction:column;gap:13px;'><div style='background:#14121f;border:1px solid #2a2740;border-radius:12px;overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#1c1930;border-bottom:1px solid #2a2740;'><span style='width:9px;height:9px;border-radius:50%;background:#ff6058;'></span><span style='width:9px;height:9px;border-radius:50%;background:#ffbd2e;'></span><span style='width:9px;height:9px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:6px;font-size:10px;line-height:1;color:#8b87a8;font-family:ui-monospace,Menlo,monospace;'>embed.html</span></div><pre style='margin:0;padding:12px 13px;font-family:ui-monospace,Menlo,monospace;font-size:10.5px;line-height:1.65;color:#c8c4e0;white-space:pre-wrap;word-break:break-all;'><span style='color:#8b87a8;'>&lt;script</span> <span style='color:#9db4ff;'>src</span>=<span style='color:#7ee0b8;'>&quot;formester.com/embed.js&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/script&gt;</span>\n<span style='color:#8b87a8;'>&lt;div</span> <span style='color:#9db4ff;'>data-formester</span>=<span style='color:#7ee0b8;'>&quot;contact&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/div&gt;</span></pre></div><div style='display:flex;align-items:center;justify-content:center;gap:7px;color:#6434d0;font-size:11px;line-height:1;font-weight:600;'><span style='width:30px;height:1px;background:#d6ccf2;'></span>wird angezeigt als<span style='width:30px;height:1px;background:#d6ccf2;'></span></div><div style='background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 12px 36px rgba(15,14,26,.1);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:9px;height:9px;border-radius:50%;background:#d0d5dd;'></span><span style='flex:1;height:12px;border-radius:6px;background:#eef0f3;'></span></div><div style='padding:13px;'><div style='font-size:12px;line-height:1.2;font-weight:700;color:#101828;margin-bottom:2px;'>Kontakt aufnehmen</div><div style='font-size:9.5px;line-height:1.3;color:#697586;margin-bottom:11px;'>ihre-website.de / kontakt</div><div style='border:1px solid #e9e4f5;border-radius:9px;padding:11px;'><div style='font-size:9px;line-height:1.1;color:#475467;margin-bottom:3px;'>E-Mail</div><div style='height:20px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:8px;'></div><div style='font-size:9px;line-height:1.1;color:#475467;margin-bottom:3px;'>Nachricht</div><div style='height:30px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:9px;'></div><div style='background:#6434d0;color:#fff;font-size:10px;line-height:1;font-weight:600;text-align:center;border-radius:6px;padding:8px 0;'>Senden</div></div></div></div></div>"
const c2_title = [
  {
    id: 4729,
    text: 'Vom Code ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4723,
    text: 'zum Formular auf Ihrer Website',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_pins = [
  {
    id: 73,
    label: '1 · Code kopieren',
    body: 'Öffnen Sie den Tab „Embed“ und klicken Sie auf „Get Code“. Sie erhalten ein kleines Skript und ein div, ohne API-Schlüssel und ohne Plugin.',
  },
  {
    id: 74,
    label: '2 · In Ihre Seite einfügen',
    body: 'Fügen Sie ihn im HTML Ihrer Seite dort ein, wo das Formular erscheinen soll, ob bei WordPress, Shopify, Webflow, Framer oder einer selbst programmierten Seite.',
  },
  {
    id: 75,
    label: '3 · Das Formular erscheint in der Seite',
    body: 'Formester ersetzt das div durch Ihr Formular, passend zu Ihrer Website gestaltet und mit Auto Height auf die Seite abgestimmt.',
  },
  {
    id: 76,
    label: '4 · Antworten landen in Formester',
    body: 'Jede Einreichung landet in Ihrem Dashboard, mit Benachrichtigungen, Spam-Filter und Export. Einen eigenen Server brauchen Sie nicht.',
  },
]
const c3_title = [
  {
    id: 4728,
    text: 'Ein Code, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4722,
    text: 'Ihre Art der Einbettung',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 558,
    tag: 'Inline',
    tagColor: 'violet',
    title: 'Erscheint direkt in Ihrer Seite',
    body: 'Das Formular erscheint genau dort, wo Sie es einfügen, im Text einer Seite oder eines Beitrags. Besucher füllen es aus, ohne Ihre Website zu verlassen.',
    mockHtml:
      "<div style='border:1px solid #eaecf0;border-radius:9px;overflow:hidden;'><div style='height:7px;background:#eef0f3;'></div><div style='padding:9px;'><div style='height:6px;width:60%;background:#e4e7ec;border-radius:3px;margin-bottom:8px;'></div><div style='border:1px solid #e9e4f5;border-radius:7px;padding:8px;background:#faf8ff;'><div style='height:14px;border:1px solid #d0d5dd;border-radius:5px;margin-bottom:6px;'></div><div style='background:#6434d0;height:14px;border-radius:5px;'></div></div><div style='height:6px;width:80%;background:#e4e7ec;border-radius:3px;margin-top:8px;'></div></div></div>",
    icon: null,
  },
  {
    id: 560,
    tag: 'Embed Mode',
    tagColor: 'blue',
    title: 'Fügt sich in Ihr Design ein',
    body: 'Mit Embed Mode entfällt der Rahmen der eigenständigen Formularseite, und das Formular wirkt wie ein Teil Ihrer Website, mit Ihren Farben, Schriften und Ihrem Layout.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;'><span style='font-size:11px;line-height:1;font-weight:600;color:#101828;'>Embed Mode</span><span style='margin-left:auto;width:34px;height:18px;border-radius:999px;background:#6434d0;position:relative;display:inline-block;'><span style='position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span></div>",
    icon: null,
  },
  {
    id: 561,
    tag: 'Auto Height',
    tagColor: 'green',
    title: 'Keine Scrollbalken, keine Lücken',
    body: 'Auto Height passt die Höhe der Einbettung an das Formular an. So gibt es weder einen eigenen Scrollbalken noch leeren Platz, denn sie wächst und schrumpft mit dem Inhalt.',
    mockHtml:
      "<div style='display:flex;align-items:flex-end;gap:8px;'><div style='display:flex;flex-direction:column;align-items:center;gap:4px;'><div style='width:26px;height:24px;border:1px dashed #b9a6ec;border-radius:6px;'></div><span style='font-size:8px;line-height:1;color:#697586;'>kurz</span></div><svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2.4'><path d='M5 12h14M13 6l6 6-6 6'/></svg><div style='display:flex;flex-direction:column;align-items:center;gap:4px;'><div style='width:26px;height:40px;border:1px solid #6434d0;border-radius:6px;background:#faf8ff;'></div><span style='font-size:8px;line-height:1;color:#6434d0;font-weight:600;'>passt</span></div></div>",
    icon: null,
  },
  {
    id: 562,
    tag: 'Jede Plattform',
    tagColor: 'amber',
    title: 'Funktioniert mit jedem CMS',
    body: 'Fügen Sie denselben Code in WordPress, Shopify, Webflow, Framer oder eine selbst programmierte Seite ein, überall dort, wo HTML oder ein Script-Tag erlaubt ist.',
    mockHtml:
      "<div style='display:flex;flex-wrap:wrap;gap:6px;'><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>WordPress</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Shopify</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Webflow</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Framer</span></div>",
    icon: null,
  },
  {
    id: 559,
    tag: 'Ohne Code',
    tagColor: 'violet',
    title: 'Kopieren, einfügen, fertig',
    body: 'Keine API-Anbindung, kein Plugin und kein Server, den Sie pflegen müssen. Wenn Sie eine Zeile HTML einfügen können, können Sie ein Formester-Formular einbinden.',
    mockHtml:
      "<div style='font-family:ui-monospace,Menlo,monospace;font-size:11px;line-height:1.5;color:#475467;'><span style='color:#98a2b3;'>&lt;div</span> <span style='color:#6434d0;font-weight:600;'>data-formester</span>=<span style='color:#027a48;'>\"contact\"</span><span style='color:#98a2b3;'>&gt;&lt;/div&gt;</span></div>",
    icon: null,
  },
  {
    id: 563,
    tag: 'Responsiv',
    tagColor: 'rose',
    title: 'Passt auf jeden Bildschirm',
    body: 'Eingebundene Formulare sind vollständig responsiv und passen sich automatisch an Smartphone, Tablet und Desktop an. Zusätzliche Breakpoints brauchen Sie nicht.',
    mockHtml:
      "<div style='display:flex;align-items:flex-end;gap:8px;'><div style='width:40px;height:30px;border:1px solid #d0d5dd;border-radius:5px;'></div><div style='width:22px;height:30px;border:1px solid #d0d5dd;border-radius:5px;'></div><div style='width:14px;height:24px;border:1px solid #6434d0;border-radius:4px;background:#faf8ff;'></div></div>",
    link: '/responsive-form-builder/',
    linkText: 'Mehr zu responsiven Formularen',
    icon: null,
  },
]
const c4_title = [
  {
    id: 4726,
    text: 'Formular dort einbinden, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4725,
    text: 'wo Ihre Besucher sind',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 564,
    tag: 'Landingpages',
    tagColor: 'violet',
    title: 'Leads direkt im Kontext gewinnen',
    body: 'Binden Sie ein Lead-Formular direkt unter Ihrem Angebot ein, damit sich Besucher ohne Weiterleitung anmelden. Das bedeutet weniger Klicks und weniger Abbrüche.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 568,
    tag: 'Kontaktseiten',
    tagColor: 'blue',
    title: 'Kontaktformulare, die auf der Seite bleiben',
    body: 'Setzen Sie ein Kontaktformular auf Ihre Kontaktseite, damit man Sie direkt dort erreicht. Die Nachrichten landen sofort in Formester.',
    link: '/blog/how-to-create-a-contact-form/',
    linkText: 'Kontaktformular erstellen (Englisch)',
    mockHtml: null,
    icon: null,
  },
  {
    id: 566,
    tag: 'Hilfe & Feedback',
    tagColor: 'green',
    title: 'Feedback-Formulare direkt im Produkt',
    body: 'Binden Sie ein kurzes Feedback- oder Support-Formular auf Produkt- und Hilfeseiten ein, um Rückmeldungen genau dann zu sammeln, wenn jemand etwas zu sagen hat.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 565,
    tag: 'Newsletter',
    tagColor: 'amber',
    title: 'Anmeldungen auf jeder Seite',
    body: 'Setzen Sie eine Newsletter-Anmeldung auf Ihre Startseite, in den Blog-Footer oder die Seitenleiste, um Ihre Liste dort zu vergrößern, wo Ihre Leser sind.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 569,
    tag: 'Events',
    tagColor: 'rose',
    title: 'Anmeldungen auf der Event-Seite',
    body: 'Binden Sie ein Anmeldeformular direkt auf der Event-Seite ein, damit sich Besucher genau dort anmelden, wo sie die Details lesen.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 567,
    tag: 'Karriere',
    tagColor: 'violet',
    title: 'Bewerbungen auf Karriereseiten',
    body: 'Fügen Sie Ihrer Karriereseite ein Bewerbungsformular hinzu, damit Bewerber ihre Angaben und Dateien einreichen, ohne die Stellenanzeige zu verlassen.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4724,
    text: 'Teams binden Formester-Formulare auf ihren Websites ein',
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
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und es dauerte lange, sie zu lernen. Formester dagegen war super einfach einzurichten, und die Bedienung ist reibungslos! Ich kann es nur empfehlen!',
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
      'Der KI-Formular-Generator von Formester hat verändert, wie schnell wir Formulare bauen. Der Drag-and-drop-Builder zusammen mit KI-generierten Vorlagen bedeutet, dass ich eine Umfrage in Minuten statt in Stunden aufsetzen kann. Bedingte Logik, Datei-Uploads und nahtlose Integrationen machen es unglaublich vielseitig, und mit den Anpassungsoptionen passt jedes Formular perfekt zu unserem Branding. Auch das Support-Team ist hervorragend. Es ist das einzige Formular- und Umfrage-Tool, das wir empfehlen.',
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
      'Ich nutze Formester, um Formulare zu erstellen, und bin rundum beeindruckt. Die Plattform bietet viele Funktionen … Was das Team wirklich auszeichnet, ist der hervorragende Kundenservice (Antworten meist innerhalb von 10 Minuten). Auch die Preise sind sehr fair … Absolut empfehlenswert!\n',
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
      'Formester ist eines der besten unterschätzten Umfrage-Tools überhaupt … Es lässt sich extrem gut anpassen … Der Support ist großartig … Ich empfehle es jedem, der eine Alternative zu den üblichen Formular-Erstellern sucht.',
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
    comment: 'Ich mag Formester sehr. Es ist übersichtlich und geradlinig und erfüllt seinen Zweck gut.',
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
    id: 4727,
    text: 'FAQs zum Einbinden von Formularen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2342,
    header: 'Was ist ein eingebundenes Formular?',
    body: 'Ein eingebundenes Formular wird mit einem kleinen HTML- oder Skript-Code direkt in eine Ihrer eigenen Webseiten gesetzt. Besucher füllen es in der Seite aus, ohne auf eine separate Formester-Seite weitergeleitet zu werden.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2343,
    header: 'Wie kann ich ein Formular auf meiner Website einbinden?',
    body: 'Erstellen Sie Ihr Formular in Formester, öffnen Sie den Tab „Embed“ und klicken Sie auf „Get Code“, um den Code zu kopieren. Fügen Sie ihn dann im HTML Ihrer Seite dort ein, wo das Formular erscheinen soll. Veröffentlichen Sie die Seite, und das Formular ist live. Die Antworten landen direkt in Ihrem Formester-Dashboard.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2340,
    header: 'Wie binde ich ein Kontaktformular ein?',
    body: 'Erstellen Sie ein Kontaktformular, erzeugen Sie den Einbettungscode und fügen Sie ihn in Ihre Kontaktseite ein. Besucher senden ihre Nachricht, ohne Ihre Website zu verlassen, und jede Einreichung landet in Formester.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2341,
    header: 'Kann ich das Design des eingebundenen Formulars anpassen?',
    body: 'Ja. Gestalten Sie das Formular passend zu den Farben, Schriften und dem Layout Ihrer Website, und nutzen Sie Embed Mode und Auto Height, damit es sich in die Seite einfügt, statt in einem festen Kasten zu stehen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2345,
    header: 'Funktionieren eingebundene Formulare mit WordPress, Shopify oder anderen Plattformen?',
    body: 'Ja. Derselbe Code funktioniert bei WordPress, Shopify, Webflow, Framer und auf jeder Website oder in jedem CMS, in das Sie HTML oder ein Script-Tag einfügen können. Ein Plugin ist nicht nötig.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2344,
    header: 'Sind eingebundene Formulare mobilfreundlich?',
    body: 'Ja. Eingebundene Formulare sind vollständig responsiv und passen sich automatisch an Smartphone, Tablet und Desktop an, und Auto Height sorgt dafür, dass auf der Seite weder leerer Platz noch Scrollbalken entstehen.',
    body_markdown: null,
    list: [],
  },
]
const lp = useLocalePath()

const c7_buttons = [
  {
    id: 1544,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1545,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Formular auf Website einbinden: Code kopieren | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/de/formular-auf-website-einbinden/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:44.405Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Formular auf Website einbinden, ganz ohne Code: kopieren und in Ihre Seite einfügen. Funktioniert mit WordPress, Shopify, Webflow, Framer und jedem CMS.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formular auf Website einbinden: Code kopieren | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/de/formular-auf-website-einbinden/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formular auf Website einbinden: Code kopieren | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Formular auf Website einbinden, ganz ohne Code: kopieren und in Ihre Seite einfügen. Funktioniert mit WordPress, Shopify, Webflow, Framer und jedem CMS.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formular auf Website einbinden: Code kopieren | Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/de/formular-auf-website-einbinden/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formular auf Website einbinden: Code kopieren | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Formular auf Website einbinden, ganz ohne Code: kopieren und in Ihre Seite einfügen. Funktioniert mit WordPress, Shopify, Webflow, Framer und jedem CMS.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formular auf Website einbinden: Code kopieren | Formester',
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
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'Formular auf Website einbinden, Kontaktformular einbinden, Formular einbetten, Formular Einbettungscode, Formular in Website einbinden',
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
        name: 'Was ist ein eingebundenes Formular?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ein eingebundenes Formular wird mit einem kleinen HTML- oder Skript-Code direkt in eine Ihrer eigenen Webseiten gesetzt. Besucher füllen es in der Seite aus, ohne auf eine separate Formester-Seite weitergeleitet zu werden.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Wie kann ich ein Formular auf meiner Website einbinden?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Erstellen Sie Ihr Formular in Formester, öffnen Sie den Tab „Embed“ und klicken Sie auf „Get Code“, um den Code zu kopieren. Fügen Sie ihn dann im HTML Ihrer Seite dort ein, wo das Formular erscheinen soll. Veröffentlichen Sie die Seite, und das Formular ist live. Die Antworten landen direkt in Ihrem Formester-Dashboard.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Wie binde ich ein Kontaktformular ein?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Erstellen Sie ein Kontaktformular, erzeugen Sie den Einbettungscode und fügen Sie ihn in Ihre Kontaktseite ein. Besucher senden ihre Nachricht, ohne Ihre Website zu verlassen, und jede Einreichung landet in Formester.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann ich das Design des eingebundenen Formulars anpassen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Gestalten Sie das Formular passend zu den Farben, Schriften und dem Layout Ihrer Website, und nutzen Sie Embed Mode und Auto Height, damit es sich in die Seite einfügt, statt in einem festen Kasten zu stehen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Funktionieren eingebundene Formulare mit WordPress, Shopify oder anderen Plattformen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Derselbe Code funktioniert bei WordPress, Shopify, Webflow, Framer und auf jeder Website oder in jedem CMS, in das Sie HTML oder ein Script-Tag einfügen können. Ein Plugin ist nicht nötig.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Sind eingebundene Formulare mobilfreundlich?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Eingebundene Formulare sind vollständig responsiv und passen sich automatisch an Smartphone, Tablet und Desktop an, und Auto Height sorgt dafür, dass auf der Seite weder leerer Platz noch Scrollbalken entstehen.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
