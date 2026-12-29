<template>
  <div class="if-page">
    <AiHero
      type="Form"
      buttonText="Formular erstellen"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Von über ${USER_COUNT} Nutzern weltweit verwendet`"
      showTrustBadges
      class="page-component-item"
    />

    <CardGrid
      id="templates"
      eyebrow="Vorlagen"
      description="Wählen Sie die Vorlage, die am besten zu Ihrer Prüfung passt, und ändern Sie dann Fragen, Farben und Logo. Alle Vorlagen sind kostenlos. Die Vorlagen sind auf Englisch."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />
    <p class="if-note">
      Hier finden Sie alle
      <NuxtLink :to="lp('/templates/categories/inspection-forms/')">Vorlagen für Prüfprotokolle (Englisch)</NuxtLink>.
    </p>

    <section id="example" class="if-sample page-component-item">
      <div class="if-inner">
        <SectionHeader eyebrow="Beispiel" :title="sampleTitle" :description="sampleDescription" />
        <div class="insp-sample">
          <div v-for="part in sampleParts" :key="part.image" class="insp-sample__part">
            <div class="insp-sample__frame">
              <img
                :src="`https://formester-strapi.s3.ap-south-1.amazonaws.com/${part.image}.webp`"
                :alt="part.alt"
                width="900"
                :height="part.height"
                loading="lazy"
              />
            </div>
            <ul class="if-sample__list">
              <li v-for="item in part.questions" :key="item.question" class="if-sample__item">
                <h3 class="if-sample__question">{{ item.question }}</h3>
                <p class="if-sample__why">{{ item.why }}</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="offline" class="insp-offline page-component-item">
      <div class="if-inner insp-offline__grid">
        <div>
          <SectionHeader
            eyebrow="Funktioniert offline"
            align="left"
            spacing="none"
            :title="offlineTitle"
            :description="offlineDescription"
          />
          <ol class="insp-offline__steps">
            <li v-for="step in offlineSteps" :key="step.title">
              <h3>{{ step.title }}</h3>
              <p>{{ step.body }}</p>
            </li>
          </ol>
          <p class="insp-offline__more">
            Lesen Sie mehr über <NuxtLink :to="lp('/features/offline-forms/')">Offline-Formulare</NuxtLink> oder
            vergleichen Sie die
            <NuxtLink :to="lp('/blog/best-offline-form-builders/')"
              >besten Tools für Offline-Formulare (Englisch)</NuxtLink
            >.
          </p>
        </div>
        <div class="insp-offline__phones">
          <figure v-for="phone in offlinePhones" :key="phone.image">
            <img
              :src="`https://formester-strapi.s3.ap-south-1.amazonaws.com/${phone.image}.webp`"
              :alt="phone.alt"
              width="720"
              height="1451"
              loading="lazy"
            />
            <figcaption>{{ phone.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="So funktioniert es"
      heading="So erstellen Sie ein Prüfprotokoll"
      description="Beschreiben Sie Ihr Formular im KI-Formular-Generator von Formester, nutzen Sie eine Vorlage oder beginnen Sie mit einem leeren Formular. Sie können jede Frage ändern, bevor Ihr Team sie sieht."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="answers"
      eyebrow="Vor und nach dem Termin"
      background="var(--gray-25, #fcfcfd)"
      :title="answersTitle"
      :rows="answersRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="compare"
      eyebrow="Vergleich"
      colThem="Google Forms"
      colThem2="Checkliste auf Papier"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="if-note">
      Sie vergleichen noch andere Tools? Lesen Sie unsere Liste der
      <NuxtLink :to="lp('/blog/best-field-service-form-software/')"
        >besten Formular-Software für den Außendienst (Englisch)</NuxtLink
      >.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Ihre nächste Prüfung ohne Papier"
      description="Erstellen Sie Ihr Prüfprotokoll kostenlos, teilen Sie einen Link mit Ihrem Team und behalten Sie alle Protokolle an einem Ort."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.de'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const PAGE_URL = 'https://formester.com/de/pruefprotokoll-app/'
const META_TITLE = 'Prüfprotokoll App: offline und kostenlos | Formester'
const META_DESCRIPTION =
  'Erstellen Sie Prüfprotokolle online und kostenlos. Mit Checkliste, Fotos und Unterschrift, am Handy auch ohne Internet ausfüllbar.'
const DATE_MODIFIED = '2026-12-29'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

const heroTitle = [
  { text: 'Kostenlose ', highlight: false, color: '#000000', bold: false },
  { text: 'Prüfprotokoll-App', highlight: true, color: '#000000', bold: false },
  { text: ' für eigene Formulare', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Sagen Sie, was Ihr Team prüft, und die KI erstellt das Prüfprotokoll. Ihr Team füllt es am Handy aus, auch ohne Internet, und alle Protokolle sind an einem Ort gespeichert.'
const heroPlaceholder =
  'Beschreiben Sie Ihr Prüfprotokoll. Beispiel: eine wöchentliche Sicherheitsprüfung im Lager mit Checkliste, Fotos und Unterschrift.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Baustelle',
    text: 'Erstelle ein Prüfprotokoll für die Sicherheit auf der Baustelle. Frage nach Baustelle, prüfender Person und Datum. Füge eine Checkliste mit Bestanden, Nicht bestanden und Entfällt für Ausgänge, Feuerlöscher, Beleuchtung, Lagerung, Geräte und Schutzausrüstung hinzu. Frage dann nach jedem gefundenen Mangel, Fotos, dem Gesamtergebnis und einer Unterschrift.',
  },
  {
    id: 2,
    label: 'Fahrzeug',
    text: 'Erstelle ein Prüfprotokoll für die Fahrzeuge eines Lieferdienstes. Frage nach Fahrer, Kennzeichen, Datum und Kilometerstand. Füge eine Checkliste mit Bestanden und Nicht bestanden für Reifen, Bremsen, Licht, Spiegel und Flüssigkeiten hinzu. Frage dann nach Notizen, Fotos von Schäden und einer Unterschrift.',
  },
  {
    id: 3,
    label: 'Mietwohnung',
    text: 'Erstelle ein Übergabeprotokoll für den Einzug in eine Mietwohnung. Frage nach Adresse, Name des Mieters und Datum. Füge für jedes Zimmer eine Bewertung des Zustands, ein Notizfeld, Fotos und Unterschriften für Mieter und Vermieter hinzu.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Free-Tarif' },
  { id: 2, text: 'Keine Kreditkarte' },
  { id: 3, text: 'Funktioniert offline' },
]

const templatesTitle = plain('Kostenlose Vorlagen für Prüfprotokolle')
const template = (title, body, slug) => ({ title, body, link: lp(`/templates/${slug}/`), linkText: 'Vorlage ansehen' })
const templateCards = [
  template(
    'Allgemeines Prüfprotokoll',
    'Für Gebäude, Standorte und Geräte. Hält fest, was geprüft wurde, was nicht in Ordnung war und wer es behebt.',
    'inspection-report-template',
  ),
  template(
    'Checkliste für Fahrzeuge',
    'Für Fuhrparks und Fahrer. Für Prüfungen vor und nach der Fahrt.',
    'vehicle-inspection-checklist',
  ),
  template(
    'Baustellenprüfung',
    'Für Bauteams. Erfasst Schutzausrüstung und Gefahren vor Ort.',
    'job-site-inspection-form-25351',
  ),
  template(
    'Übergabeprotokoll beim Einzug',
    'Für Vermieter und Hausverwaltungen. Hält den Zustand der Wohnung am Einzugstag fest.',
    'move-in-inspection-checklist',
  ),
  template(
    'Brandschutzprüfung',
    'Für Gebäude und Arbeitsplätze. Erfasst Geräteprüfungen, Sicherheitshinweise und Fotos.',
    'fire-inspection-form-2567',
  ),
  template(
    'Feuerlöscherprüfung',
    'Für Sicherheit und Gebäudemanagement. Eine kurze Checkliste pro Feuerlöscher.',
    'fire-extinguisher-inspection-form-25350',
  ),
  template(
    'Gabelstaplerprüfung',
    'Für Lager. Prüft vor der Schicht, ob der Stapler sicher ist.',
    'forklift-inspection-form-25347',
  ),
  template(
    'Prüfung von Auffanggurten',
    'Für Arbeiten in der Höhe. Hält den Zustand jedes Gurts fest.',
    'safety-harness-inspection-form-17383',
  ),
  template(
    'Dachprüfung',
    'Für Dachdecker und Eigentümer. Hält den Zustand eines Dachs fest.',
    'roof-inspection-form-25348',
  ),
]

const sampleTitle = plain('Ein Beispiel für ein Prüfprotokoll, mit dem Grund für jede Frage')
const sampleDescription =
  'Auch wer nicht vor Ort war, soll im Protokoll lesen können, was nicht in Ordnung war und wer es behebt. Das Beispiel ist auf Englisch.'
const sampleParts = [
  {
    image: 'd443cac6f20c37b4_sample-1-checklist',
    height: 1235,
    alt: 'Anfang eines Prüfprotokolls in Formester, ausgefüllt für ein Lager, mit einem nicht bestandenen Punkt in der Checkliste',
    questions: [
      {
        question: 'Ort, prüfende Person und Datum',
        why: 'Damit finden Sie das Protokoll später wieder. Machen Sie daraus Pflichtfelder, damit kein Protokoll ohne diese Angaben ankommt.',
      },
      {
        question: 'Checkliste',
        why: 'Setzen Sie alle Punkte in eine Tabelle mit Bestanden, Nicht bestanden und Entfällt. Pro Punkt reicht ein Tippen, und Entfällt zeigt, dass nichts versehentlich ausgelassen wurde.',
      },
      {
        question: 'Kurze Namen für jeden Punkt',
        why: 'Die Checkliste wird meist am Handy gelesen, und kurze Namen passen in eine Zeile.',
      },
    ],
  },
  {
    image: '95748ed8a9ee6007_sample-2-findings',
    height: 1235,
    alt: 'Ein Mangel im Prüfprotokoll mit Ort, Beschreibung, Schweregrad, zuständiger Person und Frist',
    questions: [
      {
        question: 'Mängel',
        why: 'Jeder Mangel bekommt einen eigenen Eintrag. Gibt es mehrere, fügt die prüfende Person mit einem Button weitere hinzu.',
      },
      {
        question: 'Wie schwer ist der Mangel?',
        why: 'Hoch, mittel oder gering zeigt Ihrem Team, was zuerst behoben werden muss.',
      },
      {
        question: 'Wer behebt ihn, und bis wann?',
        why: 'Ein Mangel ohne Namen und Datum wird leicht vergessen.',
      },
    ],
  },
  {
    image: '910fb1f245514aa5_sample-3-sign-off',
    height: 1235,
    alt: 'Ende des Prüfprotokolls mit Foto-Upload, Gesamtergebnis und Unterschriften der prüfenden Person und der Standortleitung',
    questions: [
      {
        question: 'Fotos der Mängel',
        why: 'Wer die Reparatur übernimmt, sieht schon vorher, was nicht in Ordnung ist. Es lassen sich mehrere Fotos auf einmal hinzufügen.',
      },
      {
        question: 'Gesamtergebnis',
        why: 'Danach können Sie später filtern und sehen jeden Ort, der nicht bestanden hat.',
      },
      {
        question: 'Unterschriften',
        why: 'Sie zeigen, wer geprüft hat und dass die Standortleitung oder der Eigentümer das Protokoll gesehen hat.',
      },
    ],
  },
]

const offlineTitle = plain('Den ganzen Tag ohne Internet prüfen')
const offlineDescription =
  'Im Keller, auf dem Dach und an abgelegenen Orten gibt es oft kein Netz. Formester behält jedes Protokoll auf dem Handy, bis es gesendet werden kann.'
const offlineSteps = [
  {
    title: 'Bevor Sie losfahren',
    body: 'Schalten Sie in den Einstellungen des Formulars Offline arbeiten ein. Öffnen Sie das Formular dann auf jedem Handy, solange Sie Internet haben.',
  },
  {
    title: 'Vor Ort',
    body: 'Füllen Sie ein Protokoll nach dem anderen aus und senden Sie es ab. Die Zahl in der Ecke zeigt, wie viele noch warten.',
  },
  {
    title: 'Wieder online',
    body: 'Öffnen Sie das Formular wieder, dann werden die wartenden Protokolle an Ihre Ergebnisse gesendet.',
  },
]
const offlinePhones = [
  {
    image: '3f6970f6db43cfee_offline-1-fill-in',
    alt: 'Ein Prüfprotokoll wird auf einem Handy im Flugmodus ausgefüllt, zwei frühere Protokolle warten noch auf das Senden',
    caption: 'Ein Protokoll ohne Netz ausfüllen',
  },
  {
    image: '196c3fc256fb5675_offline-2-saved',
    alt: 'Ein Handy im Flugmodus zeigt, dass das Protokoll gespeichert ist und bei Internetverbindung gesendet wird',
    caption: '3 Protokolle warten auf das Senden',
  },
]

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='if-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Kostenlos Prüfprotokoll erstellen', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Checkliste hinzufügen',
    description:
      'Nutzen Sie für die Checkliste das Feld Matrix. Schreiben Sie eine Zeile für jeden Prüfpunkt und nehmen Sie Bestanden, Nicht bestanden und Entfällt als Spalten.',
    rawHtml: shot(
      'df2a0409a82debd0_step-1-checklist',
      1180,
      600,
      'Ein Prüfprotokoll im Formester-Editor mit geöffneten Einstellungen für die Checkliste',
    ),
  },
  {
    id: 2,
    title: 'Nach jedem Mangel fragen',
    description:
      'Setzen Sie die Fragen zu einem Mangel in ein Wiederholungsfeld, damit sich beliebig viele Mängel eintragen lassen. Fügen Sie dann einen Datei-Upload für Fotos und ein Feld für die Unterschrift hinzu. Der Free-Tarif enthält 100 MB Speicherplatz für Dateien.',
    rawHtml: shot(
      'cf4387130dcdb073_step-2-findings',
      1180,
      600,
      'Die Fragen zu den Mängeln in einem Prüfprotokoll im Formester-Editor',
    ),
  },
  {
    id: 3,
    title: 'Offline arbeiten einschalten',
    description: 'Sie finden die Option in den Einstellungen des Formulars unter Navigation & Anzeige.',
    rawHtml: shot(
      '0dc1a21ef94aeb0d_step-3-work-offline',
      1000,
      620,
      'Einstellungen für Navigation und Anzeige in Formester, mit eingeschalteter Option zum Offline-Arbeiten',
    ),
  },
  {
    id: 4,
    title: 'Mit Ihrem Team teilen',
    description:
      'Zum Veröffentlichen brauchen Sie ein kostenloses Konto. Senden Sie Ihrem Team den Link oder drucken Sie den QR-Code aus und kleben Sie ihn an die Maschine, das Fahrzeug oder die Tür, die geprüft wird.',
    rawHtml: shot(
      '5940199698b37c0a_step-4-share',
      1040,
      486,
      'Der Tab zum Teilen in Formester mit dem Link zum Prüfprotokoll und einem Button für den QR-Code',
    ),
  },
]

