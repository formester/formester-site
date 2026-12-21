<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="O plano Free inclui geração de provas e correção automática, com respostas ilimitadas. Sem cartão de crédito."
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#ecfdf3"
      blobColorC="#eff8ff"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Mais de ${TEAM_COUNT} equipes no mundo todo confiam no Formester`"
      showTrustBadges
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Onde a avaliação trava"
      :description="problemDescription"
      columns="3"
      :title="problemTitle"
      :cards="problemCards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="O que é"
      description="Uma ferramenta de correção com IA avalia o trabalho dos alunos com ajuda de inteligência artificial. No Formester, esse ciclo tem quatro partes, e a correção começa antes de o primeiro aluno sentar para fazer a prova."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="categoryTitle"
      :cards="categoryCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="how-grading-works"
      eyebrow="Plataforma"
      :title="platformTitle"
      :rows="platformRows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Casos de uso"
      description="O mesmo ciclo serve para uma prova bimestral, uma verificação de compliance, uma triagem de habilidades ou um teste semanal de conceitos."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="useCasesTitle"
      :cards="useCaseCards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Como funciona"
      heading="Quatro passos do material até as notas"
      description="Sem projeto de implantação. Adicione o material, confira o rascunho, compartilhe o link e revise os resultados."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Comparação"
      colUs="Formester"
      colThem="Formulário e correção em planilha"
      colThem2="Gerador de questões com IA avulso"
      :title="compareTitle"
      :rows="compareRows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Pontos de partida"
      description="Escolha a prova que você já precisa aplicar, adicione o material e deixe o Formester montar o rascunho com o gabarito."
      columns="3"
      :title="startTitle"
      :cards="startCards"
      class="page-component-item"
    />

    <StatsBanner eyebrow="Planos" heading="A correção começa no plano gratuito" :stats="planStats" />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Plano Free, respostas ilimitadas"
      heading="Aplique a prova na sexta. Veja os resultados antes de segunda."
      description="Crie a prova a partir do seu material, deixe as questões objetivas se corrigirem sozinhas e revise as respostas escritas com ajuda da IA, em vez de encarar uma pilha de provas em branco. Seus alunos recebem o retorno enquanto ele ainda pode mudar alguma coisa."
      trustText="O plano Free inclui geração de provas e correção automática. Sem cartão de crédito."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const PAGE_URL = 'https://formester.com/pt/ia-para-corrigir-provas/'
const META_TITLE = 'IA para corrigir provas: crie e corrija | Formester'
const META_DESCRIPTION =
  'IA para corrigir provas: gere a prova com gabarito a partir de PDF ou prompt. Objetivas corrigidas no envio, IA sugere notas das escritas. Comece grátis.'

// Shared mock styles. Mockups are inline HTML so they render without image assets.
const CARD = `background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);`
const pill = (text, fg, bg) =>
  `<span style='font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const GREEN = ['#027a48', '#ecfdf3']
const RED = ['#b42318', '#fef3f2']
const AMBER = ['#b54708', '#fffaeb']
const BLUE = ['#175cd3', '#eff8ff']
const VIOLET = ['#6434d0', '#f0ebfa']
const GRAY = ['#475467', '#f2f4f7']

const row = (label, status) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#101828;border:1px solid #eaecf0;border-radius:9px;padding:8px 10px;'><span>${label}</span>${status}</div>`
const option = (label, correct) =>
  `<div style='display:flex;align-items:center;gap:8px;font-size:11px;color:#344054;border:1px solid ${correct ? '#a6f4c5' : '#eaecf0'};background:${correct ? '#ecfdf3' : '#fff'};border-radius:8px;padding:6px 9px;'><span style='width:12px;height:12px;flex-shrink:0;border-radius:50%;border:2px solid ${correct ? '#027a48' : '#d0d5dd'};background:${correct ? '#027a48' : 'transparent'};'></span>${label}</div>`
