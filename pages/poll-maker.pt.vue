<template>
  <div class="pm-page">
    <AiHero
      ref="hero"
      type="Form"
      buttonText="Criar minha enquete"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Mais de ${TEAM_COUNT} equipes no mundo todo confiam no Formester`"
      showTrustBadges
      class="page-component-item"
    />

    <section id="ready-polls" class="pm-ready page-component-item">
      <div class="pm-ready__inner">
        <SectionHeader eyebrow="Enquetes prontas" :title="readyTitle" :description="readyDescription" />
        <ul class="pm-ready__list">
          <li v-for="poll in readyPolls" :key="poll.question" class="pm-ready__item">
            <span class="pm-ready__use">{{ poll.use }}</span>
            <h3 class="pm-ready__question">{{ poll.question }}</h3>
            <p class="pm-ready__answers">{{ poll.answers.join(' · ') }}</p>
            <FButton
              variant="secondary"
              size="sm"
              :aria-label="`Usar esta enquete: ${poll.question}`"
              @click="hero.fillPrompt(readyPrompt(poll))"
            >
              Usar esta enquete
            </FButton>
          </li>
        </ul>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="Como funciona"
      heading="Como criar uma enquete online"
      description="Descreva sua enquete na caixa acima, ou comece com um formulário em branco e adicione a pergunta você mesmo. Nos dois casos, dá para editar cada palavra antes de alguém votar."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <CardGrid
      id="poll-types"
      eyebrow="Tipos de enquete"
      description="Crie uma votação rápida entre amigos ou uma pergunta para enviar a todos os seus clientes."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="typesTitle"
      :cards="typeCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="picture-polls"
      eyebrow="Enquetes com imagens"
      :title="pictureTitle"
      :rows="pictureRows"
      class="page-component-item"
    />

    <section id="anonymous-polls" class="pm-anon page-component-item">
      <div class="pm-anon__inner">
        <SectionHeader eyebrow="Enquetes anônimas" :title="anonTitle" :description="anonDescription" />
        <table class="pm-anon__table">
          <thead>
            <tr>
              <th scope="col">O que é salvo com cada voto</th>
              <th scope="col">Enquete normal</th>
              <th scope="col">Enquete anônima</th>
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
          As respostas são sempre salvas como foram digitadas. Em uma enquete anônima, não inclua perguntas que peçam
          nome ou e-mail.
        </p>

        <h3 class="pm-fair__title">Como impedir que alguém vote duas vezes</h3>
        <p class="pm-fair__text">
          Abra <strong>Settings</strong>, depois <strong>Access and scheduling</strong>, e ative
          <strong>Prevent duplicate submissions</strong>. Em seguida, escolha o que verificar:
        </p>
        <ul class="pm-fair__text pm-fair__list">
          <li>
            <strong>IP Address:</strong> um voto por conexão de internet. Pessoas no mesmo Wi-Fi do escritório ou da
            escola costumam compartilhar o mesmo endereço, então só a primeira consegue votar.
          </li>
          <li>
            <strong>Uma pergunta de e-mail:</strong> um voto por endereço de e-mail. Você vai ver quem votou, então
            avise as pessoas antes de elas responderem.
          </li>
        </ul>
        <p class="pm-fair__text">
          A verificação por IP precisa do endereço que o modo anônimo esconde, então os dois não funcionam juntos.
          Escolha o que importa mais para a sua votação.
        </p>
      </div>
    </section>

    <section id="share" class="pm-share page-component-item">
      <div class="pm-share__inner">
        <SectionHeader eyebrow="Compartilhe sua enquete" :title="shareTitle" :description="shareDescription" />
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
      eyebrow="Resultados da enquete"
      background="var(--gray-25, #fcfcfd)"
      :title="resultsTitle"
      :rows="resultsRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="google-forms"
      eyebrow="Formester ou Google Forms"
      colThem="Google Forms"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="pm-more">
      Vai continuar no Google? Leia
      <NuxtLink :to="lp('/blog/how-to-make-a-poll-on-google-forms/')"
        >como fazer uma enquete no Google Forms (em inglês)</NuxtLink
      >. Para comparar mais ferramentas, veja nossa lista das
      <NuxtLink :to="lp('/blog/best-poll-maker/')">melhores ferramentas de enquete (em inglês)</NuxtLink>.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Grátis para começar"
      heading="Faça sua pergunta e comece a receber votos"
      description="Crie sua enquete de graça, compartilhe um link e veja os votos em um só lugar."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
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

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const PAGE_URL = 'https://formester.com/pt/criar-enquete/'
const META_TITLE = 'Criar enquete grátis: votação online em minutos | Formester'
const META_DESCRIPTION =
  'Quer criar enquete grátis? A IA escreve a pergunta e as respostas, e você compartilha um link ou QR code. Dá para votar sem conta.'
const DATE_MODIFIED = '2026-12-24'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const hero = useTemplateRef('hero')

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

// Hero: the live AI form generator. A poll is a form with one choice question.
const heroTitle = [
  { text: 'Criar ', highlight: false, color: '#000000', bold: false },
  { text: 'enquete online', highlight: true, color: '#000000', bold: false },
  { text: ' grátis', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Descreva sua enquete e a IA escreve a pergunta e as respostas. Compartilhe com um link ou um QR code. Dá para votar em qualquer aparelho, sem conta.'
const heroPlaceholder =
  'Descreva sua enquete. Exemplo: onde a equipe deve almoçar na sexta-feira? Pizza, sushi, tacos ou salada.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Almoço da equipe',
    text: 'Crie uma enquete com uma única pergunta sobre onde a equipe deve almoçar na sexta-feira, com quatro respostas: pizza, sushi, tacos e salada.',
  },
  {
    id: 2,
    label: 'Próximo recurso',
    text: 'Crie uma enquete perguntando aos clientes qual de cinco recursos devemos desenvolver em seguida. Permita escolher até dois e adicione uma pergunta opcional sobre o motivo.',
  },
  {
    id: 3,
    label: 'Revisão da aula',
    text: 'Crie uma enquete para a turma perguntando se os alunos entenderam bem a aula de hoje, com quatro respostas de ainda não até muito bem, e um campo opcional para dúvidas.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Plano Free' },
  { id: 2, text: 'Sem cartão de crédito' },
  { id: 3, text: 'Votação sem conta' },
]

// Ready polls: a click puts the poll in the box at the top. Nothing is generated until the visitor presses the button.
const readyTitle = plain('Comece com uma enquete pronta')
const readyDescription =
  'Escolha uma e ela aparece na caixa no topo da página. Mude a pergunta ou as respostas e depois crie a enquete.'
const readyPolls = [
  {
    use: 'Equipe',
    question: 'O que vamos fazer no próximo passeio da equipe?',
    answers: ['Boliche', 'Escape room', 'Piquenique', 'Aula de culinária'],
  },
  {
    use: 'Trabalho',
    question: 'Em quais dias você quer trabalhar no escritório?',
    answers: ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira'],
    several: true,
  },
  {
    use: 'Clientes',
    question: 'Como você conheceu a gente?',
    answers: ['Busca na internet', 'Redes sociais', 'Um amigo', 'Um evento'],
  },
  {
    use: 'Produto',
    question: 'O que impede você de usar mais o nosso app?',
    answers: ['Preço', 'Faltam recursos', 'É difícil de usar', 'Falta de tempo'],
  },
  {
    use: 'Sala de aula',
    question: 'Qual assunto devemos revisar antes da prova?',
    answers: ['Frações', 'Decimais', 'Porcentagens', 'Problemas de matemática'],
    several: true,
  },
  {
    use: 'Eventos',
    question: 'O que você achou da duração do evento de hoje?',
    answers: ['Muito curto', 'Na medida certa', 'Muito longo'],
  },
  {
    use: 'Comunidade',
    question: 'O que o fundo do bairro deve pagar primeiro?',
    answers: ['Parquinho', 'Iluminação da rua', 'Horta comunitária', 'Bicicletário'],
  },
  {
    use: 'Amigos',
    question: 'O que vamos fazer no sábado à noite?',
    answers: ['Jogos de tabuleiro', 'Jantar fora', 'Karaokê', 'Ficar em casa'],
  },
]
const readyPrompt = ({ question, answers, several }) =>
  `Crie uma enquete com uma única pergunta. Pergunta: ${question} Respostas: ${answers.join(', ')}. ${
    several ? 'Permita escolher mais de uma resposta.' : 'Permita escolher só uma resposta.'
  }`

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='pm-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Criar enquete grátis', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Escreva a pergunta',
    description:
      'Pergunte uma coisa só e use respostas curtas. A IA acima escreve as duas coisas para você. Em um formulário em branco, adicione um campo “Single Choice” e digite as respostas.',
    rawHtml: shot(
      '90a9656ce9b8e681_poll_maker_step_1_question',
      930,
      690,
      'Uma pergunta de enquete no editor do Formester sobre onde almoçar na sexta-feira, com as respostas pizza, sushi, tacos e salada',
    ),
  },
  {
    id: 2,
    title: 'Escolha como as pessoas votam',
    description:
      'Permita uma resposta ou várias. Você pode limitar quantas são escolhidas e misturar a ordem, para a primeira resposta não receber votos a mais.',
    rawHtml: shot(
      '19e34bd30451935f_poll_maker_step_2_options',
      790,
      625,
      'Configurações de múltipla escolha no Formester, com a ordem aleatória ativada e limite de 2 respostas',
    ),
  },
  {
    id: 3,
    title: 'Decida quando a votação termina',
    description:
      'Defina uma data de encerramento ou feche a enquete depois de certo número de votos. Aqui você também bloqueia votos repetidos.',
    rawHtml: shot(
      '0369bdebe8d8ab79_poll_maker_step_3_settings',
      650,
      720,
      'Configurações de acesso no Formester: data de abertura, data de fechamento, limite de envios e o bloqueio de envios duplicados ativado',
    ),
  },
  {
    id: 4,
    title: 'Publique e compartilhe a enquete',
    description:
      'Você precisa de uma conta grátis para publicar, assim seus votos ficam salvos. Depois, abra a aba “Share” para copiar o link ou criar um QR code.',
    rawHtml: shot(
      '69cf7638ebceeb23_poll_maker_step_4_share',
      1040,
      735,
      'A aba de compartilhamento no Formester com o link da enquete, um botão para gerar o QR code e ícones de redes sociais',
    ),
  },
]

// Small drawings of a poll, in the app's own field style.
const option = (label, picked, square) =>
  `<div style='display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid ${picked ? '#6434d0' : '#eaecf0'};border-radius:8px;background:${picked ? '#f0ebfa' : '#fff'};font-size:12px;color:#101828;'><span style='flex:none;width:13px;height:13px;border-radius:${square ? '4px' : '50%'};box-sizing:border-box;border:${picked ? '4px solid #6434d0' : '1px solid #d0d5dd'};background:#fff;'></span>${label}</div>`
