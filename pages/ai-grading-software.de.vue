<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Der Free-Tarif enthält Test-Erstellung und automatische Bewertung, mit unbegrenzten Antworten. Keine Kreditkarte nötig."
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#ecfdf3"
      blobColorC="#eff8ff"
      class="page-component-item"
    />

    <TrustSeals :label="`Von über ${TEAM_COUNT} Teams weltweit genutzt`" showTrustBadges class="page-component-item" />

    <CardGrid
      eyebrow="Wo die Bewertung hakt"
      :description="problemDescription"
      columns="3"
      :title="problemTitle"
      :cards="problemCards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Was das ist"
      description="Ein KI-Korrektur-Tool bewertet Schülerarbeiten mit Unterstützung durch KI. In Formester besteht dieser Kreislauf aus vier Teilen, und die Korrektur beginnt, bevor die erste Person den Test öffnet."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="categoryTitle"
      :cards="categoryCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="how-grading-works"
      eyebrow="Plattform"
      :title="platformTitle"
      :rows="platformRows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Anwendungsfälle"
      description="Derselbe Ablauf funktioniert für eine Zwischenprüfung, einen Compliance-Check, ein Skills-Screening oder eine wöchentliche Verständniskontrolle."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="useCasesTitle"
      :cards="useCaseCards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="So funktioniert es"
      heading="Vier Schritte vom Material zur Note"
      description="Kein Einrichtungsprojekt. Quelle hinzufügen, Entwurf prüfen, Link teilen und Ergebnisse durchsehen."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Vergleich"
      colUs="Formester"
      colThem="Formular plus Auswertung in der Tabelle"
      colThem2="Eigenständiger KI-Fragengenerator"
      :title="compareTitle"
      :rows="compareRows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Startpunkte für Tests"
      description="Wählen Sie den Test, den Sie ohnehin brauchen, fügen Sie das Material hinzu, und Formester erstellt den Entwurf samt Lösungsschlüssel."
      columns="3"
      :title="startTitle"
      :cards="startCards"
      class="page-component-item"
    />

    <StatsBanner eyebrow="Tarife" heading="Die Korrektur beginnt im Free-Tarif" :stats="planStats" />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Free-Tarif, unbegrenzte Antworten"
      heading="Test am Freitag, Ergebnisse vor Montag."
      description="Erstellen Sie den Test aus Ihrem Material, lassen Sie objektive Fragen sich selbst bewerten und prüfen Sie Freitextantworten mit KI-Unterstützung statt vor einem Stapel unkorrigierter Arbeiten. Ihre Lernenden bekommen Feedback, solange es noch etwas ändern kann."
      trustText="Der Free-Tarif enthält Test-Erstellung und automatische Bewertung. Keine Kreditkarte nötig."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.de'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const PAGE_URL = 'https://formester.com/de/klassenarbeiten-korrigieren/'
const META_TITLE = 'Klassenarbeiten mit KI korrigieren | Formester'
const META_DESCRIPTION =
  'Klassenarbeiten mit KI korrigieren: Test aus PDF oder Prompt erstellen, Fragen sofort bewerten, KI schlägt Freitext-Punkte vor. Auch für Klausuren. Kostenlos.'

// Shared mock styles. Mockups are inline HTML so they render without image assets.
const CARD = `background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);`
const pill = (text, fg, bg) =>
  `<span style='font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const GREEN = ['#027a48', '#ecfdf3']
const RED = ['#b42318', '#fef3f2']
const AMBER = ['#b54708', '#fffaeb']
const BLUE = ['#175cd3', '#eff8ff']
const VIOLET = ['#6434d0', '#f0ebfa']
const GRAY = ['#475467', '#f2f4f7']

const row = (label, status) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#101828;border:1px solid #eaecf0;border-radius:9px;padding:8px 10px;'><span>${label}</span>${status}</div>`
const option = (label, correct) =>
  `<div style='display:flex;align-items:center;gap:8px;font-size:11px;color:#344054;border:1px solid ${correct ? '#a6f4c5' : '#eaecf0'};background:${correct ? '#ecfdf3' : '#fff'};border-radius:8px;padding:6px 9px;'><span style='width:12px;height:12px;flex-shrink:0;border-radius:50%;border:2px solid ${correct ? '#027a48' : '#d0d5dd'};background:${correct ? '#027a48' : 'transparent'};'></span>${label}</div>`
const modelAnswer = (text) =>
  `<div style='font-size:11px;color:#475467;background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:7px 9px;line-height:1.4;'><b style='color:#6434d0;'>Musterantwort:</b> ${text}</div>`
