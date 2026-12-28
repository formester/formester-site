<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      :trustText="PLAN_LINE"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals label="Vertrauen führender Organisationen" showTrustBadges class="page-component-item" />

    <section id="why-conditional-logic" class="cl-intro page-component-item">
      <SectionHeader eyebrow="Warum bedingte Logik" :title="introTitle" :description="introBody" spacing="none" />
      <p class="cl-more">
        Neu bei Regeln? Lesen Sie,
        <a :href="lp('/blog/what-is-conditional-logic-how-to-use-it/')"
          >was bedingte Logik ist, mit Beispielen (Englisch)</a
        >. Sie suchen noch ein Tool?
        <a :href="lp('/blog/best-form-builders-with-conditional-logic/')"
          >Vergleichen Sie Formular-Builder mit bedingter Logik (Englisch)</a
        >
        nach Regeltiefe, Preis und kostenlosen Tarifen.
      </p>
    </section>

    <StickyStepsSection
      id="how-to-add-conditional-logic"
      badge="Anleitung"
      heading="So erstellen Sie ein Formular mit bedingter Logik"
      description="Jede Regel besteht aus zwei Teilen: WENN eine Bedingung zutrifft, DANN passiert etwas. Beides stellen Sie im Formular-Builder per Drop-down zusammen."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows eyebrow="So funktioniert es" :title="rowsTitle" :rows="rows" class="page-component-item" />

    <CardGrid
      id="actions"
      eyebrow="Aktionen"
      :description="actionsDescription"
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="actionsTitle"
      :cards="actionCards"
      class="page-component-item"
    />

    <section id="conditions" class="cl-conditions page-component-item">
      <SectionHeader
        eyebrow="Bedingungen und Operatoren"
        :title="conditionsTitle"
        description="Was Sie prüfen können, hängt vom Fragetyp ab. Regeln verweisen auf das Feld selbst, nicht auf seine Beschriftung, daher bricht eine Regel nie, wenn Sie eine Frage umbenennen."
      />
      <div class="cl-conditions__grid">
        <dl class="cl-ops">
          <div v-for="op in operators" :key="op.type" class="cl-ops__row">
            <dt>{{ op.type }}</dt>
            <dd>{{ op.ops }}</dd>
          </div>
        </dl>
        <div class="cl-combine">
          <h3>Kombinieren und vergleichen</h3>
          <ul>
            <li>
              Ab dem {{ PLAN_NAME }}-Tarif kann eine Regel mehrere Bedingungen haben. <strong>UND</strong> bedeutet:
              Jede Bedingung muss zutreffen. <strong>ODER</strong> bedeutet: Eine genügt.
            </li>
            <li>
              Mit <strong>Gruppe hinzufügen</strong> mischen Sie beides, zum Beispiel: Tarif ist Business UND (Land ist
              Deutschland ODER Land ist Frankreich).
            </li>
            <li>
              Geben Sie <strong>@</strong> ein, um eine Antwort mit einem anderen Feld oder einer Variablen statt mit
              einem festen Wert zu vergleichen.
            </li>
            <li>
              Auch Werte aus dem Formularlink können Regeln steuern, über
              <a :href="lp('/features/pre-fill-fields/')">vorausgefüllte Felder (Englisch)</a>.
            </li>
          </ul>
          <a :href="HELP_GROUPS_URL" class="cl-combine__link">Anleitung zu gruppierten Regeln lesen (Englisch)</a>
        </div>
      </div>
    </section>

    <section id="ai" class="cl-ai page-component-item">
      <div class="cl-ai__card">
        <span class="cl-ai__eyebrow">Mit KI erstellen</span>
        <h2 class="cl-ai__title">Regeln in einfachen Worten schreiben</h2>
        <p>
          Ein langes Formular mit vielen Regeln? Klicken Sie im Regelbereich auf <strong>Mit KI erstellen</strong> und
          beschreiben Sie, was passieren soll, zum Beispiel: Firmenfelder anzeigen, wenn jemand Business wählt. Jede
          Regel kommt als Vorschlag zurück, den Sie annehmen oder ablehnen, und widersprüchliche Regeln werden markiert.
          Von der KI geschriebene Regeln gibt es ab dem {{ PLAN_NAME }}-Tarif.
        </p>
        <a :href="lp('/build-conditional-logic-forms-with-ai/')" class="cl-ai__link">
          So schreibt die KI bedingte Logik aus einem Prompt (Englisch) <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>

    <CardGrid
      id="templates"
      eyebrow="Vorlagen"
      :description="templatesDescription"
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <div id="compare" class="cl-compare page-component-item">
      <ComparisonTable
        eyebrow="Vergleich"
        description="Google Forms und Microsoft Forms können verzweigen, aber nur von einer Antwort zum nächsten Abschnitt oder zur nächsten Frage."
        colUs="Formester"
        colThem="Google Forms"
        colThem2="Microsoft Forms"
        :title="compareTitle"
        :rows="compareRows"
      />
      <p class="cl-compare-more">
        Sie bleiben bei Google Forms? So können Sie dort
        <a :href="lp('/blog/how-to-add-conditional-questions-in-google-forms/')"
          >bedingte Fragen in Google Forms hinzufügen (Englisch)</a
        >. Bereit für den Wechsel? Formester importiert ein Google-Formular samt Abschnittssprüngen, siehe die
        <a :href="lp('/google-forms-alternative/')">Google-Forms-Alternative</a>. Sie kommen von Typeform oder Jotform?
        Vergleichen Sie Formester als <a :href="lp('/typeform-alternative/')">Typeform-Alternative</a> oder als
        <a :href="lp('/jotform-alternative/')">Jotform-Alternative</a>.
      </p>
    </div>

    <TestimonialsV2
      version="feature"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      :badge="PLAN_LINE"
      heading="Erstellen Sie ein Formular, das sich jedem anpasst"
      description="Regel hinzufügen, Aktion wählen, jeden Pfad in der Vorschau prüfen und veröffentlichen."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const PAGE_URL = 'https://formester.com/de/formular-mit-bedingter-logik/'
