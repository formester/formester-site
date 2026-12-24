<template>
  <div class="pm-page">
    <AiHero
      ref="hero"
      type="Form"
      buttonText="Abstimmung erstellen"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals :label="`Von über ${TEAM_COUNT} Teams weltweit genutzt`" showTrustBadges class="page-component-item" />

    <section id="ready-polls" class="pm-ready page-component-item">
      <div class="pm-ready__inner">
        <SectionHeader eyebrow="Fertige Abstimmungen" :title="readyTitle" :description="readyDescription" />
        <ul class="pm-ready__list">
          <li v-for="poll in readyPolls" :key="poll.question" class="pm-ready__item">
            <span class="pm-ready__use">{{ poll.use }}</span>
            <h3 class="pm-ready__question">{{ poll.question }}</h3>
            <p class="pm-ready__answers">{{ poll.answers.join(' · ') }}</p>
            <FButton
              variant="secondary"
              size="sm"
              :aria-label="`Diese Abstimmung verwenden: ${poll.question}`"
              @click="hero.fillPrompt(readyPrompt(poll))"
            >
              Verwenden
            </FButton>
          </li>
        </ul>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="So funktioniert es"
      heading="So erstellen Sie eine Online-Abstimmung"
      description="Beschreiben Sie Ihre Abstimmung oben im Feld oder beginnen Sie mit einem leeren Formular und fügen Sie die Frage selbst hinzu. In beiden Fällen können Sie jedes Wort ändern, bevor jemand abstimmt."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <CardGrid
      id="poll-types"
      eyebrow="Arten von Abstimmungen"
      description="Erstellen Sie eine schnelle Abstimmung unter Freunden oder eine Frage, die Sie an Ihre ganze Kundschaft schicken."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="typesTitle"
      :cards="typeCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="picture-polls"
      eyebrow="Abstimmungen mit Bildern"
      :title="pictureTitle"
      :rows="pictureRows"
      class="page-component-item"
    />

    <section id="anonymous-polls" class="pm-anon page-component-item">
      <div class="pm-anon__inner">
        <SectionHeader eyebrow="Anonyme Abstimmungen" :title="anonTitle" :description="anonDescription" />
        <table class="pm-anon__table">
          <thead>
            <tr>
              <th scope="col">Wird mit jeder Stimme gespeichert</th>
              <th scope="col">Normale Abstimmung</th>
              <th scope="col">Anonyme Abstimmung</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in anonRows" :key="row.what">
              <th scope="row">{{ row.what }}</th>
              <td>{{ row.normal }}</td>
              <td>{{ row.anonymous }}</td>
            </tr>
          </tbody>
        </table>
        <p class="pm-anon__note">
          Antworten werden immer so gespeichert, wie sie eingegeben wurden. Fragen Sie in einer anonymen Abstimmung
          deshalb nicht nach Namen oder E-Mail-Adressen.
        </p>

        <h3 class="pm-fair__title">So verhindern Sie doppelte Stimmen</h3>
        <p class="pm-fair__text">
          Öffnen Sie <strong>Einstellungen</strong>, dann <strong>Zugriff &amp; Zeitplan</strong>, und schalten Sie
          <strong>Doppelte Einreichungen verhindern</strong> ein. Wählen Sie danach, was geprüft werden soll:
        </p>
        <ul class="pm-fair__text pm-fair__list">
          <li>
            <strong>IP-Adresse:</strong> eine Stimme pro Internetanschluss. Im WLAN eines Büros oder einer Schule teilen
            sich oft alle dieselbe Adresse. Dann kann nur die erste Person abstimmen.
          </li>
          <li>
            <strong>Eine Frage nach der E-Mail-Adresse:</strong> eine Stimme pro E-Mail-Adresse. Sie sehen dann, wer
            abgestimmt hat. Sagen Sie das den Leuten vorher.
          </li>
        </ul>
        <p class="pm-fair__text">
          Die IP-Prüfung braucht die Adresse, die der anonyme Modus verbirgt. Beides zusammen funktioniert deshalb
          nicht. Entscheiden Sie, was für Ihre Abstimmung wichtiger ist.
        </p>
      </div>
    </section>

    <section id="share" class="pm-share page-component-item">
      <div class="pm-share__inner">
        <SectionHeader eyebrow="Abstimmung teilen" :title="shareTitle" :description="shareDescription" />
        <div class="pm-share__grid">
          <ul class="pm-share__list">
            <li v-for="way in shareWays" :key="way.title" class="pm-share__item">
              <span class="pm-share__icon"><LucideIcon :name="way.icon" :size="20" /></span>
              <div>
                <h3 class="pm-share__title">{{ way.title }}</h3>
                <p class="pm-share__text">
                  {{ way.body }}
                  <NuxtLink v-if="way.link" :to="way.link">{{ way.linkText }}</NuxtLink>
                </p>
              </div>
            </li>
          </ul>
          <div class="pm-share__mock" aria-hidden="true">
            <div class="pm-share__bar"><span></span><span></span><span></span></div>
            <div class="pm-share__page">
              <i style="width: 46%"></i>
              <i style="width: 92%"></i>
              <i style="width: 84%"></i>
              <i style="width: 58%"></i>
              <div class="pm-share__poll" v-html="shareMock"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <AlternatingRows
      id="results"
      eyebrow="Ergebnisse"
      background="var(--gray-25, #fcfcfd)"
      :title="resultsTitle"
      :rows="resultsRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="google-forms"
      eyebrow="Formester oder Google Forms"
      colThem="Google Forms"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="pm-more">
      Sie bleiben bei Google? Lesen Sie,
      <NuxtLink :to="lp('/blog/how-to-make-a-poll-on-google-forms/')"
        >wie Sie eine Abstimmung in Google Forms erstellen (Englisch)</NuxtLink
      >. Weitere Tools im Vergleich finden Sie in unserer Liste der
      <NuxtLink :to="lp('/blog/best-poll-maker/')">besten Abstimmungstools (Englisch)</NuxtLink>.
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
      heading="Stellen Sie Ihre Frage und sammeln Sie Stimmen"
      description="Erstellen Sie Ihre Abstimmung kostenlos, teilen Sie einen Link und sehen Sie alle Stimmen an einem Ort."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.de'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FButton from '@/components/UI/FButton.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import LucideIcon from '@/components/LucideIcon.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=de'
