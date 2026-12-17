import { businessMonthly, personalMonthly, personalYearly } from '../../../constants/plan.de.js'
import { TEAM_COUNT } from '../../../constants/userCount.de.js'

export default {
  meta: {
    title: 'Formular-Generator mit KI: kostenlos starten | Formester',
    description:
      'KI-Formular-Generator: in 30 Sekunden aus Prompt, PDF, Bild oder URL ein fertiges Formular erstellen. Kostenlos, mit unbegrenzten Antworten.',
    keywords:
      'KI-Formular-Generator, Formular-Generator, Formulargenerator, Formular mit KI erstellen, Online-Formular erstellen, PDF in Formular umwandeln',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Startseite',
    breadcrumb: 'KI-Formular-Generator',
    appName: 'Formester KI-Formular-Generator',
    appDescription:
      'Der KI-Formular-Generator von Formester macht aus einem Prompt, einem PDF, einer URL oder einem Bild in 30 Sekunden ein bearbeitbares, fertiges Formular. Der Free-Tarif enthält unbegrenzte Formulare und Antworten.',
    howTo: 'So machen Sie aus einem PDF ein ausfüllbares Formular',
  },

  hero: {
    title: 'Kostenloser **KI-Formular-Generator:** in 30 Sekunden zum fertigen Formular',
    description:
      'Beschreiben Sie das gewünschte Ergebnis, fügen Sie eine URL ein oder laden Sie ein PDF oder Bild hoch. Formester erstellt in 30 Sekunden ein bearbeitbares Formular. Danach veröffentlichen Sie es und sammeln Antworten. Der Free-Tarif enthält unbegrenzte Formulare und Antworten.',
    button: 'Mein Formular generieren',
    placeholder:
      'Beschreiben Sie das Formular, das Sie brauchen. Beispiel: Eine Umfrage zur Kundenzufriedenheit mit 5-Sterne-Bewertung, einem offenen Feedbackfeld und einem Umschalter, mit dem Befragte einer Rückfrage zustimmen können',
    suggestions: {
      jobApplication: {
        label: 'Bewerbungsformular',
        text: 'Bewerbungsformular für eine Stelle als Senior React Developer mit Lebenslauf-Upload und einem Dropdown für die Gehaltsvorstellung.',
      },
      churn: {
        label: 'Kündigungsumfrage',
        text: 'Kurze Umfrage mit fünf Fragen für Kunden eines B2B-SaaS-Anbieters, die diesen Monat ihr Abo gekündigt haben.',
      },
      eventFeedback: {
        label: 'Event-Feedback',
        text: 'Feedbackformular nach einer Veranstaltung mit Sternebewertung für jede Session und einem Freitextfeld „Was sollten wir streichen?“.',
      },
    },
    footer: [
      `Von über ${TEAM_COUNT} Teams genutzt`,
      'Bewertung 4,7/5 auf G2',
      'Dauerhaft kostenlos',
      'Keine Kreditkarte nötig',
    ],
  },

  steps: {
    eyebrow: 'Von der Idee zum fertigen Formular',
    title: 'Ihr Formular ist echt und vollständig bearbeitbar',
    description:
      'Starten Sie mit einem Prompt, einem PDF, einem Bild oder einer URL. Formester erstellt daraus ein fertiges Formular, das Sie bearbeiten und veröffentlichen können.',
    edit: {
      title: 'Bearbeitbare Felder statt eines Textentwurfs',
      description: 'Prüfen Sie Feldtypen, Validierung und bedingte Logik im Formester-Editor.',
    },
    publish: {
      title: 'Veröffentlichen, wo Sie arbeiten',
      description:
        'Teilen Sie einen Link, betten Sie das Formular ein, nehmen Sie Zahlungen an oder senden Sie Antworten an Ihr CRM.',
    },
    imageAlt: 'Die Formester-KI erstellt aus einem eingegebenen Prompt ein echtes, bearbeitbares Formular',
  },

  pdf: {
    eyebrow: 'PDF zu Formular',
    title: 'Jedes PDF in ein ausfüllbares Formular verwandeln',
    description:
      'Viele Formulare, die Teams brauchen, gibt es schon als PDF: Aufnahmebögen, Anmeldebögen, Einwilligungserklärungen, Bewerbungen. Statt sie Feld für Feld nachzubauen, [laden Sie einfach die Datei hoch](/features/convert-pdf-to-fillable-form/).',
    upload: {
      name: 'PDF hochladen',
      text: 'Laden Sie Ihr PDF hoch. Es kann ein gestaltetes Dokument oder ein eingescanntes Papierformular sein.',
    },
    detect: {
      name: 'Die KI erkennt die Felder',
      text: 'Die KI erkennt die Felder und baut jedes als interaktives Eingabefeld nach: Textfelder, Checkboxen, Dropdowns.',
    },
    publish: {
      name: 'Veröffentlichen',
      text: 'Veröffentlichen Sie das Formular. Die Befragten füllen es über einen Link aus, und die Einreichungen landen in Ihrem Dashboard statt in Ihrem Postfach.',
    },
    imageAlt: 'Ein PDF wird hochgeladen und von der Formester-KI in ein ausfüllbares Formular umgewandelt',
    note: 'Formester kann außerdem jeder Person, die das Formular absendet, automatisch [eine PDF-Kopie ihrer Einreichung](/features/form-to-pdf/) schicken. So gelangen unterschriebene Aufnahmebögen und Bewerbungen von selbst zurück in Ihre Dokumentenabläufe.',
  },

  compare: {
    eyebrow: 'Vergleich',
    title: 'Formester im Vergleich mit Jotform, Fillout und Google Forms',
    description: 'Vergleichen Sie die aktuellen Grenzen der kostenlosen Tarife und die Preise.',
    logoAlts: {
      formester: 'Formester-Logo',
      jotform: 'Jotform-Logo',
      fillout: 'Fillout-Logo',
      googleForms: 'Google-Forms-Logo',
    },
    responses: {
      label: 'Antworten im kostenlosen Tarif',
      formester: 'Unbegrenzt',
      jotform: '100 pro Monat',
      fillout: '1.000 pro Monat',
      googleForms: 'Keine feste Grenze (begrenzt durch den Drive-Speicher)',
    },
    forms: {
      label: 'Formulare im kostenlosen Tarif',
      formester: 'Unbegrenzt',
      jotform: '5',
      fillout: 'Unbegrenzt',
      googleForms: 'Keine feste Grenze',
    },
    paidPlan: {
      label: 'Erster bezahlter Tarif',
      formester: `${personalMonthly.price}/Monat (${personalYearly.price} bei jährlicher Zahlung)`,
      jotform: '34 $/Monat bei jährlicher Zahlung',
      fillout: 'Ab 15 $/Monat bei jährlicher Zahlung',
      googleForms: '6 $ pro Person/Monat (Workspace)',
    },
    paidFeatures: {
      label: 'Was der erste bezahlte Tarif bietet',
      formester: 'Kein Formester-Branding, bedingte Logik, GA4 und GTM',
      jotform: 'Höhere Grenzen: 1.000 Einreichungen, 25 Formulare',
      fillout: 'Höhere Grenzen: 2.000 Antworten pro Monat',
      googleForms: 'Mehr Speicher und Admin-Funktionen',
    },
    note: 'Jeder Formester-Tarif, auch Free, enthält unbegrenzte Formulare, Antworten und Felder. Bezahlte Tarife bringen zusätzliche Funktionen, bei den meisten Wettbewerbern dagegen mehr Volumen. Preise zuletzt geprüft im August 2026, alle Angaben in US-Dollar.',
  },

  teams: {
    title: 'Vorlagen für jedes Team, mit KI an Ihren Bedarf angepasst',
    description:
      'Für Marketing, HR, Bildung und Operations: Wählen Sie eine bewährte Vorlage und passen Sie Fragen, Felder und Ablauf mit KI an Ihren Workflow an.',
    marketing: {
      title: 'Marketing-Teams',
      description:
        'Leadgenerierung, Veranstaltungsanmeldungen und Kampagnen-Feedback. Erstellen Sie ein Formular für Ihre Kampagne in der Zeit, die Sie für das Briefing brauchen, und übertragen Sie die Antworten direkt an Ihr CRM.',
      button: 'Vorlagen zur Leadgenerierung ansehen →',
    },
    hr: {
      title: 'HR-Teams',
      description:
        'Bewerbungen, Onboarding-Umfragen und 360-Grad-Feedback. Fügen Sie die Stellenbeschreibung ein, und die KI entwirft das Bewerbungsformular, inklusive Lebenslauf-Upload und Dropdown für die Gehaltsvorstellung.',
      button: 'Vorlagen für Bewerbungen ansehen →',
    },
    teachers: {
      title: 'Lehrkräfte',
      description:
        'Quizze, Aufgaben und Feedback von Lernenden. Mit dem KI-Quiz-Generator erstellen Sie in Sekunden Tests, die zu Ihrem Lehrplan passen.',
      button: 'Quiz-Vorlagen ansehen →',
    },
    trainers: {
      title: 'Training und Coaching',
      description:
        'Analysen von Schulungsbedarf und Kompetenzlücken und Feedback nach dem Training. Machen Sie mit einem einzigen Prompt aus einem Lehrplan einen Einstufungstest.',
      button: 'Vorlagen für Schulungen ansehen →',
    },
    founders: {
      title: 'Gründungsteams',
      description:
        'Kundeninterviews, Produktfeedback und Kündigungsumfragen. Erstellen Sie die Umfrage, teilen Sie den Link und sehen Sie sich noch am selben Tag die Abbruchanalyse an.',
      button: 'Feedback-Vorlagen ansehen →',
    },
    researchers: {
      title: 'Forschungsteams',
      description:
        'Fragebögen, [Einwilligungserklärungen](/consent-form-generator/) und das Screening von Teilnehmenden. Mit dem KI-Umfrage-Generator bekommen Sie dazu Fragen auf Forschungsniveau.',
      button: 'Vorlagen für Analysen und Tests ansehen →',
    },
    events: {
      title: 'Event-Teams',
      description:
        'Anmeldungen, Vortragsvorschläge und Feedback nach der Veranstaltung. Erstellen Sie alle Formulare für Ihr Event mit drei Prompts und sehen Sie live, wie die Antworten eingehen.',
      button: 'Vorlagen für Anmeldungen ansehen →',
    },
    nonprofits: {
      title: 'Gemeinnützige Organisationen',
      description:
        'Anmeldungen für Ehrenamtliche, Spenderdaten und Förderanträge. Erstellen Sie aus einem PDF mit Förderbedingungen in Sekunden Formulare, die auf die Vorgaben abgestimmt sind.',
      button: 'Spenden-Vorlagen ansehen →',
    },
  },

  developers: {
    eyebrow: 'Für Entwicklungsteams',
    title: 'Ihre Formulardaten, bereit für die KI, die Sie schon nutzen.',
    description:
      'Jedes Formester-Formular kommt mit REST-API und MCP-Server, damit Einreichungen nicht in einer CSV-Datei enden. Leiten Sie Leads an Ihren Agenten weiter. Übertragen Sie Bewerbungen an Ihren KI-Assistenten fürs Recruiting. Kein anderer Anbieter auf dieser Liste bietet MCP.',
    mcp: {
      badge: 'MCP-Server',
      title: 'Verbinden Sie Formester mit Claude, ChatGPT oder einem anderen MCP-fähigen Modell.',
      chips: ['Claude', 'ChatGPT', 'Eigene Agenten'],
      description:
        'Verbinden Sie Formester mit einem beliebigen MCP-fähigen Modell, das die Einreichungen Ihrer Formulare direkt liest. Fragen Sie Claude „Welche Leads aus dem Webinar-Formular dieser Woche passen am besten?“ oder lassen Sie einen eigenen Agenten Bewerbungen anhand des Stellenprofils bewerten und die besten für Ihr Recruiting-Team markieren.',
      button: 'MCP-Dokumentation lesen (Englisch) →',
    },
    api: {
      badge: 'REST API v2',
      title: 'Oder bauen Sie direkt auf der REST-API auf.',
      chips: ['Token per Self-Service', 'Webhooks', 'Ab Business-Tarif'],
      description:
        'Holen Sie Einreichungen in Ihr Data Warehouse, schicken Sie vorausgefüllte Formular-URLs aus Ihrem CRM zurück oder bauen Sie eine eigene Pipeline zur Datenanreicherung. Ihr API-Token erstellen Sie unter app.formester.com/api selbst, mit zwei Klicks. Kein Support-Ticket, keine Wartezeit.',
      button: 'API-Dokumentation lesen (Englisch) →',
    },
  },

  privacy: {
    eyebrow: 'Datenschutz und Datenhoheit',
    title: 'Ihre Inhalte trainieren keine KI. Nicht Ihre, nicht unsere und keine andere.',
    paragraphs: [
      'Wenn Sie ein PDF hochladen, einen Prompt einfügen oder ein Formular generieren, werden diese Inhalte nur zum Erstellen Ihres Formulars verwendet und für nichts anderes. Nach Abschnitt 4.4 unseres Auftragsverarbeitungsvertrags (AVV) verwendet Formester Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining. Für die Google-Gemini-Integration, mit der wir die KI-Funktionen betreiben, gilt dieselbe Grenze.',
      'Ihre Formularinhalte werden bei der Übertragung und bei der Speicherung verschlüsselt. Auch die Backups sind verschlüsselt, und auf Anfrage löschen wir Ihre Inhalte. Formester unterstützt die Einhaltung von DSGVO, UK GDPR und CCPA sowie im Enterprise-Tarif HIPAA mit einem unterzeichneten BAA.',
    ],
    quoteLabel: 'Aus dem AVV',
    quote: '„Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining.“',
    quoteSource:
      'Abschnitt 4.4 des Formester Data Processing Agreement (AVV), gültig ab Januar 2026. Aus dem Englischen übersetzt.',
    dpaLink: 'AVV lesen →',
    securityLink: 'Sicherheit im Überblick →',
  },

  features: {
    title: 'Was die KI für Sie übernimmt',
    button: 'Mehr erfahren →',
    quiz: {
      title: 'Quiz mit KI erstellen',
      description:
        'Beschreiben Sie das Thema, und die KI schreibt die Fragen, wählt die Formate und richtet die automatische Bewertung ein. Ergänzen Sie Bestehensgrenzen, gewichtete Punkte oder Minuspunkte, ganz ohne Formeln.',
    },
    logic: {
      title: 'Bedingte Logik mit KI',
      description:
        'Früher mussten Sie für Verzweigungen jeden Pfad von Hand anlegen. Sagen Sie der KI „Bei Nein zum Ende springen“, und sie richtet die Logik für Sie ein. So sehen Befragte nur die Fragen, die für sie gelten.',
    },
    translation: {
      title: 'Formulare mit KI übersetzen',
      description:
        'Übersetzen Sie ein Formular mit einem Klick in über 180 Sprachen. Die KI übersetzt jedes Feld, Sie können jeden Text danach von Hand anpassen und pflegen nur ein Formular statt einer Kopie pro Sprache.',
    },
    test: {
      title: 'Test mit KI erstellen',
      description:
        'Nennen Sie im Prompt ein Fach und einen Schwierigkeitsgrad, und Sie bekommen einen bewerteten Test mit Fragen, Antwortoptionen und Feedback. Vor dem Teilen ergänzen Sie ein Zeitlimit und begrenzen die Zahl der Versuche.',
    },
    survey: {
      title: 'Umfrage mit KI erstellen',
      description:
        'Nennen Sie die Entscheidung, die Sie treffen wollen, und die KI entwirft die passende Umfrage: die Reihenfolge der Fragen, die Skalentypen und ein offenes Feld, wo es sinnvoll ist.',
    },
    poll: {
      title: 'Abstimmung mit KI erstellen',
      description:
        'Geben Sie die Frage ein, die Sie klären wollen, und Sie bekommen eine fertige Abstimmung zum Teilen, mit einer Auswertung der Ergebnisse.',
    },
  },

  testimonials: {
    title: 'Das sagen Teams über Formester',
    note: 'Die Kundenstimmen wurden aus dem Englischen übersetzt.',
    shawn: {
      position: 'Bewertung auf Trustpilot · April 2026',
      comment:
        'Mit dem KI-Formular-Generator ist alles im Handumdrehen eingerichtet. 75 % meines Formulars waren damit fertig, weitere 25 % waren Feinschliff. Zusammen mit der Workflow-Automatisierung durch KI-Agenten nach dem Absenden ist das ein großartiges Gesamtpaket.',
    },
    natasha: {
      position: 'Bewertung auf Trustpilot · Juni 2026',
      comment:
        'Hat eine kreative Lösung gefunden, damit mein Formular genau so aussieht und funktioniert, wie ich es wollte. Auch sehr schnelle Antworten und ausgesprochen hilfsbereit!',
    },
    helene: {
      position: 'Bewertung auf Trustpilot · August 2025',
      comment:
        'Der kostenlose Tarif ist der beste von allen Angeboten, die ich verglichen habe. Auch die KI ist sehr hilfreich.',
    },
  },

  cta: {
    title: 'Sie brauchen ein Formular? Generieren Sie es jetzt.',
    description:
      'Starten Sie mit einem generierten Formular, passen Sie es an und veröffentlichen Sie es, wenn es fertig ist. Der Free-Tarif enthält unbegrenzte Formulare und Antworten.',
    button: 'Formular generieren',
  },

  moreTools: {
    title: 'Weitere KI-Tools von Formester',
    quiz: {
      title: 'Quiz mit KI erstellen',
      description: 'Tests mit Lösungen in Sekunden erstellen.',
    },
    survey: {
      title: 'Umfrage mit KI erstellen',
      description: 'Umfragen auf Forschungsniveau aus einem kurzen Briefing.',
    },
    multilingual: {
      title: 'Mehrsprachige Formulare mit KI',
      description: 'Jedes Formular automatisch in über 50 Sprachen übersetzen.',
    },
    workflows: {
      title: 'Workflow-Automatisierung',
      description: 'Nach jeder Einreichung KI-Aktionen ausführen, E-Mails versenden und Webhooks auslösen.',
    },
  },

  faq: {
    title: 'Häufig gestellte Fragen',
    items: [
      {
        question: 'Was ist ein KI-Formular-Generator?',
        answer:
          'Ein KI-Formular-Generator macht aus einer Beschreibung in eigenen Worten, einem PDF, einem Bild oder einem Textblock ein strukturiertes, ausfüllbares Formular. Statt Felder auf eine Arbeitsfläche zu ziehen, beschreiben Sie das Formular, das Sie brauchen, zum Beispiel „ein Bewerbungsformular für eine Stelle im Frontend mit Lebenslauf-Upload und einem Feld für das LinkedIn-Profil“. Die KI schreibt die Fragen, wählt die Feldtypen und richtet die bedingte Logik für Sie ein.',
      },
      {
        question: 'Wie funktioniert der KI-Formular-Generator?',
        answer:
          'Sie geben der KI etwas vor: eine schriftliche Beschreibung, eine Liste mit Fragen, die Sie schon haben, oder ein PDF. Die KI liest die Eingabe, schreibt die Felder, wählt für jedes den passenden Fragetyp und baut daraus ein fertiges Formular. Danach können Sie jedes Feld bearbeiten, das Design ändern oder die KI bitten, die Änderungen für Sie vorzunehmen. Die meisten Formulare sind in 30 Sekunden fertig.',
      },
      {
        question: 'Ist ein KI-Formular-Generator kostenlos?',
        answer:
          'Ja. Bei der Registrierung brauchen Sie keine Kreditkarte, und der Free-Tarif hat keine Grenzen für Formulare oder Antworten. Kostenpflichtige Tarife bieten zusätzlich eigenes Branding, bedingte Logik und API-Zugriff. Details zu den Tarifen finden Sie auf unserer Preisseite.',
      },
      {
        question: 'Kann ich ein generiertes Formular bearbeiten?',
        answer:
          'Ja. Sie beschreiben das Formular, und der Generator liefert eine funktionierende Version. Sie müssen also vorher nichts lernen. Danach bearbeiten Sie das Formular per Drag-and-Drop. Wenn Sie den Editor lieber nicht anfassen möchten, sagen Sie einfach der KI, was sie ändern soll.',
      },
      {
        question: 'Kann ich die von der KI erstellten Formulare anpassen?',
        answer:
          'Ja. Jedes generierte Formular öffnet sich im normalen Editor. Dort können Sie Felder hinzufügen oder entfernen, das Layout ändern, Ihr Branding-Kit anwenden und das Design bis hin zu eigenem CSS anpassen.',
      },
      {
        question: 'Kann ChatGPT ein Formular erstellen?',
        answer:
          'ChatGPT kann Formularfragen und Feldbezeichnungen entwerfen, aber kein ausfüllbares Formular bereitstellen, das Sie mit Befragten teilen, mit dem Sie Antworten sammeln oder das Sie mit Ihrem CRM verbinden. Ein KI-Formular-Generator wie Formester übernimmt beides: Er erstellt die Fragen und stellt sie als fertiges Formular unter einem Link zum Teilen bereit, mit einem Backend, das die Antworten speichert.',
      },
      {
        question: 'Kann ich aus einem PDF, einem Bild oder einer URL ein Formular machen?',
        answer:
          'Ja. Laden Sie ein nicht ausfüllbares PDF hoch, zum Beispiel ein eingescanntes Steuerformular oder einen Anmeldebogen zum Ausdrucken. Die KI von Formester erkennt die Felder, baut sie als interaktive Eingabefelder nach und veröffentlicht das Ergebnis als ausfüllbares Online-Formular. Sie müssen nichts von Hand nachbauen.',
      },
      {
        question: 'Welche KI eignet sich am besten zum Erstellen von Formularen?',
        answer:
          'Speziell für die Formularerstellung mit KI gibt es unter anderem Formester, Jotform, Fillout, Makeform, Weavely und Typeform. Allgemeine Assistenten wie ChatGPT und Gemini können Inhalte für Formulare vorschlagen, veröffentlichen aber keine fertigen Formulare. Achten Sie bei der Auswahl darauf, ob Sie ohne Registrierung kostenlos generieren können, ob mehrere Eingabequellen unterstützt werden (Prompt, PDF, Bild, URL) und ob es eine direkte Verbindung zu Ihrem CRM und Ihren Automatisierungstools gibt.',
      },
      {
        question: 'Kann KI ein Formular für mich ausfüllen?',
        answer:
          'Die KI von Formester erstellt das Formular. Das Ausfüllen ist ein eigener Vorgang. Wenn Sie ein Formular automatisch mit vorhandenen Daten füllen möchten, zum Beispiel eine Lieferadresse aus einem CRM-Datensatz, können Sie Formester über unsere Integrationen mit Ihrem CRM verbinden. Bei Formularen für Befragte gibt jede Person ihre Antworten selbst ein.',
      },
      {
        question: 'Was kostet der KI-Formular-Generator?',
        answer: `Für den Start nichts. Der Free-Tarif kostet dauerhaft 0 $ und enthält unbegrenzte Formulare und Antworten. Personal kostet ${personalMonthly.price} pro Monat und entfernt das Formester-Branding. Business kostet ${businessMonthly.price} pro Monat und bietet zusätzlich API-Zugriff und PDF-Exporte. Kein Tarif berechnet Gebühren pro Formular oder pro Antwort. Alle Preise in US-Dollar.`,
      },
      {
        question: 'Was unterscheidet Formester vom KI-Formular-Generator von Jotform?',
        answer:
          'Beide erstellen Formulare aus einem Prompt. Der Unterschied zeigt sich im kostenlosen Tarif: Bei Jotform sind dort 5 Formulare und 100 Einreichungen pro Monat möglich, bei Formester gibt es für beides keine Grenze. Dafür bietet Jotform deutlich mehr Vorlagen und Integrationen, was bei komplexen Workflows in großen Unternehmen wichtig ist. Wenn es Ihnen vor allem darauf ankommt, was Sie ohne Bezahlung bekommen, ist Formester die bessere Wahl.',
      },
      {
        question: 'Mit welchen Eingaben kann ich ein Formular generieren?',
        answer:
          'Mit einem Prompt in eigenen Worten, einer Liste mit Fragen, die Sie schon haben, einem PDF, einem Bild oder einer öffentlichen URL. PDFs können gestaltete Dokumente oder Scans von Papierformularen sein. Die KI erkennt in beiden Fällen den Aufbau und baut ihn als interaktive Felder nach.',
      },
      {
        question: 'Trainiert Formester KI-Modelle mit meinen Formulardaten?',
        answer:
          'Nein. Kundendaten werden nicht für Analysen, Werbung oder das Training von Modellen verwendet, weder für unsere noch für die von Dritten. Das gilt für Ihre Prompts, Ihre Formularinhalte und die Einreichungen Ihrer Befragten. Die Daten werden bei der Übertragung und bei der Speicherung verschlüsselt, und Formester erfüllt DSGVO, UK GDPR und CCPA.',
      },
      {
        question: 'Brauchen Befragte ein Konto, um mein Formular auszufüllen?',
        answer:
          'Nein. Sie teilen einen Link oder einen QR-Code oder betten das Formular ein, und alle können es im Browser ausfüllen. Wenn Sie keine Identität erfassen möchten, können Sie auch anonyme Einreichungen erlauben.',
      },
    ],
  },
}
