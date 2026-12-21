<template>
  <div>
    <HeroV2
      description="Erstellen, gestalten und betten Sie ein Canva-Kontaktformular und weitere leistungsstarke Formulare in Ihre Canva-Website ein, in wenigen Minuten und ohne Programmierkenntnisse. Sammeln Sie mit Formester sicher Leads, Feedback und Zahlungen."
      :trustText="`✓ Free-Tarif · ✓ Höhere Einreichungslimits · ✓ Von über ${USER_COUNT} Nutzern verwendet`"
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
      :label="`Über ${TEAM_COUNT} Teams vertrauen Formester beim Erfassen von Daten im Web`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Warum Formester für Canva</span>
                <h2>Warum unser Plugin für Canva-Formulare?</h2>
              </div>
              <div class="fpl-grid fpl-grid--3">
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <circle cx="9" cy="6" r="1" />
                      <circle cx="9" cy="12" r="1" />
                      <circle cx="9" cy="18" r="1" />
                      <circle cx="15" cy="6" r="1" />
                      <circle cx="15" cy="12" r="1" />
                      <circle cx="15" cy="18" r="1" /></svg
                  ></span>
                  <h4>Ausfüllbare Formulare erstellen</h4>
                  <p>
                    Fügen Sie Ihrer Canva-Website ganz ohne Programmierung interaktive, ausfüllbare Formulare hinzu.
                    Passen Sie Farben, Schriften, Layouts und Felder genau an Ihre Marke an.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" /></svg
                  ></span>
                  <h4>Fertige Vorlagen</h4>
                  <p>
                    Sparen Sie Zeit mit fertigen Formularvorlagen für Canva! Wählen Sie zwischen Kontaktformularen,
                    Feedback-Formularen, Anmeldeformularen, Veranstaltungsanmeldungen und mehr.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" /></svg
                  ></span>
                  <h4>Einfach einbetten</h4>
                  <p>
                    Formulare in Canva einzubetten ist ganz einfach! Kopieren Sie den Einbettungscode aus Formester und
                    fügen Sie ihn in Ihre Canva-Website ein.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section fpl-section--grey" id="how">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">So funktioniert es</span>
                <h2>So fügen Sie Ihrer Canva-Website in Minuten Formulare hinzu</h2>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">1</span>
                  <h3>Formular in Formester erstellen</h3>
                  <p>
                    Gestalten Sie Ihr Formular in wenigen Minuten mit dem Drag-and-drop-Formularersteller von Formester
                    oder dem <a :href="lp('/ai-form-generator/')">KI-Formular-Generator</a>. Wählen Sie eine der
                    <a :href="lp('/templates/')">fertigen Vorlagen (Englisch)</a> oder bauen Sie ein eigenes Formular
                    von Grund auf.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_997_615467a3c6.svg"
                    alt="Formular in Formester erstellen"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">2</span>
                  <h3>An Ihre Canva-Website anpassen</h3>
                  <p>
                    Passen Sie Layouts, Farben und Schriften so an, dass sie nahtlos zu Ihrer Canva-Website passen.
                    Ergänzen Sie smarte Funktionen wie bedingte Logik, mehrstufige Formulare und
                    <a :href="lp('/features/file-upload-forms/')">Datei-Uploads (Englisch)</a>.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_1002_00ffc80a3e.svg"
                    alt="An Ihre Canva-Website anpassen"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">3</span>
                  <h3>Formular in Canva einbetten</h3>
                  <p>
                    Sobald Ihr Formular fertig ist, öffnen Sie <strong>Canva Apps</strong> und suchen nach
                    <strong>Formester</strong>. Kopieren Sie die URL Ihres Formulars aus Formester, fügen Sie sie in das
                    Plugin ein und wählen Sie <strong>Zum Design hinzufügen</strong>. Ihr Formular ist sofort in Ihre
                    Canva-Website eingebettet.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/1_7b50914059.svg"
                    alt="Formular in Canva einbetten"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">4</span>
                  <h3>Antworten sammeln und Daten auswerten</h3>
                  <p>
                    Sammeln Sie Einreichungen in Echtzeit! Verfolgen Sie die Antworten mit der
                    <a :href="lp('/features/form-analytics/')">integrierten Formular-Analyse (Englisch)</a> von
                    Formester. Verbinden Sie Ihre Formulare mit Google Sheets, um alles übersichtlich zu ordnen und
                    auszuwerten.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_1004_26e69201de.svg"
                    alt="Antworten sammeln und Daten auswerten"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Erweitert</span>
                <h2>Erweiterte Funktionen des Canva-Formularerstellers</h2>
              </div>
              <div class="fpl-grid">
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <path d="M2 10h20" /></svg
                  ></span>
                  <h4>Sichere Zahlungen entgegennehmen</h4>
                  <p>
                    Machen Sie Ihre Canva-Formulare zu Bestellformularen, Spendenseiten oder Anmeldeformularen, indem
                    Sie
                    <a :href="lp('/features/online-payments/')">sichere Zahlungen über PayPal und Stripe (Englisch)</a>
                    annehmen. Ohne zusätzliche Einrichtung: Aktivieren Sie einfach Zahlungen und legen Sie los!
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg
                  ></span>
                  <h4>E-Mail-Autoresponder</h4>
                  <p>
                    Senden Sie Nutzern nach dem Absenden eines Formulars automatisch Bestätigungs-E-Mails mit dem
                    <a :href="lp('/features/autoresponder-email/')">E-Mail-Autoresponder (Englisch)</a>. Sie können
                    diese E-Mails mit persönlichen Nachrichten, Anhängen oder Hinweisen zum weiteren Vorgehen anpassen.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg
                  ></span>
                  <h4>Spam- und Bot-Schutz</h4>
                  <p>
                    Schützen Sie Ihre Formulare mit reCAPTCHA, Turnstile und
                    <a :href="lp('/features/spam-protection/')">erweitertem Spam-Schutz (Englisch)</a> vor Spam und
                    gefälschten Einreichungen. So erhalten Sie ganz unkompliziert nur echte Antworten.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" /></svg
                  ></span>
                  <h4>DSGVO-konforme Formulare</h4>
                  <p>
                    Halten Sie Nutzerdaten sicher und erfüllen Sie Datenschutzvorgaben. Formester stellt sicher, dass
                    Ihre Formulare den Anforderungen der DSGVO entsprechen, damit Sie Daten mit gutem Gefühl erfassen
                    können.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialWall
      description="Echte Bewertungen von Teams, die mit Formester Daten auf ihren Websites und in ihren Apps erfassen."
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c5_title"
      :pickedReviews="c5_pickedReviews"
      :excludedReviews="c5_excludedReviews"
      class="page-component-item"
    />

    <IntegrationsGrid title="Weitere Plugins entdecken" :integrations="c6_integrations" class="page-component-item" />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Fügen Sie Ihrer Canva-Website noch heute Formulare hinzu"
      description="Erstellen Sie Ihr erstes Formular, betten Sie es in Ihre Canva-Website ein und sammeln Sie im Free-Tarif Leads und Zahlungen."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