const answersTitle = plain('Klemmbrett und Aktenschrank ersetzen')
const answersRows = [
  {
    title: 'Mit Ihrer jetzigen Checkliste auf Papier beginnen',
    body: 'Hängen Sie oben auf dieser Seite ein PDF oder ein Foto Ihrer Checkliste an. Die KI macht aus den Fragen Felder, die Ihr Team am Handy ausfüllen kann.',
    bullets: [
      { text: 'Prüfen Sie die Fragen und ändern Sie vor dem Veröffentlichen, was Sie möchten.' },
      {
        text: 'Noch keine Checkliste? Unsere Vorlage für ein Prüfprotokoll gibt es auch als leeres PDF und als Word-Datei, auf Englisch.',
      },
    ],
    link: lp('/templates/inspection-report-template/'),
    linkText: 'Vorlage für das Prüfprotokoll ansehen (Englisch)',
    mediaHtml: shot(
      '5848fd0d81a370e6_paper-inspection-report',
      1100,
      898,
      'Die erste Seite eines leeren Prüfprotokolls auf Papier mit einer Checkliste zum Ankreuzen',
    ),
  },
  {
    title: 'Alle Prüfungen in einer Tabelle sehen',
    body: 'Öffnen Sie die Ergebnisse in Formester und sehen Sie zu jeder Prüfung Ort, prüfende Person, Datum und Ergebnis. Suchen Sie nach einem Ort, filtern Sie nach Ergebnis oder exportieren Sie die Liste als CSV-Datei.',
    bullets: [
      { text: 'Sie bekommen eine E-Mail, sobald ein Protokoll eingeht.' },
      {
        text: 'Informieren Sie mit einem Workflow die richtigen Personen, wenn eine Prüfung nicht bestanden ist, und senden Sie ein Formular für Korrekturmaßnahmen.',
      },
      { text: 'Speichern Sie jedes Protokoll als PDF mit eigenem Layout, im Business-Tarif.' },
    ],
    link: lp('/workflow-templates/inspection-checklist-corrective-action/'),
    linkText: 'Workflow für Korrekturmaßnahmen ansehen (Englisch)',
    mediaHtml: shot(
      'c7208172f18f3008_inspection-results',
      1500,
      384,
      'Prüfprotokolle in Formester, mit einer Zeile pro Ort, die prüfende Person, Datum und Gesamtergebnis zeigt',
    ),
  },
]

