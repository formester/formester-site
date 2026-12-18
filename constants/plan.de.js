// Plans and the comparison table for the German pricing page (/de/preise/).
//
// Built from the English data in plan.js, so prices, limits, ticks and links
// always match the English page. Only the text goes through DE below. When
// plan.js gains a string, add its German here: tests/plan-de.test.mjs lists any
// that are missing, and until then the English text shows.
import * as en from './plan.js'
import { SITE_URL, localizedPath } from '../i18n/routes.js'

export const DE = {
  // Plan descriptions
  'For individuals who need to quickly collect data through forms.':
    'Für Einzelpersonen, die schnell Daten über Formulare erfassen möchten.',
  'For individuals who need to create beautiful, branded forms on a regular basis.':
    'Für Einzelpersonen, die regelmäßig schöne Formulare mit eigenem Branding erstellen.',
  'For organizations to create unlimited forms that are fully customizable.':
    'Für Organisationen, die unbegrenzt viele Formulare frei gestalten.',
  'For organizations needing custom plan as per the requirements.':
    'Für Organisationen, die einen individuellen Tarif brauchen.',

  // Plan card features
  'Unlimited forms': 'Unbegrenzte Formulare',
  'Unlimited responses': 'Unbegrenzte Antworten',
  'AI form creator': 'KI-Formular-Generator',
  Workflows: 'Workflows',
  'All field types': 'Alle Feldtypen',
  'Card-style forms': 'Formulare im Kartenstil',
  'Quiz auto-scoring': 'Automatische Quiz-Bewertung',
  'Drop-off analysis': 'Abbruchanalyse',
  'Custom email notifications': 'Individuelle E-Mail-Benachrichtigungen',
  'Payment collection': 'Zahlungen annehmen',
  'Everything in Free': 'Alles aus Free',
  'Remove all branding': 'Sämtliches Branding entfernen',
  'Conditional logic and rules': 'Bedingte Logik und Regeln',
  'Unlimited Google Sheets': 'Unbegrenzt viele Google Sheets',
  'Backend only forms': 'Reine Backend-Formulare',
  'Connect to GTM & GA4': 'Anbindung an GTM und GA4',
  'Add Meta tags for SEO': 'Meta-Tags für SEO hinzufügen',
  'Email Verification': 'E-Mail-Verifizierung',
  'Add Custom Scripts': 'Eigene Skripte einbinden',
  'Everything in Personal': 'Alles aus Personal',
  'API access': 'API-Zugriff',
  'PDF exports': 'PDF-Export',
  '25 Team members': '25 Teammitglieder',
  'Real-time collaboration': 'Zusammenarbeit in Echtzeit',
  '50 GB file storage': '50 GB Dateispeicher',
  'Address Autocomplete': 'Automatische Adressergänzung',
  'View partial submissions': 'Unvollständige Einreichungen ansehen',
  'Add Translations to forms': 'Formulare übersetzen',
  'Everything in Business': 'Alles aus Business',
  'HIPAA compliance with a signed BAA': 'HIPAA-Konformität mit unterzeichnetem BAA',
  'Custom limits': 'Individuelle Limits',
  'Custom form building': 'Individuelle Formularerstellung',
  'Unlimited webhooks': 'Unbegrenzte Webhooks',
  'High-volume file uploads': 'Datei-Uploads in großem Umfang',
  'Unlimited signatures': 'Unbegrenzte Unterschriften',
  'Add unlimited team members': 'Unbegrenzt viele Teammitglieder',
  'Priority support': 'Priorisierter Support',

  // Comparison table: categories
  Usage: 'Nutzung',
  'AI native': 'KI-Funktionen',
  'Quiz features': 'Quiz-Funktionen',
  Branding: 'Branding',
  'PDF generation': 'PDF-Erstellung',
  Emails: 'E-Mails',
  'Admin & collaboration': 'Verwaltung und Zusammenarbeit',
  Automation: 'Automatisierung',
  Analytics: 'Analysen',
  Integrations: 'Integrationen',
  'Security & compliance': 'Sicherheit und Compliance',
  Support: 'Support',

  // Comparison table: values
  Unlimited: 'Unbegrenzt',
  '$0.25/mo': '0,25 $/Monat',
  '$0.50/mo': '0,50 $/Monat',
  '$2.50/mo': '2,50 $/Monat',
  '2 daily': '2 pro Tag',
  '10 daily': '10 pro Tag',
  '50 daily': '50 pro Tag',
  Basic: 'Basis',
  'AI powered': 'KI-gestützt',
  'Adaptive AI': 'Adaptive KI',
  Advanced: 'Erweitert',
  '100 MB': '100 MB',
  '1 GB': '1 GB',
  '50 GB': '50 GB',
  '100 runs/mo': '100/Monat',
  '1,000 runs/mo': '1.000/Monat',
  '10,000 runs/mo': '10.000/Monat',

  // Comparison table: features and their tooltips
  'Number of Forms': 'Anzahl der Formulare',
  'Total forms you can create': 'Formulare, die Sie insgesamt erstellen können',
  Responses: 'Antworten',
  'Monthly responses you can collect': 'Antworten, die Sie pro Monat sammeln können',
  'Fields per Form': 'Felder pro Formular',
  'Max fields allowed per form': 'Maximale Anzahl an Feldern pro Formular',
  'Card Style Forms': 'Formulare im Kartenstil',
  'Step-by-step card form layout': 'Formular Schritt für Schritt als Karten',
  'Number of Seats': 'Nutzerplätze',
  'Team members in your workspace': 'Teammitglieder in Ihrem Workspace',
  'AI credits': 'KI-Guthaben',
  'Credits for AI-powered features, included each month': 'Monatlich enthaltenes Guthaben für KI-Funktionen',
  'AI Form Generation': 'Formulare mit KI erstellen',
  'Create detailed forms & surveys with prompts': 'Detaillierte Formulare und Umfragen per Prompt erstellen',
  'AI Editing': 'Mit KI bearbeiten',
  'Edit existing forms with prompts': 'Bestehende Formulare per Prompt bearbeiten',
  'AI Multilingual Translation': 'KI-Übersetzung',
  'Translate forms into 80+ languages': 'Formulare in über 80 Sprachen übersetzen',
  'AI Logic Branching': 'Verzweigungslogik mit KI',
  'Create conditional rules with prompts': 'Regeln für bedingte Logik per Prompt erstellen',
  'AI Powered Emails': 'KI-gestützte E-Mails',
  'Personalize email subject & body with form data': 'Betreff und Text von E-Mails mit Formulardaten personalisieren',
  'AI Powered Spam Protection': 'KI-Spamschutz',
  'Block all kinds of spam with powerful AI detection': 'Spam jeder Art mit KI-Erkennung blockieren',
  'Conditional logic': 'Bedingte Logik',
  'Show or hide fields based on user input': 'Felder abhängig von den Eingaben ein- oder ausblenden',
  'Pre-built Themes': 'Fertige Themes',
  'Ready-to-use form templates': 'Sofort einsetzbare Formularvorlagen',
  'Collect E-signatures': 'E-Signaturen einholen',
  'Capture legally binding signs': 'Rechtsverbindliche Unterschriften erfassen',
  'Embed Media': 'Medien einbetten',
  'Embed images, videos, or audio inside the form': 'Bilder, Videos oder Audio im Formular einbetten',
  'Rating Scales': 'Bewertungsskalen',
  'Collect ratings and feedback with customizable scales': 'Bewertungen und Feedback mit anpassbaren Skalen sammeln',
  'Pre-fill Fields': 'Felder vorausfüllen',
  'Pre-fill forms with known user details': 'Formulare mit bekannten Daten der Person vorausfüllen',
  'Collect Payments': 'Zahlungen annehmen',
  'Accept payments in forms': 'Zahlungen direkt im Formular annehmen',
  'Form Limiter': 'Formular-Limits',
  'Close forms on a specific date, time or count':
    'Formulare zu einem festgelegten Zeitpunkt oder nach einer bestimmten Anzahl von Einreichungen schließen',
  'Generate QR Code': 'QR-Code erstellen',
  'Create unique QR codes for your forms & surveys': 'Eigene QR-Codes für Ihre Formulare und Umfragen erstellen',
  'Auto-fill address fields with Google Maps API': 'Adressfelder über die Google Maps API automatisch ausfüllen',
  'Appointment Scheduling': 'Terminbuchung',
  'Let users book time slots within the form': 'Zeitfenster direkt im Formular buchen lassen',
  'File uploads': 'Datei-Uploads',
  'Let users uploads all types of files and documents': 'Dateien und Dokumente aller Art hochladen lassen',
  'Redirect to URL': 'Weiterleitung zu einer URL',
  'Send users to a custom page after completion': 'Nach dem Absenden auf eine eigene Seite weiterleiten',
  'Cloudflare Turnstile': 'Cloudflare Turnstile',
  'Let Turnstile auto-check for spam (Better than CAPTCHA)':
    'Turnstile prüft automatisch auf Spam (besser als CAPTCHA)',
  Recaptcha: 'reCAPTCHA',
  'Add Google’s CAPTCHA to block spam bots': 'Das CAPTCHA von Google gegen Spam-Bots einbinden',
  "Use Formester's backend to store all the submissions from an existing form":
    'Alle Einreichungen eines bestehenden Formulars im Formester-Backend speichern',
  'Auto-scoring': 'Automatische Bewertung',
  'Assign scores to each answers and calculate totals in real time':
    'Jeder Antwort Punkte zuweisen und die Summe in Echtzeit berechnen',
  'Outcome Quiz': 'Ergebnis-Quiz',
  "Show different results based on user's responses": 'Je nach Antworten unterschiedliche Ergebnisse anzeigen',
  Timer: 'Timer',
  'Add urgency with count-down timer': 'Mit einem Countdown für Zeitdruck sorgen',
  'Show Real-time Feedback': 'Sofort-Feedback',
  'Give instant right/wrong feedback as users answer':
    'Teilnehmenden beim Antworten sofort anzeigen, ob sie richtig oder falsch liegen',
  'Add Logo': 'Logo hinzufügen',
  'Add your brand logo to forms for personalization': 'Ihr Logo im Formular anzeigen',
  'Remove Branding': 'Branding entfernen',
  'Make your forms truely yours': 'Das Formester-Branding aus Ihren Formularen entfernen',
  'Add Custom Domain': 'Eigene Domain',
  'Use your own domain in form URL': 'Ihre eigene Domain in der Formular-URL verwenden',
  'Custom URL': 'Eigene URL',
  'Edit and personalize form URL slug': 'Den Pfad der Formular-URL anpassen',
  'Edit Meta Tags': 'Meta-Tags bearbeiten',
  'Customize SEO meta tags like title and description': 'SEO-Meta-Tags wie Titel und Beschreibung anpassen',
  'Custom Branding Kit': 'Eigenes Branding-Kit',
  'Set consistent fonts, colors, and logos across all forms':
    'Einheitliche Schriften, Farben und Logos für alle Formulare festlegen',
  'Add Favicon': 'Favicon hinzufügen',
  "Add your brand's logo as the form favicon": 'Ihr Logo als Favicon des Formulars verwenden',
  'Embed Scripts': 'Skripte einbinden',
  'Add tracking or custom scripts inside the form': 'Tracking- oder eigene Skripte im Formular einbinden',
  'Convert PDFs to Fillable Forms': 'PDFs in ausfüllbare Formulare umwandeln',
  'Turn static PDFs into interactive, fillable online forms':
    'Statische PDFs in interaktive Online-Formulare verwandeln',
  'Generate Custom PDF with Submission': 'Individuelles PDF zu jeder Einreichung',
  'Generate a personalized PDF after form is submitted':
    'Nach dem Absenden automatisch ein personalisiertes PDF erstellen',
  'Verify email addresses with OTP confirmation': 'E-Mail-Adressen per Einmalcode bestätigen',
  'Respondent Emails': 'E-Mails an Befragte',
  'Send automatic emails to users who fill the form': 'Automatische E-Mails an alle senden, die das Formular ausfüllen',
  'Send Submission Copy': 'Kopie der Einreichung senden',
  'Share a copy of the form submission with the user': 'Der ausfüllenden Person eine Kopie ihrer Einreichung senden',
  'Self Email Notifications': 'E-Mail-Benachrichtigungen für Sie',
  'Get notified by email whenever a new submission happens':
    'Bei jeder neuen Einreichung per E-Mail benachrichtigt werden',
  'Custom Emails': 'Individuelle E-Mails',
  'Personalize email content & subject with form data':
    'Inhalt und Betreff von E-Mails mit Formulardaten personalisieren',
  'Email Attachments': 'E-Mail-Anhänge',
  'Send downloadable files as email attachments post-submission': 'Nach dem Absenden Dateien als E-Mail-Anhang senden',
  'Conditional Emails': 'Bedingte E-Mails',
  'Send different emails based on how users answer': 'Je nach Antworten unterschiedliche E-Mails senden',
  Workspaces: 'Workspaces',
  'Manage multiple forms or projects under organized workspaces':
    'Mehrere Formulare oder Projekte in Workspaces organisieren',
  'Real-Time Submission Collaboration': 'Gemeinsam ausfüllen in Echtzeit',
  'Let team members fill parts of a form in stages (great for approvals)':
    'Teammitglieder füllen Teile eines Formulars nacheinander aus (ideal für Freigaben)',
  'Save and Resume Submissions': 'Speichern und später fortsetzen',
  'Allow respondents to save and resume their progress':
    'Befragte speichern ihren Fortschritt und machen später weiter',
  'Granular Permissions': 'Detaillierte Berechtigungen',
  'Set who can edit, view, or submit at a detailed level':
    'Genau festlegen, wer bearbeiten, ansehen oder absenden darf',
  'Close Forms': 'Formulare schließen',
  'Stop form submissions anytime with a simple toggle': 'Einreichungen jederzeit per Schalter stoppen',
  'Automate what happens after a submission. Runs per month':
    'Automatisieren, was nach einer Einreichung passiert. Ausführungen pro Monat',
  Webhooks: 'Webhooks',
  'Push form data instantly to other tools or services': 'Formulardaten sofort an andere Tools oder Dienste senden',
  'Access to Formester’s API': 'Zugriff auf die Formester-API',
  'Get full API access to manage forms and responses programmatically':
    'Voller API-Zugriff, um Formulare und Antworten programmatisch zu verwalten',
  'API Powered Forms': 'API-gestützte Formulare',
  'Prefill form data dynamically from external sources': 'Formulardaten dynamisch aus externen Quellen vorausfüllen',
  'Offline Forms': 'Offline-Formulare',
  'Allow users to fill out the form even when they are offline':
    'Formulare auch ohne Internetverbindung ausfüllen lassen',
  'Submissions Control': 'Einreichungen verwalten',
  'View, filter, and sort responses in a table format': 'Antworten in einer Tabelle ansehen, filtern und sortieren',
  'Add tracking or automation scripts inside the form': 'Tracking- oder Automatisierungsskripte im Formular einbinden',
  'Form Analytics': 'Formularanalysen',
  'Get deep insights into form performance and usage': 'Genaue Einblicke in Leistung und Nutzung Ihrer Formulare',
  'Field Wise Analytics': 'Analysen pro Feld',
  'Summarize answers on a field level': 'Antworten für jedes Feld zusammenfassen',
  'View Partial Submissions': 'Unvollständige Einreichungen ansehen',
  'See responses from users who didn’t finish the form':
    'Antworten von Personen sehen, die das Formular nicht abgeschlossen haben',
  'Drop Off Rates': 'Abbruchraten',
  'See how many users dropped off before completion': 'Sehen, wie viele Personen vor dem Abschluss abbrechen',
  'Alert Users Before Drop Off': 'Hinweis vor dem Abbruch',
  'Show a message to stop users from abandoning the form':
    'Eine Nachricht anzeigen, damit Personen das Formular nicht abbrechen',
  'Drop Off Page': 'Abbruchseite',
  'Identify the exact page users leave the form': 'Die Seite finden, auf der Personen das Formular verlassen',
  Demographics: 'Demografie',
  'See where users are submitting the form from': 'Sehen, von wo aus das Formular abgesendet wird',
  'IP Tracking': 'IP-Tracking',
  'See form submitters IP address': 'Die IP-Adresse der absendenden Person sehen',
  Devices: 'Geräte',
  'See what devices users are submitting from (mobile, desktop, etc.)':
    'Sehen, mit welchen Geräten Personen das Formular absenden (Smartphone, Desktop usw.)',
  'UTM Tracking': 'UTM-Tracking',
  'Track UTM parameters using hidden fields': 'UTM-Parameter über versteckte Felder erfassen',
  Stripe: 'Stripe',
  'Collect payments directly using Stripe': 'Zahlungen direkt über Stripe annehmen',
  PayPal: 'PayPal',
  'Accept PayPal payments via your forms': 'PayPal-Zahlungen über Ihre Formulare annehmen',
  'SMTP Integration': 'SMTP-Integration',
  'Send emails from your SMTP email': 'E-Mails über Ihren eigenen SMTP-Server senden',
  HubSpot: 'HubSpot',
  'Send leads and responses to your HubSpot CRM': 'Leads und Antworten an Ihr HubSpot-CRM übertragen',
  'Google Sheets': 'Google Sheets',
  'Push form data to a Google spreadsheet': 'Formulardaten in eine Google-Tabelle übertragen',
  Slack: 'Slack',
  'Get real-time notifications in Slack': 'Benachrichtigungen in Echtzeit in Slack erhalten',
  Discord: 'Discord',
  'Send alerts or updates to your Discord server': 'Benachrichtigungen an Ihren Discord-Server senden',
  Notion: 'Notion',
  'Log form responses into Notion automatically': 'Antworten automatisch in Notion speichern',
  Zapier: 'Zapier',
  'Connect Formester to 5000+ apps using Zapier': 'Formester über Zapier mit über 5.000 Apps verbinden',
  Salesforce: 'Salesforce',
  'Sync form data directly to Salesforce CRM': 'Formulardaten direkt mit Salesforce CRM synchronisieren',
  Gmail: 'Gmail',
  'Send customized Gmail emails based on form logic':
    'Individuelle E-Mails über Gmail senden, gesteuert durch die Formularlogik',
  Mailchimp: 'Mailchimp',
  'Add form leads directly to Mailchimp lists': 'Leads direkt in Mailchimp-Listen eintragen',
  SureTriggers: 'SureTriggers',
  'Trigger automated workflows using SureTriggers integration': 'Automatisierte Workflows über SureTriggers auslösen',
  'HIPAA Compliance': 'HIPAA-Konformität',
  'Enterprise plan only, with a signed Business Associate Agreement (BAA)':
    'Nur im Enterprise-Tarif, mit unterzeichnetem Business Associate Agreement (BAA)',
  'Chat Support': 'Chat-Support',
  'Chat with our experts in real time': 'In Echtzeit mit unseren Fachleuten chatten',
  'Priority Support': 'Priorisierter Support',
  'Get a dedicated expert to help you solve your queries': 'Eine feste Ansprechperson hilft bei Ihren Fragen',
}