const PAGE_URL = 'https://formester.com/de/online-abstimmung/'
const META_TITLE = 'Online-Abstimmung erstellen: kostenlos in wenigen Minuten'
const META_DESCRIPTION =
  'Online-Abstimmung kostenlos erstellen: Die KI schreibt Frage und Antworten, Sie teilen den Link oder QR-Code. Abstimmen geht ohne Konto.'
const DATE_MODIFIED = '2026-12-24'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const hero = useTemplateRef('hero')

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

// Hero: the live AI form generator. A poll is a form with one choice question.
const heroTitle = [
  { text: 'Kostenlos eine ', highlight: false, color: '#000000', bold: false },
  { text: 'Online-Abstimmung', highlight: true, color: '#000000', bold: false },
  { text: ' erstellen', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Beschreiben Sie Ihre Abstimmung, und die KI schreibt die Frage und die Antworten. Teilen Sie sie per Link oder QR-Code. Abstimmen geht auf jedem Gerät und ohne Konto.'
const heroPlaceholder =
  'Beschreiben Sie Ihre Abstimmung. Beispiel: Wo soll das Team am Freitag zu Mittag essen? Pizza, Sushi, Tacos oder Salat.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Teamessen',
    text: 'Erstelle eine Abstimmung mit einer Frage: Wo soll das Team am Freitag zu Mittag essen? Mit vier Antworten: Pizza, Sushi, Tacos und Salat.',
  },
  {
    id: 2,
    label: 'Nächste Funktion',
    text: 'Erstelle eine Abstimmung, in der Kunden wählen, welche von fünf Funktionen wir als Nächstes entwickeln sollen. Bis zu zwei Antworten sind erlaubt. Füge eine optionale Frage nach dem Grund hinzu.',
  },
  {
    id: 3,
    label: 'Unterrichts-Check',
    text: 'Erstelle eine Abstimmung für den Unterricht, wie gut die Klasse die heutige Stunde verstanden hat, mit vier Antworten von noch nicht bis sehr gut und einem optionalen Feld für Fragen.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Free-Tarif' },
  { id: 2, text: 'Keine Kreditkarte' },
  { id: 3, text: 'Abstimmen ohne Konto' },
]

