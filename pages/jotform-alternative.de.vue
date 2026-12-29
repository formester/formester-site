<template>
  <div>
    <JotformAlternativeHero v-bind="hero" />
    <JotformAlternativeTrustBar v-bind="trustBar" />
    <JotformAlternativeComparisonTable v-bind="comparison" />
    <JotformAlternativeReasons v-bind="reasons" />
    <JotformAlternativePickGuide v-bind="pickGuide" />
    <JotformAlternativeMoveSteps v-bind="moveSteps" />
    <TestimonialsV2
      version="home"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
    />
    <IntegrationsShowcase v-bind="integrations" />
    <JotformAlternativeClosingBanner v-bind="closingBanner" />
    <FaqSection v-bind="faq" />
    <JotformAlternativeOtherAlternatives v-bind="otherAlternatives" />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.de'
import IconCalendar from '@/components/icons/IconCalendar.vue'
import IconChartColumns from '@/components/icons/IconChartColumns.vue'
import IconCompass from '@/components/icons/IconCompass.vue'
import IconDollar from '@/components/icons/IconDollar.vue'
import IconGridFour from '@/components/icons/IconGridFour.vue'
import IconHeart from '@/components/icons/IconHeart.vue'
import IconPen from '@/components/icons/IconPen.vue'
import IconRowsStack from '@/components/icons/IconRowsStack.vue'
import IconUsers from '@/components/icons/IconUsers.vue'
import IconUsersPlus from '@/components/icons/IconUsersPlus.vue'
import IconWifiOff from '@/components/icons/IconWifiOff.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'

// The compare section on this page replaces the shared MoreComparisons strip.
definePageMeta({ hideMoreComparisons: true })

const PAGE_URL = 'https://formester.com/de/jotform-alternative/'
const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const JOTFORM_IMPORT_URL = 'https://app.formester.com/forms/create/import/jotform'
const PAGE_TITLE = 'Kostenlose Jotform Alternative ohne Formular- & Antwortlimit'
const PAGE_HEADING = [{ text: 'Eine kostenlose Jotform Alternative ' }, { text: 'ohne Antwortlimits', highlight: true }]
const PAGE_DESCRIPTION =
  'Formester ist eine kostenlose Jotform Alternative: unbegrenzte Formulare und Antworten, Zahlungen im Free-Tarif. Preise vergleichen, Formulare importieren.'

const SOCIAL_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const lp = useLocalePath()

const hero = {
  eyebrow: 'Formester vs Jotform',
  heading: PAGE_HEADING,
  subheading:
    'Im Free-Tarif von Formester bekommen Sie unbegrenzte Formulare und unbegrenzte Antworten und können Zahlungen annehmen. Der Free-Tarif von Jotform endet bei 5 Formularen und 100 Einreichungen im Monat.',
  primaryCta: { text: 'Formester kostenlos testen', href: SIGN_UP_URL },
  secondaryCta: { text: 'Preise ansehen', href: lp('/pricing/') },
  notes: ['Dauerhaft kostenlos', 'Keine Kreditkarte'],
}

const trustBar = {
  line: `Über ${TEAM_COUNT} Teams vertrauen Formester`,
  seals: [
    {
      name: 'G2',
      rating: '4,8',
      href: 'https://www.g2.com/products/formester/reviews',
      label: 'Formester auf G2: 4,8 Sterne',
    },
    {
      name: 'Capterra',
      rating: '5,0',
      href: 'https://www.capterra.com/p/166904/Formester/',
      label: 'Formester auf Capterra: 5,0 Sterne',
    },
    {
      name: 'Trustpilot',
      rating: '4,7',
      href: 'https://www.trustpilot.com/review/formester.com',
      label: 'Formester auf Trustpilot: 4,7 Sterne',
    },
    {
      name: 'Product Hunt',
      href: 'https://www.producthunt.com/products/formester',
      label: 'Formester auf Product Hunt',
    },
  ],
}

