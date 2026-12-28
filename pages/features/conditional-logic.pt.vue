<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      :trustText="PLAN_LINE"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals label="Usado por organizações de todo o mundo" showTrustBadges class="page-component-item" />

    <section id="why-conditional-logic" class="cl-intro page-component-item">
      <SectionHeader eyebrow="Por que usar" :title="introTitle" :description="introBody" spacing="none" />
      <p class="cl-more">
        Nunca usou regras? Leia
        <NuxtLink :to="lp('/blog/what-is-conditional-logic-how-to-use-it/')"
          >o que é lógica condicional, com exemplos (em inglês)</NuxtLink
        >. Escolhendo uma ferramenta?
        <NuxtLink :to="lp('/blog/best-form-builders-with-conditional-logic/')"
          >Compare criadores de formulário com lógica condicional (em inglês)</NuxtLink
        >
        por profundidade das regras, preço e planos gratuitos.
      </p>
    </section>

    <StickyStepsSection
      id="how-to-add-conditional-logic"
      badge="Passo a passo"
      heading="Como adicionar lógica condicional a um formulário"
      description="Toda regra tem duas partes: SE uma condição for verdadeira, ENTÃO faça algo. Você monta as duas em listas suspensas no criador de formulários."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows eyebrow="Veja funcionando" :title="rowsTitle" :rows="rows" class="page-component-item" />

    <CardGrid
      id="actions"
      eyebrow="Ações"
      :description="actionsDescription"
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="actionsTitle"
      :cards="actionCards"
      class="page-component-item"
    />

    <section id="conditions" class="cl-conditions page-component-item">
      <SectionHeader
        eyebrow="Condições e operadores"
        :title="conditionsTitle"
        description="O que você pode verificar depende do tipo de pergunta. As regras apontam para o próprio campo, não para o rótulo, então renomear uma pergunta nunca quebra uma regra."
      />
      <div class="cl-conditions__grid">
        <dl class="cl-ops">
          <div v-for="op in operators" :key="op.type" class="cl-ops__row">
            <dt>{{ op.type }}</dt>
            <dd>{{ op.ops }}</dd>
          </div>
        </dl>
        <div class="cl-combine">
          <h3>Combine e compare</h3>
          <ul>
            <li>
              A partir do plano {{ PLAN_NAME }}, uma regra pode ter várias condições. <strong>E</strong> significa que
              todas precisam ser verdadeiras. <strong>OU</strong> significa que basta uma.
            </li>
            <li>
              Use <strong>Adicionar grupo</strong> para misturar os dois, por exemplo: o plano é Business E (o país é
              Alemanha OU o país é França).
            </li>
            <li>
              Digite <strong>@</strong> para comparar uma resposta com outro campo ou com uma variável, em vez de um
              valor fixo.
            </li>
            <li>
              Os valores passados no link do formulário também podem acionar regras, por meio dos
              <NuxtLink :to="lp('/features/pre-fill-fields/')">campos preenchidos previamente (em inglês)</NuxtLink>.
            </li>
          </ul>
          <a :href="HELP_GROUPS_URL" class="cl-combine__link">Leia o guia de regras agrupadas (em inglês)</a>
        </div>
      </div>
    </section>

    <section id="ai" class="cl-ai page-component-item">
      <div class="cl-ai__card">
        <span class="cl-ai__eyebrow">Criar com IA</span>
        <h2 class="cl-ai__title">Escreva as regras com suas próprias palavras</h2>
        <p>
          Tem um formulário longo com muitas regras? Clique em <strong>Criar com IA</strong> no painel de regras e
          descreva o que deve acontecer, por exemplo mostrar os campos da empresa quando alguém escolher Business. Cada
          regra volta como uma sugestão que você aceita ou rejeita, e regras que entram em conflito são sinalizadas. As
          regras escritas pela IA estão disponíveis a partir do plano {{ PLAN_NAME }}.
        </p>
        <NuxtLink :to="lp('/build-conditional-logic-forms-with-ai/')" class="cl-ai__link">
          Veja como a IA escreve lógica condicional a partir de um prompt (em inglês)
          <span aria-hidden="true">&rarr;</span>
        </NuxtLink>
      </div>
    </section>

    <CardGrid
      id="templates"
      eyebrow="Modelos"
      :description="templatesDescription"
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <div id="compare" class="cl-compare page-component-item">
      <ComparisonTable
        eyebrow="Comparação"
        description="O Google Forms e o Microsoft Forms permitem ramificação, mas só de uma resposta para a próxima seção ou pergunta."
        colUs="Formester"
        colThem="Google Forms"
        colThem2="Microsoft Forms"
        :title="compareTitle"
        :rows="compareRows"
      />
      <p class="cl-compare-more">
        Vai continuar no Google Forms? Veja como
        <NuxtLink :to="lp('/blog/how-to-add-conditional-questions-in-google-forms/')"
          >adicionar perguntas condicionais no Google Forms (em inglês)</NuxtLink
        >. Pronto para trocar? O Formester importa um Google Forms com os saltos entre seções, veja a
        <NuxtLink :to="lp('/google-forms-alternative/')">alternativa ao Google Forms</NuxtLink>. Vem do Typeform ou do
        Jotform? Compare o Formester como
        <NuxtLink :to="lp('/typeform-alternative/')">alternativa ao Typeform</NuxtLink> ou
        <NuxtLink :to="lp('/jotform-alternative/')">alternativa ao Jotform</NuxtLink>.
      </p>
    </div>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      :badge="PLAN_LINE"
      heading="Crie um formulário que se adapta a todo mundo"
      description="Adicione uma regra, escolha o que acontece, visualize todos os caminhos e publique."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import { personalYearly } from '@/constants/plan.pt'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=pt'