// Ready polls: a click puts the poll in the box at the top. Nothing is generated until the visitor presses the button.
const readyTitle = plain('Mit einer fertigen Abstimmung starten')
const readyDescription =
  'Wählen Sie eine aus, und sie erscheint oben im Feld. Ändern Sie die Frage oder die Antworten und erstellen Sie dann die Abstimmung.'
const readyPolls = [
  {
    use: 'Team',
    question: 'Was machen wir bei unserem nächsten Teamausflug?',
    answers: ['Bowling', 'Escape Room', 'Picknick', 'Kochkurs'],
  },
  {
    use: 'Arbeit',
    question: 'An welchen Tagen möchten Sie im Büro arbeiten?',
    answers: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'],
    several: true,
  },
  {
    use: 'Kundschaft',
    question: 'Wie haben Sie von uns erfahren?',
    answers: ['Suchmaschine', 'Soziale Medien', 'Empfehlung von Freunden', 'Veranstaltung'],
  },
  {
    use: 'Produkt',
    question: 'Was hält Sie davon ab, unsere App öfter zu nutzen?',
    answers: ['Preis', 'Fehlende Funktionen', 'Schwer zu bedienen', 'Keine Zeit'],
  },
  {
    use: 'Unterricht',
    question: 'Welches Thema sollen wir vor dem Test noch einmal durchgehen?',
    answers: ['Brüche', 'Dezimalzahlen', 'Prozentrechnung', 'Textaufgaben'],
    several: true,
  },
  {
    use: 'Events',
    question: 'Wie fanden Sie die Länge der heutigen Veranstaltung?',
    answers: ['Zu kurz', 'Genau richtig', 'Zu lang'],
  },
  {
    use: 'Gemeinschaft',
    question: 'Was soll die Nachbarschaftskasse zuerst bezahlen?',
    answers: ['Spielplatz', 'Straßenlaternen', 'Gemeinschaftsgarten', 'Fahrradständer'],
  },
  {
    use: 'Freunde',
    question: 'Was machen wir am Samstagabend?',
    answers: ['Brettspiele', 'Essen gehen', 'Karaoke', 'Zu Hause bleiben'],
  },
]
const readyPrompt = ({ question, answers, several }) =>
  `Erstelle eine Abstimmung mit einer Frage. Frage: ${question} Antworten: ${answers.join(', ')}. ${
    several ? 'Mehrere Antworten sind erlaubt.' : 'Nur eine Antwort ist erlaubt.'
  }`

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='pm-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Kostenlos Abstimmung erstellen', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Frage schreiben',
    description:
      'Fragen Sie nur eine Sache und halten Sie die Antworten kurz. Die KI oben schreibt beides für Sie. In einem leeren Formular fügen Sie ein Feld „Einfachauswahl“ hinzu und tippen die Antworten ein.',
    rawHtml: shot(
      '90a9656ce9b8e681_poll_maker_step_1_question',
      930,
      690,
      'Eine Abstimmungsfrage im Formester-Editor: Wohin zum Mittagessen am Freitag, mit den Antworten Pizza, Sushi, Tacos und Salat',
    ),
  },
  {
    id: 2,
    title: 'Festlegen, wie abgestimmt wird',
    description:
      'Erlauben Sie eine Antwort oder mehrere. Sie können die Zahl der Antworten begrenzen und die Reihenfolge mischen, damit die erste Antwort keine zusätzlichen Stimmen bekommt.',
    rawHtml: shot(
      '19e34bd30451935f_poll_maker_step_2_options',
      790,
      625,
      'Einstellungen für die Mehrfachauswahl in Formester, mit zufälliger Reihenfolge und höchstens 2 Antworten',
    ),
  },
  {
    id: 3,
    title: 'Ende der Abstimmung festlegen',
    description:
      'Legen Sie ein Enddatum fest oder schließen Sie die Abstimmung nach einer bestimmten Zahl von Stimmen. Hier verhindern Sie auch doppelte Stimmen.',
    rawHtml: shot(
      '0369bdebe8d8ab79_poll_maker_step_3_settings',
      650,
      720,
      'Zugriffseinstellungen in Formester: Öffnungsdatum, Schließungsdatum, Einreichungslimit und die eingeschaltete Sperre für doppelte Einreichungen',
    ),
  },
  {
    id: 4,
    title: 'Abstimmung veröffentlichen und teilen',
    description:
      'Zum Veröffentlichen brauchen Sie ein kostenloses Konto, damit Ihre Stimmen gespeichert werden. Öffnen Sie dann den Tab „Teilen“, um den Link zu kopieren oder einen QR-Code zu erstellen.',
    rawHtml: shot(
      '69cf7638ebceeb23_poll_maker_step_4_share',
      1040,
      735,
      'Der Tab zum Teilen in Formester mit dem Link zur Abstimmung, einem Button für den QR-Code und Symbolen für soziale Netzwerke',
    ),
  },
]

