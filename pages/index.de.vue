<template>
  <div>
    <HeroV2
      fullHeight
      description="Erstellen Sie einfache Formulare oder automatisieren Sie mehrstufige Workflows für Anfragen, Freigaben, Zahlungen und Dokumente. Kostenlos und ohne Code."
      trustText="Unbegrenzte Antworten · Persönlicher Support, wenn Sie ihn brauchen"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      :title="heroTitle"
      :buttons="signupButtons"
      class="page-component-item"
    />

    <FeatureShowcase class="page-component-item" />

    <TrustSeals
      label="Im Einsatz bei führenden Unternehmen"
      :heading="`Über ${USER_COUNT} Unternehmen arbeiten mit Formester`"
      description="Teams erfassen mit Formester Daten, erstellen Dokumente und automatisieren die nächsten Arbeitsschritte."
      showTrustBadges
      compact
      style="background-color: #fbfcfe"
      class="page-component-item"
    />

    <AiFormBuilderMotionSection class="page-component-item" />

    <CardCarousel
      badge="Für jedes Team"
      heading="Ein Formular-Tool für alle Workflows."
      description="Erfahren Sie, wie Ihr Unternehmen mit Formester effizient wächst und skaliert."
      :usecases="usecases"
      class="page-component-item"
    />

    <IntegrationsShowcase title="Passt zu Ihren bestehenden Tools." class="page-component-item" />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <FaqSection :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="In einer Minute startklar"
      heading="Ihr Formular steht, bevor der Kaffee kalt ist."
      description="Unbegrenzte Formulare und Antworten in jedem Tarif, mit persönlichem Support, wenn Sie ihn brauchen."
      :trustText="`Über ${USER_COUNT} Unternehmen · Unbegrenzte Antworten · Live-Support`"
      :buttons="signupButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
// German home page (FMST-2786), translated from pages/index.vue. When the
// English page changes, `node scripts/check-translations.mjs` lists this page.
import CardCarousel from '@/components/v2/CardCarousel.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/v2/FeatureShowcase.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import AiFormBuilderMotionSection from '@/components/v2/AiFormBuilderMotionSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import { USER_COUNT } from '@/constants/userCount.de'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const PAGE_URL = 'https://formester.com/de/'
const TITLE = 'Online-Formulare kostenlos erstellen | Formester'
const DESCRIPTION =
  'Erstellen Sie kostenlos Online-Formulare mit KI. Sammeln Sie unbegrenzt Antworten und automatisieren Sie Anfragen, Freigaben, Zahlungen und die PDF-Erstellung.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const m = useMessages()

const heroTitle = [
  { id: 1, text: 'Online-Formulare erstellen ', highlight: false },
  { id: 2, text: 'für jeden Geschäftsprozess', highlight: true },
]

const signupButtons = [
  { id: 1, link: m.value.links.signup, text: 'Kostenloses Formular erstellen', type: 'Primary', showArrow: true },
]

const usecases = [
  {
    id: 13,
    category: 'Personalwesen',
    description:
      'Sammeln Sie Unterlagen ein, bereiten Sie die Gehaltsabrechnung vor und automatisieren Sie Willkommensumfragen, auch über mehrere Abteilungen hinweg.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#CA8A04"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF9C3',
  },
  {
    id: 15,
    category: 'Marketing',
    description:
      'Gewinnen Sie Leads, nehmen Sie Anmeldungen für Veranstaltungen entgegen und messen Sie mit Umfragen die Kundenzufriedenheit.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#D97706"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF3C7',
  },
  {
    id: 18,
    category: 'Bildung',
    description:
      'Erstellen Sie Quizze, Umfragen und Feedbackformulare für Lernende und Teams, ganz einfach per Drag-and-Drop.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#16A34A"><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 12v5c3.33 2 8.67 2 12 0v-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#DCFCE7',
  },
  {
    id: 14,
    category: 'IT & Betrieb',
    description: 'Vereinfachen Sie die Abläufe für interne Tickets, Fehlerverfolgung und Geräteanfragen.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#7C3AED"><rect x="2" y="3" width="20" height="5" rx="1" stroke="currentColor" stroke-width="1.8"/><rect x="2" y="11" width="20" height="5" rx="1" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="5.5" r="1" fill="currentColor"/><circle cx="6" cy="13.5" r="1" fill="currentColor"/></svg>',
    iconBg: '#EDE9FE',
  },
  {
    id: 16,
    category: 'Gesundheitswesen',
    description: 'Erfassen Sie Aufnahmebögen, Einwilligungen und Terminanfragen von Patienten sicher.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#0D9488"><path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#CCFBF1',
  },
  {
    id: 17,
    category: 'Immobilien',
    description: 'Verwalten Sie Mietbewerbungen, den Einzug neuer Mieter und Zustandsberichte an einem Ort.',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="color:#B45309"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    iconBg: '#FEF3C7',
  },
]