// Ticks ("Yes"), dashes and numbers carry no text.
const isText = (value) => typeof value === 'string' && /\p{L}|\$/u.test(value) && value !== 'Yes'

const t = (value) => (isText(value) && Object.hasOwn(DE, value) ? DE[value] : value)

// "$13" -> "13 $", the German order for an amount and its currency.
const price = (value) => value?.replace(/^\$(.+)$/, '$1 $')

// Links to pages that have a German version go there instead.
export const localizeLink = (url) => {
  if (!url?.startsWith(SITE_URL)) return url
  const path = url.slice(SITE_URL.length)
  const german = localizedPath(path, 'de')
  return german === path ? url : SITE_URL + german
}

const plan = (p) => ({
  ...p,
  ...(p.price && { price: price(p.price), prevPrice: price(p.prevPrice) }),
  description: t(p.description),
  features: p.features.map(t),
})

export const free = plan(en.free)
export const enterprise = plan(en.enterprise)
export const personalMonthly = plan(en.personalMonthly)
export const businessMonthly = plan(en.businessMonthly)
export const personalYearly = plan(en.personalYearly)
export const businessYearly = plan(en.businessYearly)

export const comparisonTableFeatures = en.comparisonTableFeatures.map((category) => ({
  category: t(category.category),
  features: category.features.map((f) => ({
    ...f,
    name: t(f.name),
    description: t(f.description),
    free: t(f.free),
    pro: t(f.pro),
    business: t(f.business),
    link: localizeLink(f.link),
  })),
}))

/** English strings in plan.js that DE has no German for yet. */
export function untranslated() {
  const plans = [en.free, en.enterprise, en.personalMonthly, en.businessMonthly, en.personalYearly, en.businessYearly]
  const strings = [
    ...plans.flatMap((p) => [p.description, ...p.features]),
    ...en.comparisonTableFeatures.flatMap((c) => [
      c.category,
      ...c.features.flatMap((f) => [f.name, f.description, f.free, f.pro, f.business]),
    ]),
  ]
  return [...new Set(strings.filter((s) => isText(s) && !Object.hasOwn(DE, s)))]
}