// Small drawings of a poll, in the app's own field style.
const option = (label, picked, square) =>
  `<div style='display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid ${picked ? '#6434d0' : '#eaecf0'};border-radius:8px;background:${picked ? '#f0ebfa' : '#fff'};font-size:12px;color:#101828;'><span style='flex:none;width:13px;height:13px;border-radius:${square ? '4px' : '50%'};box-sizing:border-box;border:${picked ? '4px solid #6434d0' : '1px solid #d0d5dd'};background:#fff;'></span>${label}</div>`
const pollMock = (question, answers, picked, square = false) =>
  `<div style='display:grid;gap:6px;text-align:left;'><div style='font-size:12.5px;font-weight:600;color:#101828;'>${question}</div>${answers.map((a, i) => option(a, picked.includes(i), square)).join('')}</div>`

const typesTitle = plain('Abstimmungen für jeden Anlass')
const typeCards = [
  {
    title: 'Eine Antwort wählen',
    body: 'Alle haben eine Stimme, und die Antwort mit den meisten Stimmen gewinnt.',
    mockHtml: pollMock('Welcher Tag passt für das Picknick?', ['Samstag', 'Sonntag', 'Beide Tage'], [1]),
  },
  {
    title: 'Mehrere Antworten wählen',
    body: 'Erlauben Sie mehr als eine Antwort und legen Sie die Höchstzahl fest. Das passt gut zu langen Listen.',
    mockHtml: pollMock(
      'Wählen Sie bis zu zwei Funktionen',
      ['Dunkelmodus', 'Mobile App', 'Kalenderabgleich'],
      [0, 2],
      true,
    ),
  },
  {
    title: 'Abstimmungen im Unterricht',
    body: 'Prüfen Sie, ob die Klasse mitgekommen ist. Die Lernenden öffnen den Link am Handy oder Laptop und antworten ohne Anmeldung.',
    mockHtml: pollMock(
      'Wie gut haben Sie die heutige Stunde verstanden?',
      ['Noch nicht', 'Größtenteils', 'Sehr gut'],
      [1],
    ),
  },
  {
    title: 'Abstimmungen bei Events',
    body: 'Setzen Sie den QR-Code der Abstimmung auf eine Folie oder ein Plakat. Die Leute scannen ihn mit der Handykamera und stimmen ab.',
    mockHtml: pollMock('Welches Thema sollen wir als Nächstes behandeln?', ['Preise', 'Recruiting', 'Marketing'], [2]),
    link: lp('/features/qr-code-generator/'),
    linkText: 'QR-Codes für Formulare',
  },
  {
    title: 'Abstimmungen im Team',
    body: 'Treffen Sie eine Entscheidung ohne weiteres Meeting. Schicken Sie den Link in den Chat und beenden Sie die Abstimmung an einem festen Datum.',
    mockHtml: pollMock('Das wöchentliche Meeting auf Dienstag verschieben?', ['Ja', 'Nein', 'Beides passt'], [0]),
    link: lp('/features/form-limiter/'),
    linkText: 'Enddatum festlegen',
  },
  {
    title: 'Abstimmungen mit Rückfrage',
    body: 'Eine Stimme zeigt, was die Leute gewählt haben. Fügen Sie darunter eine Textfrage hinzu, um den Grund zu erfahren.',
    mockHtml: `${pollMock('Würden Sie wiederkommen?', ['Ja', 'Nein'], [0])}<div style='margin-top:8px;padding:9px 10px;border:1px solid #eaecf0;border-radius:8px;background:#fff;font-size:12px;color:#697586;text-align:left;'>Was hat Ihnen am besten gefallen?</div>`,
    link: lp('/ai-survey-generator/'),
    linkText: 'Sie brauchen eine ganze Umfrage?',
  },
]