const PAGE_URL = 'https://formester.com/pt/formulario-com-logica-condicional/'
const HELP_URL = 'https://help.formester.com/en/article/conditional-logic-m1mges/'
const HELP_GROUPS_URL = 'https://help.formester.com/en/article/grouped-rules-1028wc4/'
const META_TITLE = 'Formulário com lógica condicional (sem código) | Formester'
const META_DESCRIPTION =
  'Crie grátis um formulário com lógica condicional: mostre ou oculte perguntas conforme a resposta, sem código. Regras E/OU e cálculos a partir do plano Personal.'

// Plan split for form logic. Every plan runs basic rules: one condition that shows or hides questions.
// Everything else is advanced and starts on PLAN_NAME. Source: formester-app app/services/basic_rules.rb.
const PLAN_NAME = 'Personal'
// "US$ 12" -> "12"
const PLAN_PRICE = personalYearly.price.replace('US$\u00a0', '')
const PLAN_LINE = `A lógica básica é grátis. A avançada, a partir de US$\u00a0${PLAN_PRICE}/mês no plano anual`
const FREE_LOGIC = 'Mostre ou oculte perguntas com regras de uma condição, quantas você precisar.'
const ADVANCED_LOGIC =
  'Combine condições com E, OU e grupos, pule páginas, torne perguntas obrigatórias, calcule totais e mostre finais diferentes.'
const PLAN_FAQ_ANSWER = `O Formester tem lógica condicional em todos os planos. No plano Free, você mostra ou oculta perguntas conforme uma resposta, sem limite de regras, formulários ou respostas. Cada regra verifica uma condição. O plano ${PLAN_NAME}, a partir de US$\u00a0${PLAN_PRICE}/mês no plano anual, acrescenta a lógica avançada: condições E/OU e grupos, saltos entre páginas, perguntas obrigatórias, cálculos e páginas de agradecimento diferentes.`

