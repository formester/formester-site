<template>
  <div>
    <HeroTabShowcase
      description="Uma alternativa melhor ao SurveyMonkey, sem taxas escondidas, com acesso total e controle completo sobre as suas pesquisas."
      hideIcons
      :title="c0_title"
      :button="c0_button"
      :clickTriggers="c0_clickTriggers"
      :tabCardContent="c0_tabCardContent"
      class="page-component-item"
    />

    <TrustSeals :title="c1_title" :logos="c1_logos" class="page-component-item" />

    <Trustbadges :title="c2_title" :badges="c2_badges" class="page-component-item" />

    <FaqSection :title="c3_title" :faqList="c3_faqList" class="page-component-item" />

    <StandoutFeatureDetail :title="c4_title" :itemList="c4_itemList" class="page-component-item" />

    <section v-for="table in compareTables" :id="table.id" :key="table.id" class="alt-cmp page-component-item">
      <div class="alt-cmp__inner">
        <SectionHeader :eyebrow="table.eyebrow" :title="table.title" :description="table.description" />
        <table class="alt-cmp__table" :class="`alt-cmp__table--${table.cols.length}`">
          <thead>
            <tr>
              <th scope="col"><span class="alt-cmp__sr">Recurso</span></th>
              <th v-for="col in table.cols" :key="col.key" scope="col" :class="{ 'alt-cmp__us': col.us }">
                <span class="alt-cmp__brand">{{ col.brand }}</span>
                {{ col.plan }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in table.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td
                v-for="(col, i) in table.cols"
                :key="col.key"
                :data-label="col.label || `${col.brand} ${col.plan}`"
                :class="{ 'alt-cmp__us': col.us }"
              >
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <FeatureDetailsSection :title="c8_title" :itemList="c8_itemList" class="page-component-item" />

    <SimpleStepsCreate :title="c9_title" :itemList="c9_itemList" class="page-component-item" />

    <TemplateSection
      slug="surveymonkey-alternative"
      description="Os modelos estão em inglês."
      :title="c10_title"
      :button="c10_button"
      :specificTemplate="c10_specificTemplate"
      class="page-component-item"
    />

    <TestimonialsV2
      description="Veja o que os nossos clientes dizem sobre o Formester!"
      note="Os depoimentos foram traduzidos do inglês."
      version="home"
      :heading="c11_heading"
      :testimonials="c11_testimonials"
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="Conecte seus formulários a mais de 1000 aplicativos!"
      :title="c12_title"
      class="page-component-item"
    />

    <FaqSection :title="c13_title" :faqList="c13_faqList" class="page-component-item" />

    <CallToActionSection :ctaValue="c14_ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.pt'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureDetailsSection from '@/components/features/FeatureDetailsSection.vue'
import HeroTabShowcase from '@/components/home/HeroTabShowcase/HeroTabShowcase.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import SimpleStepsCreate from '@/components/features/SimpleStepsCreate.vue'
import StandoutFeatureDetail from '@/components/features/StandoutFeatureDetail.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/alternativa-ao-surveymonkey/'
const META_TITLE = 'Alternativa ao SurveyMonkey grátis | Formester'
const META_DESCRIPTION =
  'Procurando uma alternativa ao SurveyMonkey? O Formester dá acesso total aos seus dados, preços transparentes e suporte melhor em todos os planos.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const signUpUrl = 'https://app.formester.com/users/sign_up?locale=pt'

const c0_title = [
  {
    id: 3398,
    text: 'Formester, uma alternativa ao SurveyMonkey grátis ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = [
  {
    id: 1103,
    link: signUpUrl,
    text: 'Comece grátis',
    type: 'Primary',
    showArrow: null,
  },
]
const c0_clickTriggers = [
  {
    id: 1785,
    text: 'Grátis para sempre',
  },
  {
    id: 1786,
    text: 'Acesso imediato',
  },
  {
    id: 1787,
    text: 'Preços honestos',
  },
]
const c0_tabCardContent = [
  {
    id: 105,
    navTitle: 'Marca completa',
    title: 'Personalize sem limites',
    image: {
      id: 3502,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3993,
        name: '3_2 screen mockup.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '3_2_screen_mockup_18b37388a3',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1206.8,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_2_screen_mockup_18b37388a3.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:21.027Z',
        updatedAt: '2025-09-19T02:23:21.027Z',
      },
    },
    feature: [
      {
        id: 180,
        featureTitle: 'Adicione logos, fontes e layouts',
        icon: {
          id: 3531,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 181,
        featureTitle: 'Sem armadilhas de upgrade nem complementos',
        icon: {
          id: 3530,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 186,
        featureTitle: 'Ganhe confiança com o seu design',
        icon: {
          id: 3532,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 107,
    navTitle: 'Análises melhores',
    title: 'Dados que realmente são seus',
    image: {
      id: 3504,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3991,
        name: 'Automations.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Automations_a701cf46ed',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1074.86,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Automations_a701cf46ed.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:19.856Z',
        updatedAt: '2025-09-19T02:23:19.856Z',
      },
    },
    feature: [
      {
        id: 179,
        featureTitle: 'Receba relatórios sem taxas extras',
        icon: {
          id: 3534,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 184,
        featureTitle: 'Exporte os dados na hora',
        icon: {
          id: 3537,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 182,
        featureTitle: 'Mantenha o controle total das respostas',
        icon: {
          id: 3536,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 104,
    navTitle: 'Suporte de verdade',
    title: 'Pessoas que realmente ajudam',
    image: {
      id: 3503,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3994,
        name: 'CustomPDFs.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Custom_PD_Fs_14c4ded17e',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1312.3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Custom_PD_Fs_14c4ded17e.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:21.115Z',
        updatedAt: '2025-09-19T02:23:21.115Z',
      },
    },
    feature: [
      {
        id: 185,
        featureTitle: 'Respostas rápidas que resolvem problemas',
        icon: {
          id: 3535,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 178,
        featureTitle: 'Disponível em todos os planos',
        icon: {
          id: 3533,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 187,
        featureTitle: 'Sem filas de chamados nem demora',
        icon: {
          id: 3538,
          imageAlt: 'check icon',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
]
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 3386,
    text: `Mais de ${USER_COUNT} usuários no mundo todo confiam no Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 3395,
    text: 'Por que procurar uma alternativa ao SurveyMonkey?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1318,
    header: 'Limites escondidos no plano gratuito',
    body: 'Muita gente descobre tarde demais que o plano gratuito do SurveyMonkey tranca os dados atrás de um paywall. O Formester dá acesso total aos seus resultados, mesmo no plano gratuito, sem restrições escondidas.',
    body_markdown:
      'Muita gente descobre tarde demais que o plano gratuito do SurveyMonkey tranca os dados atrás de um paywall. O Formester dá acesso total aos seus resultados, mesmo no plano gratuito, sem restrições escondidas.',
    list: [],
  },
  {
    id: 1317,
    header: 'Cobranças inesperadas e preços pouco claros',
    body: 'Usuários do SurveyMonkey relatam cobranças inesperadas, renovações automáticas e problemas com reembolso. O Formester mantém o preço simples, transparente e previsível. O que você vê é o que você paga.',
    body_markdown:
      'Usuários do SurveyMonkey relatam cobranças inesperadas, renovações automáticas e problemas com reembolso. O Formester mantém o preço simples, transparente e previsível. O que você vê é o que você paga.',
    list: [],
  },
  {
    id: 1322,
    header: 'Personalização sem limites',
    body: 'O SurveyMonkey restringe a identidade visual nos planos mais baratos. O Formester dá liberdade total, de domínios próprios e fontes a layouts totalmente com a sua marca, até para equipes pequenas.',
    body_markdown:
      'O SurveyMonkey restringe a identidade visual nos planos mais baratos. O Formester dá liberdade total, de domínios próprios e fontes a layouts totalmente com a sua marca, até para equipes pequenas.',
    list: [],
  },
  {
    id: 1321,
    header: 'Conta e acesso sob o seu controle',
    body: 'Chega de ficar sem acesso ou perder o seu trabalho. No Formester, a conta, os dados e as permissões ficam com você, com acesso confiável e autenticação segura.',
    body_markdown:
      'Chega de ficar sem acesso ou perder o seu trabalho. No Formester, a conta, os dados e as permissões ficam com você, com acesso confiável e autenticação segura.',
    list: [],
  },
  {
    id: 1319,
    header: 'Suporte que realmente ajuda',
    body: 'Usuários do SurveyMonkey reclamam de longas esperas e pouca ajuda. O Formester oferece suporte humano de verdade, com soluções rápidas e práticas, até para quem usa o plano gratuito.',
    body_markdown:
      'Usuários do SurveyMonkey reclamam de longas esperas e pouca ajuda. O Formester oferece suporte humano de verdade, com soluções rápidas e práticas, até para quem usa o plano gratuito.',
    list: [],
  },
  {
    id: 1320,
    header: 'Reembolso justo e planos flexíveis',
    body: 'Sem renovações escondidas nem truques de cobrança. O Formester envia lembretes de renovação, permite reduzir o plano com facilidade e deixa o reembolso transparente.',
    body_markdown:
      'Sem renovações escondidas nem truques de cobrança. O Formester envia lembretes de renovação, permite reduzir o plano com facilidade e deixa o reembolso transparente.',
    list: [],
  },
]
const c4_title = [
  {
    id: 3390,
    text: 'Formester vs SurveyMonkey',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c4_itemList = [
  {
    id: 2160,
    title: 'Formester',
    description:
      'O Formester deixa a criação de pesquisas simples, transparente e poderosa. Crie pesquisas com a sua marca, use IA para ganhar tempo e gerencie os dados com tranquilidade, com preços honestos e suporte ágil.',
    description_markdown:
      'O Formester deixa a criação de pesquisas simples, transparente e poderosa. Crie pesquisas com a sua marca, use IA para ganhar tempo e gerencie os dados com tranquilidade, com preços honestos e suporte ágil.',
    icon: null,
    cardImage: {
      id: 3477,
      imageAlt: 'captura de tela do criador de formulários do Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3980,
        name: 'Landing Page.svg',
        alternativeText: null,
        caption: null,
        width: 1140,
        height: 954,
        formats: null,
        hash: 'Landing_Page_d9ed9426b5',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1586.02,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Landing_Page_d9ed9426b5.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-16T17:02:02.257Z',
        updatedAt: '2025-09-16T17:02:02.257Z',
      },
    },
  },
  {
    id: 2161,
    title: 'SurveyMonkey',
    description:
      'O SurveyMonkey oferece ferramentas de pesquisa tradicionais, mas costuma frustrar os usuários com recursos bloqueados, taxas escondidas e pouco suporte. Equipes em crescimento enfrentam limites pouco claros e planos rígidos.',
    description_markdown:
      'O SurveyMonkey oferece ferramentas de pesquisa tradicionais, mas costuma frustrar os usuários com recursos bloqueados, taxas escondidas e pouco suporte. Equipes em crescimento enfrentam limites pouco claros e planos rígidos.',
    icon: null,
    cardImage: {
      id: 3479,
      imageAlt: 'captura de tela do SurveyMonkey',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4026,
        name: 'a screenshot of surveymonkey.png',
        alternativeText: 'captura de tela do SurveyMonkey',
        caption: 'captura de tela do SurveyMonkey',
        width: 1140,
        height: 948,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'large_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'large_a screenshot of surveymonkey.png',
            path: null,
            size: 302.83,
            width: 1000,
            height: 832,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'small_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'small_a screenshot of surveymonkey.png',
            path: null,
            size: 101.81,
            width: 500,
            height: 416,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'medium_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'medium_a screenshot of surveymonkey.png',
            path: null,
            size: 188.68,
            width: 750,
            height: 624,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_a_screenshot_of_surveymonkey_66e04de48c.png',
            hash: 'thumbnail_a_screenshot_of_surveymonkey_66e04de48c',
            mime: 'image/png',
            name: 'thumbnail_a screenshot of surveymonkey.png',
            path: null,
            size: 22.7,
            width: 188,
            height: 156,
          },
        },
        hash: 'a_screenshot_of_surveymonkey_66e04de48c',
        ext: '.png',
        mime: 'image/png',
        size: 103.69,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/a_screenshot_of_surveymonkey_66e04de48c.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-13T03:48:56.250Z',
        updatedAt: '2025-10-13T03:48:56.250Z',
      },
    },
  },
]
const c5_title = [
  {
    id: 3394,
    text: 'Qual é a diferença?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_title = [
  {
    id: 3391,
    text: 'E os recursos avançados?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_title = [
  {
    id: 3392,
    text: 'Comparação de preços',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
// Comparison tables. Competitor facts from the competitor's own pricing and help pages, as of October 2026.
// Formester plans and prices from constants/plan.js and formester.com/pricing (same amounts as the English page).
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Planos gratuitos',
    title: c5_title,
    description:
      'O que você recebe por US$ 0 em cada plataforma. Os detalhes do SurveyMonkey vêm das páginas de preços dos EUA, em outubro de 2026. Todos os preços estão em dólares americanos (USD).',
    cols: [
      { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
      { key: 'sm-basic', brand: 'SurveyMonkey', plan: 'Basic (free)' },
    ],
    rows: [
      { label: 'Pesquisas e formulários', values: ['Ilimitados', 'Ilimitados'] },
      { label: 'Perguntas por pesquisa', values: ['Ilimitadas', '10'] },
      { label: 'Respostas', values: ['Ilimitadas', 'Limitadas, a quantidade aparece depois do cadastro'] },
      { label: 'Criar com IA', values: ['2 formulários por dia', 'Incluído'] },
      { label: 'Lógica de salto', values: ['A partir do Personal, US$ 12/mês', 'Limitada'] },
      { label: 'Receber pagamentos', values: ['Incluído', 'Limitado'] },
      { label: 'Upload de arquivos', values: ['100 MB de armazenamento', 'Limitado'] },
      { label: 'Adicionar o seu logo', values: ['Incluído', 'Só em planos pagos'] },
      { label: 'Exportar respostas', values: ['Exportação em CSV', 'Só em planos pagos'] },
      { label: 'E-mail de confirmação para os respondentes', values: ['Incluído', 'Só em planos pagos'] },
      { label: 'Incorporar no seu site', values: ['Incluído', 'Incluído'] },
      { label: 'Integração com o Zapier', values: ['Incluída', 'Incluída'] },
      { label: 'Suporte', values: ['Chat ao vivo com a equipe', 'Bot de ajuda'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Recursos avançados',
    title: c6_title,
    description:
      'O plano mais barato que inclui cada recurso. Os preços do Formester são por mês, cobrados anualmente. O SurveyMonkey Standard é cobrado mensalmente, e o Advantage e o Premier são cobrados anualmente.',
    cols: [
      { key: 'fm', brand: 'Plano necessário', plan: 'Formester', label: 'Formester', us: true },
      { key: 'sm', brand: 'Plano necessário', plan: 'SurveyMonkey', label: 'SurveyMonkey' },
    ],
    rows: [
      { label: 'Remover a marca', values: ['Personal, US$ 12/mês', 'Premier, US$ 139/mês'] },
      { label: 'Pesquisas multilíngues', values: ['Business, US$ 45/mês', 'Premier, US$ 139/mês'] },
      { label: 'Receber pagamentos', values: ['Free', 'Advantage, US$ 39/mês'] },
      { label: 'Upload de arquivos', values: ['Free', 'Advantage, US$ 39/mês'] },
      { label: 'Variáveis personalizadas (campos ocultos)', values: ['Free', 'Advantage, US$ 39/mês'] },
      { label: 'Exportar respostas', values: ['Free', 'Standard ou Advantage, a partir de US$ 39/mês'] },
      { label: 'Lógica de salto', values: ['Personal, US$ 12/mês', 'Basic (free), limitada'] },
      {
        label: 'Contas de equipe',
        values: ['Business, US$ 45/mês, 25 membros', 'Team Advantage, US$ 30 por usuário/mês, 3 ou mais usuários'],
      },
    ],
  },
  {
    id: 'pricing',
    eyebrow: 'Preços',
    title: c7_title,
    description:
      'Planos pagos lado a lado, em dólares americanos (USD). Os preços do SurveyMonkey vêm de surveymonkey.com/pricing, em outubro de 2026. O Formester também tem um plano gratuito com respostas ilimitadas.',
    cols: [
      { key: 'sm-standard', brand: 'SurveyMonkey', plan: 'Standard' },
      { key: 'sm-advantage', brand: 'SurveyMonkey', plan: 'Advantage' },
      { key: 'sm-premier', brand: 'SurveyMonkey', plan: 'Premier' },
      { key: 'fm-personal', brand: 'Formester', plan: 'Personal', us: true },
      { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
    ],
    rows: [
      {
        label: 'Preço por mês, cobrado anualmente',
        values: ['Não oferecido', 'US$ 39', 'US$ 139', 'US$ 12', 'US$ 45'],
      },
      {
        label: 'Preço por mês, cobrado mensalmente',
        values: ['US$ 149', 'Não oferecido', 'Não oferecido', 'US$ 13', 'US$ 49'],
      },
      {
        label: 'Respostas incluídas',
        values: ['1.000 por mês', '15.000 por ano', '40.000 por ano', 'Ilimitadas', 'Ilimitadas'],
      },
      {
        label: 'Respostas extras',
        values: ['US$ 0,15 cada', 'US$ 0,15 cada', 'US$ 0,15 cada', 'Desnecessárias', 'Desnecessárias'],
      },
      { label: 'Usuários', values: ['1', '1', '1', '1', '25 membros da equipe'] },
      {
        label: 'Remover a marca',
        values: ['Não incluído', 'Não incluído', 'Incluído', 'Incluído', 'Incluído'],
      },
    ],
  },
]
const c8_title = [
  {
    id: 3389,
    text: 'Por que escolher o Formester?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_itemList = [
  {
    id: 2159,
    title: 'Suporte que se importa',
    description: 'Pessoas de verdade respondem rápido e ajudam você a resolver os problemas, sem fila de espera.',
    description_markdown:
      'Pessoas de verdade respondem rápido e ajudam você a resolver os problemas, sem fila de espera.',
    icon: null,
    cardImage: {
      id: 3476,
      imageAlt: 'Atendimento ao cliente',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3941,
        name: 'Group 1321320921.png',
        alternativeText: null,
        caption: null,
        width: 1752,
        height: 1530,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320921_29857e6145.png',
            hash: 'large_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'large_Group 1321320921.png',
            path: null,
            size: 101.59,
            width: 1000,
            height: 873,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320921_29857e6145.png',
            hash: 'small_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'small_Group 1321320921.png',
            path: null,
            size: 29.67,
            width: 500,
            height: 437,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320921_29857e6145.png',
            hash: 'medium_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'medium_Group 1321320921.png',
            path: null,
            size: 62.22,
            width: 750,
            height: 655,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320921_29857e6145.png',
            hash: 'thumbnail_Group_1321320921_29857e6145',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320921.png',
            path: null,
            size: 6.55,
            width: 179,
            height: 156,
          },
        },
        hash: 'Group_1321320921_29857e6145',
        ext: '.png',
        mime: 'image/png',
        size: 42.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320921_29857e6145.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:27.912Z',
        updatedAt: '2025-09-05T04:52:27.912Z',
      },
    },
  },
  {
    id: 2162,
    title: 'Criar pesquisas de forma realmente simples',
    description: 'Crie pesquisas profissionais em segundos com IA. Sem ferramentas bloqueadas nem paywalls escondidos.',
    description_markdown: `Crie formulários em segundos com o nosso **[criador de formulários com IA](${lp('/ai-form-generator/')})**. Sem curva de aprendizado difícil, só resultados rápidos e profissionais.`,
    icon: null,
    cardImage: {
      id: 3478,
      imageAlt: 'Criação de formulários realmente simples',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3943,
        name: 'Group 1321320923.png',
        alternativeText: null,
        caption: null,
        width: 1703,
        height: 1495,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320923_3ebb521448.png',
            hash: 'large_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'large_Group 1321320923.png',
            path: null,
            size: 160.28,
            width: 1000,
            height: 878,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320923_3ebb521448.png',
            hash: 'small_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'small_Group 1321320923.png',
            path: null,
            size: 54.31,
            width: 500,
            height: 439,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320923_3ebb521448.png',
            hash: 'medium_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'medium_Group 1321320923.png',
            path: null,
            size: 102.79,
            width: 750,
            height: 658,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320923_3ebb521448.png',
            hash: 'thumbnail_Group_1321320923_3ebb521448',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320923.png',
            path: null,
            size: 11.32,
            width: 178,
            height: 156,
          },
        },
        hash: 'Group_1321320923_3ebb521448',
        ext: '.png',
        mime: 'image/png',
        size: 65.06,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320923_3ebb521448.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:28.041Z',
        updatedAt: '2025-09-05T04:52:28.041Z',
      },
    },
  },
  {
    id: 2158,
    title: 'Recursos avançados que fazem diferença',
    description:
      'Da lógica com IA às pesquisas multilíngues, o Formester dá tudo o que você precisa, sem condições escondidas.',
    description_markdown:
      'Da lógica com IA às pesquisas multilíngues, o Formester dá tudo o que você precisa, sem condições escondidas.',
    icon: null,
    cardImage: {
      id: 3475,
      imageAlt: 'recursos poderosos',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3942,
        name: 'Group 1321320920.png',
        alternativeText: null,
        caption: null,
        width: 1784,
        height: 1498,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320920_a85d6d58ed.png',
            hash: 'large_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'large_Group 1321320920.png',
            path: null,
            size: 121.68,
            width: 1000,
            height: 840,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320920_a85d6d58ed.png',
            hash: 'small_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'small_Group 1321320920.png',
            path: null,
            size: 36.84,
            width: 500,
            height: 420,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320920_a85d6d58ed.png',
            hash: 'medium_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'medium_Group 1321320920.png',
            path: null,
            size: 76.74,
            width: 750,
            height: 630,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320920_a85d6d58ed.png',
            hash: 'thumbnail_Group_1321320920_a85d6d58ed',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320920.png',
            path: null,
            size: 8.29,
            width: 186,
            height: 156,
          },
        },
        hash: 'Group_1321320920_a85d6d58ed',
        ext: '.png',
        mime: 'image/png',
        size: 54.13,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320920_a85d6d58ed.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:27.985Z',
        updatedAt: '2025-09-05T04:52:27.985Z',
      },
    },
  },
  {
    id: 2163,
    title: 'Preço justo e transparente',
    description: 'Sem renovações surpresa nem armadilhas de upgrade. Preço claro e combinado de antemão, sempre.',
    description_markdown: `Tenha recursos poderosos por preços que fazem sentido. Sem taxas escondidas, sem planos inflados. Você paga só pelo valor que usa. **[Veja os preços](${lp('/pricing/')})**...`,
    icon: null,
    cardImage: {
      id: 3480,
      imageAlt: 'crescimento do negócio',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3944,
        name: 'Group 1321320922.png',
        alternativeText: null,
        caption: null,
        width: 1617,
        height: 1410,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_1321320922_c99ac0d65a.png',
            hash: 'large_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'large_Group 1321320922.png',
            path: null,
            size: 315.52,
            width: 1000,
            height: 872,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_1321320922_c99ac0d65a.png',
            hash: 'small_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'small_Group 1321320922.png',
            path: null,
            size: 106.47,
            width: 500,
            height: 436,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_1321320922_c99ac0d65a.png',
            hash: 'medium_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'medium_Group 1321320922.png',
            path: null,
            size: 197.41,
            width: 750,
            height: 654,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_1321320922_c99ac0d65a.png',
            hash: 'thumbnail_Group_1321320922_c99ac0d65a',
            mime: 'image/png',
            name: 'thumbnail_Group 1321320922.png',
            path: null,
            size: 21.76,
            width: 179,
            height: 156,
          },
        },
        hash: 'Group_1321320922_c99ac0d65a',
        ext: '.png',
        mime: 'image/png',
        size: 189.72,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_1321320922_c99ac0d65a.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-05T04:52:28.999Z',
        updatedAt: '2025-09-05T04:52:28.999Z',
      },
    },
  },
]
const c9_title = [
  {
    id: 3393,
    text: 'Como migrar?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_itemList = [
  {
    id: 2166,
    title: 'Crie com IA',
    description: 'Crie pesquisas completas na hora com o criador de pesquisas com IA do Formester.',
    description_markdown: 'Crie pesquisas completas na hora com o criador de pesquisas com IA do Formester.',
    icon: null,
    cardImage: {
      id: 3482,
      imageAlt: 'captura de tela do criador de formulários do Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3913,
        name: 'Group 105.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_105_5b6d5586e0.png',
            hash: 'large_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'large_Group 105.png',
            path: null,
            size: 72.08,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_105_5b6d5586e0.png',
            hash: 'small_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'small_Group 105.png',
            path: null,
            size: 27.9,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_105_5b6d5586e0.png',
            hash: 'medium_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'medium_Group 105.png',
            path: null,
            size: 49.34,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_105_5b6d5586e0.png',
            hash: 'thumbnail_Group_105_5b6d5586e0',
            mime: 'image/png',
            name: 'thumbnail_Group 105.png',
            path: null,
            size: 8.93,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_105_5b6d5586e0',
        ext: '.png',
        mime: 'image/png',
        size: 18.97,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_105_5b6d5586e0.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:30.672Z',
        updatedAt: '2025-09-03T01:28:30.672Z',
      },
    },
  },
  {
    id: 2165,
    title: 'Personalize',
    description: 'Combine com a sua marca usando fontes, cores, layouts e lógica avançada.',
    description_markdown: 'Combine com a sua marca usando fontes, cores, layouts e lógica avançada.',
    icon: null,
    cardImage: {
      id: 3481,
      imageAlt: 'captura de tela do criador de formulários do Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3919,
        name: 'Group 103.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_103_fbf4745295.png',
            hash: 'large_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'large_Group 103.png',
            path: null,
            size: 206.49,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_103_fbf4745295.png',
            hash: 'small_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'small_Group 103.png',
            path: null,
            size: 68.18,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_103_fbf4745295.png',
            hash: 'medium_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'medium_Group 103.png',
            path: null,
            size: 129.6,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_103_fbf4745295.png',
            hash: 'thumbnail_Group_103_fbf4745295',
            mime: 'image/png',
            name: 'thumbnail_Group 103.png',
            path: null,
            size: 19.27,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_103_fbf4745295',
        ext: '.png',
        mime: 'image/png',
        size: 57.98,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_103_fbf4745295.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:38.635Z',
        updatedAt: '2025-09-03T01:28:38.635Z',
      },
    },
  },
  {
    id: 2164,
    title: 'Compartilhe e incorpore',
    description: 'Publique em qualquer lugar com links, incorporações ou domínios próprios.\n.',
    description_markdown: 'Publique em qualquer lugar com links, incorporações ou domínios próprios\n.',
    icon: null,
    cardImage: {
      id: 3483,
      imageAlt: 'captura de tela do criador de formulários do Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3915,
        name: 'Group 104.png',
        alternativeText: null,
        caption: null,
        width: 1364,
        height: 1042,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Group_104_2494059987.png',
            hash: 'large_Group_104_2494059987',
            mime: 'image/png',
            name: 'large_Group 104.png',
            path: null,
            size: 102.29,
            width: 1000,
            height: 764,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Group_104_2494059987.png',
            hash: 'small_Group_104_2494059987',
            mime: 'image/png',
            name: 'small_Group 104.png',
            path: null,
            size: 37.21,
            width: 500,
            height: 382,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Group_104_2494059987.png',
            hash: 'medium_Group_104_2494059987',
            mime: 'image/png',
            name: 'medium_Group 104.png',
            path: null,
            size: 67,
            width: 750,
            height: 573,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Group_104_2494059987.png',
            hash: 'thumbnail_Group_104_2494059987',
            mime: 'image/png',
            name: 'thumbnail_Group 104.png',
            path: null,
            size: 10.96,
            width: 204,
            height: 156,
          },
        },
        hash: 'Group_104_2494059987',
        ext: '.png',
        mime: 'image/png',
        size: 24.85,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_104_2494059987.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:32.911Z',
        updatedAt: '2025-09-03T01:28:32.911Z',
      },
    },
  },
]
const c10_title = [
  {
    id: 3396,
    text: 'Comece com mais de 500 modelos gratuitos',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c10_button = {
  id: 1102,
  link: lp('/templates/'),
  text: 'Ver mais modelos',
  type: 'Primary',
  showArrow: null,
}
const c10_specificTemplate = [
  {
    id: 1783,
    text: 'general-job-application-form-17390',
  },
  {
    id: 1782,
    text: 'customer-feedback-form-31840',
  },
  {
    id: 1784,
    text: 'art-class-registration-form-29336',
  },
]
const c11_heading = [
  {
    id: 3387,
    text: 'Histórias de usuários',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c11_testimonials = [
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamada de trabalhos, cadastro de leads, feedback e pesquisas, e não dá para ser mais simples.',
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
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'Eu gosto muito do Formester. É limpo e direto, e faz muito bem o que se propõe a fazer.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'tedx-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'tedx-logo',
        caption: 'tedx-logo',
        width: 109,
        height: 38,
        formats: null,
        hash: 'tedx_2fce0eee2e',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.09,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_2fce0eee2e.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.941Z',
        updatedAt: '2024-12-01T07:50:31.505Z',
      },
    },
  },
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'Testei uns 4 criadores de quiz para o nosso funil de geração de leads antes deste e, sinceramente, é o único que não acabei odiando. A IA fez a maior parte do trabalho e a personalização funciona de verdade.',
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logo of orion',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4092,
        name: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x.png',
        alternativeText: null,
        caption: null,
        width: 200,
        height: 86,
        formats: null,
        hash: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd',
        ext: '.png',
        mime: 'image/png',
        size: 3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-29T17:02:25.502Z',
        updatedAt: '2025-10-29T17:02:25.502Z',
      },
    },
  },
  {
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      'O gerador de formulários com IA do Formester mudou a rapidez com que criamos formulários. O criador de arrastar e soltar, junto com modelos gerados por IA, permite montar uma pesquisa ou enquete em minutos, não em horas. Lógica condicional, upload de arquivos e integrações sem atrito deixam a ferramenta muito versátil, e as opções de personalização fazem cada formulário combinar perfeitamente com a nossa marca. A equipe de suporte também é excepcional. É a única ferramenta de formulários e pesquisas que recomendamos.',
    createdAt: '2025-06-29T23:23:10.541Z',
    updatedAt: '2026-05-03T09:30:00.533Z',
    publishedAt: '2026-05-03T09:30:00.530Z',
    companyLogo: {
      id: 3652,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 38,
    name: 'Bob',
    position: 'Senior Web Developer',
    organization: 'PixelWorks Innovations',
    comment:
      'Estamos no mercado há mais de trinta anos e nunca ficamos satisfeitos com os nossos formulários até encontrar o Formester. Agora, os nossos clientes até gostam de preencher e enviar formulários online. Se você procura uma plataforma para criar formulários online... não procure mais: o Formester é o melhor. Os seus clientes vão agradecer!',
    createdAt: '2025-06-29T23:31:21.818Z',
    updatedAt: '2025-10-31T04:02:08.868Z',
    publishedAt: '2025-06-29T23:31:27.535Z',
    companyLogo: {
      id: 3651,
      imageAlt: 'pixelworks-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4093,
        name: 'pixelworks-logo.png',
        alternativeText: 'pixelworks-logo',
        caption: 'pixelworks-logo',
        width: 200,
        height: 35,
        formats: null,
        hash: 'pixelworks_logo_4c4b983d1f',
        ext: '.png',
        mime: 'image/png',
        size: 1.31,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/pixelworks_logo_4c4b983d1f.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.709Z',
        updatedAt: '2025-10-31T04:00:11.709Z',
      },
    },
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Muito intuitivo, e as pesquisas já saem com um visual realmente profissional. O mais importante: pedi uma escala de avaliação personalizada e eles entregaram em poucas horas. Um suporte excelente, sem dúvida melhor que o do Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'summit-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'summit-logo',
        caption: 'summit-logo',
        width: 200,
        height: 26,
        formats: null,
        hash: 'summit_logo_f5bfb8ce29',
        ext: '.png',
        mime: 'image/png',
        size: 1.42,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/summit_logo_f5bfb8ce29.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.826Z',
        updatedAt: '2025-10-31T04:00:11.826Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'O Formester é simples o bastante para quem não é desenvolvedor e sofisticado o bastante para quem é. Poder escolher entre simplicidade e complexidade é, a meu ver, um dos pontos fortes do produto. Além disso, o fundador está disponível para tirar dúvidas, o que não acontece todo dia.',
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
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'O Formester é uma das melhores ferramentas de pesquisa subestimadas que existem… É extremamente personalizável… O suporte é ótimo… Recomendo de olhos fechados para quem procura uma alternativa aos criadores de formulários de sempre.',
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
      'Uso o Formester para criar os meus formulários e fiquei muito impressionado. A plataforma é cheia de recursos… O que realmente os diferencia é o atendimento excepcional (respostas geralmente em até 10 minutos). O preço também é muito razoável… Super recomendo!\n',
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
const c12_title = [
  {
    id: 3388,
    text: 'Automatize fluxos de trabalho como um profissional!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c13_title = [
  {
    id: 3397,
    text: 'Perguntas frequentes',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c13_faqList = [
  {
    id: 1326,
    header: '1. O Formester é mesmo grátis, ou vou ter que pagar depois para ver os meus dados?',
    body: 'Sim, o plano gratuito do Formester é grátis de verdade. Você cria, compartilha e vê todas as respostas das suas pesquisas sem pagar. Não há limites escondidos nem paywalls surpresa que bloqueiem os seus dados depois de coletar as respostas. Você só muda de plano quando quer acessar recursos avançados, nunca para liberar os básicos.',
    body_markdown:
      'Sim, o plano gratuito do Formester é grátis de verdade. Você cria, compartilha e vê todas as respostas das suas pesquisas sem pagar. Não há limites escondidos nem paywalls surpresa que bloqueiem os seus dados depois de coletar as respostas. Você só muda de plano quando quer acessar recursos avançados, nunca para liberar os básicos.',
    list: [],
  },
  {
    id: 1323,
    header: '2. Como o preço do Formester é diferente do SurveyMonkey?',
    body: 'O Formester tem preço transparente e fixo. Você sabe exatamente quanto vai pagar por mês, e cada plano mostra com clareza o que está incluído. Não há renovação automática sem aviso, upgrade forçado nem cobrança inesperada. O que você vê é exatamente o que você recebe.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1327,
    header: '3. Vou perder o acesso aos dados das minhas pesquisas se eu cancelar ou reduzir o meu plano?',
    body: 'Não. Você sempre mantém o acesso aos seus dados, mesmo que passe para um plano mais barato ou cancele a assinatura. O Formester nunca bloqueia nem apaga as suas respostas. Você pode exportar tudo quando quiser.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1325,
    header: '4. O Formester limita o número de respostas ou de perguntas no plano gratuito?',
    body: 'Não. Ao contrário do SurveyMonkey, que restringe a visualização a poucas respostas, o Formester permite coletar e ver respostas ilimitadas no plano gratuito. Você tem visibilidade total dos seus resultados o tempo todo.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1324,
    header: '5. O suporte do Formester é confiável?',
    body: 'O Formester oferece suporte humano e direto por chat e e-mail. O nosso tempo médio de resposta é de poucas horas, e ajudamos usuários de todos os planos, não só os clientes premium. Você sempre recebe ajuda rápida e prática.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1328,
    header: '6. E se eu precisar de lógica avançada ou de análises nas pesquisas?',
    body: 'A lógica condicional, as regras de salto e as ramificações estão incluídas a partir do plano Personal, por US$ 12 por mês cobrados anualmente. Todos os planos, inclusive o Free, têm análises do formulário, análise de abandono e exportação das respostas em CSV.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1329,
    header: '7. Vou receber lembretes antes das renovações ou das mudanças de plano?',
    body: 'Sim. O Formester envia lembretes claros antes das renovações. Você pode mudar, pausar ou reduzir o seu plano quando quiser, pelo painel. Não há renovação surpresa nem cláusula de renovação escondida.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1331,
    header: '8. O que torna o Formester melhor para equipes e organizações?',
    body: 'O Formester permite colaboração em tempo real, e a equipe cria, revisa e analisa as pesquisas em conjunto. Você gerencia permissões, compartilha o acesso e edita pesquisas junto com os colegas sem precisar de várias contas.',
    body_markdown: null,
    list: [],
  },
  {
    id: 1330,
    header: '9. O Formester faz reembolso se eu escolher o plano errado?',
    body: 'Sim. Se você escolher o plano errado sem querer ou não ficar satisfeito, a nossa equipe de suporte pode fazer um reembolso justo. Acreditamos em preços honestos e em cobrança transparente.',
    body_markdown: null,
    list: [],
  },
]
const c14_ctaValue = {
  id: 67,
  description: 'Tenha acesso a IA avançada, formulários ilimitados e muito mais. Veja os preços para saber mais.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: 'Pronto para criar o formulário perfeito?',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,
      link: signUpUrl,
      text: 'Comece grátis',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2025-10-13T06:11:11.881Z' },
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
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'alternativa ao SurveyMonkey',
        'alternativa grátis ao SurveyMonkey',
        'alternativas ao SurveyMonkey',
        'SurveyMonkey grátis',
        'SurveyMonkey',
        'criar pesquisa',
      ],
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/surveymonkey-alternative.css"></style>
