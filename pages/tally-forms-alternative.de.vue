<template>
  <div>
    <HeroTabShowcase
      description="Eine starke Tally Alternative mit umfassender Anpassung, leistungsfähiger Logik und müheloser Skalierung für jedes Unternehmen."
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

    <section v-for="tbl in compareTables" :id="tbl.id" :key="tbl.id" class="tfa-compare page-component-item">
      <div class="tfa-compare__inner">
        <SectionHeader :eyebrow="tbl.eyebrow" :title="tbl.title" :description="tbl.description" />
        <table class="tfa-table">
          <thead>
            <tr>
              <th scope="col"><span class="tfa-sr">Funktion</span></th>
              <th v-for="col in tbl.cols" :key="col.label" scope="col" :class="{ 'tfa-us': col.us }">
                {{ col.label }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in tbl.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td v-for="(col, i) in tbl.cols" :key="col.label" :data-label="col.label" :class="{ 'tfa-us': col.us }">
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <SimpleStepsCreate :title="c7_title" :itemList="c7_itemList" class="page-component-item" />

    <MostUsedFeatures :itemList="c8_itemList" :heading="c8_heading" class="page-component-item" />

    <TestimonialsV2
      description="Das sagen unsere Kunden über ihre Erfahrungen mit Formester."
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      version="home"
      :heading="c9_heading"
      :testimonials="c9_testimonials"
      class="page-component-item"
    />

    <FaqSection :title="c10_title" :faqList="c10_faqList" class="page-component-item" />

    <Trustbadges :title="c11_title" :badges="c11_badges" class="page-component-item" />

    <CallToActionSection :ctaValue="c12_ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.de'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroTabShowcase from '@/components/home/HeroTabShowcase/HeroTabShowcase.vue'
import MostUsedFeatures from '@/components/home/MostUsedFeatures.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import SimpleStepsCreate from '@/components/features/SimpleStepsCreate.vue'
import StandoutFeatureDetail from '@/components/features/StandoutFeatureDetail.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_title = [
  {
    id: 2508,
    text: 'Formester, die kostenlose Tally Alternative für Formulare ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = [
  {
    id: 1091,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: null,
  },
]
const c0_clickTriggers = []
const c0_tabCardContent = [
  {
    id: 72,
    navTitle: 'KI-Formular-Builder',
    title: 'Formulare in Sekunden erstellen',
    image: {
      id: 2899,
      imageAlt: 'Screenshot des KI-Formular-Builders von Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3982,
        name: '1.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '1_59b374ccda',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1300.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_59b374ccda.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:14:58.813Z',
        updatedAt: '2025-09-18T13:14:58.813Z',
      },
    },
    feature: [
      {
        id: 86,
        featureTitle: 'Erstellen und bearbeiten Sie Formulare mit KI in Sekunden, ganz ohne Handarbeit.',
        icon: {
          id: 2909,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 81,
        featureTitle: 'Erzeugen Sie Quizze, Umfragen und Lead-Formulare automatisch.',
        icon: {
          id: 2910,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 87,
        featureTitle: 'Sparen Sie Stunden gegenüber dem manuellen Erstellen von Formularen.',
        icon: {
          id: 2911,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
  {
    id: 73,
    navTitle: 'Mehrsprachigkeit',
    title: 'Jedes Detail anpassen',
    image: {
      id: 2900,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3983,
        name: '2.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '2_9858e4a848',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1285.31,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_9858e4a848.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:15:18.791Z',
        updatedAt: '2025-09-18T13:15:18.791Z',
      },
    },
    feature: [
      {
        id: 79,
        featureTitle: 'Nutzen Sie vollständig anpassbare Vorlagen für jeden Zweck.',
        icon: {
          id: 2903,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 85,
        featureTitle: 'Passen Sie Felder, Layouts und Branding an Ihren Stil an.',
        icon: {
          id: 2904,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 83,
        featureTitle: 'Steuern Sie Schriften, Farben und Logos für einen professionellen Auftritt.',
        icon: {
          id: 2905,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
  {
    id: 71,
    navTitle: 'PDF- und Datei-Uploads',
    title: 'Zeit sparen mit fertigen Vorlagen',
    image: {
      id: 2901,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4000,
        name: 'CustomPDFs.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Custom_PD_Fs_540a7f8924',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 5222.94,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Custom_PD_Fs_540a7f8924.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:49.468Z',
        updatedAt: '2025-09-19T02:23:49.468Z',
      },
    },
    feature: [
      {
        id: 82,
        featureTitle: 'Nutzen Sie kostenlose, sofort einsetzbare Vorlagen für jeden Bedarf.',
        icon: {
          id: 2906,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 84,
        featureTitle: 'Starten Sie Umfragen, Quizze oder Formulare in wenigen Minuten.',
        icon: {
          id: 2907,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 80,
        featureTitle: 'Sie müssen bei gängigen Anwendungsfällen nicht bei null anfangen.',
        icon: {
          id: 2908,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
  {
    id: 74,
    navTitle: 'Zusammenarbeit im Team',
    title: 'Effizient sammeln und verwalten',
    image: {
      id: 2902,
      imageAlt: 'Effizient sammeln und verwalten',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3998,
        name: 'Collaboration.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Collaboration_c73d6f0d4c',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3004.76,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Collaboration_c73d6f0d4c.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:23.032Z',
        updatedAt: '2025-09-19T02:23:23.032Z',
      },
    },
    feature: [
      {
        id: 88,
        featureTitle: 'Verfolgen Sie Antworten in Echtzeit und verhindern Sie Spam.',
        icon: {
          id: 2912,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 89,
        featureTitle: 'Senden Sie automatische Benachrichtigungen an sich selbst und an Befragte.',
        icon: {
          id: 2913,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 90,
        featureTitle: 'Erfassen Sie jede Einreichung und behalten Sie mühelos den Überblick.',
        icon: {
          id: 2914,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'check icon',
            caption: 'check icon',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
]
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 2477,
    text: `Schließen Sie sich über ${USER_COUNT} zufriedenen Nutzern an`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 2859,
    text: 'Warum eine Tally Alternative suchen?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1265,
    header: 'E-Mails an Befragte im Free-Tarif',
    body: 'Der Free-Tarif von Tally enthält unbegrenzt viele Formulare und Einreichungen, aber E-Mails an Befragte und Abbruch-Analysen gibt es erst mit Tally Pro für 24 $/Monat. Beides gehört zum Free-Tarif von Formester.',
    body_markdown:
      'Der Free-Tarif von Tally enthält unbegrenzt viele Formulare und Einreichungen, aber E-Mails an Befragte und Abbruch-Analysen gibt es erst mit Tally Pro für 24 $/Monat. Beides gehört zum Free-Tarif von Formester.',
    list: [],
  },
  {
    id: 1295,
    header: 'Eingeschränkte erweiterte Anpassung',
    body: 'Design, Branding, eigenes CSS und Domain-Optionen sind bei Tally eingeschränkt. Mit Formester steuern Sie Aussehen und Wirkung Ihrer Formulare vollständig und erstellen ausgefeilte Formulare im Stil Ihrer Marke.',
    body_markdown:
      'Design, Branding, eigenes CSS und Domain-Optionen sind bei Tally eingeschränkt. Mit Formester steuern Sie Aussehen und Wirkung Ihrer Formulare vollständig und erstellen ausgefeilte Formulare im Stil Ihrer Marke.',
    list: [],
  },
  {
    id: 1296,
    header: 'PDFs aus Ihren Einreichungen',
    body: 'Formester Business macht aus jeder Einreichung ein PDF in Ihrem eigenen Layout, etwa einen ausgefüllten Vertrag oder eine Aufnahmezusammenfassung. Es kostet 45 $/Monat bei jährlicher Abrechnung.',
    body_markdown:
      'Formester Business macht aus jeder Einreichung ein PDF in Ihrem eigenen Layout, etwa einen ausgefüllten Vertrag oder eine Aufnahmezusammenfassung. Es kostet 45 $/Monat bei jährlicher Abrechnung.',
    list: [],
  },
  {
    id: 1297,
    header: 'Günstiger für häufige Upgrades',
    body: 'Branding entfernen und GA4-Tracking hinzufügen kostet bei Formester Personal 12 $/Monat und bei Tally Pro 24 $/Monat, jeweils bei jährlicher Abrechnung. Formester Personal prüft außerdem die E-Mail-Adressen der Befragten, was Tally dem Tarif Business für 74 $/Monat vorbehält.',
    body_markdown:
      'Branding entfernen und GA4-Tracking hinzufügen kostet bei Formester Personal 12 $/Monat und bei Tally Pro 24 $/Monat, jeweils bei jährlicher Abrechnung. Formester Personal prüft außerdem die E-Mail-Adressen der Befragten, was Tally dem Tarif Business für 74 $/Monat vorbehält.',
    list: [],
  },
  {
    id: 1298,
    header: 'Datenerfassung und Auswertung',
    body: 'Tally bietet grundlegende Berichte, Formester dagegen erweiterte Analysen, Einblicke in Echtzeit und Datenvisualisierung. So verstehen Sie die Antworten genauer und treffen fundierte Entscheidungen.',
    body_markdown:
      'Tally bietet grundlegende Berichte, Formester dagegen erweiterte Analysen, Einblicke in Echtzeit und Datenvisualisierung. So verstehen Sie die Antworten genauer und treffen fundierte Entscheidungen.',
    list: [],
  },
]
const c4_title = [
  {
    id: 1608,
    text: 'Was ist der Unterschied?',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c4_itemList = [
  {
    id: 1963,
    title: 'Formester ',
    description:
      'Formester ist ein KI-gestützter Formular-Builder mit erweiterten Funktionen wie bedingter Logik, Datei-Uploads und mehrseitigen Formularen. Sie verwalten Ihr ganzes Team ganz einfach. Es ist die ideale Tally Alternative für Unternehmen, die Formulare ernst nehmen.',
    description_markdown:
      'Formester ist ein KI-gestützter Formular-Builder mit erweiterten Funktionen wie bedingter Logik, Datei-Uploads und mehrseitigen Formularen. Sie verwalten Ihr ganzes Team ganz einfach. Es ist die ideale Tally Alternative für Unternehmen, die Formulare ernst nehmen.',
    icon: null,
    cardImage: {
      id: 2502,
      imageAlt: 'Screenshot des Formester-Formular-Builders',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Landing_Page_d9ed9426b5.svg',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 1962,
    title: 'Tally.so',
    description:
      'Tally ist ein Formular-Builder mit unbegrenzt vielen Formularen und Einreichungen im Free-Tarif. Für das Entfernen des Brandings, eigene Domains, Teammitglieder und Teileinreichungen brauchen Sie Tally Pro für 24 $/Monat bei jährlicher Abrechnung.',
    description_markdown:
      'Tally ist ein Formular-Builder mit unbegrenzt vielen Formularen und Einreichungen im Free-Tarif. Für das Entfernen des Brandings, eigene Domains, Teammitglieder und Teileinreichungen brauchen Sie Tally Pro für 24 $/Monat bei jährlicher Abrechnung.',
    icon: null,
    cardImage: {
      id: 2503,
      imageAlt: 'Screenshot des Formular-Builders von tally.so',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3947,
        name: 'a screenshot of tally.so form builder.png',
        alternativeText: 'Screenshot des Formular-Builders von tally.so',
        caption: 'Screenshot des Formular-Builders von tally.so',
        width: 1710,
        height: 1413,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_image_5_8fe5c74382.png',
            hash: 'large_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'large_image 5.png',
            path: null,
            size: 215.89,
            width: 1000,
            height: 826,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_image_5_8fe5c74382.png',
            hash: 'small_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'small_image 5.png',
            path: null,
            size: 67.21,
            width: 500,
            height: 413,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_image_5_8fe5c74382.png',
            hash: 'medium_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'medium_image 5.png',
            path: null,
            size: 134.83,
            width: 750,
            height: 620,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_image_5_8fe5c74382.png',
            hash: 'thumbnail_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'thumbnail_image 5.png',
            path: null,
            size: 14.49,
            width: 189,
            height: 156,
          },
        },
        hash: 'image_5_8fe5c74382',
        ext: '.png',
        mime: 'image/png',
        size: 168.21,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/image_5_8fe5c74382.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-08T03:30:32.972Z',
        updatedAt: '2025-09-08T03:30:42.971Z',
      },
    },
  },
]
// Comparison tables, same figures as the English page.
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Free-Tarife',
    title: [
      { text: 'Free-Tarif ', highlight: false },
      { text: 'im Vergleich', highlight: true },
    ],
    description: '',
    cols: [{ label: 'Formester Free', us: true }, { label: 'Tally Free' }],
    rows: [
      { label: 'Formulare', values: ['Unbegrenzt', 'Unbegrenzt'] },
      { label: 'Antworten', values: ['Unbegrenzt', 'Unbegrenzt'] },
      { label: 'Formulare mit KI erstellen', values: ['Enthalten, 2 Formulare pro Tag', 'Enthalten'] },
      { label: 'Bedingte Logik', values: ['Fragen ein- oder ausblenden', 'Enthalten'] },
      { label: 'Unterschriften', values: ['Enthalten', 'Enthalten'] },
      { label: 'Zahlungen', values: ['Stripe, PayPal und Authorize.Net', 'Stripe'] },
      { label: 'Datei-Uploads', values: ['100 MB Speicher insgesamt', 'Bis zu 10 MB pro Datei'] },
      { label: 'Formular bei Antwortlimit oder Datum schließen', values: ['Enthalten', 'Enthalten'] },
      { label: 'E-Mails an Befragte', values: ['Enthalten', 'Tarif Pro, 24 $/Monat'] },
      { label: 'Abbruch-Analysen', values: ['Enthalten', 'Tarif Pro, 24 $/Monat'] },
      { label: 'Google Sheets', values: ['1 verbundene Tabelle', 'Enthalten'] },
      { label: 'Webhooks', values: ['1 Webhook', 'Enthalten'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Kostenpflichtige Funktionen',
    title: [
      { text: 'Und wie sieht es bei den ', highlight: false },
      { text: 'erweiterten Funktionen aus?', highlight: true },
    ],
    description: 'Preise in US-Dollar pro Monat, jährliche Abrechnung.',
    cols: [{ label: 'Formester', us: true }, { label: 'Tally' }],
    rows: [
      {
        label: 'Kostenpflichtige Tarife',
        values: [
          'Personal 12 $ (13 $ bei monatlicher Zahlung), Business 45 $ (49 $ bei monatlicher Zahlung)',
          'Pro 24 $ (29 $ bei monatlicher Zahlung), Business 74 $ (89 $ bei monatlicher Zahlung)',
        ],
      },
      { label: 'Branding entfernen', values: ['Personal, 12 $/Monat', 'Pro, 24 $/Monat'] },
      {
        label: 'Analyse-Tracking',
        values: ['Personal, 12 $/Monat (GA4 und Google Tag Manager)', 'Pro, 24 $/Monat (GA4 und Meta Pixel)'],
      },
      { label: 'E-Mail-Prüfung der Befragten', values: ['Personal, 12 $/Monat', 'Business, 74 $/Monat'] },
      { label: 'Eigene Domain', values: ['Business, 45 $/Monat', 'Pro, 24 $/Monat'] },
      { label: 'Teammitglieder', values: ['25 im Tarif Business, 45 $/Monat', 'Unbegrenzt im Tarif Pro, 24 $/Monat'] },
      { label: 'Teileinreichungen', values: ['Business, 45 $/Monat', 'Pro, 24 $/Monat'] },
      {
        label: 'Größere Datei-Uploads',
        values: [
          '1 GB im Tarif Personal, 50 GB im Tarif Business',
          'Keine Größenbeschränkung pro Datei im Tarif Pro, 24 $/Monat',
        ],
      },
      {
        label: 'PDF zu jeder Einreichung',
        values: ['Eigenes PDF in Ihrem Layout, Business, 45 $/Monat', 'PDF-Export im Layout des Formulars, Free'],
      },
      { label: 'API-Zugriff', values: ['Business, 45 $/Monat', 'Free'] },
    ],
  },
]
const c7_title = [
  {
    id: 2506,
    text: 'So wechseln Sie',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_itemList = [
  {
    id: 2080,
    title: 'Erstellen oder importieren',
    description:
      'Mit Formester starten Sie schneller als mit Tally. Erstellen Sie Formulare mit KI in Sekunden oder importieren Sie Ihre bestehenden Google Forms ganz unkompliziert.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 2888,
      imageAlt: "a screenshot of Formester's form builder",
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_105_5b6d5586e0.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2081,
    title: 'Felder anpassen',
    description:
      'Anders als bei Tally haben Sie bei Formester die volle Kontrolle. Ziehen Sie Felder per Drag-and-drop, fügen Sie Logik hinzu, passen Sie Layouts an und nutzen Sie Ihr Branding, damit die Formulare ganz Ihre eigenen werden.',
    description_markdown:
      'Anders als bei Tally haben Sie bei Formester die volle Kontrolle. Ziehen Sie Felder per Drag-and-drop, fügen Sie Logik hinzu, passen Sie Layouts an und nutzen Sie Ihr Branding, damit die Formulare ganz Ihre eigenen werden.',
    icon: null,
    cardImage: {
      id: 2889,
      imageAlt: "a screenshot of Formester's form builder",
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_103_fbf4745295.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2082,
    title: 'Einreichungen sammeln',
    description:
      'Teilen Sie Ihre Formulare und sammeln Sie Antworten in Echtzeit. Nutzen Sie erweiterte Analysen, sehen Sie, wo Nutzer abbrechen, und senden Sie automatische Benachrichtigungen.',
    description_markdown:
      'Teilen Sie Ihre Formulare und sammeln Sie Antworten in Echtzeit. Nutzen Sie erweiterte Analysen, sehen Sie, wo Nutzer abbrechen, und senden Sie automatische Benachrichtigungen.',
    icon: null,
    cardImage: {
      id: 2890,
      imageAlt: "a screenshot of Formester's form builder",
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_104_2494059987.png',
      width: null,
      height: null,
      image: null,
    },
  },
]
const c8_itemList = [
  {
    id: 2089,
    title: 'Eigenes Branding',
    description:
      'Jedes Formular soll nach Ihnen aussehen. Passen Sie Logos, Farben, Schriften und Layouts an, damit Ihre Formulare perfekt zu Ihrer Marke passen.',
    description_markdown: null,
    icon: {
      id: 2894,
      imageAlt: 'Stift-Symbol',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/pen_aab0275ee2.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2897,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_03e1f049a6.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2090,
    title: 'Intelligenter Spam-Schutz',
    description:
      'Halten Sie Ihre Einreichungen sauber. Formester blockt Spam mit KI und schützt Ihre Formulare ohne zusätzliche Einrichtung.',
    description_markdown: null,
    icon: {
      id: 2891,
      imageAlt: 'Formular-Symbol',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/form_29962eaefb.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2898,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_fd98de152d.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2088,
    title: 'Automatische Benachrichtigungen',
    description:
      'Bleiben Sie auf dem Laufenden. Senden Sie mit bedingten und automatischen Benachrichtigungen zu jeder Einreichung eigene E-Mails an sich selbst und an Befragte.',
    description_markdown: null,
    icon: {
      id: 2893,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_6dcfe8a588.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2896,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_decaab2d39.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2087,
    title: 'Erweiterte Analysen',
    description:
      'Sehen Sie, was funktioniert. Verfolgen Sie Abbruchstellen, Nutzerverhalten und die Leistung einzelner Felder, um Ihre Formulare zu optimieren. Diese Einblicke gibt es in den Free-Tarifen von Tally nicht.',
    description_markdown:
      'Sehen Sie, was funktioniert. Verfolgen Sie Abbruchstellen, Nutzerverhalten und die Leistung einzelner Felder, um Ihre Formulare zu optimieren. Diese Einblicke gibt es in den Free-Tarifen von Tally nicht.',
    icon: {
      id: 2892,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/analytics_49e5ccdd6d.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2895,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4_fa90be04fa.png',
      width: null,
      height: null,
      image: null,
    },
  },
]
const c8_heading = [
  {
    id: 2507,
    text: 'Warum Formester?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_heading = [
  {
    id: 1598,
    text: 'Kundenstimmen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'Ich habe vorher rund vier Quiz-Tools für unseren Lead-Funnel ausprobiert, und ehrlich gesagt ist das das einzige, das mich nicht genervt hat. Die KI hat das meiste erledigt, und die Anpassung funktioniert wirklich.',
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
      'Der KI-Formular-Generator von Formester hat verändert, wie schnell wir Formulare erstellen. Dank Drag-and-drop-Builder und KI-generierten Vorlagen habe ich eine Umfrage in Minuten statt Stunden startklar. Bedingte Logik, Datei-Uploads und nahtlose Integrationen machen das Tool enorm vielseitig, und mit den Anpassungsoptionen passt jedes Formular perfekt zu unserem Branding. Auch das Support-Team ist hervorragend. Es ist das einzige Formular- und Umfrage-Tool, das wir empfehlen.',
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
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'Ich nutze Formester sehr gern. Es ist übersichtlich und geradlinig und macht gut, wofür es gedacht ist.',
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
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Sehr intuitiv, und die Umfragen sehen schon ohne Anpassung richtig professionell aus. Am wichtigsten: Ich habe eine eigene Bewertungsskala angefragt, und sie war innerhalb weniger Stunden da. Ein hervorragender Support, der eindeutig besser ist als der von Jotform.',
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
]
const c10_title = [
  {
    id: 1609,
    text: 'FAQs',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c10_faqList = [
  {
    id: 1146,
    header: 'Warum ist Formester eine bessere Alternative zu Tally.so?',
    body: 'Formester ist das richtige Tool für Unternehmen, die erweiterte Funktionen brauchen. Es bietet bedingte Logik, Datei-Upload und volle Kontrolle über die Formularerstellung und die Einreichungen.',
    body_markdown:
      'Formester ist das richtige Tool für Unternehmen, die erweiterte Funktionen brauchen. Es bietet bedingte Logik, Datei-Upload und volle Kontrolle über die Formularerstellung und die Einreichungen.',
    list: [],
  },
  {
    id: 1147,
    header: 'Kann ich von Tally zu Formester wechseln?',
    body: 'Ja. Sie können Ihre Formulare mit unserem Drag-and-drop-Builder und den intelligenten Formularfeldern einfach neu erstellen. Für den Start reicht der Free-Tarif.',
    body_markdown:
      'Ja. Sie können Ihre Formulare mit unserem Drag-and-drop-Builder und den intelligenten Formularfeldern einfach neu erstellen. Für den Start reicht der Free-Tarif.',
    list: [],
  },
  {
    id: 1145,
    header: 'Eignet sich Formester für Unternehmen mit Teams?',
    body: 'Auf jeden Fall. Auf unserer Plattform steuern Teams Zugriffe, Einreichungen und Zusammenarbeit vollständig selbst. Das unterscheidet uns von vielen einfachen Online-Formular-Buildern.',
    body_markdown:
      'Auf jeden Fall. Auf unserer Plattform steuern Teams Zugriffe, Einreichungen und Zusammenarbeit vollständig selbst. Das unterscheidet uns von vielen einfachen Online-Formular-Buildern.',
    list: [],
  },
  {
    id: 1148,
    header: 'Brauche ich technische Kenntnisse für Formester?',
    body: 'Nein. Formulare mit Formester zu erstellen ist einfach: mit Drag-and-drop-Tools, KI-Funktionen und Support in Echtzeit an Ihrer Seite.',
    body_markdown:
      'Nein. Formulare mit Formester zu erstellen ist einfach: mit Drag-and-drop-Tools, KI-Funktionen und Support in Echtzeit an Ihrer Seite.',
    list: [],
  },
]
const c11_title = [
  {
    id: 1599,
    text: 'Genutzt von über',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 1600,
    text: ` ${USER_COUNT} `,
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 1601,
    text: 'Nutzern weltweit',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c11_badges = []
const c12_ctaValue = {
  id: 67,
  description:
    'Erhalten Sie Zugriff auf erweiterte KI, unbegrenzte Formulare und mehr. Details finden Sie unter Preise.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'de',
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

const TITLE = 'Tally Alternative: Formester, kostenlos und mit KI'
const DESCRIPTION =
  'Auf der Suche nach einer Tally Alternative? Formester ist der KI-Formular-Builder mit bedingter Logik, Datei-Upload und Free-Tarif für bessere Formulare.'
const PAGE_URL = 'https://formester.com/de/tally-alternative/'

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
      content: '2025-09-24T02:24:41.267Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: TITLE,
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
      content: [
        'tally alternative',
        'tally alternative deutsch',
        'tally.so alternative',
        'alternative zu tally',
        'tally formulare',
        'tally formular builder',
      ],
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/tally-forms-alternative.css"></style>
