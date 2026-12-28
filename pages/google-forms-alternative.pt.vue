<template>
  <div>
    <HeroV2
      layout="split"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Formulários e respostas ilimitados no plano Free"
      :mockupHtml="heroMockupHtml"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="badgesTitle" class="page-component-item" />

    <CardGrid
      id="why-switch"
      eyebrow="Limites do Google Forms"
      columns="3"
      :title="whyTitle"
      :description="whyDescription"
      :cards="whyCards"
      class="page-component-item"
    />

    <section id="which-one" class="gfa-pick page-component-item">
      <div class="gfa-inner">
        <SectionHeader
          eyebrow="Qual escolher?"
          :title="pickTitle"
          description="O Google Forms é grátis, simples e vem integrado ao Google Workspace. O Formester também é grátis para começar, então a escolha depende do que o seu formulário precisa fazer."
        />
        <div class="gfa-pick__grid">
          <div
            v-for="card in pickCards"
            :key="card.title"
            class="gfa-pick__card"
            :class="{ 'gfa-pick__card--us': card.us }"
          >
            <h3 class="gfa-pick__title">{{ card.title }}</h3>
            <ul class="gfa-pick__list">
              <li v-for="point in card.points" :key="point">{{ point }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="compare" class="gfa-compare page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Lado a lado"
          :title="compareTitle"
          description="Os preços do Formester são por mês, cobrados anualmente. Todos os preços estão em dólares americanos (USD)."
        />
        <table class="gfa-table">
          <thead>
            <tr>
              <th scope="col"><span class="gfa-sr">Recurso</span></th>
              <th scope="col" class="gfa-us">Formester</th>
              <th scope="col">Google Forms</th>
            </tr>
          </thead>
          <tbody v-for="group in compareGroups" :key="group.title">
            <tr class="gfa-table__group">
              <th colspan="3" scope="rowgroup">{{ group.title }}</th>
            </tr>
            <tr v-for="row in group.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td data-label="Formester" class="gfa-us">{{ row.us }}</td>
              <td data-label="Google Forms">{{ row.google }}</td>
            </tr>
          </tbody>
        </table>
        <p class="gfa-footnote">
          Os detalhes do Google Forms vêm das páginas de ajuda do Google sobre tipos de pergunta, seções e
          compartilhamento. Quer comparar mais ferramentas? Veja as
          <NuxtLink :to="lp('/blog/top-google-forms-alternatives/')"
            >melhores alternativas ao Google Forms, comparadas (em inglês)</NuxtLink
          >.
        </p>
      </div>
    </section>

    <section id="switch" class="gfa-switch page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Como migrar"
          :title="switchTitle"
          description="Você não precisa refazer seus formulários à mão. O importador lê os formulários da sua conta Google, então eles não precisam ser públicos, e está disponível em todos os planos."
        />
        <ol class="gfa-steps">
          <li class="gfa-step">
            <h3 class="gfa-step__title">Abra o importador</h3>
            <p>
              No painel do Formester, clique em <strong>Criar novo</strong>, depois em
              <strong>Importar formulário</strong> e escolha <strong>Google Forms</strong>. Já tem uma conta?
              <a :href="importUrl">Vá direto ao importador</a>.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Escolha seus formulários</h3>
            <p>
              Clique em <strong>Conectar sua conta Google</strong>, entre e selecione um ou mais formulários no seletor
              de arquivos do Google. O Formester só consegue ler os formulários que você escolher e importa todos de uma
              vez.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Confira o formulário importado</h3>
            <p>
              Cada formulário abre no criador do Formester com suas perguntas, respostas obrigatórias, seções, saltos
              entre seções, imagens, vídeos do YouTube e a pontuação de quiz das perguntas de escolha. Os saltos
              funcionam a partir do plano Personal. Leia o formulário uma vez antes de compartilhar.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Adicione o que o Google Forms não fazia</h3>
            <p>
              Adicione um <NuxtLink :to="lp('/features/online-payments/')">campo de pagamento</NuxtLink> ou regras que
              mostram ou ocultam perguntas (ambos no Free) ou ative a verificação de e-mail (Personal). Depois,
              compartilhe o novo link ou incorpore o formulário no seu site. Se a sua equipe ainda trabalha com uma
              planilha, <NuxtLink :to="lp('/integrations/google-sheets/')">conecte o Google Sheets</NuxtLink> e as novas
              respostas continuam chegando lá.
            </p>
          </li>
        </ol>
        <div class="gfa-switch__cta">
          <FButton variant="primary" size="lg" :href="importSignUpUrl">Importe seus Google Forms grátis</FButton>
        </div>
      </div>
    </section>

    <section id="after-submit" class="gfa-after page-component-item">
      <div class="gfa-inner gfa-after__grid">
        <div class="gfa-after__copy">
          <SectionHeader
            eyebrow="Depois do envio"
            :title="afterTitle"
            align="left"
            description="No Google Forms, a resposta fica esperando na aba Resumo ou em uma planilha até alguém agir. No Formester, a resposta já pode iniciar a próxima etapa."
          />
          <ul class="gfa-after__list">
            <li>Envie a cada respondente um e-mail de confirmação personalizado, no plano Free.</li>
            <li>
              Envie cada resposta por e-mail a um aprovador, e a decisão dele define qual será o próximo passo. Os
              <NuxtLink :to="lp('/features/workflows/')">fluxos de trabalho</NuxtLink> funcionam em todos os planos e
              enviam e-mails pela conta de e-mail que você conectar.
            </li>
            <li>
              Transforme cada resposta em um
              <NuxtLink :to="lp('/features/document-generation/')">PDF no seu próprio layout</NuxtLink>, como um resumo
              de pedido ou uma ficha de cadastro assinada. Isso faz parte do plano Business, US$ 45/mês cobrados
              anualmente.
            </li>
            <li>
              Envie as respostas para o Google Sheets, Slack, Notion ou Zapier, ou para o seu próprio sistema com um
              webhook.
            </li>
          </ul>
        </div>
        <div
          class="gfa-mail"
          role="img"
          aria-label="Exemplo de e-mail de aprovação: Maya Torres se inscreveu em uma oficina, e o aprovador pode clicar em Aprovar ou Rejeitar."
        >
          <p class="gfa-mail__subject">Aprovar a inscrição de Maya na oficina?</p>
          <p class="gfa-mail__to">Para: workshops@example.com</p>
          <dl class="gfa-mail__answers">
            <div>
              <dt>Nome completo</dt>
              <dd>Maya Torres</dd>
            </div>
            <div>
              <dt>Turma</dt>
              <dd>Sábado de manhã</dd>
            </div>
            <div>
              <dt>Valor da oficina</dt>
              <dd>US$ 40,00</dd>
            </div>
          </dl>
          <span class="gfa-mail__btn">Aprovar</span>
          <span class="gfa-mail__btn gfa-mail__btn--reject">Rejeitar</span>
        </div>
      </div>
    </section>

    <CardGrid
      eyebrow="Campos avançados"
      :title="fieldsTitle"
      description="O Google Forms tem 12 tipos de pergunta. O Formester também cobre os do dia a dia e acrescenta campos como estes."
      :cards="fieldCards"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection
      :title="faqTitle"
      description="Perguntas que as pessoas fazem antes de sair do Google Forms."
      :faqList="faqList"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/alternativa-ao-google-forms/'
const META_TITLE = 'Alternativa ao Google Forms grátis | Formester'
const META_DESCRIPTION =
  'Alternativa ao Google Forms com pagamentos, assinaturas e aprovação de respostas. Importe seus Formulários Google. Plano grátis com respostas ilimitadas.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const signUpUrl = 'https://app.formester.com/users/sign_up?locale=pt'
const IMPORT_PATH = '/forms/create/import/google-forms'
const importUrl = `https://app.formester.com${IMPORT_PATH}?locale=pt`
// New visitors sign up first; `next` then opens the importer. The plain import URL sends them to sign-in instead.
const importSignUpUrl = `${signUpUrl}&next=${IMPORT_PATH}`

const heroTitle = [
  { id: 1, text: 'A alternativa ao Google Forms grátis, com ', highlight: false },
  { id: 2, text: 'pagamentos, assinaturas e aprovações', highlight: true },
]
const heroDescription =
  'Receba pagamentos e assinaturas no formulário e envie cada resposta para alguém aprovar. Você pode importar os Google Forms que já tem.'
const heroButtons = [
  { id: 1, link: signUpUrl, text: 'Comece grátis', type: 'Primary', showArrow: true },
  { id: 2, link: importSignUpUrl, text: 'Importe seus Google Forms', type: 'Secondary' },
]
// Drawn to match how each product renders a published form, so the colors, radii and fonts below are theirs.
const heroMockupHtml = `
<div class='gfa-hero' role='img' aria-label='O mesmo formulário de inscrição em uma oficina no Google Forms e no Formester. A versão do Formester também coleta uma assinatura e um pagamento de US$ 40.'>
  <div class='gfa-hero__col gfa-hero__col--google'>
    <span class='gfa-hero__tag'>Google Forms</span>
    <div class='gfa-g'>
      <div class='gfa-g__card gfa-g__card--head'>
        <p class='gfa-g__title'>Inscrição na oficina</p>
        <p class='gfa-g__note'>* Indica uma pergunta obrigatória</p>
      </div>
      <div class='gfa-g__card'>
        <p class='gfa-g__q'>Nome completo <i>*</i></p>
        <p class='gfa-g__line'>Sua resposta</p>
      </div>
      <div class='gfa-g__card'>
        <p class='gfa-g__q'>Qual turma? <i>*</i></p>
        <p class='gfa-g__radio'>Sábado de manhã</p>
        <p class='gfa-g__radio'>Domingo de manhã</p>
      </div>
      <div class='gfa-g__foot'><span class='gfa-g__submit'>Enviar</span><span class='gfa-g__clear'>Limpar formulário</span></div>
    </div>
  </div>
  <div class='gfa-hero__col gfa-hero__col--formester'>
    <span class='gfa-hero__tag gfa-hero__tag--us'>Formester</span>
    <div class='gfa-f'>
      <p class='gfa-f__title'>Inscrição na oficina</p>
      <p class='gfa-f__label'>Nome completo <i>*</i></p>
      <p class='gfa-f__input'>Maya Torres</p>
      <p class='gfa-f__label'>Qual turma? <i>*</i></p>
      <p class='gfa-f__radio gfa-f__radio--on'>Sábado de manhã</p>
      <p class='gfa-f__radio'>Domingo de manhã</p>
      <p class='gfa-f__label'>Assinatura <i>*</i></p>
      <p class='gfa-f__sign'></p>
      <p class='gfa-f__label'>Valor da oficina</p>
      <div class='gfa-f__pay'><p class='gfa-f__input'>USD</p><p class='gfa-f__input'>40</p></div>
      <span class='gfa-f__submit'>Pagar e se inscrever</span>
    </div>
  </div>
</div>`

const badgesTitle = [{ id: 1, text: 'Avaliado pelos usuários do Formester', highlight: false }]

const whyTitle = [
  { text: 'Por que procurar uma ', highlight: false },
  { text: 'alternativa ao Google Forms?', highlight: true },
]
const whyDescription =
  'O Google Forms funciona bem para formulários simples e internos. Estes limites aparecem quando clientes, candidatos ou responsáveis preenchem o seu formulário.'
const whyCards = [
  {
    title: 'Upload de arquivos exige login no Google',
    body: 'Se você adiciona uma pergunta de upload de arquivos a um formulário do Google, as pessoas precisam entrar em uma conta Google para responder. Qualquer pessoa pode abrir um formulário público do Formester e anexar arquivos sem conta.',
    link: lp('/features/file-upload-forms/'),
    linkText: 'Formulários com upload de arquivos',
  },
  {
    title: 'Não recebe pagamentos',
    body: 'Para pedidos e eventos pagos, você precisa de um complemento ou de um link de pagamento separado. O Formester tem campos do Stripe, PayPal e Authorize.net no plano Free.',
    link: lp('/features/online-payments/'),
    linkText: 'Pagamentos online',
  },
  {
    title: 'Não tem pergunta de assinatura',
    body: 'As pessoas só podem digitar o nome ou enviar um arquivo assinado. O Formester tem um campo de assinatura no plano Free, e a pessoa assina com o mouse ou com o dedo.',
    link: lp('/features/electronic-signature/'),
    linkText: 'Assinaturas eletrônicas',
  },
  {
    title: 'A lógica só salta entre seções',
    body: 'O Google Forms pode enviar a pessoa para outra seção com base em uma resposta. O Formester tem lógica condicional avançada: combine várias respostas para mostrar perguntas, torná-las obrigatórias, pular páginas ou mudar um total. Ela começa no plano Personal.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Lógica condicional',
  },
  {
    title: 'Não tem etapa de aprovação',
    body: 'O Google Forms pode avisar você por e-mail sobre uma nova resposta, e o resto fica por sua conta. O Formester pode enviá-la a um aprovador e disparar um acompanhamento diferente para cada decisão.',
    link: lp('/features/workflows/'),
    linkText: 'Fluxos de trabalho',
  },
  {
    title: 'Dá pouco para personalizar o design',
    body: 'O Google Forms permite mudar as cores, as fontes e a imagem do cabeçalho. O Formester também oferece temas prontos, o seu logo, layouts de página e controle sobre espaçamento, bordas e botões. O Business acrescenta CSS personalizado e o seu próprio domínio.',
    link: lp('/features/branding-kit/'),
    linkText: 'Kit de marca',
  },
]

const pickTitle = [
  { text: 'Google Forms ou ', highlight: false },
  { text: 'Formester?', highlight: true },
]
const pickCards = [
  {
    title: 'O Google Forms ainda é a melhor escolha quando',
    points: [
      'Seus formulários são internos e todos já entram no Google Workspace.',
      'Você aplica quizzes no Google Sala de Aula.',
      'Você quer as respostas em uma planilha do Google, sem configuração e sem outra conta.',
    ],
  },
  {
    title: 'O Formester é mais indicado quando',
    us: true,
    points: [
      'Pessoas de fora da sua organização preenchem seus formulários, enviam arquivos ou pagam.',
      'As perguntas devem mudar de acordo com as respostas anteriores.',
      'Cada resposta deve enviar um e-mail, iniciar uma aprovação ou gerar um PDF.',
      'Você quer mais controle sobre o design do que cores, fontes e uma imagem de cabeçalho.',
    ],
  },
]

const compareTitle = [
  { text: 'Formester vs ', highlight: false },
  { text: 'Google Forms', highlight: true },
]
const compareGroups = [
  {
    title: 'Onde o Formester faz mais',
    rows: [
      {
        label: 'Pagamentos',
        us: 'Campos do Stripe, PayPal e Authorize.net, no Free',
        google: 'Apenas com complementos de terceiros',
      },
      { label: 'Assinaturas', us: 'Campo de assinatura, no Free', google: 'Sem pergunta de assinatura' },
      {
        label: 'Aprovações',
        us: 'Em todos os planos. O Free inclui 100 execuções de fluxo por mês',
        google: 'Sem etapa de aprovação',
      },
      {
        label: 'Upload de arquivos',
        us: 'Sem login em formulários públicos',
        google: 'O formulário inteiro pede login no Google',
      },
      {
        label: 'Lógica condicional',
        us: 'Mostrar ou ocultar perguntas, Free. Torná-las obrigatórias, pular páginas e mudar totais: Personal, US$ 12/mês',
        google: 'Ir para uma seção com base em uma resposta',
      },
      { label: 'Cálculos', us: 'Campo de cálculo, no Free', google: 'Não disponível' },
      {
        label: 'Design do formulário',
        us: 'Temas, logo, layouts de página, fontes, cores, espaçamento e bordas',
        google: 'Cores, fontes e uma imagem de cabeçalho',
      },
      {
        label: 'Verificar o e-mail do respondente',
        us: 'Um código enviado para qualquer caixa de entrada. Personal, US$ 12/mês',
        google: 'Exige login no Google',
      },
      {
        label: 'PDF de cada resposta',
        us: 'Automático, no seu layout. Business, US$ 45/mês',
        google: 'Você imprime por conta própria',
      },
      { label: 'Domínio próprio', us: 'Business, US$ 45/mês', google: 'Apenas links do Google' },
    ],
  },
  {
    title: 'Praticamente igual',
    rows: [
      { label: 'Preço para começar', us: 'US$ 0', google: 'US$ 0 para uso pessoal' },
      {
        label: 'Quizzes',
        us: 'Correção automática e feedback instantâneo, no Free',
        google: 'Gabaritos, pontos e feedback',
      },
      {
        label: 'Encerrar em uma data ou número de respostas',
        us: 'Incluído',
        google: 'Incluído',
      },
    ],
  },
  {
    title: 'Onde o Google Forms oferece mais de graça',
    rows: [
      {
        label: 'Armazenamento de uploads',
        us: '100 MB no total no Free',
        google: '1 GB por formulário por padrão, no seu Google Drive',
      },
      {
        label: 'Salvar uma resposta pela metade',
        us: 'Business, US$ 45/mês',
        google: 'Salva por 30 dias com login',
      },
      {
        label: 'Enviar às pessoas uma cópia das respostas por e-mail',
        us: 'Personal, US$ 12/mês',
        google: 'Incluído',
      },
      { label: 'Editar um formulário com colegas', us: 'Business, US$ 45/mês', google: 'Incluído' },
      {
        label: 'Google Sheets',
        us: '1 planilha conectada no Free, ilimitadas no Personal',
        google: 'Integrado',
      },
    ],
  },
]
const switchTitle = [
  { text: 'Como migrar do ', highlight: false },
  { text: 'Google Forms', highlight: true },
]
const afterTitle = [
  { text: 'O que acontece ', highlight: false },
  { text: 'depois que alguém envia', highlight: true },
]

const fieldsTitle = [
  { text: 'Campos que você não encontra ', highlight: false },
  { text: 'no Google Forms', highlight: true },
]
const fieldCards = [
  {
    tag: 'Plano Free',
    title: 'Repetidor',
    body: 'As pessoas adicionam uma linha para cada filho, convidado ou emprego anterior, e você não precisa adivinhar quantas permitir.',
  },
  {
    tag: 'Plano Free',
    title: 'Matriz com colunas mistas',
    body: 'As grades do Google Forms aceitam uma ou mais marcações por linha. Aqui, cada coluna também pode ser texto, número ou lista suspensa.',
  },
  {
    tag: 'Plano Free',
    title: 'ID único automático',
    body: 'Dê a cada resposta o seu próprio número, com um prefixo à sua escolha, para faturas, chamados ou inscrições.',
    link: lp('/features/auto-unique-id/'),
    linkText: 'Veja o ID único automático',
  },
  {
    tag: 'Plano Free',
    title: 'Cálculo',
    body: 'Some preços, pontuações ou quantidades enquanto as pessoas preenchem o formulário.',
    link: lp('/features/calculating-fields/'),
    linkText: 'Veja os cálculos',
  },
  {
    tag: 'Plano Free',
    title: 'Catálogo de produtos',
    body: 'Mostre produtos com preços, opções e quantidades e receba o pedido em um só formulário.',
    link: lp('/features/product-order-form/'),
    linkText: 'Veja os formulários de pedido',
  },
  {
    tag: 'Plano Business',
    title: 'Agendador de horários',
    body: 'Deixe as pessoas escolherem um horário livre e reservá-lo no próprio formulário.',
    link: lp('/features/appointment-scheduler/'),
    linkText: 'Veja o agendador',
  },
  {
    tag: 'Plano Free',
    title: 'Ordenação',
    body: 'As pessoas arrastam as opções para colocá-las em ordem, e você descobre o que mais importa para elas.',
  },
  {
    tag: 'Plano Free',
    title: 'Localização',
    body: 'Registre onde a pessoa está pelo GPS do celular, para visitas, inspeções e entregas.',
  },
  {
    tag: 'Plano Free',
    title: 'Revisão das respostas',
    body: 'Mostre às pessoas todas as respostas antes de enviar, para que corrijam os erros primeiro.',
  },
]

const testimonialsHeading = [
  { text: 'O que nossos usuários dizem ', highlight: false },
  { text: 'sobre o Formester', highlight: true },
]
const testimonials = [
  {
    id: 1,
    name: 'Ye Qi Lai',
    position: 'Singapore (Trustpilot review)',
    comment:
      'O Formester tem tudo o que eu quero em um criador de formulários. … O Formester é, sem dúvida, uma alternativa viável ao Google Forms.',
  },
  {
    id: 2,
    name: 'Heléne Jordaan',
    position: 'Trustpilot review',
    comment: 'O plano gratuito é o melhor entre todas as opções que comparei. A IA também ajuda muito.',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'A página de resultados dos envios é bem organizada, como uma tabela de registros … as opções de PDF e e-mail são sólidas e fáceis de usar.',
  },
  {
    id: 4,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'O suporte deles é excelente. Respondem rápido a qualquer dúvida e também ajudam em questões técnicas e na solução de problemas.',
  },
]

const faqTitle = 'Perguntas frequentes'
// The visible FAQ and the FAQPage JSON-LD both read from this list, so they always match.
const faqList = [
  {
    id: 1,
    header: 'Existe uma opção melhor que o Google Forms?',
    body: 'Depende da tarefa. Para formulários internos rápidos e quizzes no Google Sala de Aula, o Google Forms funciona bem e não custa nada. Se você precisa de pagamentos, upload de arquivos sem login no Google, lógica condicional avançada, ou de uma aprovação ou um PDF depois de cada resposta, o Formester é mais indicado, e o plano Free já inclui pagamentos e uploads.',
  },
  {
    id: 2,
    header: 'Existe uma alternativa grátis ao Google Forms com respostas ilimitadas?',
    body: 'Sim. O plano Free do Formester inclui formulários e respostas ilimitados, além de pagamentos com Stripe, PayPal e Authorize.net, upload de arquivos, correção automática de quizzes e análise de abandono. Os formulários gratuitos mostram um pequeno selo Made with Formester, que você pode remover no plano Personal por US$ 12/mês cobrados anualmente (US$ 13 no plano mensal).',
  },
  {
    id: 3,
    header: 'Posso importar meus Google Forms para o Formester?',
    body: 'Sim, em todos os planos. Clique em Criar novo, depois em Importar formulário, escolha Google Forms, conecte sua conta Google e selecione os formulários no seletor de arquivos do Google. O Formester recria as perguntas, seções, saltos entre seções, imagens, vídeos do YouTube e a pontuação de quiz das perguntas de escolha. Os saltos entre seções são lógica condicional avançada, então passam a funcionar quando você está no plano Personal. As respostas que você já recebeu continuam no Google Forms e no Google Sheets.',
  },
  {
    id: 4,
    header: 'Os respondentes precisam de uma conta Google para preencher um formulário do Formester?',
    body: 'Não. Qualquer pessoa com o link de um formulário público pode responder a todas as perguntas, inclusive de upload de arquivos, sem entrar em conta nenhuma. No Google Forms, as perguntas de upload de arquivos, o limite de 1 resposta e a coleta de e-mail verificado pedem que os respondentes entrem no Google. Se você precisa confirmar quem está respondendo, a verificação de e-mail do Formester envia um código para a caixa de entrada do respondente no plano Personal.',
  },
  {
    id: 5,
    header: 'Posso continuar enviando as respostas para o Google Sheets?',
    body: 'Sim. Conecte uma planilha do Google e as novas respostas são adicionadas a ela assim que chegam. O plano Free inclui uma planilha conectada, e os planos Personal e Business removem esse limite.',
  },
  {
    id: 6,
    header: 'O Formester é seguro e onde meus dados ficam armazenados?',
    body: 'O Formester é hospedado na AWS, criptografa os dados em trânsito com TLS e armazena os dados nos EUA. Segue o GDPR. Todos os planos incluem proteção contra spam com reCAPTCHA e Cloudflare Turnstile, e os planos pagos acrescentam filtragem de spam com IA.',
  },
]

// Only the first button renders; without a link it opens the Portuguese sign-up.
const ctaValue = {
  description: 'Comece grátis com formulários e respostas ilimitados e leve seus Google Forms com você.',
  title: [{ id: 1, text: 'Pronto para deixar o Google Forms para trás?', highlight: false }],
  buttons: [{ id: 1, link: signUpUrl, text: 'Comece grátis', type: 'Primary' }],
}

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'alternativa ao Google Forms',
        'alternativas ao Google Forms',
        'alternativa grátis ao Google Forms',
        'melhor que Google Forms',
        'Formulários Google',
        'limitações do Google Forms',
      ],
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        '@type': 'WebPage',
        url: PAGE_URL,
        name: META_TITLE,
        description: META_DESCRIPTION,
        inLanguage: 'pt',
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        dateModified: '2026-12-11',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
          { '@type': 'ListItem', position: 2, name: 'Comparações', item: 'https://formester.com/vs/' },
          { '@type': 'ListItem', position: 3, name: 'Alternativa ao Google Forms', item: PAGE_URL },
        ],
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: faqList.map((faq) => ({
          '@type': 'Question',
          name: faq.header,
          acceptedAnswer: { '@type': 'Answer', text: faq.body },
        })),
      },
    ],
  },
])
</script>

<style scoped src="../assets/css/pages/google-forms-alternative.css"></style>

<style src="../assets/css/pages/google-forms-alternative.global.css"></style>
