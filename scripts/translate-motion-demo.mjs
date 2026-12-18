// Builds the German copy of the AI form builder demo that the home page embeds
// (public/ai-form-builder-motion/index.html -> index.de.html).
//
// The demo is an exported animation with its text inline, so the translation
// is a list of exact replacements. Run this again after the English demo
// changes; it stops and names any English text it can no longer find.
//
//   node scripts/translate-motion-demo.mjs
//
// UI labels match the app's German (formester-app/app/javascript/locales/de).
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { recordTranslation } from './check-translations.mjs'

const DIR = fileURLToPath(new URL('../public/ai-form-builder-motion/', import.meta.url))
const SOURCE = 'public/ai-form-builder-motion/index.html'
const TARGET = 'public/ai-form-builder-motion/index.de.html'

// Text between tags, matched whole so short labels like "Build" or "AI" never
// touch CSS or script. Whitespace around the text is kept.
const TEXT = [
  ['Create Form with AI', 'Formular mit KI erstellen'],
  [
    'Automatically generate smart, customizable forms using AI.',
    'Die KI erstellt Formulare, die Sie anschließend anpassen können.',
  ],
  ['Describe Your Form', 'Beschreiben Sie Ihr Formular'],
  // The prompt is what a user types to the AI, so it uses du, like the prompt in the mobile graphic.
  [
    'Create a client onboarding form that collects company details,',
    'Erstelle ein Onboarding-Formular für Kunden, das Firmendaten,',
  ],
  ['project requirements, supporting documents,', 'Projektanforderungen, Unterlagen'],
  ['and approval consent.', 'und eine Einwilligung abfragt.'],
  [
    'Create a client onboarding form that collects company details, project requirements, supporting documents, and approval consent.',
    'Erstelle ein Onboarding-Formular für Kunden, das Firmendaten, Projektanforderungen, Unterlagen und eine Einwilligung abfragt.',
  ],
  ['Attach files', 'Dateien anhängen'],
  ['PDF or Image · max 10 MB', 'PDF oder Bild · max. 10 MB'],
  ['Agent mode', 'Agentenmodus'],
  ['Or create using our Prompts:', 'Oder erstellen Sie mit unseren Prompts:'],
  ['Client Onboarding', 'Kunden-Onboarding'],
  ['Customer Feedback', 'Kundenfeedback'],
  ['Event Registration', 'Veranstaltungsanmeldung'],
  ['Contact Us', 'Kontaktformular'],
  ['Job Application', 'Bewerbung'],
  ['Survey Form', 'Umfrage'],
  ['Build', 'Erstellen'],
  ['PDF Editor', 'PDF-Editor'],
  ['Embed', 'Einbetten'],
  ['Share', 'Teilen'],
  ['Results', 'Ergebnisse'],
  ['Automate', 'Automatisieren'],
  ['Publish', 'Veröffentlichen'],
  ['Add Elements', 'Elemente hinzufügen'],
  ['Preview', 'Vorschau'],
  ['✓ Approve', '✓ Übernehmen'],
  ['✕ Reject', '✕ Ablehnen'],
  ['Conditional', 'Bedingt'],
  ['Drop files or browse · PDF, DOCX, PNG', 'Dateien ablegen oder auswählen · PDF, DOCX, PNG'],
  ['I approve the scope and timeline', 'Ich bestätige Umfang und Zeitplan'],
  ['SETTINGS', 'EINSTELLUNGEN'],
  ['Required · On', 'Pflichtfeld · An'],
  ['Shows if Project type = Website redesign', 'Sichtbar, wenn Projektart = Website-Relaunch'],
  ['All settings', 'Alle Einstellungen'],
  ['AI', 'KI'],
  ['Advanced', 'Erweitert'],
  ['Auto-approve', 'Automatisch übernehmen'],
  [
    'Eight questions on one page, with email validation and a follow-up for website work.',
    'Acht Fragen auf einer Seite, mit E-Mail-Validierung und einer Folgefrage für Website-Projekte.',
  ],
  [
    'The website follow-up needs your call — I added it as a conditional question.',
    'Bei der Folgefrage zur Website brauche ich Ihre Entscheidung. Ich habe sie als bedingte Frage hinzugefügt.',
  ],
  ['Approve all', 'Alle übernehmen'],
  ['Ask for a change…', 'Nach einer Änderung fragen …'],
  ['Back to editor', 'Zurück zum Editor'],
  ['Respondent preview', 'Vorschau für Befragte'],
  ['Client onboarding', 'Kunden-Onboarding'],
  ['7 questions · about 3 minutes', '7 Fragen · etwa 3 Minuten'],
  ['Ready', 'Bereit'],
  ['Company details', 'Unternehmensdaten'],
  ['Contact name', 'Ansprechperson'],
  ['First and last name', 'Vor- und Nachname'],
  ['Work email', 'Geschäftliche E-Mail'],
  ['name@company.com', 'name@firma.de'],
  ['Company name', 'Firmenname'],
  ['Registered company name', 'Eingetragener Firmenname'],
  ['Project requirements', 'Projektanforderungen'],
  ['Project type', 'Projektart'],
  ['Website redesign', 'Website-Relaunch'],
  ['New product build', 'Neues Produkt'],
  ['Ongoing support', 'Laufender Support'],
  ['Project brief', 'Projektbeschreibung'],
  ['What are you trying to achieve?', 'Was möchten Sie erreichen?'],
  ['Supporting documents', 'Unterlagen'],
  [
    'I approve the project details and consent to follow-up.',
    'Ich bestätige die Projektdetails und bin mit einer Kontaktaufnahme einverstanden.',
  ],
  ['Every field stays editable.', 'Jedes Feld bleibt bearbeitbar.'],
  ['Submit request', 'Anfrage senden'],
  ['Add Page', 'Seite hinzufügen'],
  ['Page 1', 'Seite 1'],
  ['Thank You 1', 'Dankesseite 1'],
  ['Describe', 'Beschreiben'],
  ['Watch it build', 'Zusehen, wie es entsteht'],
  ['Review and publish', 'Prüfen und veröffentlichen'],
]