const HELP_URL = 'https://help.formester.com/en/article/conditional-logic-m1mges/'
const HELP_GROUPS_URL = 'https://help.formester.com/en/article/grouped-rules-1028wc4/'
const META_TITLE = 'Formular mit bedingter Logik erstellen | Formester'
const META_DESCRIPTION =
  'Formular mit bedingter Logik kostenlos erstellen: Fragen je nach Antwort ohne Code ein- oder ausblenden. UND/ODER-Regeln und Berechnungen ab dem Personal-Tarif.'

// Plan split for form logic. Every plan runs basic rules: one condition that shows or hides questions.
// Everything else is advanced and starts on PLAN_NAME. Source: formester-app app/services/basic_rules.rb.
const PLAN_NAME = 'Personal'
const PLAN_PRICE = '12'
const PLAN_LINE = `Einfache Logik ist kostenlos. Erweiterte Logik ab ${PLAN_PRICE} $ pro Monat bei jährlicher Abrechnung`
const FREE_LOGIC = 'Fragen ein- oder ausblenden, mit beliebig vielen Regeln mit je einer Bedingung.'
const ADVANCED_LOGIC =
  'Bedingungen mit UND, ODER und Gruppen kombinieren, Seiten überspringen, Fragen zu Pflichtfeldern machen, Summen berechnen und verschiedene Abschlüsse zeigen.'
const PLAN_FAQ_ANSWER = `Formester bietet bedingte Logik in jedem Tarif. Im Free-Tarif blenden Sie Fragen je nach Antwort ein oder aus, ohne Limit für Regeln, Formulare oder Antworten. Jede Regel prüft eine Bedingung. Der ${PLAN_NAME}-Tarif, ab ${PLAN_PRICE} $ pro Monat bei jährlicher Abrechnung, bringt erweiterte Logik: UND/ODER-Bedingungen und Gruppen, Seiten überspringen, Pflichtfelder, Berechnungen und verschiedene Dankeseiten.`