const approveBar = `<div style='display:flex;gap:6px;'><span style='flex:1;text-align:center;font-size:11px;font-weight:600;color:#fff;background:#6434d0;border-radius:999px;padding:6px;'>Übernehmen</span><span style='flex:1;text-align:center;font-size:11px;font-weight:600;color:#344054;border:1px solid #d0d5dd;border-radius:999px;padding:6px;'>Anpassen</span></div>`

// Generated test beside the results view with one AI-suggested written score.
const testMock = `<div style='flex:1 1 230px;min-width:0;max-width:260px;${CARD}padding:14px;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:12px;font-weight:700;color:#101828;'>Quiz zur Photosynthese</span>${pill('Erstellt', ...VIOLET)}</div><div style='font-size:11px;font-weight:600;color:#101828;'>1. Wo findet die Photosynthese statt? <span style='color:#697586;font-weight:400;'>(1 Pkt.)</span></div>${option('Mitochondrien', false)}${option('Chloroplast', true)}${option('Zellkern', false)}<div style='font-size:11px;font-weight:600;color:#101828;margin-top:2px;'>2. Warum brauchen Blätter Licht? <span style='color:#697586;font-weight:400;'>(3 Pkt.)</span></div>${modelAnswer('Lichtenergie treibt die Umwandlung von CO₂ und Wasser in Glukose an.')}</div>`
const resultsMock = `<div style='flex:1 1 230px;min-width:0;max-width:260px;${CARD}padding:14px;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:12px;font-weight:700;color:#101828;'>Ergebnisse · Priya S.</span>${pill('3 / 4', ...GREEN)}</div>${row('F1 · Multiple Choice', pill('Automatisch bewertet 1/1', ...GREEN))}<div style='border:1px solid #d9cbf7;background:#faf8ff;border-radius:9px;padding:9px 10px;display:flex;flex-direction:column;gap:7px;'><div style='display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;color:#101828;'><span>F2 · Kurzantwort</span>${pill('KI schlägt 2/3 vor', ...VIOLET)}</div><div style='font-size:11px;color:#475467;font-style:italic;line-height:1.4;'>„Licht gibt der Pflanze Energie, um aus Wasser Nahrung zu machen.“</div>${approveBar}</div></div>`
const heroMockupHtml = `<div style='display:flex;align-items:flex-start;justify-content:center;gap:14px;flex-wrap:wrap;max-width:560px;margin:0 auto;'>${testMock}${resultsMock}</div>`

const heroBadge = { text: 'KI-Korrektur', tag: 'Free', link: null }
const heroTitle = [
  {
    text: 'Klassenarbeiten mit KI korrigieren: Formester erstellt den Test ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  { text: 'und wertet ihn gleich aus', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Klassenarbeiten und Klausuren mit KI korrigieren: Laden Sie das Kapitel, die Richtlinie oder Ihre Notizen hoch. Formester erstellt den Test mit Lösungsschlüssel, bewertet objektive Fragen, sobald die Lernenden abgeben, und schlägt für Freitextantworten Punkte anhand Ihrer Musterantwort vor. Sie prüfen, passen an und geben frei. Das Korrigieren ist nicht mehr die zweite Schicht.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Kostenlos Test erstellen', type: 'Primary', showArrow: true },
  { link: '#how-grading-works', text: 'So funktioniert die Korrektur', type: 'Secondary', showArrow: false },
]

const problemTitle = [
  { text: 'Der Test ist der leichte Teil. ', highlight: false, color: '#475467', bold: false },
  { text: 'Die Korrektur ist die Arbeit.', highlight: true, color: '#475467', bold: false },
]
const problemDescription =
  'Einen fairen Test zu erstellen dauert einen Abend. Dreißig Arbeiten zu korrigieren dauert das Wochenende. Bis die Ergebnisse bei den Lernenden ankommen, ist die Klasse längst weiter. Die meisten Tools lösen nur die Hälfte: Test-Generatoren überlassen Ihnen die Korrektur, und Formulare hinterlassen eine Tabelle.'
