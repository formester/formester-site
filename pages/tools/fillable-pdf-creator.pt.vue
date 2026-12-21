<template>
  <div class="fpc">
    <!-- Hero: the tool is the hero -->
    <section class="fpc-hero page-component-item">
      <div class="fpc-hero__glow" aria-hidden="true"></div>
      <div class="fpc-hero__inner">
        <SectionHeader
          tag="h1"
          size="xl"
          eyebrow="Ferramenta grátis · roda no seu navegador"
          :title="[{ text: 'Criar PDF editável:' }, { text: 'deixe seu PDF preenchível, grátis', highlight: true }]"
          description="Para criar um PDF editável, adicione campos de texto, caixas de seleção, listas suspensas e campos de assinatura a qualquer PDF, ou monte um formulário a partir de uma página em branco. Sem cadastro, sem marca d’água. Seu arquivo nunca sai desta aba."
          spacing="none"
        />

        <div class="fpc-hero__tool">
          <ClientOnly>
            <FillablePdfEditor @started="toolStarted = true" @closed="toolStarted = false" />
            <template #fallback>
              <div class="fpc-skeleton" aria-hidden="true">
                <div class="fpc-skeleton__drop"></div>
                <div class="fpc-skeleton__card"></div>
              </div>
            </template>
          </ClientOnly>
        </div>

        <div class="fpc-strip">
          <span class="fpc-strip__text"
            >Quer que as pessoas preencham online e que todas as respostas fiquem em um só lugar? Envie um link em vez
            de um arquivo.</span
          >
          <FButton variant="primary" size="sm" :href="stripHref" @click="stripClick"
            >Transformar em formulário online</FButton
          >
        </div>

        <ul class="fpc-trust">
          <li>
            <Lock :size="20" /><span><strong>Privado.</strong> Nada é enviado.</span>
          </li>
          <li>
            <CircleCheck :size="20" /><span><strong>Sem cadastro.</strong> Download imediato.</span>
          </li>
          <li>
            <Infinity :size="20" /><span><strong>Sem marca d’água.</strong> Sem limite por hora.</span>
          </li>
          <li>
            <FileCheck :size="20" /><span><strong>Campos de verdade.</strong> Funciona em qualquer leitor.</span>
          </li>
        </ul>
        <button type="button" class="fpc-bookmark" @click="bookmark">
          <Bookmark :size="16" />
          <span>{{ bookmarkMsg || 'Salve esta ferramenta nos favoritos para a próxima vez' }}</span>
        </button>
      </div>
    </section>

    <!-- How it works -->
    <CardGrid
      class="page-component-item"
      eyebrow="Como criar um PDF editável"
      :title="[{ text: 'Três passos, cerca de dois minutos.' }]"
      description="Sem Acrobat, sem conta, sem instalar nada."
      :columns="3"
      :cards="howCards"
    />

    <!-- Field types -->
    <section class="fpc-fields page-component-item">
      <div class="fpc-fields__inner">
        <SectionHeader
          eyebrow="Todos os tipos de campo que um formulário PDF pode ter"
          :title="[{ text: 'Campos AcroForm de verdade, não desenhos' }]"
          description="Cada campo é gravado como um elemento interativo de verdade, então funciona no Acrobat, no Preview do macOS, no Chrome, no Firefox e em celulares."
        />
        <div class="fpc-fields__grid">
          <article v-for="f in fieldTypes" :key="f.name" class="fpc-field">
            <span class="fpc-field__icon" :style="{ background: f.bg, color: f.fg }"
              ><component :is="f.icon" :size="18"
            /></span>
            <h3>{{ f.name }}</h3>
            <p>{{ f.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Bridge to the product -->
    <section class="fpc-bridge page-component-item">
      <div class="fpc-bridge__inner">
        <div class="fpc-bridge__copy">
          <SectionHeader
            align="left"
            eyebrow="Depois do PDF"
            :title="[{ text: 'Seu PDF já é editável? Pare de coletar PDFs por e-mail.' }]"
            description="Envie um link do Formester em vez de um arquivo. As pessoas preenchem em qualquer dispositivo, todas as respostas chegam a um só lugar e você pode receber seu PDF preenchido automaticamente a cada resposta."
            spacing="none"
          />
          <ul class="fpc-bridge__list">
            <li><CircleCheck :size="18" /> Formulários e respostas ilimitados no plano gratuito</li>
            <li><CircleCheck :size="18" /> Notificações, lembretes e uma tabela de envios</li>
            <li>
              <CircleCheck :size="18" /> Cópias do seu PDF preenchidas automaticamente no plano Business,
              {{ businessMonthly.price }}/mês
            </li>
          </ul>
          <div class="d-flex gap-3 flex-wrap">
            <FButton variant="primary" size="lg" :href="signupHref">Experimente grátis</FButton>
            <FButton variant="violet-outline" size="lg" :href="lp('/features/document-generation/')"
              >Veja como as respostas preenchem PDFs automaticamente (em inglês)</FButton
            >
          </div>
        </div>
        <div class="fpc-bridge__visual" aria-hidden="true">
          <div class="fpc-bridge__paper">
            <div class="fpc-bridge__paper-line" style="width: 60%"></div>
            <div class="fpc-bridge__paper-line" style="width: 90%"></div>
            <div class="fpc-bridge__paper-field"></div>
            <div class="fpc-bridge__paper-line" style="width: 40%"></div>
            <div class="fpc-bridge__paper-field"></div>
          </div>
          <div class="fpc-bridge__arrow"><ArrowRight :size="20" /></div>
          <div class="fpc-bridge__phone">
            <div class="fpc-bridge__phone-bar"></div>
            <div class="fpc-bridge__phone-field"></div>
            <div class="fpc-bridge__phone-field"></div>
            <div class="fpc-bridge__phone-btn"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Compare -->
    <section class="fpc-compare page-component-item">
      <div class="fpc-compare__inner">
        <SectionHeader eyebrow="Comparação" :title="[{ text: 'Criadores de PDF editável, lado a lado' }]" />
        <div class="fpc-compare__wrap">
          <table class="fpc-compare__table">
            <thead>
              <tr>
                <th></th>
                <th class="is-us">Formester</th>
                <th>Adobe Acrobat</th>
                <th>Sejda</th>
                <th>PDF24</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Preço</td>
                <td class="is-us">Grátis</td>
                <td>A partir de US$ 12,99/mês</td>
                <td>Plano gratuito</td>
                <td>Grátis</td>
              </tr>
              <tr>
                <td>Exige conta</td>
                <td class="is-us">Não</td>
                <td>Sim</td>
                <td>Não</td>
                <td>Não</td>
              </tr>
              <tr>
                <td>O arquivo fica no seu dispositivo</td>
                <td class="is-us">Sim</td>
                <td>Só no desktop</td>
                <td>É enviado</td>
                <td>É enviado</td>
              </tr>
              <tr>
                <td>Limites de uso</td>
                <td class="is-us">Nenhum</td>
                <td>Nenhum</td>
                <td>3 tarefas por hora</td>
                <td>Nenhum</td>
              </tr>
              <tr>
                <td>Marca d’água</td>
                <td class="is-us">Nenhuma</td>
                <td>Nenhuma</td>
                <td>Nenhuma</td>
                <td>Nenhuma</td>
              </tr>
              <tr>
                <td>Coletar respostas online</td>
                <td class="is-us">Sim, grátis</td>
                <td>Adobe Sign, pago</td>
                <td>Não</td>
                <td>Não</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="fpc-compare__note">
          Dados dos concorrentes conforme publicados nos sites deles em setembro de 2026. Avise-nos se algo mudou.
        </p>
      </div>
    </section>

    <FaqSection
      class="page-component-item"
      :title="[{ text: 'Perguntas sobre PDF editável' }]"
      :faq-list="faqs"
      :description-fallback="false"
    />

    <section class="fpc-related page-component-item">
      <div class="fpc-related__inner">
        <SectionHeader eyebrow="Continue lendo" :title="[{ text: 'Guias sobre formulários em PDF' }]" spacing="none" />
        <ul class="fpc-related__list">
          <li v-for="g in guides" :key="g.href">
            <NuxtLink :to="lp(g.href)">{{ g.title }}</NuxtLink>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  Lock,
  CircleCheck,
  Infinity,
  FileCheck,
  ArrowRight,
  RectangleHorizontal,
  AlignLeft,
  SquareCheck,
  CircleDot,
  ChevronDown,
  Calendar,
  PenLine,
  Bookmark,
} from '@lucide/vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import FillablePdfEditor from '@/components/tools/pdf/FillablePdfEditor.vue'
import { businessMonthly } from '@/constants/plan.pt'
import { useToolAnalytics } from '@/composables/useToolAnalytics'

const config = useRuntimeConfig()
const lp = useLocalePath()
const toolStarted = ref(false)
const bookmarkMsg = ref('')
/** Browsers cannot add bookmarks from a page; show the shortcut for this OS instead. */
function bookmark() {
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
  bookmarkMsg.value = `Pressione ${mac ? '⌘' : 'Ctrl'} + D para salvar esta página nos favoritos`
  setTimeout(() => (bookmarkMsg.value = ''), 4000)
}
const stripHref = computed(
  () => `${config.public.appUrl}/users/sign_up?locale=pt&utm_source=pdf-tool&utm_medium=tool-strip`,
)
const { track } = useToolAnalytics()
function stripClick() {
  track('pdf_tool_bridge_click', { target: 'tool-strip' })
}
const signupHref = computed(
  () => `${config.public.appUrl}/users/sign_up?locale=pt&utm_source=pdf-tool&utm_medium=bridge-section`,
)

const howCards = [
  {
    tag: 'Passo 1',
    title: 'Abra seu PDF',
    body: 'Arraste o arquivo para cá. As páginas aparecem como a sua área de trabalho. Se o PDF já tiver campos, eles aparecem prontos para editar. Ou comece de uma página em branco, em Carta (Letter) ou A4.',
  },
  {
    tag: 'Passo 2',
    title: 'Posicione os campos',
    body: 'Arraste caixas de texto, caixas de seleção, grupos de opções, listas suspensas, datas e campos de assinatura para a página. Dê um nome a cada um, marque os obrigatórios e defina valores padrão.',
  },
  {
    tag: 'Passo 3',
    title: 'Teste e baixe',
    body: 'Mude para o modo Testar preenchimento e digite no formulário você mesmo. Depois, baixe o PDF editável ou uma cópia achatada para imprimir.',
  },
]

const fieldTypes = [
  {
    name: 'Texto',
    body: 'Respostas de uma linha: nomes, e-mails, valores. Defina um tamanho máximo e o alinhamento.',
    icon: RectangleHorizontal,
    bg: '#f0ebfa',
    fg: '#6434d0',
  },
  {
    name: 'Parágrafo',
    body: 'Texto de várias linhas, que quebra dentro da caixa, para observações e descrições.',
    icon: AlignLeft,
    bg: '#f0ebfa',
    fg: '#6434d0',
  },
  {
    name: 'Caixa de seleção',
    body: 'Sim ou não e múltipla escolha. Pode vir marcada por padrão.',
    icon: SquareCheck,
    bg: '#e6faef',
    fg: '#027a48',
  },
  {
    name: 'Grupo de opções',
    body: 'Escolha uma entre várias. Opções com o mesmo nome formam um único grupo.',
    icon: CircleDot,
    bg: '#fef3e2',
    fg: '#dc6803',
  },
  {
    name: 'Lista suspensa',
    body: 'Uma lista de opções. Se quiser, permita valores digitados.',
    icon: ChevronDown,
    bg: '#e8f1fd',
    fg: '#175cd3',
  },
  {
    name: 'Data',
    body: 'Um campo de texto em células, com um caractere por célula e uma dica de formato.',
    icon: Calendar,
    bg: '#e4f7f5',
    fg: '#0e9384',
  },
  {
    name: 'Assinatura',
    body: 'Um campo de assinatura de verdade. O Acrobat mostra “Assine aqui”; outros leitores mostram a caixa.',
    icon: PenLine,
    bg: '#fdf2fa',
    fg: '#c11574',
  },
]

const faqs = [
  {
    id: 'what',
    question: 'O que é um PDF editável?',
    answer:
      'Um PDF com campos de formulário interativos (chamados de campos AcroForm), nos quais as pessoas podem digitar, marcar e selecionar opções em um leitor de PDF e depois salvar ou imprimir. Um PDF comum é uma imagem fixa da página; um PDF editável tem campos ativos por cima dela.',
  },
  {
    id: 'how',
    question: 'Como transformar um PDF que já tenho em PDF editável?',
    answer:
      'Arraste o PDF para a ferramenta acima. Cada página aparece como uma área de trabalho. Arraste os campos da esquerda para os lugares que as pessoas devem preencher, dê um nome a eles e baixe o arquivo. O conteúdo original não é alterado; os campos ficam por cima, como elementos de verdade.',
  },
  {
    id: 'acrobat',
    question: 'Dá para criar um PDF editável sem o Adobe Acrobat?',
    answer:
      'Sim. Esta ferramenta grava campos AcroForm padrão direto no seu navegador. O resultado abre e pode ser preenchido no Acrobat Reader, no Preview do macOS, no Chrome, no Firefox, no Edge e no iOS e no Android.',
  },
  {
    id: 'free',
    question: 'É grátis mesmo? Qual é a pegadinha?',
    answer:
      'O criador é grátis, sem conta, sem marca d’água e sem limite de uso. O Formester ganha dinheiro com o criador de formulários: se você preferir coletar respostas online em vez de enviar PDFs por e-mail, pode transformar seu formulário em um formulário do Formester. Isso é opcional.',
  },
  {
    id: 'privacy',
    question: 'Meu PDF é enviado para um servidor?',
    answer:
      'Não. Ler o PDF, posicionar os campos e gravar o novo arquivo acontecem no seu navegador. Seu documento fica salvo localmente neste navegador, para você poder voltar a ele; nada é enviado ao Formester, a menos que você escolha criar um link de preenchimento.',
  },
  {
    id: 'existing',
    question: 'Meu PDF já tem alguns campos. Eles serão mantidos?',
    answer:
      'Sim. Campos de texto, caixas de seleção, grupos de opções, listas suspensas e campos de assinatura que já existem são importados, e você pode movê-los, renomeá-los ou excluí-los junto com os novos.',
  },
  {
    id: 'sign',
    question: 'As pessoas podem assinar o PDF?',
    answer:
      'Você pode adicionar um campo de assinatura. O Acrobat e o Acrobat Reader o reconhecem e oferecem a opção de assinar; a maioria dos outros leitores mostra a caixa para uma assinatura desenhada ou digitada. Para assinaturas eletrônicas com validade legal e trilha de auditoria, colete o formulário pelo Formester.',
  },
  {
    id: 'flatten',
    question: 'O que é uma cópia achatada?',
    answer:
      'Uma versão em que os campos são convertidos de volta em conteúdo fixo da página. É útil quando você quer uma versão para imprimir ou arquivar, que não pode mais ser editada.',
  },
  {
    id: 'limits',
    question: 'Quais são os limites?',
    answer:
      'Até 10 MB e 50 páginas por PDF, porque tudo roda no seu próprio computador. Não há limite para a quantidade de PDFs que você cria.',
  },
  {
    id: 'word',
    question: 'Posso criar um PDF editável a partir de um documento do Word?',
    answer:
      'Exporte o documento do Word como PDF (Arquivo → Salvar como → PDF), depois arraste esse PDF para cá e adicione os campos. Leva cerca de um minuto.',
  },
]

const guides = [
  { href: '/blog/how-to-add-fillable-fields-in-pdf/', title: 'Como adicionar campos editáveis em um PDF (em inglês)' },
  { href: '/blog/how-to-make-canva-pdf-fillable/', title: 'Como tornar um PDF do Canva editável (em inglês)' },
  {
    href: '/blog/best-pdf-form-creator/',
    title: 'Os 9 melhores criadores de formulários em PDF, comparados (em inglês)',
  },
  {
    href: '/blog/how-to-fill-out-pdf-forms-an-easy-step-by-step-guide/',
    title: 'Como preencher formulários em PDF (em inglês)',
  },
  { href: '/features/document-generation/', title: 'Gere PDFs a partir de envios de formulários (em inglês)' },
]

const pageUrl = 'https://formester.com/pt/criar-pdf-editavel/'
const title = 'Criar PDF editável grátis, direto no navegador | Formester'
const description =
  'Criar PDF editável grátis: adicione campos de texto, caixas de seleção, listas e assinatura a qualquer PDF. Sem cadastro, sem marca d’água, no navegador.'

useLocalizedHead()

useHead({
  title,
  meta: [
    { hid: 'description', name: 'description', content: description },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: pageUrl },
    { hid: 'og:title', property: 'og:title', content: title },
    { hid: 'og:description', property: 'og:description', content: description },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Criador de PDF editável grátis do Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: title },
    { hid: 'twitter:description', name: 'twitter:description', content: description },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
  link: [{ hid: 'canonical', rel: 'canonical', href: pageUrl }],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://formester.com/#organization',
        name: 'Formester',
        url: 'https://formester.com/',
        logo: 'https://formester.com/formester-logo-meta-image.png',
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Ferramentas grátis (em inglês)',
            item: 'https://formester.com/tools/',
          },
          { '@type': 'ListItem', position: 3, name: 'Criar PDF editável', item: pageUrl },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#software`,
        name: 'Formester Criador de PDF Editável',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: pageUrl,
        description,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': 'https://formester.com/#organization' },
      },
      {
        '@type': 'HowTo',
        name: 'Como criar um PDF editável',
        totalTime: 'PT2M',
        step: howCards.map((c, i) => ({ '@type': 'HowToStep', position: i + 1, name: c.title, text: c.body })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/fillable-pdf-creator.css"></style>