// Hero.
const heroMockupHtml =
  "\u003Cstyle>.cl-opt{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;border-radius:999px;padding:5px 11px;border:1px solid #eaecf0;color:#697586;}.cl-opt .cl-dot{width:10px;height:10px;border-radius:50%;border:2px solid #d0d5dd;flex-shrink:0;}.cl-yes{border-color:#6434d0;background:#f0ebfa;color:#101828;animation:clYes 5s infinite;}.cl-yes .cl-dot{border-color:#6434d0;border-width:3px;animation:clDotYes 5s infinite;}.cl-no{animation:clNo 5s infinite;}.cl-no .cl-dot{animation:clDotNo 5s infinite;}.cl-field{display:grid;grid-template-rows:1fr;opacity:1;animation:clField 5s ease-in-out infinite;}.cl-field>div{overflow:hidden;min-height:0;}.cl-rule{animation:clRule 5s infinite;}@keyframes clYes{0%,40%,100%{border-color:#6434d0;background:#f0ebfa;color:#101828;}52%,88%{border-color:#eaecf0;background:#fff;color:#697586;}}@keyframes clDotYes{0%,40%,100%{border-color:#6434d0;border-width:3px;}52%,88%{border-color:#d0d5dd;border-width:2px;}}@keyframes clNo{0%,40%{border-color:#eaecf0;background:#fff;color:#697586;}52%,88%{border-color:#6434d0;background:#f0ebfa;color:#101828;}100%{border-color:#eaecf0;background:#fff;color:#697586;}}@keyframes clDotNo{0%,40%{border-color:#d0d5dd;border-width:2px;}52%,88%{border-color:#6434d0;border-width:3px;}100%{border-color:#d0d5dd;border-width:2px;}}@keyframes clField{0%,40%,100%{grid-template-rows:1fr;opacity:1;}52%,88%{grid-template-rows:0fr;opacity:0;}}@keyframes clRule{0%,40%,100%{opacity:1;}52%,88%{opacity:.3;}}@media (prefers-reduced-motion:reduce){.cl-yes,.cl-no,.cl-field,.cl-rule,.cl-yes .cl-dot,.cl-no .cl-dot{animation:none !important;}}\u003C/style><div style='max-width:560px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>app.formester.com · Logik</span></div><div style='padding:16px 16px 18px;text-align:left;'><div style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;margin-bottom:7px;'>Regel</div><div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;background:#fbfaff;border:1px solid #eee9fb;border-radius:10px;padding:11px 12px;'><span style='font-size:11px;font-weight:700;color:#472594;'>WENN</span><span style='font-size:11px;font-weight:600;color:#101828;background:#fff;border:1px solid #eaecf0;border-radius:6px;padding:3px 8px;'>Bestandskunde</span><span style='font-size:11px;color:#697586;'>ist</span><span style='font-size:11px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:6px;padding:3px 8px;'>Ja</span><span style='color:#b9a6ec;font-weight:700;'>&#8594;</span><span style='font-size:11px;font-weight:700;color:#472594;'>ANZEIGEN</span><span style='font-size:11px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:6px;padding:3px 8px;'>Kunden-ID</span></div><div style='height:1px;background:#f2f4f7;margin:15px 0;'></div><div style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;margin-bottom:10px;'>Das sehen Befragte</div><div style='display:flex;flex-direction:column;gap:11px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:8px;'>Sind Sie Bestandskunde?</div><div style='display:flex;gap:8px;'><span class='cl-opt cl-yes'><span class='cl-dot'></span>Ja</span><span class='cl-opt cl-no'><span class='cl-dot'></span>Nein</span></div></div><div class='cl-field'><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 13px;background:#fbfaff;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Kunden-ID</div><div style='font-size:13px;color:#101828;'>FM-4827</div></div></div></div></div></div>"
const heroBadge = { text: 'Bedingte Logik', tag: 'Kostenlos', link: '#how-to-add-conditional-logic' }
const heroTitle = [
  { text: 'Formular mit ', highlight: false, color: '#475467', bold: false },
  { text: 'bedingter Logik erstellen', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Formulare, die sich jeder Antwort anpassen. Mit Formester erstellen Sie ein Formular mit bedingter Logik: Fragen ein-, ausblenden oder überspringen, je nachdem, was Leute wählen, mit Regeln, die Sie per Drop-down auswählen. Ohne Code.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true },
  { link: 'https://youtu.be/ZDU-YOyvXEU', text: 'Demo ansehen', type: 'Secondary', showArrow: false },
]

// Section: why.
const introTitle = [
  { text: 'Fragen Sie nur, was ', highlight: false, color: '#475467', bold: false },
  { text: 'für jede Person gilt', highlight: true, color: '#475467', bold: false },
]
const introBody =
  'Menschen brechen Formulare ab, wenn sie an Fragen vorbeiscrollen müssen, die sie nicht betreffen. Mit Regeln sieht eine Neukundin nie die Kontofragen, und eine Umfrage überspringt die Seiten, die nicht passen. Das Formular wird für jede Person kürzer, und Ihre Antworten enthalten nur, was zählt.'