const pollMock = (question, answers, picked, square = false) =>
  `<div style='display:grid;gap:6px;text-align:left;'><div style='font-size:12.5px;font-weight:600;color:#101828;'>${question}</div>${answers.map((a, i) => option(a, picked.includes(i), square)).join('')}</div>`

const typesTitle = plain('Faça uma enquete para qualquer decisão')
const typeCards = [
  {
    title: 'Escolher uma resposta',
    body: 'Cada pessoa faz uma escolha, e a resposta com mais votos vence.',
    mockHtml: pollMock('Qual dia é melhor para o piquenique?', ['Sábado', 'Domingo', 'Qualquer um'], [1]),
  },
  {
    title: 'Escolher várias respostas',
    body: 'Permita mais de uma escolha e defina o máximo. Funciona bem para listas longas.',
    mockHtml: pollMock(
      'Escolha até dois recursos',
      ['Modo escuro', 'Aplicativo móvel', 'Sincronizar agenda'],
      [0, 2],
      true,
    ),
  },
  {
    title: 'Enquetes em sala de aula',
    body: 'Veja se os alunos acompanharam a aula. Eles abrem o link no celular ou no notebook e respondem sem se cadastrar.',
    mockHtml: pollMock('Você entendeu bem a aula de hoje?', ['Ainda não', 'Quase tudo', 'Muito bem'], [1]),
  },
  {
    title: 'Enquetes em eventos',
    body: 'Coloque o QR code da enquete em um slide ou cartaz. As pessoas escaneiam com a câmera do celular e votam.',
    mockHtml: pollMock('Qual assunto vamos abordar em seguida?', ['Preços', 'Contratação', 'Marketing'], [2]),
    link: lp('/features/qr-code-generator/'),
    linkText: 'QR codes para formulários',
  },
  {
    title: 'Votações da equipe',
    body: 'Tome uma decisão sem mais uma reunião. Envie o link no chat e encerre a votação em uma data definida.',
    mockHtml: pollMock('Mudar a reunião semanal para terça-feira?', ['Sim', 'Não', 'Tanto faz'], [0]),
    link: lp('/features/form-limiter/'),
    linkText: 'Definir uma data de encerramento',
  },
  {
    title: 'Enquetes com mais uma pergunta',
    body: 'Um voto mostra o que as pessoas escolheram. Adicione uma pergunta de texto abaixo para saber o motivo.',
    mockHtml: `${pollMock('Você viria de novo?', ['Sim', 'Não'], [0])}<div style='margin-top:8px;padding:9px 10px;border:1px solid #eaecf0;border-radius:8px;background:#fff;font-size:12px;color:#697586;text-align:left;'>Do que você mais gostou?</div>`,
    link: lp('/ai-survey-generator/'),
    linkText: 'Precisa de uma pesquisa completa?',
  },
]