// Single-quoted strings in the animation script.
const SCRIPT = [
  ['Read brand-brief.pdf', 'brand-brief.pdf gelesen'],
  ['Planned 8 questions, 1 page', '8 Fragen auf 1 Seite geplant'],
  ['Writing questions', 'Fragen werden geschrieben'],
  ['Adding validation', 'Validierung wird hinzugefügt'],
  ['Adding conditional logic', 'Bedingte Logik wird hinzugefügt'],
  ['0.9s', '0,9 s'],
  ['1.8s', '1,8 s'],
  ['0.7s', '0,7 s'],
  ['Contact name', 'Ansprechperson'],
  ['First and last name', 'Vor- und Nachname'],
  ['Work email', 'Geschäftliche E-Mail'],
  ['name@company.com', 'name@firma.de'],
  ['Must be a valid work email address.', 'Muss eine gültige geschäftliche E-Mail-Adresse sein.'],
  ['Company name', 'Firmenname'],
  ['Registered company name', 'Eingetragener Firmenname'],
  ['Project type', 'Projektart'],
  ['Website redesign', 'Website-Relaunch'],
  ['New product build', 'Neues Produkt'],
  ['Ongoing support', 'Laufender Support'],
  ['Which pages need redesigning?', 'Welche Seiten sollen neu gestaltet werden?'],
  ['List the pages or sections', 'Seiten oder Bereiche auflisten'],
  ['Project brief', 'Projektbeschreibung'],
  ['What are you trying to achieve?', 'Was möchten Sie erreichen?'],
  ['Supporting documents', 'Unterlagen'],
  ['Approval consent', 'Einwilligung'],
  ['AI added this field', 'Von der KI hinzugefügt'],
  ['1 of 1', '1 von 1'],
  ['Draft ready', 'Entwurf fertig'],
  ['Ready to publish', 'Bereit zur Veröffentlichung'],
  ['AI is building this form…', 'Die KI erstellt dieses Formular …'],
  ['1 field waiting on canvas', '1 Feld wartet auf Ihre Freigabe'],
  ['Draft ready · all changes approved', 'Entwurf fertig · alle Änderungen übernommen'],
  ['Pause the product demonstration', 'Produktdemo anhalten'],
  ['Play the product demonstration', 'Produktdemo abspielen'],
  ['Generating…', 'Wird erstellt …'],
  ['Generate Form', 'Formular generieren'],
  ['Untitled Form', 'Neues Formular'],
  ['Client onboarding', 'Kunden-Onboarding'],
  // Shown after a count, as "1 ausstehend" or "0 ausstehend", like the app.
  ['waiting on you', 'ausstehend'],
]