// Section: how to.
const STEP_SHOTS = {
  open: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/5fe6a7a426a1c75b_conditional-logic-advanced-tab.webp',
    width: 1440,
    height: 900,
    alt: 'Formester Formular-Builder, Reiter „Erweitert“, mit „Conditional logic and rules“ ganz oben in der Liste',
  },
  condition: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/df1ce6faf452cc79_conditional-logic-and-or-group.webp',
    width: 1440,
    height: 1308,
    alt: 'Regel-Editor: Wenn „existing customer“ gleich Yes ist UND in einer Gruppe „company size“ größer als 50 ODER „department“ gleich Billing ist, dann die Rechnungsfelder zu Pflichtfeldern machen',
  },
  actions: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/30e4f6257c2c6ba4_conditional-logic-rule-show-field.webp',
    width: 1440,
    height: 808,
    alt: 'Eine Regel mit zwei Aktionen: Wenn „existing customer“ gleich Yes ist, „Account ID“ anzeigen und zum Pflichtfeld machen',
  },
  publish: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/61c32ce204c26a38_conditional-logic-live-form-before-after.webp',
    width: 1440,
    height: 888,
    alt: 'Live-Formular im Vergleich: Bei der Antwort No wird „Account ID“ ausgeblendet, bei Yes erscheint das Pflichtfeld „Account ID“',
  },
}
const stepShot = (shot) =>
  shot
    ? `<img src='${shot.src}' alt='${shot.alt}' width='${shot.width}' height='${shot.height}' loading='lazy' class='cl-step-img' />`
    : ''
const howButtons = [
  { link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true },
  { link: HELP_URL, text: 'Einrichtungsanleitung lesen (Englisch)', type: 'Secondary', showArrow: false },
]
const howSteps = [
  {
    title: 'Bedingte Logik und Regeln öffnen',
    description:
      'Öffnen Sie Ihr Formular im Builder, wechseln Sie zum Reiter „Erweitert“ und klicken Sie auf „Bedingte Logik und Regeln“. Klicken Sie dann auf „Regel hinzufügen“.',
    rawHtml: stepShot(STEP_SHOTS.open),
  },
  {
    title: 'Bedingung hinzufügen',
    description: `Wählen Sie eine Frage, einen Operator wie „ist gleich“ oder „enthält“ und einen Wert. Ab dem ${PLAN_NAME}-Tarif fügen Sie weitere Bedingungen mit UND oder ODER hinzu oder fassen einige in einer Gruppe zusammen.`,
    rawHtml: stepShot(STEP_SHOTS.condition),
  },
  {
    title: 'Aktionen wählen',
    description: `Legen Sie fest, welche Fragen ein- oder ausgeblendet werden, wenn die Bedingung zutrifft. Ab dem ${PLAN_NAME}-Tarif können Sie auch zu einer Seite springen, eine Frage zum Pflichtfeld machen und mehr. Eine Regel kann mehrere Aktionen ausführen.`,
    rawHtml: stepShot(STEP_SHOTS.actions),
  },
  {
    title: 'Vorschau prüfen und veröffentlichen',
    description:
      'Öffnen Sie die Vorschau und beantworten Sie das Formular auf verschiedene Arten, um jeden Pfad zu prüfen. Veröffentlichen Sie es dann und teilen Sie den Link.',
    rawHtml: stepShot(STEP_SHOTS.publish),
  },
]

// Section: three visual examples.
const rowsTitle = [
  { text: 'Drei Wege, wie Logik', highlight: false, color: '#475467', bold: false },
  { text: 'ein Formular verändert', highlight: true, color: '#475467', bold: false },
]
const rows = [
  {
    kicker: 'Verzweigung',
    title: 'Zur passenden Seite springen',
    body: 'Schicken Sie Befragte an Seiten vorbei, die nicht für sie gelten, damit aus einer langen Umfrage eine kurze, passende wird.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;'><div style='display:flex;align-items:center;gap:8px;'><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #6434d0;background:#f0ebfa;border-radius:8px;padding:8px 12px;'>Seite 1</span><span style='flex:1;height:2px;background:#6434d0;border-radius:2px;position:relative;'></span><span style='font-size:11px;color:#98a2b3;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 12px;text-decoration:line-through;'>Seite 2</span><span style='flex:1;height:2px;background:#6434d0;border-radius:2px;'></span><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #6434d0;background:#f0ebfa;border-radius:8px;padding:8px 12px;'>Seite 3</span></div><div style='margin-top:9px;font-size:11px;color:#472594;text-align:center;'>Seite 2 wird bei dieser Antwort übersprungen</div></div>",
  },
  {
    kicker: 'Einblenden',
    title: 'Folgefragen einblenden',
    body: 'Wenn eine Antwort mehr Details braucht, zeigen Sie die Folgefrage nur dann, statt das Formular für alle zu überladen.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:9px;'><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12px;color:#101828;display:flex;justify-content:space-between;'><span>Hat das Ihr Problem gelöst?</span><span style='font-weight:600;color:#d92d20;'>Nein</span></div><div style='display:flex;align-items:center;gap:7px;font-size:11px;color:#472594;padding-left:8px;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2'><path d='M12 5v14M5 12l7 7 7-7'/></svg>blendet ein</div><div style='border:1px solid #6434d0;border-radius:9px;padding:9px 11px;font-size:12px;color:#101828;box-shadow:0 0 0 4px #f0ebfa;'>Was ist schiefgelaufen?</div></div>",
  },
  {
    kicker: 'Ein- und ausblenden',
    title: 'Ausblenden, was nicht zutrifft',
    body: 'Wählen Sie die Bedingungen und legen Sie fest, welche Felder ausgeblendet werden. Befragte sehen nur, was für sie gedacht ist.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:center;gap:9px;font-size:12px;color:#101828;'><span style='width:30px;height:18px;border-radius:999px;background:#6434d0;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span>Firmengröße&nbsp;·&nbsp;<span style='color:#027a48;font-weight:600;'>sichtbar</span></div><div style='display:flex;align-items:center;gap:9px;font-size:12px;color:#697586;'><span style='width:30px;height:18px;border-radius:999px;background:#e4e7ec;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span>USt-IdNr.&nbsp;·&nbsp;ausgeblendet</div></div>",
  },
]

