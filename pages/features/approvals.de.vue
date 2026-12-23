<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Workflows und Freigaben gibt es in jedem Tarif, auch in Free"
      :mockupHtml="heroMockupHtml"
      blobColorA="#ecfdf3"
      blobColorB="#f5eeff"
      blobColorC="#eff8ff"
      class="page-component-item"
    />

    <TrustSeals showTrustBadges class="page-component-item" />

    <StickyStepsSection
      id="how-it-works"
      badge="So funktioniert es"
      heading="So läuft der Freigabeprozess mit Formularen ab"
      description="Das Formular, die genehmigende Person und alles, was nach der Entscheidung passiert, stecken in einem einzigen Workflow. So geht kein Antrag zwischen mehreren Apps verloren."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="multi-level-approvals"
      eyebrow="Mehrstufige und aufeinanderfolgende Freigaben"
      description="Die meisten Anträge brauchen mehr als ein Ja. Fragen Sie in fester Reihenfolge an, geben Sie nur große Anträge an die nächste Ebene weiter oder verlangen Sie die Zustimmung aller."
      :title="patternsTitle"
      :rows="patternRows"
      class="page-component-item"
    />

    <CalloutDiagram
      eyebrow="Der Schritt „Genehmigung“"
      description="Für eine Entscheidung sollte niemand ein Login brauchen oder erst Hintergründe zusammensuchen müssen. Ein Schritt auf der Arbeitsfläche legt fest, wer entscheidet, welche Optionen es gibt und was die Person sieht."
      background="var(--gray-25, #fcfcfd)"
      :title="settingsTitle"
      :mockHtml="settingsMockHtml"
      :pins="settingsPins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Vor und nach der Entscheidung"
      description="Der Schritt „Genehmigung“ liegt auf derselben Arbeitsfläche wie alle anderen Workflow-Schritte. So kann auch die Arbeit rund um die Freigabe von selbst laufen."
      columns="3"
      :title="aroundTitle"
      :cards="aroundCards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Vorlagen für Freigabeformulare"
      description="Ein funktionierendes Beispiel ist schneller angepasst als eine leere Arbeitsfläche. Jede Vorlage enthält das Antragsformular und den Freigabe-Workflow. Tragen Sie Ihre eigenen genehmigenden Personen ein und veröffentlichen Sie. Für PDF-Anhänge brauchen Sie den Business-Tarif. Die Vorlagen sind auf Englisch."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <p class="ap-more">
      Sehen Sie sich alle
      <NuxtLink :to="lp('/workflow-templates/categories/approvals/')"
        >Vorlagen für Freigabe-Workflows (Englisch)</NuxtLink
      >
      an oder lesen Sie, wie <NuxtLink :to="lp('/features/workflows/')">Workflows in Formester (Englisch)</NuxtLink> mit
      E-Mails, KI, Wartezeiten und Webhooks umgehen.
    </p>

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <p class="ap-more ap-more--after-faq">
      Sie geben Anträge mit Gesundheitsdaten frei? Lesen Sie mehr über unseren
      <NuxtLink :to="lp('/hipaa-compliant-form-builder/')">HIPAA-konformen Formular-Builder (Englisch)</NuxtLink>.
    </p>

    <CtaDark
      badge="Workflows gibt es in jedem Tarif"
      heading="Richten Sie noch heute Ihr erstes Freigabeformular ein"
      description="Beginnen Sie mit einer Freigabe-Vorlage, tragen Sie Ihre genehmigenden Personen ein und testen Sie alles an einer echten Einreichung, bevor es live geht."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { ACCENTS } from '@/constants/workflow-steps'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CalloutDiagram from '@/components/v2/CalloutDiagram.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const PAGE_URL = 'https://formester.com/de/freigabe-workflow/'
const META_TITLE = 'Freigabe-Workflow mit Formularen erstellen | Formester'
const META_DESCRIPTION =
  'Formulare mit Freigabe: Senden Sie Anträge an eine oder mehrere Personen, nacheinander oder gleichzeitig. Genehmigen oder ablehnen per E-Mail.'

const GREEN = ACCENTS.approval
const RED = { fg: '#b42318', bg: '#fef3f2' }
const AMBER = ACCENTS.logic