const comparison = {
  heading: 'Formester vs Jotform: Preise und Funktionen',
  intro:
    'Die Preise gelten in US-Dollar pro Monat bei jährlicher Zahlung. Ein Häkchen zeigt, wo Formester mehr bietet oder weniger kostet.',
  betterLabel: 'Hier besser:',
  columns: {
    feature: 'Was Sie bekommen',
    ours: { name: 'Formester', logo: '/img/compare-logos/formester.png' },
    theirs: { name: 'Jotform', logo: '/img/compare-logos/jotform.png' },
  },
  groups: [
    {
      title: 'Preise und Limits',
      rows: [
        {
          label: 'Monatspreis',
          ours: 'Free 0 $, Personal 12 $, Business 45 $',
          theirs: 'Free 0 $, Bronze 34 $, Silver 39 $, Gold 99 $',
          oursIsBetter: true,
        },
        {
          label: 'Formulare',
          ours: 'Unbegrenzt in jedem Tarif',
          theirs: '5 bei Free, 25 bei Bronze, 50 bei Silver, 100 bei Gold',
          oursIsBetter: true,
        },
        {
          label: 'Antworten pro Monat',
          ours: 'Unbegrenzt in jedem Tarif',
          theirs: '100 bei Free, 1.000 bei Bronze, 2.500 bei Silver, 10.000 bei Gold',
          oursIsBetter: true,
        },
        {
          label: 'Dateispeicher',
          ours: '100 MB bei Free, 1 GB bei Personal, 50 GB bei Business',
          theirs: '100 MB bei Free, 1 GB bei Bronze, 10 GB bei Silver, 100 GB bei Gold',
        },
        {
          label: 'Teammitglieder',
          ours: 'Nur bei Business, bis zu 25',
          theirs: '1 Nutzer in jedem Tarif unterhalb von Enterprise',
          oursIsBetter: true,
        },
        {
          label: 'Branding entfernen',
          ours: 'Ab Personal, 12 $',
          theirs: 'Ab Bronze, 34 $',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Zahlungen',
      rows: [
        {
          label: 'Zahlungen pro Monat',
          ours: [
            'Unbegrenzt in jedem Tarif, mit ',
            { text: 'Stripe, PayPal und Authorize.Net', href: lp('/features/online-payments/') },
          ],
          theirs: '10 bei Free, 100 bei Bronze, 250 bei Silver, 1.000 bei Gold',
          oursIsBetter: true,
        },
        {
          label: 'Zahlungsanbieter',
          ours: '3',
          theirs: '30 oder mehr',
        },
        {
          label: 'Zahlungsgebühren',
          ours: 'Keine Provision. Ihr Zahlungsanbieter berechnet eigene Gebühren',
          theirs: 'Keine zusätzliche Transaktionsgebühr. Ihr Zahlungsanbieter berechnet eigene Gebühren',
        },
      ],
    },
    {
      title: 'Formularfunktionen',
      rows: [
        {
          label: 'Bedingte Logik',
          ours: [
            { text: 'Bedingte Logik', href: lp('/features/conditional-logic/') },
            ' zum Ein- und Ausblenden von Fragen im Free-Tarif. UND/ODER-Regeln und Seitensprünge ab Personal',
          ],
          theirs: 'In jedem Tarif, auch bei Free',
        },
        {
          label: 'Unterschriften',
          ours: [
            { text: 'Feld für E-Signaturen', href: lp('/features/electronic-signature/') },
            ' in jedem Tarif, auch bei Free',
          ],
          theirs: 'Unterschriftenfeld, dazu Jotform Sign mit 10 unterschriebenen Dokumenten im Monat bei Free',
        },
        {
          label: 'Offline-Formulare',
          ours: 'In jedem Tarif, im Browser oder als installierte App',
          theirs: 'Über die mobile App von Jotform',
        },
        {
          label: 'Sprachen',
          ours: [
            { text: 'Formularübersetzungen (Englisch)', href: lp('/features/multi-language-form-translations/') },
            ' bei Business, mit KI-Übersetzung in über 180 Sprachen',
          ],
          theirs: 'Mehrsprachige Formulare',
        },
        {
          label: 'KI-Formular-Generator',
          ours: [
            { text: 'KI-Formular-Generator', href: lp('/ai-form-generator/') },
            ' aus einem Prompt oder einer PDF in jedem Tarif, 2 pro Tag bei Free',
          ],
          theirs: 'Ja, auch bei Free',
        },
        {
          label: 'Eigene Domain',
          ours: [
            { text: 'Ihre eigene Domain (Englisch)', href: lp('/features/custom-subdomains-for-form-url/') },
            ' bei Business, 45 $',
          ],
          theirs: 'Nur bei Enterprise, Preis auf Anfrage',
          oursIsBetter: true,
        },
      ],
    },
    {
      title: 'Integrationen und Daten',
      rows: [
        {
          label: 'Integrationen',
          ours: [
            'Free: Slack, ',
            { text: 'Notion (Englisch)', href: lp('/integrations/notion/') },
            ', Zapier, Mailchimp und 1 Google Sheet. Mit Personal kommt HubSpot dazu, mit Business Salesforce. ',
            { text: 'Alle Integrationen ansehen', href: lp('/integrations/') },
          ],
          theirs: 'Über 200 Integrationen',
        },
        {
          label: 'Google Analytics (GA4) und Tag Manager',
          ours: [
            { text: 'Google Analytics 4 (Englisch)', href: lp('/integrations/google-analytics/') },
            ' und ',
            { text: 'Google Tag Manager (Englisch)', href: lp('/integrations/google-tag-manager/') },
            ' ab Personal',
          ],
          theirs: 'GA4-Integration. Für den Tag Manager betten Sie das Formular auf Ihrer eigenen Website ein',
        },
        {
          label: 'API und MCP-Server für KI-Tools',
          ours: [
            { text: 'MCP-Server (Englisch)', href: 'https://docs.formester.com/formester-mcp-server.html' },
            ' in jedem Tarif, für Claude, ChatGPT und andere. REST API bei Business',
          ],
          theirs: 'MCP-Server und API in jedem Tarif',
        },
        {
          label: 'HIPAA',
          ours: 'Enterprise, mit unterzeichnetem Business Associate Agreement (BAA)',
          theirs: 'Gold und Enterprise',
        },
      ],
    },
  ],
  notes: [
    'Bei monatlicher Zahlung kostet Formester 13 $ für Personal und 49 $ für Business. Jotform kostet 39 $ für Bronze, 49 $ für Silver und 129 $ für Gold. Formester und Jotform haben beide einen Enterprise-Tarif mit individuellem Preis.',
  ],
}

const reasons = {
  heading: 'Warum viele eine Jotform Alternative suchen',
  intro:
    'Jotform begrenzt in jedem Tarif Formulare, Einreichungen und Nutzer. Wer ein Limit anheben will, zahlt für den nächsthöheren Tarif.',
  items: [
    {
      icon: IconGridFour,
      title: 'Der Free-Tarif von Jotform ist stark begrenzt',
      text: 'Jotform Free endet bei 5 Formularen, 100 Einreichungen im Monat und 10 Zahlungen im Monat. Gespeicherte Einreichungen sind auf insgesamt 500 begrenzt, ältere eingeschlossen.',
    },
    {
      icon: IconDollar,
      title: 'Jotform verlangt im günstigsten Bezahltarif mehr als Formester',
      text: 'Jotform Bronze kostet 34 $ im Monat bei jährlicher Zahlung oder 39 $ bei monatlicher Zahlung. Formester Personal kostet 12 $ im Monat bei jährlicher Zahlung, mit unbegrenzten Antworten.',
    },
    {
      icon: IconChartColumns,
      title: 'Auch die Bezahltarife von Jotform zählen Einreichungen',
      text: 'Jotform Bronze erlaubt 1.000 Einreichungen im Monat, Silver 2.500 und Gold 10.000. Ein beliebtes Formular kann Sie in den nächsten Tarif drängen.',
    },
    {
      icon: IconUsers,
      title: 'Teams brauchen bei Jotform Enterprise',
      text: 'Jotform Bronze, Silver und Gold enthalten jeweils nur einen Nutzer. Ein weiteres Teammitglied bedeutet den Wechsel zu Jotform Enterprise, mit Preis auf Anfrage.',
    },
  ],
  footer: [
    'Mehr über Jotform lesen Sie in unserem ',
    { text: 'Jotform-Testbericht (Englisch)', href: lp('/blog/jotform-review/') },
    '.',
  ],
}

const pickGuide = {
  heading: 'Formester oder Jotform: Was sollten Sie wählen?',
  intro:
    'Formester ist die passende Jotform Alternative, wenn Sie Formulare und Antworten ohne Limits wollen. Jotform passt besser, wenn Sie kostenlose erweiterte Logik, einen Unterschriften-Workflow oder eine sehr große Vorlagenbibliothek brauchen.',
  cards: [
    {
      icon: IconRowsStack,
      title: 'Viele Formulare oder viele Antworten',
      paragraphs: [
        'Wählen Sie Formester, wenn Ihnen ständig Formulare oder monatliche Einreichungen ausgehen. Im Free-Tarif von Formester können Sie ein Kontaktformular, eine Stellenbewerbung und eine Anmeldeliste veröffentlichen, ganz ohne Antwortlimit.',
        'Den Dateispeicher begrenzt Formester allerdings: 100 MB bei Free, 1 GB bei Personal und 50 GB bei Business.',
      ],
    },
    {
      icon: IconCalendar,
      title: 'Eventanmeldung mit Zahlungen',
      paragraphs: [
        'Formester nimmt Zahlungen für Eventanmeldungen in jedem Tarif an, ohne Provision. Fügen Sie dem Formular ein Zahlungsfeld hinzu und verbinden Sie Stripe, PayPal oder Authorize.Net.',
        [
          'Starten Sie mit der ',
          {
            text: 'Vorlage für Eventanmeldungen (Englisch)',
            href: 'https://formester.com/templates/event-registration-form-1827/',
          },
          ' oder vergleichen Sie Tools in unserem ',
          { text: 'Ratgeber zur besten Anmeldesoftware (Englisch)', href: lp('/blog/best-registration-software/') },
          '.',
        ],
      ],
    },
    {
      icon: IconWifiOff,
      title: 'Daten offline vor Ort erfassen',
      paragraphs: [
        [
          'Formester bietet ',
          { text: 'Offline-Formulare', href: lp('/features/offline-forms/') },
          ' in jedem Tarif. Öffnen Sie das Formular einmal mit Verbindung oder installieren Sie es als App, dann sammeln Sie Antworten ohne Netz. Formester speichert die Antworten auf dem Gerät und lädt sie hoch, sobald das Gerät wieder verbunden ist.',
        ],
        [
          'Jotform funktioniert über die mobile App ebenfalls offline. Mehr Tools vergleichen wir im ',
          {
            text: 'Ratgeber zu den besten Offline-Formular-Buildern (Englisch)',
            href: lp('/blog/best-offline-form-builders/'),
          },
          '.',
        ],
      ],
    },
    {
      icon: IconHeart,
      title: 'Formulare, die Gesundheitsdaten erfassen',
      paragraphs: [
        'Formester unterzeichnet ein HIPAA Business Associate Agreement (BAA) nur im Enterprise-Tarif, und Enterprise hat einen individuellen Preis. Jotform bietet HIPAA bei Gold und Enterprise. Wählen Sie Jotform Gold für 99 $ im Monat bei jährlicher Zahlung, wenn Sie einen öffentlich einsehbaren Preis brauchen.',
        [
          'Lesen Sie mehr über den ',
          { text: 'HIPAA-Formular-Builder von Formester (Englisch)', href: lp('/hipaa-compliant-form-builder/') },
          ' und darüber, ',
          { text: 'welche Jotform-Tarife HIPAA enthalten (Englisch)', href: lp('/blog/is-jotform-hipaa-compliant/') },
          '.',
        ],
      ],
    },
    {
      icon: IconUsersPlus,
      title: 'Teams, die Formulare gemeinsam nutzen',
      paragraphs: [
        'Formester Business enthält 25 Teammitglieder, Workspaces, Zusammenarbeit in Echtzeit und Berechtigungen, die festlegen, wer bearbeiten oder ansehen darf. Business kostet 45 $ im Monat bei jährlicher Zahlung.',
        'Die Tarife Bronze, Silver und Gold von Jotform enthalten jeweils einen Nutzer. Ein Team braucht deshalb Jotform Enterprise, mit Preis auf Anfrage.',
      ],
    },
    {
      icon: IconPen,
      title: 'Formulare mit Ihrem Branding',
      paragraphs: [
        'Ihr Logo können Sie in jedem Formester-Tarif einfügen. Personal für 12 $ im Monat bei jährlicher Zahlung entfernt das Formester-Branding und bietet zusätzlich ein Branding-Kit für Schriften und Farben. Business für 45 $ bietet außerdem Ihre eigene Domain und eine eigene Formular-URL.',
        'Jotform zeigt im Free-Tarif sein Branding. Das Jotform-Branding können Sie ab Bronze entfernen, für 34 $ im Monat bei jährlicher Zahlung.',
      ],
    },
  ],
  stay: {
    icon: IconCompass,
    title: 'Wann Sie bei Jotform bleiben sollten',
    reasons: [
      'Sie brauchen erweiterte Logik in einem kostenlosen Tarif. Im Free-Tarif von Formester können Sie Fragen ein- oder ausblenden, UND/ODER-Regeln und Seitensprünge gibt es aber erst ab Personal, für 12 $ im Monat bei jährlicher Zahlung.',
      'Sie brauchen einen Unterschriften-Workflow. Jotform Sign bietet zusätzlich Prüfprotokolle, das Unterschreiben in fester Reihenfolge und Dokumentvorlagen. Formester gibt Ihnen ein Unterschriftenfeld innerhalb eines Formulars.',
      'Sie möchten mit einer sehr großen Vorlagenbibliothek starten. Jotform hat über 20.000 Vorlagen.',
      'Sie brauchen einen anderen Zahlungsanbieter als Stripe, PayPal oder Authorize.Net. Jotform lässt sich mit 30 oder mehr verbinden.',
    ],
  },
}

const moveSteps = {
  badge: 'Umstieg',
  heading: 'So wechseln Sie von Jotform',
  intro:
    'Formester hat einen integrierten Jotform-Importer, Sie müssen also nicht jedes Formular von Hand neu bauen. Der Importer kopiert ein Formular nach dem anderen und unterstützt keine Konten von Jotform Enterprise.',
  buttons: [{ id: 'start', text: 'Formester kostenlos testen', link: SIGN_UP_URL, type: 'Primary' }],
  steps: [
    {
      title: 'Jotform-API-Schlüssel holen',
      description: [
        'Um Ihre Formulare zu lesen, braucht Formester Ihren Jotform-API-Schlüssel, einen privaten Code für Ihr Konto. Kopieren Sie den Schlüssel von der ',
        { text: 'API-Seite Ihres Jotform-Kontos', href: 'https://www.jotform.com/myaccount/api' },
        '. Formester speichert den Schlüssel nie.',
      ],
      visual: { fields: [{ label: 'JotForm-API-Schlüssel', value: '••••••••••••4f2a', action: 'Kopieren' }] },
    },
    {
      title: 'Jotform-Formular importieren',
      description: [
        'Klicken Sie in Formester auf ',
        { strong: 'Neues Formular erstellen' },
        ', dann auf ',
        { strong: 'Formular importieren' },
        ' und ',
        { strong: 'Aus JotForm importieren' },
        ', oder gehen Sie direkt zur ',
        { text: 'Jotform-Importseite', href: JOTFORM_IMPORT_URL, newTab: true },
        '. Fügen Sie Ihren Jotform-API-Schlüssel ein, wählen Sie ein Formular und klicken Sie auf ',
        { strong: 'Formular generieren' },
        '.',
      ],
      visual: {
        fields: [
          { label: 'JotForm-Kontoregion', value: 'Standard (jotform.com)', select: true },
          { label: 'Formular auswählen', value: 'Eventanmeldung', select: true },
        ],
        button: 'Formular generieren',
      },
    },
    {
      title: 'Ergänzen, was der Jotform-Importer auslässt',
      description:
        'Formester importiert Fragen, Seiten, Gestaltung und die Logikregeln, die es zuordnen kann. Fügen Sie Zahlungsfelder und fehlende Widgets von Hand hinzu und prüfen Sie dann Formeln, reCAPTCHA-Schlüssel und Terminfelder. Für UND/ODER-Regeln und Seitensprünge brauchen Sie Formester Personal, für 12 $ im Monat bei jährlicher Zahlung.',
      visual: {
        items: [
          { text: 'Fragen und Seiten', status: 'Importiert', done: true },
          { text: 'Farben und Schriften', status: 'Importiert', done: true },
          { text: 'Zahlungsfeld', status: 'Neu anlegen', done: false },
        ],
      },
    },
    {
      title: 'Ihre Website auf das Formester-Formular umstellen',
      description:
        'Formester importiert keine Einreichungen aus Jotform. Laden Sie die Einreichungen deshalb bei Jotform als CSV oder Excel herunter. Ersetzen Sie dann den Jotform-Einbettungscode auf Ihrer Website durch den von Formester. Senden Sie eine Testantwort, bevor Sie das Jotform-Formular abschalten.',
      visual: {
        items: [
          { text: 'Alte Antworten als CSV gespeichert', status: 'Erledigt', done: true },
          { text: 'Neuer Einbettungscode auf der Website', status: 'Erledigt', done: true },
          { text: 'Testantwort erhalten', status: 'Erledigt', done: true },
        ],
      },
    },
  ],
}

const otherAlternatives = {
  heading: 'Die besten Jotform Alternativen vergleichen',
  intro: [
    'Auch einige andere Jotform Alternativen können Sie kostenlos nutzen. Sehen Sie sich unsere Liste der ',
    { text: 'besten Jotform Alternativen (Englisch)', href: lp('/blog/best-jotform-alternatives/') },
    ' an oder vergleichen Sie Jotform unten mit einem Mitbewerber.',
  ],
  cta: 'Vergleichen',
  allLink: { text: 'Alle Vergleiche ansehen (Englisch)', href: lp('/vs/') },
  tiles: [
    {
      href: lp('/blog/google-forms-vs-jotform-the-comparison-everyone-asked-for/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/google-forms.png'],
      title: 'Jotform vs Google Forms',
      text: 'Google Forms passt zu allen, die ein einfaches, kostenloses Formular-Tool in Google Workspace wollen (Englisch).',
    },
    {
      href: lp('/jotform-vs-typeform/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/typeform.png'],
      title: 'Jotform vs Typeform',
      text: 'Typeform passt zu allen, die Formulare mit einer Frage pro Bildschirm wollen (Englisch).',
    },
    {
      href: lp('/blog/jotform-vs-surveymonkey-forms-surveys-or-both/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/surveymonkey.png'],
      title: 'Jotform vs SurveyMonkey',
      text: 'SurveyMonkey passt zu allen, die vor allem Umfragen und Feedbackfragen verschicken (Englisch).',
    },
    {
      href: lp('/jotform-vs-formstack/'),
      logos: ['/img/compare-logos/jotform.png', '/img/compare-logos/formstack.png'],
      title: 'Jotform vs Formstack',
      text: 'Vergleichen Sie Jotform und Formstack bei Preisen, HIPAA und Integrationen für größere Teams (Englisch).',
    },
  ],
}

const testimonialsHeading = [
  {
    id: 5724,
    text: 'Erfahrungsberichte',
    highlight: false,
    color: null,
    bold: null,
  },
]
const testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'Vor diesem hier haben wir etwa 4 Quiz-Tools für unseren Lead-Funnel ausprobiert, und ehrlich gesagt ist es das einzige, das ich am Ende nicht gehasst habe. Die KI hat den Großteil der Arbeit erledigt, und die Anpassung funktioniert wirklich.',
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logo of orion',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4092,
        name: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x.png',
        alternativeText: null,
        caption: null,
        width: 200,
        height: 86,
        formats: null,
        hash: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd',
        ext: '.png',
        mime: 'image/png',
        size: 3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-29T17:02:25.502Z',
        updatedAt: '2025-10-29T17:02:25.502Z',
      },
    },
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Sehr intuitiv, und die Umfragen sehen ohne weiteres Zutun richtig professionell aus. Vor allem: Ich habe mir eine eigene Bewertungsskala gewünscht, und sie wurde innerhalb weniger Stunden geliefert. Ein herausragender Support, eindeutig besser als der von Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'summit-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'summit-logo',
        caption: 'summit-logo',
        width: 200,
        height: 26,
        formats: null,
        hash: 'summit_logo_f5bfb8ce29',
        ext: '.png',
        mime: 'image/png',
        size: 1.42,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/summit_logo_f5bfb8ce29.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.826Z',
        updatedAt: '2025-10-31T04:00:11.826Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist für mich eine der Stärken dieses Produkts. Außerdem steht der Gründer selbst für Fragen und Zweifel zur Verfügung, was nicht alle Tage vorkommt.',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Ich ziehe gerade meine Formulare von Paperform um, das ich seit über 4 Jahren nutze. Bisher bin ich von der Software begeistert! Die eingebetteten Formulare und Pop-ups von Paperform auf meinen Websites und den Websites meines Mannes habe ich schon durch Formester-Formulare ersetzt.',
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
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    organization: null,
    comment:
      'Der KI-Formular-Generator von Formester bietet viele Anpassungsmöglichkeiten. Online-Formulare lassen sich sehr einfach erstellen. Die erstellten Formulare sind auch sehr benutzerfreundlich und unterstützen die Ansicht auf Smartphone und Desktop. Wir können damit auch eigene Designs bauen. Datei-Uploads sind in Umfragen ebenfalls möglich. Ich liebe, wie einfach ich in wenigen Minuten Formulare erstellen kann, ganz ohne Programmierkenntnisse. Die Oberfläche ist sehr ansprechend und leicht zu bedienen. Man braucht keine Vorkenntnisse.',
    createdAt: '2026-05-03T09:28:05.067Z',
    updatedAt: '2026-05-03T09:30:18.660Z',
    publishedAt: '2026-05-03T09:30:06.733Z',
    companyLogo: null,
  },
]