const compareTitle = plain('Formester, Google Forms oder Papier?')
const compareDescription =
  'Für eine einzelne Prüfung reicht Papier. Ein Online-Formular hilft bei mehreren Orten, mehreren prüfenden Personen oder wenn Sie alte Protokolle suchen.'
const compareRows = [
  {
    feature: 'Ohne Internet',
    us: 'Speichert Protokolle auf dem Handy und sendet sie später',
    them: 'Braucht eine Verbindung',
    them2: 'Funktioniert überall',
  },
  {
    feature: 'Fotos',
    us: 'Im Formular, ohne Konto',
    them: 'Im Formular, nach Anmeldung bei Google',
    them2: 'Getrennt vom Protokoll',
  },
  {
    feature: 'Unterschrift',
    us: 'Unterschriftsfeld, auch im Free-Tarif',
    them: 'Keine Unterschriftsfrage',
    them2: 'Von Hand unterschrieben',
  },
  {
    feature: 'Ein altes Protokoll finden',
    us: 'Eine Tabelle zum Suchen und Filtern',
    them: 'Eine Übersicht und ein Google Sheet',
    them2: 'Im Ordner suchen',
  },
]

const testimonialsHeading = plain('Was andere über Formester sagen')
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'Endlich habe ich Formester gefunden, und ich bin froh darüber. Bei Layout und Flexibilität der Formulare war Formester besser als alle anderen.',
  },
  {
    id: 2,
    name: 'Bob L',
    position: 'Trustpilot review',
    comment: 'Formester ist das Beste. Ihr Unternehmen wirkt professionell, und Ihre Kunden werden es Ihnen danken!',
  },
  {
    id: 3,
    name: 'BDunc',
    position: 'Trustpilot review',
    comment:
      'Dieses Programm ist genau das, was wir für unser Konfigurations- und Preisformular brauchten! Super einfach zu erstellen und benutzerfreundlich.',
  },
  {
    id: 4,
    name: 'Jennifer Kerr B.',
    position: 'Founder & President, small business (G2 review)',
    comment: 'Formester hat wirklich an alles gedacht, was Nutzern und Unternehmen hilft. Vielen, vielen Dank!!',
  },
  {
    id: 5,
    name: 'Ferenc Nagy',
    position: 'Trustpilot review',
    comment:
      'Formester ist ein unglaublich professionelles Unternehmen. Das Team ist sehr hilfsbereit und hilft, jedes Problem schnell zu lösen.',
  },
  {
    id: 6,
    name: 'John Kelly',
    position: 'Trustpilot review',
    comment:
      'Ich kenne nicht viele Unternehmen, die es so machen würden wie das Formester-Team. Sie sind einfach wunderbar und ein echter Segen für uns.',
  },
]