const pill = (text, { fg, bg }) =>
  `<span style='display:inline-block;font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const button = (text, color) =>
  `<span style='display:inline-block;font-size:12px;font-weight:600;color:#fff;background:${color};border-radius:8px;padding:8px 16px;'>${text}</span>`
const answerRow = (label, value) =>
  `<div style='display:flex;justify-content:space-between;gap:12px;font-size:12px;padding:7px 0;border-bottom:1px solid #f2f4f7;'><span style='color:#697586;'>${label}</span><span style='color:#101828;font-weight:500;text-align:right;'>${value}</span></div>`

const node = (accent, label, detail, glyph) => {
  const a = ACCENTS[accent] || accent
  return `<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-left:3px solid ${a.fg};border-radius:10px;padding:9px 11px;box-shadow:0 1px 2px rgba(16,24,40,.05);text-align:left;min-width:0;'><span style='flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:7px;background:${a.bg};color:${a.fg};font-size:13px;font-weight:700;'>${glyph}</span><span style='display:flex;flex-direction:column;min-width:0;'><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.3;'>${label}</span><span style='font-size:11px;color:#697586;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>${detail}</span></span></div>`
}
const connector = `<div style='width:2px;height:14px;background:#d0d5dd;margin:0 auto;'></div>`
// A narrow node for rows of three side by side: no icon, and the text wraps so it fits a phone screen.
const miniNode = (accent, label, detail) => {
  const a = ACCENTS[accent] || accent
  return `<div style='background:#fff;border:1px solid #eaecf0;border-left:3px solid ${a.fg};border-radius:9px;padding:7px 8px;box-shadow:0 1px 2px rgba(16,24,40,.05);text-align:left;min-width:0;'><div style='font-size:11px;font-weight:600;color:#101828;line-height:1.3;'>${label}</div><div style='font-size:10px;color:#697586;line-height:1.35;overflow-wrap:anywhere;'>${detail}</div></div>`
}
const branchLabel = (text, color) =>
  `<div style='text-align:center;line-height:1;'><span style='font-size:10px;font-weight:600;color:${color};background:#fff;border:1px solid #eaecf0;border-radius:999px;padding:2px 8px;'>${text}</span></div>`
const card = (inner, maxWidth = 520) =>
  `<div style='max-width:${maxWidth}px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:8px;text-align:left;'>${inner}</div>`

// Hero: the email an approver gets, with the answers and one button per outcome.
const heroMockupHtml = `<div style='max-width:500px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;text-align:left;'><div style='padding:14px 18px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><div style='font-size:11px;color:#697586;'>Von: finance@yourcompany.com</div><div style='font-size:14px;font-weight:600;color:#101828;margin-top:4px;'>Genehmigung nötig: Bestellantrag von Maya Patel</div></div><div style='padding:18px;'><p style='font-size:13px;color:#344054;margin:0 0 10px;'>Hallo Daniel, bitte prüfen Sie diesen Antrag.</p>${answerRow('Artikel', '2 höhenverstellbare Schreibtische')}${answerRow('Lieferant', 'Office Supply Co.')}${answerRow('Summe', '1.240 $')}${answerRow('Benötigt bis', '15. Januar')}<div style='display:flex;gap:8px;margin-top:16px;'>${button('Genehmigen', '#067647')}${button('Ablehnen', '#dc2626')}</div></div></div>`

const heroBadge = { text: 'Freigaben', tag: 'Workflows', link: null }
const heroTitle = [
  { text: 'Freigabe-Workflow mit Formularen, ', highlight: false, color: '#475467', bold: false },
  { text: 'der die richtige Person erreicht', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Anträge bleiben im Postfach liegen, wenn niemand weiß, wer sie freigibt. Mit einem Freigabe-Workflow in Formester bekommt jede genehmigende Person eine E-Mail mit den Buttons „Genehmigen“ und „Ablehnen“, und der Workflow wartet auf die Antwort. Fragen Sie eine Person, erst die Führungskraft und dann die Finanzabteilung oder eine Gruppe, in der alle zustimmen müssen. Ohne Code und ohne zweites Tool.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true },
  { link: '#how-it-works', text: 'So funktioniert es', type: 'Secondary', showArrow: false },
]