// Hero. Mockup kept from the previous version of the page.
const heroMockupHtml =
  "\u003Cstyle>.cl-opt{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;border-radius:999px;padding:5px 11px;border:1px solid #eaecf0;color:#697586;}.cl-opt .cl-dot{width:10px;height:10px;border-radius:50%;border:2px solid #d0d5dd;flex-shrink:0;}.cl-yes{border-color:#6434d0;background:#f0ebfa;color:#101828;animation:clYes 5s infinite;}.cl-yes .cl-dot{border-color:#6434d0;border-width:3px;animation:clDotYes 5s infinite;}.cl-no{animation:clNo 5s infinite;}.cl-no .cl-dot{animation:clDotNo 5s infinite;}.cl-field{display:grid;grid-template-rows:1fr;opacity:1;animation:clField 5s ease-in-out infinite;}.cl-field>div{overflow:hidden;min-height:0;}.cl-rule{animation:clRule 5s infinite;}@keyframes clYes{0%,40%,100%{border-color:#6434d0;background:#f0ebfa;color:#101828;}52%,88%{border-color:#eaecf0;background:#fff;color:#697586;}}@keyframes clDotYes{0%,40%,100%{border-color:#6434d0;border-width:3px;}52%,88%{border-color:#d0d5dd;border-width:2px;}}@keyframes clNo{0%,40%{border-color:#eaecf0;background:#fff;color:#697586;}52%,88%{border-color:#6434d0;background:#f0ebfa;color:#101828;}100%{border-color:#eaecf0;background:#fff;color:#697586;}}@keyframes clDotNo{0%,40%{border-color:#d0d5dd;border-width:2px;}52%,88%{border-color:#6434d0;border-width:3px;}100%{border-color:#d0d5dd;border-width:2px;}}@keyframes clField{0%,40%,100%{grid-template-rows:1fr;opacity:1;}52%,88%{grid-template-rows:0fr;opacity:0;}}@keyframes clRule{0%,40%,100%{opacity:1;}52%,88%{opacity:.3;}}@media (prefers-reduced-motion:reduce){.cl-yes,.cl-no,.cl-field,.cl-rule,.cl-yes .cl-dot,.cl-no .cl-dot{animation:none !important;}}\u003C/style><div style='max-width:560px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>app.formester.com · Lógica</span></div><div style='padding:16px 16px 18px;text-align:left;'><div style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;margin-bottom:7px;'>Regra</div><div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;background:#fbfaff;border:1px solid #eee9fb;border-radius:10px;padding:11px 12px;'><span style='font-size:11px;font-weight:700;color:#472594;'>SE</span><span style='font-size:11px;font-weight:600;color:#101828;background:#fff;border:1px solid #eaecf0;border-radius:6px;padding:3px 8px;'>Cliente atual</span><span style='font-size:11px;color:#697586;'>é</span><span style='font-size:11px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:6px;padding:3px 8px;'>Sim</span><span style='color:#b9a6ec;font-weight:700;'>&#8594;</span><span style='font-size:11px;font-weight:700;color:#472594;'>MOSTRAR</span><span style='font-size:11px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:6px;padding:3px 8px;'>ID da conta</span></div><div style='height:1px;background:#f2f4f7;margin:15px 0;'></div><div style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;margin-bottom:10px;'>O que quem responde vê</div><div style='display:flex;flex-direction:column;gap:11px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:8px;'>Você já é cliente?</div><div style='display:flex;gap:8px;'><span class='cl-opt cl-yes'><span class='cl-dot'></span>Sim</span><span class='cl-opt cl-no'><span class='cl-dot'></span>Não</span></div></div><div class='cl-field'><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 13px;background:#fbfaff;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>ID da conta</div><div style='font-size:13px;color:#101828;'>FM-4827</div></div></div></div></div></div>"
const heroBadge = { text: 'Lógica condicional', tag: 'Grátis', link: '#how-to-add-conditional-logic' }
const heroTitle = [
  { text: 'Formulário com ', highlight: false, color: '#475467', bold: false },
  { text: 'lógica condicional', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Formulários que se adaptam a cada resposta. No Formester você cria um formulário com lógica condicional: mostre, oculte ou pule perguntas conforme o que as pessoas escolhem, com regras que você seleciona em listas suspensas. Sem código.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true },
  { link: 'https://youtu.be/ZDU-YOyvXEU', text: 'Ver demonstração', type: 'Secondary', showArrow: false },
]

// Section: why. Replaces the old six benefit cards, which repeated each other.
const introTitle = [
  { text: 'Pergunte só o que ', highlight: false, color: '#475467', bold: false },
  { text: 'vale para cada pessoa', highlight: true, color: '#475467', bold: false },
]
const introBody =
  'As pessoas desistem de um formulário quando passam por perguntas que não se aplicam a elas. Com regras, um cliente novo nunca vê as perguntas sobre a conta, e uma pesquisa pula as páginas que não servem. O formulário fica mais curto para cada pessoa, e as suas respostas só guardam o que importa.'

// Section: how to. Steps follow the app UI (Advanced tab > Conditional logic and rules).
// Real screenshots of the current app (demo data), stored in the CMS folder Feature-pages/conditional-logic.
const STEP_SHOTS = {
  open: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/5fe6a7a426a1c75b_conditional-logic-advanced-tab.webp',
    width: 1440,
    height: 900,
    alt: 'Aba Avançado do criador de formulários do Formester, com Lógica condicional e regras no topo da lista',
  },
  condition: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/df1ce6faf452cc79_conditional-logic-and-or-group.webp',
    width: 1440,
    height: 1308,
    alt: 'Editor de regras: se cliente atual for Sim E um grupo em que o tamanho da empresa for maior que 50 OU o departamento for Cobrança, então tornar os campos de cobrança obrigatórios',
  },
  actions: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/30e4f6257c2c6ba4_conditional-logic-rule-show-field.webp',
    width: 1440,
    height: 808,
    alt: 'Uma regra com duas ações: se cliente atual for Sim, mostrar ID da conta e torná-lo obrigatório',
  },
  publish: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/61c32ce204c26a38_conditional-logic-live-form-before-after.webp',
    width: 1440,
    height: 888,
    alt: 'Formulário publicado lado a lado: responder Não oculta ID da conta, responder Sim mostra o campo ID da conta obrigatório',
  },
}
const stepShot = (shot) =>
  shot
    ? `<img src='${shot.src}' alt='${shot.alt}' width='${shot.width}' height='${shot.height}' loading='lazy' class='cl-step-img' />`
    : ''