// Visible text that stays as it is in German: product and file names.
const KEEP = new Set(['Core', 'Design', 'Formester', 'brand-brief.pdf'])

// Script strings that are code, not text: field types, CSS keywords and the
// reduced-motion query. CSS colours, variables and sizes are recognised below.
const CODE = new Set([
  'function',
  '(prefers-reduced-motion: reduce)',
  'text',
  'choice',
  'long',
  'file',
  'check',
  'flex',
  'none',
  'transparent',
])
const CSS_VALUE = /^(var\(--[\w-]+\)|#[\da-f]{3,8}|(-?[\d.]+(px|s|ms|%|em|rem)?\s*)+)$/i

const DEMO_SCRIPT = /<script\b[^>]*\btype=["']text\/x-dc["'][^>]*>[\s\S]*?<\/script>/gi
// Stands in for the animation script while the markup around it is translated.
const HOLE = '\u0000\u0000'

const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Text a visitor sees: text between tags, and labels in attributes.
const markupText = (markup) => {
  const body = markup.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<script[\s\S]*?<\/script>/g, '')
  return [
    ...[...body.matchAll(/>([^<]+)</g)].map((m) => m[1]),
    ...[...body.matchAll(/\s(?:aria-label|title|placeholder|alt)=(["'])(.*?)\1/g)].map((m) => m[2]),
  ]
    .map((text) => text.replace(/\{\{[^}]*\}\}/g, '').trim())
    .filter((text) => /\p{L}/u.test(text))
}

// Every string literal in the script with a letter in it, except code.
const scriptText = (script) =>
  [...script.matchAll(/'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`([^`]*)`/g)]
    .map((m) => (m[1] ?? m[2] ?? m[3].replace(/\$\{[^}]*\}/g, '')).replace(/\\(.)/g, '$1').trim())
    .filter((text) => /\p{L}/u.test(text) && !CODE.has(text) && !CSS_VALUE.test(text))

export function translateDemo(html) {
  const missing = []
  const scripts = html.match(DEMO_SCRIPT) ?? []
  if (scripts.length !== 1) throw new Error(`Expected one text/x-dc script in the demo, found ${scripts.length}`)
  if (!html.includes('<html>')) throw new Error('The demo no longer starts with a plain <html> tag')

  let [script] = scripts
  let markup = html.replace(script, HOLE).replace('<html>', '<html lang="de">')
  for (const [en, de] of TEXT) {
    const re = new RegExp(`>(\\s*)${escape(en)}(\\s*)<`, 'g')
    if (!re.test(markup)) missing.push(en)
    markup = markup.replace(re, (_, before, after) => `>${before}${de}${after}<`)
  }

  for (const [en, de] of SCRIPT) {
    const quoted = [`'${en}'`, `"${en}"`].filter((q) => script.includes(q))
    if (!quoted.length) missing.push(en)
    for (const q of quoted) script = script.replaceAll(q, q[0] + de.replaceAll(q[0], `\\${q[0]}`) + q[0])
  }
  if (missing.length) throw new Error(`English text not found in the demo:\n  ${missing.join('\n  ')}`)

  // Anything left that isn't German is new or changed English text.
  const german = new Set([...TEXT, ...SCRIPT].map(([, de]) => de))
  const scriptBody = script.slice(script.indexOf('>') + 1, script.lastIndexOf('</script>'))
  const untranslated = [...new Set([...markupText(markup), ...scriptText(scriptBody)])].filter(
    (text) => !german.has(text) && !KEEP.has(text),
  )
  if (untranslated.length)
    throw new Error(`Text in the demo has no German version yet:\n  ${untranslated.join('\n  ')}`)

  return markup.replace(HOLE, () => script)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(`${DIR}index.de.html`, translateDemo(readFileSync(`${DIR}index.html`, 'utf8')))
  recordTranslation(TARGET, [SOURCE])
  console.log(`Wrote ${TARGET}`)
}