const testimonialsHeading = [{ id: 1, text: 'Das sagen unsere Kunden über Formester', highlight: false }]

// Translated from the English reviews on pages/index.vue; the section says so.
// Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    comment:
      'Ich habe lange nach einem Tool gesucht, mit dem ich Newsletter und Umfragen an meine Kontakte senden kann. Ich habe sehr viele Programme ausprobiert. Bei vielen war die Bedienung kompliziert, und es hat lange gedauert, bis ich mich zurechtgefunden habe. Formester war dagegen super einfach einzurichten, und die Bedienung ist völlig unkompliziert! Ich kann es nur empfehlen!',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist für mich eine der großen Stärken des Produkts. Außerdem beantwortet der Gründer selbst Fragen und klärt Unklarheiten. Das erlebt man nicht alle Tage.',
  },
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment:
      'Ich arbeite sehr gern mit Formester. Es ist übersichtlich und unkompliziert und macht genau das, was es soll, und zwar gut.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Ich ziehe gerade meine Formulare von Paperform um, das ich über 4 Jahre genutzt habe. Bisher bin ich begeistert! Die eingebetteten Formulare und Pop-ups von Paperform auf meinen Websites und denen meines Mannes habe ich schon durch Formester-Formulare ersetzt.',
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Beitragseinreichungen, die Erfassung von Leads, Feedback und Umfragen. Einfacher geht es nicht.',
  },
  {
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    comment:
      'Mit dem KI-Formular-Generator von Formester erstellen wir Formulare viel schneller. Dank Drag-and-Drop-Editor und KI-Vorlagen erstelle ich Umfragen und Abstimmungen in Minuten statt Stunden. Bedingte Logik, Datei-Uploads und Integrationen machen Formester sehr vielseitig, und mit den Anpassungsoptionen passt jedes Formular genau zu unserem Branding. Auch das Support-Team ist hervorragend. Es ist das einzige Formular- und Umfragetool, das wir empfehlen.',
  },
  {
    id: 38,
    name: 'Bob',
    position: 'Senior Web Developer',
    comment:
      'Wir sind seit über dreißig Jahren im Geschäft und waren mit unseren Formularen nie zufrieden, bis wir Formester gefunden haben. Jetzt füllen unsere Kunden Online-Formulare sogar gern aus und senden sie ab. Wenn Sie eine Plattform für Online-Formulare suchen, müssen Sie nicht weitersuchen: Formester ist die beste. Ihre Kunden werden es Ihnen danken!',
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'Wir haben vorher etwa 4 Quiz-Tools für unseren Lead-Funnel ausprobiert, und ehrlich gesagt ist das hier das einzige, das mich am Ende nicht genervt hat. Die KI hat den Großteil der Arbeit erledigt, und die Anpassungen funktionieren wirklich.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Sehr intuitiv, und die Umfragen sehen direkt richtig professionell aus. Vor allem: Ich habe mir eine eigene Bewertungsskala gewünscht, und sie war innerhalb weniger Stunden fertig. Ein hervorragender Support, eindeutig besser als bei Jotform.',
  },
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    comment:
      'Ich erstelle alle meine Formulare mit Formester und bin rundum begeistert. Die Plattform hat sehr viele Funktionen. Was Formester von anderen Anbietern abhebt, ist der hervorragende Kundenservice (Antworten meist innerhalb von 10 Minuten). Auch die Preise sind sehr fair. Klare Empfehlung!',
  },
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    comment:
      'Formester ist eines der besten und am meisten unterschätzten Umfragetools. Es lässt sich extrem gut anpassen, und der Support ist großartig. Ich empfehle es allen, die eine Alternative zu den üblichen Formular-Tools suchen.',
  },
]