const howButtons = [
  { link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true },
  { link: HELP_URL, text: 'Ler o guia de configuração (em inglês)', type: 'Secondary', showArrow: false },
]
const howSteps = [
  {
    title: 'Abra Lógica condicional e regras',
    description:
      'Abra o formulário no criador, vá até a aba Avançado e clique em Lógica condicional e regras. Depois clique em Adicionar regra.',
    rawHtml: stepShot(STEP_SHOTS.open),
  },
  {
    title: 'Adicione uma condição',
    description: `Escolha uma pergunta, um operador como é igual a ou contém, e um valor. A partir do plano ${PLAN_NAME}, você pode adicionar mais condições com E ou OU, ou colocar algumas em um grupo.`,
    rawHtml: stepShot(STEP_SHOTS.condition),
  },
  {
    title: 'Escolha as ações',
    description: `Escolha quais perguntas mostrar ou ocultar quando a condição é verdadeira. A partir do plano ${PLAN_NAME}, você também pode pular para uma página, tornar uma pergunta obrigatória e mais. Uma regra pode executar várias ações.`,
    rawHtml: stepShot(STEP_SHOTS.actions),
  },
  {
    title: 'Visualize e publique',
    description:
      'Visualize o formulário e responda de maneiras diferentes para conferir todos os caminhos. Depois publique e compartilhe o link.',
    rawHtml: stepShot(STEP_SHOTS.publish),
  },
]

// Section: three visual examples.
const rowsTitle = [
  { text: 'Três formas de a lógica', highlight: false, color: '#475467', bold: false },
  { text: 'transformar um formulário', highlight: true, color: '#475467', bold: false },
]
const rows = [
  {
    kicker: 'Ramificação',
    title: 'Pule para a página certa',
    body: 'Leve quem responde além das páginas que não se aplicam a essa pessoa, e uma pesquisa longa vira uma pesquisa curta e sob medida.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;'><div style='display:flex;align-items:center;gap:8px;'><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #6434d0;background:#f0ebfa;border-radius:8px;padding:8px 12px;'>Página 1</span><span style='flex:1;height:2px;background:#6434d0;border-radius:2px;position:relative;'></span><span style='font-size:11px;color:#98a2b3;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 12px;text-decoration:line-through;'>Página 2</span><span style='flex:1;height:2px;background:#6434d0;border-radius:2px;'></span><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #6434d0;background:#f0ebfa;border-radius:8px;padding:8px 12px;'>Página 3</span></div><div style='margin-top:9px;font-size:11px;color:#472594;text-align:center;'>Página 2 pulada nesta resposta</div></div>",
  },
  {
    kicker: 'Revelar',
    title: 'Mostre perguntas de acompanhamento',
    body: 'Quando uma resposta pede mais detalhes, mostre a pergunta de acompanhamento só nesse caso, em vez de poluir o formulário para todo mundo.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:9px;'><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12px;color:#101828;display:flex;justify-content:space-between;'><span>Isso resolveu o seu problema?</span><span style='font-weight:600;color:#d92d20;'>Não</span></div><div style='display:flex;align-items:center;gap:7px;font-size:11px;color:#472594;padding-left:8px;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2'><path d='M12 5v14M5 12l7 7 7-7'/></svg>mostra</div><div style='border:1px solid #6434d0;border-radius:9px;padding:9px 11px;font-size:12px;color:#101828;box-shadow:0 0 0 4px #f0ebfa;'>O que deu errado?</div></div>",
  },
  {
    kicker: 'Mostrar e ocultar',
    title: 'Oculte o que não se aplica',
    body: 'Escolha as condições e quais campos ocultar. Quem responde vê só o que foi feito para essa pessoa.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:center;gap:9px;font-size:12px;color:#101828;'><span style='width:30px;height:18px;border-radius:999px;background:#6434d0;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span>Tamanho da empresa&nbsp;·&nbsp;<span style='color:#027a48;font-weight:600;'>exibido</span></div><div style='display:flex;align-items:center;gap:9px;font-size:12px;color:#697586;'><span style='width:30px;height:18px;border-radius:999px;background:#e4e7ec;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span>Número de IVA&nbsp;·&nbsp;oculto</div></div>",
  },
]

