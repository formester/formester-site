# German

Finished pages: `pages/*.de.vue`. Shared text: `i18n/messages/de.js`.

## How we write

- Formal "Sie" everywhere, never "du". One exception: example prompts people type to the AI, like
  "Erstelle ein Onboarding-Formular …".
- No en or em dashes, also not in titles. Use a comma, a colon, or two sentences.
- Quotes are „…“.
- Join English words with hyphens: "KI-Formular-Generator", "Free-Tarif", "Multiple-Choice-Test".
- Use neutral words when they read well: "Lernende", "Team", "Befragte". No "Nutzer*innen" or
  "Nutzer:innen". Job titles in reviews stay English, so we don't guess anyone's gender.
- Short, direct sentences. English marketing lines often need a rewrite to sound normal in German.

## Numbers and prices

- 56.000, not 56,000. 4,4 von 5, not 4.4. Section and version numbers keep the point:
  "Abschnitt 4.4".
- "56,000+" becomes "über 56.000". `constants/userCount.de.js` already drops the plus.
- Prices stay in US dollars, with the sign after the amount: "12 $". Say once on the page that all
  prices are in US dollars.

## Words

Use the same word for the same thing on every page:

| English                     | German                             |
| --------------------------- | ---------------------------------- |
| form, survey, questionnaire | Formular, Umfrage, Fragebogen      |
| test or exam, quiz          | Test, Quiz                         |
| form submission             | Einreichung                        |
| answers to a survey or quiz | Antworten                          |
| field types, question types | Feldtypen, Fragetypen              |
| conditional logic           | bedingte Logik                     |
| file upload                 | Datei-Upload                       |
| template, Use template      | Vorlage, „Vorlage verwenden“       |
| publish, share, embed       | veröffentlichen, teilen, einbetten |
| plan                        | Tarif                              |
| sign up free, Start free    | „Kostenlos starten“                |
| log in                      | „Anmelden“                         |
| AI                          | KI                                 |
| DPA                         | AVV (Auftragsverarbeitungsvertrag) |
| GDPR                        | DSGVO                              |

Stay English: Free, Personal, Business and Enterprise, product and integration names, Workflow,
Dashboard, Branding, HIPAA, BAA.

## Standard notes

- Reviews: `note="Die Kundenstimmen wurden aus dem Englischen übersetzt."`
- Translated quote from a legal text: "Aus dem Englischen übersetzt."
- Link to an English page: "(Englisch)" in the link text.
- Template section: "Die Vorlagen sind auf Englisch."

## Privacy claims

German readers look closely at these. Say only what the English page or the DPA says, and name only
the laws it names: "We are GDPR compliant" is "Wir erfüllen die DSGVO". Add UK GDPR or CCPA only
where the English page does. Don't add a hosting location or a certificate. Link to the AVV for
details.

## Pages and their main terms

| English page            | German page                  | Main term                  |
| ----------------------- | ---------------------------- | -------------------------- |
| `/`                     | `/de/`                       | Online-Formulare erstellen |
| `/pricing/`             | `/de/preise/`                | Formester Preise           |
| `/ai-form-generator/`   | `/de/ki-formular-generator/` | KI-Formular-Generator      |
| `/questionnaire-maker/` | `/de/fragebogen-erstellen/`  | Fragebogen erstellen       |
| `/test-creator/`        | `/de/test-erstellen/`        | Test erstellen             |
| `/ai-survey-generator/` | `/de/umfrage-erstellen/`     | Umfrage erstellen          |
| `/ai-quiz-maker/`       | `/de/quiz-erstellen/`        | Quiz erstellen             |
| `/intake-form/`         | `/de/anfrageformular/`       | Anfrageformular            |

## App labels (English → German)

The app is being localized, so quote these in German:

| English                      | German                            |
| ---------------------------- | --------------------------------- |
| Publish                      | Veröffentlichen                   |
| Set Time and Response Limits | Zeit- und Antwortlimits festlegen |
| Create with AI               | Mit KI erstellen                  |
| Upload PDF                   | PDF hochladen                     |
| Sign PDF                     | PDF signieren                     |
| Send Email                   | E-Mail senden                     |
| Add Elements                 | Elemente hinzufügen               |
| Save                         | Speichern                         |
| Generate QR code             | QR-Code generieren                |
| Connected PDF                | Verbundenes PDF                   |
| Made with Formester (badge)  | Erstellt mit Formester            |
| Use template                 | Vorlage verwenden                 |
