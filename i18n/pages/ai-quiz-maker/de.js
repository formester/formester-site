import { personalMonthly } from '../../../constants/plan.de.js'
import { USER_COUNT } from '../../../constants/userCount.de.js'

export default {
  meta: {
    title: 'Quiz erstellen mit KI: kostenlos starten | Formester',
    description:
      'Quiz erstellen mit KI: Thema eingeben, bei Bedarf ein PDF anhängen und Fragen mit Punktevorschlägen erhalten. Kostenlos starten und online teilen.',
    keywords:
      'Quiz erstellen, Quiz erstellen kostenlos, Quiz online erstellen, KI Quiz, Quiz mit KI erstellen, KI-Quiz-Generator',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Startseite',
    breadcrumb: 'Quiz erstellen',
    appName: 'Formester KI-Quiz-Generator',
    appDescription:
      'Machen Sie aus einem Prompt oder PDF in 30 Sekunden ein Punkte-Quiz, Ergebnis-Quiz oder einen Persönlichkeitstest. Jede Frage der KI bearbeiten, per Link, QR-Code oder Einbettung teilen und alle Ergebnisse in einem Dashboard verfolgen.',
  },

  hero: {
    title: 'Quiz erstellen mit KI: **kostenlos und online**',
    description:
      'Machen Sie aus einem Prompt oder PDF in 30 Sekunden ein Quiz mit Punkten. Geben Sie einfach ein Thema ein, und der KI-Quiz-Generator erstellt Fragen, Antworten und Punkte für Sie.',
    button: 'Quiz generieren',
    placeholder:
      'Beschreiben Sie Ihr Quiz, zum Beispiel ein Quiz zur Fotosynthese für die 8. Klasse mit 10 Multiple-Choice-Fragen und Erklärungen …',
    suggestions: {
      science: {
        label: 'Biologie-Quiz 8. Klasse',
        text: 'Quiz zur Fotosynthese für die 8. Klasse mit 10 Multiple-Choice-Fragen und Punkten für die richtigen Antworten.',
      },
      outcome: {
        label: 'Ergebnis-Quiz',
        text: 'Ergebnis-Quiz „Welcher Tarif passt zu Ihnen?“ mit 5 Fragen und Abfrage der E-Mail-Adresse.',
      },
      compliance: {
        label: 'Compliance-Quiz',
        text: 'Quiz zu Belästigung am Arbeitsplatz mit 10 Fragen, Bestehensgrenze bei 80 % und Zertifikat.',
      },
    },
    footer: ['Keine Programmierkenntnisse nötig', `Über ${USER_COUNT} aktive Nutzer`, 'Keine Kreditkarte nötig'],
  },

  trustBadges: {
    title: `Über ${USER_COUNT} Lehrkräfte, Personalverantwortliche, Marketingfachleute und Trainer vertrauen Formester`,
    description:
      'Erstellen Sie Quizze mit gutem Gefühl. Formester wird auf führenden Bewertungsplattformen für den KI-Quiz-Generator, die einfache Bedienung und die automatische Punktevergabe sehr gut bewertet.',
  },

  overview: {
    title: 'Eingaben, Fragetypen und wo Ihr Quiz erscheint',
    description: 'Was Sie eingeben können, was dabei herauskommt und wo Ihr Quiz erscheinen kann.',
    inputs: {
      title: 'Was die KI liest',
      label: 'Eingaben',
      description:
        'Einen Prompt in eigenen Worten, eine Liste vorhandener Fragen oder ein PDF mit dem Ausgangsmaterial (bis zu 100 MB im Free-Tarif, 1 GB im Personal-Tarif, 50 GB im Business-Tarif). Geben Sie das Thema ein und lassen Sie die KI schreiben, oder laden Sie das Kapitel, die Folien oder den Artikel hoch, zu dem Sie Fragen stellen möchten.',
      tags: ['Prompt', 'Fragenliste', 'PDF', 'Bis zu 50 GB'],
    },
    questionTypes: {
      title: 'Was die KI erstellt',
      label: 'Fragetypen',
      description:
        'Mehrfachauswahl, Einfachauswahl, Dropdown und wahr oder falsch (als Einfachauswahl mit den beiden Optionen Wahr und Falsch). Mischen Sie Fragetypen in einem Quiz, gewichten Sie jede Frage anders, vergeben Sie Minuspunkte für falsche Antworten und aktivieren Sie die Antwortprüfung, damit zu jeder falschen Antwort sofort ein Hinweis oder eine Erklärung erscheint.',
      tags: ['Mehrfachauswahl', 'Einfachauswahl', 'Dropdown', 'Wahr oder falsch', 'Minuspunkte', 'Antwortprüfung'],
    },
    sharing: {
      title: 'Wo Ihr Quiz erscheint',
      label: 'Teilen und Einbetten',
      description:
        'Öffentlicher Link, QR-Code und Code zum Einbetten sind von Anfang an dabei. Verschicken Sie das Quiz per E-Mail, binden Sie es auf einer Produktseite oder in einem Schulungsportal ein oder drucken Sie den QR-Code auf ein Arbeitsblatt.',
      tags: ['Link', 'QR-Code', 'Einbettung', 'E-Mail', 'Druck'],
    },
    results: {
      title: 'Was Sie zurückbekommen',
      label: 'Punkte und Auswertung',
      description:
        'Punktzahl pro Quiz, Auswertung pro Frage, Bearbeitungszeit, Abschlussrate, Wiederherstellung unvollständiger Einreichungen und Abbrüche pro Frage. Übertragen Sie Ergebnisse an HubSpot, Salesforce, Google Sheets, Slack, Mailchimp, Notion oder eine der über 1.000 Apps, mit denen sich Formester verbindet, oder lösen Sie bei jeder Einreichung einen Webhook aus.',
      tags: [
        'Automatische Bewertung',
        'Bestanden oder nicht',
        'Weiterleitung je nach Ergebnis',
        'Unvollständige Einreichungen',
        'Webhook',
        'Über 1.000 Integrationen',
      ],
    },
  },

  quality: {
    eyebrow: 'Qualität der Fragen',
    title: 'Die KI schreibt den ersten Entwurf. Die endgültige Fassung bestimmen Sie.',
    description:
      'Formester nutzt Google Gemini und stützt jede Frage auf die Inhalte, die Sie hochgeladen haben. Bei der Prüfung sehen Sie neben jeder Frage die Textstelle aus der Quelle. Markiert wird jede Antwort, die das Modell als richtig eingestuft hat, obwohl der Quelltext nicht eindeutig ist. Nichts steht fest, bis Sie auf Veröffentlichen klicken. Ihre hochgeladenen Inhalte werden nicht zum Training von Modellen Dritter verwendet. Die Prüfung ist nicht optional, und das ist Absicht.',
    quoteLabel: 'Warum die Prüfung wichtig ist',
    quote: '„Von KI erstellte Testfragen müssen vor dem Einsatz von Menschen geprüft werden.“',
    quoteNote:
      'Unabhängige Forschung kommt immer wieder zu dem Ergebnis, dass von KI erstellte Fragen von Menschen geprüft werden müssen, bevor Lernende oder Auszubildende sie bekommen. Bei Formester ist dieser Schritt der Standard und kein nachträglicher Einfall.',
  },

  steps: {
    title: 'So erstellen Sie ein Quiz in unter einer Minute',
    description: 'Vier Schritte von null bis zu einem Quiz, das Sie verschicken können.',
    content: {
      title: 'Inhalte einfügen',
      description:
        'Geben Sie einen Prompt ein, zum Beispiel „Grundlagen der Algebra für die 9. Klasse, 10 Multiple-Choice-Fragen“, oder laden Sie ein PDF mit dem Kapitel, den Schulungsfolien oder dem Artikel hoch. Formester liest es und zieht die Fakten heraus, die sich abzufragen lohnen.',
    },
    shape: {
      title: 'Form wählen',
      description:
        'Legen Sie fest, wie viele Fragen Sie möchten und in welchem Format (Mehrfachauswahl, Einfachauswahl, Dropdown, mit Bild oder Video). Punkte-Quiz oder Ergebnis-Quiz, mit oder ohne Zeitlimit, mit oder ohne Antwortprüfung.',
    },
    review: {
      title: 'Prüfen und bearbeiten',
      description:
        'Der Entwurf landet im Quiz-Editor. Formulieren Sie um, ersetzen Sie eine richtige Antwort, ergänzen Sie eine Frage, die der KI entgangen ist, ändern Sie die Punkte und legen Sie eine Bestehensgrenze fest. Nichts geht online, bevor Sie es sagen.',
    },
    share: {
      title: 'Teilen und auswerten',
      description:
        'Veröffentlichen Sie einen öffentlichen Link, erstellen Sie einen QR-Code oder betten Sie das Quiz auf Ihrer Website ein. Jede Einreichung landet im Dashboard, mit Punktzahl, Bearbeitungszeit, Abschlussrate und Wiederherstellung unvollständiger Einreichungen. Übertragen Sie Ergebnisse an HubSpot, Salesforce, Google Sheets, Slack oder eine der über 1.000 Apps, mit denen sich Formester verbindet.',
    },
  },

  benefits: {
    title: 'Warum sich Teams für Formester statt für die zehn anderen KI-Quiz-Maker entscheiden',
    description: 'Das Quiz zu generieren ist der einfache Teil. Was danach kommt, ist der Grund zu bleiben.',
    faster: {
      title: 'Quizze schneller erstellen',
      description:
        'Erstellen Sie mit KI unterhaltsame, interaktive Quizze, die Ihre Nutzer bei der Stange halten, ob zum Lernen oder zur Unterhaltung.',
    },
    setup: {
      title: 'Schnell eingerichtet',
      description:
        'Mit unserem KI-Generator für Ergebnis-Quizze erstellen Sie schnell ein Quiz, auch ohne Vorkenntnisse.',
    },
    scoring: {
      title: 'Punkte nach Ihren Regeln',
      description:
        'Punkte-Quizze mit Bestehensgrenze, Ergebnis-Quizze, die je nach Antworten zu einem Ergebnis führen, oder beides in einem. Gewichtete Punkte pro Frage, Minuspunkte für falsche Antworten, Zeitlimits und eine Antwortprüfung, die bei einer falschen Antwort sofort einen Hinweis oder eine Erklärung zeigt. Alles schon eingebaut.',
    },
    outcomes: {
      title: 'Vollständig anpassbare Ergebnisse',
      description:
        'Richten Sie die Ergebnisse nach den Antworten Ihrer Nutzer aus. So ist jedes Quiz einzigartig und relevant.',
    },
    editing: {
      title: 'Jede Frage vor dem Teilen bearbeiten',
      description:
        'Die KI schreibt den ersten Entwurf, nicht die endgültige Fassung. Ändern Sie die Reihenfolge, formulieren Sie Antwortoptionen um, ändern Sie die richtige Antwort oder löschen Sie Fragen, die nicht passen. Ihr Quiz, Ihre Worte.',
    },
    results: {
      title: 'Sofortige Ergebnisse und Feedback',
      description:
        'Teilnehmende erhalten ihr Ergebnis sofort. Direkt nach dem Quiz sehen sie ihre Punktzahl oder ihr Ergebnis.',
    },
    sharing: {
      title: 'Per Link, QR-Code oder Einbettung teilen',
      description:
        'Zu jedem Quiz gibt es einen öffentlichen Link und einen QR-Code, und mit einem zweizeiligen Code betten Sie es auf jeder Website ein. Teilen Sie es per E-Mail, in einem Schulungsmodul, in Slack oder auf einer Produktseite. Die Antworten landen immer im selben Dashboard.',
    },
    useCases: {
      title: 'Für viele Einsatzzwecke',
      description:
        'Nutzen Sie Quizze für Unterricht, Kundenfeedback oder Schulungen im Team. So sind Ihre Quizze in vielen Bereichen wertvoll.',
    },
  },

  audience: {
    eyebrow: 'Für wen',
    title: 'Wer Quizze **mit KI erstellt**',
    description: 'Für alle, die schnell zuverlässige, professionelle Quizze ohne Handarbeit brauchen.',
    teachers: {
      tag: 'Lehrkräfte',
      body: 'Laden Sie ein Kapitel als PDF hoch oder fügen Sie Ihre Stundenplanung ein, und Formester entwirft ein bewertetes Quiz zu dem, was Sie wirklich unterrichtet haben. Lassen Sie es automatisch auswerten, aktivieren Sie die Antwortprüfung mit einem Hinweis oder einer Erklärung zu jeder falschen Antwort und sehen Sie im Dashboard schon in Woche vier, wer den Anschluss verliert, nicht erst in Woche vierzehn.',
    },
    marketing: {
      tag: 'Marketing',
      body: 'Lead-Magnet-Quizze, die Besuchern Punkte geben, sie zu einer Ergebnisseite mit ihrem Ergebnis leiten und den qualifizierten Lead über die Integrationen von Formester an HubSpot, Salesforce oder Mailchimp übergeben. Wenden Sie Ihr Branding-Kit an, testen Sie verschiedene Texte für die Ergebnisseite im A/B-Test und sehen Sie in der Analyse die Abbrüche pro Frage.',
    },
    hr: {
      tag: 'HR-Teams',
      body: 'Wissenschecks beim Onboarding, jährliche Compliance-Auffrischungen und Tests zum Verständnis von Richtlinien, die belegen, dass Ihre Unterlagen gelesen wurden. Formester erfasst Versuche, Bearbeitungszeit und bestandene Punktzahlen pro neuer Person. Bedingte Logik führt Mitarbeitende nach einer falschen Antwort zurück zum passenden Dokument, bevor sie das Quiz wiederholen.',
    },
    coaches: {
      tag: 'Coaches und Trainer',
      body: 'Diagnose vor dem Gespräch, Aufnahme-Quizze im Stil eines Persönlichkeitstests und Fortschritts-Checks. Die Ergebnislogik leitet jeden Kunden zu einer eigenen Ergebnisseite mit eigenem Bild, Text und nächstem Schritt. Die Antworten werden mit Ihrem CRM synchronisiert, sodass Sie vor jeder Sitzung wissen, was geantwortet wurde.',
    },
    courses: {
      tag: 'Kursanbieter',
      body: 'Erstellen Sie ein Einstufungsquiz aus einem Prompt mit dem Kursthema, einen Wissenstest aus jedem Kapitel-PDF und ein Abschlussquiz aus dem gesamten Lehrplan. Kombinieren Sie Punkte- und Ergebnislogik, damit dasselbe Quiz Wissen bewertet und Lernende je nach ihren Fehlern zum nächsten Modul leitet.',
    },
  },

  templates: {
    title: 'Mit einer Quiz-Vorlage starten',
    description:
      'Jede Vorlage lässt sich vollständig bearbeiten. Tauschen Sie Fragen aus, ändern Sie die Punkte und passen Sie das Branding mit einem Klick an. Die Vorlagen sind auf Englisch.',
    all: 'Alle Quiz-Vorlagen (über 50)',
    training: 'Quiz zur Mitarbeiterschulung',
    generalKnowledge: 'Allgemeinwissen (Multiple Choice)',
    realEstate: 'Lead-Magnet-Quiz für Immobilien',
    finance: 'Quiz zur finanziellen Gesundheit',
    leadership: 'Quiz zum Führungsstil',
    vocabulary: 'Wortschatz-Quiz',
    job: 'Quiz zur Berufsempfehlung',
  },

  compare: {
    title: 'KI-Quiz-Generator oder der klassische Weg?',
    description: 'Wann sich die KI lohnt und wann ein Drag-and-Drop-Editor noch gewinnt.',
    task: 'Aufgabe',
    formester: 'KI-Quiz-Generator von Formester',
    traditional: 'Klassischer Quiz-Editor',
    time: {
      label: 'Zeit bis zur ersten Frage',
      formester: 'Unter 20 Sekunden aus einem Prompt oder PDF',
      traditional: '15 bis 45 Minuten, um 10 Fragen von Grund auf zu schreiben',
    },
    writing: {
      label: 'Fragen schreiben',
      formester: 'Die KI entwirft, Sie bearbeiten',
      traditional: 'Sie schreiben jedes Wort',
    },
    grading: {
      label: 'Bewertungslogik',
      formester:
        'Automatische Auswertung, Bestehensgrenze, Weiterleitung je nach Ergebnis, gewichtete Punkte, Zeitlimits',
      traditional: 'Automatische Auswertung, meist mit Vorlagen',
    },
    pdf: {
      label: 'Aus einem PDF generieren',
      formester: 'Ja. Laden Sie das Kapitel oder die Folien hoch.',
      traditional: 'Nein. Sie lesen die Quelle und tippen dann.',
    },
    editing: {
      label: 'Bearbeiten',
      formester: 'Jede Frage lässt sich vor dem Veröffentlichen bearbeiten',
      traditional: 'Jede Frage lässt sich bearbeiten',
    },
    validation: {
      label: 'Antwortprüfung (sofortiges Feedback, Hinweise)',
      formester: 'Eingebaut',
      traditional: 'Meist eine eigene Einstellung',
    },
    bestFor: {
      label: 'Gut geeignet für',
      formester: 'Erste Entwürfe, Wissenschecks zu umfangreichem Material, Schulungen in großem Umfang',
      traditional: 'Kleine eigene Quizze, bei denen jedes Wort zählt',
    },
    weakness: {
      label: 'Ehrlich gesagt: die Schwäche',
      formester: '5 bis 10 % der generierten Fragen müssen umformuliert werden',
      traditional: 'Langsam bei viel Ausgangsmaterial',
    },
    note: 'Beides geht in Formester. Starten Sie ein Quiz mit KI, bearbeiten Sie es von Hand oder bauen Sie es ganz ohne KI auf. Das Dashboard ist in jedem Fall dasselbe.',
  },

  extras: {
    title: 'Was Lehrkräfte, Trainer und Marketing-Teams an unseren Quizzen schätzen',
    limit: {
      title: 'Einreichungen begrenzen',
      description_markdown:
        'Legen Sie eine Höchstzahl an Einreichungen, ein Enddatum oder eine Bestehensgrenze fest, nach deren Erreichen das Quiz ausgeblendet wird. Das hilft bei Tests mit Zeitvorgabe, bei Aktionen für die ersten 100 Teilnehmenden und bei Schulungen, die an einem bestimmten Tag enden müssen. Mehr zum [Formular-Limit](/features/form-limiter/).',
      imageAlt: 'Screenshot des Formular-Limits in Formester',
    },
    qrCode: {
      title: 'QR-Code für jedes Quiz',
      description_markdown:
        'Zu jedem veröffentlichten Quiz gehört ein QR-Code. Drucken Sie ihn auf ein Arbeitsblatt, zeigen Sie ihn auf einer Folie oder setzen Sie ihn in die Fußzeile einer E-Mail. Der QR-Code führt zum selben Quiz wie der Link. Mehr zum [QR-Code-Generator](/features/qr-code-generator/).',
      imageAlt: 'Screenshot des QR-Code-Generators in Formester',
    },
    translate: {
      title: 'Quiz automatisch übersetzen',
      description_markdown:
        'Erstellen Sie ein Quiz in einer Sprache und veröffentlichen Sie es per KI-Übersetzung in weiteren Sprachen, ohne die Logik neu zu schreiben. Punkte, Ergebnisse und Auswertung werden über alle Sprachen zusammengeführt. So werten Sie ein Quiz aus und nicht viele. Mehr zu [mehrsprachigen Übersetzungen](/features/multi-language-form-translations/).',
      imageAlt: 'Screenshot der Übersetzungen in Formester',
    },
    offline: {
      title: 'Quizze auch ohne Internet ausfüllen',
      description_markdown:
        'Installieren Sie die Formester-App auf Laptop, Tablet oder Smartphone, und das Quiz funktioniert ohne Verbindung. Antworten werden auf dem Gerät gespeichert. Sobald es wieder online ist, wird jede Einreichung automatisch mit dem Dashboard synchronisiert. Das hilft bei Feldarbeit, Veranstaltungen vor Ort und in Schulungsräumen mit schlechtem WLAN. Mehr zu [Offline-Formularen](/features/offline-forms/).',
      imageAlt: 'Illustration von Offline-Quizzen',
    },
  },

  developers: {
    eyebrow: 'Für Entwickler und KI-Agenten',
    title: 'Ihre Quizdaten, bereit für die KI, die Sie schon nutzen',
    description:
      'Verbinden Sie Claude, ChatGPT oder einen beliebigen KI-Agenten direkt mit Ihren Einreichungen. Oder rufen Sie über die REST-API ab, was Sie brauchen.',
    mcp: {
      badge: 'Jeden KI-Agenten anbinden',
      title: 'MCP-Server für Claude, ChatGPT und jedes MCP-fähige Modell',
      tags: ['Claude', 'ChatGPT', 'Eigene Agenten'],
      description:
        'Formester bringt einen MCP-Server mit, den jedes MCP-fähige Modell mit einer einzigen Verbindung lesen kann. Fragen Sie in eigenen Worten: „Zeige mir alle, die im Onboarding-Quiz dieser Woche unter 60 % lagen“, „Welche Frage haben die Lernenden am häufigsten falsch beantwortet?“ oder „Fasse das Feedback aus den gestrigen Schulungseinreichungen zusammen“. Kein CSV-Export, kein Kopieren und Einfügen, kein Zusatzcode.',
      link: 'MCP-Anleitung lesen (Englisch)',
    },
    api: {
      badge: 'REST API v2',
      title: 'Oder bauen Sie direkt auf der REST-API auf',
      tags: ['Token per Self-Service', 'Zugriff auf Organisationsebene', 'Ab Business-Tarif'],
      description:
        'Zugriff auf Organisationsebene, ein Token, das Sie unter app.formester.com/api mit zwei Klicks selbst erstellen, und voller Lesezugriff auf Formulare und Einreichungen. Version 1 gibt es weiterhin für ältere Integrationen einzelner Formulare, neue Projekte sollten mit Version 2 starten.',
      link: 'API-Dokumentation lesen (Englisch)',
    },
  },

  privacy: {
    eyebrow: 'Datenschutz und Datenhoheit',
    title: 'Ihre Inhalte trainieren keine KI. Nicht Ihre, nicht unsere und keine andere.',
    paragraphs: [
      'Wenn Sie ein PDF hochladen, einen Prompt eingeben oder ein Quiz generieren, werden diese Inhalte nur für Ihr Quiz verwendet und für nichts anderes. Nach Abschnitt 4.4 unseres Auftragsverarbeitungsvertrags (AVV) verwendet Formester Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining. Für die Anbindung an Google Gemini, mit der wir unsere KI-Funktionen betreiben, gilt dieselbe Grenze.',
      'Verschlüsselt bei der Übertragung und bei der Speicherung, gehostet auf Heroku und AWS, mit automatischen verschlüsselten Backups, die 90 Tage aufbewahrt werden, und vollständiger Löschung auf Anfrage. Wir erfüllen DSGVO, UK GDPR und CCPA. Nach SOC 2 oder ISO 27001 sind wir noch nicht zertifiziert, und das sagen wir Ihnen direkt, statt darum herumzureden.',
    ],
    quoteLabel: 'Was im AVV steht',
    quote: '„Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining.“',
    quoteSource:
      'Abschnitt 4.4 des Formester Data Processing Agreement (AVV), gültig ab Januar 2026. Aus dem Englischen übersetzt.',
    dpaLink: 'AVV lesen →',
    securityLink: 'Sicherheit im Überblick →',
  },

  testimonials: {
    title: 'Das sagen unsere Kunden über Formester',
    note: 'Die Kundenstimmen wurden aus dem Englischen übersetzt.',
    jilson:
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Beitragseinreichungen, die Erfassung von Leads, Feedback und Umfragen. Einfacher geht es nicht.',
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
    title: 'Erstellen Sie Ihr erstes Quiz. Kostenlos, ohne Kreditkarte.',
    description: 'Oder probieren Sie zuerst den Generator oben aus, ganz ohne Registrierung.',
    button: 'Jetzt kostenlos generieren',
  },

  moreTools: {
    title: 'Weitere KI-Tools von Formester',
    forms: {
      title: 'KI-Formular-Generator',
      description: 'Generieren Sie jedes Formular aus einem Prompt, einem PDF oder einer Fragenliste.',
    },
    surveys: {
      title: 'KI-Umfragegenerator',
      description: 'NPS, CSAT oder Mitarbeiterengagement, aus einer Beschreibung in einer Zeile.',
    },
    multilingual: {
      title: 'Mehrsprachige Formulare mit KI',
      description: 'Einmal schreiben, automatisch in über 180 Sprachen veröffentlichen.',
    },
    workflows: {
      title: 'Workflow-Automatisierung',
      description: 'Logik, Weiterleitung und Benachrichtigungen aus Formularantworten auslösen.',
    },
  },

  faq: {
    title: 'Häufig gestellte Fragen',
    items: [
      {
        question: 'Kann ich mit Formester kostenlos ein Quiz erstellen?',
        answer: `Ja. Quizze mit KI generieren und bearbeiten Sie in allen Tarifen, auch im Free-Tarif für 0 $ pro Monat. Der Free-Tarif enthält unbegrenzte Formulare, unbegrenzte Antworten, alle Feldtypen, die automatische Punktevergabe für Quizze, die Abbruchanalyse und Zahlungen. Auf Quizzen im Free-Tarif erscheint das Formester-Branding (ab dem Personal-Tarif für ${personalMonthly.price} pro Monat entfernbar). API-Zugriff gibt es ab dem Business-Tarif. Alle Einzelheiten stehen auf der Preisseite. Alle Preise in US-Dollar.`,
      },
      {
        question: 'Was ist ein Ergebnis-Quiz?',
        answer:
          'Ein Ergebnis-Quiz zeigt je nach Antworten ein persönliches Ergebnis. Teilnehmende bekommen passende Empfehlungen oder Erkenntnisse statt nur einer Punktzahl.',
      },
      {
        question: 'Was ist ein Punkte-Quiz?',
        answer:
          'Ein Punkte-Quiz vergibt Punkte für die Antworten und zeigt am Ende eine Gesamtpunktzahl. Es eignet sich für Tests, Prüfungen und Wissenschecks.',
      },
      {
        question: 'Wie erstellt Formester Quizfragen aus meinen Inhalten?',
        answer:
          'Geben Sie einen Prompt mit dem Thema ein („Grundlagen der Algebra für die 9. Klasse, 10 Fragen“) oder laden Sie ein PDF mit dem Kapitel, den Folien oder dem Artikel hoch. Formester liest die Quelle, zieht die Fakten heraus, die sich abzufragen lohnen, und entwirft Fragen mit Antwortoptionen, der richtigen Antwort und optionalen Erklärungen. Danach prüfen, bearbeiten und veröffentlichen Sie. Ohne Ihre Freigabe geht nichts online.',
      },
      {
        question: 'Kann ich Ergebnisse und Punkte anpassen?',
        answer:
          'Ja. Sie legen Bewertungsregeln fest, ändern Punkte und passen die Ergebnisse je nach Antworten an Ihr Ziel an.',
      },
      {
        question: 'Kann ich jede Frage der KI bearbeiten?',
        answer:
          'Ja. Jede Frage landet im Editor, mit der Textstelle aus der Quelle daneben. Formulieren Sie um, ersetzen Sie die richtige Antwort, fügen Sie weitere Antwortoptionen hinzu, löschen Sie die Frage oder ergänzen Sie eine, die der KI entgangen ist. Fragen, Antworten, Punkte, Design und Logik ändern Sie jederzeit, vor und nach dem Veröffentlichen. Die Prüfung ist der Standardschritt, Sie müssen nicht danach suchen.',
      },
      {
        question: 'Welche Arten von Quizzen kann ich erstellen?',
        answer:
          'Sie können Punkte-Quizze, Ergebnis-Quizze, Persönlichkeitstests, Wissenstests und Feedback-Quizze für jeden Zweck erstellen.',
      },
      {
        question: 'Wie teile ich mein Quiz oder binde es ein?',
        answer:
          'Zu jedem Quiz gibt es drei Möglichkeiten: einen öffentlichen Link, den Sie überall verschicken können, einen QR-Code für Arbeitsblätter oder Termine vor Ort und einen Code, mit dem Sie das Quiz in jede Webseite einbetten. Die Antworten landen im selben Dashboard, egal über welchen Weg sie kommen.',
      },
      {
        question: 'Funktionieren die Quizze auf dem Smartphone?',
        answer:
          'Ja. Alle Quizze passen sich automatisch an und lassen sich auf Smartphone, Tablet und Desktop ausfüllen. Der Offline-Modus erfasst Antworten auch bei schlechtem WLAN und synchronisiert sie, sobald das Gerät wieder online ist.',
      },
      {
        question: 'Was kann ich dem KI-Quiz-Generator geben?',
        answer:
          'Einen kurzen Prompt, eine Liste vorhandener Fragen oder ein PDF mit dem Ausgangsmaterial. Geben Sie das Thema ein und lassen Sie die KI die Fragen schreiben, fügen Sie Ihre eigene Liste ein und lassen Sie sie formatieren und mit Punkten versehen, oder laden Sie das Dokument hoch, aus dem das Quiz entstehen soll.',
      },
      {
        question: 'Welche Fragetypen erstellt die KI?',
        answer:
          'Mehrfachauswahl, Einfachauswahl, Dropdown, Fragen mit Bildern und Fragen mit Video. Sie können alle in einem Quiz kombinieren. Jede Frage kann eigene Punkte haben, eine Erklärung zur richtigen Antwort, die über die Antwortprüfung erscheint, und einen Platz in einem Abschnitt mit oder ohne Zeitlimit.',
      },
      {
        question: 'Punkte-Quiz oder Ergebnis-Quiz: Was passt besser?',
        answer:
          'Nehmen Sie ein Punkte-Quiz, wenn es um richtig und falsch geht, etwa bei Schulungen, Zertifizierungen von Mitarbeitenden oder Tests im Unterricht. Nehmen Sie ein Ergebnis-Quiz, wenn die Antworten zu einem Ergebnis führen sollen, etwa bei Lead-Magneten, Persönlichkeitstests oder Produktempfehlungen. In Formester können Sie beides in einem Quiz kombinieren. So kann ein Marketing-Quiz den Lead bewerten und ihn gleichzeitig zum passenden Angebot leiten.',
      },
      {
        question: 'Wie flexibel ist die Punktevergabe?',
        answer:
          'Punkte pro Frage, gewichtete Kategorien, Bestehensgrenzen, Zeitlimits und Verzweigungen nach Punktzahl oder einzelnen Antworten. Mit der Weiterleitung je nach Ergebnis ordnen Sie jeder Kombination von Antworten eine eigene Ergebnisseite mit eigenem Text, Bild und Button zu. Die Antwortprüfung kann bei einer falschen Antwort sofort einen Hinweis oder eine Erklärung zeigen.',
      },
      {
        question: 'Wie genau sind die Fragen, die die KI erstellt?',
        answer:
          'Veröffentlichte Forschung (BMC Medical Education, 2025) zeigt, dass von KI erstellte Multiple-Choice-Fragen im ersten Entwurf in etwa 38 % der Fälle eine ordentliche Trennschärfe erreichen und rund 6 % einen sachlichen Fehler enthalten. Deshalb stützt Formester jede Frage auf die Inhalte, die Sie hochgeladen haben, zeigt bei der Prüfung die Textstelle aus der Quelle neben der Frage und veröffentlicht nichts, bis Sie auf Veröffentlichen klicken.',
      },
      {
        question: 'Werden meine hochgeladenen Inhalte zum Training der KI verwendet?',
        answer:
          'Nein. Nach Abschnitt 4.4 unseres AVV verwendet Formester Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining. Dieselbe Grenze gilt für die Anbindung an Google Gemini, mit der wir unsere KI-Funktionen betreiben. Ihre PDFs, Prompts und Quizantworten bleiben in Ihrem Konto, sind bei der Übertragung und bei der Speicherung verschlüsselt und werden auf Anfrage vollständig gelöscht. Lesen Sie dazu den AVV und die Sicherheitsübersicht.',
      },
      {
        question: 'Kann ich die Antworten meines Quiz mit Claude oder ChatGPT abfragen?',
        answer:
          'Ja. Formester bringt einen MCP-Server (Model Context Protocol) mit, den jeder MCP-fähige KI-Agent (Claude, ChatGPT, eigene Agenten) mit einer einzigen Verbindung lesen kann. Fragen Sie Ihren KI-Assistenten in eigenen Worten: „Welche Lernenden lagen diese Woche unter 60 %?“ oder „Zeige mir alle, die Frage 4 falsch beantwortet haben.“ Außerdem gibt es eine öffentliche REST-API (v2) mit einem Token, das Sie unter app.formester.com/api selbst erstellen. Mehr dazu in der API-Dokumentation und der MCP-Anleitung.',
      },
    ],
  },
}
