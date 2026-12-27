# Spanish

Finished pages: `pages/*.es.vue`. Shared text: `i18n/messages/es.js`.

## How we write

- Neutral Latin American Spanish with "tú", one version for Mexico, Spain and everyone else. No
  "usted", no "vosotros".
- Where Mexico and Spain use different words, pick the Latin American one: "celular",
  "computadora".
- No en or em dashes, also not in titles. Use a comma, a colon, or two sentences.
- Opening ¿ and ¡ always. Quotes are “…”.
- Short, direct sentences. English marketing lines often need a rewrite to sound normal in
  Spanish.

## Numbers and prices

- 56.000, not 56,000. 4,7/5, not 4.7/5. Section and version numbers keep the point:
  "sección 4.4".
- "56,000+" becomes "más de 56.000". `constants/userCount.es.js` already drops the plus.
- Prices stay in US dollars, written "US$13" with no space. Say once on the page that all prices
  are in US dollars: "Todos los precios están en dólares estadounidenses (USD)."

## Words

Use the same word for the same thing on every page:

| English                     | Spanish                                                         |
| --------------------------- | --------------------------------------------------------------- |
| form, survey, questionnaire | formulario, encuesta, cuestionario                              |
| test or exam, quiz          | examen (Spain searches "test", so use both on test pages), quiz |
| form submission             | envío                                                           |
| answers to a survey or quiz | respuestas                                                      |
| field types, question types | tipos de campo, tipos de pregunta                               |
| conditional logic           | lógica condicional                                              |
| file upload                 | carga de archivos                                               |
| template, Use template      | plantilla, “Usar plantilla”                                     |
| publish, share, embed       | publicar, compartir, insertar                                   |
| plan                        | plan                                                            |
| workflow                    | flujo de trabajo                                                |
| sign up free, Start free    | “Empezar gratis”                                                |
| log in                      | “Ingresar”                                                      |
| email                       | correo                                                          |
| AI                          | IA                                                              |
| GDPR, UK GDPR               | RGPD, RGPD del Reino Unido                                      |

Stay English: Free, Personal, Business and Enterprise, product and integration names, prompt,
DPA, HIPAA, BAA.

"Encuesta" means both survey and questionnaire, so the questionnaire page takes the main survey
searches. Keep that in mind when picking terms for a new page.

## Standard notes

- Reviews: `note="Los testimonios se tradujeron del inglés."`
- Translated quote from a legal text: "Traducido del inglés."
- Link to an English page: "(en inglés)" in the link text.
- Template section: "Las plantillas están en inglés."

## Privacy claims

Say only what the English page or the DPA says, and name only the laws it names: "Formester is GDPR
compliant" is "Formester cumple con el RGPD". Don't add a hosting location or a certificate. Link to the
DPA for details.

## Pages and their main terms

| English page            | Spanish page                 | Main term                         |
| ----------------------- | ---------------------------- | --------------------------------- |
| `/`                     | `/es/`                       | crear formularios                 |
| `/pricing/`             | `/es/precios/`               | Formester precios                 |
| `/ai-form-generator/`   | `/es/formularios-con-ia/`    | formularios con IA                |
| `/questionnaire-maker/` | `/es/crear-encuestas/`       | crear encuesta                    |
| `/test-creator/`        | `/es/generador-de-examenes/` | generador de exámenes, crear test |
| `/ai-survey-generator/` | `/es/encuestas-con-ia/`      | creador de encuestas              |
| `/ai-quiz-maker/`       | `/es/crear-quiz/`            | crear quiz                        |
| `/intake-form/`         | `/es/ficha-de-cliente/`      | ficha de cliente                  |

## App labels

Quote the localized app label, not the English one. English → Spanish:

| English                      | Spanish                               |
| ---------------------------- | ------------------------------------- |
| Create with AI               | Crear con IA                          |
| New Form                     | Nuevo formulario                      |
| AI Quiz                      | Quiz con IA                           |
| Generate                     | Generar                               |
| Publish                      | Publicar                              |
| Share (tab)                  | Compartir                             |
| Results (tab)                | Resultados                            |
| Advanced (tab)               | Avanzado                              |
| Scored Quiz                  | Quiz con puntuación                   |
| Outcome Quiz                 | Quiz de resultados                    |
| Timed Submissions            | Envíos con tiempo límite              |
| Form Behavior                | Comportamiento del formulario         |
| Set Time and Response Limits | Definir tiempo y límite de respuestas |
| Create new                   | Crear nuevo                           |
| Import Form                  | Importar formulario                   |
| Upload PDF                   | Subir PDF                             |
| Use template                 | Usar plantilla                        |

Third-party labels stay English unless the official localized label is certain (Canva "Add to Design" stays).
