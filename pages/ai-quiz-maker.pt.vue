<template>
  <div>
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Score Quiz"
      buttonText="Criar quiz grátis"
      placeholder="Descreva seu quiz, cole perguntas ou adicione um PDF ou uma imagem…"
      suggestionsTitle="Experimente um destes prompts de quiz"
      :templatesUrl="lp('/templates/categories/quizzes/')"
      templatesText="Prefere um pronto? Veja mais de 50 modelos de quiz"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges
      description="Crie quizzes com confiança. O Formester é muito bem avaliado nas principais plataformas de avaliação pelo gerador de quiz com IA, pela facilidade de uso e pela pontuação automática."
      :title="trustbadgesTitle"
      class="page-component-item"
    />

    <ThreeColBenefits
      description="Crie, compartilhe e corrija quizzes sem esbarrar em um limite baixo de respostas. Veja o que o plano Free inclui e o que começa nos planos pagos."
      :title="freeTitle"
      :itemList="freeItems"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-how-to-build-a-quiz" aria-labelledby="fmstr-cmp-how-to-build-a-quiz-heading">
            <div class="fmstr-cmp-how-to-build-a-quiz__inner">
              <header class="fmstr-cmp-how-to-build-a-quiz__header">
                <h2 id="fmstr-cmp-how-to-build-a-quiz-heading" class="fmstr-cmp-how-to-build-a-quiz__heading">
                  Como criar um quiz com IA em 3 passos
                </h2>
                <p class="fmstr-cmp-how-to-build-a-quiz__subhead">
                  Vá de um prompt ou PDF a um quiz com correção automática, pronto para compartilhar, sem escrever cada
                  pergunta à mão.
                </p>
              </header>

              <div class="fmstr-cmp-how-to-build-a-quiz__grid">
                <article v-for="(step, i) in buildSteps" :key="step.title" class="fmstr-cmp-how-to-build-a-quiz__card">
                  <span class="fmstr-cmp-how-to-build-a-quiz__num" aria-hidden="true">{{ i + 1 }}</span>
                  <h3 class="fmstr-cmp-how-to-build-a-quiz__title">{{ step.title }}</h3>
                  <p class="fmstr-cmp-how-to-build-a-quiz__desc">{{ step.desc }}</p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-inputs-question-types" aria-labelledby="fmstr-cmp-inputs-question-types-heading">
            <div class="fmstr-cmp-inputs-question-types__inner">
              <header class="fmstr-cmp-inputs-question-types__header">
                <h2 id="fmstr-cmp-inputs-question-types-heading" class="fmstr-cmp-inputs-question-types__heading">
                  Entradas, tipos de pergunta e controles do gerador de perguntas com IA
                </h2>
                <p class="fmstr-cmp-inputs-question-types__sub">
                  Veja o que você pode enviar ao gerador de perguntas com IA, como funciona a pontuação e para onde vão
                  os resultados.
                </p>
              </header>

              <div class="fmstr-cmp-inputs-question-types__card">
                <div v-for="row in inputRows" :key="row.name" class="fmstr-cmp-inputs-question-types__row">
                  <div class="fmstr-cmp-inputs-question-types__label">
                    <span class="fmstr-cmp-inputs-question-types__icon" aria-hidden="true">
                      <component :is="row.icon" :size="20" />
                    </span>
                    <span class="fmstr-cmp-inputs-question-types__label-text">
                      <span class="fmstr-cmp-inputs-question-types__label-name">{{ row.name }}</span>
                      <span class="fmstr-cmp-inputs-question-types__label-meta">{{ row.meta }}</span>
                    </span>
                  </div>
                  <div class="fmstr-cmp-inputs-question-types__body">
                    <!-- desc is a list of text pieces; a piece with a path is a link. -->
                    <p class="fmstr-cmp-inputs-question-types__desc">
                      <template v-for="(piece, i) in row.desc" :key="i"
                        ><a v-if="piece.path" :href="lp(piece.path)">{{ piece.text }}</a
                        ><template v-else>{{ piece }}</template></template
                      >
                    </p>
                    <div class="fmstr-cmp-inputs-question-types__pills">
                      <span v-for="pill in row.pills" :key="pill" class="fmstr-cmp-inputs-question-types__pill">{{
                        pill
                      }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase :steps="false" :title="extrasTitle" :itemList="extras" class="page-component-item" />

    <CardGrid
      eyebrow="Para quem é"
      description="Veja como professores, equipes de marketing, equipes de RH, coaches e estudantes usam o criador de quiz com IA do Formester."
      columns="3"
      background="#ffffff"
      :title="personasTitle"
      :cards="personas"
      class="page-component-item"
    />

    <TemplateSection
      description="Comece com um dos mais de 50 modelos de quiz prontos para usar e depois ajuste as perguntas, a pontuação ou o design no editor. Os modelos estão em inglês."
      :title="templatesTitle"
      :button="templatesButton"
      :categories="templateCategories"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools-aqm" aria-labelledby="fmstr-cmp-more-ai-tools-aqm-heading">
            <div class="fmstr-cmp-more-ai-tools-aqm__inner">
              <h2 id="fmstr-cmp-more-ai-tools-aqm-heading" class="fmstr-cmp-more-ai-tools-aqm__heading">
                Mais ferramentas de IA e de quiz do Formester
              </h2>

              <div class="fmstr-cmp-more-ai-tools-aqm__grid">
                <a
                  v-for="tool in moreTools"
                  :key="tool.path"
                  class="fmstr-cmp-more-ai-tools-aqm__card"
                  :href="lp(tool.path)"
                >
                  <span class="fmstr-cmp-more-ai-tools-aqm__icon" aria-hidden="true">
                    <component :is="tool.icon" :size="20" />
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools-aqm__title">{{ tool.name }}</h3>
                  <p class="fmstr-cmp-more-ai-tools-aqm__desc">{{ tool.desc }}</p>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <CallToActionSection :ctaValue="cta" class="page-component-item" />
  </div>
</template>

<script setup>
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import IconChartLine from '@/components/icons/IconChartLine.vue'
import IconCheckboxTick from '@/components/icons/IconCheckboxTick.vue'
import IconCircleLines from '@/components/icons/IconCircleLines.vue'
import IconEditSquare from '@/components/icons/IconEditSquare.vue'
import IconFileFold from '@/components/icons/IconFileFold.vue'
import IconShareUp from '@/components/icons/IconShareUp.vue'
import { USER_COUNT } from '@/constants/userCount.pt'
import { businessMonthly, free, personalMonthly, personalYearly } from '@/constants/plan.pt'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/criar-quiz/'
const TITLE = 'Criar quiz online com IA grátis | Formester'
const DESCRIPTION =
  'Crie quizzes ilimitados grátis com IA. Transforme um prompt, PDF ou imagem em um quiz com pontuação ou de resultados e compartilhe por link ou QR code.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

const heroTitle = [
  { text: 'Crie um quiz com IA grátis:', highlight: false, color: '#000000' },
  { text: 'de um prompt ou PDF a um quiz com pontuação', highlight: true, color: '#000000' },
]
const heroDescription =
  'Crie quizzes com pontuação ou de resultados com o gerador de quiz com IA grátis do Formester. Digite um tema, cole suas próprias perguntas ou envie um PDF ou uma imagem. Depois é só editar e compartilhar, e a correção acontece automaticamente.'
// The suggestions are prompts the AI receives, so they're written as short briefs.
const heroSuggestions = [
  {
    label: 'Quiz de ciências, 8º ano',
    text: 'Crie um quiz sobre fotossíntese para o 8º ano com 10 perguntas de múltipla escolha e pontuação.',
  },
  {
    label: 'Quiz de resultados',
    text: 'Crie um quiz de resultados com 5 perguntas para recomendar produtos e coletar o e-mail.',
  },
  {
    label: 'Quiz de compliance',
    text: 'Crie um quiz de segurança no trabalho com 10 perguntas de múltipla escolha e nota mínima de 80%.',
  },
]
const heroFooterItems = [
  { text: 'Quizzes ilimitados grátis' },
  { text: `Mais de ${USER_COUNT} usuários ativos` },
  { text: 'Sem cartão de crédito' },
]

const trustbadgesTitle = [
  {
    text: `Mais de ${USER_COUNT} professores, instrutores, equipes de RH e profissionais de marketing confiam no Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const freeTitle = [{ text: 'O que é grátis no criador de quiz com IA do Formester', highlight: false }]
const freeItems = [
  {
    id: 9101,
    title: 'Quizzes e respostas ilimitados',
    icon: 'infinity',
    description:
      'Crie quantos quizzes precisar e receba envios ilimitados no plano Free. Não há limite de perguntas por quiz.',
  },
  {
    id: 9102,
    title: 'IA a partir de prompts, PDFs e imagens',
    icon: 'scan-text',
    description:
      'Gere até 2 quizzes por dia com IA no plano Free. Envie PDFs ou imagens de até 10 MB no Free, ou de até 25 MB no Personal e no Business.',
  },
  {
    id: 9103,
    title: 'Pontuação automática e feedback instantâneo',
    icon: 'list-checks',
    description:
      'Crie quizzes com pontuação, quizzes de resultados ou híbridos, com pontos ponderados, pontuação negativa e explicações instantâneas das respostas, tudo grátis.',
  },
  {
    id: 9104,
    title: 'Compartilhamento, QR codes e relatórios',
    icon: 'share-2',
    description:
      'Publique por link público, QR code ou incorporação no seu site. Veja as pontuações totais, o tempo gasto por campo e o abandono por página, e exporte as respostas em CSV.',
  },
  {
    id: 9105,
    title: 'Integrações',
    icon: 'blocks',
    title_url: lp('/integrations/'),
    description_markdown: `Conecte Google Sheets, [Slack](${lp('/integrations/slack/')}), [Notion](${lp('/integrations/notion/')}), Mailchimp, Zapier e webhooks. O HubSpot está disponível a partir do plano Personal; o Salesforce e a API REST v2, a partir do plano Business.`,
  },
  {
    id: 9106,
    title: 'O que começa nos planos pagos',
    icon: 'crown',
    description_markdown: `Remover a marca do Formester, cronômetros de contagem regressiva, lógica condicional avançada e kit de marca começam no [plano Personal (${personalMonthly.price} por mês, ou ${personalYearly.price} por mês no plano anual)](${lp('/pricing/')}). [Envios parciais](${lp('/features/partial-submissions/')}), tradução para 109 idiomas e certificados em PDF personalizados começam no plano Business (${businessMonthly.price} por mês).`,
  },
]

const buildSteps = [
  {
    title: 'Digite um prompt ou envie um arquivo',
    desc: 'Descreva o tema e quantas perguntas quer, cole uma lista de perguntas que você já tem ou envie um PDF ou uma imagem do seu capítulo, slides ou material de treinamento. A IA do criador de quiz monta as perguntas, as opções de resposta e o gabarito a partir do seu material.',
  },
  {
    title: 'Revise, edite e defina a pontuação',
    desc: 'Abra o rascunho no editor de quiz para conferir cada pergunta antes de publicar. Reescreva enunciados, ajuste os pontos, ative a pontuação negativa ou o feedback instantâneo das respostas, ou adicione campos de completar lacunas e de resposta curta.',
  },
  {
    title: 'Compartilhe e analise os resultados',
    desc: 'Publique um link público, baixe um QR code ou incorpore o quiz no seu site. Cada resposta aparece no seu painel com a pontuação total, o tempo gasto por campo, a taxa de conclusão e a análise de abandono por página.',
  },
]

const inputRows = [
  {
    icon: IconFileFold,
    name: 'O que o Formester lê',
    meta: 'Entradas',
    desc: [
      'Comece com um prompt em texto simples, uma lista de perguntas que você colou, um PDF ou uma imagem (PNG, JPG, GIF ou WebP). Na prévia pública, você pode anexar até 10 arquivos de 10 MB cada. Dentro da sua conta, os envios para a IA aceitam até 10 MB no plano Free e 25 MB no Personal e no Business.',
    ],
    pills: ['Prompt', 'Lista de perguntas', 'PDF', 'Imagens', '10 MB grátis / 25 MB pago'],
  },
  {
    icon: IconCircleLines,
    name: 'Tipos de pergunta e pontuação',
    meta: 'Com pontuação, de resultados e híbrido',
    desc: [
      'A IA monta quatro tipos de pergunta com pontuação automática: múltipla escolha, escolha única (inclusive verdadeiro ou falso), lista suspensa e escolha de imagem. Precisa de perguntas de completar lacunas ou abertas? Adicione campos de resposta curta e de parágrafo direto no editor. Pontos ponderados, pontuação negativa, encaminhamento por resultado e explicações instantâneas das respostas estão no plano Free.',
    ],
    pills: [
      'Múltipla escolha',
      'Escolha única',
      'Lista suspensa',
      'Escolha de imagem',
      'Completar lacunas',
      'Pontuação negativa',
    ],
  },
  {
    icon: IconShareUp,
    name: 'Onde o seu quiz fica',
    meta: 'Compartilhar e incorporar',
    desc: [
      'Todo quiz vem com um link público para compartilhar, um QR code para baixar e um código para incorporar no seu site, blog ou portal de aprendizagem. As pessoas podem responder no computador, no tablet ou no celular, sem instalar nenhum app.',
    ],
    pills: ['Link público', 'QR code', 'Incorporar no site', 'Pronto para celular'],
  },
  {
    icon: IconChartLine,
    name: 'Análises, privacidade e integrações',
    meta: 'Relatórios e fluxos de trabalho',
    desc: [
      'Acompanhe as pontuações dos quizzes, o tempo gasto por campo, a taxa de conclusão e o abandono por página em um só painel. Conecte Google Sheets, Slack, Mailchimp, Notion, Zapier e webhooks pelas ',
      { text: 'integrações do Formester', path: '/integrations/' },
      ', além do HubSpot no plano Personal e do Salesforce, dos ',
      { text: 'envios parciais', path: '/features/partial-submissions/' },
      ', dos certificados em PDF personalizados e da API REST v2 no plano Business. O conteúdo dos seus quizzes não é usado para treinar modelos de IA. Veja todos os detalhes na nossa ',
      { text: 'visão geral de segurança (em inglês)', path: '/security/' },
      ' e no ',
      { text: 'acordo de processamento de dados (em inglês)', path: '/dpa/' },
      '.',
    ],
    pills: [
      'Pontuação automática',
      'Encaminhamento por resultado',
      'Abandono por página',
      'Webhooks e MCP',
      'Hospedado na AWS',
    ],
  },
]

// Same shape as the CMS media fields FeatureShowcase reads.
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'
const strapiImage = (file, alt, width, height) => ({
  imageAlt: alt,
  imageUrl: null,
  image: { url: `${S3}${file}`, width, height },
})

const extrasTitle = [{ text: 'Compartilhe, traduza e use quizzes offline', highlight: false }]
const extras = [
  {
    id: 1,
    title: 'Limite respostas e defina datas',
    description_markdown: `Defina uma data de início, uma data de encerramento ou um número máximo de envios para que o quiz feche no prazo. Útil para atividades com prazo em sala de aula, campanhas para os 100 primeiros leads e turmas de treinamento. Os cronômetros de contagem regressiva estão disponíveis a partir do plano Personal. [Saiba mais sobre os limites do formulário →](${lp('/features/form-limiter/')})`,
    cardImage: strapiImage('Component_937_1232837894.png', 'Os limites do formulário no Formester', 1364, 1042),
  },
  {
    id: 2,
    title: 'QR code em todo quiz',
    description_markdown: `Todo quiz publicado vem com um QR code para baixar. Imprima em uma folha de atividades, coloque em um slide de apresentação ou adicione ao rodapé de um e-mail para que as pessoas escaneiem e comecem pelo celular. [Saiba mais sobre o gerador de QR code →](${lp('/features/qr-code-generator/')})`,
    cardImage: strapiImage('Component_936_fbb00ec273.png', 'O gerador de QR code do Formester', 682, 522),
  },
  {
    id: 3,
    title: 'Traduza quizzes para 109 idiomas',
    description_markdown: `Gere um quiz em inglês e publique versões traduzidas em 109 idiomas compatíveis no plano Business, sem refazer a pontuação. Pontuações, resultados e análises de todos os idiomas se juntam em um só painel. [Saiba mais sobre as traduções multilíngues →](${lp('/features/multi-language-form-translations/')})`,
    cardImage: strapiImage(
      'Component_926_2_91ff6d31b7.svg',
      'Captura de tela das traduções multilíngues do Formester',
      682,
      522,
    ),
  },
  {
    id: 4,
    title: 'Quizzes offline para professores e salas de aula',
    description_markdown: `Use o Formester como criador de quiz offline grátis para professores, trabalho de campo ou salas de treinamento com Wi-Fi instável. As respostas ficam salvas no dispositivo e são sincronizadas automaticamente com o seu painel assim que a conexão volta. [Saiba mais sobre os formulários offline →](${lp('/features/offline-forms/')})`,
    cardImage: strapiImage('step3_de74c10630.svg', 'Ilustração de quizzes offline', 311, 250),
  },
]

const personasTitle = [
  { text: 'Quem usa o ', highlight: false, color: '#475467' },
  { text: 'criador de quiz com IA', highlight: true, color: '#475467' },
  { text: ' do Formester', highlight: false, color: '#475467' },
]
const personas = [
  {
    id: 729,
    tag: 'Professores',
    tagColor: 'violet',
    title: 'Quizzes para a sala de aula e offline a partir das suas anotações de aula',
    body: 'Envie o PDF de um capítulo ou cole o roteiro da aula para montar um quiz com correção automática que acompanha o seu conteúdo. Use o Formester como criador de quiz offline grátis para professores quando o Wi-Fi da sala cair, e ative as explicações instantâneas para que os alunos vejam por que uma resposta está certa.',
  },
  {
    id: 727,
    tag: 'Marketing',
    tagColor: 'blue',
    title: 'Quizzes para captar leads e recomendar produtos',
    body: 'Crie quizzes de resultados que levam os visitantes a recomendações personalizadas e captam leads, com respostas ilimitadas grátis. Aplique o seu kit de marca, sincronize os leads com o HubSpot a partir do plano Personal ou conecte o Salesforce no plano Business, e veja o abandono por página nas análises.',
  },
  {
    id: 728,
    tag: 'Equipes de RH',
    tagColor: 'green',
    title: 'Onboarding e verificações de conformidade com políticas',
    body: 'Transforme manuais de funcionários e PDFs de segurança em verificações de conhecimento com pontuação. Acompanhe a taxa de conclusão, o tempo gasto por campo e as notas de aprovação de cada contratado, e adicione lógica condicional avançada a partir do plano Personal para levar quem errar uma pergunta ao material de revisão.',
  },
  {
    id: 730,
    tag: 'Coaches e instrutores',
    tagColor: 'amber',
    title: 'Diagnósticos antes da reunião e check-ins de treinamento',
    body: 'Faça avaliações rápidas antes de um workshop ou de uma sessão de coaching. A lógica de resultados associa as respostas a páginas de resultado personalizadas com os próximos passos, e as integrações enviam as respostas para o seu CRM ou planilha antes de a sessão começar.',
  },
  {
    id: 731,
    tag: 'Estudantes e criadores de cursos',
    tagColor: 'rose',
    title: 'Simulados e avaliações por módulo',
    body: 'Transforme slides de aula, guias de estudo ou ementas em PDF em quizzes de treino com perguntas de múltipla escolha, lista suspensa e completar lacunas. Combine lógica de pontuação e de resultados em um mesmo quiz para avaliar o conhecimento e indicar o próximo módulo a cada aluno.',
  },
]

const templatesTitle = [{ text: 'Modelos de quiz grátis', highlight: false }]
const templatesButton = { link: lp('/templates/categories/quizzes/'), text: 'Mais modelos' }
const templateCategories = [
  {
    id: 'education',
    label: 'Educação e sala de aula',
    slugs: ['general-knowledge-mcq-quiz-27608', 'vocabulary-quiz-27609', 'parts-of-speech-quiz-46205'],
  },
  {
    id: 'marketing',
    label: 'Marketing e geração de leads',
    slugs: ['product-recommendation-quiz', 'real-estate-lead-magnet-quiz-46232', 'b2b-product-finder-46217'],
  },
  {
    id: 'training-hr',
    label: 'Treinamento e RH',
    slugs: ['employee-training-quiz-assessing-key-skills-46228', 'leadership-style-quiz', 'company-value-quiz-2785'],
  },
  {
    id: 'trivia',
    label: 'Curiosidades e diversão',
    slugs: ['funny-trivia-quiz-14818', 'word-quiz-27612', 'earth-day-knowledge-quiz-46184'],
  },
  {
    id: 'industry',
    label: 'Finanças e setores',
    slugs: [
      'financial-wellness-quiz-46204',
      'real-estate-practice-quiz-46195',
      'sales-qualified-lead-score-calculator-46230',
    ],
  },
]

const testimonialsHeading = [{ text: 'O que dizem nossos clientes', highlight: false }]
// Translated from the English reviews on pages/ai-quiz-maker.vue (same wording as the other Portuguese
// pages); the section says so. Job titles stay as each person wrote them.
const testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamadas de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    comment:
      'Testei umas 4 ferramentas de quiz para o nosso funil de leads antes desta e, sinceramente, é a única que não acabei odiando. A IA fez a maior parte do trabalho e a personalização funciona de verdade.',
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    comment:
      'Muito intuitivo, e as pesquisas já ficam com cara profissional desde o início. O mais importante: pedi uma escala de avaliação personalizada e eles a lançaram em poucas horas. Um suporte excelente, de longe melhor que o do Jotform.',
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    comment:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    comment:
      'Estou migrando meus formulários do Paperform, que usei por mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    comment:
      'O criador de formulários com IA do Formester tem muitas opções de personalização. É muito fácil gerar formulários online. Os formulários gerados também são muito fáceis de usar e funcionam no celular e no computador. Também dá para criar nossos próprios temas. Nas pesquisas, também é possível enviar arquivos. Adoro a simplicidade: consigo criar formulários em poucos minutos sem saber programar. A interface é muito bonita e fácil de usar. Não é preciso experiência prévia.',
  },
]

const faqTitle = [{ text: 'Perguntas frequentes sobre o nosso gerador de quiz com IA', highlight: false }]
// FaqSection shows plain text, so the answers carry no links.
const faqList = [
  {
    header: 'Qual criador de quiz com IA é melhor para formulários compartilháveis, sala de aula e captação de leads?',
    body: 'O Formester foi feito para equipes e educadores que querem um criador de quiz com IA grátis que vá além de flashcards de estudo. Você pode gerar um quiz a partir de um prompt, PDF ou imagem, personalizar a pontuação automática ou o encaminhamento por resultado, incorporar o quiz em qualquer site e receber respostas ilimitadas no plano Free.',
  },
  {
    header: 'Qual é a diferença entre usar o Formester e pedir ao ChatGPT para criar um quiz?',
    body: 'O ChatGPT escreve as perguntas em texto simples, que você ainda precisa copiar para outra ferramenta para corrigir e compartilhar. O Formester transforma o seu prompt ou PDF diretamente em um quiz publicado e pronto para compartilhar, com pontuação automática, feedback instantâneo das respostas, QR codes, incorporação em sites e um painel de respostas.',
  },
  {
    header: 'O criador de quiz com IA do Formester é grátis? Quais são os limites do plano Free?',
    body: `Sim. O plano Free (${free.price} por mês) inclui quizzes ilimitados, respostas ilimitadas, 2 gerações de quiz com IA por dia, envios de PDF ou imagem para a IA de até 10 MB, pontuação automática, lógica condicional básica, quizzes de resultados, links públicos, QR codes, incorporação e exportação em CSV. O Personal (${personalMonthly.price} por mês, ou ${personalYearly.price} por mês no plano anual) remove a marca do Formester e adiciona cronômetros de contagem regressiva, lógica condicional avançada, kit de marca e HubSpot. O Business (${businessMonthly.price} por mês) adiciona envios parciais, tradução para 109 idiomas, Salesforce, certificados em PDF personalizados e a API REST v2.`,
  },
  {
    header: 'Quais arquivos e tipos de pergunta o gerador de perguntas com IA aceita?',
    body: 'Você pode digitar um tema como prompt, colar perguntas que já tem ou enviar PDFs e imagens (PNG, JPG, GIF ou WebP) de até 10 MB no Free ou 25 MB no Personal e no Business. A IA gera quatro tipos com pontuação automática: múltipla escolha, escolha única (inclusive verdadeiro ou falso), lista suspensa e escolha de imagem. Você também pode adicionar perguntas de completar lacunas, de resposta curta e de texto aberto no editor.',
  },
  {
    header: 'Posso editar as perguntas, a pontuação e as explicações geradas pela IA antes de compartilhar?',
    body: 'Sim. Todo rascunho abre no editor de quiz do Formester para você editar o texto, trocar as respostas certas, adicionar ou remover perguntas, definir pontos ponderados ou pontuação negativa e ativar dicas ou explicações instantâneas antes de publicar.',
  },
  {
    header: 'Qual é a diferença entre um quiz com pontuação e um quiz de resultados?',
    body: 'Um quiz com pontuação atribui pontos às respostas e calcula uma pontuação total ou um resultado de aprovado ou reprovado, o que combina com provas em sala de aula e treinamentos de funcionários. Um quiz de resultados associa as respostas a páginas de resultado personalizadas, o que combina com recomendações de produtos e quizzes para captar leads. O Formester permite combinar os dois no mesmo quiz.',
  },
  {
    header: 'As pessoas podem responder quizzes no celular ou offline?',
    body: 'Sim. Todo quiz se adapta automaticamente a celulares, tablets e computadores. O modo offline salva as respostas no dispositivo quando o Wi-Fi cai e as sincroniza com o seu painel quando a conexão volta.',
  },
  {
    header: 'O conteúdo dos meus quizzes é usado para treinar modelos de IA? Como os dados são protegidos?',
    body: 'Não. O Formester não usa os PDFs enviados, os prompts nem as respostas dos seus quizzes para treinar modelos de IA. Os dados ficam hospedados na Amazon Web Services (AWS), com criptografia em trânsito e em repouso, backups automáticos e criptografados do banco de dados guardados por 14 dias e exclusão completa mediante solicitação.',
  },
]

const moreTools = [
  {
    icon: IconEditSquare,
    name: 'Gerador de formulários com IA',
    desc: 'Gere qualquer formulário a partir de um prompt, PDF, imagem ou de uma lista de perguntas que você colou.',
    path: '/ai-form-generator/',
  },
  {
    icon: IconCheckboxTick,
    name: 'Gerador de provas online',
    desc: 'Crie provas mais longas com correção automática, cronômetro, nota mínima e seções estruturadas.',
    path: '/test-creator/',
  },
  {
    icon: IconCircleLines,
    name: 'Recursos de quiz (em inglês)',
    desc: 'Conheça a pontuação automática, o encaminhamento por resultado, a pontuação negativa e o feedback instantâneo.',
    path: '/features/quiz-maker-features/',
  },
  {
    icon: IconChartLine,
    name: 'Gerador de pesquisas com IA',
    desc: 'Crie pesquisas de NPS, CSAT e feedback a partir de uma descrição curta.',
    path: '/ai-survey-generator/',
  },
]

const cta = {
  title: [{ text: 'Crie o seu primeiro quiz grátis' }],
  // Without a link the button opens the Portuguese sign-up.
  buttons: [{ text: 'Comece grátis' }],
}

// "$13" -> "13", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: DESCRIPTION },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'criar quiz, criar quiz online, criar quiz com IA, gerador de quiz, gerador de quiz com IA, IA para criar quiz',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
  ],
})

useJsonld({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://formester.com/#organization',
      url: 'https://formester.com/',
      logo: 'https://formester.com/logo.svg',
      name: 'Formester',
      email: 'support@formester.com',
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: '49D, Jugsalai',
          addressLocality: 'Jamshedpur',
          addressCountry: 'India',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: '2035 Sunset Lake',
          addressRegion: 'Delaware',
          addressCountry: 'United States',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'support@formester.com',
        url: 'https://formester.com/contact',
      },
      sameAs: [
        'https://www.linkedin.com/company/formester-inc/',
        'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
        'https://www.instagram.com/_formester_',
        'https://www.facebook.com/formester',
        'https://x.com/_Formester_',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://formester.com/#website',
      url: 'https://formester.com/',
      name: 'Formester',
      publisher: { '@id': 'https://formester.com/#organization' },
    },
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      headline: heroTitle.map((segment) => segment.text).join(' '),
      description: DESCRIPTION,
      inLanguage: 'pt',
      dateModified: '2026-12-22',
      isPartOf: { '@id': 'https://formester.com/#website' },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
        { '@type': 'ListItem', position: 2, name: 'Criar quiz com IA', item: PAGE_URL },
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${PAGE_URL}#software`,
      url: PAGE_URL,
      name: 'Criador de quiz com IA do Formester',
      inLanguage: 'pt',
      description: DESCRIPTION,
      publisher: { '@id': 'https://formester.com/#organization' },
      offers: [englishPlans.free, englishPlans.personalMonthly, englishPlans.businessMonthly].map((plan, i) => ({
        '@type': 'Offer',
        name: ['Free', 'Personal', 'Business'][i],
        url: 'https://formester.com/pt/precos/',
        price: amount(plan),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        // The paid plans are billed monthly.
        ...(i > 0 && {
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: amount(plan),
            priceCurrency: 'USD',
            billingDuration: 'P1M',
          },
        }),
      })),
      aggregateRating: {
        '@type': 'AggregateRating',
        bestRating: '5',
        ratingValue: '4.7',
        reviewCount: '33',
        worstRating: '1',
      },
      operatingSystem: 'Web',
      applicationCategory: 'BusinessApplication',
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      inLanguage: 'pt',
      mainEntity: faqList.map(({ header, body }) => ({
        '@type': 'Question',
        name: header,
        acceptedAnswer: { '@type': 'Answer', text: body },
      })),
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/ai-quiz-maker.css"></style>