const modelAnswer = (text) =>
  `<div style='font-size:11px;color:#475467;background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:7px 9px;line-height:1.4;'><b style='color:#6434d0;'>Resposta modelo:</b> ${text}</div>`
const approveBar = `<div style='display:flex;gap:6px;'><span style='flex:1;text-align:center;font-size:11px;font-weight:600;color:#fff;background:#6434d0;border-radius:999px;padding:6px;'>Aprovar</span><span style='flex:1;text-align:center;font-size:11px;font-weight:600;color:#344054;border:1px solid #d0d5dd;border-radius:999px;padding:6px;'>Ajustar</span></div>`

// Generated test beside the results view with one AI-suggested written score.
const testMock = `<div style='flex:1 1 230px;min-width:0;max-width:260px;${CARD}padding:14px;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:12px;font-weight:700;color:#101828;'>Quiz de fotossíntese</span>${pill('Gerado', ...VIOLET)}</div><div style='font-size:11px;font-weight:600;color:#101828;'>1. Onde acontece a fotossíntese? <span style='color:#697586;font-weight:400;'>(1 pt)</span></div>${option('Mitocôndria', false)}${option('Cloroplasto', true)}${option('Núcleo', false)}<div style='font-size:11px;font-weight:600;color:#101828;margin-top:2px;'>2. Por que as folhas precisam de luz? <span style='color:#697586;font-weight:400;'>(3 pts)</span></div>${modelAnswer('A energia da luz impulsiona a conversão de CO₂ e água em glicose.')}</div>`
const resultsMock = `<div style='flex:1 1 230px;min-width:0;max-width:260px;${CARD}padding:14px;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:12px;font-weight:700;color:#101828;'>Resultados · Priya S.</span>${pill('3 / 4', ...GREEN)}</div>${row('Q1 · Múltipla escolha', pill('Correção automática 1/1', ...GREEN))}<div style='border:1px solid #d9cbf7;background:#faf8ff;border-radius:9px;padding:9px 10px;display:flex;flex-direction:column;gap:7px;'><div style='display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;color:#101828;'><span>Q2 · Resposta curta</span>${pill('IA sugere 2/3', ...VIOLET)}</div><div style='font-size:11px;color:#475467;font-style:italic;line-height:1.4;'>“A luz dá energia para a planta fazer alimento a partir da água.”</div>${approveBar}</div></div>`
const heroMockupHtml = `<div style='display:flex;align-items:flex-start;justify-content:center;gap:14px;flex-wrap:wrap;max-width:560px;margin:0 auto;'>${testMock}${resultsMock}</div>`

