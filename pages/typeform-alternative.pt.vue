<template>
  <div>
    <HeroTabShowcase
      description="Procurando uma alternativa ao Typeform? O Formester dá total liberdade de design, fluxos de trabalho avançados e valor real em cada plano."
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

    <MostUsedFeatures :itemList="c7_itemList" :heading="c7_heading" class="page-component-item" />

    <SimpleStepsCreate :title="c8_title" :itemList="c8_itemList" class="page-component-item" />

    <TemplateSection
      description="Comece com modelos gratuitos de formulários, pesquisas e quizzes! Os modelos estão em inglês."
      :title="c9_title"
      :button="c9_button"
      :specificTemplate="c9_specificTemplate"
      class="page-component-item"
    />

    <TestimonialsV2
      note="Os depoimentos foram traduzidos do inglês."
      description="Veja por que os clientes escolhem o Formester em vez do Typeform, sempre!"
      version="home"
      :heading="c10_heading"
      :testimonials="c10_testimonials"
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="Automatize seus fluxos de trabalho sem escrever código."
      :title="c11_title"
      class="page-component-item"
    />

    <Usecase
      description="Faça mais com o Formester."
      :title="c12_title"
      :usecase="c12_usecase"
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
import HeroTabShowcase from '@/components/home/HeroTabShowcase/HeroTabShowcase.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import MostUsedFeatures from '@/components/home/MostUsedFeatures.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import SimpleStepsCreate from '@/components/features/SimpleStepsCreate.vue'
import TemplateSection from '@/components/features/TemplateSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import Usecase from '@/components/home/Usecases/Usecase.vue'

const PAGE_URL = 'https://formester.com/pt/alternativa-ao-typeform/'
const lp = useLocalePath()

