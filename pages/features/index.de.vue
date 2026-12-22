<template>
  <div class="features-page">
    <featureHero />
    <featureContainer v-for="feature in features1" :key="feature.heading" :feature="feature" />
    <Testimonials :testimonials="randomTestimonials" />
    <featureContainer v-for="feature in features2" :key="feature.heading" :feature="feature" />
    <ThreeStepsCreateForm />
    <TemplateSection />
    <CallToActionSection />
  </div>
</template>

<script setup>
import featureHero from '@/components/features/featureHero.vue'
import featureContainer from '@/components/features/featureContainer.vue'
import { allTestimonials } from '@/constants/testimonials'
import Testimonials from '@/components/Testimonial.vue'
import TemplateSection from '@/components/TemplateSection.vue'
import getSiteMeta from '@/utils/getSiteMeta'

const features1 = [
  {
    heading: 'HTML-Formular-Backend',
    description:
      'Ihre HTML-Formulare zum Laufen zu bringen war nie einfacher. Richten Sie Ihr Formular einfach auf unseren Endpunkt aus und erhalten Sie innerhalb weniger Minuten Einreichungen. Als Power-User haben Sie die volle Kontrolle über Aussehen und Gestaltung Ihres Webformulars.',
    img: 'html-form',
    contents: [
      {
        title: 'Volle Kontrolle',
        description:
          'Sie müssen sich nie Sorgen machen, dass Ihr Formular nicht so perfekt aussieht wie Ihre Website. Mit Formester haben Sie alles unter Kontrolle. Gestalten Sie Ihre Formulare so, wie Sie es möchten. Kein Einbetten und kein JavaScript nötig.',
        img: 'control',
      },
      {
        title: 'Benachrichtigung in Echtzeit',
        description:
          'Erhalten Sie bei jeder Einreichung sofort eine Benachrichtigung und behalten Sie Ihr Geschäft im Blick. Formester kann Sie über Slack, Gmail oder jeden anderen Kanal benachrichtigen.',
        img: 'notification',
      },
      {
        title: 'Einfaches Einbetten',
        description:
          'Wenn Sie ein Formular suchen, das auf Anhieb funktioniert, ist Formester genau richtig. Kopieren Sie einfach unser Snippet und legen Sie los. Ein funktionierendes Formular auf Ihrer Website ist in weniger als 5 Minuten fertig.',
        img: 'embedding',
      },
    ],
    link: 'html-form-backend',
  },
  {
    heading: 'Automatische Antwort',
    description:
      'Senden Sie Ihren Kunden bei jeder Einreichung automatisch persönliche Antworten. E-Mails lassen sich mit unserem intuitiven E-Mail-Builder leicht erstellen. Sie können die E-Mails auch so anpassen, dass sie von Ihrem persönlichen E-Mail-Konto versendet werden.',
    img: 'auto-responder',
    contents: [
      {
        title: 'White Label',
        description:
          'Lassen Sie Ihre E-Mails persönlich wirken, indem Sie Ihre Firmen-E-Mail-Adresse verwenden. Außerdem können Sie zwischen HTML-E-Mails und reinen Text-E-Mails wählen.',
        img: 'label',
      },
      {
        title: 'Persönliche Antwort',
        description:
          'Benachrichtigungen lassen sich personalisieren und können Felder aus den Einreichungen enthalten. Zeigen Sie Ihren Nutzern, dass sie zählen, mit Nachrichten, die von echten Menschen und nicht von einem Bot zu stammen scheinen.',
        img: 'response',
      },
      {
        title: 'Tracking in Echtzeit',
        description:
          'Verfolgen Sie, wie Menschen mit Ihrer automatischen Antwort umgehen. Werten Sie nützliche Kennzahlen wie Öffnungsrate und Linkklicks aus, um das Verhalten Ihrer Nutzer besser zu verstehen. Passen Sie Ihre Kommunikation anhand dieser Daten an.',
        img: 'tracking',
      },
    ],
    link: 'autoresponder-email',
    bgPink: true,
  },
  {
    heading: 'Spam-Schutz',
    description:
      'Webformulare sind ein leichtes Ziel für Spam. Mit unserem Ein-Klick-reCAPTCHA halten Sie Spam in Schach und Ihre Liste sauber. Zusätzlich können Sie Ihr eigenes Google reCAPTCHA einrichten, wenn Sie mehr Kontrolle möchten.',
    img: 'spam-protection',
    contents: [
      {
        title: 'Ein-Klick-reCAPTCHA',
        description:
          'Mit unserer Ein-Klick-reCAPTCHA-Funktion verhindern Sie Spam in wenigen Minuten. Besucher werden auf eine saubere Seite bei Formester weitergeleitet und dort als Menschen verifiziert.',
        img: 'one-click-recaptcha',
      },
      {
        title: 'Eigenes reCAPTCHA',
        description:
          'Halten Sie Besucher auf derselben Seite und erhöhen Sie die Chance auf eine Conversion. Unser Grundsatz war schon immer, die Dinge einfach zu halten und denen, die es brauchen, genug Kontrolle zu geben.',
        img: 'custom-recaptcha',
      },
      {
        title: 'Intelligente Filter',
        description:
          'Unsere Datenbank wird jeden Tag intelligenter. Wir nutzen maschinelles Lernen, um Spam-Einreichungen vorherzusagen. Jedes Ihrer Formulare verbessert unsere Vorhersage.',
        img: 'filter',
      },
    ],
    link: 'spam-protection',
  },
]