const pictureTitle = plain('Crie uma enquete com imagens')
const pictureRows = [
  {
    title: 'Deixe as pessoas votarem no que veem',
    body: 'Algumas opções são difíceis de descrever com palavras, como dois logos ou três modelos de bolo. Use um campo “Picture Choice” e adicione uma imagem a cada resposta.',
    bullets: [
      { text: 'Compare logos, fotos de produtos, looks ou disposições de uma sala.' },
      { text: 'Adicione uma legenda curta embaixo de cada imagem.' },
      { text: 'Permita escolher uma imagem ou várias.' },
    ],
    mediaHtml: shot(
      '43796169bcd5604c_poll_maker_picture_poll',
      1420,
      660,
      'Uma enquete com imagens feita no Formester perguntando qual de três logos de café usar, com o logo da folha de carvalho selecionado',
    ),
  },
]

// Checked in the app: anonymous mode saves N/A for the IP address, browser and referrer.
const anonTitle = plain('Faça uma enquete anônima')
const anonDescription =
  'Use quando as pessoas possam evitar opinar se o voto puder ser ligado a elas. Ative “Anonymous submission” nas configurações de “General”, e o Formester deixa de salvar os dados que apontam para quem votou.'
const anonRows = [
  { what: 'Endereço IP', normal: 'Sim', anonymous: 'Não' },
  { what: 'Navegador e aparelho', normal: 'Sim', anonymous: 'Não' },
  { what: 'Página de origem', normal: 'Sim', anonymous: 'Não' },
  { what: 'Horário do voto', normal: 'Sim', anonymous: 'Sim' },
  { what: 'As respostas', normal: 'Sim', anonymous: 'Sim' },
]

