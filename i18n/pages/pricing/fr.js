import {
  free,
  personalMonthly,
  personalYearly,
  businessMonthly,
  businessYearly,
  enterprise,
  comparisonTableFeatures,
} from '../../../constants/plan.fr.js'

export default {
  meta: {
    title: 'Tarifs et offres | Formester',
    description: `Offre Free avec formulaires et réponses illimités, Personal dès ${personalYearly.price} et Business dès ${businessYearly.price} par mois en paiement annuel. Comparez les offres et leurs limites.`,
    modified: '2026-12-18',
    browserRequirements: 'Nécessite JavaScript et HTML5',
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
    eyebrow: 'Tarifs',
    title: 'Des tarifs **adaptés à vos besoins**',
    description:
      'Choisissez l’offre qui vous convient et commencez à créer de beaux formulaires. Tous les prix sont en dollars américains (USD).',
  },

  toggle: {
    monthly: 'Paiement mensuel',
    yearly: 'Paiement annuel',
    saving: '(1 mois offert)',
  },

  compare: {
    eyebrow: 'Comparer les offres',
    title: 'Découvrez toutes les fonctionnalités et **comparez les offres**',
    description: 'Tout ce qu’il faut savoir sur les fonctionnalités et les tarifs.',
  },

  faq: {
    title: 'Questions fréquentes',
    items: [
      {
        question: 'Puis-je essayer avant d’acheter ?',
        answer:
          'Oui. Créer un compte et commencer à recevoir des réponses est gratuit. Toutes les offres, y compris Free, incluent des formulaires et des réponses illimités. Les offres payantes permettent de retirer la marque Formester et ajoutent les intégrations et les fonctionnalités d’équipe.',
      },
      {
        question: 'Puis-je changer d’offre à tout moment ?',
        answer:
          'Oui. Formester est un service sans engagement : vous pouvez passer à une offre supérieure ou inférieure, ou résilier, à tout moment. Le changement se fait directement depuis la page de votre compte.',
      },
      {
        question: 'Et si le service ne me plaît pas ?',
        answer:
          'Pas d’inquiétude. Si notre service ne vous satisfait pas et que vous souhaitez résilier, nous vous remboursons volontiers votre dernier mois, sans poser de questions.',
      },
      {
        question: 'Le paiement annuel est-il moins cher ?',
        answer: 'Oui. En paiement annuel, vous ne payez que 11 mois et 1 mois vous est offert.',
      },
      {
        question: 'En quelle devise sont les prix ?',
        answer: 'Tous les prix sont en dollars américains (USD).',
      },
      {
        question: 'Les workflows sont-ils inclus dans toutes les offres ?',
        answer:
          'Oui. Toutes les offres, y compris Free, permettent de créer des workflows qui s’exécutent après l’envoi d’un formulaire. Les offres diffèrent par le nombre d’exécutions de workflows par mois. Le tableau comparatif ci-dessus indique la limite de chaque offre.',
      },
      {
        question: 'Formester respecte-t-il la loi HIPAA ?',
        answer:
          'Oui, avec l’offre Enterprise. HIPAA est la loi américaine qui protège les données de santé. Nous signons avec vous un Business Associate Agreement (BAA) et activons les protections HIPAA sur votre compte. Notre programme de conformité HIPAA est vérifié par Accountable.',
      },
      {
        question: 'Puis-je signer un BAA avec l’offre Business ?',
        answer:
          'Non. La conformité HIPAA et le BAA signé sont réservés à l’offre Enterprise. Les offres Free, Personal et Business ne sont pas couvertes par un BAA : ne les utilisez donc pas pour collecter des données de santé protégées (PHI). Contactez-nous pour un devis Enterprise.',
      },
      {
        question: 'Avez-vous un programme de parrainage ou d’affiliation ?',
        answer: 'Oui. C’est un programme sur invitation. Si vous souhaitez y participer, contactez notre support.',
      },
      {
        question: 'Proposez-vous des réductions pour les ONG et les écoles ?',
        answer: 'Oui. Contactez-nous et nous vous aiderons.',
      },
      {
        question: 'Puis-je avoir un compte revendeur ?',
        answer:
          'Oui, nous travaillons avec des revendeurs. Écrivez-nous à support@formester.com et nous serons ravis de vous aider.',
      },
      {
        question: 'J’ai d’autres questions',
        answer: 'Pas de problème ! Contactez-nous et nous vous répondrons rapidement :)',
      },
    ],
  },
}