const pictureTitle = plain('Abstimmung mit Bildern erstellen')
const pictureRows = [
  {
    title: 'Über das abstimmen lassen, was man sieht',
    body: 'Manches lässt sich schwer in Worte fassen, zum Beispiel zwei Logos oder drei Tortenentwürfe. Nehmen Sie ein Feld „Bildauswahl“ und fügen Sie jeder Antwort ein Bild hinzu.',
    bullets: [
      { text: 'Vergleichen Sie Logos, Produktfotos, Outfits oder Raumaufteilungen.' },
      { text: 'Fügen Sie unter jedem Bild eine kurze Beschriftung hinzu.' },
      { text: 'Erlauben Sie ein Bild oder mehrere.' },
    ],
    mediaHtml: shot(
      '43796169bcd5604c_poll_maker_picture_poll',
      1420,
      660,
      'Eine Abstimmung mit Bildern in Formester: Welches von drei Café-Logos soll es sein? Das Logo mit dem Eichenblatt ist ausgewählt',
    ),
  },
]

// Checked in the app: anonymous mode saves N/A for the IP address, browser and referrer.
const anonTitle = plain('Anonyme Abstimmung durchführen')
const anonDescription =
  'Das hilft, wenn Leute sich zurückhalten, weil ihre Stimme zu ihnen führen könnte. Schalten Sie in den Einstellungen unter „Allgemein“ die Option „Anonyme Einreichung“ ein. Formester speichert dann die Angaben nicht mehr, die auf eine Person hinweisen.'
const anonRows = [
  { what: 'IP-Adresse', normal: 'Ja', anonymous: 'Nein' },
  { what: 'Browser und Gerät', normal: 'Ja', anonymous: 'Nein' },
  { what: 'Seite, von der sie kamen', normal: 'Ja', anonymous: 'Nein' },
  { what: 'Zeitpunkt der Stimme', normal: 'Ja', anonymous: 'Ja' },
  { what: 'Ihre Antworten', normal: 'Ja', anonymous: 'Ja' },
]

const shareTitle = plain('Teilen Sie Ihre Abstimmung dort, wo die Leute schon sind')
const shareDescription =
  'Je leichter die Abstimmung zu erreichen ist, desto mehr Leute machen mit. Nach dem Veröffentlichen können Sie einen dieser Wege nutzen oder alle.'