const shareTitle = plain('Compartilhe sua enquete onde as pessoas já estão')
const shareDescription =
  'Mais gente vota quando é fácil chegar à enquete. Depois de publicar, você pode usar qualquer uma destas opções, ou todas.'
const shareWays = [
  {
    icon: 'link',
    title: 'Envie o link',
    body: 'Copie na aba “Share” e cole em um grupo de mensagens, um SMS ou um convite de agenda.',
  },
  {
    icon: 'qr-code',
    title: 'Imprima ou mostre um QR code',
    body: 'Baixe e coloque em um cartaz, um display de mesa ou no seu último slide.',
    link: lp('/features/qr-code-generator/'),
    linkText: 'Criar um QR code',
  },
  {
    icon: 'app-window',
    title: 'Coloque no seu site',
    body: 'Mostre a enquete dentro de uma página, ou abra como pop-up ou painel lateral.',
    link: lp('/features/embed-forms/'),
    linkText: 'Ver as opções para incorporar',
  },
  {
    icon: 'mail',
    title: 'Coloque a pergunta em um e-mail',
    body: 'Cole o código em uma ferramenta de e-mail como o Mailchimp. Quem lê clica em uma resposta, e a enquete abre com ela já escolhida.',
    link: lp('/features/embed-form-in-email/'),
    linkText: 'Incorporar um formulário em um e-mail (em inglês)',
  },
  {
    icon: 'share-2',
    title: 'Publique nas redes sociais',
    body: 'A aba “Share” tem botões para Facebook, X e LinkedIn.',
  },
]
const shareMock = pollMock(
  'Sobre qual assunto vamos escrever em seguida?',
  ['Receitas', 'Viagens', 'Projetos para a casa'],
  [1],
)

const resultsTitle = plain('Veja os resultados e escolha quem mais pode ver')
const resultsRows = [
  {
    title: 'Você tem um gráfico para cada pergunta de escolha',
    body: 'Abra a aba “Summary” nos resultados da enquete. O gráfico mostra o número de votos e a porcentagem de cada resposta.',
    bullets: [
      { text: 'Filtre o resumo para ver só um grupo de votos.' },
      { text: 'Baixe um gráfico como imagem ou o resumo inteiro em PDF.' },
    ],
    mediaHtml: shot(
      '119815a9a9dd23c8_poll_maker_results_owner',
      1660,
      890,
      'Resultados de uma enquete no Formester: sushi 36%, tacos 31%, pizza 23% e salada 10% de 39 votos',
    ),
  },
  {
    title: 'Quem vota também pode ver os resultados',
    body: 'Essa opção vem desativada. Ative “Show Results Button” na página de agradecimento, e as pessoas podem abrir os resultados depois de votar.',
    bullets: [
      { text: 'O botão aparece depois que 5 pessoas votam. Você pode mudar esse número.' },
      { text: 'Deixe desativado quando os primeiros resultados puderem influenciar os próximos votos.' },
    ],
    mediaHtml: shot(
      'b1ee57be6893a6e7_poll_maker_results_voter',
      1360,
      1020,
      'A página de resultados que quem vota vê no Formester, com a própria resposta, tacos, marcada em uma barra mais escura',
    ),
  },
]