const lp = useLocalePath()
import { USER_COUNT, TEAM_COUNT } from '@/constants/userCount.de'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_mockupHtml =
  '<img src="https://formester-strapi.s3.ap-south-1.amazonaws.com/an_illustration_of_formester_s_form_plugin_for_canva_website_201e30c38c.svg" alt="Formester form plugin for a Canva website" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto"/>'
const c0_title = [
  {
    id: 5278,
    text: 'Canva-Kontaktformular erstellen für ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5279,
    text: 'Websites, die konvertieren',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1864,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1865,
    link: '#how',
    text: 'So funktioniert es',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 184,
  text: 'Canva',
  tag: 'Plugins',
  link: lp('/plugins/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c5_title = [
  {
    id: 5274,
    text: 'Beliebt bei Canva-',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5275,
    text: 'Website-Erstellern',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_pickedReviews = []
const c5_excludedReviews = []
const c6_integrations = [
  {
    id: 324,
    name: 'WordPress',
    description: 'Formulare in Ihre WordPress-Website einbetten',
    link: lp('/plugins/wordpress/'),
  },
  {
    id: 325,
    name: 'Shopify',
    description: 'Formulare zu Ihrem Shopify-Shop hinzufügen',
    link: lp('/plugins/shopify-form-builder/'),
  },
  {
    id: 326,
    name: 'Wix',
    description: 'Formulare auf Ihrer Wix-Website einsetzen',
    link: lp('/plugins/wix-forms/'),
  },
]
const c7_title = [
  {
    id: 5276,
    text: 'Häufige Fragen zum ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5277,
    text: 'Canva-Formularersteller',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2838,
    header: 'Kann ich mit Formester interaktive Formulare in Canva erstellen?',
    body: 'Ja. Mit dem Canva-Formularersteller von Formester erstellen Sie interaktive, ausfüllbare Formulare für Ihre Canva-Website, ganz ohne Programmierung. Die Einrichtung dauert nur wenige Minuten.',
    body_markdown:
      'Ja. Mit dem Canva-Formularersteller von Formester erstellen Sie interaktive, ausfüllbare Formulare für Ihre Canva-Website, ganz ohne Programmierung. Die Einrichtung dauert nur wenige Minuten.',
    list: [],
  },
  {
    id: 2839,
    header: 'Wie verbinde ich Canva-Formulare mit Google Sheets?',
    body: 'Sie können Ihre Canva-Formulare über die Integrationen von Formester mit Google Sheets verbinden. Sobald die Integration aktiviert ist, werden alle Einreichungen automatisch in Ihrer Tabelle gespeichert.',
    body_markdown:
      'Sie können Ihre Canva-Formulare über die Integrationen von Formester mit Google Sheets verbinden. Sobald die Integration aktiviert ist, werden alle Einreichungen automatisch in Ihrer Tabelle gespeichert.',
    list: [],
  },
  {
    id: 2842,
    header: 'Unterstützt Formester Datei-Uploads in Canva-Formularen?',
    body: 'Ja. Ihre Besucher können über Ihre Canva-Formulare mit Formester direkt Dateien hochladen, zum Beispiel Bilder, Lebensläufe und PDFs.',
    body_markdown:
      'Ja. Ihre Besucher können über Ihre Canva-Formulare mit Formester direkt Dateien hochladen, zum Beispiel Bilder, Lebensläufe und PDFs.',
    list: [],
  },
  {
    id: 2840,
    header: 'Sind Formester-Formulare in Canva für Mobilgeräte geeignet?',
    body: 'Ja. Alle Formulare, die Sie mit unserem Online-Canva-Formularersteller erstellen, funktionieren reibungslos auf Desktop, Tablet und Smartphone.',
    body_markdown:
      'Ja. Alle Formulare, die Sie mit unserem Online-Canva-Formularersteller erstellen, funktionieren reibungslos auf Desktop, Tablet und Smartphone.',
    list: [],
  },
  {
    id: 2841,
    header: 'Brauche ich Programmierkenntnisse, um Formulare zu meiner Canva-Website hinzuzufügen?',
    body: 'Nein. Sie erstellen Ihr Formular, kopieren den Einbettungscode und fügen ihn in Ihre Canva-Website ein. Technische Kenntnisse sind nicht nötig.',
    body_markdown:
      'Nein. Sie erstellen Ihr Formular, kopieren den Einbettungscode und fügen ihn in Ihre Canva-Website ein. Technische Kenntnisse sind nicht nötig.',
    list: [],
  },
  {
    id: 2843,
    header: 'Wie verhindert Formester Spam in Canva-Formularen?',
    body: 'Formester schützt Ihre Canva-Formulare mit integrierten Werkzeugen wie reCAPTCHA und Turnstile, die Bots blockieren und unerwünschte Einreichungen verringern.',
    body_markdown:
      'Formester schützt Ihre Canva-Formulare mit integrierten Werkzeugen wie reCAPTCHA und Turnstile, die Bots blockieren und unerwünschte Einreichungen verringern.',
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1863,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1862,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]

useLocalizedHead()

const PAGE_URL = 'https://formester.com/de/canva-kontaktformular/'
const TITLE = 'Canva-Kontaktformular erstellen und einbetten | Formester'
const DESCRIPTION =
  'Erstellen Sie ein Canva-Kontaktformular und betten Sie es in Ihre Canva-Website ein. Ohne Code, sicher, DSGVO-konform. Jetzt kostenlos starten.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'
const faqs = [
  {
    q: 'Kann ich mit Formester interaktive Formulare in Canva erstellen?',
    a: 'Ja. Mit dem Canva-Formularersteller von Formester erstellen Sie interaktive, ausfüllbare Formulare für Ihre Canva-Website, ganz ohne Programmierung. Die Einrichtung dauert nur wenige Minuten.',
  },
  {
    q: 'Wie verbinde ich Canva-Formulare mit Google Sheets?',
    a: 'Sie können Ihre Canva-Formulare über die Integrationen von Formester mit Google Sheets verbinden. Sobald die Integration aktiviert ist, werden alle Einreichungen automatisch in Ihrer Tabelle gespeichert.',
  },
  {
    q: 'Unterstützt Formester Datei-Uploads in Canva-Formularen?',
    a: 'Ja. Ihre Besucher können über Ihre Canva-Formulare mit Formester direkt Dateien hochladen, zum Beispiel Bilder, Lebensläufe und PDFs.',
  },
  {
    q: 'Sind Formester-Formulare in Canva für Mobilgeräte geeignet?',
    a: 'Ja. Alle Formulare, die Sie mit unserem Online-Canva-Formularersteller erstellen, funktionieren reibungslos auf Desktop, Tablet und Smartphone.',
  },
  {
    q: 'Brauche ich Programmierkenntnisse, um Formulare zu meiner Canva-Website hinzuzufügen?',
    a: 'Nein. Sie erstellen Ihr Formular, kopieren den Einbettungscode und fügen ihn in Ihre Canva-Website ein. Technische Kenntnisse sind nicht nötig.',
  },
  {
    q: 'Wie verhindert Formester Spam in Canva-Formularen?',
    a: 'Formester schützt Ihre Canva-Formulare mit integrierten Werkzeugen wie reCAPTCHA und Turnstile, die Bots blockieren und unerwünschte Einreichungen verringern.',
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-17T07:13:42.177Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Formester Canva-Formularersteller' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formester Canva-Formularersteller' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'Canva Formular',
        'Canva Formular erstellen',
        'Formular in Canva einbetten',
        'Canva Website Formular',
        'No-Code-Formulare',
      ],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Plugins', item: 'https://formester.com/plugins/' },
      { '@type': 'ListItem', position: 2, name: 'Canva', item: PAGE_URL },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/canva-form-builder.css"></style>