// Section: every action type.
const actionsTitle = [
  { text: 'Alles, was eine Regel ', highlight: false, color: '#475467', bold: false },
  { text: 'kann', highlight: true, color: '#475467', bold: false },
]
const actionsDescription = `Eine Regel kann eine Aktion ausführen oder mehrere gleichzeitig. Fragen ein- und ausblenden geht in jedem Tarif. Die anderen Aktionen gehören zur erweiterten Logik, ab dem ${PLAN_NAME}-Tarif.`
const actionCards = [
  {
    tag: 'Ein- / ausblenden',
    tagColor: 'violet',
    title: 'Felder und Seiten ein- oder ausblenden',
    body: `Zeigen Sie eine Frage nur, wenn sie zutrifft. Auch Überschriften, Bilder und Zahlungsfelder lassen sich ein- oder ausblenden. Ab dem ${PLAN_NAME}-Tarif können Sie auch ganze Seiten ein- oder ausblenden.`,
  },
  {
    tag: 'Überspringen',
    tagColor: 'blue',
    title: 'Zu einer Seite oder einem Abschluss springen',
    body: 'Wenn jemand auf „Weiter“ klickt, geht es zu einer späteren Seite oder direkt zur Dankeseite.',
  },
  {
    tag: 'Pflichtfeld',
    tagColor: 'green',
    title: 'Eine Frage zum Pflichtfeld machen',
    body: 'Verlangen Sie eine Antwort nur in bestimmten Fällen, zum Beispiel einen Grund, wenn jemand „Sonstiges“ wählt.',
  },
  {
    tag: 'Validierung',
    tagColor: 'amber',
    title: 'Eigene Fehlermeldung anzeigen',
    body: 'Halten Sie Befragte mit Ihrer eigenen Meldung auf, solange eine Bedingung zutrifft, zum Beispiel wenn zwei E-Mail-Adressen nicht übereinstimmen.',
  },
  {
    tag: 'Optionen',
    tagColor: 'rose',
    title: 'Antwortoptionen ausblenden',
    body: 'Entfernen Sie Auswahlmöglichkeiten, die nicht passen, aus einer Dropdown-, Checkbox- oder Multiple-Choice-Frage, oder Zeilen und Spalten in einer Matrix.',
  },
  {
    tag: 'Abschlüsse',
    tagColor: 'violet',
    title: 'Eine andere Dankeseite anzeigen',
    body: 'Schicken Sie jede Person zum Abschluss, der zu ihren Antworten passt. Jeder Abschluss kann auf eine eigene URL weiterleiten, etwa auf eine Buchungsseite.',
  },
  {
    tag: 'Aussortieren',
    tagColor: 'blue',
    title: 'Antwort nicht speichern',
    body: 'Schicken Sie Personen, die nicht infrage kommen, zu einem Abschluss und aktivieren Sie „Antwort nicht speichern“, damit der Eintrag nie gespeichert wird.',
  },
  {
    tag: 'Berechnungen',
    tagColor: 'green',
    title: 'Laufende Summen und Punktzahlen führen',
    body: 'Addieren, subtrahieren, multiplizieren oder dividieren Sie eine Variable, während Leute antworten, und zeigen Sie das Ergebnis an oder nutzen Sie es als Zahlungsbetrag.',
    link: lp('/features/calculating-fields/'),
    linkText: 'Berechnungsfelder (Englisch)',
  },
  {
    tag: 'E-Mails',
    tagColor: 'amber',
    title: 'E-Mails je nach Antworten senden',
    body: 'Benachrichtigen Sie die richtige Person im Team oder senden Sie den Befragten eine automatische Antwort, nur wenn ihre Antworten zu einer Regel passen.',
    link: lp('/features/email-notification-for-form-submission/'),
    linkText: 'E-Mail-Benachrichtigungen (Englisch)',
  },
]