const shareWays = [
  {
    icon: 'link',
    title: 'Link verschicken',
    body: 'Kopieren Sie ihn im Tab „Teilen“ und fügen Sie ihn in einen Gruppenchat, eine SMS oder eine Kalendereinladung ein.',
  },
  {
    icon: 'qr-code',
    title: 'QR-Code drucken oder zeigen',
    body: 'Laden Sie ihn herunter und setzen Sie ihn auf ein Plakat, eine Tischkarte oder Ihre letzte Folie.',
    link: lp('/features/qr-code-generator/'),
    linkText: 'QR-Code erstellen',
  },
  {
    icon: 'app-window',
    title: 'Auf Ihrer Website einbinden',
    body: 'Zeigen Sie die Abstimmung direkt auf einer Seite, als Pop-up oder in einer Seitenleiste.',
    link: lp('/features/embed-forms/'),
    linkText: 'Alle Optionen zum Einbetten',
  },
  {
    icon: 'mail',
    title: 'Frage in eine E-Mail setzen',
    body: 'Fügen Sie den Code in ein E-Mail-Tool wie Mailchimp ein. Wer auf eine Antwort klickt, öffnet die Abstimmung, und die Antwort ist schon ausgewählt.',
    link: lp('/features/embed-form-in-email/'),
    linkText: 'Formular in E-Mail einbetten (Englisch)',
  },
  {
    icon: 'share-2',
    title: 'In sozialen Medien posten',
    body: 'Im Tab „Teilen“ gibt es Buttons für Facebook, X und LinkedIn.',
  },
]
const shareMock = pollMock('Worüber sollen wir als Nächstes schreiben?', ['Rezepte', 'Reisen', 'Heimwerken'], [1])

const resultsTitle = plain('Ergebnisse ansehen und entscheiden, wer sie noch sieht')
const resultsRows = [
  {
    title: 'Ein Diagramm für jede Auswahlfrage',
    body: 'Öffnen Sie in den Ergebnissen Ihrer Abstimmung den Tab „Zusammenfassung“. Das Diagramm zeigt für jede Antwort die Zahl der Stimmen und den Anteil.',
    bullets: [
      { text: 'Filtern Sie die Zusammenfassung, um nur eine Gruppe von Stimmen zu sehen.' },
      { text: 'Laden Sie ein Diagramm als Bild oder die ganze Zusammenfassung als PDF herunter.' },
    ],
    mediaHtml: shot(
      '119815a9a9dd23c8_poll_maker_results_owner',
      1660,
      890,
      'Ergebnisse einer Abstimmung in Formester: Sushi 36 %, Tacos 31 %, Pizza 23 % und Salat 10 % von 39 Stimmen',
    ),
  },
  {
    title: 'Auch die Teilnehmenden können die Ergebnisse sehen',
    body: 'Das ist zunächst ausgeschaltet. Schalten Sie auf der Dankesseite „Ergebnis-Button anzeigen“ ein. Dann können die Leute nach dem Abstimmen die Ergebnisse öffnen.',
    bullets: [
      { text: 'Der Button erscheint, sobald 5 Personen abgestimmt haben. Sie können diese Zahl ändern.' },
      { text: 'Lassen Sie ihn aus, wenn frühe Ergebnisse spätere Stimmen beeinflussen könnten.' },
    ],
    mediaHtml: shot(
      'b1ee57be6893a6e7_poll_maker_results_voter',
      1360,
      1020,
      'Die Ergebnisseite, wie Teilnehmende sie in Formester sehen. Ihre eigene Antwort, Tacos, ist mit einem dunkleren Balken markiert',
    ),
  },
]

const compareTitle = plain('Formester und Google Forms für Abstimmungen im Vergleich')
const compareDescription =
  'Google Forms passt gut, wenn alle Teilnehmenden schon ein Google-Konto haben. Der größte Unterschied ist, wie die beiden Tools doppelte Stimmen verhindern.'
const compareRows = [
  {
    feature: 'Doppelte Stimmen begrenzen',
    us: 'Per IP-Adresse oder E-Mail, ohne Anmeldung',
    them: 'Eine Antwort pro Person, und Teilnehmende müssen sich bei Google anmelden',
  },
  {
    feature: 'Bilder als Antworten',
    us: 'Feld „Bildauswahl“',
    them: 'Ein Bild an jeder Option',
  },
  {
    feature: 'Ergebnisse für Teilnehmende',
    us: 'Ein Button nach dem Abstimmen, sobald genug Personen abgestimmt haben',
    them: 'Ein Link zur Zusammenfassung nach dem Abstimmen',
  },
  {
    feature: 'Aussehen',
    us: 'Eigene Farben, Schriften und eigenes Logo',
    them: 'Kopfbild, Designfarbe und Schriften',
  },
]