// Section: every action type. Source: formester-app lib/ai/rule_actions.rb (see capability-audit.md).
const actionsTitle = [
  { text: 'Tudo o que uma regra ', highlight: false, color: '#475467', bold: false },
  { text: 'pode fazer', highlight: true, color: '#475467', bold: false },
]
const actionsDescription = `Uma regra pode executar uma ação ou várias ao mesmo tempo. Mostrar e ocultar perguntas funciona em todos os planos. As outras ações são lógica avançada, a partir do plano ${PLAN_NAME}.`
const actionCards = [
  {
    tag: 'Mostrar / ocultar',
    tagColor: 'violet',
    title: 'Mostre ou oculte campos e páginas',
    body: `Mostre uma pergunta só quando ela se aplica. Títulos, imagens e campos de pagamento também podem ser mostrados ou ocultados. A partir do plano ${PLAN_NAME}, você também pode mostrar ou ocultar páginas inteiras.`,
  },
  {
    tag: 'Pular',
    tagColor: 'blue',
    title: 'Pule para uma página ou um final',
    body: 'Quando alguém clica em Avançar, leve a pessoa a uma página mais adiante ou direto para uma página de agradecimento.',
  },
  {
    tag: 'Obrigatório',
    tagColor: 'green',
    title: 'Torne uma pergunta obrigatória',
    body: 'Exija uma resposta só em alguns casos, como pedir um motivo quando alguém escolhe Outro.',
  },
  {
    tag: 'Validação',
    tagColor: 'amber',
    title: 'Mostre uma mensagem de erro personalizada',
    body: 'Barre quem responde com a sua própria mensagem enquanto uma condição for verdadeira, como quando dois e-mails não coincidem.',
  },
  {
    tag: 'Opções',
    tagColor: 'rose',
    title: 'Oculte opções de resposta',
    body: 'Retire as opções que não servem de uma lista suspensa, de uma pergunta de caixas de seleção ou de múltipla escolha, ou linhas e colunas de uma matriz.',
  },
  {
    tag: 'Finais',
    tagColor: 'violet',
    title: 'Mostre uma página de agradecimento diferente',
    body: 'Leve cada pessoa ao final que combina com as respostas dela. Cada final pode redirecionar para a própria URL, como uma página de agendamento.',
  },
  {
    tag: 'Triagem',
    tagColor: 'blue',
    title: 'Não salve a resposta',
    body: 'Leve quem não se qualifica a um final e ative Não salvar resposta, para que o envio nunca seja armazenado.',
  },
  {
    tag: 'Cálculos',
    tagColor: 'green',
    title: 'Mantenha totais e pontuações em tempo real',
    body: 'Some, subtraia, multiplique ou divida uma variável conforme as pessoas respondem, e depois mostre o resultado ou use-o como valor de pagamento.',
    link: lp('/features/calculating-fields/'),
    linkText: 'Campos de cálculo (em inglês)',
  },
  {
    tag: 'E-mails',
    tagColor: 'amber',
    title: 'Envie e-mails conforme as respostas',
    body: 'Avise a pessoa certa da equipe, ou envie à pessoa que respondeu uma resposta automática só quando as respostas dela combinam com uma regra.',
    link: lp('/features/email-notification-for-form-submission/'),
    linkText: 'Notificações por e-mail (em inglês)',
  },
]

// Section: operators by field type. Source: form-initials.json clauses (capability-audit.md).
const conditionsTitle = [
  { text: 'Condições que você pode ', highlight: false, color: '#475467', bold: false },
  { text: 'verificar', highlight: true, color: '#475467', bold: false },
]
const operators = [
  {
    type: 'Texto, e-mail, URL, endereço, data e hora',
    ops: 'é igual a, é diferente de, contém, não contém, está vazio, está preenchido',
  },
  {
    type: 'Números, cálculos, pontuação de quiz e variáveis',
    ops: 'igual a, diferente de, maior que, menor que, no mínimo, no máximo',
  },
  {
    type: 'Avaliação por estrelas e por escala',
    ops: 'igual a, diferente de, maior que, menor que, está vazio, está preenchido',
  },
  { type: 'Múltipla escolha e lista suspensa', ops: 'é igual a, é diferente de, está vazio, está preenchido' },
  { type: 'Caixas de seleção e seleção múltipla', ops: 'os mesmos, mais contém e não contém' },
  { type: 'E-mail ou telefone com verificação ativada', ops: 'está verificado' },
]