const features2 = [
  {
    heading: 'Leistungsstarke Analytics',
    description:
      'Verstehen Sie, wie Nutzer mit Ihrem Formular umgehen. Erfahren Sie, wie Sie die Interaktion verbessern und die Conversion steigern. Erkennen Sie Trends, sehen Sie, wo Nutzer abspringen, und finden Sie heraus, was für Sie funktioniert.',
    img: 'powerful-analytics',
    contents: [
      {
        title: 'Ihre Kunden kennenlernen',
        description:
          'Die Daten lassen sich nach Traffic-Quelle, Gerät, Standort, Browser, Betriebssystem und weiteren wichtigen Faktoren filtern. Mit Ihrem Analytics-Konto können Sie das Nutzerverhalten und die Statistiken im Zeitverlauf analysieren.',
        img: 'knowing-your-customers',
      },
      {
        title: 'Ihren Traffic durch Analyse verfolgen',
        description:
          'Im Traffic-Bereich sehen Sie im Detail, woher Ihre Besucher kommen, welche Technologien sie nutzen und mit welchen Geräten sie Ihr Formular ausfüllen.',
        img: 'analyzing-traffic',
      },
      {
        title: 'Wichtige Erkenntnisse gewinnen',
        description:
          'Die Conversion-Rate ist entscheidend. Ist sie niedrig, haben Sie viele Aufrufe, aber wenig Interaktion. Das deutet darauf hin, dass Ihre Fragen zu lang sind oder es Raum für Verbesserungen gibt.',
        img: 'insight',
      },
    ],
    link: 'form-analytics',
  },
  {
    heading: 'Bedingte Logik',
    description:
      'Blenden Sie Fragen je nach vorheriger Antwort ein oder aus und überspringen Sie ganze Seiten, damit jede Person nur sieht, was für sie gilt. Die Regeln legen Sie mit wenigen Klicks fest, ganz ohne Code.',
    img: 'conditional-logic',
    contents: [
      {
        title: 'Zu anderen Seiten springen',
        description:
          'Um für Ihre Untersuchung möglichst genaue Daten zu erhalten, können Sie Fragen stellen, die nicht auf jeden Nutzer zutreffen, und Befragte irrelevante Seiten Ihrer Umfrage überspringen lassen.',
        img: 'skip-to-other-pages',
      },
      {
        title: 'Zu Folgefragen springen',
        description:
          'Für die besten Ergebnisse lassen Sie Ihre Befragten irrelevante Fragen in Ihrer Umfrage überspringen.',
        img: 'skip-to-follow-up-questions',
      },
      {
        title: 'Skip-Logik',
        description:
          'Zeigen Sie nur die Fragen an, die Ihre Befragten beantworten müssen. Sie legen einfach die Bedingungen fest und wählen in der Dropdown-Liste die Felder aus, die ausgeblendet werden sollen.',
        img: 'skip-logic',
      },
    ],
    link: 'conditional-logic',
    bgPink: true,
  },
  {
    heading: 'Digitale Unterschrift',
    description:
      'Fügen Sie Ihrem Online-Formular mit Formester ganz einfach eine E-Signatur hinzu. E-Signaturen sind in den letzten Jahren immer beliebter geworden, weil sie eine bequeme und effiziente Möglichkeit bieten, Dokumente zu unterschreiben. Handschriftliche Unterschriften lassen sich meist durch elektronische Unterschriften ersetzen.',
    img: 'digital-signature',
    contents: [
      {
        title: 'Tempo und Effizienz',
        description:
          'Schneller an eine Unterschrift zu kommen, ist einer der größten Vorteile. Dieses Formular elektronisch zu unterschreiben dauert nur wenige Minuten.',
        img: 'speed-efficiency',
      },
      {
        title: 'Professionelle Dokumente',
        description:
          'Erstellen Sie Dokumente, die mit Ihrem Firmenbranding und Logo professionell aussehen. Mit der Funktion für eine eigene Domain können Sie sie noch weiter personalisieren.',
        img: 'professional-document',
      },
      {
        title: 'Einfaches Teilen',
        description:
          'Mit einem Klick versenden Sie Dokumente in weniger als einer Minute an einen oder hundert Nutzer. Sie erhalten das Dokument in ihrem Posteingang, mit einem Link zum Unterschreiben und Abschließen.',
        img: 'easy-sharing',
      },
    ],
    link: 'electronic-signature',
  },
]

