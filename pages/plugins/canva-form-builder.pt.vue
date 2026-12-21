<template>
  <div>
    <HeroV2
      description="Crie um formulário no Canva: personalize e incorpore formulários poderosos no seu site do Canva em minutos. Sem programação. Colete leads, feedback e pagamentos com segurança usando o Formester."
      :trustText="`✓ Plano gratuito · ✓ Limites de envios maiores · ✓ Mais de ${USER_COUNT} usuários confiam no Formester`"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      :mockupHtml="c0_mockupHtml"
      layout="split"
      :title="c0_title"
      :buttons="c0_buttons"
      :badge="c0_badge"
      :tabCardContent="c0_tabCardContent"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Mais de ${TEAM_COUNT} equipes que coletam dados na web confiam no Formester`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Por que o Formester no Canva</span>
                <h2>Por que escolher o nosso plugin de formulário para o Canva?</h2>
              </div>
              <div class="fpl-grid fpl-grid--3">
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <circle cx="9" cy="6" r="1" />
                      <circle cx="9" cy="12" r="1" />
                      <circle cx="9" cy="18" r="1" />
                      <circle cx="15" cy="6" r="1" />
                      <circle cx="15" cy="12" r="1" />
                      <circle cx="15" cy="18" r="1" /></svg
                  ></span>
                  <h4>Crie formulários preenchíveis</h4>
                  <p>
                    Adicione formulários interativos e preenchíveis ao seu site do Canva sem escrever código.
                    Personalize cores, fontes, layouts e campos para combinar com a sua marca.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" /></svg
                  ></span>
                  <h4>Modelos prontos</h4>
                  <p>
                    Ganhe tempo com modelos de formulário prontos para o Canva! Escolha entre formulários de contato, de
                    feedback, de inscrição, de registro em eventos e muito mais.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" /></svg
                  ></span>
                  <h4>Incorporação fácil</h4>
                  <p>
                    Incorporar formulários no Canva é muito fácil! Basta copiar o código de incorporação do Formester e
                    colá-lo no seu site do Canva.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section fpl-section--grey" id="how">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Como funciona</span>
                <h2>Como adicionar formulários ao seu site do Canva em minutos</h2>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">1</span>
                  <h3>Crie um formulário no Formester</h3>
                  <p>
                    Use o criador de formulários de arrastar e soltar do Formester ou o
                    <a :href="lp('/ai-form-generator/')">gerador de formulários com IA</a> para montar seu formulário em
                    minutos. Escolha entre <a :href="lp('/templates/')">modelos prontos (em inglês)</a> ou crie um
                    formulário personalizado do zero.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_997_615467a3c6.svg"
                    alt="Crie um formulário no Formester"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">2</span>
                  <h3>Personalize para combinar com o seu site do Canva</h3>
                  <p>
                    Ajuste layouts, cores e fontes para combinar com o seu site do Canva. Adicione recursos
                    inteligentes, como lógica condicional, formulários de várias etapas e
                    <a :href="lp('/features/file-upload-forms/')">upload de arquivos</a>.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_1002_00ffc80a3e.svg"
                    alt="Personalize para combinar com o seu site do Canva"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">3</span>
                  <h3>Incorpore o formulário no Canva</h3>
                  <p>
                    Com o formulário pronto, abra o <strong>Canva Apps</strong> e procure por
                    <strong>Formester</strong>. Copie o URL do seu formulário no Formester, cole-o no plugin e selecione
                    <strong>Adicionar ao design</strong>. Seu formulário será incorporado ao seu site do Canva na hora.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/1_7b50914059.svg"
                    alt="Incorpore o formulário no Canva"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">4</span>
                  <h3>Colete respostas e analise os dados</h3>
                  <p>
                    Comece a receber envios em tempo real! Use a
                    <a :href="lp('/features/form-analytics/')">análise de formulários integrada</a> do Formester para
                    acompanhar as respostas. Conecte seus formulários ao Google Sheets para organizar os dados e gerar
                    relatórios com facilidade.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_1004_26e69201de.svg"
                    alt="Colete respostas e analise os dados"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Avançado</span>
                <h2>Recursos avançados do criador de formulários para o Canva</h2>
              </div>
              <div class="fpl-grid">
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <path d="M2 10h20" /></svg
                  ></span>
                  <h4>Cobrança de pagamentos com segurança</h4>
                  <p>
                    Transforme seus formulários do Canva em fichas de pedido, páginas de doação ou formulários de
                    inscrição aceitando
                    <a :href="lp('/features/online-payments/')">pagamentos seguros via PayPal e Stripe</a>. Não precisa
                    de configuração extra: basta ativar os pagamentos e começar a receber!
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg
                  ></span>
                  <h4>Respostas automáticas por e-mail</h4>
                  <p>
                    Envie e-mails de confirmação automáticos para as pessoas depois que enviarem um formulário, com a
                    <a :href="lp('/features/autoresponder-email/')">resposta automática por e-mail</a>. Você pode
                    personalizar esses e-mails com mensagens, anexos ou instruções de acompanhamento.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg
                  ></span>
                  <h4>Proteção contra spam e bots</h4>
                  <p>
                    Proteja seus formulários contra spam e envios falsos com reCAPTCHA, Turnstile e
                    <a :href="lp('/features/spam-protection/')">proteção avançada contra spam</a>. Receba só respostas
                    genuínas, sem complicação.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" /></svg
                  ></span>
                  <h4>Formulários em conformidade com o GDPR</h4>
                  <p>
                    Mantenha os dados dos usuários seguros e cumpra as normas de privacidade. O Formester garante que
                    seus formulários atendam aos padrões do GDPR, para você coletar informações com confiança.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialWall
      description="Avaliações reais de equipes que usam o Formester para coletar dados em seus sites e apps."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c5_title"
      :pickedReviews="c5_pickedReviews"
      :excludedReviews="c5_excludedReviews"
      class="page-component-item"
    />

    <IntegrationsGrid title="Conheça mais plugins" :integrations="c6_integrations" class="page-component-item" />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Grátis para começar"
      heading="Adicione formulários ao seu site do Canva hoje mesmo"
      description="Crie seu primeiro formulário, incorpore-o no seu site do Canva e comece a coletar leads e pagamentos no plano gratuito."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT, TEAM_COUNT } from '@/constants/userCount.pt'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_mockupHtml =
  '<img src="https://formester-strapi.s3.ap-south-1.amazonaws.com/an_illustration_of_formester_s_form_plugin_for_canva_website_201e30c38c.svg" alt="Plugin de formulário do Formester para um site do Canva" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto"/>'
const c0_title = [
  {
    id: 5278,
    text: 'Formulário no Canva online para ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5279,
    text: 'sites que convertem mais',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1864,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1865,
    link: '#how',
    text: 'Veja como funciona',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 184,
  text: 'Canva',
  tag: 'Plugins',
  link: lp('/plugins/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c5_title = [
  {
    id: 5274,
    text: 'Criadores de sites do Canva ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5275,
    text: 'adoram o Formester',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_pickedReviews = []
const c5_excludedReviews = []
const c6_integrations = [
  {
    id: 324,
    name: 'WordPress',
    description: 'Incorpore formulários no seu site WordPress',
    link: lp('/plugins/wordpress/'),
  },
  {
    id: 325,
    name: 'Shopify',
    description: 'Adicione formulários à sua loja Shopify',
    link: lp('/plugins/shopify-form-builder/'),
  },
  {
    id: 326,
    name: 'Wix',
    description: 'Coloque formulários no seu site Wix',
    link: lp('/plugins/wix-forms/'),
  },
]
const c7_title = [
  {
    id: 5276,
    text: 'Perguntas frequentes sobre o ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5277,
    text: 'formulário no Canva',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2838,
    header: 'Posso criar formulários interativos no Canva usando o Formester?',
    body: 'Sim. Com o criador de formulários do Formester para o Canva, você cria formulários interativos e preenchíveis para o seu site do Canva sem escrever código. A configuração leva só alguns minutos.',
    body_markdown:
      'Sim. Com o criador de formulários do Formester para o Canva, você cria formulários interativos e preenchíveis para o seu site do Canva sem escrever código. A configuração leva só alguns minutos.',
    list: [],
  },
  {
    id: 2839,
    header: 'Como conecto os formulários do Canva ao Google Sheets?',
    body: 'Você pode conectar seus formulários do Canva ao Google Sheets pelas integrações do Formester. Depois de ativada, todos os envios do formulário são salvos automaticamente na sua planilha.',
    body_markdown:
      'Você pode conectar seus formulários do Canva ao Google Sheets pelas integrações do Formester. Depois de ativada, todos os envios do formulário são salvos automaticamente na sua planilha.',
    list: [],
  },
  {
    id: 2842,
    header: 'O Formester aceita upload de arquivos nos formulários do Canva?',
    body: 'Sim. Seus visitantes podem enviar arquivos, como imagens, currículos e PDFs, direto pelos seus formulários do Canva com o Formester.',
    body_markdown:
      'Sim. Seus visitantes podem enviar arquivos, como imagens, currículos e PDFs, direto pelos seus formulários do Canva com o Formester.',
    list: [],
  },
  {
    id: 2840,
    header: 'Os formulários do Formester no Canva funcionam bem no celular?',
    body: 'Sim. Todos os formulários criados com o nosso criador de formulários online para o Canva funcionam bem no computador, no tablet e no celular.',
    body_markdown:
      'Sim. Todos os formulários criados com o nosso criador de formulários online para o Canva funcionam bem no computador, no tablet e no celular.',
    list: [],
  },
  {
    id: 2841,
    header: 'Preciso saber programar para adicionar formulários ao meu site do Canva?',
    body: 'Não. Você monta o formulário, copia o código de incorporação e cola no seu site do Canva. Não é preciso nenhum conhecimento técnico.',
    body_markdown:
      'Não. Você monta o formulário, copia o código de incorporação e cola no seu site do Canva. Não é preciso nenhum conhecimento técnico.',
    list: [],
  },
  {
    id: 2843,
    header: 'Como o Formester evita spam nos formulários do Canva?',
    body: 'O Formester protege seus formulários do Canva com ferramentas integradas, como reCAPTCHA e Turnstile, para bloquear bots e reduzir envios indesejados.',
    body_markdown:
      'O Formester protege seus formulários do Canva com ferramentas integradas, como reCAPTCHA e Turnstile, para bloquear bots e reduzir envios indesejados.',
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1863,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1862,
    link: lp('/pricing/'),
    text: 'Ver preços',
    type: 'Secondary',
    showArrow: false,
  },
]

const PAGE_URL = 'https://formester.com/pt/formulario-no-canva/'
const TITLE = 'Formulário no Canva: crie e incorpore online | Formester'
const DESCRIPTION =
  'Crie e incorpore um formulário no Canva com o melhor criador de formulários online. Sem código, seguro e pronto para o GDPR. Comece grátis hoje mesmo.'
const OG_ALT = 'Criador de formulários do Formester para o Canva'

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-17T07:13:42.177Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'og:image:alt', name: 'og:image:alt', content: OG_ALT },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: OG_ALT },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'formulário no Canva',
        'formulário Canva',
        'incorporar formulário no Canva',
        'criar formulário no site do Canva',
        'formulário sem código',
      ],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    type: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c7_faqList.map((faq) => ({
        '@type': 'Question',
        name: faq.header,
        acceptedAnswer: { '@type': 'Answer', text: faq.body },
      })),
    }),
  },
  {
    '@context': 'https://schema.org',
    type: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Plugins', item: 'https://formester.com/plugins/' },
        { '@type': 'ListItem', position: 2, name: 'Canva', item: PAGE_URL },
      ],
    }),
  },
])
</script>

<style scoped src="../../assets/css/pages/canva-form-builder.css"></style>