const heroBadge = { text: 'Correção com IA', tag: 'Free', link: null }
const heroTitle = [
  { text: 'IA para corrigir provas: crie a prova ', highlight: false, color: '#475467', bold: false },
  { text: 'e corrija também', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Use IA para corrigir provas: envie o capítulo, a política ou as suas anotações. O Formester monta a prova com o gabarito, corrige as questões objetivas assim que o aluno envia e sugere notas para as respostas escritas com base na sua resposta modelo. Você revisa, ajusta e libera. Corrigir deixa de ser o segundo turno de trabalho.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Crie uma prova grátis', type: 'Primary', showArrow: true },
  { link: '#how-grading-works', text: 'Veja como funciona a correção', type: 'Secondary', showArrow: false },
]

const problemTitle = [
  { text: 'Criar a prova é a parte fácil. ', highlight: false, color: '#475467', bold: false },
  { text: 'O trabalho é corrigir.', highlight: true, color: '#475467', bold: false },
]
const problemDescription =
  'Montar uma prova justa leva uma noite. Corrigir trinta cópias leva o fim de semana. Quando o resultado chega aos alunos, a turma já seguiu em frente. A maioria das ferramentas resolve só metade do problema: os geradores de prova deixam a correção com você, e os formulários deixam você com uma planilha.'
const problemCards = [
  {
    tag: 'Gabarito',
    tagColor: 'violet',
    title: 'O gabarito é outra tarefa à parte',
    body: 'As questões ficam em um documento, o gabarito em outro, e os dois se desencontram a cada edição.',
  },
  {
    tag: 'Repetição',
    tagColor: 'amber',
    title: 'Corrigir questões objetivas é pura repetição',
    body: 'Múltipla escolha e verdadeiro ou falso não pedem o julgamento do professor. Pedem um gabarito e uma máquina.',
  },
  {
    tag: 'Respostas escritas',
    tagColor: 'rose',
    title: 'As respostas escritas esperam mais',
    body: 'As respostas curtas trazem mais informação e levam mais tempo, então são corrigidas por último, ou às pressas.',
  },
  {
    tag: 'Retorno tardio',
    tagColor: 'blue',
    title: 'O retorno chega depois de poder ajudar',
    body: 'Uma nota devolvida uma semana depois só confirma o que aconteceu. Ela não muda o que o aluno vai fazer em seguida.',
  },
  {
    tag: 'Copiar e colar',
    tagColor: 'green',
    title: 'Os resultados ficam no lugar errado',
    body: 'As notas acabam copiadas à mão para o diário de classe ou o LMS, linha por linha.',
  },
]

const categoryTitle = [
  { text: 'A correção com IA cobre o ciclo inteiro, ', highlight: false, color: '#475467', bold: false },
  { text: 'não só a nota', highlight: true, color: '#475467', bold: false },
]
const categoryCards = [
  {
    tag: 'Passo 1',
    tagColor: 'violet',
    title: 'Criar',
    body: 'Gere a prova a partir do seu material, com questões, pontos e gabarito escritos juntos.',
  },
  {
    tag: 'Passo 2',
    tagColor: 'green',
    title: 'Corrigir',
    body: 'As questões objetivas são corrigidas automaticamente no envio. Os alunos podem ver o retorno na hora, onde você permitir.',
  },
  {
    tag: 'Passo 3',
    tagColor: 'amber',
    title: 'Revisar',
    body: 'A IA lê as respostas escritas com base na sua resposta modelo e sugere uma nota. Você aprova ou altera antes de o resultado ser final.',
  },
  {
    tag: 'Passo 4',
    tagColor: 'blue',
    title: 'Agir',
    body: 'Direcione os alunos pela nota, envie os resultados para onde eles devem ir e veja quais questões a turma toda errou.',
  },
]

const platformTitle = [
  { text: 'Do material à prova corrigida ', highlight: false, color: '#475467', bold: false },
  { text: 'em um só lugar', highlight: true, color: '#475467', bold: false },
]
const media = (inner) =>
  `<div style='max-width:460px;margin:0 auto;${CARD}padding:18px;display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const chip = (label) =>
  `<span style='font-size:12px;font-weight:600;color:#344054;background:#f9fafb;border:1px solid #eaecf0;border-radius:9px;padding:7px 11px;'>${label}</span>`
const branch = (label, target, colors) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#101828;border:1px solid #eaecf0;border-left:3px solid ${colors[0]};border-radius:9px;padding:9px 11px;'><span>${label}</span>${pill(target, ...colors)}</div>`
const bar = (label, pct, color) =>
  `<div style='display:flex;flex-direction:column;gap:4px;'><div style='display:flex;justify-content:space-between;font-size:11px;color:#344054;'><span>${label}</span><span>${pct}% de acertos</span></div><div style='height:7px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:${pct}%;height:100%;background:${color};border-radius:999px;'></div></div></div>`

const platformRows = [
  {
    kicker: 'Gerar',
    title: 'Gere a prova a partir do que você já ensina',
    body: 'Comece com um PDF, DOCX, PPTX ou arquivo de texto, cole suas anotações, escreva um prompt ou aponte para uma URL ou uma videoaula. O Formester monta o rascunho da prova em segundos, em mais de 180 idiomas.',
    bullets: [
      {
        text: 'Múltipla escolha, verdadeiro ou falso, preencher lacunas, associação, numérica, resposta curta e dissertativa',
      },
      { text: 'Combine tipos de questão em uma só prova, com pontos por item' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Material</div><div style='display:flex;gap:8px;flex-wrap:wrap;'>${chip('&#128196; Capítulo 4.pdf')}${chip('Slides.pptx')}${chip('URL')}${chip('Videoaula')}</div><div style='font-size:12px;color:#475467;margin-top:4px;'>Rascunho em segundos</div>${row('12 de múltipla escolha', pill('12 pts', ...VIOLET))}${row('4 de preencher lacunas', pill('4 pts', ...VIOLET))}${row('2 de resposta curta', pill('6 pts', ...VIOLET))}`,
    ),
  },
  {
    kicker: 'Gabarito',
    title: 'O gabarito é criado junto com as questões',
    body: 'A IA define o gabarito enquanto escreve cada item, cria alternativas erradas plausíveis em vez de opções descartáveis e dá a cada item de resposta curta uma resposta modelo para a correção. Todo rascunho cai no editor. A IA faz o primeiro rascunho, o seu critério faz a prova.',
    bullets: [
      { text: 'Reescreva uma questão, troque uma alternativa errada ou mude a dificuldade' },
      { text: 'Gere de novo um único item ou altere o gabarito direto no editor' },
    ],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#101828;'><span>Q3 · Qual gás as plantas absorvem?</span>${pill('Editável', ...GRAY)}</div>${option('Oxigênio', false)}${option('Dióxido de carbono', true)}${option('Nitrogênio', false)}<div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;'>${pill('&#8635; Gerar item de novo', ...VIOLET)}${pill('Dificuldade: média', ...BLUE)}${pill('Gabarito definido', ...GREEN)}</div>`,
    ),
  },
  {
    kicker: 'Correção automática',
    title: 'As questões objetivas se corrigem sozinhas',
    body: 'Atribua pontos a cada resposta e os totais são calculados em tempo real. Quando o aluno envia, as questões de múltipla escolha, verdadeiro ou falso, preencher lacunas, associação e numéricas já estão corrigidas. Ative o retorno em tempo real para mostrar aos alunos o que acertaram durante a prova, ou segure os resultados até você liberar.',
    bullets: [{ text: 'Totais calculados em tempo real' }, { text: 'Retorno imediato, ou resultados na liberação' }],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#475467;'><span>Enviado há 2 min</span>${pill('16 / 18', ...GREEN)}</div>${row('Q1 · Múltipla escolha', pill('Correta', ...GREEN))}${row('Q2 · Verdadeiro ou falso', pill('Correta', ...GREEN))}${row('Q3 · Preencher lacunas', pill('Incorreta', ...RED))}${row('Q4 · Numérica', pill('Correta', ...GREEN))}`,
    ),
  },
  {
    kicker: 'Revisão com IA',
    title: 'A IA revisa as respostas escritas, você decide',
    body: 'Nas respostas curtas e dissertativas, a revisão com IA sugere uma nota com base na resposta modelo e nos pontos que você definiu. Confira a sugestão, ajuste se o seu julgamento for outro e libere os resultados quando estiver pronto. A parte da correção que antes esperava o fim de semana vira uma fila de revisão.',
    bullets: [
      { text: 'Avaliada com base na sua resposta modelo' },
      { text: 'A nota final é sempre uma decisão humana' },
    ],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#475467;'><span>Fila de revisão</span>${pill('7 restantes', ...AMBER)}</div>${modelAnswer('A oferta sobe quando o preço sobe porque os produtores ganham mais por unidade.')}<div style='border:1px solid #d9cbf7;background:#faf8ff;border-radius:9px;padding:9px 10px;display:flex;flex-direction:column;gap:7px;'><div style='display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;color:#101828;'><span>Arjun M.</span>${pill('IA sugere 3/4', ...VIOLET)}</div><div style='font-size:11px;color:#475467;font-style:italic;line-height:1.4;'>“Preços mais altos significam que os vendedores ganham mais dinheiro, então produzem mais.”</div>${approveBar}</div>`,
    ),
  },
  {
    kicker: 'Janela da prova',
    title: 'Aplique a prova com regras de sala de aula de verdade',
    body: 'Defina as regras antes de o link sair, para que a prova funcione como você aplicaria na sala.',
    bullets: [
      { text: 'Defina um tempo limite e uma nota de aprovação' },
      { text: 'Abra e feche a prova em um horário programado e limite o total de envios' },
      { text: 'Verifique os e-mails de quem faz a prova e bloqueie spam antes que ocupe uma vaga' },
      { text: 'Aplique a prova offline; os envios entram em fila e sincronizam quando a conexão volta' },
    ],
    mediaHtml: media(
      `${row('Tempo limite', pill('40 min', ...BLUE))}${row('Nota de aprovação', pill('60%', ...VIOLET))}${row('Abre · Fecha', pill('Sex 9h · Sex 17h', ...GRAY))}${row('Verificação de e-mail', pill('Ativada', ...GREEN))}${row('Modo offline', pill('Ativado', ...GREEN))}`,
    ),
  },
  {
    kicker: 'Direcionamento por nota',
    title: 'Direcione pela nota, automaticamente',
    body: 'Use a lógica condicional para levar cada aluno ao próximo passo certo assim que ele envia.',
    bullets: [
      { text: 'Abaixo da nota de aprovação: uma página de reforço ou um caminho para refazer' },
      { text: 'Aprovado: um certificado gerado a partir do resultado' },
      { text: 'Faixa mais alta: o próximo módulo ou o material avançado' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Depois do envio</div>${branch('Nota abaixo de 60%', 'Reforço', RED)}${branch('Nota de 60% a 89%', 'Certificado', GREEN)}${branch('Nota de 90% ou mais', 'Próximo módulo', VIOLET)}`,
    ),
  },
  {
    kicker: 'Resultados',
    title: 'Resultados onde você precisa deles',
    body: 'Veja cada resposta na aba de resultados, com resumos por campo que mostram como cada questão foi. Exporte os resultados em CSV, sincronize com o Google Sheets ou envie as notas para o seu LMS ou diário de classe pela API REST e por webhooks. Conecte o Formester a um assistente de IA pelo servidor MCP e pergunte quais itens fizeram mais alunos errarem neste semestre.',
    bullets: [
      { text: 'CSV, Google Sheets, API REST e webhooks' },
      { text: 'Servidor MCP para fazer perguntas sobre os seus resultados' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Análise por item · 28 alunos</div>${bar('Q1 · Cloroplasto', 93, '#12b76a')}${bar('Q3 · Dióxido de carbono', 71, '#6434d0')}${bar('Q7 · Reação da luz', 32, '#f04438')}<div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;'>${pill('Sheets sincronizado', ...GREEN)}${pill('Webhook enviado', ...BLUE)}${pill('CSV', ...GRAY)}</div>`,
    ),
  },
  {
    kicker: 'Privacidade',
    title: 'Dados de alunos continuam sendo dados de alunos',
    body: 'As respostas das provas não são usadas para treinar modelos de IA, exibir anúncios nem alimentar análises. O Formester declara isso no seu contrato de processamento de dados e descreve o seu tratamento de dados como em conformidade com o GDPR, o UK GDPR e o CCPA, com criptografia em trânsito e em repouso.',
    bullets: [
      { text: 'Sem treinamento com as respostas das provas' },
      { text: 'Criptografia em trânsito e em repouso' },
    ],
    mediaHtml: media(
      `${row('Usadas para treinar modelos de IA', pill('Nunca', ...GREEN))}${row('Usadas para anúncios ou análises', pill('Nunca', ...GREEN))}${row('Criptografia', pill('Em trânsito e em repouso', ...BLUE))}<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;'>${chip('GDPR')}${chip('UK GDPR')}${chip('CCPA')}</div>`,
    ),
  },
]

const useCasesTitle = [
  { text: 'A correção com IA vai além da sala de aula, ', highlight: false, color: '#475467', bold: false },
  { text: 'também', highlight: true, color: '#475467', bold: false },
]
const flow = (steps) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;text-align:left;'>${steps
    .map(([label, colors]) => pill(label, ...colors))
    .join(`<span style='font-size:11px;color:#98a2b3;'>&rarr;</span>`)}</div>`
const useCaseCards = [
  {
    tag: 'Professores',
    tagColor: 'violet',
    title: 'Use o capítulo que você acabou de ensinar',
    body: 'Gere uma prova a partir do capítulo ou dos slides, revise o rascunho e o gabarito e compartilhe o link. Os itens objetivos são corrigidos no envio, as respostas escritas chegam com notas sugeridas, e os resultados por item mostram o que reforçar na segunda-feira.',
    mockHtml: flow([
      ['Capítulo enviado', VIOLET],
      ['Prova com gabarito', BLUE],
      ['Alunos enviam', AMBER],
      ['Notas prontas', GREEN],
    ]),
  },
  {
    tag: 'Treinamento corporativo (L&D)',
    tagColor: 'blue',
    title: 'Transforme a política que ninguém lê em uma prova que se corrige sozinha',
    body: 'Envie a política de compliance ou de segurança e gere uma prova escrita a partir do próprio documento. Corrija automaticamente, defina a nota de aprovação e envie aprovado ou reprovado para o seu LMS pela API, em vez de cobrar a conclusão por e-mail.',
    mockHtml: flow([
      ['Política enviada', VIOLET],
      ['Prova de compliance', BLUE],
      ['Colaboradores enviam', AMBER],
      ['Aprovado ou reprovado no LMS', GREEN],
    ]),
  },
  {
    tag: 'Recrutadores e equipes de contratação',
    tagColor: 'amber',
    title: 'Faça a triagem de habilidades antes das entrevistas',
    body: 'Monte uma prova específica para a vaga a partir da descrição do cargo. Corrija os itens objetivos na hora, use a revisão com IA nas respostas curtas e monte a lista final em uma única tela de resultados.',
    mockHtml: flow([
      ['Descrição da vaga', VIOLET],
      ['Prova de habilidades', BLUE],
      ['Candidatos enviam', AMBER],
      ['Lista final', GREEN],
    ]),
  },
  {
    tag: 'Coaches e bootcamps',
    tagColor: 'green',
    title: 'Verifique o aprendizado toda semana, em minutos',
    body: 'Transforme as anotações da sessão da semana em um teste rápido de conceitos. Compartilhe no grupo, acompanhe as conclusões ao vivo e encontre quem errou o mesmo conceito antes da próxima sessão.',
    mockHtml: flow([
      ['Anotações coladas', VIOLET],
      ['Teste de conceitos', BLUE],
      ['Alunos enviam', AMBER],
      ['Lacunas visíveis', GREEN],
    ]),
  },
]

const howButtons = [{ link: SIGN_UP_URL, text: 'Crie uma prova grátis', type: 'Primary', showArrow: true }]
const stepCard = (inner) =>
  `<div style='margin-top:16px;background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;box-shadow:0 1px 2px rgba(16,24,40,.05);display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const howSteps = [
  {
    title: 'Adicione o material',
    description: 'Envie o capítulo, os slides, a política ou as anotações, ou escreva um prompt descrevendo a prova.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('PDF', ...VIOLET)}${pill('Slides', ...BLUE)}${pill('Anotações', ...GREEN)}${pill('Prompt', ...AMBER)}</div>`,
    ),
  },
  {
    title: 'Revise o rascunho',
    description:
      'Confira as questões, as alternativas erradas, as respostas modelo, os pontos e o gabarito. Edite o que quiser, gere de novo o que não gostar e defina o tempo limite e a nota de aprovação.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('18 questões', ...VIOLET)}${pill('Gabarito definido', ...GREEN)}${pill('40 min', ...BLUE)}${pill('Aprovação 60%', ...AMBER)}</div>`,
    ),
  },
  {
    title: 'Compartilhe a prova',
    description:
      'Envie o link ou o QR code, defina a janela da prova e deixe os alunos enviarem de qualquer dispositivo, online ou offline.',
    rawHtml: stepCard(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#101828;'><span>formester.com/f/bio-midterm</span>${pill('Aberta', ...GREEN)}</div>`,
    ),
  },
  {
    title: 'Revise e libere',
    description:
      'As notas objetivas já estão calculadas. Passe pelas notas sugeridas pela IA para as respostas escritas, ajuste onde precisar e exporte ou sincronize os resultados.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:8px;flex-wrap:wrap;'>${pill('28 corrigidas automaticamente', ...GREEN)}${pill('6 para revisar', ...AMBER)}${pill('Sheets sincronizado', ...BLUE)}</div>`,
    ),
  },
]

const compareTitle = [
  { text: 'Formester comparado a formulários, planilhas ', highlight: false, color: '#475467', bold: false },
  { text: 'e geradores de questões', highlight: true, color: '#475467', bold: false },
]
const compareRows = [
  {
    feature: 'Prova criada a partir do seu material',
    us: 'Sim, PDF, slides, documentos, prompts, URLs, vídeo',
    them: 'Não, você escreve cada item',
    them2: 'Sim',
  },
  {
    feature: 'Gabarito',
    us: 'Criado junto com os itens, editável no próprio editor',
    them: 'Mantido à mão, em separado',
    them2: 'Muitas vezes uma exportação separada',
  },
  {
    feature: 'Correção automática de objetivas',
    us: 'No envio, totais em tempo real',
    them: 'Trabalho manual ou com fórmulas',
    them2: 'Varia, muitas vezes limitada',
  },
  {
    feature: 'Correção de respostas escritas',
    us: 'A IA sugere uma nota, você aprova ou altera',
    them: 'Totalmente manual',
    them2: 'Geralmente não incluída',
  },
  {
    feature: 'Momento do retorno',
    us: 'Na hora, onde você permitir, ou na liberação',
    them: 'Dias depois',
    them2: 'Depende do seu processo',
  },
  {
    feature: 'Próximo passo por nota',
    us: 'Reforço, certificado ou próximo módulo conforme a nota',
    them: 'Manual',
    them2: 'Não incluído',
  },
  {
    feature: 'Resultados para o diário de classe ou LMS',
    us: 'Sheets, CSV, API REST, webhooks',
    them: 'Copiar e colar',
    them2: 'Só exportação',
  },
  {
    feature: 'Provas offline',
    us: 'Sim, os envios entram em fila e sincronizam',
    them: 'Alternativa em papel',
    them2: 'Raramente',
  },
  {
    feature: 'Custo para começar',
    us: 'Grátis, respostas ilimitadas',
    them: 'Grátis, mais as suas noites',
    them2: 'Muitas vezes um plano gratuito limitado',
  },
]

const startTitle = [
  { text: 'Comece pela prova ', highlight: false, color: '#475467', bold: false },
  { text: 'que você já precisa aplicar', highlight: true, color: '#475467', bold: false },
]
const startCards = [
  {
    tag: 'Professores',
    tagColor: 'violet',
    title: 'Prova bimestral a partir de um capítulo',
    body: 'Envie a leitura e receba uma prova com formatos variados e gabarito.',
  },
  {
    tag: 'L&D',
    tagColor: 'blue',
    title: 'Verificação de compliance a partir de uma política',
    body: 'Gere a partir do documento e defina a nota de aprovação.',
  },
  {
    tag: 'Contratação',
    tagColor: 'amber',
    title: 'Triagem de habilidades a partir da descrição da vaga',
    body: 'Itens objetivos mais respostas curtas revisadas pela IA.',
  },
  {
    tag: 'Coaching',
    tagColor: 'green',
    title: 'Teste semanal de conceitos a partir das anotações da sessão',
    body: 'Um quiz curto que seus alunos terminam em minutos.',
  },
  {
    tag: 'Treino',
    tagColor: 'rose',
    title: 'Prova de treino a partir das anotações de aula',
    body: 'Com explicações para os alunos refazerem.',
    link: lp('/ai-quiz-maker/'),
    linkText: 'Experimente nosso criador de quiz com IA grátis',
  },
]

const planStats = [
  { value: 'Free', label: 'geração de provas e correção automática' },
  { value: 'Ilimitadas', label: 'respostas de prova no plano Free' },
  { value: '2 a 50', label: 'gerações de IA por dia, do Free ao Business' },
  { value: 'Business', label: 'API REST para o seu diário de classe ou LMS' },
]

const faqTitle = [{ text: 'Perguntas frequentes', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'O que é uma ferramenta de correção com IA?',
    body: 'Uma ferramenta de correção com IA usa inteligência artificial para avaliar o trabalho dos alunos, como quizzes, provas e respostas escritas. No Formester, a IA também ajuda a criar a avaliação: ela monta as questões e o gabarito a partir do seu material, corrige as questões objetivas automaticamente e sugere notas para as respostas escritas, que o professor revisa.',
  },
  {
    id: 2,
    header: 'Quais tipos de questão são corrigidos automaticamente?',
    body: 'Questões de múltipla escolha, verdadeiro ou falso, preencher lacunas, associação e numéricas são corrigidas com base no gabarito assim que o aluno envia. Os totais são calculados em tempo real.',
  },
  {
    id: 3,
    header: 'Como funciona a correção com IA para respostas curtas e dissertativas?',
    body: 'Você define uma resposta modelo e os pontos do item. A revisão com IA lê cada resposta com base nessa resposta modelo e sugere uma nota. Você pode aprovar a sugestão ou alterá-la antes de liberar os resultados, então a nota final é sempre uma decisão humana.',
  },
  {
    id: 4,
    header: 'Posso editar as questões e o gabarito que a IA cria?',
    body: 'Sim. Toda prova gerada é um rascunho no editor. Reescreva questões, mude a dificuldade, troque alternativas erradas, gere itens individuais de novo e altere o gabarito direto no editor.',
  },
  {
    id: 5,
    header: 'Os alunos podem receber retorno imediato?',
    body: 'Sim, se você escolher. O retorno em tempo real pode mostrar ao aluno se a resposta está certa enquanto ele responde, e o direcionamento por nota pode levá-lo a um reforço, a um certificado ou ao próximo módulo conforme o resultado. Você também pode segurar todos os resultados até liberá-los.',
  },
  {
    id: 6,
    header: 'Como as notas chegam ao meu diário de classe ou LMS?',
    body: 'Exporte os resultados em CSV, sincronize com o Google Sheets ou envie as notas pela API REST e por webhooks, disponíveis no plano Business. Não existe etapa de copiar e colar.',
  },
  {
    id: 7,
    header: 'Uma prova pode ser aplicada sem internet?',
    body: 'Sim. Com o modo offline ativado, os alunos podem fazer a prova sem conexão. Os envios ficam em fila no dispositivo e sincronizam quando ele se reconecta.',
  },
  {
    id: 8,
    header: 'Os dados dos alunos são usados para treinar modelos de IA?',
    body: 'Não. O Formester declara no seu contrato de processamento de dados que os dados dos clientes, incluindo as respostas das provas, não são usados para análises, publicidade, marketing nem treinamento de produto.',
  },
  {
    id: 9,
    header: 'É grátis para começar?',
    body: 'Sim. O plano gratuito inclui geração de provas e correção automática com respostas ilimitadas. A geração com IA tem um limite diário que aumenta nos planos pagos, e o direcionamento avançado e o acesso à API ficam nos planos pagos, como mostra a página de preços.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Crie uma prova grátis', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Ver preços', type: 'White', showArrow: false },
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
    { property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester Correção com IA',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web, Android, iOS',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>