const faqTitle = plain('Fragen zu Prüfprotokollen')
const faqList = [
  {
    id: 1,
    header: 'Was ist ein Prüfprotokoll?',
    body: 'Ein Prüfprotokoll ist eine Liste von Punkten, die an einem Ort, einem Fahrzeug oder einem Gerät geprüft werden. Die prüfende Person bewertet jeden Punkt, notiert Mängel und unterschreibt. Das ausgefüllte Formular ist der Nachweis der Prüfung.',
  },
  {
    id: 2,
    header: 'Kann ich mit Formester kostenlos Prüfprotokolle erstellen?',
    body: 'Ja. Der Free-Tarif von Formester enthält unbegrenzt viele Formulare, unbegrenzt viele Antworten, Unterschriften, Offline-Formulare und 100 MB Speicherplatz für Dateien. Bei vielen Fotos brauchen Sie vielleicht den größeren Speicher eines bezahlten Tarifs.',
  },
  {
    id: 3,
    header: 'Kann ich Formester als Prüfprotokoll-App nutzen?',
    body: 'Ja. Ein Formester-Formular öffnet sich im Browser des Handys. Ist Offline arbeiten eingeschaltet, können Sie es zum Startbildschirm hinzufügen und wie eine App öffnen. Aus einem App-Store müssen Sie nichts herunterladen.',
  },
  {
    id: 4,
    header: 'Wie viele Prüfungen kann ich mit Formester offline machen, bevor ich Internet brauche?',
    body: 'Sie können in Formester offline mehrere Protokolle nacheinander speichern. Das Formular zeigt, wie viele noch warten. Öffnen Sie es wieder, sobald Sie eine Verbindung haben, und löschen Sie Ihre Browserdaten erst, wenn alle Protokolle gesendet sind.',
  },
  {
    id: 5,
    header: 'Können mehrere Personen dasselbe Formester-Formular nutzen?',
    body: 'Ja. Teilen Sie einen Link, und alle füllen das Formular am eigenen Handy aus. Ein Formester-Konto ist dafür nicht nötig, und alle Protokolle kommen in dieselbe Tabelle.',
  },
  {
    id: 6,
    header: 'Kann ein Prüfprotokoll in Formester zusätzliche Fragen zeigen, wenn etwas nicht bestanden ist?',
    body: 'Ja, in jedem Tarif, auch im Free-Tarif. Die bedingte Logik von Formester blendet eine Frage je nach einer früheren Antwort ein oder aus. Zum Beispiel erscheinen die Fragen zur Reparatur nur, wenn das Gesamtergebnis „Nicht bestanden“ ist.',
  },
  {
    id: 7,
    header: 'Kann ich ein Prüfprotokoll aus Formester als PDF speichern?',
    body: 'Ja, im Business-Tarif. Sie gestalten das PDF mit eigenem Logo und Layout, und Formester füllt es mit den Antworten aus jeder Prüfung.',
  },
]