const problemCards = [
  {
    tag: 'Lösungsschlüssel',
    tagColor: 'violet',
    title: 'Der Lösungsschlüssel ist eine eigene Aufgabe',
    body: 'Die Fragen entstehen in einem Dokument, der Schlüssel in einem anderen, und beide laufen mit jeder Änderung weiter auseinander.',
  },
  {
    tag: 'Wiederholung',
    tagColor: 'amber',
    title: 'Objektive Fragen zu bewerten ist reine Wiederholung',
    body: 'Multiple-Choice- und Richtig-oder-falsch-Antworten brauchen kein Urteil einer Lehrkraft. Sie brauchen einen Schlüssel und eine Maschine.',
  },
  {
    tag: 'Freitextantworten',
    tagColor: 'rose',
    title: 'Freitextantworten warten am längsten',
    body: 'Kurzantworten zeigen am meisten und kosten die meiste Zeit, deshalb werden sie zuletzt korrigiert oder nur überflogen.',
  },
  {
    tag: 'Spätes Feedback',
    tagColor: 'blue',
    title: 'Das Feedback kommt, wenn es nicht mehr hilft',
    body: 'Eine Note, die eine Woche später kommt, bestätigt nur, was passiert ist. Sie ändert nicht, was Lernende als Nächstes tun.',
  },
  {
    tag: 'Kopieren und Einfügen',
    tagColor: 'green',
    title: 'Die Ergebnisse liegen am falschen Ort',
    body: 'Die Noten werden von Hand ins Notenbuch oder ins LMS kopiert, Zeile für Zeile.',
  },
]

const categoryTitle = [
  { text: 'KI-Korrektur deckt den ganzen Kreislauf ab, ', highlight: false, color: '#475467', bold: false },
  { text: 'nicht nur die Punkte', highlight: true, color: '#475467', bold: false },
]
const categoryCards = [
  {
    tag: 'Schritt 1',
    tagColor: 'violet',
    title: 'Erstellen',
    body: 'Erstellen Sie den Test aus Ihrem Material, mit Fragen, Punkten und Lösungsschlüssel in einem Zug.',
  },
  {
    tag: 'Schritt 2',
    tagColor: 'green',
    title: 'Bewerten',
    body: 'Objektive Fragen werden beim Abgeben automatisch bewertet. Lernende sehen sofort Feedback, wo Sie es erlauben.',
  },
  {
    tag: 'Schritt 3',
    tagColor: 'amber',
    title: 'Prüfen',
    body: 'Die KI liest Freitextantworten anhand Ihrer Musterantwort und schlägt Punkte vor. Sie bestätigen oder ändern sie, bevor die Ergebnisse endgültig sind.',
  },
  {
    tag: 'Schritt 4',
    tagColor: 'blue',
    title: 'Handeln',
    body: 'Leiten Sie Lernende nach Punktzahl weiter, senden Sie Ergebnisse dorthin, wo sie hingehören, und sehen Sie, welche Fragen die ganze Klasse verfehlt hat.',
  },
]

const platformTitle = [
  { text: 'Vom Quellmaterial zu bewerteten Ergebnissen ', highlight: false, color: '#475467', bold: false },
  { text: 'an einem Ort', highlight: true, color: '#475467', bold: false },
]
const media = (inner) =>
  `<div style='max-width:460px;margin:0 auto;${CARD}padding:18px;display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const chip = (label) =>
  `<span style='font-size:12px;font-weight:600;color:#344054;background:#f9fafb;border:1px solid #eaecf0;border-radius:9px;padding:7px 11px;'>${label}</span>`
const branch = (label, target, colors) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#101828;border:1px solid #eaecf0;border-left:3px solid ${colors[0]};border-radius:9px;padding:9px 11px;'><span>${label}</span>${pill(target, ...colors)}</div>`
const bar = (label, pct, color) =>
  `<div style='display:flex;flex-direction:column;gap:4px;'><div style='display:flex;justify-content:space-between;font-size:11px;color:#344054;'><span>${label}</span><span>${pct} % richtig</span></div><div style='height:7px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:${pct}%;height:100%;background:${color};border-radius:999px;'></div></div></div>`

