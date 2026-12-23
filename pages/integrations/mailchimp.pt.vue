<template>
  <div>
    <HeroV2
      :description="heroDescription"
      trustText="✓ OAuth nativo · ✓ Mapeamento de campos do público · ✓ Double opt-in"
      blobColorA="#fff7d6"
      blobColorB="#f5eeff"
      blobColorC="#fff1dc"
      :mockupHtml="heroMockupHtml"
      layout="split"
      :title="heroTitle"
      :buttons="heroButtons"
      :badge="heroBadge"
      :tabCardContent="[]"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Mais de ${TEAM_COUNT} equipes no mundo todo confiam no Formester`"
      :showTrustBadges="false"
      :title="[]"
      :logos="[]"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Por que conectar"
      description="Transforme cada resposta em um contato do Mailchimp pronto para suas campanhas, sem exportar nem copiar e colar."
      columns="2"
      :title="benefitsTitle"
      :cards="benefitCards"
      class="page-component-item"
    />

    <StickyStepsSection
      id="setup"
      badge="Como funciona"
      heading="Conecte um formulário ao Mailchimp em 3 passos"
      description="Escolha um público, mapeie os campos e comece a aumentar sua lista de e-mails."
      background="#f9fafb"
      :steps="setupSteps"
      :buttons="[]"
      class="page-component-item"
    />

    <CardGrid
      id="use-cases"
      columns="2"
      :title="useCaseTitle"
      description="A mesma configuração funciona em qualquer formulário que peça um endereço de e-mail."
      :cards="useCaseCards"
      class="page-component-item"
    />

    <section id="alternatives" class="mc-section page-component-item">
      <div class="mc-inner">
        <SectionHeader
          title="Procurando uma alternativa ao Typeform, Google Forms ou Formsite com Mailchimp?"
          description="Você tem uma ferramenta de formulários e um público no Mailchimp. Veja como a conexão com o Mailchimp muda de uma ferramenta para outra."
        />
        <div class="mc-scroll" style="--swipe-hint: 'Deslize para o lado para ver todas as colunas →'">
          <table class="mc-table">
            <thead>
              <tr>
                <th></th>
                <th class="mc-us">Formester</th>
                <th>Typeform</th>
                <th>Google Forms</th>
                <th>Formsite</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in comparisonRows" :key="row.feature">
                <th scope="row">{{ row.feature }}</th>
                <td class="mc-us">{{ row.formester }}</td>
                <td>{{ row.typeform }}</td>
                <td>{{ row.googleForms }}</td>
                <td>{{ row.formsite }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mc-note">
          As informações sobre os concorrentes vêm das páginas de ajuda públicas de cada ferramenta (em inglês) e podem
          mudar:
          <a href="https://mailchimp.com/help/connect-disconnect-typeform/" target="_blank" rel="noopener">Typeform</a>,
          <a
            href="https://support.formsite.com/hc/en-us/articles/47127190418579-Mailchimp"
            target="_blank"
            rel="noopener"
            >Formsite</a
          >. O Google Forms não tem uma opção própria para o Mailchimp, então o resultado depende da ferramenta que você
          adicionar. Para ver o passo a passo com o Typeform, leia
          <a :href="lp('/blog/typeform-mailchimp-integration/')">como conectar o Typeform ao Mailchimp (em inglês)</a>.
        </p>
      </div>
    </section>

    <section id="google-forms" class="mc-section mc-section--alt page-component-item">
      <div class="mc-inner mc-inner--narrow">
        <SectionHeader title="Do Google Forms para o Mailchimp" />
        <p class="mc-text">
          O Google Forms não tem configuração para o Mailchimp. Para levar as respostas a um público, você vincula o
          formulário a uma planilha do Google Sheets e conecta essa planilha ao Mailchimp com o Zapier, um Apps Script
          ou um complemento. É mais uma ferramenta para configurar e mais uma coisa que pode parar de funcionar.
        </p>
        <p class="mc-text">
          Se você cria o formulário no Formester, conecta o Mailchimp na aba Automatizar do formulário. Cada resposta
          adiciona ou atualiza um contato no seu público, com mapeamento de campos, tags e double opt-in, se você
          quiser.
        </p>
        <div class="mc-actions">
          <FButton variant="secondary" size="lg" :href="lp('/blog/google-forms-to-mailchimp/')">
            Ler o guia do Google Forms para o Mailchimp (em inglês)
          </FButton>
        </div>
      </div>
    </section>

    <TestimonialsV2
      version="feature"
      :heading="testimonialHeading"
      :testimonials="testimonials"
      note="Os depoimentos foram traduzidos do inglês."
      class="page-component-item"
    />

    <IntegrationsGrid
      title="Conheça mais integrações"
      :integrations="relatedIntegrations"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqs" class="page-component-item" />

    <CtaDark
      badge="Grátis para começar"
      heading="Aumente seu público no Mailchimp com cada formulário"
      description="Conecte uma vez e deixe os novos envios se organizarem sozinhos no Mailchimp."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const pageTitle = 'Integração Mailchimp: conecte seus formulários | Formester'
const pageDescription =
  'Envie respostas de formulários ao Mailchimp. OAuth nativo, mapeamento de campos, tags e double opt-in. Mais simples que Typeform e complementos do Google Forms.'
const pageUrl = 'https://formester.com/pt/integracao-mailchimp/'

const heroDescription =
  'A integração Mailchimp nativa do Formester adiciona ou atualiza contatos do seu público a cada envio de formulário. Mapeie campos, aplique tags e escolha entre inscrição imediata ou double opt-in. Sem Zapier e sem código.'

const heroMockupHtml = `
  <div class="raw-html-embed">
    <style>
      .mcw{font-family:Inter,ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px}
      .mcw *{box-sizing:border-box}
      .mcw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px}
      .mcw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06)}
      .mcw__logo img{width:31px;height:31px;object-fit:contain}
      .mcw__flow{display:flex;gap:5px}
      .mcw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:mcwdot 1.6s linear infinite}
      .mcw__dot:nth-child(2){animation-delay:.2s}.mcw__dot:nth-child(3){animation-delay:.4s}
      @keyframes mcwdot{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}}
      .mcw__window{overflow:hidden;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12)}
      .mcw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0}
      .mcw__control{width:10px;height:10px;border-radius:50%}.mcw__title{margin-left:8px;font-size:11px;color:#697586}
      .mcw__body{padding:14px}.mcw__person{display:flex;align-items:center;gap:10px;margin-bottom:11px}
      .mcw__avatar{display:inline-flex;width:36px;height:36px;align-items:center;justify-content:center;border-radius:50%;background:#ffe01b;color:#241c15;font-size:12px;font-weight:800}
      .mcw__name,.mcw__email{display:block}.mcw__name{font-size:12px;font-weight:700;color:#101828}.mcw__email{font-size:10px;color:#697586}
      .mcw__status{margin-left:auto;border-radius:999px;padding:4px 9px;background:#ecfdf3;color:#027a48;font-size:9.5px;font-weight:700}
      .mcw__details{overflow:hidden;border:1px solid #eaecf0;border-radius:9px}
      .mcw__row{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;border-bottom:1px solid #f2f4f7;font-size:11px}.mcw__row:last-child{border-bottom:0}
      .mcw__label{color:#697586}.mcw__value{color:#101828;font-weight:600;text-align:right}.mcw__tag{border-radius:999px;padding:3px 8px;background:#fff7d6;color:#6f5700;font-size:9.5px}
      .mcw__toast{position:absolute;right:-30px;bottom:-54px;display:flex;align-items:center;gap:9px;padding:9px 13px;border:1px solid #eaecf0;border-radius:12px;background:#fff;box-shadow:0 8px 24px rgba(15,14,26,.14);color:#101828;font-size:12px;font-weight:600;animation:mcwnew 5s ease-in-out infinite}
      .mcw__tick{display:inline-flex;width:22px;height:22px;align-items:center;justify-content:center;border-radius:7px;background:#11c15b;color:#fff;font-size:14px}.mcw__toast small{display:block;color:#697586;font-size:10px;font-weight:500}
      @keyframes mcwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}}
      @media(max-width:600px){.mcw__toast{right:-4px;bottom:-56px}}
    </style>
    <div class="mcw">
      <div class="mcw__pair">
        <span class="mcw__logo"><img src="/formester-icon.svg" alt="Formester"></span>
        <span class="mcw__flow"><span class="mcw__dot"></span><span class="mcw__dot"></span><span class="mcw__dot"></span></span>
        <span class="mcw__logo"><img src="/integrations/mailchimp.svg" alt="Mailchimp"></span>
      </div>
      <div class="mcw__window">
        <div class="mcw__bar">
          <span class="mcw__control" style="background:#ff6058"></span><span class="mcw__control" style="background:#ffbd2e"></span><span class="mcw__control" style="background:#27c93f"></span>
          <span class="mcw__title">Público da newsletter · Mailchimp</span>
        </div>
        <div class="mcw__body">
          <div class="mcw__person">
            <span class="mcw__avatar">JK</span>
            <span><span class="mcw__name">Jonas Keller</span><span class="mcw__email">jonas@verge.dev</span></span>
            <span class="mcw__status">Inscrito</span>
          </div>
          <div class="mcw__details">
            <div class="mcw__row"><span class="mcw__label">Nome</span><span class="mcw__value">Jonas</span></div>
            <div class="mcw__row"><span class="mcw__label">Empresa</span><span class="mcw__value">Verge</span></div>
            <div class="mcw__row"><span class="mcw__label">Tags</span><span class="mcw__value mcw__tag">Novidades do produto</span></div>
          </div>
        </div>
      </div>
      <div class="mcw__toast"><span class="mcw__tick">✓</span><span>Contato sincronizado<small>agora mesmo · Público da newsletter</small></span></div>
    </div>
  </div>`

const heroTitle = [
  { id: 6101, text: 'Conecte seus formulários ao ', highlight: false, color: '#475467', bold: false },
  { id: 6102, text: 'Mailchimp', highlight: true, color: '#475467', bold: false },
]

const heroButtons = [
  {
    id: 2101,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Conectar o Mailchimp',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 2102,
    link: 'https://help.formester.com/en/article/mailchimp-integration-bpwmss/',
    text: 'Ler o guia de configuração (em inglês)',
    type: 'Secondary',
    showArrow: false,
  },
]

const heroBadge = { id: 241, text: 'Mailchimp', tag: 'Integrações', link: lp('/integrations/') }

const benefitsTitle = [
  { id: 6104, text: 'Monte uma lista ', highlight: false, color: '#475467', bold: false },
  { id: 6105, text: 'pronta para receber e-mails', highlight: true, color: '#475467', bold: false },
]

const benefitCards = [
  {
    id: 1101,
    tag: 'Crescimento do público',
    tagColor: 'violet',
    title: 'Adicione ou atualize contatos',
    body: 'Cada envio cria um novo contato no Mailchimp ou atualiza o contato com o mesmo e-mail, e seu público continua organizado.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1102,
    tag: 'Personalização',
    tagColor: 'blue',
    title: 'Mapeie os campos do público',
    body: 'Envie nomes, telefones, empresas e outras respostas para os campos do Mailchimp que suas campanhas usam.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1103,
    tag: 'Segmentação',
    tagColor: 'green',
    title: 'Aplique tags do Mailchimp',
    body: 'Escolha uma ou mais tags na configuração, e cada contato sincronizado fica pronto para o segmento e a campanha certos.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1104,
    tag: 'Consentimento',
    tagColor: 'amber',
    title: 'Escolha o fluxo de opt-in',
    body: 'Inscreva os contatos na hora ou envie o e-mail de double opt-in do Mailchimp antes de eles entrarem no seu público.',
    mockHtml: null,
    icon: null,
  },
]

const setupSteps = [
  {
    id: 501,
    title: 'Adicione o Mailchimp e conecte sua conta',
    description:
      'Abra seu formulário, vá em Automatizar → Integrações → Mailchimp e entre com segurança pelo OAuth do Mailchimp.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Resposta automática</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Integrações</span><span>Webhooks</span></div><div style='overflow:hidden;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/mailchimp.svg' alt='' style='width:22px;height:22px;object-fit:contain;'><span style='font-size:12.5px;font-weight:700;color:#101828;'>Mailchimp</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Adicione ou atualize contatos no público do Mailchimp a partir dos envios de formulário.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Adicionar integração</span></div></div></div></div>",
    image: null,
  },
  {
    id: 502,
    title: 'Escolha um público e mapeie os campos',
    description:
      'Selecione seu público do Mailchimp e a pergunta de e-mail, depois mapeie os campos opcionais do público e escolha as tags que serão aplicadas.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Público do Mailchimp</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;'>Público da newsletter<span style='color:#697586;'>⌄</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:9px 0 4px;'>Mapeamento de campos</div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>FNAME</span><span style='color:#9777e0;'>←</span><span style='color:#475467;'>Nome</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>PHONE</span><span style='color:#9777e0;'>←</span><span style='color:#475467;'>Número de telefone</span></div><div style='margin-top:9px;font-size:10.5px;color:#475467;'>Tag <span style='display:inline-flex;margin-left:5px;border-radius:999px;padding:3px 8px;background:#fff7d6;color:#6f5700;font-weight:700;'>Novidades do produto</span></div></div></div>",
    image: null,
  },
  {
    id: 503,
    title: 'Escolha o opt-in, salve e teste',
    description:
      'Use a inscrição imediata ou o double opt-in, sincronize os envios existentes se quiser e envie uma resposta de teste.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Status da inscrição</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#101828;margin-bottom:6px;'><span style='width:12px;height:12px;border-radius:50%;border:4px solid #6434d0;box-sizing:border-box;'></span>Double opt-in</div><div style='display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#475467;margin:10px 0;'>Sincronizar envios existentes<span style='width:26px;height:15px;border-radius:999px;background:#6434d0;position:relative;display:inline-block;'><span style='position:absolute;top:2px;right:2px;width:11px;height:11px;border-radius:50%;background:#fff;'></span></span></div><div style='display:flex;align-items:center;gap:6px;margin-top:11px;font-size:10.5px;font-weight:700;color:#027a48;'><span style='display:inline-flex;width:18px;height:18px;align-items:center;justify-content:center;border-radius:6px;background:#ecfdf3;'>✓</span>Contato sincronizado com o Mailchimp</div></div></div>",
    image: null,
  },
]

const useCaseTitle = [
  { id: 6109, text: 'Formulário Mailchimp:', highlight: false, color: '#475467', bold: false },
  { id: 6110, text: 'usos mais comuns', highlight: true, color: '#475467', bold: false },
]

const useCaseCards = [
  {
    id: 1105,
    tag: 'Newsletter',
    tagColor: 'violet',
    title: 'Inscrição na newsletter',
    body: 'Compartilhe um formulário de inscrição curto por link ou incorpore-o no seu site. Cada inscrição entra no seu público, e o double opt-in envia o e-mail de confirmação, se você quiser.',
  },
  {
    id: 1106,
    tag: 'Isca digital',
    tagColor: 'blue',
    title: 'Download de material rico',
    body: 'Peça o e-mail antes de a pessoa baixar um guia ou checklist. Adicione uma tag como Ebook para enviar os próximos e-mails só a esses leitores.',
  },
  {
    id: 1107,
    tag: 'Eventos',
    tagColor: 'green',
    title: 'Inscrição em eventos',
    body: 'Peça nome, e-mail e empresa em um formulário de inscrição. Mapeie esses dados para os campos do público e marque cada contato com o nome do evento para enviar lembretes e e-mails de acompanhamento.',
  },
  {
    id: 1108,
    tag: 'Formulário de contato',
    tagColor: 'amber',
    title: 'Do formulário de contato para o público',
    body: 'Leve também para o Mailchimp quem escreve para você. Use uma tag de contato para diferenciar essas pessoas dos assinantes da newsletter e deixe claro no formulário que elas vão receber e-mails.',
  },
]

const comparisonRows = [
  {
    feature: 'Conexão nativa com o Mailchimp',
    formester: 'Sim',
    typeform: 'Sim',
    googleForms: 'Não, precisa do Zapier, Apps Script ou um complemento',
    formsite: 'Sim (plano Professional)',
  },
  {
    feature: 'Como você conecta',
    formester: 'Login com OAuth do Mailchimp',
    typeform: 'Tela de autorização do Mailchimp',
    googleForms: 'Depende da ferramenta que você adicionar',
    formsite: 'Chave de API do Mailchimp',
  },
  {
    feature: 'Mapeamento de campos',
    formester: 'Sim',
    typeform: 'Sim',
    googleForms: 'Na ferramenta que você adicionar',
    formsite: 'Sim',
  },
  {
    feature: 'Tags',
    formester: 'Sim, uma ou mais tags por integração',
    typeform: 'Sim, uma tag para todos ou tags conforme as respostas de múltipla escolha',
    googleForms: 'Na ferramenta que você adicionar',
    formsite: 'Não consta na documentação',
  },
  {
    feature: 'Double opt-in',
    formester: 'Sim, você escolhe em cada integração',
    typeform: 'Não consta na documentação',
    googleForms: 'Na ferramenta que você adicionar',
    formsite: 'Segue a configuração do seu público',
  },
  {
    feature: 'Precisa do Zapier?',
    formester: 'Não',
    typeform: 'Não',
    googleForms: 'Em geral sim, ou de um script',
    formsite: 'Não',
  },
]

const testimonialHeading = [
  { id: 6106, text: 'Formulários em que as equipes ', highlight: false },
  { id: 6107, text: 'confiam para crescer', highlight: true },
]

const testimonials = [
  {
    name: 'Bency M Kurian',
    position: 'Trustpilot',
    comment:
      'A função de arrastar e soltar e os modelos prontos do Formester tornam a criação de formulários extremamente rápida e fácil. As amplas opções de personalização permitem adaptar os formulários às suas necessidades e à sua marca. A lógica condicional, o upload de arquivos e as integrações com ferramentas populares como Mailchimp e Zapier também deixam o Formester extremamente versátil.\n\nO suporte excepcional também me impressionou. A equipe foi rápida, experiente e simpática ao responder às minhas perguntas. Desde que comecei a usar o Formester, em dezembro de 2023, os desenvolvedores adicionaram a função de quiz e a opção de colocar vários campos na mesma linha.',
  },
  {
    name: 'Deanna Bugalski',
    position: 'Founder and CEO, Suggesterfy',
    comment:
      'Procurei por muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software e achei muitos deles difíceis de usar e demorados de aprender. Mas o Formester foi superfácil de configurar, e a usabilidade é perfeita! Recomendo muito!',
  },
  {
    name: 'Karthik B.',
    position: 'G2 · Social Media Manager · B2C, SaaS, EdTech',
    comment:
      'O Formester oferece muitos recursos, e meu desenvolvedor adora usá-lo para integrar com várias páginas de marketing. É rápido e fácil criar arrastando e soltando. Pude remover a marca, diferente do Typeform, que mostra a marca até nos planos pagos. O suporte deles é excelente.',
  },
]

const relatedIntegrations = [
  {
    id: 607,
    name: 'Pipedrive',
    description: 'Envie as respostas para o Pipedrive como pessoas e negócios vinculados.',
    link: lp('/integrations/pipedrive/'),
  },
  {
    id: 601,
    name: 'HubSpot CRM',
    description: 'Envie novos leads dos formulários para o HubSpot CRM na hora.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 602,
    name: 'Google Sheets',
    description: 'Sincronize cada envio de formulário com o Google Sheets em tempo real.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 603,
    name: 'Slack',
    description: 'Receba avisos instantâneos no Slack quando um formulário for enviado.',
    link: lp('/integrations/slack/'),
  },
  {
    id: 604,
    name: 'Zapier',
    description: 'Conecte seus formulários a mais de 8.000 apps com o Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 606,
    name: 'Webhook',
    description: 'Envie os dados do formulário para qualquer ferramenta na hora com webhooks.',
    link: lp('/integrations/webhook/'),
  },
]

const faqTitle = [
  {
    id: 6108,
    text: 'Perguntas frequentes sobre a integração Mailchimp',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const faqs = [
  {
    id: 4101,
    header: 'O que é uma integração de formulário com o Mailchimp?',
    body: 'É a conexão entre um criador de formulários e um público do Mailchimp. Com o Formester, cada envio pode adicionar um novo contato ou atualizar um existente, mapear respostas para os campos do público, aplicar tags e iniciar automaticamente uma inscrição imediata ou um fluxo de double opt-in.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4102,
    header: 'Como conecto um formulário ao Mailchimp?',
    body: 'Abra seu formulário no Formester, vá em Automatizar → Integrações → Mailchimp, conecte sua conta do Mailchimp, escolha um público e o campo de e-mail, mapeie os campos opcionais, adicione tags, selecione o modo de opt-in e salve.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4103,
    header: 'O Mailchimp cria formulários?',
    body: 'O Mailchimp inclui formulários de inscrição básicos. O Formester oferece um criador de formulários completo para formulários de contato, de leads, pesquisas, quizzes e formulários de várias etapas, e envia os dados de contato para o seu público do Mailchimp automaticamente.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4104,
    header: 'Posso mapear campos personalizados do formulário para o Mailchimp?',
    body: 'Sim. Escolha a pergunta do formulário que recebe o e-mail do contato e depois mapeie respostas compatíveis, como nome, telefone, empresa, aniversário e endereço, para os campos do seu público do Mailchimp.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4105,
    header: 'Posso adicionar tags aos contatos do Mailchimp?',
    body: 'Sim. Selecione uma ou mais tags que já existem no Mailchimp durante a configuração. O Formester aplica essas tags a cada contato sincronizado por aquela integração, e os assinantes já chegam prontos para segmentação e campanhas.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4106,
    header: 'A integração tem suporte a double opt-in?',
    body: 'Sim. Escolha o double opt-in para o Mailchimp enviar um e-mail de confirmação antes de inscrever o contato, ou a inscrição imediata quando ela combinar com o seu fluxo de consentimento.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4107,
    header: 'Os contatos que já existem no Mailchimp serão duplicados?',
    body: 'Não. O Formester usa o e-mail enviado para adicionar ou atualizar o contato no público do Mailchimp. Um contato existente é atualizado, e quem já cancelou a inscrição não é reinscrito sem saber.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4108,
    header: 'Posso sincronizar envios de formulário existentes com o Mailchimp?',
    body: 'Sim. Ative Sincronizar envios existentes ao configurar a integração ou use Sincronizar agora mais tarde. Uma sincronização manual pode incluir até os 10.000 envios elegíveis mais recentes.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4109,
    header: 'Como conecto o Typeform ou o Google Forms ao Mailchimp?',
    body: 'O Typeform tem uma conexão nativa com o Mailchimp: abra a aba Connect, escolha Mailchimp, autorize sua conta, selecione um público e mapeie as perguntas para os campos do público. O Google Forms não tem opção para o Mailchimp, então você conecta a planilha do Google Sheets vinculada a ele com o Zapier, um Apps Script ou um complemento. Se você criar o formulário no Formester, vá em Automatizar → Integrações → Mailchimp e conecte com OAuth.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4110,
    header: 'Formester ou Typeform para usar com o Mailchimp?',
    body: 'Os dois se conectam ao Mailchimp sem o Zapier, mapeiam respostas para os campos do público e aceitam tags. No Formester, você seleciona uma ou mais tags que se aplicam a todos os contatos, escolhe entre inscrição imediata e double opt-in e pode sincronizar envios existentes. O Typeform também pode marcar contatos com tags conforme as respostas de múltipla escolha, e a página de ajuda dele sobre o Mailchimp não descreve uma configuração de double opt-in.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4111,
    header: 'Posso usar o Mailchimp com um formulário de contato?',
    body: 'Sim. Crie um formulário de contato com uma pergunta de e-mail, conecte o Mailchimp nas integrações do formulário e mapeie o e-mail e o nome para o seu público. Marque esses contatos com tags para diferenciá-los dos assinantes da newsletter e avise no formulário que eles vão receber e-mails.',
    body_markdown: '',
    list: [],
  },
]

const ctaButtons = [
  {
    id: 2103,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  { id: 2104, link: lp('/pricing/'), text: 'Ver preços', type: 'White', showArrow: false },
]

useLocalizedHead()
useHead({
  title: pageTitle,
  link: [{ hid: 'canonical', rel: 'canonical', href: pageUrl }],
  meta: [
    { property: 'article:modified_time', content: '2026-10-23T00:00:00.000Z' },
    { hid: 'description', name: 'description', content: pageDescription },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'integração mailchimp, formulário mailchimp, formulário de contato mailchimp, conectar formulário ao mailchimp, formester mailchimp',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: pageUrl },
    { hid: 'og:title', property: 'og:title', content: pageTitle },
    { hid: 'og:description', property: 'og:description', content: pageDescription },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    {
      hid: 'og:image:alt',
      property: 'og:image:alt',
      content: 'Integração de formulários do Formester com o Mailchimp',
    },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:url', name: 'twitter:url', content: pageUrl },
    { hid: 'twitter:title', name: 'twitter:title', content: pageTitle },
    { hid: 'twitter:description', name: 'twitter:description', content: pageDescription },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Integração de formulários do Formester com o Mailchimp',
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Como conectar um formulário ao Mailchimp com o Formester',
    description:
      'Conecte um formulário do Formester a um público do Mailchimp, mapeie os campos e envie as respostas automaticamente.',
    step: setupSteps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
      url: `${pageUrl}#setup`,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
      { '@type': 'ListItem', position: 2, name: 'Integrações', item: 'https://formester.com/pt/integracoes/' },
      { '@type': 'ListItem', position: 3, name: 'Mailchimp', item: pageUrl },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/mailchimp.css"></style>
