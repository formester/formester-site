<template>
  <div>
    <HeroV2
      :description="heroDescription"
      trustText="✓ Natives OAuth · ✓ Zuordnung der Zielgruppenfelder · ✓ Double-Opt-in"
      blobColorA="#fff7d6"
      blobColorB="#f5eeff"
      blobColorC="#fff1dc"
      :mockupHtml="heroMockupHtml"
      layout="split"
      :title="heroTitle"
      :buttons="heroButtons"
      :badge="heroBadge"
      :tabCardContent="[]"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Von über ${TEAM_COUNT} Teams weltweit genutzt`"
      :showTrustBadges="false"
      :title="[]"
      :logos="[]"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Warum verbinden"
      description="Machen Sie aus jeder Formularantwort einen Mailchimp-Kontakt, der bereit für Ihre Kampagnen ist, ohne Exporte und ohne Kopieren."
      columns="2"
      :title="benefitsTitle"
      :cards="benefitCards"
      class="page-component-item"
    />

    <StickyStepsSection
      id="setup"
      badge="So funktioniert es"
      heading="Mailchimp-Formular in 3 Schritten verbinden"
      description="Wählen Sie eine Zielgruppe, ordnen Sie Ihre Felder zu und bauen Sie Ihre E-Mail-Liste aus."
      background="#f9fafb"
      :steps="setupSteps"
      :buttons="[]"
      class="page-component-item"
    />

    <CardGrid
      id="use-cases"
      columns="2"
      :title="useCaseTitle"
      description="Die gleiche Einrichtung funktioniert für jedes Formular, das eine E-Mail-Adresse abfragt."
      :cards="useCaseCards"
      class="page-component-item"
    />

    <section id="alternatives" class="mc-section page-component-item">
      <div class="mc-inner">
        <SectionHeader
          title="Sie suchen eine Alternative zu Typeform, Google Forms oder Formsite mit Mailchimp?"
          description="Sie haben ein Formular-Tool und eine Mailchimp-Zielgruppe. So unterscheidet sich die Mailchimp-Anbindung von Tool zu Tool."
        />
        <div class="mc-scroll" style="--swipe-hint: 'Zum Anzeigen aller Spalten seitlich wischen →'">
          <table class="mc-table">
            <thead>
              <tr>
                <th></th>
                <th class="mc-us">Formester</th>
                <th>Typeform</th>
                <th>Google Forms</th>
                <th>Formsite</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in comparisonRows" :key="row.feature">
                <th scope="row">{{ row.feature }}</th>
                <td class="mc-us">{{ row.formester }}</td>
                <td>{{ row.typeform }}</td>
                <td>{{ row.googleForms }}</td>
                <td>{{ row.formsite }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mc-note">
          Die Angaben zu den Wettbewerbern stammen aus den öffentlichen Hilfeseiten der jeweiligen Tools und können sich
          ändern:
          <a href="https://mailchimp.com/help/connect-disconnect-typeform/" target="_blank" rel="noopener">Typeform</a>,
          <a
            href="https://support.formsite.com/hc/en-us/articles/47127190418579-Mailchimp"
            target="_blank"
            rel="noopener"
            >Formsite</a
          >. Google Forms hat keine eigene Mailchimp-Option. Was Sie bekommen, hängt also von dem Tool ab, das Sie
          ergänzen. Eine Anleitung für den Weg über Typeform finden Sie hier:
          <a :href="lp('/blog/typeform-mailchimp-integration/')">Typeform mit Mailchimp verbinden (Englisch)</a>.
        </p>
      </div>
    </section>

    <section id="google-forms" class="mc-section mc-section--alt page-component-item">
      <div class="mc-inner mc-inner--narrow">
        <SectionHeader title="Google Forms mit Mailchimp verbinden" />
        <p class="mc-text">
          Google Forms hat keine Einstellung für Mailchimp. Damit Antworten in einer Zielgruppe landen, verknüpfen Sie
          das Formular mit einem Google Sheet und verbinden dieses Sheet über Zapier, ein Apps Script oder ein Add-on
          mit Mailchimp. Das ist ein weiteres Tool, das Sie einrichten müssen, und ein weiterer Punkt, an dem etwas
          ausfallen kann.
        </p>
        <p class="mc-text">
          Wenn Sie das Formular in Formester erstellen, verbinden Sie Mailchimp im Tab „Automatisieren“ des Formulars.
          Jede Antwort legt einen Kontakt in Ihrer Zielgruppe an oder aktualisiert ihn, mit Feldzuordnung, Tags und auf
          Wunsch mit Double-Opt-in.
        </p>
        <div class="mc-actions">
          <FButton variant="secondary" size="lg" :href="lp('/blog/google-forms-to-mailchimp/')">
            Anleitung zu Google Forms und Mailchimp lesen (Englisch)
          </FButton>
        </div>
      </div>
    </section>

    <TestimonialsV2
      version="feature"
      note="Die Kundenstimmen wurden aus dem Englischen übersetzt."
      :heading="testimonialHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <IntegrationsGrid
      title="Weitere Integrationen entdecken"
      :integrations="relatedIntegrations"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqs" class="page-component-item" />

    <CtaDark
      badge="Kostenlos starten"
      heading="Vergrößern Sie Ihre Mailchimp-Zielgruppe mit jedem Formular"
      description="Einmal verbinden, und neue Einreichungen ordnen sich in Mailchimp von selbst."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.de'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const pageTitle = 'Mailchimp-Formular: jedes Formular verbinden | Formester'
const pageDescription =
  'Senden Sie Einreichungen automatisch an Mailchimp. Natives OAuth, Feldzuordnung, Tags und Double-Opt-in. Einfacher als Typeform und Add-ons für Google Forms.'
const pageUrl = 'https://formester.com/de/mailchimp-formular/'

const heroDescription =
  'Machen Sie jedes Formular zum Mailchimp-Formular: Die native Integration von Formester legt bei jeder Einreichung Kontakte in Ihrer Zielgruppe an oder aktualisiert sie. Ordnen Sie Felder zu, vergeben Sie Tags und wählen Sie zwischen sofortiger Anmeldung und Double-Opt-in. Ohne Zapier und ohne Code.'

const heroMockupHtml = `
  <div class="raw-html-embed">
    <style>
      .mcw{font-family:Inter,ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px}
      .mcw *{box-sizing:border-box}
      .mcw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px}
      .mcw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06)}
      .mcw__logo img{width:31px;height:31px;object-fit:contain}
      .mcw__flow{display:flex;gap:5px}
      .mcw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:mcwdot 1.6s linear infinite}
      .mcw__dot:nth-child(2){animation-delay:.2s}.mcw__dot:nth-child(3){animation-delay:.4s}
      @keyframes mcwdot{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}}
      .mcw__window{overflow:hidden;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12)}
      .mcw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0}
      .mcw__control{width:10px;height:10px;border-radius:50%}.mcw__title{margin-left:8px;font-size:11px;color:#697586}
      .mcw__body{padding:14px}.mcw__person{display:flex;align-items:center;gap:10px;margin-bottom:11px}
      .mcw__avatar{display:inline-flex;width:36px;height:36px;align-items:center;justify-content:center;border-radius:50%;background:#ffe01b;color:#241c15;font-size:12px;font-weight:800}
      .mcw__name,.mcw__email{display:block}.mcw__name{font-size:12px;font-weight:700;color:#101828}.mcw__email{font-size:10px;color:#697586}
      .mcw__status{margin-left:auto;border-radius:999px;padding:4px 9px;background:#ecfdf3;color:#027a48;font-size:9.5px;font-weight:700}
      .mcw__details{overflow:hidden;border:1px solid #eaecf0;border-radius:9px}
      .mcw__row{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;border-bottom:1px solid #f2f4f7;font-size:11px}.mcw__row:last-child{border-bottom:0}
      .mcw__label{color:#697586}.mcw__value{color:#101828;font-weight:600;text-align:right}.mcw__tag{border-radius:999px;padding:3px 8px;background:#fff7d6;color:#6f5700;font-size:9.5px}
      .mcw__toast{position:absolute;right:-30px;bottom:-54px;display:flex;align-items:center;gap:9px;padding:9px 13px;border:1px solid #eaecf0;border-radius:12px;background:#fff;box-shadow:0 8px 24px rgba(15,14,26,.14);color:#101828;font-size:12px;font-weight:600;animation:mcwnew 5s ease-in-out infinite}
      .mcw__tick{display:inline-flex;width:22px;height:22px;align-items:center;justify-content:center;border-radius:7px;background:#11c15b;color:#fff;font-size:14px}.mcw__toast small{display:block;color:#697586;font-size:10px;font-weight:500}
      @keyframes mcwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}}
      @media(max-width:600px){.mcw__toast{right:-4px;bottom:-56px}}
    </style>
    <div class="mcw">
      <div class="mcw__pair">
        <span class="mcw__logo"><img src="/formester-icon.svg" alt="Formester"></span>
        <span class="mcw__flow"><span class="mcw__dot"></span><span class="mcw__dot"></span><span class="mcw__dot"></span></span>
        <span class="mcw__logo"><img src="/integrations/mailchimp.svg" alt="Mailchimp"></span>
      </div>
      <div class="mcw__window">
        <div class="mcw__bar">
          <span class="mcw__control" style="background:#ff6058"></span><span class="mcw__control" style="background:#ffbd2e"></span><span class="mcw__control" style="background:#27c93f"></span>
          <span class="mcw__title">Newsletter-Zielgruppe · Mailchimp</span>
        </div>
        <div class="mcw__body">
          <div class="mcw__person">
            <span class="mcw__avatar">JK</span>
            <span><span class="mcw__name">Jonas Keller</span><span class="mcw__email">jonas@verge.dev</span></span>
            <span class="mcw__status">Abonniert</span>
          </div>
          <div class="mcw__details">
            <div class="mcw__row"><span class="mcw__label">Vorname</span><span class="mcw__value">Jonas</span></div>
            <div class="mcw__row"><span class="mcw__label">Firma</span><span class="mcw__value">Verge</span></div>
            <div class="mcw__row"><span class="mcw__label">Tags</span><span class="mcw__value mcw__tag">Produkt-Updates</span></div>
          </div>
        </div>
      </div>
      <div class="mcw__toast"><span class="mcw__tick">✓</span><span>Kontakt synchronisiert<small>gerade eben · Newsletter-Zielgruppe</small></span></div>
    </div>
  </div>`

const heroTitle = [
  { id: 6101, text: 'Verbinden Sie Ihre Formulare mit ', highlight: false, color: '#475467', bold: false },
  { id: 6102, text: 'Mailchimp', highlight: true, color: '#475467', bold: false },
]

const heroButtons = [
  {
    id: 2101,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Mailchimp verbinden',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 2102,
    link: 'https://help.formester.com/en/article/mailchimp-integration-bpwmss/',
    text: 'Einrichtungsanleitung lesen (Englisch)',
    type: 'Secondary',
    showArrow: false,
  },
]

const heroBadge = { id: 241, text: 'Mailchimp', tag: 'Integrationen', link: lp('/integrations/') }

const benefitsTitle = [
  { id: 6104, text: 'Eine Liste, die ', highlight: false, color: '#475467', bold: false },
  { id: 6105, text: 'bereit für Ihre E-Mails ist', highlight: true, color: '#475467', bold: false },
]

const benefitCards = [
  {
    id: 1101,
    tag: 'Mehr Kontakte',
    tagColor: 'violet',
    title: 'Kontakte anlegen oder aktualisieren',
    body: 'Jede Einreichung legt einen neuen Mailchimp-Kontakt an oder aktualisiert den Eintrag mit derselben E-Mail-Adresse. So bleibt Ihre Zielgruppe sauber.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1102,
    tag: 'Personalisierung',
    tagColor: 'blue',
    title: 'Zielgruppenfelder zuordnen',
    body: 'Übertragen Sie Namen, Telefonnummern, Firmen und weitere Antworten in die Mailchimp-Felder, die Ihre Kampagnen nutzen.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1103,
    tag: 'Segmentierung',
    tagColor: 'green',
    title: 'Mailchimp-Tags vergeben',
    body: 'Wählen Sie bei der Einrichtung ein oder mehrere Tags. So ist jeder synchronisierte Kontakt bereit für das passende Segment und die passende Kampagne.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1104,
    tag: 'Einwilligung',
    tagColor: 'amber',
    title: 'Opt-in-Verfahren wählen',
    body: 'Nehmen Sie Kontakte sofort auf oder lassen Sie Mailchimp vor der Aufnahme in Ihre Zielgruppe die Double-Opt-in-E-Mail senden.',
    mockHtml: null,
    icon: null,
  },
]

const setupSteps = [
  {
    id: 501,
    title: 'Mailchimp hinzufügen und Konto verbinden',
    description:
      'Öffnen Sie Ihr Formular, gehen Sie zu Automatisieren → Integrationen → Mailchimp und melden Sie sich sicher über Mailchimp-OAuth an.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Autoresponder</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Integrationen</span><span>Webhooks</span></div><div style='overflow:hidden;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/mailchimp.svg' alt='' style='width:22px;height:22px;object-fit:contain;'><span style='font-size:12.5px;font-weight:700;color:#101828;'>Mailchimp</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Fügen Sie Kontakte aus Formulareinreichungen zu Ihrer Mailchimp-Zielgruppe hinzu oder aktualisieren Sie sie.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Integration hinzufügen</span></div></div></div></div>",
    image: null,
  },
  {
    id: 502,
    title: 'Zielgruppe wählen und Felder zuordnen',
    description:
      'Wählen Sie Ihre Mailchimp-Zielgruppe und die E-Mail-Frage. Ordnen Sie dann optionale Zielgruppenfelder zu und wählen Sie die Tags, die vergeben werden sollen.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Mailchimp-Zielgruppe</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;'>Newsletter-Zielgruppe<span style='color:#697586;'>⌄</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:9px 0 4px;'>Feldzuordnung</div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>FNAME</span><span style='color:#9777e0;'>←</span><span style='color:#475467;'>Vorname</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>PHONE</span><span style='color:#9777e0;'>←</span><span style='color:#475467;'>Telefonnummer</span></div><div style='margin-top:9px;font-size:10.5px;color:#475467;'>Tag <span style='display:inline-flex;margin-left:5px;border-radius:999px;padding:3px 8px;background:#fff7d6;color:#6f5700;font-weight:700;'>Produkt-Updates</span></div></div></div>",
    image: null,
  },
  {
    id: 503,
    title: 'Opt-in wählen, speichern und testen',
    description:
      'Nutzen Sie die sofortige Anmeldung oder Double-Opt-in, synchronisieren Sie bei Bedarf bestehende Einreichungen und senden Sie dann eine Testantwort ab.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Abonnementstatus</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#101828;margin-bottom:6px;'><span style='width:12px;height:12px;border-radius:50%;border:4px solid #6434d0;box-sizing:border-box;'></span>Double-Opt-in</div><div style='display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#475467;margin:10px 0;'>Bestehende Einreichungen synchronisieren<span style='width:26px;height:15px;border-radius:999px;background:#6434d0;position:relative;display:inline-block;'><span style='position:absolute;top:2px;right:2px;width:11px;height:11px;border-radius:50%;background:#fff;'></span></span></div><div style='display:flex;align-items:center;gap:6px;margin-top:11px;font-size:10.5px;font-weight:700;color:#027a48;'><span style='display:inline-flex;width:18px;height:18px;align-items:center;justify-content:center;border-radius:6px;background:#ecfdf3;'>✓</span>Kontakt mit Mailchimp synchronisiert</div></div></div>",
    image: null,
  },
]

const useCaseTitle = [
  { id: 6109, text: 'Vom Formular zu Mailchimp:', highlight: false, color: '#475467', bold: false },
  { id: 6110, text: ' beliebte Einsatzmöglichkeiten', highlight: true, color: '#475467', bold: false },
]

const useCaseCards = [
  {
    id: 1105,
    tag: 'Newsletter',
    tagColor: 'violet',
    title: 'Newsletter-Anmeldung',
    body: 'Teilen Sie ein kurzes Anmeldeformular als Link oder betten Sie es auf Ihrer Website ein. Jede Anmeldung kommt in Ihre Zielgruppe, und mit Double-Opt-in geht auf Wunsch die Bestätigungs-E-Mail raus.',
  },
  {
    id: 1106,
    tag: 'Lead-Magnet',
    tagColor: 'blue',
    title: 'Download eines Lead-Magneten',
    body: 'Fragen Sie nach der E-Mail-Adresse, bevor jemand einen Leitfaden oder eine Checkliste herunterlädt. Vergeben Sie einen Tag wie „E-Book“, damit Sie Folge-E-Mails nur an diese Leserinnen und Leser senden können.',
  },
  {
    id: 1107,
    tag: 'Events',
    tagColor: 'green',
    title: 'Event-Anmeldung',
    body: 'Fragen Sie in einem Anmeldeformular Name, E-Mail und Firma ab. Ordnen Sie die Angaben den Zielgruppenfeldern zu und versehen Sie jeden Kontakt mit dem Namen des Events als Tag, für Erinnerungen und Folge-E-Mails.',
  },
  {
    id: 1108,
    tag: 'Kontaktformular',
    tagColor: 'amber',
    title: 'Vom Kontaktformular in die Zielgruppe',
    body: 'Übertragen Sie auch Personen, die Ihnen schreiben, an Mailchimp. Kennzeichnen Sie sie per Tag als Kontakte, um sie von Newsletter-Abonnenten zu unterscheiden, und weisen Sie im Formular darauf hin, dass sie E-Mails erhalten.',
  },
]

const comparisonRows = [
  {
    feature: 'Native Mailchimp-Anbindung',
    formester: 'Ja',
    typeform: 'Ja',
    googleForms: 'Nein, braucht Zapier, Apps Script oder ein Add-on',
    formsite: 'Ja (Tarif Professional)',
  },
  {
    feature: 'So verbinden Sie',
    formester: 'Anmeldung über Mailchimp-OAuth',
    typeform: 'Autorisierungsseite von Mailchimp',
    googleForms: 'Hängt vom ergänzten Tool ab',
    formsite: 'Mailchimp-API-Schlüssel',
  },
  {
    feature: 'Feldzuordnung',
    formester: 'Ja',
    typeform: 'Ja',
    googleForms: 'Im ergänzten Tool',
    formsite: 'Ja',
  },
  {
    feature: 'Tags',
    formester: 'Ja, ein oder mehrere Tags pro Integration',
    typeform: 'Ja, ein Tag für alle oder Tags aus Auswahlantworten',
    googleForms: 'Im ergänzten Tool',
    formsite: 'In der Dokumentation nicht aufgeführt',
  },
  {
    feature: 'Double-Opt-in',
    formester: 'Ja, pro Integration wählbar',
    typeform: 'In der Dokumentation nicht aufgeführt',
    googleForms: 'Im ergänzten Tool',
    formsite: 'Folgt der Einstellung Ihrer Zielgruppe',
  },
  {
    feature: 'Zapier nötig?',
    formester: 'Nein',
    typeform: 'Nein',
    googleForms: 'Meistens, oder ein Skript',
    formsite: 'Nein',
  },
]

const testimonialHeading = [
  { id: 6106, text: 'Formulare, denen Teams ', highlight: false },
  { id: 6107, text: 'beim Wachsen vertrauen', highlight: true },
]

const testimonials = [
  {
    id: 'platform-28',
    name: 'Bency M Kurian',
    position: 'Trustpilot',
    comment:
      'Mit der Drag-and-drop-Funktion und den fertigen Vorlagen von Formester lassen sich Formulare extrem schnell und einfach erstellen. Dank der umfangreichen Anpassungsoptionen können Sie Formulare genau auf Ihre Anforderungen und Ihr Branding zuschneiden. Bedingte Logik, Datei-Uploads und Integrationen mit beliebten Tools wie Mailchimp und Zapier machen Formester außerdem extrem vielseitig.\n\nBeeindruckt hat mich auch der außergewöhnliche Support. Das Team hat meine Fragen schnell, kompetent und freundlich beantwortet. Ich nutze Formester seit Dezember 2023. Seitdem haben die Entwickler die Quizfunktion ergänzt und die Möglichkeit, mehrere Felder in dieselbe Zeile zu setzen.',
  },
  {
    id: 'suggesterfy',
    name: 'Deanna Bugalski',
    position: 'Founder and CEO, Suggesterfy',
    comment:
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und langsam zu erlernen. Formester dagegen war super einfach einzurichten, und die Bedienung ist nahtlos. Ich kann es nur empfehlen!',
  },
  {
    id: 'platform-1',
    name: 'Karthik B.',
    position: 'G2 · Social Media Manager · B2C, SaaS, EdTech',
    comment:
      'Formester bietet jede Menge Funktionen, und mein Entwickler liebt es, damit Formulare in verschiedene Marketingseiten einzubinden. Per Drag-and-drop geht das Erstellen schnell und einfach. Ich konnte das Branding entfernen, anders als bei Typeform, wo es selbst in kostenpflichtigen Tarifen bleibt. Der Support ist erstklassig.',
  },
]

const relatedIntegrations = [
  {
    id: 607,
    name: 'Pipedrive',
    description: 'Senden Sie Formulareinreichungen als verknüpfte Personen und Deals an Pipedrive.',
    link: lp('/integrations/pipedrive/'),
  },
  {
    id: 601,
    name: 'HubSpot CRM',
    description: 'Übertragen Sie neue Leads aus Formularen sofort an HubSpot CRM.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 602,
    name: 'Google Sheets',
    description: 'Übertragen Sie jede Formulareinreichung in Echtzeit an Google Sheets.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 603,
    name: 'Slack',
    description: 'Erhalten Sie sofort eine Slack-Benachrichtigung, wenn ein neues Formular abgesendet wird.',
    link: lp('/integrations/slack/'),
  },
  {
    id: 604,
    name: 'Zapier',
    description: 'Verbinden Sie Ihre Formulare über Zapier mit über 8.000 Apps.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 606,
    name: 'Webhook',
    description: 'Senden Sie Formulardaten per Webhook sofort an jedes Tool.',
    link: lp('/integrations/webhook/'),
  },
]

const faqTitle = [
  { id: 6108, text: 'Häufige Fragen zu Mailchimp-Formularen', highlight: false, color: '#475467', bold: false },
]

const faqs = [
  {
    id: 4101,
    header: 'Was ist eine Mailchimp-Formular-Integration?',
    body: 'Eine Mailchimp-Formular-Integration verbindet einen Formular-Builder mit einer Mailchimp-Zielgruppe. Mit Formester kann jede Einreichung automatisch einen neuen Kontakt anlegen oder einen bestehenden aktualisieren, Antworten den Zielgruppenfeldern zuordnen, Tags vergeben und entweder eine sofortige Anmeldung oder ein Double-Opt-in starten.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4102,
    header: 'Wie verbinde ich ein Formular mit Mailchimp?',
    body: 'Öffnen Sie Ihr Formular in Formester und gehen Sie zu Automatisieren → Integrationen → Mailchimp. Verbinden Sie Ihr Mailchimp-Konto, wählen Sie eine Zielgruppe und das E-Mail-Feld, ordnen Sie optionale Felder zu, fügen Sie Tags hinzu, wählen Sie das Opt-in-Verfahren und speichern Sie.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4103,
    header: 'Bietet Mailchimp selbst Formulare?',
    body: 'Mailchimp enthält einfache Anmeldeformulare. Formester ist ein vollwertiger Formular-Builder für Kontaktformulare, Lead-Formulare, Umfragen, Quiz und mehrstufige Formulare und sendet die Kontaktdaten automatisch an Ihre Mailchimp-Zielgruppe.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4104,
    header: 'Kann ich eigene Formularfelder Mailchimp zuordnen?',
    body: 'Ja. Wählen Sie die Formularfrage für die E-Mail-Adresse des Kontakts. Ordnen Sie dann passende Antworten wie Name, Telefon, Firma, Geburtstag und Adresse Ihren Mailchimp-Zielgruppenfeldern zu.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4105,
    header: 'Kann ich Mailchimp-Kontakten Tags hinzufügen?',
    body: 'Ja. Wählen Sie bei der Einrichtung ein oder mehrere bestehende Mailchimp-Tags. Formester vergibt diese Tags an jeden Kontakt, den die Integration synchronisiert. So sind neue Abonnenten gleich bereit für Segmentierung und Kampagnen.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4106,
    header: 'Unterstützt die Integration Double-Opt-in?',
    body: 'Ja. Wählen Sie Double-Opt-in, damit Mailchimp eine Bestätigungs-E-Mail sendet, bevor der Kontakt aufgenommen wird. Oder wählen Sie die sofortige Anmeldung, wenn das zu Ihrem Einwilligungsverfahren passt.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4107,
    header: 'Werden bestehende Mailchimp-Kontakte doppelt angelegt?',
    body: 'Nein. Formester nutzt die eingereichte E-Mail-Adresse, um das Mitglied der Mailchimp-Zielgruppe anzulegen oder zu aktualisieren. Ein bestehender Kontakt wird aktualisiert, ohne dass jemand, der sich früher abgemeldet hat, stillschweigend wieder angemeldet wird.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4108,
    header: 'Kann ich bestehende Einreichungen mit Mailchimp synchronisieren?',
    body: 'Ja. Aktivieren Sie bei der Einrichtung „Bestehende Einreichungen synchronisieren“ oder starten Sie später „Jetzt synchronisieren“. Eine manuelle Nachsynchronisierung umfasst bis zu 10.000 der neuesten geeigneten Einreichungen.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4109,
    header: 'Wie verbinde ich Typeform oder Google Forms mit Mailchimp?',
    body: 'Typeform hat eine native Mailchimp-Anbindung: Öffnen Sie den Tab „Connect“, wählen Sie Mailchimp, autorisieren Sie Ihr Konto, wählen Sie eine Zielgruppe und ordnen Sie Fragen den Zielgruppenfeldern zu. Google Forms hat keine Mailchimp-Option, daher verbinden Sie das verknüpfte Google Sheet über Zapier, ein Apps Script oder ein Add-on. Wenn Sie das Formular stattdessen in Formester erstellen, gehen Sie zu Automatisieren → Integrationen → Mailchimp und verbinden sich per OAuth.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4110,
    header: 'Formester oder Typeform für Mailchimp?',
    body: 'Beide verbinden sich ohne Zapier mit Mailchimp, ordnen Antworten Zielgruppenfeldern zu und unterstützen Tags. In Formester wählen Sie ein oder mehrere Tags, die für jeden Kontakt gelten, entscheiden sich für sofortige Anmeldung oder Double-Opt-in und können bestehende Einreichungen synchronisieren. Typeform kann Kontakte außerdem anhand von Auswahlantworten taggen, und die Mailchimp-Hilfeseite von Typeform beschreibt keine Einstellung für Double-Opt-in.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4111,
    header: 'Kann ich Mailchimp mit einem Kontaktformular nutzen?',
    body: 'Ja. Erstellen Sie ein Kontaktformular mit einer E-Mail-Frage, verbinden Sie Mailchimp in den Integrationen des Formulars und ordnen Sie E-Mail und Name Ihrer Zielgruppe zu. Versehen Sie diese Kontakte mit einem Tag, damit Sie sie von Newsletter-Abonnenten unterscheiden können, und weisen Sie im Formular darauf hin, dass die Personen E-Mails erhalten.',
    body_markdown: '',
    list: [],
  },
]

const ctaButtons = [
  {
    id: 2103,
    link: 'https://app.formester.com/users/sign_up?locale=de',
    text: 'Kostenlos starten',
    type: 'Primary',
    showArrow: true,
  },
  { id: 2104, link: lp('/pricing/'), text: 'Preise ansehen', type: 'White', showArrow: false },
]

useLocalizedHead()
useHead({
  title: pageTitle,
  link: [{ hid: 'canonical', rel: 'canonical', href: pageUrl }],
  meta: [
    { property: 'article:modified_time', content: '2026-10-23T00:00:00.000Z' },
    { hid: 'description', name: 'description', content: pageDescription },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'Mailchimp Formular, Mailchimp Formulare, Mailchimp Kontaktformular, Formular mit Mailchimp verbinden, Formester Mailchimp',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: pageUrl },
    { hid: 'og:title', property: 'og:title', content: pageTitle },
    { hid: 'og:description', property: 'og:description', content: pageDescription },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Mailchimp-Formular-Integration von Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:url', name: 'twitter:url', content: pageUrl },
    { hid: 'twitter:title', name: 'twitter:title', content: pageTitle },
    { hid: 'twitter:description', name: 'twitter:description', content: pageDescription },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Mailchimp-Formular-Integration von Formester' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'So verbinden Sie ein Formular mit Mailchimp über Formester',
    description:
      'Verbinden Sie ein Formester-Formular mit einer Mailchimp-Zielgruppe, ordnen Sie Felder zu und senden Sie Formulareinreichungen automatisch.',
    step: setupSteps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
      url: `${pageUrl}#setup`,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://formester.com/de/' },
      { '@type': 'ListItem', position: 2, name: 'Integrationen', item: 'https://formester.com/de/integrationen/' },
      { '@type': 'ListItem', position: 3, name: 'Mailchimp', item: pageUrl },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/mailchimp.css"></style>
