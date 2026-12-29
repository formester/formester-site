<template>
  <div>
    <HeroV2
      description="Mit der Offline-Formular-App von Formester schicken Sie Befragte ins Feld und erfassen weiter Daten, auch ganz ohne Signal. Jeder Eintrag wird auf dem Gerät gespeichert und automatisch synchronisiert, sobald das Gerät wieder online ist, sodass nie etwas verloren geht."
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
      :label="`Von über ${TEAM_COUNT} Teams weltweit genutzt`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <StatsBanner
      variant="band"
      eyebrow="Darum lohnt es sich"
      heading="Bricht das Signal ab, läuft Ihre Datenerfassung weiter"
      :stats="c2_stats"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="So funktioniert es"
      description="Offline-Formulare laufen komplett auf dem Gerät. Eine fehlende Verbindung hält also niemanden vom Ausfüllen ab und kostet Sie keinen Eintrag."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <AlternatingRows
      eyebrow="Vom Offline- in den Online-Modus"
      :title="c4_title"
      :rows="c4_rows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Wo Teams sie einsetzen"
      description="Überall dort, wo die Verbindung unzuverlässig ist, sorgen Offline-Formulare dafür, dass Ihr Team saubere, vollständige Daten erfasst."
      columns="3"
      :title="c5_title"
      :cards="c5_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      :heading="c6_heading"
      :testimonials="c6_testimonials"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Daten erfassen, mit oder ohne Verbindung"
      description="Erstellen Sie ein Formular, aktivieren Sie den Offline-Modus und lassen Sie Ihr Team überall Antworten erfassen. Jeder Eintrag wird synchronisiert, sobald es wieder online ist."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.de'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_mockupHtml =
  "\u003Cstyle>.of-badge{display:inline-flex;align-items:center;gap:5px;font-size:9.5px;font-weight:700;border-radius:999px;padding:4px 9px;line-height:1;white-space:nowrap;}.of-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0;}.of-state-off{animation:ofOff 7s ease-in-out infinite;}.of-state-sync{animation:ofSync 7s ease-in-out infinite;}.of-queue-row{display:flex;align-items:center;gap:9px;padding:9px 11px;border:1px solid #eaecf0;border-radius:9px;background:#fff;}.of-qmeta{display:flex;flex-direction:column;gap:2px;min-width:0;}.of-qname{font-size:11.5px;font-weight:600;color:#101828;line-height:1.1;}.of-qsub{font-size:9.5px;color:#697586;line-height:1.1;}.of-qtag{margin-left:auto;font-size:9px;font-weight:700;border-radius:999px;padding:3px 8px;line-height:1;white-space:nowrap;}.of-q-pend{color:#b54708;background:#fffaeb;animation:ofPend 7s ease-in-out infinite;}.of-q-done{color:#027a48;background:#ecfdf3;opacity:0;animation:ofDone 7s ease-in-out infinite;}.of-bar{position:absolute;inset:0;border-radius:inherit;}@keyframes ofOff{0%,40%{opacity:1;}52%,100%{opacity:0;position:absolute;}}@keyframes ofSync{0%,40%{opacity:0;}52%,100%{opacity:1;}}@keyframes ofPend{0%,46%{opacity:1;}58%,100%{opacity:0;}}@keyframes ofDone{0%,46%{opacity:0;}58%,100%{opacity:1;}}@media (prefers-reduced-motion:reduce){.of-state-off,.of-q-pend{animation:none!important;opacity:1!important;}.of-state-sync,.of-q-done{animation:none!important;opacity:0!important;}}\u003C/style><div style='max-width:430px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;line-height:1.1;'>Standortprüfung · Feld-App</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:11px;text-align:left;'><div style='display:grid;'><span class='of-badge of-state-off' style='grid-area:1/1;color:#b54708;background:#fffaeb;'><span class='of-dot' style='background:#f79009;'></span>Offline: Speicherung auf dem Gerät</span><span class='of-badge of-state-sync' style='grid-area:1/1;color:#027a48;background:#ecfdf3;'><span class='of-dot' style='background:#12b76a;'></span>Wieder online: 3 Antworten synchronisiert</span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S1</span><div class='of-qmeta'><span class='of-qname'>Standort A: Brückenfahrbahn</span><span class='of-qsub'>Gespeichert 09:14 Uhr</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>In Warteschlange</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Synchronisiert</span></span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#7c4ce0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S2</span><div class='of-qmeta'><span class='of-qname'>Standort B: Entwässerung</span><span class='of-qsub'>Gespeichert 09:31 Uhr</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>In Warteschlange</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Synchronisiert</span></span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#9a73ea;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S3</span><div class='of-qmeta'><span class='of-qname'>Standort C: Beschilderung</span><span class='of-qsub'>Gespeichert 10:02 Uhr</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>In Warteschlange</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Synchronisiert</span></span></div></div></div>"