// Section: operators by field type.
const conditionsTitle = [
  { text: 'Bedingungen, die Sie ', highlight: false, color: '#475467', bold: false },
  { text: 'prüfen können', highlight: true, color: '#475467', bold: false },
]
const operators = [
  {
    type: 'Text, E-Mail, URL, Adresse, Datum und Uhrzeit',
    ops: 'ist gleich, ist nicht gleich, enthält, enthält nicht, ist leer, ist ausgefüllt',
  },
  {
    type: 'Zahlen, Berechnungen, Quiz-Punktzahl und Variablen',
    ops: 'gleich, ungleich, größer als, kleiner als, mindestens, höchstens',
  },
  { type: 'Sterne- und Skalenbewertungen', ops: 'gleich, ungleich, größer als, kleiner als, ist leer, ist ausgefüllt' },
  { type: 'Multiple Choice und Dropdown', ops: 'ist gleich, ist nicht gleich, ist leer, ist ausgefüllt' },
  { type: 'Checkboxen und Mehrfachauswahl', ops: 'dasselbe, plus „enthält“ und „enthält nicht“' },
  { type: 'E-Mail oder Telefon mit aktivierter Verifizierung', ops: 'ist verifiziert' },
]

// Section: templates whose public form ships real rules.
const templatesDescription = `Diese Vorlagen enthalten bereits funktionierende Regeln. Öffnen Sie eine, sehen Sie, wie jede Regel aufgebaut ist, und passen Sie sie an Ihr Formular an. Alle nutzen erweiterte Logik, die ab dem ${PLAN_NAME}-Tarif läuft. Die Vorlagen sind auf Englisch.`
const templatesTitle = [
  { text: 'Vorlagen mit ', highlight: false, color: '#475467', bold: false },
  { text: 'integrierter Logik', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'Bestellungen',
    tagColor: 'violet',
    title: 'Produktbestellformular für eine Bäckerei',
    body: 'Blendet Felder aus, die nicht zutreffen, und addiert jeden Artikel zu einer laufenden Summe. Einige Regeln nutzen ODER, um auf eine von mehreren Antworten zu reagieren.',
    link: lp('/templates/bakery-product-order-form-12962/'),
    linkText: 'Bäckerei-Bestellformular öffnen',
  },
  {
    tag: 'Zahlungen',
    tagColor: 'green',
    title: 'Online-Essensbestellformular mit Stripe',
    body: 'Fügt jedes Gericht einer Variablen hinzu, und diese Summe belastet Stripe.',
    link: lp('/templates/stripe-online-food-order-form-21581/'),
    linkText: 'Essensbestellformular öffnen',
  },
  {
    tag: 'Bewerbungen',
    tagColor: 'blue',
    title: 'Bewerbungsformular für Sicherheitspersonal',
    body: 'Zeigt Folgefragen je nach früheren Antworten und überspringt Seiten, die für die Bewerbenden nicht gelten.',
    link: lp('/templates/security-job-application-form-17394/'),
    linkText: 'Bewerbungsformular öffnen',
  },
  {
    tag: 'Umfragen',
    tagColor: 'amber',
    title: 'Umfrage zum Produktfeedback',
    body: 'Springt je nach früheren Antworten zu verschiedenen Seiten, sodass jede Person eine kürzere Umfrage bekommt.',
    link: lp('/templates/product-feedback-survey-703/'),
    linkText: 'Feedback-Umfrage öffnen',
  },
  {
    tag: 'Berichte',
    tagColor: 'rose',
    title: 'Tagesbericht für die Baustelle',
    body: 'Zeigt ein zusätzliches Feld, wenn es gebraucht wird, und macht es zum Pflichtfeld, damit diese Angabe nicht fehlt.',
    link: lp('/templates/construction-daily-report-template/'),
    linkText: 'Tagesbericht öffnen',
  },
  {
    tag: 'Bestellungen',
    tagColor: 'violet',
    title: 'Individuelles T-Shirt-Bestellformular',
    body: 'Blendet Felder aus, die nicht zu den gewählten Optionen passen, mit ODER-Bedingungen.',
    link: lp('/templates/customizable-tshirt-order-form-12955/'),
    linkText: 'T-Shirt-Bestellformular öffnen',
  },
]

