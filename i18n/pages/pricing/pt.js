import {
  free,
  personalMonthly,
  personalYearly,
  businessMonthly,
  businessYearly,
  enterprise,
  comparisonTableFeatures,
} from '../../../constants/plan.pt.js'

export default {
  meta: {
    title: 'Planos e preços | Formester',
    description: `Plano Free com formulários e respostas ilimitados, Personal a partir de ${personalYearly.price} e Business a partir de ${businessYearly.price} por mês no plano anual. Compare planos e limites.`,
    modified: '2026-12-18',
    browserRequirements: 'Requer suporte a JavaScript e HTML5',
  },

  // Prices, limits and the comparison table.
  plans: {
    free,
    personalMonthly,
    personalYearly,
    businessMonthly,
    businessYearly,
    enterprise,
    comparisonTableFeatures,
  },

  header: {
    eyebrow: 'Preços',
    title: 'Planos e preços **na medida certa**',
    description:
      'Escolha o plano ideal para o que você precisa e comece a criar formulários bonitos. Todos os preços estão em dólares americanos (USD).',
  },

  toggle: {
    monthly: 'Pagamento mensal',
    yearly: 'Pagamento anual',
    saving: '(Economize 1 mês)',
  },

  compare: {
    eyebrow: 'Comparar planos',
    title: 'Veja todos os recursos e **compare os planos**',
    description: 'Tudo o que você precisa saber sobre os recursos e os preços.',
  },

  faq: {
    title: 'Perguntas frequentes',
    items: [
      {
        question: 'Posso testar antes de comprar?',
        answer:
          'Sim. Criar uma conta e começar a receber respostas é grátis. Todos os planos, incluindo o Free, têm formulários e respostas ilimitados. Os planos pagos permitem remover a marca do Formester e incluem integrações e recursos para equipes.',
      },
      {
        question: 'Posso mudar de plano a qualquer momento?',
        answer:
          'Sim. No Formester, você paga conforme o uso e pode fazer upgrade, downgrade ou cancelar quando quiser. O upgrade pode ser feito quando você quiser, direto na página da sua conta.',
      },
      {
        question: 'E se eu não gostar do serviço?',
        answer:
          'Fique tranquilo. Se em algum momento você não estiver satisfeito com o nosso serviço e quiser cancelar, reembolsamos o seu último mês, sem perguntas.',
      },
      {
        question: 'Tenho desconto no plano anual?',
        answer: 'Sim. No plano anual, você paga só 11 meses e ganha 1 mês grátis.',
      },
      {
        question: 'Em que moeda estão os preços?',
        answer: 'Todos os preços estão em dólares americanos (USD).',
      },
      {
        question: 'Os fluxos de trabalho estão incluídos em todos os planos?',
        answer:
          'Sim. Em todos os planos, incluindo o Free, você pode criar fluxos de trabalho que rodam depois que um formulário é enviado. A diferença entre os planos está em quantas execuções de fluxo você tem por mês. A tabela comparativa acima mostra o limite de cada plano.',
      },
      {
        question: 'Formester está em conformidade com a HIPAA?',
        answer:
          'Sim, no plano Enterprise. Assinamos com você um Business Associate Agreement (BAA) e ativamos as proteções da HIPAA na sua conta. Nosso programa de conformidade com a HIPAA é verificado pela Accountable.',
      },
      {
        question: 'Posso assinar um BAA no plano Business?',
        answer:
          'Não. A conformidade com a HIPAA e o BAA assinado estão disponíveis só no plano Enterprise. Os planos Free, Personal e Business não são cobertos por um BAA, então não os use para coletar informações de saúde protegidas (PHI). Fale com a gente para pedir um orçamento do plano Enterprise.',
      },
      {
        question: 'Vocês têm programa de indicação ou de afiliados?',
        answer: 'Sim. É um programa só para convidados. Se quiser participar, fale com o nosso suporte.',
      },
      {
        question: 'Vocês oferecem desconto para ONGs e escolas?',
        answer: 'Sim. Fale com a gente e vamos ajudar você.',
      },
      {
        question: 'Posso ter uma conta de revendedor?',
        answer:
          'Sim, trabalhamos com revendedores. Escreva para support@formester.com e teremos o maior prazer em ajudar.',
      },
      {
        question: 'Tenho mais perguntas',
        answer: 'Sem problema! Fale com a gente e responderemos em breve :)',
      },
    ],
  },
}