const ctaButtons = [
  { id: 1, link: SIGN_UP_URL, text: 'Kostenlos Prüfprotokoll erstellen', type: 'Primary', showArrow: true },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: META_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester Prüfprotokoll-App',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
      { '@type': 'ListItem', position: 2, name: 'Prüfprotokoll-App', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped src="../assets/css/pages/intake-form.css"></style>
<style scoped>
.insp-sample {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-8);
}
.insp-sample__frame {
  margin-bottom: var(--space-6);
  padding: var(--space-4);
  border: 1px solid var(--border-light);
  border-radius: var(--r-2xl);
  background: var(--violet-50);
}
.insp-sample__frame img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 12px;
  box-shadow: var(--shadow-lg);
}
.insp-offline {
  padding: var(--space-16) var(--space-6);
  background: var(--bg-primary);
}
.insp-offline__grid {
  display: grid;
  grid-template-columns: 5fr 6fr;
  gap: var(--space-12);
  align-items: center;
}
.insp-offline__steps {
  margin: var(--space-8) 0 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.insp-offline__steps li {
  position: relative;
  padding-left: 52px;
  counter-increment: step;
}
.insp-offline__steps li + li {
  margin-top: var(--space-6);
}
.insp-offline__steps li::before {
  content: counter(step);
  position: absolute;
  top: 0;
  left: 0;
  width: 34px;
  height: 34px;
  border-radius: var(--r-full);
  background: var(--violet-50);
  color: var(--violet-500);
  font-weight: 600;
  line-height: 34px;
  text-align: center;
}
.insp-offline__steps h3 {
  margin: 0 0 var(--space-1);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--fg-1);
}
.insp-offline__steps p {
  margin: 0;
  font-size: 16px;
  line-height: 1.6;
  color: var(--fg-2);
}
.insp-offline__more {
  margin: var(--space-8) 0 0;
  color: var(--fg-2);
}
.insp-offline__more a {
  color: var(--violet-500);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}
.insp-offline__phones {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-8);
  padding: var(--space-8);
  border-radius: var(--r-2xl);
  background: var(--violet-50);
}
.insp-offline__phones figure {
  margin: 0;
}
.insp-offline__phones img {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 18px 28px rgb(29 20 51 / 18%));
}
.insp-offline__phones figcaption {
  margin-top: var(--space-4);
  font-size: 14px;
  line-height: 1.5;
  text-align: center;
  color: var(--fg-2);
}
@media (max-width: 480px) {
  .insp-offline__phones {
    gap: var(--space-4);
    padding: var(--space-4);
  }
}
@media (max-width: 800px) {
  .insp-sample,
  .insp-offline__grid {
    grid-template-columns: 1fr;
  }
}
</style>