const stepCard = (inner) =>
  `<div style='margin-top:16px;background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;box-shadow:0 1px 2px rgba(16,24,40,.05);display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const howButtons = [{ link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true }]
const howSteps = [
  {
    title: 'Antragsformular erstellen',
    description:
      'Erstellen Sie mit dem Drag-and-drop-Builder ein Freigabeformular für Urlaub, Spesen, Rechnungen oder Einkäufe, oder beginnen Sie mit einer Freigabe-Vorlage. Fragen Sie alles ab, was für die Entscheidung nötig ist, zum Beispiel Betrag und Begründung.',
    rawHtml: stepCard(node('trigger', 'Formular abgesendet', 'Formular für Bestellanträge', '&#9889;')),
  },
  {
    title: 'Schritt „Genehmigung“ hinzufügen',
    description:
      'Öffnen Sie die Arbeitsfläche des Workflows und fügen Sie den Schritt „Genehmigung“ ein. Legen Sie fest, wer genehmigt: Geben Sie eine E-Mail-Adresse ein, wählen Sie ein Teammitglied oder nutzen Sie eine Antwort aus dem Formular, etwa das Feld „E-Mail der Führungskraft“. Wählen Sie dann das Gmail-, Outlook- oder SMTP-Konto, von dem der Antrag gesendet wird.',
    rawHtml: stepCard(
      `<div style='font-size:11px;color:#697586;'>Genehmigende Personen</div><div style='display:flex;flex-wrap:wrap;gap:6px;'>${pill('daniel@yourcompany.com', ACCENTS.email)}${pill('@E-Mail der Führungskraft', ACCENTS.trigger)}</div>`,
    ),
  },
  {
    title: 'Die Entscheidung fällt per E-Mail',
    description:
      'Die genehmigende Person klickt in der E-Mail auf einen Button und bestätigt auf einer kurzen Webseite, auf Wunsch mit Kommentar. Ein Formester-Konto braucht sie nicht.',
    rawHtml: stepCard(
      `<div style='font-size:12px;color:#101828;'>Ihre Antwort</div><div>${pill('Genehmigen', GREEN)}</div><div style='font-size:12px;color:#697586;border:1px solid #eaecf0;border-radius:8px;padding:8px 10px;'>In Ordnung, aber bestellen Sie nächstes Mal beim üblichen Lieferanten.</div>`,
    ),
  },
  {
    title: 'Jede Antwort hat ihren eigenen Pfad',
    description:
      '„Genehmigen“ und „Ablehnen“ sind getrennte Zweige auf der Arbeitsfläche. Bei einer Genehmigung geht eine E-Mail an die Finanzabteilung. Bei einer Ablehnung geht eine E-Mail mit dem Kommentar an die Person, die den Antrag gestellt hat.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:8px;flex-wrap:wrap;'>${pill('Genehmigen &rarr; E-Mail an Finanzen', GREEN)}${pill('Ablehnen &rarr; E-Mail an Antragsteller', RED)}</div>`,
    ),
  },
]

