<template>
  <div>
    <HeroTabShowcase
      description="Die bessere SurveyMonkey Alternative: ohne versteckte Kosten, mit vollem Zugriff und voller Kontrolle über Ihre Umfragen."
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

    <StandoutFeatureDetail :title="c4_title" :itemList="c4_itemList" class="page-component-item" />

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

    <FeatureDetailsSection :title="c8_title" :itemList="c8_itemList" class="page-component-item" />

    <SimpleStepsCreate :title="c9_title" :itemList="c9_itemList" class="page-component-item" />

    <TemplateSection
      :title="c10_title"
      description="Die Vorlagen sind auf Englisch."
      :button="c10_button"
      :specificTemplate="c10_specificTemplate"
      class="page-component-item"
    />

    <TestimonialsV2
      description="Das sagen unsere Kunden über Formester."
      version="home"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      :heading="c11_heading"
      :testimonials="c11_testimonials"
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="Verbinden Sie Ihre Formulare mit über 1.000 Apps!"
      :title="c12_title"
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
import FeatureDetailsSection from '@/components/features/FeatureDetailsSection.vue'
import HeroTabShowcase from '@/components/home/HeroTabShowcase/HeroTabShowcase.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import SimpleStepsCreate from '@/components/features/SimpleStepsCreate.vue'
import StandoutFeatureDetail from '@/components/features/StandoutFeatureDetail.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/de/surveymonkey-alternative/'
const TITLE = 'SurveyMonkey Alternative: kostenlos und fair | Formester'
const DESCRIPTION =
  'Die kostenlose SurveyMonkey Alternative: Alle Antworten sehen, faire Preise und echter Support in jedem Tarif. Jetzt zu Formester wechseln.'