const platformRows = [
  {
    kicker: 'Erstellen',
    title: 'Erstellen Sie den Test aus dem, was Sie ohnehin unterrichten',
    body: 'Starten Sie mit einer PDF-, DOCX-, PPTX- oder Textdatei, fügen Sie Ihre Notizen ein, geben Sie einen Prompt ein oder verweisen Sie auf eine URL oder ein Vorlesungsvideo. Formester erstellt den Test in Sekunden, in mehr als 180 Sprachen.',
    bullets: [
      {
        text: 'Multiple Choice, Richtig oder falsch, Lückentext, Zuordnung, Zahlenantwort, Kurzantwort und offene Fragen',
      },
      { text: 'Mehrere Fragetypen in einem Test mischen, mit Punkten pro Frage' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Quelle</div><div style='display:flex;gap:8px;flex-wrap:wrap;'>${chip('&#128196; Kapitel 4.pdf')}${chip('Folien.pptx')}${chip('URL')}${chip('Vorlesungsvideo')}</div><div style='font-size:12px;color:#475467;margin-top:4px;'>In Sekunden erstellt</div>${row('12 Multiple Choice', pill('12 Pkt.', ...VIOLET))}${row('4 Lückentext', pill('4 Pkt.', ...VIOLET))}${row('2 Kurzantworten', pill('6 Pkt.', ...VIOLET))}`,
    ),
  },
  {
    kicker: 'Lösungsschlüssel',
    title: 'Der Lösungsschlüssel entsteht, während die Fragen geschrieben werden',
    body: 'Die KI legt den Schlüssel fest, während sie jede Frage entwirft, schreibt glaubwürdige Falschantworten statt Lückenfüller und gibt Kurzantwort-Fragen eine Musterantwort, an der sie bewertet werden. Jeder Entwurf landet im Editor. Die KI liefert den ersten Entwurf, Ihr Urteil macht daraus den Test.',
    bullets: [
      { text: 'Eine Frage umformulieren, eine Falschantwort tauschen oder den Schwierigkeitsgrad ändern' },
      { text: 'Eine einzelne Frage neu erstellen oder den Schlüssel direkt überschreiben' },
    ],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#101828;'><span>F3 · Welches Gas nehmen Pflanzen auf?</span>${pill('Bearbeitbar', ...GRAY)}</div>${option('Sauerstoff', false)}${option('Kohlendioxid', true)}${option('Stickstoff', false)}<div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;'>${pill('&#8635; Frage neu erstellen', ...VIOLET)}${pill('Schwierigkeit: Mittel', ...BLUE)}${pill('Schlüssel gesetzt', ...GREEN)}</div>`,
    ),
  },
  {
    kicker: 'Automatische Bewertung',
    title: 'Objektive Fragen bewerten sich selbst',
    body: 'Weisen Sie jeder Antwort Punkte zu, und die Summen werden in Echtzeit berechnet. Wenn jemand abgibt, sind Multiple-Choice-, Richtig-oder-falsch-, Lückentext-, Zuordnungs- und Zahlenfragen bereits bewertet. Schalten Sie Echtzeit-Feedback ein, damit Lernende sofort sehen, was richtig war, oder halten Sie die Ergebnisse zurück, bis Sie sie freigeben.',
    bullets: [{ text: 'Summen in Echtzeit berechnet' }, { text: 'Sofortiges Feedback oder Ergebnisse bei Freigabe' }],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#475467;'><span>Vor 2 Min. abgegeben</span>${pill('16 / 18', ...GREEN)}</div>${row('F1 · Multiple Choice', pill('Richtig', ...GREEN))}${row('F2 · Richtig oder falsch', pill('Richtig', ...GREEN))}${row('F3 · Lückentext', pill('Falsch', ...RED))}${row('F4 · Zahlenantwort', pill('Richtig', ...GREEN))}`,
    ),
  },
  {
    kicker: 'KI-gestützte Prüfung',
    title: 'Die KI prüft die Freitextantworten, Sie entscheiden',
    body: 'Bei kurzen und offenen Antworten schlägt die KI-gestützte Prüfung eine Punktzahl vor, gemessen an der Musterantwort und den von Ihnen festgelegten Punkten. Prüfen Sie den Vorschlag, passen Sie ihn an, wenn Sie anders urteilen, und geben Sie die Ergebnisse frei, wenn Sie bereit sind. Was früher aufs Wochenende wartete, wird zur Prüfliste.',
    bullets: [
      { text: 'Bewertet anhand Ihrer Musterantwort' },
      { text: 'Die endgültige Note entscheidet immer ein Mensch' },
    ],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#475467;'><span>Prüfliste</span>${pill('7 offen', ...AMBER)}</div>${modelAnswer('Das Angebot steigt, wenn der Preis steigt, weil Hersteller pro Einheit mehr verdienen.')}<div style='border:1px solid #d9cbf7;background:#faf8ff;border-radius:9px;padding:9px 10px;display:flex;flex-direction:column;gap:7px;'><div style='display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;color:#101828;'><span>Arjun M.</span>${pill('KI schlägt 3/4 vor', ...VIOLET)}</div><div style='font-size:11px;color:#475467;font-style:italic;line-height:1.4;'>„Höhere Preise bedeuten, dass Verkäufer mehr Geld verdienen, also stellen sie mehr her.“</div>${approveBar}</div>`,
    ),
  },
  {
    kicker: 'Testzeitraum',
    title: 'Ein Testzeitraum, der sich wie ein echtes Klassenzimmer verhält',
    body: 'Legen Sie die Regeln fest, bevor der Link rausgeht, damit der Test so abläuft, wie Sie ihn im Raum durchführen würden.',
    bullets: [
      { text: 'Zeitlimit und Bestehensgrenze festlegen' },
      { text: 'Den Test nach Zeitplan öffnen und schließen und die Gesamtzahl der Einreichungen begrenzen' },
      { text: 'E-Mail-Adressen der Teilnehmenden bestätigen und Spam blockieren, bevor er einen Platz belegt' },
      {
        text: 'Den Test offline durchführen; Einreichungen werden zwischengespeichert und synchronisiert, sobald die Verbindung zurück ist',
      },
    ],
    mediaHtml: media(
      `${row('Zeitlimit', pill('40 Min.', ...BLUE))}${row('Bestehensgrenze', pill('60 %', ...VIOLET))}${row('Öffnet · Schließt', pill('Fr 9:00 · Fr 17:00', ...GRAY))}${row('E-Mail-Bestätigung', pill('An', ...GREEN))}${row('Offline-Modus', pill('An', ...GREEN))}`,
    ),
  },
  {
    kicker: 'Weiterleitung nach Punktzahl',
    title: 'Automatisch nach Punktzahl weiterleiten',
    body: 'Mit bedingter Logik schicken Sie jede teilnehmende Person im Moment der Abgabe zum passenden nächsten Schritt.',
    bullets: [
      { text: 'Unter der Bestehensgrenze: eine Förderseite oder ein Wiederholungsweg' },
      { text: 'Bestanden: ein Zertifikat, das aus dem Ergebnis erstellt wird' },
      { text: 'Oberer Bereich: das nächste Modul oder das weiterführende Material' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Nach der Abgabe</div>${branch('Punktzahl unter 60 %', 'Förderung', RED)}${branch('Punktzahl 60 % bis 89 %', 'Zertifikat', GREEN)}${branch('Punktzahl ab 90 %', 'Nächstes Modul', VIOLET)}`,
    ),
  },
  {
    kicker: 'Ergebnisse',
    title: 'Ergebnisse dort, wo Sie sie brauchen',
    body: 'Sehen Sie sich jede Antwort im Tab „Ergebnisse“ an, mit Zusammenfassungen pro Feld, die zeigen, wie jede Frage abgeschnitten hat. Exportieren Sie die Ergebnisse als CSV, synchronisieren Sie sie mit Google Sheets oder übertragen Sie Punkte per REST-API und Webhooks in Ihr LMS oder Notenbuch. Verbinden Sie Formester über den MCP-Server mit einem KI-Assistenten und fragen Sie, welche Fragen in diesem Semester die meisten Lernenden aus dem Tritt gebracht haben.',
    bullets: [
      { text: 'CSV, Google Sheets, REST-API und Webhooks' },
      { text: 'MCP-Server, um Ihren Ergebnissen Fragen zu stellen' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Itemanalyse · 28 Lernende</div>${bar('F1 · Chloroplast', 93, '#12b76a')}${bar('F3 · Kohlendioxid', 71, '#6434d0')}${bar('F7 · Lichtreaktion', 32, '#f04438')}<div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;'>${pill('Sheets synchronisiert', ...GREEN)}${pill('Webhook gesendet', ...BLUE)}${pill('CSV', ...GRAY)}</div>`,
    ),
  },
  {
    kicker: 'Datenschutz',
    title: 'Daten von Lernenden bleiben ihre Daten',
    body: 'Testantworten werden nicht zum Training von KI-Modellen, für Werbung oder für Analysen verwendet. Formester hält das in seinem Auftragsverarbeitungsvertrag (AVV) fest und beschreibt seinen Umgang mit Daten als konform mit DSGVO, UK GDPR und CCPA, mit Verschlüsselung bei der Übertragung und im Ruhezustand.',
    bullets: [
      { text: 'Kein Training mit Testantworten' },
      { text: 'Verschlüsselung bei der Übertragung und im Ruhezustand' },
    ],
    mediaHtml: media(
      `${row('Für KI-Training verwendet', pill('Nie', ...GREEN))}${row('Für Werbung oder Analysen verwendet', pill('Nie', ...GREEN))}${row('Verschlüsselung', pill('Bei Übertragung und im Ruhezustand', ...BLUE))}<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;'>${chip('DSGVO')}${chip('UK GDPR')}${chip('CCPA')}</div>`,
    ),
  },
]