const settingsTitle = [
  { text: 'Alles zur Freigabe ', highlight: false, color: '#475467', bold: false },
  { text: 'in einem Schritt', highlight: true, color: '#475467', bold: false },
]
const settingsMockHtml = `<div style='max-width:360px;margin:0 auto;background-color:#fff;background-image:radial-gradient(#e4e7ec 1px,transparent 1px);background-size:16px 16px;border:1px solid #eaecf0;border-radius:16px;padding:18px;box-shadow:0 12px 40px rgba(15,14,26,.08);'>${node('trigger', 'Formular abgesendet', 'Stundenzettel-Formular', '&#9889;')}${connector}${node('approval', 'Genehmigung', 'Teamleitung prüft die Woche', '&#10003;')}<div style='width:2px;height:12px;background:#d0d5dd;margin:0 auto;'></div><div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;'><div>${branchLabel('Genehmigen', GREEN.fg)}${connector}${miniNode('email', 'E-Mail', 'Lohnbuchhaltung informieren')}</div><div>${branchLabel('Änderungen', AMBER.fg)}${connector}${miniNode('email', 'E-Mail', 'Link zum Bearbeiten')}</div><div>${branchLabel('Ablehnen', RED.fg)}${connector}${miniNode('email', 'E-Mail', 'Beschäftigte informieren')}</div></div></div>`
const settingsPins = [
  {
    label: 'Genehmigende Personen',
    body: 'Geben Sie E-Mail-Adressen ein, wählen Sie Personen aus Ihrer Organisation oder übernehmen Sie eine E-Mail-Adresse aus dem Formular. Alle eingetragenen Personen erhalten den Antrag, und die erste Antwort entscheidet. Wenn alle zustimmen müssen, geben Sie jeder Person einen eigenen Schritt „Genehmigung“.',
  },
  {
    label: 'Ergebnisse',
    body: '„Genehmigen“ und „Ablehnen“ sind voreingestellt. Benennen Sie sie um oder fügen Sie eigene hinzu, etwa „Änderungen anfordern“ oder „In die engere Auswahl“. Jedes Ergebnis hat einen eigenen Pfad.',
  },
  {
    label: 'E-Mail und Genehmigungsseite',
    body: 'Schreiben Sie Betreff und Nachricht und fügen Sie die Formularantworten mit @ ein. Auf der Seite, auf der die genehmigende Person bestätigt, sieht sie dieselbe Nachricht.',
  },
  {
    label: 'PDF-Kopie',
    body: 'Im Business-Tarif hängen Sie der Freigabe-E-Mail ein PDF der Einreichung an. So hat die genehmigende Person den vollständigen Antrag vor sich.',
  },
  {
    label: 'Kommentare',
    body: 'Lassen Sie genehmigende Personen ihre Entscheidung begründen, machen Sie den Kommentar zur Pflicht oder schalten Sie Kommentare aus. Spätere Schritte können den Kommentar mit @ übernehmen.',
  },
  {
    label: 'Anmeldung',
    body: 'Standardmäßig aus, damit die Entscheidung direkt über den Link in der E-Mail möglich ist. Schalten Sie die Anmeldung ein, um Antworten nur von angemeldeten Mitgliedern Ihrer Organisation anzunehmen.',
  },
  {
    label: 'Ihr eigener Absender',
    body: 'Freigabe-E-Mails gehen von Ihrem verbundenen Gmail-, Outlook- oder SMTP-Konto aus, also von einer Adresse, die genehmigende Personen kennen.',
  },
]

const patternsTitle = [
  { text: 'Mehrstufige Freigaben ', highlight: false, color: '#475467', bold: false },
  { text: 'in der Reihenfolge, die Sie brauchen', highlight: true, color: '#475467', bold: false },
]
const chainMock = (steps) =>
  card(steps.map((s, i) => (i ? connector : '') + node(s[0], s[1], s[2], s[3])).join(''), 360)