const testimonialsHeading = plain('Das sagen andere über Formester')
const testimonials = [
  {
    id: 1,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Beitragseinreichungen, die Erfassung von Leads, Feedback und Umfragen. Einfacher geht es nicht.',
  },
  {
    id: 2,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    comment:
      'Ich habe lange nach einem Produkt gesucht, mit dem ich Newsletter und Umfragen an meine Datenbank senden kann. Ich habe viele verschiedene Programme ausprobiert, und viele waren schwer zu bedienen und langsam zu erlernen. Formester dagegen war super einfach einzurichten, und die Bedienung ist nahtlos! Ich kann es nur empfehlen!',
  },
  {
    id: 3,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment:
      'Ich nutze Formester wirklich gern. Es ist übersichtlich und unkompliziert und erfüllt gut, was es leisten soll.',
  },
]

const faqTitle = plain('Fragen zu Online-Abstimmungen')
const faqList = [
  {
    id: 1,
    header: 'Ist eine Online-Abstimmung mit Formester kostenlos?',
    body: 'Ja. Der Free-Tarif von Formester enthält unbegrenzt viele Abstimmungen, unbegrenzt viele Antworten und alle Fragetypen. Kostenlose Abstimmungen zeigen ein kleines Badge „Erstellt mit Formester“, das Sie in einem bezahlten Tarif entfernen können.',
  },
  {
    id: 2,
    header: 'Kann ich mit Formester eine Abstimmung ohne Anmeldung erstellen?',
    body: 'Sie können auf der Abstimmungsseite von Formester ohne Konto eine Abstimmung erstellen und in der Vorschau ansehen. Um sie zu veröffentlichen und Stimmen zu sammeln, brauchen Sie ein kostenloses Konto. Eine Kreditkarte ist nicht nötig.',
  },
  {
    id: 3,
    header: 'Brauchen Teilnehmende ein Formester-Konto?',
    body: 'Nein. Wer den Link oder den QR-Code hat, kann bei einer Formester-Abstimmung am Handy oder Computer abstimmen, ohne sich anzumelden oder eine App zu installieren.',
  },
  {
    id: 4,
    header: 'Kann ich ein schnelles Stimmungsbild einholen?',
    body: 'Ja. Ein Stimmungsbild, auf Englisch Straw Poll, ist eine schnelle, informelle Abstimmung. Sie zeigt vor der eigentlichen Entscheidung, was eine Gruppe denkt. Stellen Sie eine Frage, fügen Sie ein paar Antworten hinzu und teilen Sie den Link.',
  },
  {
    id: 5,
    header: 'Kann ich mit Formester während eines Vortrags abstimmen lassen?',
    body: 'Ja, Formester eignet sich gut, wenn die Leute per Link oder QR-Code abstimmen und Sie die Ergebnisse danach ansehen. Sollen die Ergebnisse schon während der Abstimmung auf Ihren Folien erscheinen, nehmen Sie ein Präsentationstool wie Slido oder Mentimeter.',
  },
  {
    id: 6,
    header: 'Kann ich Formester für eine offizielle Wahl nutzen?',
    body: 'Formester eignet sich als Online-Abstimmungstool für informelle Entscheidungen, etwa im Team oder im Verein. Es prüft nicht, wer die einzelnen Teilnehmenden sind. Nehmen Sie für eine rechtlich bindende oder offizielle Wahl einen spezialisierten Wahldienst.',
  },
  {
    id: 7,
    header: 'Wie erstellt die KI eine Abstimmung?',
    body: 'Sie beschreiben die Abstimmung in einem Satz, und die KI baut ein Formular mit Ihrer Frage und den Antworten. Vor dem Teilen können Sie den Text ändern, Antworten hinzufügen oder entfernen und eigene Farben wählen.',
  },
]

const ctaButtons = [
  { id: 1, link: SIGN_UP_URL, text: 'Kostenlos Abstimmung erstellen', type: 'Primary', showArrow: true },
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
    name: 'Formester Poll Maker',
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
      { '@type': 'ListItem', position: 2, name: 'Online-Abstimmung', item: PAGE_URL },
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

<style scoped src="../assets/css/pages/poll-maker.css"></style>