// Section: comparison.
const compareTitle = [
  { text: 'Formester im Vergleich zu Google Forms und ', highlight: false, color: '#475467', bold: false },
  { text: 'Microsoft Forms', highlight: true, color: '#475467', bold: false },
]
const compareRows = [
  {
    feature: 'Einzelne Frage ein- oder ausblenden',
    us: 'Ja',
    them: 'Nein, nur ganze Abschnitte',
    them2: 'Nur, indem man daran vorbei verzweigt',
  },
  {
    feature: 'Wohin ein Sprung führen kann',
    us: 'Zu jeder späteren Seite oder jedem Abschluss',
    them: 'Zu einem anderen Abschnitt oder zum Absenden',
    them2: 'Zu einer späteren Frage oder zum Ende',
  },
  {
    feature: 'Fragen, die Logik auslösen können',
    us: 'Text, Zahl, Auswahl, Bewertung, Datum und mehr',
    them: 'Nur Multiple Choice und Dropdown',
    them2: 'Eine Verzweigung pro Antwortoption',
  },
  {
    feature: 'Bedingungen mit UND / ODER kombinieren',
    us: 'Ja, mit verschachtelten Gruppen',
    them: 'Nein',
    them2: 'Nein',
  },
  {
    feature: 'Laufende Summen und Preise',
    us: 'Berechnungsfeld und Variablen',
    them: 'Nur Quiz-Bewertung',
    them2: 'Nur Quiz-Bewertung',
  },
  {
    feature: 'Anderer Abschluss je nach Antwort',
    us: 'Ja, und jeder kann weiterleiten',
    them: 'Eine Bestätigungsmeldung',
    them2: 'Eine Dankesmeldung',
  },
]