// Three approvers on parallel paths, joined by a Merge that waits for all of them.
const parallelMock = card(
  `${node('trigger', 'Formular abgesendet', 'Antrag auf Richtlinienänderung', '&#9889;')}${connector}<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;'>${[
    'Recht',
    'Finanzen',
    'HR',
  ]
    .map((who) => `<div>${miniNode('approval', 'Genehmigung', who)}</div>`)
    .join(
      '',
    )}</div>${connector}${node('logic', 'Zweige zusammenführen', 'Auf alle Genehmigungen warten', '&#8627;')}${connector}${node('email', 'E-Mail senden', 'Antragsteller informieren', '&#9993;')}`,
  400,
)
const patternRows = [
  {
    kicker: 'Freigabe nacheinander',
    title: 'Fragen Sie eine Person nach der anderen',
    body: 'Verbinden Sie mehrere Schritte „Genehmigung“ hintereinander. Die zweite Person erhält den Antrag erst, wenn die erste zugestimmt hat. Eine Ablehnung kann auf jeder Ebene sofort eine E-Mail an die antragstellende Person auslösen.',
    bullets: [
      { text: 'Erst Führungskraft, dann Finanzabteilung, dann COO' },
      { text: 'Jede Ebene hat eigene genehmigende Personen und eine eigene E-Mail' },
    ],
    mediaHtml: chainMock([
      ['trigger', 'Formular abgesendet', 'Bestellung', '&#9889;'],
      ['approval', 'Genehmigung', 'Abteilungsleitung', '&#10003;'],
      ['approval', 'Genehmigung', 'Finanzen', '&#10003;'],
      ['approval', 'Genehmigung', 'COO', '&#10003;'],
      ['email', 'E-Mail senden', 'Bestellung an den Lieferanten senden', '&#9993;'],
    ]),
  },
  {
    kicker: 'Alle müssen zustimmen',
    title: 'Holen Sie alle Zustimmungen gleichzeitig ein',
    body: 'Senden Sie den Antrag gleichzeitig an mehrere genehmigende Personen, jede auf einem eigenen Pfad. Führen Sie die Pfade mit einem Schritt „Zweige zusammenführen“ zusammen, der auf alle wartet. Der Workflow läuft erst weiter, wenn alle zugestimmt haben. Lehnt jemand ab, beendet ein Schritt „Workflow beenden“ den Durchlauf und zieht die noch offenen Anfragen zurück.',
    bullets: [
      { text: 'Keine feste Reihenfolge, also wartet niemand auf die Person davor' },
      { text: 'Wenn eine einzelne Person entscheiden darf, tragen Sie stattdessen alle in einem Schritt ein' },
    ],
    mediaHtml: parallelMock,
  },
  {
    kicker: 'Nach Betrag weiterleiten',
    title: 'Senden Sie große Anträge an eine zweite Person',
    body: 'Setzen Sie nach der ersten Freigabe eine „Bedingung“. Liegt die Summe über Ihrem Limit, geht der Antrag zusätzlich an die Finanzabteilung. Kleinere Anträge laufen nach dem Ja der Führungskraft direkt durch.',
    bullets: [
      { text: 'Verzweigen Sie nach jeder Antwort, etwa nach Betrag oder Abteilung' },
      { text: 'Führen Sie die Pfade vor der letzten E-Mail wieder zusammen' },
    ],
    mediaHtml: chainMock([
      ['approval', 'Genehmigung', 'Zuständige Führungskraft', '&#10003;'],
      ['logic', 'Bedingung', 'Wenn die Summe über 5.000 $ liegt', '&#8627;'],
      ['approval', 'Genehmigung', 'Finanzen', '&#10003;'],
      ['logic', 'Zweige zusammenführen', 'Verbindet die beiden Pfade', '&#8627;'],
      ['email', 'E-Mail senden', 'Antragsteller informieren', '&#9993;'],
    ]),
  },
  {
    kicker: 'Zurückgeben',
    title: 'Änderungen anfordern statt ablehnen',
    body: 'Fügen Sie das Ergebnis „Änderungen anfordern“ hinzu. Der Workflow sendet der antragstellenden Person per E-Mail einen Link zum Bearbeiten ihrer Antworten, wartet auf die Aktualisierung und legt den Antrag derselben genehmigenden Person wieder vor.',
    bullets: [
      { text: 'Eigene Ergebnisse, etwa „Änderungen anfordern“' },
      { text: 'Über Bearbeitungslinks korrigieren alle ihre eigenen Antworten' },
    ],
    mediaHtml: chainMock([
      ['approval', 'Genehmigung', 'Ergebnis: Änderungen anfordern', '&#10003;'],
      ['email', 'E-Mail senden', 'Bearbeitungslink an Antragsteller', '&#9993;'],
      ['wait', 'Warten bis', 'Die Einreichung ist aktualisiert', '&#9719;'],
      ['approval', 'Genehmigung', 'Führungskraft prüft erneut', '&#10003;'],
    ]),
  },
  {
    kicker: 'Verlauf der Durchläufe',
    title: 'Sehen Sie, wer wann entschieden hat',
    body: 'Jeder Durchlauf hält fest, an wen der Antrag ging, welches Ergebnis es gab, wer es gewählt hat, den Kommentar und den Zeitpunkt. Bei wartenden Durchläufen sehen Sie, wer noch nicht geantwortet hat.',
    bullets: [
      { text: 'Durchläufe nach Status und Datum filtern' },
      { text: 'Ergebnis mit dem Schritt „Einreichung aktualisieren“ in einer Spalte der Einreichung speichern' },
    ],
    mediaHtml: card(
      `<div style='display:flex;justify-content:space-between;font-size:12px;color:#475467;margin-bottom:2px;'><span>Durchlauf · Einreichung #1187</span><span>Gestern, 16:12 Uhr</span></div>${answerRow('Angefragt bei', 'daniel@yourcompany.com')}${answerRow('Ergebnis', pill('Genehmigt', GREEN))}${answerRow('Entschieden von', 'daniel@yourcompany.com')}${answerRow('Kommentar', 'Nächstes Mal beim üblichen Lieferanten bestellen.')}<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;'>${pill('Wartet auf finance@yourcompany.com', ACCENTS.email)}</div>`,
    ),
  },
]