const useCasesTitle = [
  { text: 'KI-Korrektur auch jenseits ', highlight: false, color: '#475467', bold: false },
  { text: 'des Klassenzimmers', highlight: true, color: '#475467', bold: false },
]
const flow = (steps) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;text-align:left;'>${steps
    .map(([label, colors]) => pill(label, ...colors))
    .join(`<span style='font-size:11px;color:#98a2b3;'>&rarr;</span>`)}</div>`
const useCaseCards = [
  {
    tag: 'Lehrkräfte und Dozierende',
    tagColor: 'violet',
    title: 'Laden Sie das Kapitel hoch, das Sie gerade unterrichtet haben',
    body: 'Erstellen Sie aus dem Kapitel oder den Folien eine Zwischenprüfung, prüfen Sie Entwurf und Schlüssel und teilen Sie den Link. Objektive Fragen werden beim Abgeben bewertet, Freitextantworten kommen mit Punktvorschlägen, und die Ergebnisse pro Frage zeigen, was Sie am Montag wiederholen sollten.',
    mockHtml: flow([
      ['Kapitel hochgeladen', VIOLET],
      ['Test mit Schlüssel', BLUE],
      ['Abgabe', AMBER],
      ['Punkte fertig', GREEN],
    ]),
  },
  {
    tag: 'Corporate L&D',
    tagColor: 'blue',
    title: 'Machen Sie aus der Richtlinie, die niemand liest, einen Test, der sich selbst bewertet',
    body: 'Laden Sie die Compliance- oder Sicherheitsrichtlinie hoch und erstellen Sie einen Test, der aus dem Dokument selbst entsteht. Bewerten Sie ihn automatisch, legen Sie die Bestehensgrenze fest und übertragen Sie bestanden oder nicht bestanden per API in Ihr LMS, statt Abschlüsse per E-Mail hinterherzulaufen.',
    mockHtml: flow([
      ['Richtlinie hochgeladen', VIOLET],
      ['Compliance-Test', BLUE],
      ['Mitarbeitende geben ab', AMBER],
      ['Bestanden oder nicht ans LMS', GREEN],
    ]),
  },
  {
    tag: 'Recruiting und Einstellungsteams',
    tagColor: 'amber',
    title: 'Fähigkeiten prüfen, bevor die Gesprächsrunden beginnen',
    body: 'Erstellen Sie aus der Stellenbeschreibung einen rollenspezifischen Test. Bewerten Sie die objektiven Fragen sofort, nutzen Sie die KI-gestützte Prüfung für die Kurzantworten und erstellen Sie dann aus einer Ergebnisansicht die engere Auswahl.',
    mockHtml: flow([
      ['Stellenbeschreibung', VIOLET],
      ['Skills-Test', BLUE],
      ['Bewerbende geben ab', AMBER],
      ['Engere Auswahl', GREEN],
    ]),
  },
  {
    tag: 'Coaches und Bootcamps',
    tagColor: 'green',
    title: 'Das Verständnis jede Woche in Minuten prüfen',
    body: 'Machen Sie aus den Notizen der Wochensitzung eine kurze Verständniskontrolle. Teilen Sie sie in Ihrem Gruppenchat, verfolgen Sie live, wer fertig ist, und erkennen Sie Lernende, die dasselbe Konzept verpasst haben, noch vor der nächsten Sitzung.',
    mockHtml: flow([
      ['Notizen eingefügt', VIOLET],
      ['Verständniskontrolle', BLUE],
      ['Lernende geben ab', AMBER],
      ['Lücken sichtbar', GREEN],
    ]),
  },
]

const howButtons = [{ link: SIGN_UP_URL, text: 'Kostenlos Test erstellen', type: 'Primary', showArrow: true }]
const stepCard = (inner) =>
  `<div style='margin-top:16px;background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;box-shadow:0 1px 2px rgba(16,24,40,.05);display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const howSteps = [
  {
    title: 'Quelle hinzufügen',
    description:
      'Laden Sie das Kapitel, die Folien, die Richtlinie oder Notizen hoch oder schreiben Sie einen Prompt, der den Test beschreibt.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('PDF', ...VIOLET)}${pill('Folien', ...BLUE)}${pill('Notizen', ...GREEN)}${pill('Prompt', ...AMBER)}</div>`,
    ),
  },
  {
    title: 'Entwurf prüfen',
    description:
      'Prüfen Sie Fragen, Falschantworten, Musterantworten, Punkte und Lösungsschlüssel. Bearbeiten Sie alles, erstellen Sie Unpassendes neu und legen Sie Zeitlimit und Bestehensgrenze fest.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('18 Fragen', ...VIOLET)}${pill('Schlüssel gesetzt', ...GREEN)}${pill('40 Min.', ...BLUE)}${pill('Bestanden ab 60 %', ...AMBER)}</div>`,
    ),
  },
  {
    title: 'Test teilen',
    description:
      'Senden Sie den Link oder QR-Code, legen Sie den Testzeitraum fest und lassen Sie die Lernenden von jedem Gerät abgeben, online oder offline.',
    rawHtml: stepCard(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#101828;'><span>formester.com/f/bio-midterm</span>${pill('Offen', ...GREEN)}</div>`,
    ),
  },
  {
    title: 'Prüfen und freigeben',
    description:
      'Die objektiven Punkte sind schon berechnet. Gehen Sie die KI-Vorschläge für Freitextantworten durch, passen Sie bei Bedarf an und exportieren oder synchronisieren Sie die Ergebnisse.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:8px;flex-wrap:wrap;'>${pill('28 automatisch bewertet', ...GREEN)}${pill('6 zu prüfen', ...AMBER)}${pill('Sheets synchronisiert', ...BLUE)}</div>`,
    ),
  },
]

const compareTitle = [
  { text: 'Formester im Vergleich zu Formularen, Tabellen ', highlight: false, color: '#475467', bold: false },
  { text: 'und Fragengeneratoren', highlight: true, color: '#475467', bold: false },
]
const compareRows = [
  {
    feature: 'Test aus Ihrem Material erstellt',
    us: 'Ja, PDF, Folien, Dokumente, Prompts, URLs, Video',
    them: 'Nein, Sie schreiben jede Frage selbst',
    them2: 'Ja',
  },
  {
    feature: 'Lösungsschlüssel',
    us: 'Entsteht mit den Fragen, direkt bearbeitbar',
    them: 'Von Hand und getrennt gepflegt',
    them2: 'Oft ein separater Export',
  },
  {
    feature: 'Automatische Bewertung objektiver Fragen',
    us: 'Bei Abgabe, Summen in Echtzeit',
    them: 'Manuell oder mit Formeln',
    them2: 'Unterschiedlich, oft eingeschränkt',
  },
  {
    feature: 'Bewertung von Freitextantworten',
    us: 'Die KI schlägt Punkte vor, Sie bestätigen oder ändern',
    them: 'Komplett manuell',
    them2: 'Meist nicht enthalten',
  },
  {
    feature: 'Zeitpunkt des Feedbacks',
    us: 'Sofort, wo Sie es erlauben, oder bei Freigabe',
    them: 'Tage später',
    them2: 'Hängt von Ihrem Ablauf ab',
  },
  {
    feature: 'Weiterführung nach Punktzahl',
    us: 'Förderung, Zertifikat oder nächstes Modul nach Punktzahl',
    them: 'Manuell',
    them2: 'Nicht enthalten',
  },
  {
    feature: 'Ergebnisse ans Notenbuch oder LMS',
    us: 'Sheets, CSV, REST-API, Webhooks',
    them: 'Kopieren und Einfügen',
    them2: 'Nur Export',
  },
  {
    feature: 'Offline-Tests',
    us: 'Ja, Einreichungen werden zwischengespeichert und synchronisiert',
    them: 'Papier als Ersatz',
    them2: 'Selten',
  },
  {
    feature: 'Kosten zum Start',
    us: 'Kostenlos, unbegrenzte Antworten',
    them: 'Kostenlos, plus Ihre Abende',
    them2: 'Oft ein begrenzter Free-Tarif',
  },
]

const startTitle = [
  { text: 'Starten Sie mit dem Test, ', highlight: false, color: '#475467', bold: false },
  { text: 'den Sie ohnehin brauchen', highlight: true, color: '#475467', bold: false },
]
const startCards = [
  {
    tag: 'Lehrkräfte',
    tagColor: 'violet',
    title: 'Zwischenprüfung aus einem Kapitel',
    body: 'Laden Sie den Lesestoff hoch und erhalten Sie einen Test mit gemischten Fragetypen und Schlüssel.',
  },
  {
    tag: 'L&D',
    tagColor: 'blue',
    title: 'Compliance-Check aus einer Richtlinie',
    body: 'Aus dem Dokument erstellen, Bestehensgrenze festlegen.',
  },
  {
    tag: 'Recruiting',
    tagColor: 'amber',
    title: 'Skills-Screening aus einer Stellenbeschreibung',
    body: 'Objektive Fragen plus per KI geprüfte Kurzantworten.',
  },
  {
    tag: 'Coaching',
    tagColor: 'green',
    title: 'Wöchentliche Verständniskontrolle aus Sitzungsnotizen',
    body: 'Ein kurzes Quiz, das Ihre Lernenden in Minuten beantworten.',
  },
  {
    tag: 'Übung',
    tagColor: 'rose',
    title: 'Übungstest aus Vorlesungsnotizen',
    body: 'Mit Erklärungen, an denen Lernende sich wiederholt prüfen können.',
    link: lp('/ai-quiz-maker/'),
    linkText: 'Unseren kostenlosen KI-Quiz-Generator ausprobieren',
  },
]

const planStats = [
  { value: 'Free', label: 'Test-Erstellung und automatische Bewertung' },
  { value: 'Unbegrenzt', label: 'Testantworten im Free-Tarif' },
  { value: '2 bis 50', label: 'KI-Generierungen pro Tag, von Free bis Business' },
  { value: 'Business', label: 'REST-API für Ihr Notenbuch oder LMS' },
]

const faqTitle = [{ text: 'Häufige Fragen', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Was ist ein KI-Korrektur-Tool?',
    body: 'Ein KI-Korrektur-Tool nutzt KI, um Arbeiten von Lernenden zu bewerten, zum Beispiel Quizze, Tests und Freitextantworten. In Formester hilft die KI auch beim Erstellen der Prüfung: Sie entwirft Fragen und Lösungsschlüssel aus Ihrem Material, bewertet objektive Fragen automatisch und schlägt Punkte für Freitextantworten vor, die eine Lehrkraft prüft.',
  },
  {
    id: 2,
    header: 'Welche Fragetypen werden automatisch bewertet?',
    body: 'Multiple-Choice-, Richtig-oder-falsch-, Lückentext-, Zuordnungs- und Zahlenfragen werden im Moment der Abgabe anhand des Lösungsschlüssels bewertet. Die Summen werden in Echtzeit berechnet.',
  },
  {
    id: 3,
    header: 'Wie funktioniert die KI-Korrektur bei kurzen und offenen Antworten?',
    body: 'Sie legen für die Frage eine Musterantwort und Punkte fest. Die KI-gestützte Prüfung liest jede Antwort anhand dieser Musterantwort und schlägt eine Punktzahl vor. Sie können den Vorschlag bestätigen oder ändern, bevor die Ergebnisse freigegeben werden, die endgültige Note ist also immer eine menschliche Entscheidung.',
  },
  {
    id: 4,
    header: 'Kann ich die von der KI erstellten Fragen und den Lösungsschlüssel bearbeiten?',
    body: 'Ja. Jeder erstellte Test ist ein Entwurf im Editor. Formulieren Sie Fragen um, ändern Sie den Schwierigkeitsgrad, tauschen Sie Falschantworten aus, erstellen Sie einzelne Fragen neu und überschreiben Sie den Lösungsschlüssel direkt.',
  },
  {
    id: 5,
    header: 'Können Lernende sofort Feedback bekommen?',
    body: 'Ja, wenn Sie das wählen. Echtzeit-Feedback kann Lernenden zeigen, ob eine Antwort richtig ist, während sie antworten, und die Weiterleitung nach Punktzahl kann sie je nach Ergebnis zu einer Förderung, einem Zertifikat oder dem nächsten Modul schicken. Sie können auch alle Ergebnisse zurückhalten, bis Sie sie freigeben.',
  },
  {
    id: 6,
    header: 'Wie kommen die Punkte in mein Notenbuch oder LMS?',
    body: 'Exportieren Sie die Ergebnisse als CSV, synchronisieren Sie sie mit Google Sheets oder übertragen Sie Punkte per REST-API und Webhooks, die im Business-Tarif verfügbar sind. Es gibt keinen Schritt mit Kopieren und Einfügen.',
  },
  {
    id: 7,
    header: 'Kann ein Test ohne Internet laufen?',
    body: 'Ja. Mit eingeschaltetem Offline-Modus können Lernende den Test ohne Verbindung abschließen. Einreichungen werden auf dem Gerät zwischengespeichert und synchronisiert, sobald es wieder verbunden ist.',
  },
  {
    id: 8,
    header: 'Werden Daten von Lernenden zum Training von KI-Modellen verwendet?',
    body: 'Nein. Formester hält in seinem Auftragsverarbeitungsvertrag (AVV) fest, dass Kundendaten, einschließlich Testantworten, nicht für Analysen, Werbung, Marketing oder Produkttraining verwendet werden.',
  },
  {
    id: 9,
    header: 'Ist der Start kostenlos?',
    body: 'Ja. Der Free-Tarif enthält Test-Erstellung und automatische Bewertung mit unbegrenzten Antworten. Die KI-Generierung hat ein Tageskontingent, das in den kostenpflichtigen Tarifen größer wird, und erweiterte Weiterleitung sowie API-Zugriff gehören zu den kostenpflichtigen Tarifen, wie auf der Preisseite gezeigt.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Kostenlos Test erstellen', type: 'Primary', showArrow: true },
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
    '@type': 'SoftwareApplication',
    name: 'Formester KI-Korrektur',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web, Android, iOS',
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