// Section: templates whose public form ships real rules (template_rules.json, all 200).
const templatesDescription = `Estes modelos já têm regras funcionando. Abra um para ver como cada regra é montada e depois adapte ao seu formulário. Todos usam lógica avançada, que funciona a partir do plano ${PLAN_NAME}. Os modelos estão em inglês.`
const templatesTitle = [
  { text: 'Modelos com ', highlight: false, color: '#475467', bold: false },
  { text: 'lógica já pronta', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'Pedidos',
    tagColor: 'violet',
    title: 'Formulário de pedido de padaria',
    body: 'Oculta os campos que não se aplicam e soma cada item a um total. Algumas regras usam OU para combinar com qualquer uma de várias respostas.',
    link: lp('/templates/bakery-product-order-form-12962/'),
    linkText: 'Abrir o formulário de pedido de padaria',
  },
  {
    tag: 'Pagamentos',
    tagColor: 'green',
    title: 'Formulário de pedido de comida online com Stripe',
    body: 'Soma cada prato em uma variável, e esse total é o que o Stripe cobra.',
    link: lp('/templates/stripe-online-food-order-form-21581/'),
    linkText: 'Abrir o formulário de pedido de comida',
  },
  {
    tag: 'Candidaturas',
    tagColor: 'blue',
    title: 'Formulário de candidatura a vaga de segurança',
    body: 'Mostra perguntas de acompanhamento conforme as respostas anteriores e pula as páginas que não se aplicam ao candidato.',
    link: lp('/templates/security-job-application-form-17394/'),
    linkText: 'Abrir a candidatura',
  },
  {
    tag: 'Pesquisas',
    tagColor: 'amber',
    title: 'Pesquisa de feedback sobre o produto',
    body: 'Pula para páginas diferentes conforme as respostas anteriores, e cada pessoa recebe uma pesquisa mais curta.',
    link: lp('/templates/product-feedback-survey-703/'),
    linkText: 'Abrir a pesquisa de feedback',
  },
  {
    tag: 'Relatórios',
    tagColor: 'rose',
    title: 'Relatório diário de obra',
    body: 'Mostra um campo extra quando ele é necessário e o torna obrigatório, para que esse detalhe não seja ignorado.',
    link: lp('/templates/construction-daily-report-template/'),
    linkText: 'Abrir o relatório diário',
  },
  {
    tag: 'Pedidos',
    tagColor: 'violet',
    title: 'Formulário de pedido de camiseta personalizável',
    body: 'Oculta os campos que não combinam com as opções escolhidas pelo cliente, usando condições OU.',
    link: lp('/templates/customizable-tshirt-order-form-12955/'),
    linkText: 'Abrir o formulário de pedido de camiseta',
  },
]

// Section: comparison.
const compareTitle = [
  { text: 'Formester vs Google Forms e ', highlight: false, color: '#475467', bold: false },
  { text: 'Microsoft Forms', highlight: true, color: '#475467', bold: false },
]
const compareRows = [
  {
    feature: 'Mostrar ou ocultar uma única pergunta',
    us: 'Sim',
    them: 'Não, só seções inteiras',
    them2: 'Só ramificando para além dela',
  },
  {
    feature: 'Para onde um salto pode ir',
    us: 'Qualquer página ou final mais adiante',
    them: 'Outra seção, ou enviar',
    them2: 'Uma pergunta mais adiante, ou o fim',
  },
  {
    feature: 'Perguntas que podem acionar a lógica',
    us: 'Texto, número, escolha, avaliação, data e mais',
    them: 'Só múltipla escolha e lista suspensa',
    them2: 'Uma ramificação por opção de resposta',
  },
  { feature: 'Combinar condições com E / OU', us: 'Sim, com grupos aninhados', them: 'Não', them2: 'Não' },
  {
    feature: 'Totais e preços em tempo real',
    us: 'Campo de cálculo e variáveis',
    them: 'Só pontuação de quiz',
    them2: 'Só pontuação de quiz',
  },
  {
    feature: 'Final diferente por resposta',
    us: 'Sim, e cada um pode redirecionar',
    them: 'Uma única mensagem de confirmação',
    them2: 'Uma única mensagem de agradecimento',
  },
]

