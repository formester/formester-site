<template>
  <div>
    <HeroTabShowcase
      description="Sie suchen eine Alternative zu Typeform? Formester bietet Ihnen volle Gestaltungsfreiheit, erweiterte Workflows und in jedem Tarif echten Gegenwert."
      hideIcons
      :title="c0_title"
      :button="c0_button"
      :clickTriggers="c0_clickTriggers"
      :tabCardContent="c0_tabCardContent"
      class="page-component-item"
    />

    <TrustSeals :title="c1_title" :logos="c1_logos" class="page-component-item" />

    <Trustbadges :title="c2_title" :badges="c2_badges" class="page-component-item" />

    <FaqSection :title="c3_title" :faqList="c3_faqList" class="page-component-item" />

    <section v-for="table in compareTables" :id="table.id" :key="table.id" class="alt-cmp page-component-item">
      <div class="alt-cmp__inner">
        <SectionHeader :eyebrow="table.eyebrow" :title="table.title" :description="table.description" />
        <table class="alt-cmp__table" :class="`alt-cmp__table--${table.cols.length}`">
          <thead>
            <tr>
              <th scope="col"><span class="alt-cmp__sr">Funktion</span></th>
              <th v-for="col in table.cols" :key="col.key" scope="col" :class="{ 'alt-cmp__us': col.us }">
                <span class="alt-cmp__brand">{{ col.brand }}</span>
                {{ col.plan }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in table.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td
                v-for="(col, i) in table.cols"
                :key="col.key"
                :data-label="col.label || `${col.brand} ${col.plan}`"
                :class="{ 'alt-cmp__us': col.us }"
              >
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <MostUsedFeatures :itemList="c7_itemList" :heading="c7_heading" class="page-component-item" />

    <SimpleStepsCreate :title="c8_title" :itemList="c8_itemList" class="page-component-item" />

    <TemplateSection
      description="Starten Sie mit kostenlosen Vorlagen für Formulare, Umfragen und Quizze. Die Vorlagen sind auf Englisch."
      :title="c9_title"
      :button="c9_button"
      :specificTemplate="c9_specificTemplate"
      class="page-component-item"
    />

    <TestimonialsV2
      description="Das sagen Kunden, die sich für Formester statt für Typeform entschieden haben."
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      version="home"
      :heading="c10_heading"
      :testimonials="c10_testimonials"
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="Automatisieren Sie Ihre Workflows ganz ohne Programmieren."
      :title="c11_title"
      class="page-component-item"
    />

    <Usecase
      description="Erledigen Sie mehr mit Formester."
      :title="c12_title"
      :usecase="c12_usecase"
      class="page-component-item"
    />

    <FaqSection :title="c13_title" :faqList="c13_faqList" class="page-component-item" />

    <CallToActionSection :ctaValue="c14_ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.de'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroTabShowcase from '@/components/home/HeroTabShowcase/HeroTabShowcase.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import MostUsedFeatures from '@/components/home/MostUsedFeatures.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import SimpleStepsCreate from '@/components/features/SimpleStepsCreate.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import Usecase from '@/components/home/Usecases/Usecase.vue'

const lp = useLocalePath()

const c0_title = [
  {
    id: 2419,
    text: 'Formester, die Typeform Alternative, die mehr kann! ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = []
const c0_clickTriggers = []
const c0_tabCardContent = [
  {
    id: 38,
    navTitle: 'Builder',
    title: 'Keine Grenzen bei wichtigen Feldern',
    image: {
      id: 2701,
      imageAlt: 'Formular-Builder',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3984,
        name: '1.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '1_9f642a307b',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1300.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_9f642a307b.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:17:17.235Z',
        updatedAt: '2025-09-18T13:17:17.235Z',
      },
    },
    feature: [
      {
        id: 48,
        featureTitle:
          'Nehmen Sie im Free-Tarif Zahlungen und Datei-Uploads an. Einfache Logik zum Ein- und Ausblenden von Fragen ist auch kostenlos, erweiterte Logik gibt es ab dem Personal-Tarif.',
        icon: {
          id: 2709,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 47,
        featureTitle: 'Greifen Sie ohne versteckte Kosten auf alle Feldtypen zu.',
        icon: {
          id: 2710,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 46,
        featureTitle: 'Erhalten Sie erweiterte Tools, ohne den Tarif zu wechseln.',
        icon: {
          id: 2708,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 39,
    navTitle: 'Design',
    title: 'Gestalten Sie, wie Sie möchten',
    image: {
      id: 2702,
      imageAlt: 'Screenshot der Formester-Oberfläche zum Erstellen von Formularen',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3985,
        name: '2.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '2_e6efc9a171',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1285.31,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_e6efc9a171.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:17:48.574Z',
        updatedAt: '2025-09-18T13:17:48.574Z',
      },
    },
    feature: [
      {
        id: 50,
        featureTitle: 'Wählen Sie zwischen Kartenstil und einseitigem Layout.',
        icon: {
          id: 2711,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 52,
        featureTitle: 'Betten Sie Formulare nahtlos in jede Website ein.',
        icon: {
          id: 2713,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 49,
        featureTitle: 'Passen Sie Schriften, Farben und Logos mühelos an.',
        icon: {
          id: 2712,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 41,
    navTitle: 'Analytics',
    title: 'Verfolgen und verbessern Sie mit Analytics',
    image: {
      id: 2703,
      imageAlt: 'Analytics',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3986,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '3_2332fe7668',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1074.86,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_2332fe7668.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:18:07.090Z',
        updatedAt: '2025-09-18T13:18:07.090Z',
      },
    },
    feature: [
      {
        id: 57,
        featureTitle: 'Erkennen Sie sofort, wo Nutzer abspringen.',
        icon: {
          id: 2719,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 56,
        featureTitle: 'Sehen Sie jede Antwort in einer Tabelle der Einreichungen.',
        icon: {
          id: 2717,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 55,
        featureTitle: 'Exportieren Sie Daten jederzeit für tiefere Analysen.',
        icon: {
          id: 2718,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 40,
    navTitle: 'Automatisierungen',
    title: 'Verbinden Sie Ihre Tools mühelos',
    image: {
      id: 2704,
      imageAlt: 'Automatisierungen',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3987,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '3_7d3331b2bd',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1074.86,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_7d3331b2bd.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:18:24.848Z',
        updatedAt: '2025-09-18T13:18:24.848Z',
      },
    },
    feature: [
      {
        id: 53,
        featureTitle: 'Nutzen Sie leistungsstarke Integrationen mit Slack, Sheets und Zapier.',
        icon: {
          id: 2714,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 51,
        featureTitle: 'Automatisieren Sie Aufgaben und sparen Sie Stunden an Arbeit.',
        icon: {
          id: 2715,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 54,
        featureTitle: 'Bleiben Sie effizient mit einfachen, intelligenten Auslösern.',
        icon: {
          id: 2716,
          imageAlt: 'Häkchen-Symbol',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
]
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 1407,
    text: `Von über ${USER_COUNT} Nutzern weltweit verwendet`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 2882,
    text: 'Warum eine Typeform Alternative suchen?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1267,
    header: 'Hohe Preise',
    body: 'Typeform gehört zu den teureren Formular-Buildern. Kleine Unternehmen und Teams mit knappem Budget kommen so nur schwer an erweiterte Funktionen, ohne ihr Budget zu strapazieren.',
    body_markdown:
      'Typeform gehört zu den teureren Formular-Buildern. Kleine Unternehmen und Teams mit knappem Budget kommen so nur schwer an erweiterte Funktionen, ohne ihr Budget zu strapazieren.',
    list: [],
  },
  {
    id: 1277,
    header: 'Einschränkungen im Free-Tarif',
    body: 'Die kostenlose Version begrenzt die Zahl der Fragen und Antworten. Für einfache Umfragen oder Quizze reicht das oft nicht, und ein Upgrade wird früher nötig als gedacht.',
    body_markdown:
      'Die kostenlose Version begrenzt die Zahl der Fragen und Antworten. Für einfache Umfragen oder Quizze reicht das oft nicht, und ein Upgrade wird früher nötig als gedacht.',
    list: [],
  },
  {
    id: 1278,
    header: 'Eingeschränkte Funktionen in den günstigeren Tarifen',
    body: 'Abbruchanalyse, mehrsprachige Formulare und Google-Analytics-Tracking setzen alle den Business-Tarif voraus, der bei jährlicher Abrechnung 91 $ im Monat kostet.',
    body_markdown:
      'Abbruchanalyse, mehrsprachige Formulare und Google-Analytics-Tracking setzen alle den Business-Tarif voraus, der bei jährlicher Abrechnung 91 $ im Monat kostet.',
    list: [],
  },
  {
    id: 1279,
    header: 'Bedenken beim Datenschutz',
    body: 'Alle Daten liegen auf Servern von Typeform, und die volle Kontrolle über den Speicherort der Daten gibt es nur auf Enterprise-Ebene. Das bereitet datenschutzbewussten Organisationen Sorgen.',
    body_markdown:
      'Alle Daten liegen auf Servern von Typeform, und die volle Kontrolle über den Speicherort der Daten gibt es nur auf Enterprise-Ebene. Das bereitet datenschutzbewussten Organisationen Sorgen.',
    list: [],
  },
  {
    id: 1280,
    header: 'Nachteile des Designs mit einer Frage pro Seite',
    body: 'Manchen gefällt es, viele Nutzer empfinden es aber als langsam und lästig, weil sich mehrere Antworten nicht leicht überprüfen oder ändern lassen.',
    body_markdown:
      'Manchen gefällt es, viele Nutzer empfinden es aber als langsam und lästig, weil sich mehrere Antworten nicht leicht überprüfen oder ändern lassen.',
    list: [],
  },
]
const c4_title = [
  {
    id: 1413,
    text: 'Vergleich der Free-Tarife',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_title = [
  {
    id: 3056,
    text: 'Und wie steht es um erweiterte Funktionen?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_title = [
  {
    id: 1414,
    text: 'Preisvergleich',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
// Comparison tables, translated from pages/typeform-alternative.vue. Competitor facts as in the English page (October 2026).
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Free-Tarife',
    title: c4_title,
    description: 'Das bekommen Sie auf jeder Plattform für 0 $.',
    cols: [
      { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
      { key: 'tf-free', brand: 'Typeform', plan: 'Free' },
    ],
    rows: [
      { label: 'Formulare', values: ['Unbegrenzt', 'Unbegrenzt'] },
      { label: 'Antworten', values: ['Unbegrenzt', '10 pro Monat'] },
      { label: 'Bedingte Logik', values: ['Fragen ein- oder ausblenden', 'Enthalten'] },
      { label: 'Versteckte Felder', values: ['Enthalten', 'Enthalten'] },
      { label: 'KI-Formularerstellung', values: ['2 Formulare pro Tag', 'Enthalten'] },
      { label: 'Zahlungen mit Stripe oder PayPal', values: ['Enthalten', 'Nur in bezahlten Tarifen'] },
      { label: 'Datei-Uploads', values: ['100 MB Speicher', 'Nur in bezahlten Tarifen'] },
      { label: 'Unterschriftsfeld', values: ['Enthalten', 'Nur in bezahlten Tarifen'] },
      { label: 'Spam-Schutz mit reCAPTCHA', values: ['Enthalten', 'Nur in bezahlten Tarifen'] },
      { label: 'Abbruchanalyse', values: ['Enthalten', 'Ab Business, 91 $/Monat'] },
      { label: 'Branding entfernen', values: ['Ab Personal, 12 $/Monat', 'Ab Plus, 56 $/Monat'] },
      { label: 'Antworten herunterladen', values: ['CSV-Export', 'Export als Tabelle'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Erweiterte Funktionen',
    title: c5_title,
    description:
      'Der günstigste Tarif, der die jeweilige Funktion enthält. Alle Preise gelten pro Monat bei jährlicher Abrechnung.',
    cols: [
      { key: 'fm', brand: 'Benötigter Tarif', plan: 'Formester', label: 'Formester', us: true },
      { key: 'tf', brand: 'Benötigter Tarif', plan: 'Typeform', label: 'Typeform' },
    ],
    rows: [
      { label: 'Eigene Domain', values: ['Business, 45 $/Monat', 'Nur Enterprise'] },
      { label: 'Mehrsprachige Formulare', values: ['Business, 45 $/Monat', 'Business, 91 $/Monat'] },
      { label: 'Google Analytics und Tag Manager', values: ['Personal, 12 $/Monat', 'Business, 91 $/Monat'] },
      { label: 'Brand-Kit', values: ['Personal, 12 $/Monat', 'Plus, 56 $/Monat'] },
      { label: 'Zahlungen', values: ['Free', 'Basic, 28 $/Monat'] },
      { label: 'Teilweise ausgefüllte Antworten', values: ['Business, 45 $/Monat', 'Basic, 28 $/Monat'] },
      { label: 'API-Zugriff', values: ['Business, 45 $/Monat', 'Free'] },
      { label: 'Support per Live-Chat', values: ['Free', 'Plus, 56 $/Monat'] },
      { label: 'Prioritäts-Support', values: ['Business, 45 $/Monat', 'Business, 91 $/Monat'] },
    ],
  },
  {
    id: 'pricing',
    eyebrow: 'Preise',
    title: c6_title,
    description:
      'Die bezahlten Tarife im direkten Vergleich, alle Preise in US-Dollar. Formester hat außerdem einen Free-Tarif mit unbegrenzten Antworten.',
    cols: [
      { key: 'tf-basic', brand: 'Typeform', plan: 'Basic' },
      { key: 'tf-plus', brand: 'Typeform', plan: 'Plus' },
      { key: 'tf-business', brand: 'Typeform', plan: 'Business' },
      { key: 'fm-personal', brand: 'Formester', plan: 'Personal', us: true },
      { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
    ],
    rows: [
      { label: 'Preis pro Monat, jährliche Abrechnung', values: ['28 $', '56 $', '91 $', '12 $', '45 $'] },
      { label: 'Preis pro Monat, monatliche Abrechnung', values: ['39 $', '79 $', '129 $', '13 $', '49 $'] },
      { label: 'Enthaltene Antworten pro Monat', values: ['100', '1.000', '10.000', 'Unbegrenzt', 'Unbegrenzt'] },
      { label: 'Nutzer', values: ['1', '3', '5', '1', '25 Teammitglieder'] },
      { label: 'Formulare', values: ['Unbegrenzt', 'Unbegrenzt', 'Unbegrenzt', 'Unbegrenzt', 'Unbegrenzt'] },
      { label: 'Speicher für Datei-Uploads', values: ['1 GB', '2 GB', '4 GB', '1 GB', '50 GB'] },
      { label: 'Branding entfernen', values: ['Nicht enthalten', 'Enthalten', 'Enthalten', 'Enthalten', 'Enthalten'] },
    ],
  },
]
const c7_itemList = [
  {
    id: 2051,
    title: 'Eigene Domains',
    description: 'Hosten Sie Formulare auf Ihrer eigenen Domain für einen durchgehend markengerechten Auftritt.',
    description_markdown: null,
    icon: {
      id: 2722,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3782,
        name: '25785696.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '25785696_afa4df307a',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.95,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/25785696_afa4df307a.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:14:10.776Z',
        updatedAt: '2025-08-04T18:14:10.776Z',
      },
    },
    cardImage: {
      id: 2727,
      imageAlt: 'Eigene Domain',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3926,
        name: '3_2 screen mockup (1).png',
        alternativeText: null,
        caption: null,
        width: 1174,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'large_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'large_3_2 screen mockup (1).png',
            path: null,
            size: 479.58,
            width: 1000,
            height: 991,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'small_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'small_3_2 screen mockup (1).png',
            path: null,
            size: 157.26,
            width: 500,
            height: 496,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'medium_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'medium_3_2 screen mockup (1).png',
            path: null,
            size: 304.74,
            width: 750,
            height: 744,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'thumbnail_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'thumbnail_3_2 screen mockup (1).png',
            path: null,
            size: 25.86,
            width: 157,
            height: 156,
          },
        },
        hash: '3_2_screen_mockup_1_8fdc29c7b2',
        ext: '.png',
        mime: 'image/png',
        size: 152.74,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_2_screen_mockup_1_8fdc29c7b2.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:06.467Z',
        updatedAt: '2025-09-03T01:29:06.467Z',
      },
    },
  },
  {
    id: 2053,
    title: 'Einfaches Einbetten',
    description: 'Fügen Sie Formulare mit einem kopierten Code-Schnipsel in jede Website ein.',
    description_markdown: null,
    icon: {
      id: 2723,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3780,
        name: '2.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '2_a478ca0bb9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3.27,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_a478ca0bb9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T17:58:22.034Z',
        updatedAt: '2025-08-04T17:58:22.034Z',
      },
    },
    cardImage: {
      id: 2729,
      imageAlt: 'Einbetten',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3917,
        name: '3.png',
        alternativeText: null,
        caption: null,
        width: 593,
        height: 582,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_3_decaab2d39.png',
            hash: 'small_3_decaab2d39',
            mime: 'image/png',
            name: 'small_3.png',
            path: null,
            size: 150.95,
            width: 500,
            height: 491,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_3_decaab2d39.png',
            hash: 'thumbnail_3_decaab2d39',
            mime: 'image/png',
            name: 'thumbnail_3.png',
            path: null,
            size: 21.23,
            width: 159,
            height: 156,
          },
        },
        hash: '3_decaab2d39',
        ext: '.png',
        mime: 'image/png',
        size: 37.79,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_decaab2d39.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:33.473Z',
        updatedAt: '2025-09-03T01:28:33.473Z',
      },
    },
  },
  {
    id: 2052,
    title: 'Tabelle der Einreichungen',
    description: 'Verwalten Sie alle Antworten in einem übersichtlichen Dashboard.',
    description_markdown: null,
    icon: {
      id: 2724,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3785,
        name: '25785680.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '25785680_52367487a0',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.78,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/25785680_52367487a0.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:17:52.340Z',
        updatedAt: '2025-08-04T18:17:52.340Z',
      },
    },
    cardImage: {
      id: 2728,
      imageAlt: 'Formular-Einreichungen',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3918,
        name: '2.png',
        alternativeText: null,
        caption: null,
        width: 593,
        height: 582,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_2_fd98de152d.png',
            hash: 'small_2_fd98de152d',
            mime: 'image/png',
            name: 'small_2.png',
            path: null,
            size: 128.28,
            width: 500,
            height: 491,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_2_fd98de152d.png',
            hash: 'thumbnail_2_fd98de152d',
            mime: 'image/png',
            name: 'thumbnail_2.png',
            path: null,
            size: 21.94,
            width: 159,
            height: 156,
          },
        },
        hash: '2_fd98de152d',
        ext: '.png',
        mime: 'image/png',
        size: 32.84,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_fd98de152d.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:35.734Z',
        updatedAt: '2025-09-03T01:28:35.734Z',
      },
    },
  },
  {
    id: 2055,
    title: 'Logik ohne Grenzen',
    description: 'Bauen Sie intelligentere Formulare mit Verzweigungen, Sprüngen und bedingten Abläufen.',
    description_markdown: null,
    icon: {
      id: 2721,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3791,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '3_1533ef9e10',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 2.16,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_1533ef9e10.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:40:03.187Z',
        updatedAt: '2025-08-04T18:40:03.187Z',
      },
    },
    cardImage: {
      id: 2725,
      imageAlt: 'Dynamische Formulare',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3927,
        name: 'Frame 1171277235 (1).png',
        alternativeText: null,
        caption: null,
        width: 1186,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Frame_1171277235_1_c16d2e459b.png',
            hash: 'large_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'large_Frame 1171277235 (1).png',
            path: null,
            size: 467.48,
            width: 1000,
            height: 981,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Frame_1171277235_1_c16d2e459b.png',
            hash: 'small_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'small_Frame 1171277235 (1).png',
            path: null,
            size: 134.14,
            width: 500,
            height: 491,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Frame_1171277235_1_c16d2e459b.png',
            hash: 'medium_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'medium_Frame 1171277235 (1).png',
            path: null,
            size: 275.66,
            width: 750,
            height: 736,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Frame_1171277235_1_c16d2e459b.png',
            hash: 'thumbnail_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'thumbnail_Frame 1171277235 (1).png',
            path: null,
            size: 21.74,
            width: 159,
            height: 156,
          },
        },
        hash: 'Frame_1171277235_1_c16d2e459b',
        ext: '.png',
        mime: 'image/png',
        size: 135.6,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Frame_1171277235_1_c16d2e459b.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:07.487Z',
        updatedAt: '2025-09-03T01:29:07.487Z',
      },
    },
  },
  {
    id: 2054,
    title: 'Wächst mit Ihrem Team',
    description: 'Arbeiten Sie zusammen, teilen Sie Zugriff und wachsen Sie, ohne an Nutzungsgrenzen zu stoßen.',
    description_markdown: null,
    icon: {
      id: 2720,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3781,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '3_a6e59b0281',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3.45,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_a6e59b0281.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T17:59:10.101Z',
        updatedAt: '2025-08-04T17:59:10.101Z',
      },
    },
    cardImage: {
      id: 2726,
      imageAlt: 'Zusammenarbeit im Team',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3925,
        name: 'Frame 1171277237 (2).png',
        alternativeText: null,
        caption: null,
        width: 1186,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Frame_1171277237_2_a21405b429.png',
            hash: 'large_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'large_Frame 1171277237 (2).png',
            path: null,
            size: 466.87,
            width: 1000,
            height: 981,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Frame_1171277237_2_a21405b429.png',
            hash: 'small_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'small_Frame 1171277237 (2).png',
            path: null,
            size: 140.42,
            width: 500,
            height: 491,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Frame_1171277237_2_a21405b429.png',
            hash: 'medium_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'medium_Frame 1171277237 (2).png',
            path: null,
            size: 281.6,
            width: 750,
            height: 736,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Frame_1171277237_2_a21405b429.png',
            hash: 'thumbnail_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'thumbnail_Frame 1171277237 (2).png',
            path: null,
            size: 23.54,
            width: 159,
            height: 156,
          },
        },
        hash: 'Frame_1171277237_2_a21405b429',
        ext: '.png',
        mime: 'image/png',
        size: 109.78,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Frame_1171277237_2_a21405b429.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:06.157Z',
        updatedAt: '2025-09-03T01:29:06.157Z',
      },
    },
  },
]
const c7_heading = [
  {
    id: 2424,
    text: 'Warum Formester?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_title = [
  {
    id: 2421,
    text: 'So wechseln Sie',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_itemList = [
  {
    id: 2056,
    title: 'Importieren',
    description:
      'Fügen Sie die URL Ihres Typeform-Formulars ein oder lassen Sie es per KI in Sekunden nachbauen. Der Import kostet weder Zeit noch Mühe.',
    description_markdown:
      'Fügen Sie die URL Ihres Typeform-Formulars ein oder lassen Sie es per KI in Sekunden nachbauen. Der Import kostet weder Zeit noch Mühe.',
    icon: null,
    cardImage: {
      id: 2705,
      imageAlt: 'Screenshot des Formester-Formular-Builders',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3913,
        name: 'Group 105.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_105_5b6d5586e0.png',
            hash: 'large_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'large_Group 105.png',
            path: null,
            size: 72.08,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_105_5b6d5586e0.png',
            hash: 'small_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'small_Group 105.png',
            path: null,
            size: 27.9,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_105_5b6d5586e0.png',
            hash: 'medium_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'medium_Group 105.png',
            path: null,
            size: 49.34,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_105_5b6d5586e0.png',
            hash: 'thumbnail_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'thumbnail_Group 105.png',
            path: null,
            size: 8.93,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_105_5b6d5586e0',
        ext: '.png',
        mime: 'image/png',
        size: 18.97,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_105_5b6d5586e0.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:30.672Z',
        updatedAt: '2025-09-03T01:28:30.672Z',
      },
    },
  },
  {
    id: 2057,
    title: 'Anpassen',
    description:
      'Ergänzen Sie Logos, Schriften und Farben oder nutzen Sie Ihre eigene Domain. So spiegelt jedes Formular Ihre Marke wider.',
    description_markdown:
      'Ergänzen Sie Logos, Schriften und Farben oder nutzen Sie Ihre eigene Domain. So spiegelt jedes Formular Ihre Marke wider.',
    icon: null,
    cardImage: {
      id: 2706,
      imageAlt: 'Screenshot des Formester-Formular-Builders',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3919,
        name: 'Group 103.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_103_fbf4745295.png',
            hash: 'large_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'large_Group 103.png',
            path: null,
            size: 206.49,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_103_fbf4745295.png',
            hash: 'small_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'small_Group 103.png',
            path: null,
            size: 68.18,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_103_fbf4745295.png',
            hash: 'medium_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'medium_Group 103.png',
            path: null,
            size: 129.6,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_103_fbf4745295.png',
            hash: 'thumbnail_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'thumbnail_Group 103.png',
            path: null,
            size: 19.27,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_103_fbf4745295',
        ext: '.png',
        mime: 'image/png',
        size: 57.98,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_103_fbf4745295.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:38.635Z',
        updatedAt: '2025-09-03T01:28:38.635Z',
      },
    },
  },
  {
    id: 2058,
    title: 'Einbetten',
    description:
      'Teilen Sie Links, betten Sie das Formular auf Ihrer Website ein oder versenden Sie es per E-Mail. Verfolgen Sie die Antworten und verbinden Sie Ihre Lieblings-Apps.',
    description_markdown:
      'Teilen Sie Links, betten Sie das Formular auf Ihrer Website ein oder versenden Sie es per E-Mail. Verfolgen Sie die Antworten und verbinden Sie Ihre Lieblings-Apps.',
    icon: null,
    cardImage: {
      id: 2707,
      imageAlt: 'Screenshot des Formester-Formular-Builders',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3915,
        name: 'Group 104.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_104_2494059987.png',
            hash: 'large_Group_104_2494059987',
            mime: 'image/png',
            name: 'large_Group 104.png',
            path: null,
            size: 102.29,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_104_2494059987.png',
            hash: 'small_Group_104_2494059987',
            mime: 'image/png',
            name: 'small_Group 104.png',
            path: null,
            size: 37.21,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_104_2494059987.png',
            hash: 'medium_Group_104_2494059987',
            mime: 'image/png',
            name: 'medium_Group 104.png',
            path: null,
            size: 67,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_104_2494059987.png',
            hash: 'thumbnail_Group_104_2494059987',
            mime: 'image/png',
            name: 'thumbnail_Group 104.png',
            path: null,
            size: 10.96,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_104_2494059987',
        ext: '.png',
        mime: 'image/png',
        size: 24.85,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_104_2494059987.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:32.911Z',
        updatedAt: '2025-09-03T01:28:32.911Z',
      },
    },
  },
]
const c9_title = [
  {
    id: 2420,
    text: 'Über 500 kostenlose Vorlagen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_button = {
  id: 1059,
  link: lp('/templates/'),
  text: 'Mehr entdecken ...',
  type: 'Primary',
  showArrow: null,
}
const c9_specificTemplate = [
  {
    id: 1694,
    text: 'general-job-application-form-17390',
  },
  {
    id: 1693,
    text: 'customer-feedback-form-31840',
  },
  {
    id: 1692,
    text: 'art-class-registration-form-29336',
  },
]
const c10_heading = [
  {
    id: 1406,
    text: 'Das sagen unsere Kunden',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c10_testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'Für unseren Lead-Gen-Funnel habe ich vorher etwa vier Quiz-Tools ausprobiert, und ehrlich gesagt ist dies das einzige, das mich nicht genervt hat. Die KI hat das meiste erledigt, und die Anpassung funktioniert wirklich.',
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
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      'Der KI-Formular-Generator von Formester hat verändert, wie schnell wir Formulare erstellen. Der Drag-and-Drop-Builder zusammen mit KI-generierten Vorlagen bedeutet: Eine Umfrage oder ein Poll ist in Minuten fertig, nicht in Stunden. Bedingte Logik, Datei-Uploads und nahtlose Integrationen machen das Tool enorm vielseitig, und mit den Anpassungsmöglichkeiten passt jedes Formular perfekt zu unserem Branding. Auch das Support-Team ist hervorragend. Es ist das einzige Formular- und Umfrage-Tool, das wir empfehlen.',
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
    id: 38,
    name: 'Bob',
    position: 'Senior Web Developer',
    organization: 'PixelWorks Innovations',
    comment:
      'Wir sind seit über dreißig Jahren im Geschäft und waren mit unseren Formularen nie zufrieden, bis wir Formester gefunden haben. Jetzt füllen unsere Kunden Online-Formulare tatsächlich gern aus und senden sie ab. Wenn Sie eine Plattform für Online-Formulare suchen, suchen Sie nicht weiter: Formester ist die beste. Ihre Kunden werden es Ihnen danken!',
    createdAt: '2025-06-29T23:31:21.818Z',
    updatedAt: '2025-10-31T04:02:08.868Z',
    publishedAt: '2025-06-29T23:31:27.535Z',
    companyLogo: {
      id: 3651,
      imageAlt: 'pixelworks-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4093,
        name: 'pixelworks-logo.png',
        alternativeText: 'pixelworks-logo',
        caption: 'pixelworks-logo',
        width: 200,
        height: 35,
        formats: null,
        hash: 'pixelworks_logo_4c4b983d1f',
        ext: '.png',
        mime: 'image/png',
        size: 1.31,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/pixelworks_logo_4c4b983d1f.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.709Z',
        updatedAt: '2025-10-31T04:00:11.709Z',
      },
    },
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Sehr intuitiv, und die Umfragen sehen schon ohne Anpassung richtig professionell aus. Am wichtigsten: Ich habe eine individuelle Bewertungsskala angefragt, und sie war innerhalb weniger Stunden da. Ein hervorragender Support, der eindeutig besser ist als bei Jotform.',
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
      'Formester ist einfach genug für Menschen ohne Programmierkenntnisse und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist meiner Meinung nach eine der Stärken des Produkts. Dazu kommt, dass der Gründer Fragen und Zweifel beantwortet, was nicht jeden Tag vorkommt.',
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
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und langsam zu erlernen. Formester dagegen war supereinfach einzurichten, und die Bedienung ist rundum reibungslos! Ich kann es nur empfehlen!',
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
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester ist eines der besten unterschätzten Umfrage-Tools … Es lässt sich extrem gut anpassen … Der Support ist großartig … Ich empfehle es uneingeschränkt jedem, der eine Alternative zu den üblichen Formular-Tools sucht.',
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
const c11_title = [
  {
    id: 2422,
    text: 'Verbinden Sie leistungsstarke Apps!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c12_title = [
  {
    id: 2423,
    text: 'Für jede Aufgabe gemacht!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c12_usecase = [
  {
    id: 72,
    title: 'Feedback einholen',
    description:
      'Sammeln Sie Feedback online und offline. Fassen Sie die Antworten zusammen und treffen Sie bessere Entscheidungen.',
    image: {
      id: 3934,
      name: '1 1.png',
      alternativeText: null,
      caption: null,
      width: 682,
      height: 521,
      formats: {
        small: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_1_1_ac7717b4d8.png',
          hash: 'small_1_1_ac7717b4d8',
          mime: 'image/png',
          name: 'small_1 1.png',
          path: null,
          size: 351.25,
          width: 500,
          height: 382,
        },
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_1_1_ac7717b4d8.png',
          hash: 'thumbnail_1_1_ac7717b4d8',
          mime: 'image/png',
          name: 'thumbnail_1 1.png',
          path: null,
          size: 73.19,
          width: 204,
          height: 156,
        },
      },
      hash: '1_1_ac7717b4d8',
      ext: '.png',
      mime: 'image/png',
      size: 128.17,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_1_ac7717b4d8.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-03T01:40:08.609Z',
      updatedAt: '2025-09-03T01:40:08.609Z',
    },
  },
  {
    id: 71,
    title: 'Online-Prüfungen',
    description:
      'Erstellen Sie anspruchsvolle Quizze oder Tests mit automatischer Bewertung und automatisieren Sie so die Auswertung.',
    image: {
      id: 3936,
      name: '6 1.png',
      alternativeText: null,
      caption: null,
      width: 682,
      height: 521,
      formats: {
        small: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_6_1_a1ce314aef.png',
          hash: 'small_6_1_a1ce314aef',
          mime: 'image/png',
          name: 'small_6 1.png',
          path: null,
          size: 445.28,
          width: 500,
          height: 382,
        },
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_6_1_a1ce314aef.png',
          hash: 'thumbnail_6_1_a1ce314aef',
          mime: 'image/png',
          name: 'thumbnail_6 1.png',
          path: null,
          size: 87.96,
          width: 204,
          height: 156,
        },
      },
      hash: '6_1_a1ce314aef',
      ext: '.png',
      mime: 'image/png',
      size: 178.77,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/6_1_a1ce314aef.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-03T01:40:08.983Z',
      updatedAt: '2025-09-03T01:40:08.983Z',
    },
  },
  {
    id: 74,
    title: 'Bewerbungen sammeln',
    description:
      'Sammeln Sie Dokumente und Dateien ein. Filtern und sortieren Sie Bewerber mit Logik direkt im Formular.',
    image: {
      id: 3521,
      name: 'amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
      alternativeText: null,
      caption: null,
      width: 5472,
      height: 3648,
      formats: {
        large: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'large_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'large_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 107.44,
          width: 1000,
          height: 667,
        },
        small: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'small_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'small_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 35.32,
          width: 500,
          height: 333,
        },
        medium: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'medium_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'medium_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 68.62,
          width: 750,
          height: 500,
        },
        thumbnail: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'thumbnail_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'thumbnail_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 9.96,
          width: 234,
          height: 156,
        },
      },
      hash: 'amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
      ext: '.jpg',
      mime: 'image/jpeg',
      size: 5795.68,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-06-11T11:09:51.434Z',
      updatedAt: '2025-06-11T11:09:51.434Z',
    },
  },
  {
    id: 73,
    title: 'Zahlungen annehmen',
    description:
      'Nehmen Sie sichere Zahlungen über Ihre Formulare an, verfolgen Sie Transaktionen und verwalten Sie Bestellungen ohne zusätzliche Tools.',
    image: {
      id: 3899,
      name: 'online payments.png',
      alternativeText: 'online payments',
      caption: 'online payments',
      width: 500,
      height: 333,
      formats: {
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_online_payments_dee4f23b6e.png',
          hash: 'thumbnail_online_payments_dee4f23b6e',
          mime: 'image/png',
          name: 'thumbnail_online payments.png',
          path: null,
          size: 64.16,
          width: 234,
          height: 156,
        },
      },
      hash: 'online_payments_dee4f23b6e',
      ext: '.png',
      mime: 'image/png',
      size: 58.3,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/online_payments_dee4f23b6e.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-01T03:13:33.239Z',
      updatedAt: '2025-09-01T03:13:33.239Z',
    },
  },
]
const c13_title = [
  {
    id: 1409,
    text: 'Häufig gestellte Fragen',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c13_faqList = [
  {
    id: 1086,
    header: 'Kann ich das Aussehen von Typeform beibehalten?',
    body: 'Sie können sogar noch mehr tun. Bei Formester gestalten Sie Layout, Farben, Schriften und sogar Ihre eigene Domain frei.',
    body_markdown:
      'Sie können sogar noch mehr tun. Bei Formester gestalten Sie Layout, Farben, Schriften und sogar Ihre eigene Domain frei.\n\n',
    list: [],
  },
  {
    id: 1087,
    header: 'Hat Formester dieselben Funktionen wie Typeform?',
    body: 'Formester deckt die Kernfunktionen ab, die Teams in Typeform nutzen, etwa Logik, versteckte Felder, Zahlungen und Einbettung. Dazu kommen ein Unterschriftsfeld in jedem Tarif und PDF-Dokumente aus Einreichungen im Business-Tarif.\n\n',
    body_markdown:
      'Formester deckt die Kernfunktionen ab, die Teams in Typeform nutzen, etwa Logik, versteckte Felder, Zahlungen und Einbettung. Dazu kommen ein Unterschriftsfeld in jedem Tarif und PDF-Dokumente aus Einreichungen im Business-Tarif.\n\n',
    list: [],
  },
  {
    id: 1088,
    header: 'Was ist, wenn ich schon alle Formulare in Typeform erstellt habe?',
    body: 'Sie können sie ganz einfach beim Erstellen eines Formulars in Ihr Formester-Konto importieren.\n\n',
    body_markdown: 'Sie können sie ganz einfach beim Erstellen eines Formulars in Ihr Formester-Konto importieren.\n\n',
    list: [],
  },
  {
    id: 1092,
    header: 'Sehen meine Formulare professionell aus?',
    body: 'Auf jeden Fall. Formester-Formulare sind klar gestaltet, mobilfreundlich und passen perfekt zu Ihrer Marke.\n\n',
    body_markdown:
      'Auf jeden Fall. Formester-Formulare sind klar gestaltet, mobilfreundlich und passen perfekt zu Ihrer Marke.\n\n',
    list: [],
  },
  {
    id: 1089,
    header: 'Welchen Support bekomme ich?',
    body: 'Sie bekommen echte Hilfe von echten Menschen. Keine Bots, keine Wartezeiten, sondern Antworten, wenn Sie sie brauchen.',
    body_markdown:
      'Sie bekommen echte Hilfe von echten Menschen. Keine Bots, keine Wartezeiten, sondern Antworten, wenn Sie sie brauchen.',
    list: [],
  },
  {
    id: 1090,
    header: 'Kann ich Formester testen, bevor ich bezahle?',
    body: 'Ja. Der Free-Tarif von Formester enthält unbegrenzte Formulare und Antworten, Datei-Uploads und Zahlungen. Einfache Logik zum Ein- und Ausblenden von Fragen ist auch kostenlos, erweiterte Logik gibt es ab dem Personal-Tarif.',
    body_markdown:
      'Ja. Der Free-Tarif von Formester enthält unbegrenzte Formulare und Antworten, Datei-Uploads und Zahlungen. Einfache Logik zum Ein- und Ausblenden von Fragen ist auch kostenlos, erweiterte Logik gibt es ab dem Personal-Tarif.',
    list: [],
  },
  {
    id: 1091,
    header: 'Was macht Formester besser als Typeform?',
    body: 'Mehr Kontrolle, bessere Preise, einfachere Einrichtung und echter Support. Sie sind nicht einfach ein weiterer Nutzer, Sie werden betreut.',
    body_markdown:
      'Mehr Kontrolle, bessere Preise, einfachere Einrichtung und echter Support. Sie sind nicht einfach ein weiterer Nutzer, Sie werden betreut.',
    list: [],
  },
]
const c14_ctaValue = {
  id: 67,
  description: 'Nutzen Sie erweiterte KI, unbegrenzt viele Formulare und mehr. Details finden Sie unter Preise.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: 'Bereit für Ihr perfektes Formular?',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,
      link: 'https://app.formester.com/users/sign_up?locale=de',
      text: 'Kostenlos starten',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}

useLocalizedHead()

const PAGE_URL = 'https://formester.com/de/typeform-alternative/'
const TITLE = 'Kostenlose Typeform Alternative: mehr fürs Geld | Formester'
const DESCRIPTION =
  'Formester ist eine kostenlose Typeform Alternative mit KI-Erstellung, freiem Design, eigener Domain und ohne Paywall bei Feldtypen. Jetzt kostenlos testen.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2025-09-24T00:59:03.370Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'Typeform Alternative',
        'beste Typeform Alternative',
        'Typeform',
        'Formular-Builder',
        'Alternative zu Typeform',
        'kostenlose Typeform Alternative',
        'Typeform Alternative kostenlos',
        'Typeform Alternative DSGVO',
      ],
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/typeform-alternative.css"></style>