const c0_title = [
  {
    id: 4815,
    text: 'Offline-Formular-App ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4814,
    text: 'für Antworten ohne Internet',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1583,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1582,
    link: 'https://youtu.be/R1TDRabLWHM',
    text: 'Demo ansehen',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 92,
  text: 'Offline-Formulare',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_stats = [
  {
    id: 95,
    value: 'Kein',
    label: 'Internet nötig, um das Formular auszufüllen',
  },
  {
    id: 96,
    value: 'Auto',
    label: 'Sync, sobald die Verbindung wieder da ist',
  },
  {
    id: 97,
    value: 'Nichts',
    label: 'geht verloren: Jeder Eintrag bleibt auf dem Gerät',
  },
]
const c3_title = [
  {
    id: 4810,
    text: 'Gebaut, um weiterzulaufen, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4806,
    text: 'wo auch immer Sie sind',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 630,
    tag: 'Funktioniert ohne Signal',
    tagColor: 'violet',
    title: 'Formulare komplett offline ausfüllen',
    body: 'Öffnen Sie das Formular einmal, dann funktioniert es auch ohne WLAN und mobile Daten weiter. Befragte antworten ganz normal, auch in Kellern, an abgelegenen Orten und in Funklöchern.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;background:#fff;'><span style='width:24px;height:24px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M1 1l22 22'/><path d='M16.7 13.3a5 5 0 0 0-7.4 0'/><path d='M5 9.5a11 11 0 0 1 4-2.4'/><path d='M19.6 9.5A11 11 0 0 0 13 6.4'/><path d='M12 20h.01'/></svg></span><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.1;'>Keine Verbindung, Erfassung läuft weiter</span></div>",
    icon: null,
  },
  {
    id: 631,
    tag: 'Auto-Sync',
    tagColor: 'green',
    title: 'Synchronisiert, sobald Sie wieder online sind',
    body: 'Sobald das Gerät eine Verbindung findet, wird jede Antwort in der Warteschlange automatisch hochgeladen. Kein manueller Export, kein Knopfdruck, an den Sie denken müssen.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;background:#fff;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2'><path d='M21 12a9 9 0 0 0-9-9 9 9 0 0 0-6.7 3'/><path d='M3 12a9 9 0 0 0 9 9 9 9 0 0 0 6.7-3'/><path d='M21 3v5h-5'/><path d='M3 21v-5h5'/></svg></span><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.1;'>3 Antworten synchronisiert</span></div>",
    icon: null,
  },
  {
    id: 632,
    tag: 'Nichts geht verloren',
    tagColor: 'blue',
    title: 'Jeder Eintrag bleibt sicher',
    body: 'Antworten werden sicher auf dem Gerät gespeichert, bis sie synchronisiert sind. Auch wenn Sie die App schließen oder der Akku leer ist, sind Ihre Daten noch da und warten auf den Upload.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:14px;height:14px;border-radius:4px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='3'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-weight:600;'>Auf dem Gerät gespeichert</span><span style='margin-left:auto;color:#697586;'>3 Einträge</span></div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:3px 8px;'>Verschlüsselt &amp; sicher</span></div></div>",
    icon: null,
  },
]
const c4_title = [
  {
    id: 4807,
    text: 'Vom Funkloch ins Dashboard, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4808,
    text: 'ohne einen einzigen verlorenen Eintrag',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_rows = [
  {
    id: 95,
    kicker: null,
    title: 'Befragte füllen das Formular ohne Internet aus',
    body: 'Installieren Sie das Formular als App oder öffnen Sie es einmal mit Verbindung und nehmen Sie es dann überallhin mit. Die Befragten antworten genau wie online: Das Formular verhält sich auch ganz ohne Signal gleich.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);overflow:hidden;'><div style='display:flex;align-items:center;gap:7px;padding:10px 13px;background:#fffaeb;border-bottom:1px solid #fde7b0;'><span style='width:6px;height:6px;border-radius:50%;background:#f79009;flex-shrink:0;'></span><span style='font-size:10px;font-weight:700;color:#b54708;line-height:1;'>Offline: keine Verbindung</span></div><div style='padding:14px;display:flex;flex-direction:column;gap:10px;text-align:left;'><div><div style='font-size:10px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Name des Prüfers</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 10px;font-size:11.5px;line-height:1.1;color:#101828;'>Priya Sharma</div></div><div><div style='font-size:10px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Zustandsbewertung</div><div style='border:1px solid #6434d0;background:#fbfaff;border-radius:8px;padding:8px 10px;font-size:11.5px;line-height:1.1;color:#101828;'>Gut</div></div></div></div>",
  },
  {
    id: 96,
    kicker: null,
    title: 'Jede Antwort wird lokal gespeichert und eingereiht',
    body: 'Sobald Befragte absenden, werden die Einträge sicher auf dem Gerät gespeichert und zum Hochladen eingereiht. Die Warteschlange wächst über den Tag, ganz ohne Netz und ohne dass etwas verloren geht.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:9px 11px;background:#fff;'><span style='width:22px;height:22px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 6v6l4 2'/><circle cx='12' cy='12' r='9'/></svg></span><span style='font-size:11px;font-weight:600;color:#101828;line-height:1.1;'>Einreichung gespeichert</span><span style='margin-left:auto;font-size:9px;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;line-height:1;'>In Warteschlange</span></div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:9px 11px;background:#fff;'><span style='width:22px;height:22px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 6v6l4 2'/><circle cx='12' cy='12' r='9'/></svg></span><span style='font-size:11px;font-weight:600;color:#101828;line-height:1.1;'>Einreichung gespeichert</span><span style='margin-left:auto;font-size:9px;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;line-height:1;'>In Warteschlange</span></div><div style='font-size:10px;color:#697586;line-height:1.3;padding-left:2px;'>2 Einträge warten auf die Synchronisierung</div></div>",
  },
  {
    id: 97,
    kicker: null,
    title: 'Alles wird automatisch hochgeladen, sobald Sie online sind',
    body: 'Sobald wieder Empfang besteht, leert sich die Warteschlange von selbst und jede Antwort landet in Ihrem Formester-Dashboard, bereit zum Prüfen, Exportieren oder Weiterleiten in Ihren Workflow.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);overflow:hidden;'><div style='display:flex;align-items:center;gap:7px;padding:10px 13px;background:#ecfdf3;border-bottom:1px solid #c7e9d3;'><span style='width:6px;height:6px;border-radius:50%;background:#12b76a;flex-shrink:0;'></span><span style='font-size:10px;font-weight:700;color:#027a48;line-height:1;'>Wieder online: synchronisiert</span></div><div style='padding:14px;display:flex;flex-direction:column;gap:9px;text-align:left;'><div style='display:flex;align-items:center;gap:9px;'><span style='width:22px;height:22px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-size:11.5px;font-weight:600;color:#101828;line-height:1.1;'>3 Antworten synchronisiert</span></div><div style='font-size:10px;color:#697586;line-height:1.3;'>Alle Einträge aus dem Feld sind jetzt in Ihrem Dashboard.</div></div></div>",
  },
]
const c5_title = [
  {
    id: 4809,
    text: 'Gemacht für Arbeit, die ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4812,
    text: 'abseits des Netzes stattfindet',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_cards = [
  {
    id: 627,
    tag: 'Feldumfragen',
    tagColor: 'violet',
    title: 'Umfragen im Feld',
    body: 'Führen Sie Haustür-, Agrar- oder Forschungsumfragen in abgelegenen Gebieten durch. Erfassen Sie jede Antwort auf dem Gerät und synchronisieren Sie alles gesammelt, sobald Sie wieder Empfang haben.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M9 11l3 3 8-8'/><path d='M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9'/></svg></span><div style='font-size:11px;line-height:1.3;color:#475467;'>48 Umfragen <span style='font-weight:700;color:#101828;'>offline</span> erfasst</div></div>",
    icon: null,
  },
  {
    id: 628,
    tag: 'Events',
    tagColor: 'green',
    title: 'Events mit schwachem WLAN',
    body: 'Erfassen Sie Anmeldungen, Lead-Scans und Feedback auf Konferenzen und in Veranstaltungsorten, wo das Netz unter dem Andrang zusammenbricht, ohne verlorene Anmeldungen.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='border:1px solid #6434d0;background:#fbfaff;border-radius:8px;padding:7px 10px;font-size:11px;line-height:1.1;color:#101828;'>Messe-Lead: erfasst</div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;'>In Warteschlange · Sync später</span></div></div>",
    icon: null,
  },
  {
    id: 629,
    tag: 'Inspektionen',
    tagColor: 'blue',
    title: 'Inspektionen an abgelegenen Orten',
    body: 'Dokumentieren Sie Vor-Ort-Termine, Sicherheitsprüfungen und Anlagenaudits an Orten ohne Netzabdeckung. Fotos und Antworten bleiben sicher auf dem Gerät, bis sie hochgeladen werden.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>Checkliste</span><span style='margin-left:auto;color:#697586;'>12 / 12 erledigt</span></div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>Auf dem Gerät gespeichert</span></div></div>",
    link: lp('/inspection-form-builder/'),
    linkText: 'Prüfprotokoll erstellen',
    icon: null,
  },
]
const c6_heading = [
  {
    id: 4813,
    text: 'Teams vertrauen Formester, um jede Antwort zu erfassen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_testimonials = [
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Ich wechsle mit meinen Formularen von Paperform, wo ich seit über 4 Jahren Nutzerin bin. Bisher gefällt mir die Software sehr! Auf meinen Websites und denen meines Mannes habe ich die eingebetteten Paperform-Formulare und Popups bereits durch Formester-Formulare ersetzt.',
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
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Die Wahl zwischen Einfachheit und Komplexität ist meiner Meinung nach eine der Stärken dieses Produkts. Außerdem steht der Gründer für Fragen und Zweifel zur Verfügung, was nicht alle Tage vorkommt.',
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
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und langsam zu erlernen. Formester dagegen war super einfach einzurichten, und die Bedienung ist nahtlos! Ich kann es nur empfehlen!',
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
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'Formester gefällt mir sehr. Es ist aufgeräumt und unkompliziert und erfüllt zuverlässig seinen Zweck.',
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
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      'Der KI-Formular-Generator von Formester hat verändert, wie schnell wir Formulare erstellen. Dank Drag-and-drop-Builder und KI-generierten Vorlagen habe ich eine Umfrage in Minuten statt Stunden fertig. Bedingte Logik, Datei-Uploads und nahtlose Integrationen machen es unglaublich vielseitig, und mit den Anpassungsoptionen passt jedes Formular perfekt zu unserem Branding. Auch das Support-Team ist hervorragend. Es ist das einzige Formular- und Umfragetool, das wir empfehlen.',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Ich nutze Formester zum Erstellen von Formularen und bin rundum beeindruckt. Die Plattform bietet viele Funktionen … Was sie wirklich auszeichnet, ist der hervorragende Kundenservice (Antworten meist innerhalb von 10 Minuten). Auch die Preise sind sehr angemessen … Absolut empfehlenswert!\n',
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
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester ist eines der besten unterschätzten Umfragetools da draußen … Es lässt sich extrem gut anpassen … Der Support ist großartig … Ich empfehle es jedem, der eine Alternative zu den üblichen Formular-Erstellern sucht.',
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
]
const c7_title = [
  {
    id: 4811,
    text: 'FAQ zu Offline-Formularen',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2394,
    header: 'Wie funktionieren Offline-Formulare in Formester?',
    body: 'Ohne Internet funktioniert das Formular weiter und speichert jede Antwort auf dem Gerät. Sobald Sie wieder online sind, wird jeder gespeicherte Eintrag automatisch mit Ihrem Formester-Konto synchronisiert, ein manueller Upload ist nicht nötig.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2395,
    header: 'Kann ich Offline-Formulare auf Smartphones und Tablets nutzen?',
    body: 'Ja. Der Offline-Formular-Builder von Formester funktioniert auf Android, iOS, Tablets und Laptops. Sie können das Formular sogar als App installieren, sodass es überall geöffnet wird und Daten erfasst, mit oder ohne Verbindung.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2396,
    header: 'Bleiben meine Daten erhalten, wenn sich das Gerät ausschaltet?',
    body: 'Ja. Jede Einreichung wird lokal auf dem Gerät gespeichert und bleibt sicher, bis sie online synchronisiert ist. Ein leerer Akku oder eine geschlossene App kostet Sie also nie einen Eintrag.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2397,
    header: 'Werden Offline-Formulare automatisch synchronisiert, sobald Internet verfügbar ist?',
    body: 'Ja. Sobald das Gerät wieder verbunden ist, werden alle eingereihten Antworten von selbst hochgeladen. Sie müssen nichts drücken, die Einträge erscheinen einfach in Ihrem Dashboard.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2398,
    header: 'Welche Branchen profitieren am meisten von Offline-Formularen?',
    body: 'Jedes Team, das Daten ohne verlässliches Signal erfasst: Außendienst und Bau, Gesundheitswesen und Hausbesuche, Bildung, Events und Einzelhandel. Offline-Formulare halten die Datenerfassung an abgelegenen Orten und in Gebieten mit schlechtem Netz am Laufen.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2399,
    header: 'Brauche ich Programmierkenntnisse, um Offline-Formulare zu erstellen?',
    body: 'Nein. Erstellen Sie Ihr Formular mit dem Drag-and-drop-Builder von Formester, aktivieren Sie den Offline-Modus in den erweiterten Einstellungen des Formulars und teilen Sie es. Technische Einrichtung oder Code sind nicht nötig.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1580,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1581,
    link: lp('/pricing/'),
    text: 'Preise ansehen',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Offline-Formular-App: Ohne Internet erfassen | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/de/offline-formular-app/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:34.579Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Offline-Formular-App: Formester speichert Antworten ohne Internet auf dem Gerät und synchronisiert sie automatisch. Für Feldumfragen, Events und Inspektionen.',
    },
    {
      hid: 'og:site_name',
      property: 'og:site_name',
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
      content: 'https://formester.com/de/offline-formular-app/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Offline-Formular-App: Ohne Internet erfassen | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Offline-Formular-App: Formester speichert Antworten ohne Internet auf dem Gerät und synchronisiert sie automatisch. Für Feldumfragen, Events und Inspektionen.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester-Logo',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/de/offline-formular-app/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Offline-Formular-App: Ohne Internet erfassen | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Offline-Formular-App: Formester speichert Antworten ohne Internet auf dem Gerät und synchronisiert sie automatisch. Für Feldumfragen, Events und Inspektionen.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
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
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: ['offline formular app', 'offline formulare'],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    url: 'https://formester.com',
    logo: 'https://formester.com/logo.svg',
    name: 'Formester',
    '@type': 'Organization',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        name: 'Wie funktionieren Offline-Formulare in Formester?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ohne Internet funktioniert das Formular weiter und speichert jede Antwort auf dem Gerät. Sobald Sie wieder online sind, wird jeder gespeicherte Eintrag automatisch mit Ihrem Formester-Konto synchronisiert, ein manueller Upload ist nicht nötig.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Kann ich Offline-Formulare auf Smartphones und Tablets nutzen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Der Offline-Formular-Builder von Formester funktioniert auf Android, iOS, Tablets und Laptops. Sie können das Formular sogar als App installieren, sodass es überall geöffnet wird und Daten erfasst, mit oder ohne Verbindung.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Bleiben meine Daten erhalten, wenn sich das Gerät ausschaltet?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Jede Einreichung wird lokal auf dem Gerät gespeichert und bleibt sicher, bis sie online synchronisiert ist. Ein leerer Akku oder eine geschlossene App kostet Sie also nie einen Eintrag.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Werden Offline-Formulare automatisch synchronisiert, sobald Internet verfügbar ist?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ja. Sobald das Gerät wieder verbunden ist, werden alle eingereihten Antworten von selbst hochgeladen. Sie müssen nichts drücken, die Einträge erscheinen einfach in Ihrem Dashboard.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Welche Branchen profitieren am meisten von Offline-Formularen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Jedes Team, das Daten ohne verlässliches Signal erfasst: Außendienst und Bau, Gesundheitswesen und Hausbesuche, Bildung, Events und Einzelhandel. Offline-Formulare halten die Datenerfassung an abgelegenen Orten und in Gebieten mit schlechtem Netz am Laufen.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Brauche ich Programmierkenntnisse, um Offline-Formulare zu erstellen?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Nein. Erstellen Sie Ihr Formular mit dem Drag-and-drop-Builder von Formester, aktivieren Sie den Offline-Modus in den erweiterten Einstellungen des Formulars und teilen Sie es. Technische Einrichtung oder Code sind nicht nötig.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
