# French

Finished pages: `pages/*.fr.vue`. Shared text: `i18n/messages/fr.js`.

## How we write

- Written for France, with "vous" everywhere. No "tu", which is too casual for a product page.
- No en or em dashes, also not in titles. Use a comma, a colon, or two sentences.
- A no-break space (U+00A0) before `:`, `;`, `?`, `!` and `%`, and inside quotes: « … ».
  A normal space lets the sign wrap onto its own line.
- The apostrophe is ’, not '.
- Short, direct sentences. English marketing lines often need a rewrite to sound normal in
  French.

## Numbers and prices

- 56 000 with a no-break space, not 56,000. 4,7/5, not 4.7/5. Section and version numbers keep
  the point: "section 4.4".
- "56,000+" becomes "plus de 56 000". `constants/userCount.fr.js` already drops the plus and adds
  the no-break space.
- File sizes: Mo and Go, not MB and GB.
- Prices stay in US dollars, written "13 $" with a no-break space. Say once on the page that all
  prices are in US dollars: "Tous les prix sont en dollars américains (USD)."

## Words

Use the same word for the same thing on every page:

| English                          | French                              |
| -------------------------------- | ----------------------------------- |
| form, survey, questionnaire      | formulaire, sondage, questionnaire  |
| multiple choice test, exam, quiz | QCM, examen, quiz                   |
| form submission                  | envoi                               |
| answers to a survey or quiz      | réponses                            |
| field types, question types      | types de champs, types de questions |
| conditional logic                | logique conditionnelle              |
| file upload                      | import de fichiers                  |
| template, Use template           | modèle, « Utiliser le modèle »      |
| publish, share, embed            | publier, partager, intégrer         |
| plan                             | offre                               |
| sign up free, Start free         | « Commencer gratuitement »          |
| log in                           | « Connexion »                       |
| AI                               | IA                                  |
| GDPR                             | RGPD                                |

Stay English: Free, Personal, Business and Enterprise, product and integration names, prompt,
workflow, UK GDPR, DPA, HIPAA, BAA.

"Sondage" means both poll and survey, so decide how a poll page differs from the survey page
before picking its terms.

## App labels

The app is localized too, so quote its labels in French (English → French):

| English                      | French                                      |
| ---------------------------- | ------------------------------------------- |
| Publish                      | Publier                                     |
| Share (tab)                  | Partager                                    |
| Advanced (tab)               | Avancé                                      |
| Scored Quiz                  | Quiz noté                                   |
| Outcome Quiz                 | Quiz à résultats                            |
| Set Time and Response Limits | Définir la durée et les limites de réponses |
| Timed Submissions            | Envois chronométrés                         |
| Form Behavior                | Comportement du formulaire                  |
| Create with AI               | Créer avec l’IA                             |
| Upload PDF                   | Importer un PDF                             |
| Start from scratch           | Partir de zéro                              |
| Sign PDF                     | Signer le PDF                               |
| PDF Editor                   | éditeur PDF                                 |
| Create new                   | Créer                                       |
| Import Form                  | Importer un formulaire                      |
| Generate QR code             | Générer le QR code                          |
| Add Elements                 | Ajouter des éléments                        |
| Save and Publish             | Enregistrer et publier                      |
| Integrations                 | Intégrations                                |
| Settings                     | Paramètres                                  |

Keep « Made with Formester » (the badge) in English.

## Standard notes

- Reviews: `note="Les témoignages ont été traduits de l’anglais."`
- Translated quote from a legal text: "Traduit de l’anglais."
- Link to an English page: "(en anglais)" in the link text.
- Template section: "Les modèles sont en anglais."

## Privacy claims

Say only what the English page or the DPA says, and name only the laws it names: "We are GDPR
compliant" is "Nous sommes conformes au RGPD". Don't add a hosting location or a certificate.
Link to the DPA for details.

## Pages and their main terms

| English page            | French page                        | Main term                   |
| ----------------------- | ---------------------------------- | --------------------------- |
| `/`                     | `/fr/`                             | formulaire en ligne         |
| `/pricing/`             | `/fr/tarifs/`                      | Formester tarifs            |
| `/ai-form-generator/`   | `/fr/generateur-de-formulaire-ia/` | générateur de formulaire IA |
| `/questionnaire-maker/` | `/fr/creer-un-questionnaire/`      | créer un questionnaire      |
| `/test-creator/`        | `/fr/generateur-de-qcm/`           | générateur de QCM           |
| `/ai-survey-generator/` | `/fr/creer-un-sondage/`            | créer un sondage            |
| `/ai-quiz-maker/`       | `/fr/creer-un-quiz/`               | créer un quiz               |
| `/intake-form/`         | `/fr/fiche-client/`                | fiche client                |
