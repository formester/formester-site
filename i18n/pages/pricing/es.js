import {
  free,
  personalMonthly,
  personalYearly,
  businessMonthly,
  businessYearly,
  enterprise,
  comparisonTableFeatures,
} from '../../../constants/plan.es.js'

export default {
  meta: {
    title: 'Planes y precios | Formester',
    description: `Precios de Formester: plan Free con formularios y respuestas ilimitados, Personal desde ${personalYearly.price} y Business desde ${businessYearly.price} al mes con pago anual. Compara planes y límites.`,
    modified: '2026-12-18',
    browserRequirements: 'Requiere compatibilidad con JavaScript y HTML5',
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
    eyebrow: 'Precios',
    title: 'Precios que **se ajustan a ti**',
    description:
      'Elige el plan perfecto para lo que necesitas y empieza a crear formularios atractivos. Todos los precios están en dólares estadounidenses.',
  },

  toggle: {
    monthly: 'Pago mensual',
    yearly: 'Pago anual',
    saving: '(Ahorra 1 mes)',
  },

  compare: {
    eyebrow: 'Comparar planes',
    title: 'Mira todas las funciones y **compara los planes**',
    description: 'Todo lo que necesitas saber sobre las funciones y los precios.',
  },

  faq: {
    title: 'Preguntas frecuentes',
    items: [
      {
        question: '¿Puedo probar antes de comprar?',
        answer:
          'Sí. Crear una cuenta y empezar a recibir respuestas es gratis. Todos los planes, incluido Free, tienen formularios y respuestas ilimitados. Los planes de pago permiten además quitar la marca de Formester y suman integraciones y funciones para equipos.',
      },
      {
        question: '¿Puedo cambiar de plan en cualquier momento?',
        answer:
          'Sí. Formester es un servicio de pago por uso y puedes subir de plan, bajar de plan o cancelar cuando quieras. Para subir de plan, entra a la página de tu cuenta en cualquier momento.',
      },
      {
        question: '¿Qué pasa si no me gusta el servicio?',
        answer:
          'No te preocupes. Si no estás a gusto con nuestro servicio y quieres cancelar, te reembolsamos el último mes sin hacer preguntas.',
      },
      {
        question: '¿Hay descuento en el plan anual?',
        answer: 'Sí. Con el plan anual solo pagas 11 meses y tienes 1 mes gratis.',
      },
      {
        question: '¿En qué moneda están los precios?',
        answer: 'Todos los precios están en dólares estadounidenses (USD).',
      },
      {
        question: '¿Todos los planes incluyen flujos de trabajo?',
        answer:
          'Sí. En todos los planes, incluido Free, puedes crear flujos de trabajo que se ejecutan después de enviar un formulario. La diferencia está en cuántas ejecuciones tienes al mes. La tabla comparativa de arriba muestra el límite de cada plan.',
      },
      {
        question: '¿Formester cumple con HIPAA?',
        answer:
          'Sí, en el plan Enterprise. Firmamos contigo un Business Associate Agreement (BAA) y activamos las protecciones de HIPAA en tu cuenta. Accountable verifica nuestro programa de cumplimiento de HIPAA.',
      },
      {
        question: '¿Puedo firmar un BAA en el plan Business?',
        answer:
          'No. El cumplimiento de HIPAA y el BAA firmado solo están en el plan Enterprise. Los planes Free, Personal y Business no están cubiertos por un BAA, así que no los uses para recopilar información médica protegida (PHI). Contáctanos para recibir una cotización de Enterprise.',
      },
      {
        question: '¿Tienen programa de referidos o afiliados?',
        answer: 'Sí. Es un programa solo por invitación. Si quieres acceso, escribe a nuestro equipo de soporte.',
      },
      {
        question: '¿Ofrecen descuentos a ONG y escuelas?',
        answer: 'Sí. Escríbenos y te ayudamos.',
      },
      {
        question: '¿Puedo tener una cuenta de revendedor?',
        answer: 'Sí, trabajamos con revendedores. Escríbenos a support@formester.com y te ayudamos con gusto.',
      },
      {
        question: 'Tengo más preguntas',
        answer: '¡Sin problema! Contáctanos y te respondemos pronto :)',
      },
    ],
  },
}