const integrations = {
  heading: 'Senden Sie Ihre Daten aus Formester an die Tools, die Sie nutzen',
  description: 'Verbinden Sie Ihre Formester-Formulare mit über 1.000 Apps',
}

const closingBanner = {
  heading: 'Testen Sie Formester, bevor Sie Jotform verlängern',
  text: 'Importieren Sie eines Ihrer Jotform-Formulare und senden Sie eine Testantwort. Für die Registrierung bei Formester brauchen Sie keine Kreditkarte.',
  cta: { text: 'Formester kostenlos testen', href: SIGN_UP_URL },
}

const faqs = [
  {
    header: 'Gibt es eine kostenlose Alternative zu Jotform?',
    body: 'Ja. Formester ist eine kostenlose Alternative zu Jotform mit unbegrenzten Formularen und Antworten, Zahlungsannahme, einem Unterschriftenfeld und Offline-Formularen. Einfache Logik zum Ein- und Ausblenden von Fragen ist auch kostenlos. Erweiterte Logik und das Entfernen des Formester-Brandings gibt es ab dem Personal-Tarif, für 12 $ im Monat bei jährlicher Zahlung.',
  },
  {
    header: 'Was ist der beste kostenlose Formular-Builder?',
    body: 'Formester ist eine starke erste Wahl, wenn Sie unbegrenzte Formulare, unbegrenzte Antworten und Zahlungsannahme in einem kostenlosen Tarif brauchen. Tally ist einen Blick wert, wenn Sie auch UND/ODER-Logik kostenlos brauchen.',
  },
  {
    header: 'Welche Nachteile hat Jotform?',
    body: 'Die größten Nachteile von Jotform sind die Tariflimits. Jotform Free endet bei 5 Formularen und 100 Einreichungen im Monat und zeigt das Jotform-Branding auf Ihren Formularen. Auch die Bezahltarife begrenzen Einreichungen, auf 1.000 im Monat bei Bronze, 2.500 bei Silver und 10.000 bei Gold. Bronze, Silver und Gold enthalten je einen Nutzer, Teams brauchen also Enterprise.',
  },
  {
    header: 'Gibt es eine kostenlose Version von Jotform?',
    body: 'Ja. Jotform hat einen Free-Tarif mit 5 Formularen, 100 Einreichungen im Monat, 100 MB Speicher und 10 Zahlungen im Monat.',
  },
  {
    header: 'Ist Google Forms oder Jotform besser?',
    body: 'Google Forms ist besser für eine einfache kostenlose Umfrage, die Antworten an Google Sheets sendet. Jotform ist besser, wenn das Formular Zahlungen annehmen oder Unterschriften einholen muss.',
  },
  {
    header: 'Ist SurveyMonkey oder Jotform besser?',
    body: 'SurveyMonkey ist besser für die Forschung, weil es für Umfragen und die Analyse der Ergebnisse gebaut ist. Jotform ist besser, um Bestellungen, Anmeldungen, Zahlungen und Unterschriften zu sammeln. Formester verarbeitet ebenfalls Zahlungen und Anmeldungen.',
  },
  {
    header: 'Kann ich im Free-Tarif von Formester Zahlungen annehmen?',
    body: 'Ja. Der Free-Tarif von Formester nimmt Zahlungen über Stripe, PayPal und Authorize.Net an. Fügen Sie ein Zahlungsfeld hinzu, verbinden Sie Ihren Zahlungsanbieter und veröffentlichen Sie das Formular. Formester nimmt keine Provision, und Ihr Zahlungsanbieter berechnet seine üblichen Gebühren. Der Free-Tarif von Jotform erlaubt 10 Zahlungen im Monat.',
  },
  {
    header: 'Wie sicher ist Formester?',
    body: 'Formester verschlüsselt Ihre Daten während der Übertragung (TLS) und bei der Speicherung. Zahlungen über Stripe sind mit AES-256-Verschlüsselung geschützt. Außerdem führt ein externes Unternehmen jedes Jahr einen Penetrationstest durch und versucht einzudringen, um Schwachstellen zu finden. Der Auftragsverarbeitungsvertrag (AVV) von Formester deckt DSGVO, UK GDPR und CCPA ab und legt fest, dass Kundendaten nicht für Werbung, Analysen oder das Training von KI verwendet werden. Formester hat keine Zertifizierung nach SOC 2 oder ISO 27001. Für Gesundheitsdaten unterzeichnet Formester im Enterprise-Tarif ein HIPAA Business Associate Agreement (BAA), während Jotform HIPAA bei Gold und Enterprise anbietet.',
  },
  {
    header: 'Welchen Support bietet Formester?',
    body: 'Formester bietet Support per E-Mail und Chat in jedem Tarif, auch im Free-Tarif. Die meisten Antworten kommen während der Geschäftszeiten in unter 10 Minuten. Business und Enterprise bieten zusätzlich Hilfe beim Erstellen individueller Formulare, und Enterprise bietet außerdem bevorzugte Bearbeitung und einen festen Account Manager.',
  },
]