const testimonialsHeading = [
  {
    text: 'Equipes criam formulários mais inteligentes com o Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const testimonials = [
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Estou migrando meus formulários do Paperform, que usei por mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
    createdAt: '2024-06-18T03:47:14.605Z',
    updatedAt: '2025-01-22T02:57:30.159Z',
    publishedAt: '2024-06-18T03:47:18.889Z',
    companyLogo: {
      id: 227,
      imageAlt: 'Dr. Michele Ross',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1685,
        name: 'dr._michelelogo.webp',
        alternativeText: null,
        caption: null,
        width: 300,
        height: 59,
        formats: {
          thumbnail: {
            ext: '.webp',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_dr_michelelogo_2269ae2211.webp',
            hash: 'thumbnail_dr_michelelogo_2269ae2211',
            mime: 'image/webp',
            name: 'thumbnail_dr._michelelogo.webp',
            path: null,
            size: 5.58,
            width: 245,
            height: 48,
          },
        },
        hash: 'dr_michelelogo_2269ae2211',
        ext: '.webp',
        mime: 'image/webp',
        size: 5.87,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/dr_michelelogo_2269ae2211.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.944Z',
        updatedAt: '2024-08-01T14:38:23.944Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'wato-coding-hub-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'wato-coding-hub-logo',
        caption: 'wato-coding-hub-logo',
        width: 80,
        height: 81,
        formats: null,
        hash: 'wato_coding_hub_e054f0ea9d',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.88,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/wato_coding_hub_e054f0ea9d.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.738Z',
        updatedAt: '2024-12-01T07:49:13.371Z',
      },
    },
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamadas de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'photo-of-vue-conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'photo-of-vue-conference',
        caption: 'photo-of-vue-conference',
        width: 80,
        height: 80,
        formats: null,
        hash: 'vueconf_1bc3dc0827',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.07,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vueconf_1bc3dc0827.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.731Z',
        updatedAt: '2024-12-01T07:47:11.024Z',
      },
    },
  },
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Procurei por muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software e achei muitos deles difíceis de usar e demorados para aprender. Mas o Formester foi superfácil de configurar, e a usabilidade é perfeita! Recomendo muito!',
    createdAt: '2024-06-18T03:52:39.354Z',
    updatedAt: '2025-01-22T02:57:47.756Z',
    publishedAt: '2024-06-18T03:52:43.800Z',
    companyLogo: {
      id: 226,
      imageAlt: 'suggesterfy-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1683,
        name: 'suggesterfy_logo.webp',
        alternativeText: 'suggesterfy-logo',
        caption: 'suggesterfy-logo',
        width: 100,
        height: 50,
        formats: null,
        hash: 'suggesterfy_logo_d1d7f996b9',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.91,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/suggesterfy_logo_d1d7f996b9.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.921Z',
        updatedAt: '2024-12-01T07:49:52.459Z',
      },
    },
  },
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'O Formester é uma das melhores ferramentas de pesquisa subestimadas que existem… É extremamente personalizável… O suporte deles é ótimo… Recomendo de verdade a quem procura uma alternativa aos criadores de formulários de sempre.',
    createdAt: '2025-06-29T23:30:04.374Z',
    updatedAt: '2025-10-31T04:00:30.746Z',
    publishedAt: '2025-06-29T23:30:06.260Z',
    companyLogo: {
      id: 3648,
      imageAlt: 'eastview-logo-header',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4097,
        name: 'eastview-logo-header-300x120 1.png',
        alternativeText: 'eastview-logo-header',
        caption: 'eastview-logo-header',
        width: 200,
        height: 80,
        formats: null,
        hash: 'eastview_logo_header_300x120_1_d9c231e93b',
        ext: '.png',
        mime: 'image/png',
        size: 3.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/eastview_logo_header_300x120_1_d9c231e93b.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.854Z',
        updatedAt: '2025-10-31T04:00:11.854Z',
      },
    },
  },
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'Uso o Formester para criar meus formulários e fiquei muito impressionado. A plataforma é cheia de recursos… O que realmente os diferencia é o atendimento excepcional (respostas geralmente em até 10 minutos). O preço também é muito razoável… Super recomendo!',
    createdAt: '2025-06-29T23:29:19.225Z',
    updatedAt: '2025-10-31T04:00:58.697Z',
    publishedAt: '2025-06-29T23:29:21.134Z',
    companyLogo: {
      id: 3649,
      imageAlt: 'brightpath-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4094,
        name: 'brightpath-logo.png',
        alternativeText: 'brightpath-logo',
        caption: 'brightpath-logo',
        width: 200,
        height: 49,
        formats: null,
        hash: 'brightpath_logo_6ef0922a60',
        ext: '.png',
        mime: 'image/png',
        size: 2.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/brightpath_logo_6ef0922a60.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.712Z',
        updatedAt: '2025-10-31T04:00:11.712Z',
      },
    },
  },
]

