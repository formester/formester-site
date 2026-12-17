import {
  free,
  personalMonthly,
  personalYearly,
  businessMonthly,
  businessYearly,
  enterprise,
  comparisonTableFeatures,
} from '../../../constants/plan.de.js'

export default {
  meta: {
    title: 'Tarife und Preise | Formester',
    description: `Tarife von Formester: Free mit unbegrenzten Formularen und Antworten, Personal ab ${personalYearly.price} und Business ab ${businessYearly.price} pro Monat bei jährlicher Zahlung, in US-Dollar.`,
    modified: '2026-12-18',
    browserRequirements: 'JavaScript- und HTML5-Unterstützung erforderlich',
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
    eyebrow: 'Preise',
    title: 'Preise, die **einfach passen**',
    description:
      'Wählen Sie den Tarif, der zu Ihnen passt, und erstellen Sie gleich Ihr erstes Formular. Alle Preise in US-Dollar.',
  },

  toggle: {
    monthly: 'Monatliche Zahlung',
    yearly: 'Jährliche Zahlung',
    saving: '(1 Monat gratis)',
  },

  compare: {
    eyebrow: 'Tarife vergleichen',
    title: 'Alle Funktionen und **Tarife im Vergleich**',
    description: 'Alles Wichtige zu Funktionen und Preisen auf einen Blick.',
  },

  faq: {
    title: 'Häufig gestellte Fragen',
    items: [
      {
        question: 'Kann ich Formester vor dem Kauf testen?',
        answer:
          'Ja. Die Registrierung ist kostenlos, und Sie können sofort Antworten sammeln. Jeder Tarif, auch Free, enthält unbegrenzte Formulare und unbegrenzte Antworten. Mit einem kostenpflichtigen Tarif können Sie außerdem das Formester-Branding entfernen und zusätzliche Integrationen und Teamfunktionen nutzen.',
      },
      {
        question: 'Kann ich den Tarif jederzeit wechseln?',
        answer:
          'Ja. Formester ist ein Pay-as-you-go-Dienst. Sie können jederzeit in einen höheren oder niedrigeren Tarif wechseln oder kündigen. Ein Upgrade können Sie jederzeit direkt in Ihrem Konto vornehmen.',
      },
      {
        question: 'Was passiert, wenn ich nicht zufrieden bin?',
        answer:
          'Keine Sorge. Wenn Sie mit unserem Service unzufrieden sind und kündigen möchten, erstatten wir Ihnen gern den Beitrag für den letzten Monat, ohne Rückfragen.',
      },
      {
        question: 'Gibt es einen Rabatt bei jährlicher Zahlung?',
        answer: 'Ja. Bei jährlicher Zahlung zahlen Sie nur 11 Monate und bekommen 1 Monat gratis.',
      },
      {
        question: 'In welcher Währung sind die Preise angegeben?',
        answer: 'Alle Preise sind in US-Dollar (USD) angegeben.',
      },
      {
        question: 'Sind Workflows in jedem Tarif enthalten?',
        answer:
          'Ja. In jedem Tarif, auch in Free, können Sie Workflows erstellen, die nach dem Absenden eines Formulars laufen. Die Tarife unterscheiden sich darin, wie viele Workflow-Ausführungen Sie pro Monat haben. Das Limit für jeden Tarif finden Sie in der Vergleichstabelle oben.',
      },
      {
        question: 'Bieten Sie einen Auftragsverarbeitungsvertrag (AVV) an?',
        answer:
          'Ja. Sie können den AVV über das Formular unter formester.com/dpa/ anfordern. Weitere Informationen zu unseren Sicherheitsmaßnahmen finden Sie unter formester.com/security/.',
      },
      {
        question: 'Ist Formester HIPAA-konform?',
        answer:
          'Ja, im Enterprise-Tarif. Wir unterzeichnen mit Ihnen ein Business Associate Agreement (BAA) und aktivieren den HIPAA-Schutz für Ihr Konto. Unser HIPAA-Compliance-Programm ist von Accountable verifiziert.',
      },
      {
        question: 'Kann ich im Business-Tarif ein BAA abschließen?',
        answer:
          'Nein. HIPAA-Konformität und das unterzeichnete BAA gibt es nur im Enterprise-Tarif. Die Tarife Free, Personal und Business sind nicht durch ein BAA abgedeckt. Erfassen Sie damit also keine geschützten Gesundheitsdaten (PHI). Für ein Enterprise-Angebot kontaktieren Sie uns.',
      },
      {
        question: 'Gibt es ein Empfehlungs- oder Partnerprogramm?',
        answer:
          'Ja. Die Teilnahme ist nur auf Einladung möglich. Wenn Sie Zugang möchten, wenden Sie sich an unseren Support.',
      },
      {
        question: 'Gibt es Rabatte für NGOs und Schulen?',
        answer: 'Ja. Melden Sie sich bei uns, und wir finden eine Lösung.',
      },
      {
        question: 'Kann ich ein Reseller-Konto bekommen?',
        answer: 'Ja, wir unterstützen Reseller. Schreiben Sie uns an support@formester.com. Wir helfen Ihnen gern.',
      },
      {
        question: 'Ich habe noch weitere Fragen',
        answer: 'Kein Problem! Kontaktieren Sie uns, und wir melden uns schnell bei Ihnen.',
      },
    ],
  },
}