const testimonialsHeading = [
  { text: 'Teams bauen mit Formester intelligentere Formulare', highlight: false, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Ich ziehe meine Formulare von Paperform um, wo ich seit über 4 Jahren Nutzerin bin. Bisher bin ich begeistert von der Software! Die Paperform-Einbettungen und Pop-ups auf meinen Websites und denen meines Mannes habe ich bereits durch Formester-Formulare ersetzt.',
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
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester ist einfach genug für Menschen ohne Programmierkenntnisse und ausgefeilt genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist meiner Meinung nach eine der Stärken dieses Produkts. Außerdem beantwortet der Gründer Fragen und Zweifel persönlich, was nicht alltäglich ist.',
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
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und es dauerte lange, sie zu lernen. Formester dagegen war supereinfach einzurichten, und die Bedienung ist reibungslos! Ich kann es nur empfehlen!',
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
      'Formester ist eines der besten unterschätzten Umfragetools … Es lässt sich extrem anpassen … Der Support ist großartig … Ich empfehle es jedem, der eine Alternative zu den üblichen Formular-Erstellern sucht.',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Ich nutze Formester, um Formulare zu erstellen, und bin rundum beeindruckt. Die Plattform bietet viele Funktionen … Was sie wirklich auszeichnet, ist der hervorragende Kundenservice (Antworten meist innerhalb von 10 Minuten). Auch die Preise sind sehr fair … Absolut empfehlenswert!\n',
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
]

const faqTitle = [{ text: 'Häufige Fragen zur bedingten Logik', highlight: false, color: '#475467', bold: false }]
// Visible FAQ and FAQPage JSON-LD are both built from this array.
const faqList = [
  {
    id: 1,
    header: 'Was ist ein Formular mit bedingter Logik?',
    body: 'Das ist ein Formular, das sich nach den Antworten der Leute richtet. Es blendet Fragen ein oder aus oder überspringt sie, sodass jede befragte Person nur sieht, was für sie gilt.',
  },
  {
    id: 2,
    header: 'Wie erstelle ich ein Formular mit bedingter Logik?',
    body: 'Öffnen Sie Ihr Formular im Formester-Builder, wechseln Sie zum Reiter „Erweitert“ und klicken Sie auf „Bedingte Logik und Regeln“. Fügen Sie eine Regel hinzu, legen Sie die Bedingung fest (Frage, Operator und Wert), wählen Sie eine oder mehrere Aktionen, prüfen Sie die Vorschau und veröffentlichen Sie.',
  },
  {
    id: 3,
    header: 'Was kann bedingte Logik in Formester?',
    body: `In jedem Formester-Tarif kann bedingte Logik Fragen ein- oder ausblenden. Ab dem ${PLAN_NAME}-Tarif kann sie auch Seiten ein- oder ausblenden, zu einer späteren Seite oder einem Abschluss springen, eine Frage zum Pflichtfeld machen, eine eigene Fehlermeldung anzeigen, Antwortoptionen ausblenden, Personen zu einer anderen Dankeseite schicken, Antworten aussortieren, ohne sie zu speichern, laufende Summen führen und E-Mails je nach Antworten senden.`,
  },
  {
    id: 4,
    header: 'Kann ich mehrere Bedingungen mit UND und ODER kombinieren?',
    body: `Ja, ab dem ${PLAN_NAME}-Tarif. Wählen Sie UND, wenn jede Bedingung zutreffen muss, oder ODER, wenn eine genügt. Mit Gruppen mischen Sie beides in einer Regel. Im Free-Tarif prüft jede Regel eine Bedingung. In jedem Tarif können Sie eine Antwort mit einem anderen Feld statt mit einem festen Wert vergleichen.`,
  },
  {
    id: 5,
    header: 'Kann ich Leute je nach Antwort weiterleiten?',
    body: `Ja, ab dem ${PLAN_NAME}-Tarif. Schicken Sie mit einer Regel jede Person zu einer anderen Dankeseite und stellen Sie diesen Abschluss so ein, dass er auf eine URL weiterleitet, zum Beispiel auf eine Buchungsseite oder eine Preisseite.`,
  },
  {
    id: 6,
    header: 'Erfassen durch Logik ausgeblendete Felder weiterhin Daten?',
    body: 'Nein. Antworten in Fragen, die Ihre Regeln ausblenden, werden vor dem Absenden gelöscht und gelangen daher nie in Ihre Antworten, E-Mails oder PDFs. Anders ist es bei einem Feld, das Sie als „Hidden“ (versteckt) markieren, um Werte über den Formularlink zu übergeben: Es erfasst Daten und kann Ihre Regeln steuern.',
  },
  {
    id: 7,
    header: 'Brechen meine Regeln, wenn ich eine Frage umbenenne?',
    body: 'Nein. Regeln verweisen auf die Frage selbst, nicht auf ihre Beschriftung, daher können Sie Fragen jederzeit umbenennen oder umformulieren.',
  },
  {
    id: 8,
    header: 'Welcher kostenlose Formular-Builder hat bedingte Logik?',
    body: PLAN_FAQ_ANSWER,
  },
  {
    id: 9,
    header: 'Kann Google Forms bedingte Logik?',
    body: 'Teilweise. Google Forms kann Leute je nach Antwort zu einem anderen Abschnitt schicken, aber nur bei Multiple-Choice- und Dropdown-Fragen. Einzelne Fragen ein- oder ausblenden oder Bedingungen kombinieren kann es nicht.',
  },
  {
    id: 10,
    header: 'Hat Microsoft Forms bedingte Logik?',
    body: 'Ja, als Verzweigung. Für jede Antwortoption legen Sie fest, welche Frage als Nächstes kommt, oder das Ende des Formulars. Verzweigungen können nur zu einer späteren Frage führen.',
  },
  {
    id: 11,
    header: 'Funktioniert es auch bei Zahlungsformularen?',
    body: 'Ja. Blenden Sie Zahlungsfelder aus, die nicht zutreffen, und das erste sichtbare belastet. Ein Berechnungsfeld oder eine Variable kann die Summe festlegen.',
  },
  {
    id: 12,
    header: 'Muss ich etwas programmieren?',
    body: `Nein. Sie wählen Bedingungen und Aktionen per Drop-down aus. Ab dem ${PLAN_NAME}-Tarif können Sie auch in einfachen Worten beschreiben, was die Regel tun soll. Die KI erstellt sie für Sie.`,
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Preise ansehen', type: 'White', showArrow: false },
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
    { property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
      { '@type': 'ListItem', position: 2, name: 'Funktionen', item: 'https://formester.com/de/funktionen/' },
      { '@type': 'ListItem', position: 3, name: 'Bedingte Logik', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: [
      { '@type': 'Offer', name: 'Free-Tarif', price: '0', priceCurrency: 'USD', description: FREE_LOGIC },
      {
        '@type': 'Offer',
        name: `${PLAN_NAME}-Tarif`,
        price: PLAN_PRICE,
        priceCurrency: 'USD',
        description: ADVANCED_LOGIC,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style src="../../assets/css/pages/conditional-logic.global.css"></style>

<style scoped src="../../assets/css/pages/conditional-logic.css"></style>