const faqList = [
  {
    id: 1,
    header: 'Was ist ein Online-Formular-Generator?',
    body: 'Mit einem Online-Formular-Generator erstellen Sie Formulare im Browser, ohne zu programmieren. Formester nutzt dafür KI: Sie erstellen Formulare, Umfragen, Quizze und Workflows, sammeln Antworten, automatisieren Aufgaben und verbinden Ihre Formulare mit den Tools, die Sie schon nutzen.',
  },
  {
    id: 2,
    header: 'Ist Formester kostenlos?',
    body: 'Ja. Im kostenlosen Tarif erstellen und teilen Sie Formulare mit allen wichtigen Funktionen. Für mehr Automatisierung, Integrationen und höhere Limits können Sie jederzeit upgraden.',
  },
  {
    id: 3,
    header: 'Was unterscheidet Formester von Google Forms oder Typeform?',
    body: 'Formester kann mehr als einfache Formular-Tools wie Google Forms und Typeform. Sie bekommen KI-gestützte Formularerstellung, bedingte Logik, Zahlungsfunktionen, Automatisierungen und umfangreiche Integrationen.',
  },
  {
    id: 4,
    header: 'Kann ich Formulare mit KI erstellen?',
    body: 'Ja. Der KI-Formular-Generator von Formester erstellt aus einer kurzen Beschreibung ein vollständiges Formular. Felder, Logik und Design passen Sie danach im Drag-and-Drop-Editor an.',
  },
  {
    id: 5,
    header: 'Kann ich über Formulare Zahlungen annehmen?',
    body: 'Ja. Über sichere Zahlungsintegrationen ziehen Sie Gebühren ein, nehmen Bestellungen an und rechnen Abonnements ab. Formester unterstützt flexible Zahlungen und ihre Automatisierung.',
  },
  {
    id: 6,
    header: 'Lässt sich Formester mit anderen Tools verbinden?',
    body: 'Ja. Formester lässt sich mit Google Sheets, Zapier, CRM-Systemen, E-Mail-Tools und vielen weiteren Diensten verbinden. So automatisieren Sie Workflows und behalten Ihre Daten im Griff.',
  },
  {
    id: 7,
    header: 'Sind meine Daten bei Formester sicher?',
    body: 'Ja. Formester schützt Ihre Einreichungen durch eine sichere Infrastruktur und klare Datenschutzprozesse. Sie verwalten Berechtigungen, Zugriffe und Daten sicher.',
  },
  {
    id: 8,
    header: 'Kann ich Formester DSGVO-konform nutzen?',
    body: 'Formester bietet einen Auftragsverarbeitungsvertrag (AVV) an. Das Formular dazu finden Sie unter formester.com/dpa/. Formester nutzt Amazon Web Services (AWS). Ihre Daten werden bei der Übertragung per TLS und bei der Speicherung verschlüsselt. Weitere Informationen finden Sie unter formester.com/security/.',
  },
  {
    id: 9,
    header: 'Für wen ist Formester gedacht?',
    body: 'Für Unternehmen, Marketing- und HR-Teams, Lehrkräfte, Start-ups und Content-Creator, die intelligente Formulare erstellen und die Datenerfassung ohne Programmierung automatisieren möchten.',
  },
  {
    id: 10,
    header: 'Brauche ich Programmierkenntnisse?',
    body: 'Nein. Formester funktioniert ohne Code, mit einem intuitiven Drag-and-Drop-Editor. Sie erstellen Formulare, fügen bedingte Logik hinzu, automatisieren Workflows und verwalten Antworten ganz ohne technisches Vorwissen.',
  },
  {
    id: 11,
    header: 'Kann ich das Design meiner Formulare anpassen?',
    body: 'Ja. Mit Themes, Layouts, Farben und Feldeinstellungen passen Sie Ihre Formulare vollständig an Ihre Marke an. So sehen sie professionell aus und passen zu Ihrer Website.',
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-12-16T00:00:00.000Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formester-Logo' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'Online-Formular erstellen',
        'Formular erstellen',
        'Online-Formulare',
        'Formular erstellen kostenlos',
        'Formular-Generator',
        'Google Forms Alternative',
      ].join(', '),
    },
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'de',
    },
    {
      '@type': 'Organization',
      url: 'https://formester.com/',
      logo: 'https://formester.com/logo.svg',
      name: 'Formester',
      email: 'support@formester.com',
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: '49D, Jugsalai',
          addressLocality: 'Jamshedpur',
          addressCountry: 'India',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: '2035 Sunset Lake',
          addressRegion: 'Delaware',
          addressCountry: 'USA',
        },
      ],
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      url: PAGE_URL,
      name: 'Formester',
      image: 'https://formester.com/logo.svg',
      inLanguage: 'de',
      description:
        'Formester ist ein KI-gestützter Online-Formular-Generator. Unternehmen und Creator erstellen damit per Drag-and-Drop Formulare, Umfragen und Workflows, automatisieren Aufgaben und binden andere Tools an.',
      offers: {
        '@type': 'Offer',
        url: 'https://formester.com/de/preise/',
        price: '0',
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        bestRating: '5',
        ratingValue: '4.7',
        reviewCount: '33',
        worstRating: '1',
      },
      operatingSystem: 'Web',
      applicationCategory: 'BusinessApplication',
    },
    {
      '@type': 'FAQPage',
      inLanguage: 'de',
      mainEntity: faqList.map(({ header, body }) => ({
        '@type': 'Question',
        name: header,
        acceptedAnswer: { '@type': 'Answer', text: body },
      })),
    },
  ],
})
</script>

<style scoped>
.page-component-item:nth-child(odd):not(:first-child):not(.cta-dark) {
  background-color: var(--gray-100);
}

.page-component-item:nth-child(even):not(.cta-dark) {
  background-color: var(--white);
}
</style>
