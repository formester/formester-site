import { personalMonthly } from '../../../constants/plan.de.js'
import { USER_COUNT } from '../../../constants/userCount.de.js'

export default {
  meta: {
    title: 'Umfrage erstellen mit KI: kostenlos starten | Formester',
    description:
      'Umfrage erstellen mit dem kostenlosen KI-Umfragetool: Thema beschreiben, Fragen von der KI erhalten und online per Link oder QR-Code teilen.',
    keywords:
      'Umfrage erstellen, Umfrage erstellen kostenlos, Umfrage online erstellen, Online-Umfrage erstellen, Umfrage mit KI erstellen, KI-Umfragegenerator',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Startseite',
    breadcrumb: 'Umfrage erstellen',
    appName: 'Formester KI-Umfragegenerator',
    appDescription:
      'Kostenloser KI-Umfragegenerator, der aus einem Prompt, einem PDF-Briefing oder einer Fragenliste eine fertige Umfrage macht. Vor dem Veröffentlichen bearbeiten, in über 180 Sprachen verschicken und online oder offline ausfüllen lassen.',
  },

  hero: {
    title: 'Umfrage erstellen mit KI: **kostenlos und online**',
    description:
      'Beschreiben Sie Ihre Umfrage, laden Sie ein PDF hoch oder wählen Sie eine Vorlage. Der KI-Umfragegenerator von Formester entwirft Fragenlogik, Antwortskalen und Verzweigungen und liefert Ihnen eine Umfrage, die Sie mit zwei Klicks verschicken.',
    button: 'Umfrage generieren',
    placeholder:
      'Beschreiben Sie Ihre Umfrage, zum Beispiel eine Pulsbefragung für ein Vertriebsteam mit 40 Personen, 8 Fragen, Zustimmungsskalen und zwei offenen Fragen …',
    suggestions: {
      csat: {
        label: 'Kundenzufriedenheit (CSAT)',
        text: 'Umfrage zur Kundenzufriedenheit für SaaS-Kunden mit 6 Fragen, einer NPS-Frage und einer offenen Frage.',
      },
      engagement: {
        label: 'Pulsbefragung im Team',
        text: 'Quartalsweise Pulsbefragung für ein Vertriebsteam mit 40 Personen, 8 Likert-Fragen.',
      },
      brand: {
        label: 'Markenbekanntheit',
        text: 'Umfrage zur Markenbekanntheit bei Online-Käufern der Generation Z mit 7 Fragen, darunter eine Frage zur ungestützten Markenbekanntheit.',
      },
    },
    footer: [
      'Unbegrenzte Formulare',
      'Keine Kreditkarte nötig',
      `Von über ${USER_COUNT} Nutzern verwendet`,
      'Dauerhaft kostenlos',
      'Unbegrenzte Antworten',
      'Über 100 Umfragevorlagen',
      'Über 1.000 Integrationen',
    ],
  },

  trustBadges: {
    title: `Über ${USER_COUNT} Unternehmen weltweit vertrauen Formester`,
  },

  previews: {
    eyebrow: 'So funktioniert es',
    title: 'Drei echte Umfragen, in unter einer Minute erstellt',
    description:
      'Derselbe Generator, drei verschiedene Ausgangspunkte: ein Prompt, ein PDF und eine Vorlage. Scrollen Sie in den Karten, um die erstellten Fragen zu sehen.',
    outputLabel: 'Ergebnis:',
    questionCount: (count) => `${count} Fragen`,
    questionNumber: (number) => `Frage ${number}`,
    button: 'Diesen Entwurf im Editor öffnen →',
    prompt: {
      category: 'Aus einem Prompt',
      title: 'Vierteljährliche Kundenzufriedenheit (CSAT), E-Mail nach dem Kauf',
      inputLabel: 'Prompt:',
      input:
        '„Vierteljährliche Umfrage zur Kundenzufriedenheit für ein SaaS-Team. Likert-Skalen und offene Fragen gemischt. 8 Fragen.“',
      output: '8 Fragen, Bewertung nach CSAT, bedingte Logik bei Frage 6',
      duration: 'ca. 3 Min.',
      note: 'Alle 8 Fragen sichtbar. Scrollen Sie, um die Logik zu sehen.',
      questions: [
        {
          type: 'Likert 1 bis 5',
          text: 'Wie bewerten Sie Ihre letzte Erfahrung mit uns auf einer Skala von 1 bis 5?',
        },
        { type: 'Offene Frage', text: 'Was hat Ihnen an dieser Erfahrung am besten gefallen?' },
        { type: 'Offene Frage', text: 'Was hat Ihre Erwartungen nicht erfüllt, falls es etwas gab?' },
        { type: 'Multiple Choice', text: 'Welche Funktion haben Sie in diesem Monat am häufigsten genutzt?' },
        {
          type: 'NPS 0 bis 10',
          text: 'Wie wahrscheinlich ist es, dass Sie uns einer Kollegin oder einem Kollegen empfehlen?',
        },
        {
          type: 'Bedingt',
          text: 'Was hätte Ihre Erfahrung heute zu einer 10 von 10 gemacht? (erscheint, wenn Frage 1 mit 3 oder weniger bewertet wurde)',
        },
        { type: 'Ja oder nein', text: 'Hat unser Team schnell genug reagiert?' },
        { type: 'Optional', text: 'Möchten Sie uns noch etwas mitteilen?' },
      ],
    },
    pdf: {
      category: 'Aus einem PDF',
      title: 'Vierteljährliche Pulsbefragung im Vertrieb',
      inputLabel: 'Quelle:',
      input: 'OKR-Briefing für Q2 (PDF, 4 Seiten)',
      output: '12 Fragen, Bewertung nach eNPS, drei Themengruppen',
      duration: 'ca. 5 Min.',
      note: '12 Fragen, drei Themengruppen automatisch zugeordnet.',
      questions: [
        {
          type: 'eNPS 0 bis 10',
          text: 'Auf einer Skala von 0 bis 10: Wie wahrscheinlich ist es, dass Sie uns als Arbeitgeber weiterempfehlen?',
        },
        { type: 'Offene Frage', text: 'Was hat Ihnen die Arbeit in diesem Quartal am meisten erschwert?' },
        {
          type: 'Multiple Choice',
          text: 'Bei welchem OKR sind Sie am sichersten, dass Ihr Team es erreicht?',
        },
        { type: 'Likert', text: 'Ich habe die Mittel, die ich brauche, um meine beste Arbeit zu leisten.' },
        {
          type: 'Likert',
          text: 'Meine Führungskraft gibt mir das Feedback, das ich für meine Entwicklung brauche.',
        },
        {
          type: 'Offene Frage',
          text: 'Wenn Sie eine Sache an der Arbeitsweise im Vertrieb ändern könnten, welche wäre das?',
        },
        { type: 'Multiple Choice', text: 'Wie oft arbeiten Sie mit angrenzenden Teams zusammen?' },
        {
          type: 'Likert',
          text: 'Ich verstehe, wie meine Arbeit zu den Prioritäten des Unternehmens beiträgt.',
        },
        { type: 'Likert', text: 'Entscheidungen in meinem Bereich werden transparent getroffen.' },
        { type: 'Likert', text: 'Ich fühle mich wohl dabei, Bedenken gegenüber der Geschäftsleitung anzusprechen.' },
        { type: 'Mehrfachauswahl', text: 'Welche dieser Zusatzleistungen sind Ihnen am wichtigsten?' },
        { type: 'Optional', text: 'Möchten Sie uns noch etwas mitteilen?' },
      ],
    },
    template: {
      category: 'Aus einer Vorlage',
      title: 'Validierung einer neuen Funktion in der Beta-Gruppe',
      inputLabel: 'Vorlage:',
      input: 'Kundenfeedback (Formester-Vorlagen)',
      output: '10 Fragen, Verzweigung nach Nutzungshäufigkeit',
      duration: 'ca. 4 Min.',
      note: '10 Fragen, verzweigt nach Nutzungshäufigkeit.',
      questions: [
        {
          type: 'Multiple Choice',
          text: 'Wie oft haben Sie die neue Funktion in den letzten 14 Tagen genutzt?',
        },
        { type: 'Offene Frage', text: 'Welche Aufgabe sollte die Funktion für Sie erledigen?' },
        {
          type: 'Offene Frage',
          text: 'Was würden Sie stattdessen tun, wenn es die Funktion ab morgen nicht mehr gäbe?',
        },
        { type: 'Likert 1 bis 5', text: 'Wie zufrieden sind Sie aktuell mit der Funktion?' },
        {
          type: 'Bedingt',
          text: 'Was hat nicht gut funktioniert? (erscheint, wenn Frage 4 mit 3 oder weniger bewertet wurde)',
        },
        { type: 'Mehrfachauswahl', text: 'In welchen Abläufen haben Sie die Funktion genutzt?' },
        { type: 'Offene Frage', text: 'Was müsste sich ändern, damit Sie die Funktion täglich nutzen?' },
        {
          type: 'NPS',
          text: 'Wie wahrscheinlich ist es, dass Sie einer Kollegin oder einem Kollegen von dieser Funktion erzählen?',
        },
        { type: 'Ja oder nein', text: 'Würden Sie für eine erweiterte Version dieser Funktion mehr bezahlen?' },
        { type: 'Optional', text: 'Was sollten wir noch verbessern?' },
      ],
    },
  },

  attributes: {
    eyebrow: 'Was die KI annimmt',
    title: 'Was der KI-Umfragegenerator annimmt, erstellt und verbindet',
    description:
      'Drei Wege zum Start, drei Formate, die entstehen, sechs Arten zu teilen und eine Liste nativer Integrationen auf einen Blick.',
    inputs: {
      title: 'Eingaben',
      subtitle: 'Was die KI annimmt',
      description:
        'Ein Prompt in eigenen Worten, eine Liste vorhandener Fragen oder ein Briefing als PDF. Die KI liest die Datei und entwirft aus dem Inhalt eine Umfrage, statt ihn nur wiederzugeben.',
      chips: ['Prompt', 'Fragen einfügen', 'PDF-Upload'],
    },
    questionTypes: {
      title: 'Fragetypen',
      subtitle: 'Was die KI erstellt',
      description:
        'Mehrfachauswahl, Einfachauswahl und Dropdown. Wahr-oder-falsch-Fragen werden als Einfachauswahl mit den beiden Optionen „Wahr“ und „Falsch“ erstellt. Offene Fragen, Skalen, Bewertungen, NPS und Datumsfelder fügen Sie im Editor mit einem Klick hinzu.',
      chips: [
        'Mehrfachauswahl',
        'Einfachauswahl',
        'Dropdown',
        'Wahr oder falsch',
        'Offene Fragen (Editor)',
        'NPS- und CSAT-Skala',
      ],
    },
    sharing: {
      title: 'Teilen',
      subtitle: 'Wo die Umfrage erscheint',
      description:
        'Öffentlicher Link, QR-Code (PNG, JPEG oder SVG, Farbe anpassbar) oder Einbettung in sechs Layouts. Die Einbettung funktioniert auf Webflow, WordPress, Wix, Shopify, Canva und mit eigenem HTML.',
      chips: ['Link', 'QR-Code', 'Standard', 'Popup', 'Sidebar', 'Seitentab', 'Popover', 'Vollbild'],
    },
    integrations: {
      title: 'Integrationen',
      subtitle: 'Wohin die Antworten gehen',
      description:
        'Nativ mit HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly und n8n, dazu Webhooks (Einreichung erstellt, aktualisiert, gelöscht) und Zapier für alles Weitere. Starten Sie Workflows beim Absenden, übertragen Sie Antworten direkt in ein CRM oder leiten Sie je nach Antwort automatisch weiter.',
      chips: [
        'HubSpot',
        'Google Sheets',
        'Slack',
        'Stripe',
        'PayPal',
        'Calendly',
        'n8n',
        'Webhooks',
        'Zapier (über 1.000)',
      ],
    },
  },

  quality: {
    eyebrow: 'Qualität der Fragen',
    title: 'Verzerrte Fragen erkennen, bevor die Umfrage startet',
    paragraphs: [
      'Suggestive, unterstellende, doppelte, absolute und wertende Formulierungen werden vor dem Versand markiert. Der Generator gibt nicht vor, perfekt zu sein. Die letzte Prüfung findet im Editor statt, mit Hinweisen auf Verzerrungen direkt neben der betroffenen Frage.',
      'Jeder Entwurf landet im Editor, bevor er verschickt wird. Formulieren Sie die Frage um, ändern Sie die Skala, entfernen Sie das Feld oder tauschen Sie die Reihenfolge. Die KI übernimmt die offensichtlichen 80 Prozent, und Sie kümmern sich um die 20 Prozent, die menschliches Urteilsvermögen brauchen.',
    ],
    flagsLabel: 'Was der Editor markiert',
    flagsTitle: 'Fünf Arten von Verzerrung, die die KI erkennt',
    flags: [
      {
        name: 'Suggestivfragen',
        description: ', die Befragte zu einer bestimmten Antwort drängen („Finden Sie nicht auch, dass …“).',
      },
      {
        name: 'Unterstellende Fragen',
        description: ', die etwas voraussetzen, das Befragte nicht bestätigt haben („Wie oft machen Sie …“).',
      },
      {
        name: 'Doppelfragen',
        description: ', die zwei Dinge auf einmal abfragen („War es schnell und einfach?“).',
      },
      {
        name: 'Absolute Formulierungen',
        description: ' mit Wörtern wie „immer“, „nie“ oder „jeder“, die nur Ja oder Nein zulassen.',
      },
      {
        name: 'Wertende Skalen',
        description: ', deren Antwortoptionen selbst schon ein Urteil enthalten („ausgezeichnet / schlecht“).',
      },
    ],
  },

  compare: {
    eyebrow: 'Direkt verglichen',
    title: 'KI-Umfragegenerator oder klassisches Umfragetool?',
    description:
      'Mit beiden erstellen Sie Umfragen. Nur eines kennt den Unterschied zwischen einer Likert-Skala und einer Suggestivfrage. Acht Zeilen dazu, wo welches Tool seine Stärken hat.',
    task: 'Aufgabe',
    ai: 'KI-Umfragegenerator von Formester',
    traditional: 'Klassisches Umfragetool',
    firstDraft: {
      label: 'Zeit bis zum ersten Entwurf',
      ai: 'ca. 30 Sekunden aus einem Prompt oder PDF',
      traditional: '60 bis 90 Minuten Schreibarbeit',
    },
    bias: {
      label: 'Verzerrungen erkennen',
      ai: 'Markiert suggestive, doppelte, absolute und wertende Formulierungen vor dem Start',
      traditional: 'Nicht vorhanden',
    },
    questionTypes: {
      label: 'Auswahl an Fragetypen',
      ai: 'Mehrfachauswahl, Einfachauswahl, Dropdown, Skala, Bewertung, NPS, wahr oder falsch, offene Fragen',
      traditional: 'Dieselbe Auswahl, für jede Frage von Hand eingestellt',
    },
    logic: {
      label: 'Logik und Verzweigungen',
      ai: 'Vorgeschlagene bedingte Logik wird automatisch angewendet (Kritiker und Promotoren getrennt weiterleiten)',
      traditional: 'Von Hand erstellt, Regel für Regel',
    },
    brand: {
      label: 'Einheitlicher Markenauftritt',
      ai: 'Die KI formuliert in Ihrer Tonalität, sobald Ihr Branding-Kit hochgeladen ist',
      traditional: 'Jede Frage von Hand bearbeiten',
    },
    languages: {
      label: 'Mehrsprachigkeit',
      ai: 'Über 180 Sprachen per KI-Übersetzung, auch nach Änderungen synchron',
      traditional: 'Von Hand übersetzen oder pro Sprache bezahlen',
    },
    source: {
      label: 'Entwurf aus eigenem Material',
      ai: 'Liest ein Briefing als PDF und entwirft Fragen aus Ihrem eigenen Material',
      traditional: 'Kann keinen Entwurf aus einem Briefing erstellen',
    },
    traditionalWins: {
      label: 'Wann das klassische Tool besser ist',
      ai: 'Bei alltäglichen Umfragen nie',
      traditional:
        'Bei stark regulierten Fragebögen (klinische Studien, rechtliche Angaben), deren Wortlaut vorgeschrieben ist',
    },
    caption: 'Die KI übernimmt die Redaktion. Die Strategie bleibt bei Ihnen.',
  },

  steps: {
    title: 'In vier Schritten eine Umfrage mit KI erstellen',
    description:
      'Der Ablauf ist immer derselbe, ob Sie mit einem Prompt, einem PDF-Briefing oder einer der über 100 Vorlagen starten.',
    prompt: {
      title: 'Umfrage beschreiben',
      description:
        'Geben Sie einen Prompt ein, laden Sie ein PDF-Briefing hoch oder wählen Sie eine Vorlage. Je genauer, desto besser: „Vierteljährliche Pulsbefragung für ein Vertriebsteam mit 40 Personen, 8 Fragen, Likert-Skala plus zwei offene Fragen“ ergibt einen besseren Entwurf als „Mach mir eine Mitarbeiterumfrage“.',
      imageAlt: 'Screenshot des KI-Umfragegenerators in Formester',
    },
    customize: {
      title: 'Anpassen und gestalten',
      description:
        'Bearbeiten Sie Fragen per Drag-and-Drop, entfernen Sie, was Sie nicht brauchen, oder fügen Sie neue Fragen hinzu. Ergänzen Sie Bilder, Videos oder Ihr Branding. Passen Sie Themes, Schriften und Layouts an Ihren Stil an.',
      imageAlt: 'Screenshot der Branding-Einstellungen in Formester',
    },
    share: {
      title: 'Per Link, QR-Code oder Einbettung teilen',
      description:
        'Teilen Sie einen öffentlichen Link, lassen Sie einen QR-Code scannen oder betten Sie die Umfrage in sechs Layouts auf jeder Website ein (Standard, Popup, Sidebar, Seitentab, Popover, Vollbild). Jede Einreichung löst die nativen Integrationen mit HubSpot, Google Sheets, Slack, Stripe und Calendly aus.',
      imageAlt: 'Screenshot des Bereichs zum Veröffentlichen eines Formulars in Formester',
    },
    analyze: {
      title: 'Ergebnisse auswerten',
      description_markdown:
        'Verfolgen Sie Antworten in Echtzeit im Dashboard der [Formularanalyse](/features/form-analytics/). Exportieren Sie die Ergebnisse als CSV oder nach Google Sheets, um sie genauer auszuwerten. Unvollständige Einreichungen zeigen Ihnen abgebrochene Antworten.',
      imageAlt: 'Screenshot der unvollständigen Einreichungen in Formester',
    },
  },

  benefits: {
    eyebrow: 'Warum unser Generator',
    title: 'Drei Dinge, die unser Umfragetool kann und ein leeres Blatt nicht',
    description:
      'Erstellen Sie Umfragen sofort: Der KI-Umfragegenerator macht aus Ihrem Prompt passende Fragen und spart Ihnen Handarbeit.',
    start: {
      title: 'Kein leeres Formular am Anfang',
      description:
        'Die meisten Umfragen kosten 90 Minuten Schreibzeit. Nicht, weil die Fragen schwierig sind, sondern weil der Einstieg es ist. Fügen Sie Ihre Idee ein, erhalten Sie einen Entwurf und bearbeiten Sie ihn. Die erste brauchbare Frage steht in unter 30 Sekunden.',
    },
    questions: {
      title: 'Fragen, die sich bewährt haben',
      description:
        'Der Generator stützt sich auf Muster aus CSAT-, NPS-, eNPS- und Pulsbefragungen. Sie erreichen laut Branchen-Benchmarks von 2025 Rücklaufquoten von 20 bis 30 % bei Kundenumfragen und 76 % bei der durchschnittlichen Mitarbeiterumfrage. Nutzen Sie die Muster, formulieren Sie die Fragen um und verschicken Sie die Umfrage.',
    },
    bias: {
      title: 'Verzerrungen vor dem Start erkennen',
      description:
        'Suggestive, doppelte, absolute und wertende Formulierungen werden vor dem Versand markiert. Der Generator gibt nicht vor, perfekt zu sein. Etwa ein Drittel der von KI entworfenen Umfragefragen besteht psychometrische Prüfungen ohne Änderungen, so eine Studie in Current Psychology von 2025. Deshalb landet jeder Entwurf im Editor, bevor er verschickt wird.',
    },
  },

  features: {
    title: 'Erweiterte KI-Funktionen für Ihre Umfragen',
    offline: {
      title: 'Umfragen offline ausfüllen',
      description_markdown:
        'Kein Internet? Kein Problem! Befragte können [Umfragen offline ausfüllen](/features/offline-forms/). Sobald wieder eine Verbindung besteht, werden die Antworten automatisch synchronisiert.',
      imageAlt: 'Illustration von Offline-Formularen in Formester',
    },
    qrCode: {
      title: 'QR-Code für jede Umfrage',
      description_markdown:
        'Jede Umfrage bekommt einen [eigenen QR-Code](/features/qr-code-generator/). Befragte scannen ihn und füllen die Umfrage direkt aus.',
      imageAlt: 'Screenshot des QR-Code-Generators in Formester',
    },
    autoresponder: {
      title: 'Automatische E-Mails',
      description_markdown:
        'Mit dem [Autoresponder](/features/autoresponder-email/) schicken Sie Befragten automatisch Bestätigungen, Dankesnachrichten oder Folge-E-Mails. Außerdem können Sie sich bei neuen Antworten sofort benachrichtigen lassen.',
      imageAlt: 'Illustration des Autoresponders in Formester',
    },
    integrations: {
      title: 'Mit über 1.000 Apps verbinden',
      description_markdown:
        'Verbinden Sie Google Sheets, Slack, HubSpot, Zapier und weitere Apps, um [Workflows zu automatisieren](/integrations/) und mühelos Erkenntnisse zu gewinnen.',
      imageAlt: 'Screenshot des Bereichs zum Veröffentlichen eines Formulars in Formester',
    },
  },

  teams: {
    eyebrow: 'Wer Formester nutzt',
    title: 'Für das Team, das die Umfrage am Montag verschicken muss',
    description:
      'Sechs Teams nutzen diesen Generator jede Woche. Jedes startet woanders, und alle nutzen denselben Ablauf.',
    hr: {
      title: 'Personalabteilungen',
      description:
        'Führen Sie vierteljährliche Pulsbefragungen, eNPS, Austrittsgespräche und Onboarding-Check-ins durch. Laden Sie eine Stellenbeschreibung oder Ihre Unternehmenswerte als PDF hoch, und die KI hält die Sprache über den ganzen Zyklus einheitlich.',
      button: 'Vorlage zum Mitarbeiterengagement →',
    },
    marketing: {
      title: 'Marketing',
      description:
        'Testen Sie Positionierung und Botschaften, messen Sie die Markenbekanntheit und holen Sie Feedback nach Kampagnen ein. Die KI formuliert Fragen in der Tonalität Ihrer Marke, statt wie ein Marktforschungsinstitut zu klingen.',
      button: 'Vorlage zur Markenbekanntheit →',
    },
    product: {
      title: 'Produktmanagement',
      description:
        'Testen Sie, ob eine Funktion nützlich ist, bevor Sie sie bauen, prüfen Sie Namen und finden Sie die Frage, die Ihre Roadmap längst braucht. Fügen Sie ein PRD ein, und die Umfrage erreicht innerhalb einer Stunde die richtigen Befragten.',
      button: 'Vorlage für Kundenfeedback →',
    },
    customerSuccess: {
      title: 'Kundenbetreuung',
      description:
        'NPS, CSAT, Scoring des Abwanderungsrisikos und Umfragen nach gelösten Support-Fällen. Bedingte Logik leitet Kritiker und Promotoren automatisch zur passenden Nachverfolgung weiter.',
      button: 'Vorlage zur Kundenzufriedenheit →',
    },
    research: {
      title: 'Forschung',
      description:
        'Führen Sie Marktforschung, Screening-Umfragen und Langzeitbefragungen von Gruppen durch. Die KI hilft Ihnen, die vier häufigsten Verzerrungen (suggestiv, doppelt, absolut und wertend) vor dem Start zu vermeiden.',
      button: 'Vorlage zum Konsumverhalten →',
    },
    education: {
      title: 'Schulen, Hochschulen und Training',
      description:
        'Kursfeedback, Bewertung von Lehrenden, Tests nach Schulungen und Reflexion zum Semesterende. Wenn Sie Antworten bewerten möchten, wandeln Sie dieselbe Umfrage mit einem Klick in ein Quiz um.',
      button: 'Vorlage zur Kursbewertung →',
    },
  },

  templates: {
    eyebrow: 'Vorlagen',
    title: 'Über 100 Umfragevorlagen mit bereits bestandener Prüfung auf Verzerrungen',
    description:
      'Jede Vorlage ist eine echte Umfrage, die wir selbst verschickt oder nach einem veröffentlichten Benchmark erstellt haben. Wählen Sie eine aus, passen Sie sie per Prompt an und verschicken Sie sie. Die Vorlagen sind auf Englisch.',
    csat: 'Kundenzufriedenheit (CSAT)',
    nps: 'NPS-Umfrage erstellen (Anleitung, Englisch)',
    engagement: 'Mitarbeiterengagement',
    feedback: 'Kundenfeedback',
    brand: 'Markenbekanntheit',
    course: 'Kursbewertung',
    button: 'Alle über 100 Umfragevorlagen ansehen →',
  },

  privacy: {
    eyebrow: 'Datenschutz und Datenhoheit',
    title: 'Ihre Umfragedaten gehören Ihnen. Wir trainieren nicht damit.',
    paragraphs: [
      'Kundendaten, die Sie an Formester übermitteln, werden nicht für das Training von KI-Modellen, für Werbung, Analysen oder Marketing verwendet. Das steht in Abschnitt 4.4 unseres Auftragsverarbeitungsvertrags (AVV) und nicht versteckt in einem Hilfeartikel. Die KI, die Ihre Fragen entwirft, ist Google Gemini. Sie steht in der Liste der Unterauftragsverarbeiter im AVV, sodass Sie das in 30 Sekunden prüfen können.',
      'Ihr Konto ist bei der Speicherung verschlüsselt, Ihre Antworten werden per TLS übertragen, und Zahlungsdaten sind über Stripe zusätzlich mit AES-256 geschützt. Wir erfüllen DSGVO, UK GDPR und CCPA. Nach SOC 2 oder ISO 27001 sind wir noch nicht zertifiziert, und das sagen wir auf der Sicherheitsseite offen, statt etwas anderes anzudeuten. Für HIPAA unterzeichnen wir im [Enterprise-Tarif](/enterprise/) ein BAA.',
    ],
    quoteLabel: 'AVV §4.4 · Januar 2026',
    quote:
      '„Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder das Training von Modellen der künstlichen Intelligenz oder des maschinellen Lernens, es sei denn, dies ist für die Erbringung der Dienste unbedingt erforderlich.“',
    quoteSource: 'Formester Data Processing Addendum (AVV), gültig ab Januar 2026. Aus dem Englischen übersetzt.',
    dpaLink: 'AVV lesen →',
    securityLink: 'Sicherheit im Überblick →',
  },

  api: {
    eyebrow: 'Für KI-Workflows gemacht',
    title: 'Ihre Umfrageantworten, bereit für die KI, die Sie schon nutzen',
    description:
      'Jede Formester-Umfrage bringt eine REST-API und einen MCP-Server mit, damit Ihre Antworten nicht in einer CSV-Datei enden. Übertragen Sie NPS-Werte an Ihren Agenten für die Kundenbetreuung oder eNPS-Werte an Ihren HR-Copiloten. Kein anderer Anbieter auf dieser Liste bietet MCP.',
    mcp: {
      badge: 'MCP-Server',
      title: 'Formester mit Claude, ChatGPT oder jedem MCP-fähigen Modell verbinden',
      chips: ['Claude', 'ChatGPT', 'Eigene Agenten'],
      description:
        'Verbinden Sie Formester mit einem MCP-fähigen Modell und lassen Sie es Ihre Antworten direkt lesen. Fragen Sie Claude „Was haben Kritiker im letzten Quartal gesagt?“ oder lassen Sie einen eigenen Agenten Antworten mit niedrigem CSAT an die zuständige Kundenbetreuung melden. Über dieselbe Integration beobachten HR-Copiloten den eNPS in Echtzeit.',
      button: 'MCP-Anleitung lesen (Englisch) →',
    },
    rest: {
      badge: 'REST API v2',
      title: 'Oder bauen Sie direkt auf der REST-API auf',
      chips: ['Token per Self-Service', 'Zugriff auf Organisationsebene', 'Ab Business-Tarif'],
      description:
        'Holen Sie Antworten in Ihr Data Warehouse, schicken Sie vorausgefüllte Umfrage-URLs aus Ihrem CRM zurück oder bauen Sie eine eigene Auswertung. Ihr Token erstellen Sie unter app.formester.com/api mit zwei Klicks selbst. Kein Support-Ticket, keine Wartezeit.',
      button: 'API-Dokumentation lesen (Englisch) →',
    },
  },

  testimonials: {
    title: 'Das sagen unsere Kunden über Formester',
    note: 'Die Kundenstimmen wurden aus dem Englischen übersetzt.',
    alex: 'Wir haben vorher etwa 4 Quiz-Tools für unseren Lead-Funnel ausprobiert, und ehrlich gesagt ist das hier das einzige, das mich am Ende nicht genervt hat. Die KI hat den Großteil der Arbeit erledigt, und die Anpassungen funktionieren wirklich.',
    chris:
      'Sehr intuitiv, und die Umfragen sehen direkt richtig professionell aus. Vor allem: Ich habe mir eine eigene Bewertungsskala gewünscht, und sie war innerhalb weniger Stunden fertig. Ein hervorragender Support, eindeutig besser als bei Jotform.',
    costanza:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist für mich eine der großen Stärken des Produkts. Außerdem beantwortet der Gründer selbst Fragen und klärt Unklarheiten. Das erlebt man nicht alle Tage.',
    michele:
      'Ich ziehe gerade meine Formulare von Paperform um, das ich über 4 Jahre genutzt habe. Bisher bin ich begeistert! Die eingebetteten Formulare und Pop-ups von Paperform auf meinen Websites und denen meines Mannes habe ich schon durch Formester-Formulare ersetzt.',
    deepika:
      'Der KI-Formular-Generator von Formester bietet viele Anpassungsmöglichkeiten. Online-Formulare lassen sich sehr einfach erstellen. Die erstellten Formulare sind benutzerfreundlich und funktionieren auf dem Smartphone und am Desktop. Wir können auch eigene Designs erstellen. Datei-Uploads sind in Umfragen ebenfalls möglich. Mir gefällt, wie einfach ich in wenigen Minuten Formulare erstellen kann, ganz ohne Programmierkenntnisse. Die Oberfläche ist sehr ansprechend und leicht zu bedienen. Vorkenntnisse braucht man keine.',
  },

  cta: {
    title: 'Bereit, Ihr perfektes Formular zu erstellen?',
    description:
      'Nutzen Sie fortschrittliche KI, unbegrenzte Formulare und mehr. Weitere Details finden Sie auf der Preisseite.',
    button: 'Jetzt kostenlos starten',
  },

  tools: {
    eyebrow: 'Mehr von Formester',
    title: 'Weitere KI-Tools von Formester',
    description: 'Dieselbe KI für vier weitere Dinge, die Sie heute wahrscheinlich auch noch erstellen müssen.',
    button: 'Ansehen →',
    forms: {
      title: 'KI-Formular-Generator',
      description: 'Erstellen Sie jedes Formular (Leads, Anmeldung, Aufnahme) aus einem Prompt oder PDF.',
    },
    quizzes: {
      title: 'KI-Quiz-Generator',
      description:
        'Automatisch ausgewertete Quizze mit gewichteten Punkten, Zeitlimit und Weiterleitung je nach Ergebnis.',
    },
    multilingual: {
      title: 'Mehrsprachige Formulare mit KI',
      description: 'Ein Ausgangsformular, über 180 Sprachen, immer synchron.',
    },
    logic: {
      title: 'Bedingte Logik mit KI',
      description: 'Erstellen Sie bedingte Logik aus einer Beschreibung in eigenen Worten.',
    },
  },

  faq: {
    title: 'Häufig gestellte Fragen',
    items: [
      {
        question: 'Wie hilft KI beim Erstellen einer Umfrage?',
        answer:
          'Die KI von Formester generiert kluge Fragen, verbessert den Aufbau und erstellt aus Ihren Eingaben einsatzbereite Umfragen.',
      },
      {
        question: 'Kann ich mit Formester kostenlos eine Umfrage erstellen?',
        answer: `Ja. Die grundlegenden KI-Funktionen für Umfragen sind kostenlos. Der Free-Tarif enthält unbegrenzte Formulare, unbegrenzte Antworten, den KI-Umfragegenerator, alle Feldtypen, die Abbruchanalyse und Zahlungen. Auf Umfragen im Free-Tarif erscheint das Formester-Branding. Ab dem Personal-Tarif (${personalMonthly.price} pro Monat) entfernen Sie es. Weitere Funktionen gibt es in den kostenpflichtigen Tarifen. Alle Preise in US-Dollar.`,
      },
      {
        question: 'Kann ich die Fragen der KI bearbeiten?',
        answer: 'Ja. Sie können Fragen vollständig anpassen, neue hinzufügen und das Layout jederzeit ändern.',
      },
      {
        question: 'Welche Eingaben akzeptiert der KI-Umfragegenerator?',
        answer:
          'Drei: einen Prompt (schreiben Sie in eigenen Worten, was Sie brauchen), eine Liste vorhandener Fragen (Formester ordnet, überarbeitet und strukturiert sie) oder ein Briefing als PDF (die KI liest die Datei und entwirft Fragen aus Ihrem eigenen Material). DOCX, PowerPoint, Bilder und öffentliche URLs werden derzeit nicht unterstützt.',
      },
      {
        question: 'Welche Fragetypen erstellt die KI?',
        answer:
          'Mehrfachauswahl, Einfachauswahl und Dropdown. Wahr-oder-falsch-Fragen werden als Einfachauswahl mit den beiden Optionen „Wahr“ und „Falsch“ erstellt. Offene Fragen, Skalen, Bewertungen, NPS und Datumsfelder fügen Sie im Editor mit einem Klick hinzu.',
      },
      {
        question: 'Kann ich aus meiner Umfrage ein Quiz oder eine Abstimmung machen?',
        answer:
          'Ja, beides. Im selben Editor wird aus einer Umfrage ein Punkte-Quiz mit gewichteten Punkten, Bestehensgrenze und Zeitlimit. Mit einem Klick wird daraus eine Abstimmung mit einer einzigen Frage, die Sie in sozialen Netzwerken oder als Popover im Seitentab einbetten.',
      },
      {
        question: 'Wie teile ich meine Online-Umfrage?',
        answer:
          'Sie haben drei Möglichkeiten: einen öffentlichen Link (auf Wunsch mit Passwortschutz), einen QR-Code (als PNG, JPEG oder SVG, Farbe anpassbar) oder einen Code zum Einbetten in sechs Layouts: Standard, Popup, Sidebar, Seitentab, Popover und Vollbild. Den Link verschicken Sie per E-Mail, in sozialen Netzwerken oder auf Ihrer Website. Die Einbettung funktioniert auf Webflow, WordPress, Wix, Shopify, Canva und mit eigenem HTML.',
      },
      {
        question: 'Kann ich eine anonyme Umfrage erstellen?',
        answer:
          'Ja. Aktivieren Sie in den Formulareinstellungen Anonyme Einreichung. Dann können Befragte die Umfrage ohne persönliche Angaben absenden. Fragen Sie in der Umfrage selbst auch nicht nach Namen oder E-Mail-Adresse.',
      },
      {
        question: 'Wie geht Formester mit den Daten um, die ich an die KI sende?',
        answer:
          'Kundendaten werden nicht für das Training von KI-Modellen, für Werbung, Marketing oder Analysen verwendet. Das steht in Abschnitt 4.4 unseres AVV. Die KI ist Google Gemini und wird in der Liste der Unterauftragsverarbeiter desselben AVV genannt. Wir erfüllen DSGVO, UK GDPR und CCPA. Die Daten werden per TLS übertragen und verschlüsselt gespeichert, und Zahlungsdaten sind über Stripe zusätzlich mit AES-256 geschützt.',
      },
      {
        question: 'Kann ich eine Umfrage in mehreren Sprachen durchführen?',
        answer:
          'Ja. Die KI-Übersetzung unterstützt über 180 Sprachen aus einer einzigen Ausgangsumfrage, und die Übersetzungen bleiben synchron, wenn Sie das Original ändern. Wenn Sie jede Formulierung selbst bestimmen möchten, übersetzen Sie Feld für Feld von Hand.',
      },
      {
        question: 'Welche Integrationen werden bei einer neuen Antwort automatisch ausgelöst?',
        answer:
          'Nativ: HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit, GA4 und GTM. Webhooks werden ausgelöst, wenn eine Einreichung erstellt, aktualisiert oder gelöscht wird. Zapier deckt mit über 1.000 Apps alles Weitere ab. Auch das automatische Ausfüllen aus Google Sheets, Airtable, Notion, Excel und den meisten CRMs wird unterstützt.',
      },
      {
        question: 'Wie genau sind die Fragen, die die KI erstellt?',
        answer:
          'Laut einer Studie in BMC Medical Education von 2025 waren 22 % der von KI entworfenen Fragen mit genau einer besten Antwort direkt verwendbar, 47 % brauchten kleinere Änderungen und 31 % mussten komplett überarbeitet werden. Eine weitere Studie in Current Psychology von 2025 ergab, dass etwa zwei Drittel der von KI erstellten Umfragefragen gute psychometrische Eigenschaften hatten (Faktorladungen über 0,40). Ein Drittel war gleichwertig mit etablierten, von Menschen geschriebenen Messinstrumenten. Ehrlich gesagt: Die KI liefert Ihnen schnell einen guten Entwurf. Mit dem Editor wird daraus eine Umfrage, die sich zu verschicken lohnt.',
      },
      {
        question: 'Kann eine Umfrage offline ausgefüllt werden?',
        answer:
          'Ja. Im Offline-Modus von Formester füllen Befragte eine Umfrage auch ohne Internetverbindung aus. Die Antworten werden automatisch synchronisiert, sobald das Gerät wieder online ist. Das hilft bei Feldforschung, Umfragen im Geschäft, Konferenzen und Datenerhebung in ländlichen Gebieten.',
      },
    ],
  },
}