const compareTitle = plain('Formester e Google Forms para enquetes')
const compareDescription =
  'O Google Forms funciona bem quando todos que vão votar já têm uma conta Google. A maior diferença é como cada ferramenta impede votos repetidos.'
const compareRows = [
  {
    feature: 'Limitar votos repetidos',
    us: 'Por endereço IP ou por e-mail, sem login',
    them: 'Uma resposta por pessoa, e quem vota precisa entrar no Google',
  },
  {
    feature: 'Imagens como respostas',
    us: 'Campo “Picture Choice”',
    them: 'Uma imagem em cada opção',
  },
  {
    feature: 'Mostrar os resultados para quem vota',
    us: 'Um botão depois do voto, quando já houver votos suficientes',
    them: 'Um link para o resumo depois do voto',
  },
  {
    feature: 'Aparência',
    us: 'Suas próprias cores, fontes e logo',
    them: 'Imagem de cabeçalho, cor do tema e fontes',
  },
]

const testimonialsHeading = plain('O que dizem sobre o Formester')
const testimonials = [
  {
    id: 1,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamadas de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
  },
  {
    id: 2,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    comment:
      'Eu procurava havia muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software e achei muitos deles difíceis de usar e lentos para aprender. Mas o Formester foi muito fácil de configurar, e a usabilidade é perfeita! Recomendo muito!',
  },
  {
    id: 3,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment: 'Eu gosto muito do Formester. É limpo e direto, e faz bem aquilo que se propõe a fazer.',
  },
]

const faqTitle = plain('Perguntas sobre como criar enquete')
const faqList = [
  {
    id: 1,
    header: 'Dá para criar enquete grátis no Formester?',
    body: 'Sim. O plano Free do Formester inclui enquetes ilimitadas, respostas ilimitadas e todos os tipos de pergunta. As enquetes grátis mostram um pequeno selo “Made with Formester”, que você pode remover em um plano pago.',
  },
  {
    id: 2,
    header: 'Posso criar uma enquete no Formester sem me cadastrar?',
    body: 'Você pode criar uma enquete na página de enquetes do Formester e ver a prévia sem conta. Para publicar e receber votos, precisa de uma conta grátis. Não é preciso cartão de crédito.',
  },
  {
    id: 3,
    header: 'Quem vota precisa de uma conta no Formester?',
    body: 'Não. Qualquer pessoa com o link ou o QR code pode votar em uma enquete do Formester pelo celular ou pelo computador, sem fazer login nem instalar um app.',
  },
  {
    id: 4,
    header: 'Posso fazer uma votação informal?',
    body: 'Sim. Uma votação informal, ou straw poll em inglês, é uma forma rápida de ver o que um grupo pensa antes da decisão de verdade. Faça uma pergunta, adicione algumas respostas e compartilhe o link.',
  },
  {
    id: 5,
    header: 'Posso usar o Formester para enquetes durante uma palestra ao vivo?',
    body: 'Sim, o Formester funciona bem se você quer que as pessoas votem por um link ou QR code e ver os resultados depois. Se quer que os resultados apareçam nos seus slides durante a votação, use uma ferramenta de apresentação como Slido ou Mentimeter.',
  },
  {
    id: 6,
    header: 'Posso usar o Formester em uma eleição oficial?',
    body: 'O Formester funciona como ferramenta de votação online para decisões informais, como uma votação da equipe ou uma consulta em um clube. Ele não verifica quem é cada votante, então use um serviço especializado em eleições para uma votação legal ou oficial.',
  },
  {
    id: 7,
    header: 'Como a IA cria uma enquete?',
    body: 'Você descreve a enquete em uma frase, e a IA cria um formulário com sua pergunta e suas respostas. Você pode mudar o texto, adicionar ou remover respostas e escolher suas próprias cores antes de compartilhar.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Criar enquete grátis', type: 'Primary', showArrow: true }]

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
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
      { '@type': 'ListItem', position: 2, name: 'Criar enquete', item: PAGE_URL },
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