const c0_title = [
  {
    id: 2419,
    text: 'Formester, uma alternativa ao Typeform que faz mais!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = []
const c0_clickTriggers = []
const c0_tabCardContent = [
  {
    id: 38,
    navTitle: 'Construtor',
    title: 'Sem limites nos campos essenciais',
    image: {
      id: 2701,
      imageAlt: 'criador de formulários',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3984,
        name: '1.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '1_9f642a307b',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1300.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_9f642a307b.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:17:17.235Z',
        updatedAt: '2025-09-18T13:17:17.235Z',
      },
    },
    feature: [
      {
        id: 48,
        featureTitle:
          'Receba pagamentos e arquivos no plano Free. A lógica básica para mostrar ou ocultar perguntas também é gratuita, e a lógica avançada começa no plano Personal.',
        icon: {
          id: 2709,
          imageAlt: 'ícone de confirmação',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 47,
        featureTitle: 'Acesse todos os tipos de campo sem custos escondidos.',
        icon: {
          id: 2710,
          imageAlt: 'ícone de confirmação',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 46,
        featureTitle: 'Use ferramentas avançadas sem mudar de plano.',
        icon: {
          id: 2708,
          imageAlt: 'ícone de confirmação',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 39,
    navTitle: 'Design',
    title: 'Crie o design do seu jeito',
    image: {
      id: 2702,
      imageAlt: 'captura de tela da interface de criação de formulários do Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3985,
        name: '2.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '2_e6efc9a171',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1285.31,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_e6efc9a171.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:17:48.574Z',
        updatedAt: '2025-09-18T13:17:48.574Z',
      },
    },
    feature: [
      {
        id: 50,
        featureTitle: 'Escolha entre o layout em cartões ou em página única.',
        icon: {
          id: 2711,
          imageAlt: 'ícone de confirmação',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 52,
        featureTitle: 'Incorpore formulários em qualquer site sem complicação.',
        icon: {
          id: 2713,
          imageAlt: 'ícone de confirmação',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 49,
        featureTitle: 'Combine fontes, cores e logotipos com facilidade.',
        icon: {
          id: 2712,
          imageAlt: 'ícone de confirmação',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 41,
    navTitle: 'Análises',
    title: 'Acompanhe e melhore com análises',
    image: {
      id: 2703,
      imageAlt: 'análises',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3986,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '3_2332fe7668',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1074.86,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_2332fe7668.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:18:07.090Z',
        updatedAt: '2025-09-18T13:18:07.090Z',
      },
    },
    feature: [
      {
        id: 57,
        featureTitle: 'Veja na hora onde as pessoas abandonam o formulário.',
        icon: {
          id: 2719,
          imageAlt: 'ícone de confirmação',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 56,
        featureTitle: 'Veja cada resposta em uma tabela de envios.',
        icon: {
          id: 2717,
          imageAlt: 'ícone de confirmação',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 55,
        featureTitle: 'Exporte os dados a qualquer momento para analisar mais a fundo.',
        icon: {
          id: 2718,
          imageAlt: 'ícone de confirmação',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
    ],
  },
  {
    id: 40,
    navTitle: 'Automações',
    title: 'Conecte suas ferramentas com facilidade',
    image: {
      id: 2704,
      imageAlt: 'automações',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3987,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '3_7d3331b2bd',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1074.86,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_7d3331b2bd.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:18:24.848Z',
        updatedAt: '2025-09-18T13:18:24.848Z',
      },
    },
    feature: [
      {
        id: 53,
        featureTitle: 'Use integrações poderosas com Slack, Sheets e Zapier.',
        icon: {
          id: 2714,
          imageAlt: 'ícone de confirmação',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 51,
        featureTitle: 'Automatize tarefas e economize horas de trabalho.',
        icon: {
          id: 2715,
          imageAlt: 'ícone de confirmação',
          imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
          width: null,
          height: null,
          image: null,
        },
      },
      {
        id: 54,
        featureTitle: 'Trabalhe com mais eficiência com gatilhos simples e inteligentes.',
        icon: {
          id: 2716,
          imageAlt: 'ícone de confirmação',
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
    id: 1407,
    text: `Usado por mais de ${USER_COUNT} usuários no mundo todo`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 2882,
    text: 'Por que procurar uma alternativa ao Typeform?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1267,
    header: 'Preço alto',
    body: 'O Typeform é um dos criadores de formulários mais caros, e isso dificulta o acesso a recursos avançados para pequenas empresas e equipes com orçamento apertado.',
    body_markdown:
      'O Typeform é um dos criadores de formulários mais caros, e isso dificulta o acesso a recursos avançados para pequenas empresas e equipes com orçamento apertado.',
    list: [],
  },
  {
    id: 1277,
    header: 'Limites do plano gratuito',
    body: 'A versão gratuita limita o número de perguntas e de respostas, muitas vezes não atende nem a pesquisas ou quizzes simples e obriga a trocar de plano mais cedo do que o esperado.',
    body_markdown:
      'A versão gratuita limita o número de perguntas e de respostas, muitas vezes não atende nem a pesquisas ou quizzes simples e obriga a trocar de plano mais cedo do que o esperado.',
    list: [],
  },
  {
    id: 1278,
    header: 'Recursos limitados nos planos mais baratos',
    body: 'Análise de abandono, formulários em vários idiomas e o rastreamento com o Google Analytics exigem o plano Business, que custa US$ 91 por mês cobrados anualmente.',
    body_markdown:
      'Análise de abandono, formulários em vários idiomas e o rastreamento com o Google Analytics exigem o plano Business, que custa US$ 91 por mês cobrados anualmente.',
    list: [],
  },
  {
    id: 1279,
    header: 'Preocupações com a privacidade dos dados',
    body: 'Todos os dados ficam nos servidores do Typeform, e o controle total sobre onde eles ficam só existe no nível Enterprise, o que preocupa organizações atentas à privacidade.',
    body_markdown:
      'Todos os dados ficam nos servidores do Typeform, e o controle total sobre onde eles ficam só existe no nível Enterprise, o que preocupa organizações atentas à privacidade.',
    list: [],
  },
  {
    id: 1280,
    header: 'Desvantagens de mostrar uma pergunta por vez',
    body: 'Algumas pessoas gostam, mas muitas acham lento e frustrante, porque fica difícil revisar ou editar várias respostas.',
    body_markdown:
      'Algumas pessoas gostam, mas muitas acham lento e frustrante, porque fica difícil revisar ou editar várias respostas.',
    list: [],
  },
]
const c4_title = [
  {
    id: 1413,
    text: 'Comparação dos planos gratuitos',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_title = [
  {
    id: 3056,
    text: 'E os recursos avançados?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_title = [
  {
    id: 1414,
    text: 'Comparação de preços',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
// Comparison tables, translated from pages/typeform-alternative.vue. Competitor facts and prices are copied from it.
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Planos gratuitos',
    title: c4_title,
    description: 'O que você recebe por US$ 0 em cada plataforma.',
    cols: [
      { key: 'fm-free', brand: 'Formester', plan: 'Free', us: true },
      { key: 'tf-free', brand: 'Typeform', plan: 'Free' },
    ],
    rows: [
      { label: 'Formulários', values: ['Ilimitados', 'Ilimitados'] },
      { label: 'Respostas', values: ['Ilimitadas', '10 por mês'] },
      { label: 'Lógica condicional', values: ['Mostrar ou ocultar perguntas', 'Incluída'] },
      { label: 'Campos ocultos', values: ['Incluídos', 'Incluídos'] },
      { label: 'Criação de formulários com IA', values: ['2 formulários por dia', 'Incluída'] },
      { label: 'Pagamentos com Stripe ou PayPal', values: ['Incluídos', 'Só em planos pagos'] },
      { label: 'Upload de arquivos', values: ['100 MB de armazenamento', 'Só em planos pagos'] },
      { label: 'Campo de assinatura', values: ['Incluído', 'Só em planos pagos'] },
      { label: 'Proteção contra spam com reCAPTCHA', values: ['Incluída', 'Só em planos pagos'] },
      { label: 'Análise de abandono', values: ['Incluída', 'A partir do Business, US$ 91/mês'] },
      { label: 'Remover a marca', values: ['A partir do Personal, US$ 12/mês', 'A partir do Plus, US$ 56/mês'] },
      { label: 'Baixar respostas', values: ['Exportação em CSV', 'Exportação para planilha'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Recursos avançados',
    title: c5_title,
    description: 'O plano mais barato que inclui cada recurso. Os preços são por mês, cobrados anualmente.',
    cols: [
      { key: 'fm', brand: 'Plano necessário', plan: 'Formester', label: 'Formester', us: true },
      { key: 'tf', brand: 'Plano necessário', plan: 'Typeform', label: 'Typeform' },
    ],
    rows: [
      { label: 'Domínio próprio', values: ['Business, US$ 45/mês', 'Só no Enterprise'] },
      { label: 'Formulários em vários idiomas', values: ['Business, US$ 45/mês', 'Business, US$ 91/mês'] },
      { label: 'Google Analytics e Tag Manager', values: ['Personal, US$ 12/mês', 'Business, US$ 91/mês'] },
      { label: 'Kit de marca', values: ['Personal, US$ 12/mês', 'Plus, US$ 56/mês'] },
      { label: 'Pagamentos', values: ['Free', 'Basic, US$ 28/mês'] },
      { label: 'Respostas parciais', values: ['Business, US$ 45/mês', 'Basic, US$ 28/mês'] },
      { label: 'Acesso à API', values: ['Business, US$ 45/mês', 'Free'] },
      { label: 'Suporte por chat ao vivo', values: ['Free', 'Plus, US$ 56/mês'] },
      { label: 'Suporte prioritário', values: ['Business, US$ 45/mês', 'Business, US$ 91/mês'] },
    ],
  },
  {
    id: 'pricing',
    eyebrow: 'Preços',
    title: c6_title,
    description:
      'Planos pagos lado a lado, em dólares americanos (USD). O Formester também tem um plano gratuito com respostas ilimitadas.',
    cols: [
      { key: 'tf-basic', brand: 'Typeform', plan: 'Basic' },
      { key: 'tf-plus', brand: 'Typeform', plan: 'Plus' },
      { key: 'tf-business', brand: 'Typeform', plan: 'Business' },
      { key: 'fm-personal', brand: 'Formester', plan: 'Personal', us: true },
      { key: 'fm-business', brand: 'Formester', plan: 'Business', us: true },
    ],
    rows: [
      { label: 'Preço por mês, cobrado anualmente', values: ['US$ 28', 'US$ 56', 'US$ 91', 'US$ 12', 'US$ 45'] },
      { label: 'Preço por mês, cobrado mensalmente', values: ['US$ 39', 'US$ 79', 'US$ 129', 'US$ 13', 'US$ 49'] },
      { label: 'Respostas incluídas por mês', values: ['100', '1.000', '10.000', 'Ilimitadas', 'Ilimitadas'] },
      { label: 'Usuários', values: ['1', '3', '5', '1', '25 membros da equipe'] },
      { label: 'Formulários', values: ['Ilimitados', 'Ilimitados', 'Ilimitados', 'Ilimitados', 'Ilimitados'] },
      { label: 'Armazenamento de arquivos', values: ['1 GB', '2 GB', '4 GB', '1 GB', '50 GB'] },
      { label: 'Remover a marca', values: ['Não incluído', 'Incluído', 'Incluído', 'Incluído', 'Incluído'] },
    ],
  },
]
const c7_itemList = [
  {
    id: 2051,
    title: 'Domínios próprios',
    description: 'Publique formulários no seu próprio domínio e entregue uma experiência com a sua marca.',
    description_markdown: null,
    icon: {
      id: 2722,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3782,
        name: '25785696.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '25785696_afa4df307a',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.95,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/25785696_afa4df307a.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:14:10.776Z',
        updatedAt: '2025-08-04T18:14:10.776Z',
      },
    },
    cardImage: {
      id: 2727,
      imageAlt: 'domínio próprio',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3926,
        name: '3_2 screen mockup (1).png',
        alternativeText: null,
        caption: null,
        width: 1174,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'large_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'large_3_2 screen mockup (1).png',
            path: null,
            size: 479.58,
            width: 1000,
            height: 991,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'small_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'small_3_2 screen mockup (1).png',
            path: null,
            size: 157.26,
            width: 500,
            height: 496,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'medium_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'medium_3_2 screen mockup (1).png',
            path: null,
            size: 304.74,
            width: 750,
            height: 744,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_3_2_screen_mockup_1_8fdc29c7b2.png',
            hash: 'thumbnail_3_2_screen_mockup_1_8fdc29c7b2',
            mime: 'image/png',
            name: 'thumbnail_3_2 screen mockup (1).png',
            path: null,
            size: 25.86,
            width: 157,
            height: 156,
          },
        },
        hash: '3_2_screen_mockup_1_8fdc29c7b2',
        ext: '.png',
        mime: 'image/png',
        size: 152.74,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_2_screen_mockup_1_8fdc29c7b2.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:06.467Z',
        updatedAt: '2025-09-03T01:29:06.467Z',
      },
    },
  },
  {
    id: 2053,
    title: 'Incorporação fácil',
    description: 'Adicione formulários a qualquer site com um trecho de código para copiar e colar.',
    description_markdown: null,
    icon: {
      id: 2723,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3780,
        name: '2.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '2_a478ca0bb9',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3.27,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_a478ca0bb9.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T17:58:22.034Z',
        updatedAt: '2025-08-04T17:58:22.034Z',
      },
    },
    cardImage: {
      id: 2729,
      imageAlt: 'formulário incorporado',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3917,
        name: '3.png',
        alternativeText: null,
        caption: null,
        width: 593,
        height: 582,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_3_decaab2d39.png',
            hash: 'small_3_decaab2d39',
            mime: 'image/png',
            name: 'small_3.png',
            path: null,
            size: 150.95,
            width: 500,
            height: 491,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_3_decaab2d39.png',
            hash: 'thumbnail_3_decaab2d39',
            mime: 'image/png',
            name: 'thumbnail_3.png',
            path: null,
            size: 21.23,
            width: 159,
            height: 156,
          },
        },
        hash: '3_decaab2d39',
        ext: '.png',
        mime: 'image/png',
        size: 37.79,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_decaab2d39.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:33.473Z',
        updatedAt: '2025-09-03T01:28:33.473Z',
      },
    },
  },
  {
    id: 2052,
    title: 'Tabela de envios',
    description: 'Gerencie todas as respostas em um painel simples e organizado.',
    description_markdown: null,
    icon: {
      id: 2724,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3785,
        name: '25785680.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '25785680_52367487a0',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1.78,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/25785680_52367487a0.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:17:52.340Z',
        updatedAt: '2025-08-04T18:17:52.340Z',
      },
    },
    cardImage: {
      id: 2728,
      imageAlt: 'envios do formulário',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3918,
        name: '2.png',
        alternativeText: null,
        caption: null,
        width: 593,
        height: 582,
        formats: {
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_2_fd98de152d.png',
            hash: 'small_2_fd98de152d',
            mime: 'image/png',
            name: 'small_2.png',
            path: null,
            size: 128.28,
            width: 500,
            height: 491,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_2_fd98de152d.png',
            hash: 'thumbnail_2_fd98de152d',
            mime: 'image/png',
            name: 'thumbnail_2.png',
            path: null,
            size: 21.94,
            width: 159,
            height: 156,
          },
        },
        hash: '2_fd98de152d',
        ext: '.png',
        mime: 'image/png',
        size: 32.84,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_fd98de152d.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:28:35.734Z',
        updatedAt: '2025-09-03T01:28:35.734Z',
      },
    },
  },
  {
    id: 2055,
    title: 'Lógica sem limites',
    description: 'Crie formulários mais inteligentes com ramificações, saltos e fluxos condicionais.',
    description_markdown: null,
    icon: {
      id: 2721,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3791,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '3_1533ef9e10',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 2.16,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_1533ef9e10.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T18:40:03.187Z',
        updatedAt: '2025-08-04T18:40:03.187Z',
      },
    },
    cardImage: {
      id: 2725,
      imageAlt: 'formulários dinâmicos',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3927,
        name: 'Frame 1171277235 (1).png',
        alternativeText: null,
        caption: null,
        width: 1186,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Frame_1171277235_1_c16d2e459b.png',
            hash: 'large_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'large_Frame 1171277235 (1).png',
            path: null,
            size: 467.48,
            width: 1000,
            height: 981,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Frame_1171277235_1_c16d2e459b.png',
            hash: 'small_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'small_Frame 1171277235 (1).png',
            path: null,
            size: 134.14,
            width: 500,
            height: 491,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Frame_1171277235_1_c16d2e459b.png',
            hash: 'medium_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'medium_Frame 1171277235 (1).png',
            path: null,
            size: 275.66,
            width: 750,
            height: 736,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Frame_1171277235_1_c16d2e459b.png',
            hash: 'thumbnail_Frame_1171277235_1_c16d2e459b',
            mime: 'image/png',
            name: 'thumbnail_Frame 1171277235 (1).png',
            path: null,
            size: 21.74,
            width: 159,
            height: 156,
          },
        },
        hash: 'Frame_1171277235_1_c16d2e459b',
        ext: '.png',
        mime: 'image/png',
        size: 135.6,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Frame_1171277235_1_c16d2e459b.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:07.487Z',
        updatedAt: '2025-09-03T01:29:07.487Z',
      },
    },
  },
  {
    id: 2054,
    title: 'Cresce com a sua equipe',
    description: 'Colabore, compartilhe o acesso e cresça sem esbarrar em limites de uso.',
    description_markdown: null,
    icon: {
      id: 2720,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3781,
        name: '3.svg',
        alternativeText: null,
        caption: null,
        width: 30,
        height: 30,
        formats: null,
        hash: '3_a6e59b0281',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3.45,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_a6e59b0281.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-08-04T17:59:10.101Z',
        updatedAt: '2025-08-04T17:59:10.101Z',
      },
    },
    cardImage: {
      id: 2726,
      imageAlt: 'colaboração em equipe',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3925,
        name: 'Frame 1171277237 (2).png',
        alternativeText: null,
        caption: null,
        width: 1186,
        height: 1164,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_Frame_1171277237_2_a21405b429.png',
            hash: 'large_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'large_Frame 1171277237 (2).png',
            path: null,
            size: 466.87,
            width: 1000,
            height: 981,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_Frame_1171277237_2_a21405b429.png',
            hash: 'small_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'small_Frame 1171277237 (2).png',
            path: null,
            size: 140.42,
            width: 500,
            height: 491,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_Frame_1171277237_2_a21405b429.png',
            hash: 'medium_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'medium_Frame 1171277237 (2).png',
            path: null,
            size: 281.6,
            width: 750,
            height: 736,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_Frame_1171277237_2_a21405b429.png',
            hash: 'thumbnail_Frame_1171277237_2_a21405b429',
            mime: 'image/png',
            name: 'thumbnail_Frame 1171277237 (2).png',
            path: null,
            size: 23.54,
            width: 159,
            height: 156,
          },
        },
        hash: 'Frame_1171277237_2_a21405b429',
        ext: '.png',
        mime: 'image/png',
        size: 109.78,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Frame_1171277237_2_a21405b429.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-03T01:29:06.157Z',
        updatedAt: '2025-09-03T01:29:06.157Z',
      },
    },
  },
]
const c7_heading = [
  {
    id: 2424,
    text: 'Por que escolher o Formester?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_title = [
  {
    id: 2421,
    text: 'Como trocar?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c8_itemList = [
  {
    id: 2056,
    title: 'Importar',
    description:
      'Cole o URL do seu Typeform ou use a IA para recriá-lo em segundos. Importe sem perder tempo nem esforço.',
    description_markdown:
      'Cole o URL do seu Typeform ou use a IA para recriá-lo em segundos. Importe sem perder tempo nem esforço.',
    icon: null,
    cardImage: {
      id: 2705,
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
    id: 2057,
    title: 'Personalizar',
    description:
      'Adicione logotipos, fontes e cores, ou publique no seu domínio. Faça cada formulário refletir a identidade da sua marca.',
    description_markdown:
      'Adicione logotipos, fontes e cores, ou publique no seu domínio. Faça cada formulário refletir a identidade da sua marca.',
    icon: null,
    cardImage: {
      id: 2706,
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
    id: 2058,
    title: 'Incorporar',
    description:
      'Compartilhe links, incorpore no seu site ou envie por e-mail. Acompanhe as respostas e conecte seus aplicativos favoritos.',
    description_markdown:
      'Compartilhe links, incorpore no seu site ou envie por e-mail. Acompanhe as respostas e conecte seus aplicativos favoritos.',
    icon: null,
    cardImage: {
      id: 2707,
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
const c9_title = [
  {
    id: 2420,
    text: 'Mais de 500 modelos gratuitos',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_button = {
  id: 1059,
  link: lp('/templates/'),
  text: 'Ver mais modelos',
  type: 'Primary',
  showArrow: null,
}
const c9_specificTemplate = [
  {
    id: 1694,
    text: 'general-job-application-form-17390',
  },
  {
    id: 1693,
    text: 'customer-feedback-form-31840',
  },
  {
    id: 1692,
    text: 'art-class-registration-form-29336',
  },
]
const c10_heading = [
  {
    id: 1406,
    text: 'Histórias de clientes',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c10_testimonials = [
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
      imageAlt: 'logotipo da Orion',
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
      'O gerador de formulários com IA do Formester mudou a rapidez com que criamos formulários. O construtor de arrastar e soltar, junto com modelos gerados por IA, me permite montar uma pesquisa ou enquete em minutos, não em horas. Lógica condicional, upload de arquivos e integrações sem atrito deixam a ferramenta muito versátil, e as opções de personalização fazem cada formulário combinar com a nossa marca. A equipe de suporte também é excepcional. É a única ferramenta de formulários e pesquisas que recomendamos',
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
      'Estamos no mercado há mais de trinta anos e nunca ficamos satisfeitos com os nossos formulários até encontrarmos o Formester. Agora, os nossos clientes gostam de preencher e enviar formulários online. Se você procura uma plataforma para criar formulários online... não procure mais: o Formester é o melhor. Seus clientes vão agradecer!',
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
      'Muito intuitivo, e as pesquisas ficam com aparência profissional logo de cara. O mais importante: pedi uma escala de avaliação personalizada e eles entregaram em poucas horas. Um suporte excelente, sem dúvida melhor que o do Jotform.',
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
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Eu diria que poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para tirar dúvidas, o que não acontece todo dia.',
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
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Passei muito tempo procurando um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software, e muitos eram difíceis de usar e demorados de aprender. Mas o Formester foi superfácil de configurar, e a usabilidade é perfeita! Recomendo muito!',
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
      'O Formester é uma das melhores ferramentas de pesquisa subestimadas que existem… É extremamente personalizável… O suporte deles é ótimo… Recomendo para quem procura uma alternativa aos criadores de formulários de sempre.',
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
]
const c11_title = [
  {
    id: 2422,
    text: 'Conecte com aplicativos poderosos!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c12_title = [
  {
    id: 2423,
    text: 'Feito para cada tarefa!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c12_usecase = [
  {
    id: 72,
    title: 'Coleta de feedback',
    description: 'Colete feedback online e offline. Resuma as respostas e tome decisões melhores.',
    image: {
      id: 3934,
      name: '1 1.png',
      alternativeText: null,
      caption: null,
      width: 682,
      height: 521,
      formats: {
        small: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_1_1_ac7717b4d8.png',
          hash: 'small_1_1_ac7717b4d8',
          mime: 'image/png',
          name: 'small_1 1.png',
          path: null,
          size: 351.25,
          width: 500,
          height: 382,
        },
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_1_1_ac7717b4d8.png',
          hash: 'thumbnail_1_1_ac7717b4d8',
          mime: 'image/png',
          name: 'thumbnail_1 1.png',
          path: null,
          size: 73.19,
          width: 204,
          height: 156,
        },
      },
      hash: '1_1_ac7717b4d8',
      ext: '.png',
      mime: 'image/png',
      size: 128.17,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_1_ac7717b4d8.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-03T01:40:08.609Z',
      updatedAt: '2025-09-03T01:40:08.609Z',
    },
  },
  {
    id: 71,
    title: 'Avaliação online',
    description: 'Crie quizzes ou provas avançados com correção automática para automatizar a avaliação.',
    image: {
      id: 3936,
      name: '6 1.png',
      alternativeText: null,
      caption: null,
      width: 682,
      height: 521,
      formats: {
        small: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_6_1_a1ce314aef.png',
          hash: 'small_6_1_a1ce314aef',
          mime: 'image/png',
          name: 'small_6 1.png',
          path: null,
          size: 445.28,
          width: 500,
          height: 382,
        },
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_6_1_a1ce314aef.png',
          hash: 'thumbnail_6_1_a1ce314aef',
          mime: 'image/png',
          name: 'thumbnail_6 1.png',
          path: null,
          size: 87.96,
          width: 204,
          height: 156,
        },
      },
      hash: '6_1_a1ce314aef',
      ext: '.png',
      mime: 'image/png',
      size: 178.77,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/6_1_a1ce314aef.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-03T01:40:08.983Z',
      updatedAt: '2025-09-03T01:40:08.983Z',
    },
  },
  {
    id: 74,
    title: 'Receba candidaturas',
    description:
      'Receba documentos e arquivos. Use lógica para filtrar e classificar os candidatos dentro do formulário.',
    image: {
      id: 3521,
      name: 'amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
      alternativeText: null,
      caption: null,
      width: 5472,
      height: 3648,
      formats: {
        large: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'large_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'large_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 107.44,
          width: 1000,
          height: 667,
        },
        small: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'small_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'small_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 35.32,
          width: 500,
          height: 333,
        },
        medium: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'medium_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'medium_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 68.62,
          width: 750,
          height: 500,
        },
        thumbnail: {
          ext: '.jpg',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
          hash: 'thumbnail_amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
          mime: 'image/jpeg',
          name: 'thumbnail_amy-hirschi-K0c8ko3e6AA-unsplash.jpg',
          path: null,
          size: 9.96,
          width: 234,
          height: 156,
        },
      },
      hash: 'amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602',
      ext: '.jpg',
      mime: 'image/jpeg',
      size: 5795.68,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/amy_hirschi_K0c8ko3e6_AA_unsplash_1a40f6f602.jpg',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-06-11T11:09:51.434Z',
      updatedAt: '2025-06-11T11:09:51.434Z',
    },
  },
  {
    id: 73,
    title: 'Receba pagamentos',
    description:
      'Aceite pagamentos seguros pelos seus formulários, acompanhe as transações e gerencie pedidos sem ferramentas extras.',
    image: {
      id: 3899,
      name: 'online payments.png',
      alternativeText: 'pagamentos online',
      caption: 'pagamentos online',
      width: 500,
      height: 333,
      formats: {
        thumbnail: {
          ext: '.png',
          url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_online_payments_dee4f23b6e.png',
          hash: 'thumbnail_online_payments_dee4f23b6e',
          mime: 'image/png',
          name: 'thumbnail_online payments.png',
          path: null,
          size: 64.16,
          width: 234,
          height: 156,
        },
      },
      hash: 'online_payments_dee4f23b6e',
      ext: '.png',
      mime: 'image/png',
      size: 58.3,
      url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/online_payments_dee4f23b6e.png',
      previewUrl: null,
      provider: 'aws-s3',
      provider_metadata: null,
      createdAt: '2025-09-01T03:13:33.239Z',
      updatedAt: '2025-09-01T03:13:33.239Z',
    },
  },
]
const c13_title = [
  {
    id: 1409,
    text: 'Perguntas frequentes',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c13_faqList = [
  {
    id: 1086,
    header: 'Posso manter o mesmo visual do Typeform?',
    body: 'Você pode fazer até mais. No Formester, você personaliza por completo o layout, as cores, as fontes e até o seu próprio domínio.',
    body_markdown:
      'Você pode fazer até mais. No Formester, você personaliza por completo o layout, as cores, as fontes e até o seu próprio domínio.\n\n',
    list: [],
  },
  {
    id: 1087,
    header: 'O Formester tem os mesmos recursos do Typeform?',
    body: 'O Formester cobre os principais recursos que as equipes usam no Typeform, como lógica, campos ocultos, pagamentos e incorporação. Ele também traz um campo de assinatura em todos os planos e documentos em PDF gerados a partir dos envios no plano Business.\n\n',
    body_markdown:
      'O Formester cobre os principais recursos que as equipes usam no Typeform, como lógica, campos ocultos, pagamentos e incorporação. Ele também traz um campo de assinatura em todos os planos e documentos em PDF gerados a partir dos envios no plano Business.\n\n',
    list: [],
  },
  {
    id: 1088,
    header: 'E se eu já criei todos os meus formulários no Typeform?',
    body: 'Você pode importá-los para a sua conta do Formester com facilidade, no fluxo de criação de formulários.\n\n',
    body_markdown:
      'Você pode importá-los para a sua conta do Formester com facilidade, no fluxo de criação de formulários.\n\n',
    list: [],
  },
  {
    id: 1092,
    header: 'Meus formulários vão ter aparência profissional?',
    body: 'Com certeza. Os formulários do Formester são limpos, funcionam bem no celular e combinam com a sua marca.\n\n',
    body_markdown:
      'Com certeza. Os formulários do Formester são limpos, funcionam bem no celular e combinam com a sua marca.\n\n',
    list: [],
  },
  {
    id: 1089,
    header: 'Que tipo de suporte eu vou ter?',
    body: 'Você recebe ajuda de verdade, de pessoas de verdade. Sem robôs e sem demora: só respostas quando você precisa.',
    body_markdown:
      'Você recebe ajuda de verdade, de pessoas de verdade. Sem robôs e sem demora: só respostas quando você precisa.',
    list: [],
  },
  {
    id: 1090,
    header: 'Posso testar o Formester antes de pagar?',
    body: 'Pode. O plano Free do Formester inclui formulários e respostas ilimitados, upload de arquivos e recebimento de pagamentos. A lógica básica para mostrar ou ocultar perguntas também é gratuita, e a lógica avançada começa no plano Personal.',
    body_markdown:
      'Pode. O plano Free do Formester inclui formulários e respostas ilimitados, upload de arquivos e recebimento de pagamentos. A lógica básica para mostrar ou ocultar perguntas também é gratuita, e a lógica avançada começa no plano Personal.',
    list: [],
  },
  {
    id: 1091,
    header: 'O que torna o Formester melhor que o Typeform?',
    body: 'Mais controle, preço melhor, configuração mais fácil e suporte de verdade. Você não é só mais um usuário: você é bem atendido.',
    body_markdown:
      'Mais controle, preço melhor, configuração mais fácil e suporte de verdade. Você não é só mais um usuário: você é bem atendido.',
    list: [],
  },
]
const c14_ctaValue = {
  id: 67,
  description:
    'Tenha acesso a IA avançada, formulários ilimitados e muito mais. Veja os preços para saber os detalhes.',
  type: 'default',
  createdAt: '2024-11-04T07:07:43.916Z',
  updatedAt: '2025-06-12T18:47:31.840Z',
  publishedAt: '2024-11-04T07:08:18.018Z',
  locale: 'en',
  title: [
    {
      id: 393,
      text: 'Pronto para criar o seu formulário perfeito?',
      highlight: false,
      color: null,
      bold: null,
    },
  ],
  buttons: [
    {
      id: 338,
      link: 'https://app.formester.com/users/sign_up?locale=pt',
      text: 'Comece grátis!',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}

const TITLE = 'Alternativa ao Typeform grátis: mais por menos | Formester'
const DESCRIPTION =
  'Formester é uma alternativa grátis ao Typeform: criação com IA, design livre, domínio próprio e todos os tipos de campo sem paywall. Compare os preços.'

useLocalizedHead()

useHead({
  title: TITLE,
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2025-09-24T00:59:03.370Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: PAGE_URL,
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Logo do Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: PAGE_URL,
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Logo do Formester',
    },
    {
      hid: 'twitter:card',
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      hid: 'apple-mobile-web-app-title',
      name: 'apple-mobile-web-app-title',
      content: 'Formester',
    },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'alternativa ao typeform, alternativa ao typeform grátis, melhor alternativa ao typeform, typeform alternativa, typeform grátis, criar formulário online',
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/typeform-alternative.css"></style>
