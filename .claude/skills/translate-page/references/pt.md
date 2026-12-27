# Portuguese

Finished pages: `pages/*.pt.vue`. Shared text: `i18n/messages/pt.js`.

## How we write

- Brazilian Portuguese with "você". No "tu" and its forms, which read as Portugal or regional.
- Brazilian words: "celular", "planilha", "e-mail".
- No en or em dashes, also not in titles. Use a comma, a colon, or two sentences.
- Quotes are “…”.
- Short, direct sentences. English marketing lines often need a rewrite to sound normal in
  Portuguese.

## Numbers and prices

- 56.000, not 56,000. 4,7/5, not 4.7/5. Section and version numbers keep the point:
  "seção 4.4".
- "56,000+" becomes "mais de 56.000". `constants/userCount.pt.js` already drops the plus.
- Prices stay in US dollars, written "US$ 13" with a no-break space. Say once on the page that all
  prices are in US dollars: "Todos os preços estão em dólares americanos (USD)."

## Words

Use the same word for the same thing on every page:

| English                     | Portuguese                         |
| --------------------------- | ---------------------------------- |
| form, survey, questionnaire | formulário, pesquisa, questionário |
| test or exam, quiz          | prova, quiz                        |
| form submission             | envio                              |
| answers to a survey or quiz | respostas                          |
| field types, question types | tipos de campo, tipos de pergunta  |
| conditional logic           | lógica condicional                 |
| file upload                 | upload de arquivos                 |
| template, Use template      | modelo, “Usar modelo”              |
| publish, share, embed       | publicar, compartilhar, incorporar |
| plan                        | plano                              |
| workflow                    | fluxo de trabalho                  |
| spreadsheet                 | planilha                           |
| sign up free, Start free    | “Comece grátis”                    |
| log in                      | “Entrar”                           |
| AI                          | IA                                 |

Stay English: Free, Personal, Business and Enterprise, product and integration names, prompt,
GDPR, UK GDPR, DPA, HIPAA, BAA.

## Standard notes

- Reviews: `note="Os depoimentos foram traduzidos do inglês."`
- Translated quote from a legal text: "Traduzido do inglês."
- Link to an English page: "(em inglês)" in the link text.
- Template section: "Os modelos estão em inglês."

## Privacy claims

Say only what the English page or the DPA says, and name only the laws it names: "We are GDPR
compliant" is "Estamos em conformidade com o GDPR". Don't add the LGPD unless the English page
names it. Don't add a hosting location or a certificate. Link to the DPA for details.

## Pages and their main terms

| English page            | Portuguese page            | Main term           |
| ----------------------- | -------------------------- | ------------------- |
| `/`                     | `/pt/`                     | criar formulário    |
| `/pricing/`             | `/pt/precos/`              | Formester preços    |
| `/ai-form-generator/`   | `/pt/formulario-com-ia/`   | formulário com IA   |
| `/questionnaire-maker/` | `/pt/questionario-online/` | questionário online |
| `/test-creator/`        | `/pt/gerador-de-provas/`   | gerador de provas   |
| `/ai-survey-generator/` | `/pt/criar-pesquisa/`      | criar pesquisa      |
| `/ai-quiz-maker/`       | `/pt/criar-quiz/`          | criar quiz          |
| `/intake-form/`         | `/pt/ficha-de-cadastro/`   | ficha de cadastro   |

## App labels

Same label, same Portuguese everywhere (the app is localized too):

| English               | Portuguese                  |
| --------------------- | --------------------------- |
| Publish               | Publicar                    |
| Share (tab)           | Compartilhar                |
| Advanced (tab)        | Avançado                    |
| Scored Quiz           | Quiz com pontuação          |
| Outcome Quiz          | Quiz de resultado           |
| New Form              | Novo formulário             |
| AI Quiz               | Quiz com IA                 |
| Generate              | Gerar                       |
| Create with AI        | Criar com IA                |
| Upload PDF            | Enviar PDF                  |
| Start from scratch    | Começar do zero             |
| Sign PDF              | Assinar PDF                 |
| Timed Submissions     | Envios com tempo limite     |
| Form Behavior         | Comportamento do formulário |
| Add to Design (Canva) | Adicionar ao design         |
