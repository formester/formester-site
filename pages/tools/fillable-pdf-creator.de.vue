<template>
  <div class="fpc">
    <!-- Hero: the tool is the hero -->
    <section class="fpc-hero page-component-item">
      <div class="fpc-hero__glow" aria-hidden="true"></div>
      <div class="fpc-hero__inner">
        <SectionHeader
          tag="h1"
          size="xl"
          eyebrow="Kostenloses Tool · läuft in Ihrem Browser"
          :title="[
            { text: 'Ausfüllbares PDF erstellen:' },
            { text: 'PDF kostenlos ausfüllbar machen', highlight: true },
          ]"
          description="Fügen Sie jedem PDF Textfelder, Checkboxen, Dropdowns und Signaturfelder hinzu oder bauen Sie ein PDF-Formular auf einer leeren Seite. Ohne Anmeldung, ohne Wasserzeichen. Ihre Datei verlässt diesen Tab nie."
          spacing="none"
        />

        <div class="fpc-hero__tool">
          <ClientOnly>
            <FillablePdfEditor @started="toolStarted = true" @closed="toolStarted = false" />
            <template #fallback>
              <div class="fpc-skeleton" aria-hidden="true">
                <div class="fpc-skeleton__drop"></div>
                <div class="fpc-skeleton__card"></div>
              </div>
            </template>
          </ClientOnly>
        </div>

        <div class="fpc-strip">
          <span class="fpc-strip__text"
            >Sollen die Leute das online ausfüllen und alle Antworten an einem Ort landen? Senden Sie einen Link statt
            einer Datei.</span
          >
          <FButton variant="primary" size="sm" :href="stripHref" @click="stripClick"
            >In ein Online-Formular umwandeln</FButton
          >
        </div>

        <ul class="fpc-trust">
          <li>
            <Lock :size="20" /><span><strong>Privat.</strong> Es wird nichts hochgeladen.</span>
          </li>
          <li>
            <CircleCheck :size="20" /><span><strong>Ohne Anmeldung.</strong> Sofort herunterladen.</span>
          </li>
          <li>
            <Infinity :size="20" /><span><strong>Ohne Wasserzeichen.</strong> Keine Stundenlimits.</span>
          </li>
          <li>
            <FileCheck :size="20" /><span><strong>Echte Felder.</strong> Funktioniert in jedem Viewer.</span>
          </li>
        </ul>
        <button type="button" class="fpc-bookmark" @click="bookmark">
          <Bookmark :size="16" />
          <span>{{ bookmarkMsg || 'Tool als Lesezeichen speichern' }}</span>
        </button>
      </div>
    </section>

    <!-- How it works -->
    <CardGrid
      class="page-component-item"
      eyebrow="So machen Sie ein PDF ausfüllbar"
      :title="[{ text: 'Drei Schritte, etwa zwei Minuten.' }]"
      description="Kein Acrobat, kein Konto, nichts zu installieren."
      :columns="3"
      :cards="howCards"
    />

    <!-- Field types -->
    <section class="fpc-fields page-component-item">
      <div class="fpc-fields__inner">
        <SectionHeader
          eyebrow="Alle Feldtypen, die ein PDF-Formular haben kann"
          :title="[{ text: 'Echte AcroForm-Felder, keine Zeichnungen' }]"
          description="Jedes Feld wird als echtes interaktives Widget geschrieben und funktioniert deshalb in Acrobat, macOS Vorschau, Chrome, Firefox und auf Smartphones."
        />
        <div class="fpc-fields__grid">
          <article v-for="f in fieldTypes" :key="f.name" class="fpc-field">
            <span class="fpc-field__icon" :style="{ background: f.bg, color: f.fg }"
              ><component :is="f.icon" :size="18"
            /></span>
            <h3>{{ f.name }}</h3>
            <p>{{ f.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Bridge to the product -->
    <section class="fpc-bridge page-component-item">
      <div class="fpc-bridge__inner">
        <div class="fpc-bridge__copy">
          <SectionHeader
            align="left"
            eyebrow="Nach dem PDF"
            :title="[{ text: 'PDF ausfüllbar gemacht? Schluss mit PDFs per E-Mail.' }]"
            description="Senden Sie einen Formester-Link statt einer Datei. Die Leute füllen ihn auf jedem Gerät aus, alle Antworten landen an einem Ort, und Ihr PDF kann für jede Antwort automatisch ausgefüllt werden."
            spacing="none"
          />
          <ul class="fpc-bridge__list">
            <li><CircleCheck :size="18" /> Unbegrenzte Formulare und Antworten im Free-Tarif</li>
            <li><CircleCheck :size="18" /> Benachrichtigungen, Erinnerungen und eine Tabelle der Einreichungen</li>
            <li>
              <CircleCheck :size="18" /> Automatisch ausgefüllte Kopien Ihres PDFs im Business-Tarif, 49 $ pro Monat
            </li>
          </ul>
          <div class="d-flex gap-3 flex-wrap">
            <FButton variant="primary" size="lg" :href="signupHref">Kostenlos starten</FButton>
            <FButton variant="violet-outline" size="lg" :href="lp('/features/document-generation/')"
              >So füllen Formularantworten PDFs automatisch aus (Englisch)</FButton
            >
          </div>
        </div>
        <div class="fpc-bridge__visual" aria-hidden="true">
          <div class="fpc-bridge__paper">
            <div class="fpc-bridge__paper-line" style="width: 60%"></div>
            <div class="fpc-bridge__paper-line" style="width: 90%"></div>
            <div class="fpc-bridge__paper-field"></div>
            <div class="fpc-bridge__paper-line" style="width: 40%"></div>
            <div class="fpc-bridge__paper-field"></div>
          </div>
          <div class="fpc-bridge__arrow"><ArrowRight :size="20" /></div>
          <div class="fpc-bridge__phone">
            <div class="fpc-bridge__phone-bar"></div>
            <div class="fpc-bridge__phone-field"></div>
            <div class="fpc-bridge__phone-field"></div>
            <div class="fpc-bridge__phone-btn"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Compare -->
    <section class="fpc-compare page-component-item">
      <div class="fpc-compare__inner">
        <SectionHeader eyebrow="Im Vergleich" :title="[{ text: 'Tools für ausfüllbare PDFs im Vergleich' }]" />
        <div class="fpc-compare__wrap">
          <table class="fpc-compare__table">
            <thead>
              <tr>
                <th></th>
                <th class="is-us">Formester</th>
                <th>Adobe Acrobat</th>
                <th>Sejda</th>
                <th>PDF24</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Preis</td>
                <td class="is-us">Kostenlos</td>
                <td>Ab 12,99 $ pro Monat</td>
                <td>Free-Tarif</td>
                <td>Kostenlos</td>
              </tr>
              <tr>
                <td>Konto nötig</td>
                <td class="is-us">No</td>
                <td>Yes</td>
                <td>No</td>
                <td>No</td>
              </tr>
              <tr>
                <td>Datei bleibt auf Ihrem Gerät</td>
                <td class="is-us">Yes</td>
                <td>Nur Desktop</td>
                <td>Wird hochgeladen</td>
                <td>Wird hochgeladen</td>
              </tr>
              <tr>
                <td>Nutzungslimits</td>
                <td class="is-us">None</td>
                <td>None</td>
                <td>3 Aufgaben pro Stunde</td>
                <td>None</td>
              </tr>
              <tr>
                <td>Wasserzeichen</td>
                <td class="is-us">None</td>
                <td>None</td>
                <td>None</td>
                <td>None</td>
              </tr>
              <tr>
                <td>Antworten online sammeln</td>
                <td class="is-us">Ja, kostenlos</td>
                <td>Adobe Sign, kostenpflichtig</td>
                <td>No</td>
                <td>No</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="fpc-compare__note">
          Angaben zu den Wettbewerbern, wie sie im September 2026 auf deren Websites standen. Alle Preise in US-Dollar.
          Sagen Sie uns Bescheid, falls sich etwas geändert hat.
        </p>
      </div>
    </section>

    <FaqSection
      class="page-component-item"
      :title="[{ text: 'Fragen zu ausfüllbaren PDFs' }]"
      :faq-list="faqs"
      :description-fallback="false"
    />

    <section class="fpc-related page-component-item">
      <div class="fpc-related__inner">
        <SectionHeader eyebrow="Weiterlesen" :title="[{ text: 'Anleitungen zu PDF-Formularen' }]" spacing="none" />
        <ul class="fpc-related__list">
          <li v-for="g in guides" :key="g.href">
            <NuxtLink :to="lp(g.href)">{{ g.title }}</NuxtLink>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  Lock,
  CircleCheck,
  Infinity,
  FileCheck,
  ArrowRight,
  RectangleHorizontal,
  AlignLeft,
  SquareCheck,
  CircleDot,
  ChevronDown,
  Calendar,
  PenLine,
  Bookmark,
} from '@lucide/vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import FillablePdfEditor from '@/components/tools/pdf/FillablePdfEditor.vue'
import { useToolAnalytics } from '@/composables/useToolAnalytics'

const config = useRuntimeConfig()
const lp = useLocalePath()
const toolStarted = ref(false)
const bookmarkMsg = ref('')
/** Browsers cannot add bookmarks from a page; show the shortcut for this OS instead. */
function bookmark() {
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
  bookmarkMsg.value = `Drücken Sie ${mac ? '⌘' : 'Strg'} + D, um diese Seite als Lesezeichen zu speichern`
  setTimeout(() => (bookmarkMsg.value = ''), 4000)
}
const stripHref = computed(
  () => `${config.public.appUrl}/users/sign_up?utm_source=pdf-tool&utm_medium=tool-strip&locale=de`,
)
const { track } = useToolAnalytics()
function stripClick() {
  track('pdf_tool_bridge_click', { target: 'tool-strip' })
}
const signupHref = computed(
  () => `${config.public.appUrl}/users/sign_up?utm_source=pdf-tool&utm_medium=bridge-section&locale=de`,
)

const howCards = [
  {
    tag: 'Schritt 1',
    title: 'PDF öffnen',
    body: 'Ziehen Sie es hinein. Die Seiten erscheinen als Ihre Arbeitsfläche. Hat es schon Felder, sind sie sofort bearbeitbar. Oder beginnen Sie mit einer leeren Letter- oder A4-Seite.',
  },
  {
    tag: 'Schritt 2',
    title: 'Felder platzieren',
    body: 'Ziehen Sie Textfelder, Checkboxen, Radiogruppen, Dropdowns, Datumsfelder und Signaturfelder auf die Seite. Benennen Sie sie, machen Sie sie zu Pflichtfeldern, legen Sie Standardwerte fest.',
  },
  {
    tag: 'Schritt 3',
    title: 'Testen, dann herunterladen',
    body: 'Wechseln Sie in den Testmodus und tippen Sie selbst ins Formular. Laden Sie dann ein ausfüllbares PDF herunter oder eine reduzierte Kopie zum Drucken.',
  },
]

const fieldTypes = [
  {
    name: 'Text',
    body: 'Einzeilige Antworten: Namen, E-Mail-Adressen, Beträge. Legen Sie Höchstlänge und Ausrichtung fest.',
    icon: RectangleHorizontal,
    bg: '#f0ebfa',
    fg: '#6434d0',
  },
  {
    name: 'Absatz',
    body: 'Mehrzeiliger Text, der im Feld umbricht, für Notizen und Beschreibungen.',
    icon: AlignLeft,
    bg: '#f0ebfa',
    fg: '#6434d0',
  },
  {
    name: 'Checkbox',
    body: 'Ja/Nein und Mehrfachauswahl. Kann standardmäßig angehakt sein.',
    icon: SquareCheck,
    bg: '#e6faef',
    fg: '#027a48',
  },
  {
    name: 'Radiogruppe',
    body: 'Eine von mehreren Optionen wählen. Radiobuttons mit demselben Namen bilden eine Gruppe.',
    icon: CircleDot,
    bg: '#fef3e2',
    fg: '#dc6803',
  },
  {
    name: 'Dropdown',
    body: 'Eine Liste mit Optionen. Eigene Eingaben lassen sich optional erlauben.',
    icon: ChevronDown,
    bg: '#e8f1fd',
    fg: '#175cd3',
  },
  {
    name: 'Datum',
    body: 'Ein Textfeld mit einem Zeichen pro Kästchen und einem Formathinweis.',
    icon: Calendar,
    bg: '#e4f7f5',
    fg: '#0e9384',
  },
  {
    name: 'Signatur',
    body: 'Ein echtes Signaturfeld. Acrobat zeigt „Hier unterschreiben“, andere Viewer zeigen das Feld.',
    icon: PenLine,
    bg: '#fdf2fa',
    fg: '#c11574',
  },
]

const faqs = [
  {
    id: 'what',
    question: 'Was ist ein ausfüllbares PDF?',
    answer:
      'Ein PDF mit interaktiven Formularfeldern (AcroForm-Feldern), in die man in einem PDF-Viewer tippen, Häkchen setzen und Optionen auswählen kann, um es danach zu speichern oder zu drucken. Ein normales PDF ist ein festes Bild einer Seite, ein ausfüllbares PDF hat darüber lebendige Eingabefelder.',
  },
  {
    id: 'how',
    question: 'Wie mache ich ein vorhandenes PDF ausfüllbar?',
    answer:
      'Ziehen Sie das PDF in das Tool oben. Jede Seite erscheint als Arbeitsfläche. Ziehen Sie Felder von links an die Stellen, die ausgefüllt werden sollen, benennen Sie sie und laden Sie die Datei herunter. Der ursprüngliche Inhalt bleibt unverändert, die Felder liegen als echte Widgets darüber.',
  },
  {
    id: 'acrobat',
    question: 'Kann ich ein ausfüllbares PDF ohne Adobe Acrobat erstellen?',
    answer:
      'Ja. Dieses Tool schreibt standardkonforme AcroForm-Felder direkt in Ihrem Browser. Das Ergebnis lässt sich in Acrobat Reader, macOS Vorschau, Chrome, Firefox, Edge sowie unter iOS und Android öffnen und ausfüllen.',
  },
  {
    id: 'free',
    question: 'Ist es wirklich kostenlos? Wo ist der Haken?',
    answer:
      'Der PDF-Ersteller ist kostenlos, ohne Konto, ohne Wasserzeichen und ohne Nutzungslimits. Formester verdient Geld mit dem Formular-Builder: Wenn Sie Antworten lieber online sammeln, als PDFs per E-Mail zu verschicken, können Sie Ihr Formular in ein Formester-Formular umwandeln. Das ist optional.',
  },
  {
    id: 'privacy',
    question: 'Wird mein PDF auf einen Server hochgeladen?',
    answer:
      'Nein. Das Lesen des PDFs, das Platzieren der Felder und das Schreiben der neuen Datei passieren in Ihrem Browser. Ihr Dokument wird lokal in diesem Browser gespeichert, damit Sie später weiterarbeiten können. An Formester wird nichts gesendet, es sei denn, Sie erstellen einen Link zum Ausfüllen.',
  },
  {
    id: 'existing',
    question: 'Mein PDF hat schon einige Felder. Bleiben sie erhalten?',
    answer:
      'Ja. Vorhandene Textfelder, Checkboxen, Radiogruppen, Dropdowns und Signaturfelder werden importiert, sodass Sie sie neben neuen Feldern verschieben, umbenennen oder löschen können.',
  },
  {
    id: 'sign',
    question: 'Können Personen das PDF unterschreiben?',
    answer:
      'Sie können ein Signaturfeld hinzufügen. Acrobat und Acrobat Reader erkennen es und bieten das Unterschreiben an. Die meisten anderen Viewer zeigen das Feld für eine gezeichnete oder getippte Unterschrift. Für rechtsverbindliche E-Signaturen mit Prüfpfad sammeln Sie das Formular stattdessen über Formester.',
  },
  {
    id: 'flatten',
    question: 'Was ist eine reduzierte Kopie (Flattened Copy)?',
    answer:
      'Eine Version, in der die Felder wieder in statischen Seiteninhalt umgewandelt sind. Nützlich, wenn Sie eine druckfertige oder archivierte Version möchten, die sich nicht mehr bearbeiten lässt.',
  },
  {
    id: 'limits',
    question: 'Welche Grenzen gibt es?',
    answer:
      'Bis zu 10 MB und 50 Seiten pro PDF, weil alles auf Ihrem eigenen Computer läuft. Wie viele PDFs Sie erstellen, ist nicht begrenzt.',
  },
  {
    id: 'word',
    question: 'Kann ich aus einem Word-Dokument ein ausfüllbares PDF erstellen?',
    answer:
      'Exportieren Sie das Word-Dokument als PDF (Datei → Speichern unter → PDF), ziehen Sie dieses PDF hierher und fügen Sie die Felder hinzu. Das dauert etwa eine Minute.',
  },
]

const guides = [
  { href: '/blog/how-to-add-fillable-fields-in-pdf/', title: 'Ausfüllbare Felder in ein PDF einfügen (Englisch)' },
  { href: '/blog/how-to-make-canva-pdf-fillable/', title: 'Ein Canva-PDF ausfüllbar machen (Englisch)' },
  { href: '/blog/best-pdf-form-creator/', title: 'Die 9 besten Tools für PDF-Formulare im Vergleich (Englisch)' },
  { href: '/blog/how-to-fill-out-pdf-forms-an-easy-step-by-step-guide/', title: 'PDF-Formulare ausfüllen (Englisch)' },
  { href: '/features/document-generation/', title: 'PDFs aus Formularantworten erzeugen (Englisch)' },
]

const pageUrl = 'https://formester.com/de/ausfuellbares-pdf-erstellen/'
const title = 'Ausfüllbares PDF erstellen (kostenlos) | Formester'
const description =
  'Ausfüllbares PDF erstellen: Fügen Sie Textfelder, Checkboxen und Signaturfelder in jedes PDF ein. Kostenlos, ohne Anmeldung und Wasserzeichen, im Browser.'

useLocalizedHead()

useHead({
  title,
  meta: [
    { hid: 'description', name: 'description', content: description },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: pageUrl },
    { hid: 'og:title', property: 'og:title', content: title },
    { hid: 'og:description', property: 'og:description', content: description },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Formester: ausfüllbares PDF kostenlos erstellen' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: title },
    { hid: 'twitter:description', name: 'twitter:description', content: description },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
  link: [{ hid: 'canonical', rel: 'canonical', href: pageUrl }],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://formester.com/#organization',
        name: 'Formester',
        url: 'https://formester.com/',
        logo: 'https://formester.com/formester-logo-meta-image.png',
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
          { '@type': 'ListItem', position: 2, name: 'Kostenlose Tools', item: 'https://formester.com/tools/' },
          { '@type': 'ListItem', position: 3, name: 'Ausfüllbares PDF erstellen', item: pageUrl },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#software`,
        name: 'Formester: ausfüllbares PDF erstellen',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: pageUrl,
        description,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': 'https://formester.com/#organization' },
      },
      {
        '@type': 'HowTo',
        name: 'So machen Sie ein PDF ausfüllbar',
        totalTime: 'PT2M',
        step: howCards.map((c, i) => ({ '@type': 'HowToStep', position: i + 1, name: c.title, text: c.body })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/fillable-pdf-creator.css"></style>