// Get random testimonials
let randomTestimonials = await allTestimonials
const randIndex = Math.floor(Math.random() * (randomTestimonials.length - 2))
randomTestimonials = randomTestimonials.slice(randIndex, randIndex + 2)

const PAGE_URL = 'https://formester.com/de/funktionen/'
const TITLE = 'Formular-Funktionen im Überblick | Formester'
const DESCRIPTION =
  'Die Formular-Funktionen von Formester im Überblick: HTML-Formular-Backend, automatische Antwort, Spam-Schutz, Analytics, bedingte Logik und E-Signatur.'

// Meta data
const meta = computed(() => {
  const metaData = {
    type: 'website',
    url: PAGE_URL,
    title: TITLE,
    description: DESCRIPTION,
    mainImage: 'https://formester.com/formester-logo-meta-image.png',
    mainImageAlt: 'Formester-Logo',
  }
  return getSiteMeta(metaData)
})

// SEO
useLocalizedHead()

useHead({
  title: TITLE,
  meta: [...meta.value],
  link: [
    {
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
})

// JSON-LD
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'Corporation',
    '@id': 'https://acornglobus.com',
    name: 'Formester',
    description:
      'Melden Sie sich jetzt für den besten No-Code-Formular-Builder an! Erstellen Sie mit dem einfachen Online-HTML-Formular-Builder von Formester beeindruckende HTML-Formulare. Legen Sie noch heute los!',
    logo: 'https://formester.com/logo.png',
    url: 'https://formester.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Delaware',
      addressCountry: 'United States',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': 'https://acornglobus.com',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Startseite',
        item: 'https://formester.com/de/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Funktionen',
        item: PAGE_URL,
      },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/features.css"></style>