const c0_title = [
  {
    id: 3398,
    text: 'Formester, die kostenlose SurveyMonkey Alternative ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = [
  {
    id: 1103,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: null,
  },
]
const c0_clickTriggers = [
  {
    id: 1785,
    text: 'Dauerhaft kostenlos',
  },
  {
    id: 1786,
    text: 'Sofort startklar',
  },
  {
    id: 1787,
    text: 'Faire Preise',
  },
]
const c0_tabCardContent = [
  {
    id: 105,
    navTitle: 'Volles Branding',
    title: 'Gestalten ohne Grenzen',
    image: {
      id: 3502,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3993,
        name: '3_2 screen mockup.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '3_2_screen_mockup_18b37388a3',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1206.8,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_2_screen_mockup_18b37388a3.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:21.027Z',
        updatedAt: '2025-09-19T02:23:21.027Z',
      },
    },
    feature: [
      {
        id: 180,
        featureTitle: 'Logos, Schriften und Layouts hinzufügen',
        icon: {
          id: 3531,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 181,
        featureTitle: 'Keine Upgrade-Fallen oder Zusatzkosten',
        icon: {
          id: 3530,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 186,
        featureTitle: 'Vertrauen mit Ihrem Design aufbauen',
        icon: {
          id: 3532,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 107,
    navTitle: 'Bessere Auswertung',
    title: 'Erkenntnisse, die wirklich Ihnen gehören',
    image: {
      id: 3504,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3991,
        name: 'Automations.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Automations_a701cf46ed',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1074.86,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Automations_a701cf46ed.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:19.856Z',
        updatedAt: '2025-09-19T02:23:19.856Z',
      },
    },
    feature: [
      {
        id: 179,
        featureTitle: 'Berichte ohne Zusatzgebühren',
        icon: {
          id: 3534,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 184,
        featureTitle: 'Daten sofort exportieren',
        icon: {
          id: 3537,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 182,
        featureTitle: 'Volle Kontrolle über Ihre Antworten',
        icon: {
          id: 3536,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 104,
    navTitle: 'Echter Support',
    title: 'Menschen, die wirklich helfen',
    image: {
      id: 3503,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3994,
        name: 'CustomPDFs.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Custom_PD_Fs_14c4ded17e',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1312.3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Custom_PD_Fs_14c4ded17e.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:21.115Z',
        updatedAt: '2025-09-19T02:23:21.115Z',
      },
    },
    feature: [
      {
        id: 185,
        featureTitle: 'Schnelle Antworten, die Probleme lösen',
        icon: {
          id: 3535,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 178,
        featureTitle: 'In jedem Tarif verfügbar',
        icon: {
          id: 3533,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 187,
        featureTitle: 'Keine Ticket-Warteschlangen oder Verzögerungen',
        icon: {
          id: 3538,
          imageAlt: 'check icon',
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
    id: 3386,
    text: `Von über ${USER_COUNT} Nutzern weltweit verwendet`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 3395,
    text: 'Warum eine SurveyMonkey Alternative suchen?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1318,
    header: 'Versteckte Limits im kostenlosen Tarif',
    body: 'Viele merken zu spät, dass der kostenlose Tarif von SurveyMonkey ihre Daten hinter einer Bezahlschranke sperrt. Formester gibt Ihnen vollen Zugriff auf Ihre Ergebnisse, auch im Free-Tarif und ohne versteckte Einschränkungen.',
    body_markdown:
      'Viele merken zu spät, dass der kostenlose Tarif von SurveyMonkey ihre Daten hinter einer Bezahlschranke sperrt. Formester gibt Ihnen vollen Zugriff auf Ihre Ergebnisse, auch im Free-Tarif und ohne versteckte Einschränkungen.',
    list: [],
  },
  {
    id: 1317,
    header: 'Überraschende Kosten und unklare Preise',
    body: 'Nutzer von SurveyMonkey berichten von unerwarteten Abbuchungen, automatischen Verlängerungen und Problemen bei Rückerstattungen. Bei Formester sind die Preise einfach, transparent und planbar. Sie zahlen, was Sie sehen.',
    body_markdown:
      'Nutzer von SurveyMonkey berichten von unerwarteten Abbuchungen, automatischen Verlängerungen und Problemen bei Rückerstattungen. Bei Formester sind die Preise einfach, transparent und planbar. Sie zahlen, was Sie sehen.',
    list: [],
  },
  {
    id: 1322,
    header: 'Anpassung ohne Grenzen',
    body: 'SurveyMonkey schränkt das Branding in den günstigeren Tarifen ein. Formester lässt Ihnen alle Freiheiten, von eigenen Domains und Schriften bis zu komplett gebrandeten Layouts, auch für kleine Teams.',
    body_markdown:
      'SurveyMonkey schränkt das Branding in den günstigeren Tarifen ein. Formester lässt Ihnen alle Freiheiten, von eigenen Domains und Schriften bis zu komplett gebrandeten Layouts, auch für kleine Teams.',
    list: [],
  },
  {
    id: 1321,
    header: 'Konto und Zugriff unter Ihrer Kontrolle',
    body: 'Sie werden nicht mehr ausgesperrt und verlieren Ihre Arbeit nicht. Bei Formester bleiben Konto, Daten und Berechtigungen in Ihrer Hand, mit zuverlässigem Zugang und sicherer Authentifizierung.',
    body_markdown:
      'Sie werden nicht mehr ausgesperrt und verlieren Ihre Arbeit nicht. Bei Formester bleiben Konto, Daten und Berechtigungen in Ihrer Hand, mit zuverlässigem Zugang und sicherer Authentifizierung.',
    list: [],
  },
  {
    id: 1319,
    header: 'Kundensupport, der wirklich hilft',
    body: 'Nutzer von SurveyMonkey klagen über lange Wartezeiten und wenig Hilfe. Formester bietet echten Support durch Menschen mit schnellen, umsetzbaren Lösungen, auch für Nutzer im Free-Tarif.',
    body_markdown:
      'Nutzer von SurveyMonkey klagen über lange Wartezeiten und wenig Hilfe. Formester bietet echten Support durch Menschen mit schnellen, umsetzbaren Lösungen, auch für Nutzer im Free-Tarif.',
    list: [],
  },
  {
    id: 1320,
    header: 'Faire Rückerstattungen und flexible Tarife',
    body: 'Keine versteckten Verlängerungen oder Abrechnungstricks. Formester schickt Erinnerungen vor der Verlängerung, erlaubt einfache Downgrades und sorgt für transparente Rückerstattungen.',
    body_markdown:
      'Keine versteckten Verlängerungen oder Abrechnungstricks. Formester schickt Erinnerungen vor der Verlängerung, erlaubt einfache Downgrades und sorgt für transparente Rückerstattungen.',
    list: [],
  },
]
const c4_title = [
  {
    id: 3390,
    text: 'Formester oder SurveyMonkey',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c4_itemList = [
  {
    id: 2160,
    title: 'Formester',
    description:
      'Mit Formester erstellen Sie Umfragen einfach, transparent und leistungsstark. Bauen Sie Umfragen im eigenen Branding, beschleunigen Sie die Erstellung mit KI und verwalten Sie Ihre Daten mit fairen Preisen und schnellem Support sicher.',
    description_markdown:
      'Mit Formester erstellen Sie Umfragen einfach, transparent und leistungsstark. Bauen Sie Umfragen im eigenen Branding, beschleunigen Sie die Erstellung mit KI und verwalten Sie Ihre Daten mit fairen Preisen und schnellem Support sicher.',
    icon: null,
    cardImage: {
      id: 3477,
      imageAlt: 'Screenshot des Formester-Formular-Builders',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3980,
        name: 'Landing Page.svg',
        alternativeText: null,
        caption: null,
        width: 1140,
        height: 954,
        formats: null,
        hash: 'Landing_Page_d9ed9426b5',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1586.02,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Landing_Page_d9ed9426b5.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-16T17:02:02.257Z',
        updatedAt: '2025-09-16T17:02:02.257Z',
      },
    },
  },
  {
    id: 2161,
    title: 'SurveyMonkey',
    description:
      'SurveyMonkey bietet klassische Umfrage-Tools, ärgert Nutzer aber oft mit gesperrten Funktionen, versteckten Gebühren und wenig Support. Wachsende Teams stoßen auf unklare Limits und starre Tarife.',
    description_markdown:
      'SurveyMonkey bietet klassische Umfrage-Tools, ärgert Nutzer aber oft mit gesperrten Funktionen, versteckten Gebühren und wenig Support. Wachsende Teams stoßen auf unklare Limits und starre Tarife.',
    icon: null,
    cardImage: {
      id: 3479,
      imageAlt: 'Screenshot von SurveyMonkey',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4026,
        name: 'a screenshot of surveymonkey.png',
        alternativeText: 'Screenshot von SurveyMonkey',
        caption: 'Screenshot von SurveyMonkey',
        width: 1140,
        height: 948,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'large_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'large_a screenshot of surveymonkey.png',
            path: null,
            size: 302.83,
            width: 1000,
            height: 832,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'small_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'small_a screenshot of surveymonkey.png',
            path: null,
            size: 101.81,
            width: 500,
            height: 416,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'medium_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'medium_a screenshot of surveymonkey.png',
            path: null,
            size: 188.68,
            width: 750,
            height: 624,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'thumbnail_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'thumbnail_a screenshot of surveymonkey.png',
            path: null,
            size: 22.7,
            width: 188,
            height: 156,
          },
        },
        hash: 'a_screenshot_of_surveymonkey_66e04de48c',
        ext: '.png',
        mime: 'image/png',
        size: 103.69,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/a_screenshot_of_surveymonkey_66e04de48c.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-13T03:48:56.250Z',
        updatedAt: '2025-10-13T03:48:56.250Z',
      },
    },
  },
]
const c5_title = [
  {
    id: 3394,
    text: 'Was ist der Unterschied?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_title = [
  {
    id: 3391,
    text: 'Und die erweiterten Funktionen?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_title = [
  {
    id: 3392,
    text: 'Preisvergleich',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
// Comparison tables. Competitor facts from the competitor's own pricing and help pages, as of October 2026.
// Formester plans and prices from constants/plan.js and formester.com/pricing.
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Kostenlose Tarife',
    title: c5_title,
    description: 'Was Sie bei jeder Plattform für 0 $ bekommen.',
    cols: [
      { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
      { key: 'sm-basic', brand: 'SurveyMonkey', plan: 'Basic (kostenlos)' },
    ],
    rows: [
      { label: 'Umfragen und Formulare', values: ['Unbegrenzt', 'Unbegrenzt'] },
      { label: 'Fragen pro Umfrage', values: ['Unbegrenzt', '10'] },
      { label: 'Antworten', values: ['Unbegrenzt', 'Begrenzt, die Menge wird nach der Anmeldung angezeigt'] },
      { label: 'Mit KI erstellen', values: ['2 Formulare pro Tag', 'Enthalten'] },
      { label: 'Sprunglogik', values: ['Fragen ein- oder ausblenden', 'Eingeschränkt'] },
      { label: 'Zahlungen annehmen', values: ['Enthalten', 'Eingeschränkt'] },
      { label: 'Datei-Upload', values: ['100 MB Speicher', 'Eingeschränkt'] },
      { label: 'Eigenes Logo hinzufügen', values: ['Enthalten', 'Nur in bezahlten Tarifen'] },
      { label: 'Antworten exportieren', values: ['CSV-Export', 'Nur in bezahlten Tarifen'] },
      { label: 'Bestätigungs-E-Mail an Befragte', values: ['Enthalten', 'Nur in bezahlten Tarifen'] },
      { label: 'In Ihre Website einbetten', values: ['Enthalten', 'Enthalten'] },
      { label: 'Zapier-Integration', values: ['Enthalten', 'Enthalten'] },
      { label: 'Support', values: ['Live-Chat mit dem Team', 'Hilfe-Bot'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Erweiterte Funktionen',
    title: c6_title,
    description:
      'Der günstigste Tarif, der die jeweilige Funktion enthält. Die Formester-Preise gelten pro Monat bei jährlicher Abrechnung. SurveyMonkey Standard wird monatlich abgerechnet, Advantage und Premier jährlich.',
    cols: [
      { key: 'fm', brand: 'Benötigter Tarif', plan: 'Formester', label: 'Formester', us: true },
      { key: 'sm', brand: 'Benötigter Tarif', plan: 'SurveyMonkey', label: 'SurveyMonkey' },
    ],
    rows: [
      { label: 'Branding entfernen', values: ['Personal, 12 $/Monat', 'Premier, 139 $/Monat'] },
      { label: 'Mehrsprachige Umfragen', values: ['Business, 45 $/Monat', 'Premier, 139 $/Monat'] },
      { label: 'Zahlungen annehmen', values: ['Free', 'Advantage, 39 $/Monat'] },
      { label: 'Datei-Upload', values: ['Free', 'Advantage, 39 $/Monat'] },
      { label: 'Benutzerdefinierte Variablen (versteckte Felder)', values: ['Free', 'Advantage, 39 $/Monat'] },
      { label: 'Antworten exportieren', values: ['Free', 'Standard oder Advantage, ab 39 $/Monat'] },
      {
        label: 'Sprunglogik',
        values: [
          'Ein-/ausblenden in Free, Seiten überspringen in Personal, 12 $/Monat',
          'Basic (kostenlos), eingeschränkt',
        ],
      },
      {
        label: 'Team-Konten',
        values: ['Business, 45 $/Monat, 25 Teammitglieder', 'Team Advantage, 30 $ pro Nutzer/Monat, ab 3 Nutzern'],
      },
    ],
  },
  {
    id: 'pricing',
    eyebrow: 'Preise',
    title: c7_title,
    description:
      'Bezahlte Tarife im Vergleich, in US-Dollar. Formester hat außerdem einen kostenlosen Tarif mit unbegrenzt vielen Antworten.',
    cols: [
      { key: 'sm-standard', brand: 'SurveyMonkey', plan: 'Standard' },
      { key: 'sm-advantage', brand: 'SurveyMonkey', plan: 'Advantage' },
      { key: 'sm-premier', brand: 'SurveyMonkey', plan: 'Premier' },
      { key: 'fm-personal', brand: 'Formester', plan: 'Personal', us: true },
      { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
    ],
    rows: [
      {
        label: 'Preis pro Monat bei jährlicher Abrechnung',
        values: ['Nicht angeboten', '39 $', '139 $', '12 $', '45 $'],
      },
      {
        label: 'Preis pro Monat bei monatlicher Abrechnung',
        values: ['149 $', 'Nicht angeboten', 'Nicht angeboten', '13 $', '49 $'],
      },
      {
        label: 'Enthaltene Antworten',
        values: ['1.000 pro Monat', '15.000 pro Jahr', '40.000 pro Jahr', 'Unbegrenzt', 'Unbegrenzt'],
      },
      {
        label: 'Zusätzliche Antworten',
        values: ['0,15 $ je Antwort', '0,15 $ je Antwort', '0,15 $ je Antwort', 'Nicht nötig', 'Nicht nötig'],
      },
      { label: 'Nutzer', values: ['1', '1', '1', '1', '25 Teammitglieder'] },
      {
        label: 'Branding entfernen',
        values: ['Nicht enthalten', 'Nicht enthalten', 'Enthalten', 'Enthalten', 'Enthalten'],
      },
    ],
  },
]
const c8_title = [
  {
    id: 3389,
    text: 'Warum Formester die richtige Wahl ist',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_itemList = [
  {
    id: 2159,
    title: 'Support, der sich kümmert',
    description:
      'Echte Menschen antworten schnell und helfen Ihnen, Probleme zu lösen, statt Sie in Warteschlangen warten zu lassen.',
    description_markdown:
      'Echte Menschen antworten schnell und helfen Ihnen, Probleme zu lösen, statt Sie in Warteschlangen warten zu lassen.',
    icon: null,
    cardImage: {
      id: 3476,
      imageAlt: 'Kundensupport',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3941,
        name: 'Group 1321320921.png',
        alternativeText: null,
        caption: null,
        width: 1752,
        height: 1530,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320921_29857e6145.png',
            hash: 'large_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'large_Group 1321320921.png',
            path: null,
            size: 101.59,
            width: 1000,
            height: 873,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320921_29857e6145.png',
            hash: 'small_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'small_Group 1321320921.png',
            path: null,
            size: 29.67,
            width: 500,
            height: 437,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320921_29857e6145.png',
            hash: 'medium_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'medium_Group 1321320921.png',
            path: null,
            size: 62.22,
            width: 750,
            height: 655,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320921_29857e6145.png',
            hash: 'thumbnail_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320921.png',
            path: null,
            size: 6.55,
            width: 179,
            height: 156,
          },
        },
        hash: 'Group_1321320921_29857e6145',
        ext: '.png',
        mime: 'image/png',
        size: 42.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320921_29857e6145.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:27.912Z',
        updatedAt: '2025-09-05T04:52:27.912Z',
      },
    },
  },
  {
    id: 2162,
    title: 'Wirklich einfach Umfragen erstellen',
    description:
      'Erstellen Sie mit KI in Sekunden professionelle Umfragen. Keine gesperrten Tools, keine versteckten Bezahlschranken.',
    description_markdown: `Erstellen Sie Formulare in Sekunden mit unserem **[KI-Formular-Generator](${lp('/ai-form-generator/')})**. Keine lange Einarbeitung, sondern schnelle, professionelle Ergebnisse.`,
    icon: null,
    cardImage: {
      id: 3478,
      imageAlt: 'Formulare wirklich einfach erstellen',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3943,
        name: 'Group 1321320923.png',
        alternativeText: null,
        caption: null,
        width: 1703,
        height: 1495,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320923_3ebb521448.png',
            hash: 'large_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'large_Group 1321320923.png',
            path: null,
            size: 160.28,
            width: 1000,
            height: 878,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320923_3ebb521448.png',
            hash: 'small_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'small_Group 1321320923.png',
            path: null,
            size: 54.31,
            width: 500,
            height: 439,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320923_3ebb521448.png',
            hash: 'medium_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'medium_Group 1321320923.png',
            path: null,
            size: 102.79,
            width: 750,
            height: 658,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320923_3ebb521448.png',
            hash: 'thumbnail_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320923.png',
            path: null,
            size: 11.32,
            width: 178,
            height: 156,
          },
        },
        hash: 'Group_1321320923_3ebb521448',
        ext: '.png',
        mime: 'image/png',
        size: 65.06,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320923_3ebb521448.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:28.041Z',
        updatedAt: '2025-09-05T04:52:28.041Z',
      },
    },
  },
  {
    id: 2158,
    title: 'Erweiterte Funktionen, auf die es ankommt',
    description:
      'Von KI-gestützter Logik bis zu mehrsprachigen Umfragen: Formester bietet alles, was Sie brauchen, ohne versteckte Bedingungen.',
    description_markdown:
      'Von KI-gestützter Logik bis zu mehrsprachigen Umfragen: Formester bietet alles, was Sie brauchen, ohne versteckte Bedingungen.',
    icon: null,
    cardImage: {
      id: 3475,
      imageAlt: 'Leistungsstarke Funktionen',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3942,
        name: 'Group 1321320920.png',
        alternativeText: null,
        caption: null,
        width: 1784,
        height: 1498,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320920_a85d6d58ed.png',
            hash: 'large_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'large_Group 1321320920.png',
            path: null,
            size: 121.68,
            width: 1000,
            height: 840,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320920_a85d6d58ed.png',
            hash: 'small_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'small_Group 1321320920.png',
            path: null,
            size: 36.84,
            width: 500,
            height: 420,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320920_a85d6d58ed.png',
            hash: 'medium_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'medium_Group 1321320920.png',
            path: null,
            size: 76.74,
            width: 750,
            height: 630,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320920_a85d6d58ed.png',
            hash: 'thumbnail_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320920.png',
            path: null,
            size: 8.29,
            width: 186,
            height: 156,
          },
        },
        hash: 'Group_1321320920_a85d6d58ed',
        ext: '.png',
        mime: 'image/png',
        size: 54.13,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320920_a85d6d58ed.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:27.985Z',
        updatedAt: '2025-09-05T04:52:27.985Z',
      },
    },
  },
  {
    id: 2163,
    title: 'Faire, transparente Preise',
    description: 'Keine überraschenden Verlängerungen oder Upgrade-Fallen. Sie kennen den Preis immer im Voraus.',
    description_markdown: `Leistungsstarke Funktionen zu Preisen, die Sinn ergeben. Keine versteckten Gebühren, keine aufgeblähten Tarife. Sie zahlen nur für das, was Sie nutzen. **[Preise ansehen](${lp('/pricing/')})**...`,
    icon: null,
    cardImage: {
      id: 3480,
      imageAlt: 'Geschäftswachstum',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3944,
        name: 'Group 1321320922.png',
        alternativeText: null,
        caption: null,
        width: 1617,
        height: 1410,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320922_c99ac0d65a.png',
            hash: 'large_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'large_Group 1321320922.png',
            path: null,
            size: 315.52,
            width: 1000,
            height: 872,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320922_c99ac0d65a.png',
            hash: 'small_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'small_Group 1321320922.png',
            path: null,
            size: 106.47,
            width: 500,
            height: 436,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320922_c99ac0d65a.png',
            hash: 'medium_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'medium_Group 1321320922.png',
            path: null,
            size: 197.41,
            width: 750,
            height: 654,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320922_c99ac0d65a.png',
            hash: 'thumbnail_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320922.png',
            path: null,
            size: 21.76,
            width: 179,
            height: 156,
          },
        },
        hash: 'Group_1321320922_c99ac0d65a',
        ext: '.png',
        mime: 'image/png',
        size: 189.72,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320922_c99ac0d65a.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:28.999Z',
        updatedAt: '2025-09-05T04:52:28.999Z',
      },
    },
  },
]
const c9_title = [
  {
    id: 3393,
    text: 'So wechseln Sie',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_itemList = [
  {
    id: 2166,
    title: 'Mit KI erstellen',
    description: 'Erstellen Sie komplette Umfragen sofort mit dem KI-Umfrage-Generator von Formester.',
    description_markdown: 'Erstellen Sie komplette Umfragen sofort mit dem KI-Umfrage-Generator von Formester.',
    icon: null,
    cardImage: {
      id: 3482,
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
    id: 2165,
    title: 'Anpassen',
    description: 'Passen Sie Schriften, Farben, Layouts und erweiterte Logik an Ihre Marke an.',
    description_markdown: 'Passen Sie Schriften, Farben, Layouts und erweiterte Logik an Ihre Marke an.',
    icon: null,
    cardImage: {
      id: 3481,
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
    id: 2164,
    title: 'Teilen und einbetten',
    description: 'Veröffentlichen Sie überall: mit Links, Einbettungen oder eigenen Domains.',
    description_markdown: 'Veröffentlichen Sie überall: mit Links, Einbettungen oder eigenen Domains.',
    icon: null,
    cardImage: {
      id: 3483,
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
const c10_title = [
  {
    id: 3396,
    text: 'Starten Sie mit über 500 kostenlosen Vorlagen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c10_button = {
  id: 1102,
  link: lp('/templates/'),
  text: 'Weitere Vorlagen (Englisch)',
  type: 'Primary',
  showArrow: null,
}
const c10_specificTemplate = [
  {
    id: 1783,
    text: 'general-job-application-form-17390',
  },
  {
    id: 1782,
    text: 'customer-feedback-form-31840',
  },
  {
    id: 1784,
    text: 'art-class-registration-form-29336',
  },
]
const c11_heading = [
  {
    id: 3387,
    text: 'Kundenstimmen',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c11_testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Call for Papers, Anmeldungen von Interessenten, Feedback und Umfragen, und einfacher geht es nicht.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'Foto der Vue Conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'Foto der Vue Conference',
        caption: 'Foto der Vue Conference',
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
    comment: 'Ich nutze Formester sehr gern. Es ist aufgeräumt und unkompliziert und macht gut, was es soll.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'TEDx-Logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'TEDx-Logo',
        caption: 'TEDx-Logo',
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
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'Für unseren Lead-Funnel habe ich vorher etwa vier Quiz-Tools ausprobiert, und ehrlich gesagt ist dies das einzige, das ich am Ende nicht gehasst habe. Die KI hat den Großteil der Arbeit erledigt, und die Anpassung funktioniert wirklich.',
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'Logo von Orion',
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
      'Der KI-Formular-Generator von Formester hat verändert, wie schnell wir Formulare erstellen. Der Drag-and-drop-Builder zusammen mit KI-generierten Vorlagen bedeutet, dass ich eine Umfrage in Minuten statt in Stunden aufsetzen kann. Bedingte Logik, Datei-Uploads und nahtlose Integrationen machen das Tool enorm vielseitig, und mit den Anpassungsoptionen passt jedes Formular perfekt zu unserem Branding. Auch das Support-Team ist hervorragend. Es ist das einzige Formular- und Umfrage-Tool, das wir empfehlen.',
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
      'Wir sind seit über dreißig Jahren im Geschäft und waren mit unseren Formularen nie zufrieden, bis wir Formester gefunden haben. Jetzt füllen unsere Kunden Online-Formulare tatsächlich gern aus und senden sie ab. Wenn Sie eine Plattform für Online-Formulare suchen, müssen Sie nicht weitersuchen: Formester ist die beste. Ihre Kunden werden es Ihnen danken!',
    createdAt: '2025-06-29T23:31:21.818Z',
    updatedAt: '2025-10-31T04:02:08.868Z',
    publishedAt: '2025-06-29T23:31:27.535Z',
    companyLogo: {
      id: 3651,
      imageAlt: 'PixelWorks-Logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4093,
        name: 'pixelworks-logo.png',
        alternativeText: 'PixelWorks-Logo',
        caption: 'PixelWorks-Logo',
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
      'Sehr intuitiv, und die Umfragen sehen ohne weiteres Zutun wirklich professionell aus. Am wichtigsten: Ich habe eine individuelle Bewertungsskala angefragt, und sie wurde innerhalb weniger Stunden geliefert. Ein herausragender Support, der eindeutig besser ist als der von Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'Summit-Logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'Summit-Logo',
        caption: 'Summit-Logo',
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
      'Formester ist einfach genug für Menschen ohne Programmierkenntnisse und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist meiner Meinung nach eine der Stärken dieses Produkts. Außerdem steht der Gründer für Fragen und Zweifel zur Verfügung, was nicht alltäglich ist.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'Wato-Coding-Hub-Logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'Wato-Coding-Hub-Logo',
        caption: 'Wato-Coding-Hub-Logo',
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
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester ist eines der besten unterschätzten Umfrage-Tools überhaupt … Es lässt sich extrem gut anpassen … Der Support ist großartig … Ich empfehle es uneingeschränkt jedem, der eine Alternative zu den üblichen Formular-Tools sucht.',
    createdAt: '2025-06-29T23:30:04.374Z',
    updatedAt: '2025-10-31T04:00:30.746Z',
    publishedAt: '2025-06-29T23:30:06.260Z',
    companyLogo: {
      id: 3648,
      imageAlt: 'Eastview-Logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4097,
        name: 'eastview-logo-header-300x120 1.png',
        alternativeText: 'Eastview-Logo',
        caption: 'Eastview-Logo',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Ich nutze Formester für meine Formulare und bin rundum beeindruckt. Die Plattform ist voller Funktionen … Was sie wirklich abhebt, ist der außergewöhnliche Kundenservice (Antworten meist innerhalb von 10 Minuten). Auch die Preise sind sehr fair … Sehr zu empfehlen!',
    createdAt: '2025-06-29T23:29:19.225Z',
    updatedAt: '2025-10-31T04:00:58.697Z',
    publishedAt: '2025-06-29T23:29:21.134Z',
    companyLogo: {
      id: 3649,
      imageAlt: 'BrightPath-Logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4094,
        name: 'brightpath-logo.png',
        alternativeText: 'BrightPath-Logo',
        caption: 'BrightPath-Logo',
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
const c12_title = [
  {
    id: 3388,
    text: 'Workflows automatisieren wie ein Profi!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c13_title = [
  {
    id: 3397,
    text: 'Häufige Fragen',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c13_faqList = [
  {
    id: 1326,
    header: '1. Ist Formester wirklich kostenlos, oder muss ich später zahlen, um meine Daten zu sehen?',
    body: 'Ja, der Free-Tarif von Formester ist wirklich kostenlos. Sie können Umfragen erstellen, teilen und alle Antworten ansehen, ohne zu bezahlen. Es gibt keine versteckten Limits und keine überraschenden Bezahlschranken, die Ihre Daten nach dem Sammeln der Antworten sperren. Sie wechseln nur dann in einen höheren Tarif, wenn Sie erweiterte Funktionen nutzen möchten, nie, um Grundfunktionen freizuschalten.',
    body_markdown:
      'Ja, der Free-Tarif von Formester ist wirklich kostenlos. Sie können Umfragen erstellen, teilen und alle Antworten ansehen, ohne zu bezahlen. Es gibt keine versteckten Limits und keine überraschenden Bezahlschranken, die Ihre Daten nach dem Sammeln der Antworten sperren. Sie wechseln nur dann in einen höheren Tarif, wenn Sie erweiterte Funktionen nutzen möchten, nie, um Grundfunktionen freizuschalten.',
    list: [],
  },
  {
    id: 1323,
    header: '2. Wie unterscheiden sich die Preise von Formester von denen von SurveyMonkey?',
    body: 'Formester setzt auf transparente Pauschalpreise. Sie wissen genau, was Sie jeden Monat zahlen, und jeder Tarif zeigt klar, was enthalten ist. Es gibt keine automatischen Verlängerungen ohne Erinnerung, keine erzwungenen Upgrades und keine unerwarteten Abbuchungen. Sie bekommen genau das, was Sie sehen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1327,
    header: '3. Verliere ich den Zugriff auf meine Umfragedaten, wenn ich kündige oder meinen Tarif herunterstufe?',
    body: 'Nein. Sie behalten immer Zugriff auf Ihre vorhandenen Daten, auch wenn Sie in einen niedrigeren Tarif wechseln oder Ihr Abo kündigen. Formester sperrt oder löscht Ihre Antworten nie. Sie können jederzeit alles exportieren.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1325,
    header: '4. Begrenzt Formester im Free-Tarif die Zahl der Antworten oder Fragen?',
    body: 'Nein. Anders als SurveyMonkey, wo sich nur wenige Antworten einsehen lassen, können Sie bei Formester im Free-Tarif unbegrenzt viele Antworten sammeln und ansehen. Sie haben Ihre Ergebnisse jederzeit vollständig im Blick.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1324,
    header: '5. Wie zuverlässig ist der Kundensupport von Formester?',
    body: 'Formester bietet direkten Support durch Menschen per Chat und E-Mail. Unsere durchschnittliche Antwortzeit liegt bei wenigen Stunden, und wir helfen Nutzern in jedem Tarif, nicht nur Premium-Kunden. Sie bekommen immer schnelle, umsetzbare Hilfe.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1328,
    header: '6. Was ist, wenn ich erweiterte Umfragelogik oder Analysen brauche?',
    body: 'Im Free-Tarif blenden Sie Fragen je nach einer früheren Antwort ein oder aus. UND/ODER-Regeln, das Überspringen von Seiten und Verzweigungen sind ab dem Personal-Tarif enthalten, für 12 $ im Monat bei jährlicher Abrechnung. Jeder Tarif, auch Free, enthält Formular-Analysen, Abbruch-Analysen und den CSV-Export Ihrer Antworten.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1329,
    header: '7. Erhalte ich Erinnerungen vor Verlängerungen oder Tarifänderungen?',
    body: 'Ja. Formester schickt Ihnen vor jeder Verlängerung eine klare Erinnerung. Sie können Ihren Tarif jederzeit in Ihrem Dashboard ändern, pausieren oder herunterstufen. Es gibt keine überraschenden Verlängerungen und keine versteckten Verlängerungsklauseln.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1331,
    header: '8. Was macht Formester für Teams und Organisationen besser?',
    body: 'Formester unterstützt die Zusammenarbeit in Echtzeit, sodass Teams Umfragen gemeinsam erstellen, prüfen und auswerten können. Sie verwalten Berechtigungen, teilen den Zugriff und bearbeiten Umfragen gemeinsam, ohne mehrere Konten jonglieren zu müssen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1330,
    header: '9. Bietet Formester eine Rückerstattung, wenn ich den falschen Tarif gewählt habe?',
    body: 'Ja. Wenn Sie versehentlich den falschen Tarif gewählt haben oder nicht zufrieden sind, kann unser Support eine faire Rückerstattung veranlassen. Wir setzen auf ehrliche Preise und transparente Abrechnung.',
    body_markdown: null,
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

useHead({
  title: TITLE,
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
      content: '2025-10-13T06:11:11.881Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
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
      content: PAGE_URL,
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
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
      content: TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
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
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'SurveyMonkey Alternative, SurveyMonkey Alternative kostenlos, Alternative zu SurveyMonkey, SurveyMonkey kostenlos, Umfrage erstellen',
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/surveymonkey-alternative.css"></style>