const faq = {
  title: 'Fragen zu Jotform und Formester',
  descriptionFallback: false,
  faqList: faqs,
  ctaButton: { text: 'Unsere Sicherheitsübersicht lesen (Englisch)', link: lp('/security/') },
}

useLocalizedHead()

useHead({
  title: PAGE_TITLE,
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-12-22T00:00:00.000Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: PAGE_TITLE,
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: PAGE_URL,
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: PAGE_TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: SOCIAL_IMAGE,
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester-Logo',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: PAGE_URL,
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: PAGE_TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: PAGE_DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: SOCIAL_IMAGE,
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
      content: SOCIAL_IMAGE,
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'Formular-Builder',
        'Jotform Alternative',
        'Jotform Alternative kostenlos',
        'Alternative zu Jotform',
        'Jotform Alternativen',
      ],
    },
  ],
})
useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        '@type': 'Organization',
        sameAs: ['https://twitter.com/formester', 'https://www.linkedin.com/company/formester/'],
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: PAGE_TITLE,
        '@type': 'WebPage',
        inLanguage: 'de',
        headline: PAGE_HEADING.map((part) => part.text).join(''),
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': `${PAGE_URL}#breadcrumb`,
        },
        dateModified: '2026-12-22',
        datePublished: '2024-06-07',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/de/',
            name: 'Startseite',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: PAGE_URL,
            name: 'Jotform Alternative',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: 'https://formester.com/',
        name: 'Formester',
        '@type': 'SoftwareApplication',
        inLanguage: 'de',
        offers: [
          {
            url: 'https://formester.com/de/preise/',
            name: 'Free',
            '@type': 'Offer',
            price: '0',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/de/preise/',
            name: 'Personal',
            '@type': 'Offer',
            price: '12',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/de/preise/',
            name: 'Business',
            '@type': 'Offer',
            price: '45',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description:
          'Formular-Builder mit unbegrenzten Formularen und Antworten im Free-Tarif, Zahlungsannahme und Offline-Formularen.',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingCount: '450',
          ratingValue: '4.7',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        inLanguage: 'de',
        mainEntity: faqs.map((item) => ({
          name: item.header,
          '@type': 'Question',
          acceptedAnswer: { text: item.body, '@type': 'Answer' },
        })),
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>
