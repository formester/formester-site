import { USER_COUNT } from '../../../constants/userCount.de.js'

export default {
  meta: {
    title: 'Fragebogen erstellen: online und kostenlos | Formester',
    description:
      'Erstellen Sie Ihren Fragebogen online und kostenlos: Fragen mit KI generieren, per Link oder QR-Code teilen und Antworten im Dashboard auswerten.',
    keywords:
      'Fragebogen erstellen, Fragebogen online erstellen, Fragebogen kostenlos erstellen, Online-Fragebogen, Fragebogen-Generator, Likert-Skala, KI-Fragebogen',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Startseite',
    breadcrumb: 'Fragebogen erstellen',
    appName: 'Formester Fragebogen-Generator',
    appDescription:
      'Online-Fragebogen-Generator mit KI, Vorlagen und Auswertungen der Antworten. Der Free-Tarif enthält unbegrenzte Fragebögen, unbegrenzte Antworten und alle Fragetypen. Logik gibt es ab dem Personal-Tarif.',
  },

  hero: {
    title: 'Fragebogen online erstellen: kostenlos und mit KI',
    description:
      'Beschreiben Sie, was Sie fragen möchten, fügen Sie vorhandene Fragen ein oder laden Sie ein PDF oder Bild hoch. Die KI erstellt einen Entwurf, den Sie bearbeiten und dann per Link, QR-Code oder Einbettung teilen. Im Free-Tarif gibt es kein Limit für Fragebögen oder Antworten.',
    button: 'Kostenlosen Fragebogen erstellen',
    placeholder: 'Beschreiben Sie Ihren Fragebogen, fügen Sie Ihre Fragen ein oder laden Sie ein PDF oder Bild hoch …',
    suggestionsTitle: 'Beliebte Fragebögen zum Ausprobieren',
    templatesLink: 'Lieber mit einer Vorlage starten? Fragebogen-Vorlagen ansehen',
    suggestions: {
      students: {
        label: 'Feedback von Studierenden zum Semester',
        text: 'Feedbackfragebogen für Studierende zu diesem Semester, mit Bewertungsskalen und einer offenen Frage.',
      },
      patients: {
        label: 'Patientenaufnahme mit Anamnese',
        text: 'Fragebogen zur Patientenaufnahme mit Symptomen, Krankengeschichte und Kontaktdaten.',
      },
      research: {
        label: 'Anonyme Forschung mit Einwilligung',
        text: 'Anonymer Fragebogen für mein Forschungsprojekt, mit einer Einwilligungsfrage und Likert-Skalen.',
      },
      employees: {
        label: 'Arbeitsbelastung und Unterstützung im Team',
        text: 'Anonyme Mitarbeiterbefragung zu Arbeitsbelastung, Unterstützung im Team und Weiterentwicklung, mit Bewertungsskalen.',
      },
      market: {
        label: 'Marktforschung zu einem neuen Produkt',
        text: 'Marktforschungsfragebogen zu einem neuen Produkt: wer es kauft, wie oft und welcher Preis angemessen wirkt.',
      },
      customers: {
        label: 'Kundenzufriedenheit von 0 bis 10',
        text: 'Umfrage zur Kundenzufriedenheit mit einer Weiterempfehlungsfrage von 0 bis 10 und einem offenen Kommentarfeld.',
      },
    },
    footer: [
      'Free-Tarif, keine Kreditkarte nötig',
      'Keine Programmierkenntnisse nötig',
      `Von über ${USER_COUNT} Nutzern verwendet`,
    ],
  },

  trustBadges: {
    title: `Über ${USER_COUNT} Unternehmen weltweit vertrauen Formester`,
  },

  steps: {
    title: 'So erstellen Sie kostenlos einen Online-Fragebogen',
    description:
      'Starten Sie mit einem Prompt, einer Datei, einer Vorlage oder einem leeren Fragebogen. Danach folgen Sie diesen vier Schritten.',
    start: {
      title: 'Mit KI oder einer Vorlage starten',
      description_markdown:
        'Beschreiben Sie Ihren Fragebogen, fügen Sie vorhandene Fragen ein oder laden Sie [ein PDF](/features/convert-pdf-to-fillable-form/) oder ein Bild hoch. Die KI schreibt einen Entwurf mit passenden Fragetypen, zum Beispiel Bewertungsskalen für Meinungen und Auswahlfragen für Fakten. Sie können auch eine Vorlage wählen oder mit einem leeren Fragebogen beginnen.',
      imageAlt: 'Screenshot des KI-Generators in Formester',
    },
    edit: {
      title: 'Fragen bearbeiten',
      description_markdown:
        'Formulieren Sie Fragen um, sortieren Sie sie neu oder löschen Sie sie. Ergänzen Sie Fragetypen, die im Entwurf fehlen, zum Beispiel eine Rangfolge oder eine Matrix. [Fügen Sie dann Ihr Logo hinzu und wählen Sie ein Design](/features/branding-kit/), damit der Fragebogen zu Ihrer Marke passt.',
      imageAlt: 'Screenshot der Branding-Einstellungen in Formester',
    },
    preview: {
      title: 'Vorschau ansehen und testen',
      description_markdown:
        'Öffnen Sie die Vorschau und beantworten Sie den Fragebogen selbst, auf dem Smartphone und am Laptop. Legen Sie fest, welche Fragen Pflicht sind. Sie können auch [die Anzahl der Antworten begrenzen oder ein Enddatum festlegen](/features/form-limiter/).',
      imageAlt: 'Screenshot der bedingten Logik in Formester',
    },
    share: {
      title: 'Teilen und Antworten ansehen',
      description:
        'Veröffentlichen Sie den Fragebogen und teilen Sie dann den Link, drucken Sie den QR-Code aus oder betten Sie den Fragebogen auf Ihrer Website ein. Antworten erscheinen in Ihrem Dashboard, sobald sie abgesendet werden, mit einem Diagramm für jede Frage.',
      imageAlt: 'Screenshot der Optionen zum Veröffentlichen in Formester',
    },
  },

  free: {
    title: 'Was im Fragebogen-Generator von Formester kostenlos ist',
    description:
      'Sie können einen Fragebogen erstellen, teilen und auswerten, ohne zu bezahlen. Hier sehen Sie, was der Free-Tarif enthält und was extra kostet.',
    unlimited: {
      title: 'Unbegrenzte Fragebögen und Antworten',
      description:
        'Erstellen Sie so viele Fragebögen, wie Sie brauchen, und sammeln Sie so viele Antworten, wie Sie bekommen. Auch die Anzahl der Fragen pro Fragebogen ist nicht begrenzt.',
    },
    ai: {
      title: 'KI, die Ihre Dateien liest',
      description:
        'Erstellen Sie 2 Fragebögen pro Tag mit KI. Laden Sie ein PDF oder ein Bild (PNG, JPG, GIF oder WebP) mit bis zu 10 MB hoch, und die KI macht daraus Fragen.',
    },
    questionTypes: {
      title: 'Alle Fragetypen',
      description:
        'Bewertungsskalen, Rangfolge, Matrix, Bildauswahl, Datei-Upload und Unterschrift sind alle im Free-Tarif enthalten.',
    },
    sharing: {
      title: 'Teilen und Auswertungen',
      description:
        'Teilen Sie den Fragebogen per Link oder QR-Code oder betten Sie ihn ein. Sie sehen zu jeder Frage ein Diagramm und erfahren, wo Befragte abbrechen. Die Antworten können Sie als CSV-Datei herunterladen.',
    },
    integrations: {
      title: 'Integrationen',
      description_markdown:
        'Senden Sie Antworten an ein einzelnes Google Sheet sowie an [Slack](/integrations/slack/), [Notion](/integrations/notion/), Mailchimp oder Zapier.',
    },
    paid: {
      title: 'Wofür Sie einen bezahlten Tarif brauchen',
      description_markdown:
        'Logik, die Fragen ein- oder ausblendet, gibt es ab dem [Personal-Tarif](/pricing/). Ab diesem Tarif können Sie auch das Formester-Branding entfernen. [Unvollständige Antworten ansehen](/features/partial-submissions/) und PDFs exportieren können Sie im Business-Tarif.',
    },
  },

  questionTypes: {
    eyebrow: 'Fragetypen',
    title: 'Fragetypen und wann Sie welchen nutzen',
    description:
      'Wählen Sie den Typ, der zu der Antwort passt, die Sie brauchen. Die KI kann alle nutzen: kurzer und langer Text, Einfach- und Mehrfachauswahl, Bildauswahl, Dropdown, Bewertungsskala, Sternebewertung, Rangfolge, Matrix, Zahl, Datum, [Datei-Upload](/features/file-upload-forms/) und [Unterschrift](/features/electronic-signature/).',
    rating: {
      title: 'Bewertungsskala',
      description:
        'Damit messen Sie, wie stark jemand zustimmt oder wie zufrieden jemand ist. Eine Skala mit 5 Stufen ist leicht zu beantworten. Beschriften Sie sie ausgewogen, mit genauso vielen positiven wie negativen Stufen.',
    },
    choice: {
      title: 'Einfach- und Mehrfachauswahl',
      description:
        'Für Fakten und feste Kategorien, zum Beispiel die Altersgruppe oder welche Funktionen jemand nutzt. Schnell zu beantworten und leicht als Diagramm darzustellen. Halten Sie die Liste auf dem Smartphone kurz.',
    },
    text: {
      title: 'Offener Text',
      description:
        'Wenn Sie Antworten in den eigenen Worten der Befragten möchten oder die Optionen noch nicht kennen. Jede dieser Fragen kostet Mühe. Stellen Sie deshalb nur wenige pro Fragebogen.',
    },
    ranking: {
      title: 'Rangfolge',
      description:
        'Wenn Sie wissen müssen, welche von mehreren Optionen am wichtigsten ist. Die Befragten bringen die Optionen durch Ziehen in die gewünschte Reihenfolge. Beschränken Sie die Liste deshalb auf etwa fünf Optionen.',
    },
  },

  design: {
    title: 'Logik, Design und Teilen',
    description:
      'Passen Sie den Fragebogen an die Menschen an, die ihn beantworten, und bringen Sie ihn dann dorthin, wo sie sind.',
    logic: {
      title: 'Logik, die Fragen überspringt',
      description_markdown:
        '[Blenden Sie Fragen je nach früheren Antworten ein oder aus](/features/conditional-logic/), damit alle nur sehen, was auf sie zutrifft. Logik gibt es ab dem Personal-Tarif. Dort können Sie auch die KI bitten, die Regeln für Sie einzurichten.',
    },
    brand: {
      title: 'Ihre Marke, in jedem Tarif',
      description:
        'Fügen Sie Ihr Logo hinzu und wählen Sie ein Design. Zeigen Sie mit Fragebögen im Kartenformat immer nur eine Frage an. Das ist auf dem Smartphone leicht zu beantworten. Das Formester-Branding entfernen Sie ab dem Personal-Tarif.',
    },
    share: {
      title: 'Dort teilen, wo die Befragten sind',
      description_markdown:
        'Teilen Sie einen Link, [drucken Sie einen QR-Code](/features/qr-code-generator/) für einen Raum oder einen Flyer oder [betten Sie den Fragebogen auf Ihrer Website ein](/features/embed-forms/). Schließen Sie ihn an einem festen Datum oder nach einer festen Anzahl von Antworten.',
    },
  },

  answers: {
    title: 'Antworten ansehen und nutzen',
    description:
      'Jede Antwort wird in Ihrem Formester-Konto gespeichert. Lesen Sie sie dort oder senden Sie sie an die Tools, die Sie schon nutzen.',
    charts: {
      title: 'Ein Diagramm für jede Frage',
      description_markdown:
        'Jede Frage hat [ein eigenes Diagramm](/features/form-analytics/). So sehen Sie auf einen Blick, wie geantwortet wurde. Die Abbruchdaten zeigen, bei welcher Frage Befragte aufhören.',
    },
    download: {
      title: 'Antworten herunterladen oder synchronisieren',
      description_markdown:
        'Laden Sie alle Antworten als CSV-Datei für Excel, SPSS oder R herunter. Oder senden Sie neue Antworten direkt beim Eingang an [Google Sheets](/integrations/google-sheets/).',
    },
    act: {
      title: 'Auf jede Antwort reagieren',
      description_markdown:
        '[Lassen Sie sich per E-Mail benachrichtigen, wenn jemand den Fragebogen absendet](/features/email-notification-for-form-submission/), posten Sie Antworten in Slack oder [starten Sie einen Workflow](/features/workflows/). [Zapier](/integrations/zapier/) und Webhooks verbinden Formester mit Tausenden weiteren Apps.',
    },
  },

  templates: {
    title: 'Kostenlose Fragebogen-Vorlagen',
    description:
      'Starten Sie mit einer von mehr als 70 kostenlosen Vorlagen für Umfragen und Fragebögen und passen Sie dann die Fragen an.',
    button: 'Weitere Vorlagen',
  },

  teams: {
    eyebrow: 'Wer mit Formester arbeitet',
    title: 'Wer mit Formester Fragebögen erstellt',
    description: 'Jede Karte führt zu einer Vorlage, die Sie kopieren und bearbeiten können.',
    research: {
      title: 'Marktforschung',
      description:
        'Umfragen zur Markenbekanntheit, Konzepttests für Produkte und Studien zu Kundensegmenten. Nutzen Sie Bewertungsskalen und Matrixfragen und laden Sie die Antworten dann als CSV-Datei herunter.',
      button: 'Vorlage für Marktforschung',
    },
    hr: {
      title: 'HR- und People-Teams',
      description:
        'Pulsbefragungen zum Engagement, Onboarding-Check-ins, Austrittsgespräche und Feedback zu Schulungen. Lesen Sie die Ergebnisse zu jeder Frage, sobald Antworten eingehen.',
      button: 'Vorlage für Mitarbeiterbefragungen',
    },
    customerSuccess: {
      title: 'Customer Success',
      description:
        '[NPS (Englisch)](/blog/how-to-make-a-net-promoter-score-survey/), CSAT und Nachfassen nach einem Support-Ticket. Senden Sie zufriedenen Kunden eine andere E-Mail als unzufriedenen, je nach Punktzahl.',
      button: 'CSAT-Vorlage',
    },
    marketing: {
      title: 'Marketing und Leadgenerierung',
      description:
        'Fragebögen zur Lead-Qualifizierung und zu Content-Vorlieben. Fügen Sie eine [berechnete Punktzahl](/features/calculating-fields/) hinzu, um Leads zu priorisieren, und senden Sie Antworten an [Mailchimp](/integrations/mailchimp/) oder Ihr CRM.',
      button: 'Vorlagen für Leadgenerierung',
    },
    events: {
      title: 'Events und Operations',
      description:
        'Fragen vor dem Event, Feedback zu den Sessions und Umfragen danach. Drucken Sie einen QR-Code aus, damit alle vor Ort mit dem Smartphone antworten können.',
      button: 'Vorlage für Event-Feedback',
    },
    academic: {
      title: 'Forschende und Studierende',
      description:
        'Fragebögen für Kursarbeiten, Feldforschung für Abschlussarbeiten und Feedback zum Unterricht. Der Free-Tarif hat kein Antwortlimit, und die Antworten laden Sie als CSV-Datei für SPSS oder R herunter.',
      button: 'Vorlagen für Analysen und Bewertungen',
    },
  },

  privacy: {
    eyebrow: 'Datenschutz und Datenhoheit',
    title: 'Ihre Fragebogendaten gehören Ihnen. Wir trainieren keine KI damit.',
    paragraphs: [
      'Ihre Prompts, Dateien, Fragen und Antworten sind Ihre Daten. Laut unserem Auftragsverarbeitungsvertrag (AVV) verwenden wir sie nicht, um KI-Modelle zu trainieren, Werbung zu schalten oder Marketing zu betreiben.',
      'Die Daten sind bei der Speicherung verschlüsselt und werden per TLS übertragen. Formester hält DSGVO, UK GDPR und CCPA ein. Nach SOC 2 oder ISO 27001 sind wir noch nicht zertifiziert. Für Gesundheitsdaten unterzeichnen wir im [Enterprise-Tarif](/enterprise/) ein HIPAA-BAA.',
    ],
    quoteLabel: 'AVV, Abschnitt 4.4 · Januar 2026',
    quote:
      '„Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder das Training von Modellen der künstlichen Intelligenz oder des maschinellen Lernens, es sei denn, dies ist für die Erbringung der Dienste unbedingt erforderlich.“',
    quoteSource: 'Formester Data Processing Addendum (AVV), gültig ab Januar 2026. Aus dem Englischen übersetzt.',
    dpaLink: 'AVV lesen →',
    securityLink: 'Sicherheit im Überblick →',
  },

  testimonials: {
    title: 'Das sagen die Kunden von Formester',
    note: 'Die Kundenstimmen wurden aus dem Englischen übersetzt.',
    jilson:
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Beitragseinreichungen, die Erfassung von Leads, Feedback und Umfragen. Einfacher geht es nicht.',
    costanza:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist für mich eine der großen Stärken des Produkts. Außerdem beantwortet der Gründer selbst Fragen und klärt Unklarheiten. Das erlebt man nicht alle Tage.',
    deepika:
      'Der KI-Formular-Generator von Formester bietet viele Anpassungsmöglichkeiten. Online-Formulare lassen sich sehr einfach erstellen. Die erstellten Formulare sind benutzerfreundlich und funktionieren auf dem Smartphone und am Desktop. Wir können auch eigene Designs erstellen. Datei-Uploads sind in Umfragen ebenfalls möglich. Mir gefällt, wie einfach ich in wenigen Minuten Formulare erstellen kann, ganz ohne Programmierkenntnisse. Die Oberfläche ist sehr ansprechend und leicht zu bedienen. Vorkenntnisse braucht man keine.',
    alex: 'Wir haben vorher etwa 4 Quiz-Tools für unseren Lead-Funnel ausprobiert, und ehrlich gesagt ist das hier das einzige, das mich am Ende nicht genervt hat. Die KI hat den Großteil der Arbeit erledigt, und die Anpassungen funktionieren wirklich.',
    chris:
      'Sehr intuitiv, und die Umfragen sehen direkt richtig professionell aus. Vor allem: Ich habe mir eine eigene Bewertungsskala gewünscht, und sie war innerhalb weniger Stunden fertig. Ein hervorragender Support, eindeutig besser als bei Jotform.',
    michele:
      'Ich ziehe gerade meine Formulare von Paperform um, das ich über 4 Jahre genutzt habe. Bisher bin ich begeistert! Die eingebetteten Formulare und Pop-ups von Paperform auf meinen Websites und denen meines Mannes habe ich schon durch Formester-Formulare ersetzt.',
  },

  compare: {
    eyebrow: 'Fragebogen oder Umfrage?',
    title: 'Fragebogen, Umfrage oder Formular: Was ist der Unterschied?',
    description:
      'Die drei Begriffe werden oft gleich verwendet. Der Unterschied zeigt Ihnen, mit welcher Vorlage Sie am besten starten. Mehr dazu lesen Sie unter [Umfrage oder Fragebogen (Englisch)](/blog/survey-vs-questionnaire/).',
    questionnaire: 'Fragebogen',
    survey: 'Umfrage',
    form: 'Formular',
    whatItIs: {
      label: 'Was es ist',
      questionnaire: 'Die Liste der Fragen.',
      survey: 'Die ganze Studie: wen Sie fragen, wie viele und was die Antworten zeigen.',
      form: 'Eine Seite, die Angaben für eine bestimmte Aufgabe sammelt.',
    },
    usedFor: {
      label: 'Wofür',
      questionnaire: 'Meinungen, Gewohnheiten und Fakten von Menschen erfragen.',
      survey: 'Rückschlüsse auf eine größere Gruppe ziehen.',
      form: 'Anmeldungen, Buchungen, Bewerbungen und Zahlungen.',
    },
    startHere: {
      label: 'Hier starten',
      questionnaire: 'Fragebogen-Vorlagen',
      survey: 'KI-Umfragegenerator',
      form: 'KI-Formular-Generator',
    },
    example:
      'Ein Beispiel: Ein Anamnesebogen ist ein Fragebogen. Eine Studie, die ihn 400 Patienten vorlegt, ist eine Umfrage. Eine Seite, auf der man einen Arzttermin bucht, ist ein Formular.',
  },

  faq: {
    title: 'Häufig gestellte Fragen',
    items: [
      {
        question: 'Wie kann ich kostenlos einen Fragebogen erstellen?',
        answer:
          'Geben Sie oben auf dieser Seite in das Feld ein, was Sie fragen möchten, oder fügen Sie ein PDF oder Bild mit vorhandenen Fragen hinzu. Die KI erstellt einen Entwurf, den Sie bearbeiten können. Oder Sie starten mit einer Vorlage. Der Free-Tarif von Formester enthält unbegrenzte Fragebögen und Antworten, und Sie brauchen keine Kreditkarte. Wenn der Fragebogen fertig ist, teilen Sie ihn per Link, QR-Code oder Einbettung.',
      },
      {
        question: 'Kann KI einen Fragebogen erstellen?',
        answer:
          'Ja. Beschreiben Sie das Thema und wer antworten soll. Die KI schreibt die Fragen und wählt für jede einen Typ aus. Sie können auch ein PDF oder ein Foto eines Papierfragebogens hochladen, und die KI macht daraus einen Online-Fragebogen. Lesen und bearbeiten Sie den Entwurf, bevor Sie ihn teilen.',
      },
      {
        question: 'Kann ChatGPT eine Umfrage erstellen?',
        answer:
          'ChatGPT kann Fragen für eine Umfrage als Text schreiben, aber es kann sie nicht online stellen und keine Antworten sammeln. Fügen Sie die Fragen in das KI-Feld von Formester ein. Daraus entsteht ein Fragebogen, den andere ausfüllen können.',
      },
      {
        question: 'Mit welcher App kann ich einen Fragebogen erstellen?',
        answer:
          'Formester nutzen Sie im Browser, Sie müssen also nichts installieren. Beantworten lässt sich der Fragebogen auf jedem Smartphone und Computer. Es gibt auch andere Online-Formular-Tools, zum Beispiel Google Forms oder Typeform.',
      },
      {
        question: 'Hat Formester eine Sprunglogik?',
        answer:
          'Ja, ab dem Personal-Tarif. Die Logik blendet Fragen je nach früheren Antworten ein oder aus, damit alle nur sehen, was auf sie zutrifft.',
      },
      {
        question: 'Was ist der Unterschied zwischen einem Fragebogen und einer Umfrage?',
        answer:
          'Ein Fragebogen ist die Liste der Fragen. Eine Umfrage ist die ganze Studie, die ihn nutzt: wen Sie fragen, wie viele Personen und was die Antworten zeigen. Ein Anamnesebogen ist ein Fragebogen, und eine Studie, die ihn 400 Patienten vorlegt, ist eine Umfrage.',
      },
      {
        question: 'Werden meine Daten zum Training von KI verwendet?',
        answer:
          'Nein. Laut unserem Auftragsverarbeitungsvertrag (AVV) verwenden wir Ihre Fragen und Antworten nicht, um KI-Modelle zu trainieren, Werbung zu schalten oder Marketing zu betreiben.',
      },
    ],
  },

  cta: {
    title: 'Erstellen Sie Ihren kostenlosen Fragebogen',
    description:
      'Der Free-Tarif enthält unbegrenzte Fragebögen und Antworten, alle Fragetypen und den KI-Generator. Keine Kreditkarte nötig.',
    button: 'Kostenlos starten',
  },
}