const faqTitle = [
  { text: 'Perguntas frequentes sobre lógica condicional', highlight: false, color: '#475467', bold: false },
]
// Visible FAQ and FAQPage JSON-LD are both built from this array.
const faqList = [
  {
    id: 1,
    header: 'O que é um formulário com lógica condicional?',
    body: 'É um formulário que muda conforme as respostas das pessoas. Ele mostra, oculta ou pula perguntas, e cada pessoa vê só o que se aplica a ela.',
  },
  {
    id: 2,
    header: 'Como criar um formulário com lógica condicional?',
    body: 'Abra o formulário no criador do Formester, vá até a aba Avançado e clique em “Lógica condicional e regras”. Adicione uma regra, defina a condição (pergunta, operador e valor), escolha uma ou mais ações, depois visualize e publique.',
  },
  {
    id: 3,
    header: 'O que a lógica condicional faz no Formester?',
    body: `Em todos os planos do Formester, a lógica condicional pode mostrar ou ocultar perguntas. A partir do plano ${PLAN_NAME}, ela também pode mostrar ou ocultar páginas, pular para uma página ou um final mais adiante, tornar uma pergunta obrigatória, mostrar uma mensagem de erro personalizada, ocultar opções de resposta, levar as pessoas a uma página de agradecimento diferente, filtrar respostas sem salvá-las, manter totais em tempo real e enviar e-mails conforme as respostas.`,
  },
  {
    id: 4,
    header: 'Posso combinar várias condições com E e OU?',
    body: `Sim, a partir do plano ${PLAN_NAME}. Escolha E quando todas as condições precisam ser verdadeiras, ou OU quando basta uma. Use grupos para misturar os dois em uma regra. No plano Free, cada regra verifica uma condição. Em todos os planos, você pode comparar uma resposta com outro campo em vez de um valor fixo.`,
  },
  {
    id: 5,
    header: 'Posso redirecionar as pessoas conforme as respostas?',
    body: `Sim, a partir do plano ${PLAN_NAME}. Use uma regra para levar cada pessoa a uma página de agradecimento diferente e configure esse final para redirecionar a uma URL, como uma página de agendamento ou de preços.`,
  },
  {
    id: 6,
    header: 'Campos ocultados pela lógica ainda coletam dados?',
    body: 'Não. As respostas de perguntas ocultadas pelas suas regras são apagadas antes do envio, então nunca chegam às suas respostas, e-mails ou PDFs. Um campo que você marca como Oculto para passar valores no link do formulário é diferente: ele coleta dados e pode acionar as suas regras.',
  },
  {
    id: 7,
    header: 'Renomear uma pergunta quebra as minhas regras?',
    body: 'Não. As regras apontam para a própria pergunta, não para o rótulo, então você pode renomear ou reescrever as perguntas à vontade.',
  },
  {
    id: 8,
    header: 'Qual criador de formulários grátis tem lógica condicional?',
    body: PLAN_FAQ_ANSWER,
  },
  {
    id: 9,
    header: 'O Google Forms tem lógica condicional?',
    body: 'Em parte. O Google Forms pode levar as pessoas a outra seção conforme a resposta, mas só a partir de perguntas de múltipla escolha e lista suspensa. Ele não mostra nem oculta uma única pergunta e não combina condições.',
  },
  {
    id: 10,
    header: 'O Microsoft Forms tem lógica condicional?',
    body: 'Sim, como ramificação. Para cada opção de resposta você escolhe qual pergunta vem a seguir, ou o fim do formulário. As ramificações só podem ir para uma pergunta mais adiante.',
  },
  {
    id: 11,
    header: 'Funciona em formulários de pagamento?',
    body: 'Sim. Oculte os campos de pagamento que não se aplicam e o primeiro que ficar visível faz a cobrança. Um campo de cálculo ou uma variável pode definir o total.',
  },
  {
    id: 12,
    header: 'Preciso programar alguma coisa?',
    body: `Não. Você escolhe condições e ações em listas suspensas. A partir do plano ${PLAN_NAME}, você também pode descrever a regra com suas palavras e deixar a IA montá-la.`,
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Comece grátis', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Ver preços', type: 'White', showArrow: false },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Formester' },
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
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
      { '@type': 'ListItem', position: 2, name: 'Recursos', item: 'https://formester.com/pt/recursos/' },
      { '@type': 'ListItem', position: 3, name: 'Lógica condicional', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester',
    inLanguage: 'pt',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: [
      { '@type': 'Offer', name: 'Plano Free', price: '0', priceCurrency: 'USD', description: FREE_LOGIC },
      {
        '@type': 'Offer',
        name: `Plano ${PLAN_NAME}`,
        price: PLAN_PRICE,
        priceCurrency: 'USD',
        description: ADVANCED_LOGIC,
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'pt',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style src="../../assets/css/pages/conditional-logic.global.css"></style>

<style scoped src="../../assets/css/pages/conditional-logic.css"></style>
