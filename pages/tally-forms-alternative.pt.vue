<template>
  <div>
    <HeroTabShowcase
      description="Uma alternativa ao Tally com personalização avançada, lógica poderosa e espaço para crescer em qualquer negócio."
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

    <section v-for="tbl in compareTables" :id="tbl.id" :key="tbl.id" class="tfa-compare page-component-item">
      <div class="tfa-compare__inner">
        <SectionHeader :eyebrow="tbl.eyebrow" :title="tbl.title" :description="tbl.description" />
        <table class="tfa-table">
          <thead>
            <tr>
              <th scope="col"><span class="tfa-sr">Recurso</span></th>
              <th v-for="col in tbl.cols" :key="col.label" scope="col" :class="{ 'tfa-us': col.us }">
                {{ col.label }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in tbl.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td v-for="(col, i) in tbl.cols" :key="col.label" :data-label="col.label" :class="{ 'tfa-us': col.us }">
                {{ row.values[i] }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <SimpleStepsCreate :title="c7_title" :itemList="c7_itemList" class="page-component-item" />

    <MostUsedFeatures :itemList="c8_itemList" :heading="c8_heading" class="page-component-item" />

    <TestimonialsV2
      note="Os depoimentos foram traduzidos do inglês."
      description="Veja o que nossos clientes dizem sobre a experiência com o Formester!"
      version="home"
      :heading="c9_heading"
      :testimonials="c9_testimonials"
      class="page-component-item"
    />

    <FaqSection :title="c10_title" :faqList="c10_faqList" class="page-component-item" />

    <Trustbadges :title="c11_title" :badges="c11_badges" class="page-component-item" />

    <CallToActionSection :ctaValue="c12_ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.pt'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroTabShowcase from '@/components/home/HeroTabShowcase/HeroTabShowcase.vue'
import MostUsedFeatures from '@/components/home/MostUsedFeatures.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import SimpleStepsCreate from '@/components/features/SimpleStepsCreate.vue'
import StandoutFeatureDetail from '@/components/features/StandoutFeatureDetail.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c0_title = [
  {
    id: 2508,
    text: 'Formester, uma alternativa ao Tally grátis ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c0_button = [
  {
    id: 1091,
    link: 'https://app.formester.com/users/sign_up?locale=pt',
    text: 'Comece grátis!',
    type: 'Primary',
    showArrow: null,
  },
]
const c0_clickTriggers = []
const c0_tabCardContent = [
  {
    id: 72,
    navTitle: 'Criador de formulários com IA',
    title: 'Crie formulários na hora',
    image: {
      id: 2899,
      imageAlt: 'captura de tela do criador de formulários com IA do Formester',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3982,
        name: '1.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '1_59b374ccda',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1300.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_59b374ccda.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:14:58.813Z',
        updatedAt: '2025-09-18T13:14:58.813Z',
      },
    },
    feature: [
      {
        id: 86,
        featureTitle: 'Use a IA para criar e editar formulários em segundos, sem trabalho manual.',
        icon: {
          id: 2909,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 81,
        featureTitle: 'Gere quizzes, pesquisas e formulários de captação de leads automaticamente.',
        icon: {
          id: 2910,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 87,
        featureTitle: 'Economize horas em comparação com montar formulários à mão.',
        icon: {
          id: 2911,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
  {
    id: 73,
    navTitle: 'Suporte a vários idiomas',
    title: 'Personalize cada detalhe',
    image: {
      id: 2900,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3983,
        name: '2.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: '2_9858e4a848',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 1285.31,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_9858e4a848.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-18T13:15:18.791Z',
        updatedAt: '2025-09-18T13:15:18.791Z',
      },
    },
    feature: [
      {
        id: 79,
        featureTitle: 'Use modelos totalmente personalizáveis para qualquer finalidade.',
        icon: {
          id: 2903,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 85,
        featureTitle: 'Ajuste campos, layouts e identidade visual ao seu estilo.',
        icon: {
          id: 2904,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 83,
        featureTitle: 'Controle fontes, cores e logotipos para um visual profissional.',
        icon: {
          id: 2905,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
  {
    id: 71,
    navTitle: 'PDF e upload de arquivos',
    title: 'Ganhe tempo com modelos prontos',
    image: {
      id: 2901,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4000,
        name: 'CustomPDFs.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Custom_PD_Fs_540a7f8924',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 5222.94,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Custom_PD_Fs_540a7f8924.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:49.468Z',
        updatedAt: '2025-09-19T02:23:49.468Z',
      },
    },
    feature: [
      {
        id: 82,
        featureTitle: 'Use modelos gratuitos e prontos para cada necessidade.',
        icon: {
          id: 2906,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 84,
        featureTitle: 'Publique pesquisas, quizzes ou formulários em minutos.',
        icon: {
          id: 2907,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 80,
        featureTitle: 'Não comece do zero nos casos de uso mais comuns.',
        icon: {
          id: 2908,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
  {
    id: 74,
    navTitle: 'Trabalho em equipe',
    title: 'Colete e gerencie com eficiência',
    image: {
      id: 2902,
      imageAlt: 'Colete e gerencie com eficiência',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3998,
        name: 'Collaboration.svg',
        alternativeText: null,
        caption: null,
        width: 644,
        height: 430,
        formats: null,
        hash: 'Collaboration_c73d6f0d4c',
        ext: '.svg',
        mime: 'image/svg+xml',
        size: 3004.76,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Collaboration_c73d6f0d4c.svg',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-19T02:23:23.032Z',
        updatedAt: '2025-09-19T02:23:23.032Z',
      },
    },
    feature: [
      {
        id: 88,
        featureTitle: 'Acompanhe as respostas em tempo real e evite spam.',
        icon: {
          id: 2912,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 89,
        featureTitle: 'Envie notificações automáticas para você e para quem respondeu.',
        icon: {
          id: 2913,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
      {
        id: 90,
        featureTitle: 'Receba cada envio e mantenha tudo organizado sem esforço.',
        icon: {
          id: 2914,
          imageAlt: null,
          imageUrl: null,
          width: null,
          height: null,
          image: {
            id: 3879,
            name: 'check icon.png',
            alternativeText: 'ícone de confirmação',
            caption: 'ícone de confirmação',
            width: 50,
            height: 50,
            formats: null,
            hash: 'check_icon_79357fa908',
            ext: '.png',
            mime: 'image/png',
            size: 0.5,
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_icon_79357fa908.png',
            previewUrl: null,
            provider: 'aws-s3',
            provider_metadata: null,
            createdAt: '2025-08-29T03:53:54.469Z',
            updatedAt: '2025-08-29T03:53:54.469Z',
          },
        },
      },
    ],
  },
]
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 2477,
    text: `Junte-se a mais de ${USER_COUNT} usuários satisfeitos`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []
const c3_title = [
  {
    id: 2859,
    text: 'Por que procurar uma alternativa ao Tally?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c3_faqList = [
  {
    id: 1265,
    header: 'E-mails para quem respondeu no plano gratuito',
    body: 'O plano gratuito do Tally tem formulários e envios ilimitados, mas e-mails para quem respondeu e análise de abandono exigem o Tally Pro, a US$ 24/mês. Os dois fazem parte do plano gratuito do Formester.',
    body_markdown:
      'O plano gratuito do Tally tem formulários e envios ilimitados, mas e-mails para quem respondeu e análise de abandono exigem o Tally Pro, a US$ 24/mês. Os dois fazem parte do plano gratuito do Formester.',
    list: [],
  },
  {
    id: 1295,
    header: 'Personalização avançada limitada',
    body: 'Design, identidade visual, CSS personalizado e opções de domínio são limitados no Tally. No Formester, você controla todo o visual dos formulários e cria formulários bem acabados, com a cara da sua marca.',
    body_markdown:
      'Design, identidade visual, CSS personalizado e opções de domínio são limitados no Tally. No Formester, você controla todo o visual dos formulários e cria formulários bem acabados, com a cara da sua marca.',
    list: [],
  },
  {
    id: 1296,
    header: 'PDFs a partir dos envios',
    body: 'O Formester Business transforma cada envio em um PDF com o seu próprio layout, como um contrato preenchido ou um resumo de cadastro. Custa US$ 45/mês, cobrados anualmente.',
    body_markdown:
      'O Formester Business transforma cada envio em um PDF com o seu próprio layout, como um contrato preenchido ou um resumo de cadastro. Custa US$ 45/mês, cobrados anualmente.',
    list: [],
  },
  {
    id: 1297,
    header: 'Preço menor para os upgrades mais comuns',
    body: 'Remover a marca e adicionar o rastreamento do GA4 custam US$ 12/mês no Formester Personal e US$ 24/mês no Tally Pro, cobrados anualmente. O Formester Personal também verifica os e-mails de quem responde, recurso que o Tally reserva ao Business, a US$ 74/mês.',
    body_markdown:
      'Remover a marca e adicionar o rastreamento do GA4 custam US$ 12/mês no Formester Personal e US$ 24/mês no Tally Pro, cobrados anualmente. O Formester Personal também verifica os e-mails de quem responde, recurso que o Tally reserva ao Business, a US$ 74/mês.',
    list: [],
  },
  {
    id: 1298,
    header: 'Coleta de dados e análises',
    body: 'O Tally oferece relatórios básicos, mas o Formester traz análises avançadas, informações em tempo real e visualização de dados, para você entender as respostas a fundo e tomar decisões bem embasadas.',
    body_markdown:
      'O Tally oferece relatórios básicos, mas o Formester traz análises avançadas, informações em tempo real e visualização de dados, para você entender as respostas a fundo e tomar decisões bem embasadas.',
    list: [],
  },
]
const c4_title = [
  {
    id: 1608,
    text: 'Qual é a diferença?',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c4_itemList = [
  {
    id: 1963,
    title: 'Formester ',
    description:
      'O Formester é um criador de formulários com IA e recursos avançados, como lógica condicional, upload de arquivos e formulários de várias páginas. Gerencie toda a sua equipe com facilidade. É a alternativa ideal ao Tally para empresas que levam formulários a sério.',
    description_markdown:
      'O Formester é um criador de formulários com IA e recursos avançados, como lógica condicional, upload de arquivos e formulários de várias páginas. Gerencie toda a sua equipe com facilidade. É a alternativa ideal ao Tally para empresas que levam formulários a sério.',
    icon: null,
    cardImage: {
      id: 2502,
      imageAlt: 'captura de tela do criador de formulários do Formester',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Landing_Page_d9ed9426b5.svg',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 1962,
    title: 'Tally.so',
    description:
      'O Tally é um criador de formulários com formulários e envios ilimitados no plano gratuito. Remover a marca, usar domínio próprio, ter membros na equipe e receber envios parciais exigem o Tally Pro, a US$ 24/mês cobrados anualmente.',
    description_markdown:
      'O Tally é um criador de formulários com formulários e envios ilimitados no plano gratuito. Remover a marca, usar domínio próprio, ter membros na equipe e receber envios parciais exigem o Tally Pro, a US$ 24/mês cobrados anualmente.',
    icon: null,
    cardImage: {
      id: 2503,
      imageAlt: 'captura de tela do criador de formulários do tally.so',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 3947,
        name: 'captura de tela do criador de formulários do tally.so.png',
        alternativeText: 'captura de tela do criador de formulários do tally.so',
        caption: 'captura de tela do criador de formulários do tally.so',
        width: 1710,
        height: 1413,
        formats: {
          large: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/large_image_5_8fe5c74382.png',
            hash: 'large_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'large_image 5.png',
            path: null,
            size: 215.89,
            width: 1000,
            height: 826,
          },
          small: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/small_image_5_8fe5c74382.png',
            hash: 'small_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'small_image 5.png',
            path: null,
            size: 67.21,
            width: 500,
            height: 413,
          },
          medium: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/medium_image_5_8fe5c74382.png',
            hash: 'medium_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'medium_image 5.png',
            path: null,
            size: 134.83,
            width: 750,
            height: 620,
          },
          thumbnail: {
            ext: '.png',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_image_5_8fe5c74382.png',
            hash: 'thumbnail_image_5_8fe5c74382',
            mime: 'image/png',
            name: 'thumbnail_image 5.png',
            path: null,
            size: 14.49,
            width: 189,
            height: 156,
          },
        },
        hash: 'image_5_8fe5c74382',
        ext: '.png',
        mime: 'image/png',
        size: 168.21,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/image_5_8fe5c74382.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-09-08T03:30:32.972Z',
        updatedAt: '2025-09-08T03:30:42.971Z',
      },
    },
  },
]
const compareTables = [
  {
    id: 'free-plan',
    eyebrow: 'Planos gratuitos',
    title: [
      { text: 'Comparação dos ', highlight: false },
      { text: 'planos gratuitos', highlight: true },
    ],
    description: '',
    cols: [{ label: 'Formester Free', us: true }, { label: 'Tally Free' }],
    rows: [
      { label: 'Formulários', values: ['Ilimitados', 'Ilimitados'] },
      { label: 'Respostas', values: ['Ilimitadas', 'Ilimitadas'] },
      { label: 'Criação de formulários com IA', values: ['Incluída, 2 formulários por dia', 'Incluída'] },
      { label: 'Lógica condicional', values: ['Mostrar ou ocultar perguntas', 'Incluída'] },
      { label: 'Assinaturas', values: ['Incluídas', 'Incluídas'] },
      { label: 'Pagamentos', values: ['Stripe, PayPal e Authorize.Net', 'Stripe'] },
      { label: 'Upload de arquivos', values: ['100 MB de armazenamento no total', 'Até 10 MB por arquivo'] },
      {
        label: 'Encerrar o formulário ao atingir um limite de respostas ou uma data',
        values: ['Incluído', 'Incluído'],
      },
      { label: 'E-mails para quem respondeu', values: ['Incluídos', 'Plano Pro, US$ 24/mês'] },
      { label: 'Análise de abandono', values: ['Incluída', 'Plano Pro, US$ 24/mês'] },
      { label: 'Google Sheets', values: ['1 planilha conectada', 'Incluído'] },
      { label: 'Webhooks', values: ['1 webhook', 'Incluídos'] },
    ],
  },
  {
    id: 'advanced-features',
    eyebrow: 'Recursos pagos',
    title: [
      { text: 'E os ', highlight: false },
      { text: 'recursos avançados?', highlight: true },
    ],
    description:
      'Preços em dólares americanos (USD) por mês, cobrados anualmente. Todos os preços estão em dólares americanos (USD).',
    cols: [{ label: 'Formester', us: true }, { label: 'Tally' }],
    rows: [
      {
        label: 'Planos pagos',
        values: [
          'Personal US$ 12 (US$ 13 no mensal), Business US$ 45 (US$ 49 no mensal)',
          'Pro US$ 24 (US$ 29 no mensal), Business US$ 74 (US$ 89 no mensal)',
        ],
      },
      { label: 'Remover a marca', values: ['Personal, US$ 12/mês', 'Pro, US$ 24/mês'] },
      {
        label: 'Rastreamento de análises',
        values: ['Personal, US$ 12/mês (GA4 e Google Tag Manager)', 'Pro, US$ 24/mês (GA4 e Meta Pixel)'],
      },
      { label: 'Verificação do e-mail de quem responde', values: ['Personal, US$ 12/mês', 'Business, US$ 74/mês'] },
      { label: 'Domínio próprio', values: ['Business, US$ 45/mês', 'Pro, US$ 24/mês'] },
      { label: 'Membros da equipe', values: ['25 no Business, US$ 45/mês', 'Ilimitados no Pro, US$ 24/mês'] },
      { label: 'Envios parciais', values: ['Business, US$ 45/mês', 'Pro, US$ 24/mês'] },
      {
        label: 'Uploads de arquivos maiores',
        values: ['1 GB no Personal, 50 GB no Business', 'Sem limite de tamanho por arquivo no Pro, US$ 24/mês'],
      },
      {
        label: 'PDF de cada envio',
        values: [
          'PDF personalizado com o seu próprio layout, Business, US$ 45/mês',
          'Exportação em PDF no layout do formulário, Free',
        ],
      },
      { label: 'Acesso à API', values: ['Business, US$ 45/mês', 'Free'] },
    ],
  },
]
const c7_title = [
  {
    id: 2506,
    text: 'Como migrar?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_itemList = [
  {
    id: 2080,
    title: 'Crie ou importe',
    description:
      'O Formester ajuda você a começar mais rápido que o Tally. Use a IA para criar formulários em segundos ou importe seus Google Forms sem complicação.',
    description_markdown: null,
    icon: null,
    cardImage: {
      id: 2888,
      imageAlt: 'captura de tela do criador de formulários do Formester',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_105_5b6d5586e0.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2081,
    title: 'Personalize os campos',
    description:
      'Ao contrário do Tally, o Formester dá a você controle total. Arraste e solte campos, adicione lógica, ajuste layouts e aplique a sua marca para deixar os formulários com a sua cara.',
    description_markdown:
      'Ao contrário do Tally, o Formester dá a você controle total. Arraste e solte campos, adicione lógica, ajuste layouts e aplique a sua marca para deixar os formulários com a sua cara.',
    icon: null,
    cardImage: {
      id: 2889,
      imageAlt: 'captura de tela do criador de formulários do Formester',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_103_fbf4745295.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2082,
    title: 'Receba envios',
    description:
      'Compartilhe seus formulários e reúna respostas em tempo real. Acompanhe análises avançadas, veja em que ponto as pessoas desistem e envie notificações automáticas.',
    description_markdown:
      'Compartilhe seus formulários e reúna respostas em tempo real. Acompanhe análises avançadas, veja em que ponto as pessoas desistem e envie notificações automáticas.',
    icon: null,
    cardImage: {
      id: 2890,
      imageAlt: 'captura de tela do criador de formulários do Formester',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/Group_104_2494059987.png',
      width: null,
      height: null,
      image: null,
    },
  },
]
const c8_itemList = [
  {
    id: 2089,
    title: 'Identidade visual própria',
    description:
      'Faça cada formulário parecer seu. Personalize logotipos, cores, fontes e layouts para que seus formulários combinem com a sua marca.',
    description_markdown: null,
    icon: {
      id: 2894,
      imageAlt: 'ícone de caneta',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/pen_aab0275ee2.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2897,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/1_03e1f049a6.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2090,
    title: 'Proteção inteligente contra spam',
    description:
      'Mantenha seus envios limpos. O Formester usa IA para bloquear spam e proteger seus formulários sem configuração extra.',
    description_markdown: null,
    icon: {
      id: 2891,
      imageAlt: 'ícone de formulário',
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/form_29962eaefb.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2898,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/2_fd98de152d.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2088,
    title: 'Notificações automáticas',
    description:
      'Fique por dentro de tudo. Envie e-mails personalizados para você e para quem respondeu, com notificações condicionais e automáticas a cada envio.',
    description_markdown: null,
    icon: {
      id: 2893,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/check_6dcfe8a588.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2896,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/3_decaab2d39.png',
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 2087,
    title: 'Análises avançadas',
    description:
      'Saiba o que funciona. Acompanhe os pontos de abandono, o comportamento das pessoas e o desempenho de cada campo para otimizar seus formulários. Essas informações não estão disponíveis nos planos gratuitos do Tally.',
    description_markdown:
      'Saiba o que funciona. Acompanhe os pontos de abandono, o comportamento das pessoas e o desempenho de cada campo para otimizar seus formulários. Essas informações não estão disponíveis nos planos gratuitos do Tally.',
    icon: {
      id: 2892,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/analytics_49e5ccdd6d.svg',
      width: null,
      height: null,
      image: null,
    },
    cardImage: {
      id: 2895,
      imageAlt: null,
      imageUrl: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4_fa90be04fa.png',
      width: null,
      height: null,
      image: null,
    },
  },
]
const c8_heading = [
  {
    id: 2507,
    text: 'Por que escolher o Formester?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_heading = [
  {
    id: 1598,
    text: 'Histórias de clientes',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c9_testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'Testei uns 4 criadores de quiz para o nosso funil de captação de leads antes deste e, sinceramente, é o único que não acabei odiando. A IA fez a maior parte do trabalho e a personalização realmente funciona.',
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
      'O gerador de formulários com IA do Formester mudou a rapidez com que criamos formulários. O criador de arrastar e soltar, junto com os modelos gerados por IA, me permite montar uma pesquisa ou enquete em minutos, não em horas. Lógica condicional, upload de arquivos e integrações sem atritos o tornam muito versátil, e as opções de personalização deixam cada formulário alinhado à nossa marca. A equipe de suporte também é excepcional. É a única ferramenta de formulários e pesquisas que recomendamos',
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
      'Estamos no mercado há mais de trinta anos e nunca ficamos satisfeitos com nossos formulários até conhecer o Formester. Hoje, nossos clientes realmente gostam de preencher e enviar formulários online. Se você procura uma plataforma para criar formulários online, não procure mais: o Formester é o melhor. Seus clientes vão agradecer!',
    createdAt: '2025-06-29T23:31:21.818Z',
    updatedAt: '2025-10-31T04:02:08.868Z',
    publishedAt: '2025-06-29T23:31:27.535Z',
    companyLogo: {
      id: 3651,
      imageAlt: 'logotipo da PixelWorks',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4093,
        name: 'pixelworks-logo.png',
        alternativeText: 'logotipo da PixelWorks',
        caption: 'logotipo da PixelWorks',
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
      imageAlt: 'logotipo do TEDx',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'logotipo do TEDx',
        caption: 'logotipo do TEDx',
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
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'O Formester é muito fácil de usar e é uma alternativa excepcional ao Typeform. Usamos para chamada de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'foto da Vue Conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'foto da Vue Conference',
        caption: 'foto da Vue Conference',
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
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Muito intuitivo, e as pesquisas ficam com aparência profissional logo de cara. O mais importante: pedi uma escala de avaliação personalizada e eles entregaram em poucas horas. Um suporte excelente, muito melhor que o do Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'logotipo da SummitCloud',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'logotipo da SummitCloud',
        caption: 'logotipo da SummitCloud',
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
]
const c10_title = [
  {
    id: 1609,
    text: 'Perguntas frequentes',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c10_faqList = [
  {
    id: 1146,
    header: 'Por que o Formester é uma alternativa melhor ao Tally.so?',
    body: 'O Formester é a ferramenta certa para empresas que precisam de recursos avançados. Ele oferece lógica condicional, upload de arquivos e controle total sobre a criação de formulários e sobre os envios.',
    body_markdown:
      'O Formester é a ferramenta certa para empresas que precisam de recursos avançados. Ele oferece lógica condicional, upload de arquivos e controle total sobre a criação de formulários e sobre os envios.',
    list: [],
  },
  {
    id: 1147,
    header: 'Posso migrar do Tally para o Formester?',
    body: 'Sim. Você pode recriar seus formulários com facilidade usando nosso criador de arrastar e soltar, os campos inteligentes e o plano gratuito para começar.',
    body_markdown:
      'Sim. Você pode recriar seus formulários com facilidade usando nosso criador de arrastar e soltar, os campos inteligentes e o plano gratuito para começar.',
    list: [],
  },
  {
    id: 1145,
    header: 'O Formester serve para empresas com equipes?',
    body: 'Com certeza. Nossa plataforma de criação de formulários permite que as equipes controlem totalmente o acesso, os envios e a colaboração. Isso é diferente de muitos criadores de formulários online básicos.',
    body_markdown:
      'Com certeza. Nossa plataforma de criação de formulários permite que as equipes controlem totalmente o acesso, os envios e a colaboração. Isso é diferente de muitos criadores de formulários online básicos.',
    list: [],
  },
  {
    id: 1148,
    header: 'Preciso de conhecimentos técnicos para usar o Formester?',
    body: 'De jeito nenhum. Criar formulários no Formester é simples, com as ferramentas de arrastar e soltar, os recursos de IA e o suporte em tempo real para orientar você.',
    body_markdown:
      'De jeito nenhum. Criar formulários no Formester é simples, com as ferramentas de arrastar e soltar, os recursos de IA e o suporte em tempo real para orientar você.',
    list: [],
  },
]
const c11_title = [
  {
    id: 1599,
    text: 'Usado por mais de',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 1600,
    text: ` ${USER_COUNT} `,
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 1601,
    text: 'usuários no mundo todo',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c11_badges = []
const c12_ctaValue = {
  id: 67,
  description: 'Tenha acesso a IA avançada, formulários ilimitados e muito mais. Veja os preços para mais detalhes.',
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
      link: 'https://app.formester.com/users/sign_up?locale=pt',
      text: 'Comece grátis!',
      type: 'Primary',
      showArrow: null,
    },
  ],
  localizations: [],
}

const PAGE_URL = 'https://formester.com/pt/alternativa-ao-tally/'
const TITLE = 'Alternativa ao Tally grátis e mais completa | Formester'
const DESCRIPTION =
  'Procurando uma alternativa ao Tally? O Formester tem IA, lógica condicional, upload de arquivos e plano gratuito sem limite de formulários e respostas.'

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
      content: '2025-09-24T02:24:41.267Z',
    },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png',
    },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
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
        'alternativa ao tally, alternativa ao tally grátis, tally alternativa, tally forms, tally.so preços, criador de formulários online',
    },
  ],
})
</script>

<style scoped src="../assets/css/pages/tally-forms-alternative.css"></style>