const aroundTitle = [
  { text: 'Mehr als ein ', highlight: false, color: '#475467', bold: false },
  { text: '„Genehmigen“-Button', highlight: true, color: '#475467', bold: false },
]
const chain = (steps) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;text-align:left;'>${steps
    .map(([accent, label]) => pill(label, ACCENTS[accent]))
    .join(`<span style='font-size:11px;color:#98a2b3;'>&rarr;</span>`)}</div>`
const aroundCards = [
  {
    tag: 'KI',
    tagColor: 'violet',
    title: 'Der Antrag wird geprüft, bevor ein Mensch ihn sieht',
    body: 'Ein Schritt „KI-Agent“ liest zuerst die Antworten und Anhänge. Fehlt ein Dokument, sorgt eine „Bedingung“ für eine E-Mail an die antragstellende Person, und der Workflow wartet auf die Aktualisierung. Genehmigende Personen sehen nur vollständige Anträge.',
    mockHtml: chain([
      ['ai', 'KI-Prüfung'],
      ['logic', 'Fehlt etwas?'],
      ['email', 'Nachfragen'],
      ['approval', 'Genehmigung'],
    ]),
  },
  {
    tag: 'Folgeformulare',
    tagColor: 'blue',
    title: 'Nach dem Ja weitere Angaben einholen',
    body: 'Nach der Freigabe kann ein Schritt „Formular senden“ der antragstellenden Person ein zweites Formular per E-Mail schicken, etwa für Zahlungs- oder Lieferdaten, und warten, bis es ausgefüllt ist.',
    mockHtml: chain([
      ['approval', 'Genehmigt'],
      ['email', 'Formular senden'],
      ['email', 'Bestätigen'],
    ]),
  },
  {
    tag: 'Ihre Systeme',
    tagColor: 'green',
    title: 'Andere Tools nach der Freigabe aktualisieren',
    body: 'Senden Sie genehmigte Anträge mit einem Schritt „Webhook“ an Ihr eigenes System oder schreiben Sie der antragstellenden Person eine SMS über Ihr Twilio- oder AWS-SMS-Konto. Vor der Entscheidung geht nichts raus.',
    mockHtml: chain([
      ['approval', 'Genehmigt'],
      ['webhook', 'Webhook'],
      ['email', 'SMS'],
    ]),
  },
]

const templatesTitle = [
  { text: 'Starten Sie mit einer ', highlight: false, color: '#475467', bold: false },
  { text: 'Freigabe-Vorlage', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'HR',
    tagColor: 'violet',
    title: 'Freigabe von Urlaubsanträgen',
    body: 'Jeder Urlaubsantrag geht an die zuständige Führungskraft. Die Entscheidung geht an die antragstellende Person, und HR erhält jeden genehmigten Antrag als PDF.',
    mockHtml: chain([
      ['trigger', 'Abgesendet'],
      ['approval', 'Führungskraft'],
      ['email', 'Beschäftigte + HR'],
    ]),
    link: lp('/workflow-templates/leave-request-approval/'),
    linkText: 'Vorlage für Urlaubsfreigaben (Englisch)',
  },
  {
    tag: 'Finanzen',
    tagColor: 'green',
    title: 'Freigabe von Spesenabrechnungen',
    body: 'Die Führungskraft gibt jede Abrechnung frei. Abrechnungen über Ihrem Limit gehen zusätzlich an die Finanzabteilung, und die Lohnbuchhaltung erhält jede genehmigte Abrechnung.',
    mockHtml: chain([
      ['approval', 'Führungskraft'],
      ['logic', 'Über Limit?'],
      ['approval', 'Finanzen'],
    ]),
    link: lp('/workflow-templates/expense-reimbursement-approval/'),
    linkText: 'Vorlage für Spesenfreigaben (Englisch)',
  },
  {
    tag: 'Einkauf',
    tagColor: 'blue',
    title: 'Freigabe von Bestellungen',
    body: 'Abteilungsleitung, Finanzabteilung und COO geben jede Bestellung nacheinander frei. Danach erhält der Lieferant die Bestellung als PDF.',
    mockHtml: chain([
      ['approval', 'Leitung'],
      ['approval', 'Finanzen'],
      ['approval', 'COO'],
    ]),
    link: lp('/workflow-templates/purchase-order-approval-workflow/'),
    linkText: 'Vorlage für Bestellfreigaben (Englisch)',
  },
  {
    tag: 'Lohnabrechnung',
    tagColor: 'amber',
    title: 'Freigabe von Stundenzetteln mit Änderungswünschen',
    body: 'Führungskräfte genehmigen Stundenzettel, lehnen sie ab oder geben sie zur Änderung zurück. Genehmigte Stundenzettel gehen als PDF an die Lohnbuchhaltung.',
    mockHtml: chain([
      ['approval', 'Führungskraft'],
      ['wait', 'Korrigieren und neu senden'],
      ['approval', 'Erneut prüfen'],
    ]),
    link: lp('/workflow-templates/timesheet-approval-with-change-requests/'),
    linkText: 'Vorlage für Stundenzettel-Freigaben (Englisch)',
  },
  {
    tag: 'Budgets',
    tagColor: 'rose',
    title: 'Formular für Budgetfreigaben',
    body: 'Ein fertiges Formular für Budgetanträge. Fügen Sie einen Schritt „Genehmigung“ hinzu, um jeden Antrag per E-Mail an die budgetverantwortliche Person zu senden.',
    mockHtml: chain([
      ['trigger', 'Budgetantrag'],
      ['approval', 'Budgetverantwortung'],
    ]),
    link: lp('/templates/budget-approval-form-35164/'),
    linkText: 'Formular für Budgetfreigaben (Englisch)',
  },
  {
    tag: 'Support',
    tagColor: 'blue',
    title: 'Freigabe von Erstattungen bei Rücksendungen',
    body: 'Anfragen außerhalb Ihrer Rückgabefrist erhalten eine freundliche Antwort. Alle anderen gehen an Ihre Support-Leitung, die sie genehmigt oder ablehnt.',
    mockHtml: chain([
      ['logic', 'In der Frist?'],
      ['approval', 'Support-Leitung'],
      ['email', 'Kundschaft'],
    ]),
    link: lp('/workflow-templates/refund-and-return-request-approval/'),
    linkText: 'Vorlage für Erstattungsfreigaben (Englisch)',
  },
]

const faqTitle = [{ text: 'Häufige Fragen zu Freigabeformularen', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Was ist ein Freigabe-Workflow für Formulare?',
    body: 'Das ist eine Folge von Schritten, die eine Formulareinreichung zur Entscheidung an jemanden sendet und dann je nach Antwort handelt. In Formester startet das Formular den Workflow, ein Schritt „Genehmigung“ schreibt der genehmigenden Person eine E-Mail, und jedes Ergebnis, etwa „Genehmigen“ oder „Ablehnen“, löst eigene nächste Schritte aus.',
  },
  {
    id: 2,
    header: 'Was sind Genehmigungsschritte in einem Freigabeprozess?',
    body: 'Ein Genehmigungsschritt ist der Punkt, an dem ein Antrag anhält und auf eine Entscheidung wartet. Er legt fest, wer entscheidet, welche Optionen es gibt (etwa genehmigen, ablehnen oder Änderungen anfordern) und was nach jeder Option passiert. Ein Bestellantrag kann zwei davon haben: erst die Führungskraft, dann bei großen Beträgen die Finanzabteilung.',
  },
  {
    id: 3,
    header: 'Brauchen genehmigende Personen ein Formester-Konto?',
    body: 'Nein. Sie klicken in der E-Mail auf einen Button und bestätigen auf einer Webseite. Wenn nur angemeldete Mitglieder Ihrer Organisation antworten sollen, aktivieren Sie für diesen Schritt „Anmeldung für Genehmiger erforderlich“.',
  },
  {
    id: 4,
    header: 'Kann ich mehrstufige oder aufeinanderfolgende Freigaben einrichten?',
    body: 'Ja. Verbinden Sie Schritte „Genehmigung“ hintereinander, zum Beispiel erst Führungskraft, dann Finanzabteilung, dann COO. Die nächste Person erhält den Antrag erst, wenn die Person davor zugestimmt hat, und eine Ablehnung kann auf jeder Ebene direkt an die antragstellende Person zurückgehen. Mit einer „Bedingung“ können Sie außerdem dafür sorgen, dass nur bestimmte Anträge, etwa große Einkäufe, zur nächsten Ebene gehen.',
  },
  {
    id: 5,
    header: 'Kann ein Antrag mehrere genehmigende Personen haben?',
    body: 'Ja. Wenn eine einzelne Person entscheiden darf, tragen Sie alle in einem Schritt „Genehmigung“ ein: Alle erhalten die E-Mail, die erste Antwort entscheidet, und wer den Link später öffnet, sieht, wer schon geantwortet hat. Wenn alle zustimmen müssen, geben Sie jeder Person einen eigenen Schritt „Genehmigung“, entweder nacheinander oder nebeneinander auf parallelen Pfaden, die ein Schritt „Zweige zusammenführen“ verbindet, der auf alle wartet. Fügen Sie auf jedem Pfad „Ablehnen“ einen Schritt „Workflow beenden“ hinzu, damit eine einzige Ablehnung den Antrag beendet.',
  },
  {
    id: 6,
    header: 'Kann die genehmigende Person einen Kommentar hinterlassen?',
    body: 'Ja. Sie entscheiden, ob der Kommentar freiwillig, Pflicht oder ausgeschaltet ist. Spätere Schritte können den Kommentar enthalten, sodass eine Ablehnungs-E-Mail den Grund nennen kann.',
  },
  {
    id: 7,
    header: 'Was passiert, wenn eine genehmigende Person nicht antwortet?',
    body: 'Der Antrag wartet, bis jemand antwortet. Der Schritt „Genehmigung“ sendet bisher keine Erinnerungen und läuft nicht von selbst ab. Es hilft daher, im selben Schritt eine Vertretung einzutragen. Alle wartenden Durchläufe sehen Sie im Verlauf der Durchläufe.',
  },
  {
    id: 8,
    header: 'Kann man in Slack genehmigen?',
    body: 'Aus einem Workflow heraus noch nicht. Freigaben in Workflows werden über den Link in der E-Mail beantwortet. Die Slack-App von Formester hat eigene Freigaben für Formulare, die in Slack ausgefüllt werden. Sie funktionieren unabhängig von Workflows.',
  },
  {
    id: 9,
    header: 'Ist das kostenlos?',
    body: 'Ja. Workflows und den Schritt „Genehmigung“ gibt es in jedem Tarif, auch in Free. Jeder Tarif enthält eine bestimmte Zahl an Workflow-Durchläufen pro Monat, und die Anzeige „Workflow-Durchläufe“ auf der Nutzungsseite Ihres Tarifs zeigt, wie viele noch übrig sind. Ein Durchlauf zählt einmal, egal wie viele Personen genehmigen, und Testläufe aus dem Builder zählen nicht mit. Wenn Sie Ihr Limit erreichen, starten neue Einreichungen bis zum nächsten Abrechnungszeitraum keinen Durchlauf. Um einer E-Mail ein PDF der Einreichung anzuhängen, brauchen Sie den Business-Tarif. Freigabe-E-Mails gehen von Ihrem eigenen Gmail-, Outlook- oder SMTP-Konto aus, das Sie in jedem Tarif verbinden können.',
  },
  {
    id: 10,
    header: 'Sind Freigaben in Google Forms oder Microsoft Forms möglich?',
    body: 'Nicht von Haus aus. Google Forms braucht ein Add-on eines Drittanbieters, und Microsoft Forms braucht einen separaten Flow in Power Automate. In Formester sind das Formular und der Freigabe-Workflow in derselben App.',
  },
]

const ctaButtons = [{ link: SIGN_UP_URL, text: 'Kostenlos starten', type: 'Primary', showArrow: true }]

useLocalizedHead()
useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
      { '@type': 'ListItem', position: 2, name: 'Funktionen', item: 'https://formester.com/de/funktionen/' },
      { '@type': 'ListItem', position: 3, name: 'Freigaben', item: PAGE_URL },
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
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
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

<style scoped src="../../assets/css/pages/approvals.css"></style>
