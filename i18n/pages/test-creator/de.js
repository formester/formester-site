import { USER_COUNT } from '../../../constants/userCount.de.js'

export default {
  meta: {
    title: 'Test erstellen mit KI: Multiple-Choice-Tests | Formester',
    description:
      'Test erstellen mit KI: Multiple-Choice-Tests und Klassenarbeiten aus einem Prompt, mit automatischer Bewertung und Zeitlimit. Kostenlos starten.',
    keywords:
      'Test erstellen, Test erstellen KI, Multiple-Choice-Test erstellen, Multiple-Choice-Fragen erstellen, Klassenarbeit erstellen, Online-Test erstellen, KI-Testgenerator',
    published: '2026-12-18',
    modified: '2026-12-18',
    home: 'Startseite',
    breadcrumb: 'Test erstellen',
    appName: 'Formester KI-Testgenerator',
    appDescription:
      'Machen Sie aus einem PDF, einem Prompt oder einer URL in Sekunden einen vollständig bewerteten Test. Generieren Sie Fragen, Lösungen und Bewertungsregeln mit KI und bearbeiten, veröffentlichen und bewerten Sie den Test automatisch an einem Ort.',
  },

  hero: {
    title: 'Test erstellen mit KI: Multiple-Choice-Tests **mit automatischer Bewertung**',
    description:
      'Erstellen Sie einen Test oder eine Prüfung online. Laden Sie ein PDF oder Ihre Notizen hoch oder geben Sie einen Prompt ein, zum Beispiel „HR-Compliance-Test, 15 Fragen, auf Grundlage der angehängten Richtlinie“. In Sekunden haben Sie einen vollständigen Test mit fertigem Lösungsschlüssel. Danach können Sie ein Zeitlimit festlegen, den Test bewerten und teilen.',
    button: 'Fragen generieren',
    placeholder:
      'Beschreiben Sie Ihren Test oder fügen Sie Unterrichtsnotizen, einen Auszug aus einer Richtlinie oder Schulungsunterlagen ein. Wir erstellen die Fragen aus Ihrem Text und raten das Thema nicht.',
    suggestions: {
      first: {
        label: 'Klassenarbeit Biologie',
        text: 'Klassenarbeit Biologie zur Zelle mit 20 Multiple-Choice-Fragen und 5 Kurzantwort-Fragen.',
      },
      compliance: {
        label: 'HR-Compliance-Test',
        text: '15 Fragen für einen HR-Compliance-Test mit automatischer Bewertung.',
      },
      javascript: {
        label: 'JavaScript-Test für Bewerber',
        text: '30-minütiger JavaScript-Einstellungstest mit 8 Multiple-Choice-Fragen und automatischer Bewertung.',
      },
    },
    footer: [
      'Tests in Sekunden erstellen',
      'Keine technische Einrichtung nötig',
      `Von über ${USER_COUNT} Lehrkräften, Trainern und Weiterbildungsteams genutzt`,
    ],
  },

  trustBadges: {
    title: `Über ${USER_COUNT} Unternehmen, Lehrkräfte und Marketer weltweit vertrauen Formester`,
  },

  demos: {
    eyebrow: 'In der Praxis',
    title: 'Drei echte Beispiele im Einsatz',
    description:
      'Drei Ausgangsmaterialien, drei verschiedene Tests, ein Tool. Unten sehen Sie die ersten Fragen, die jeder Durchlauf erstellt hat, aus dem Englischen übersetzt. Klicken Sie weiter, um den vollständigen Test zu machen.',
    sourceLabel: 'Quelle:',
    outputLabel: 'Ergebnis:',
    questions: 'Fragen',
    seconds: (seconds) => `${seconds} Sek.`,
    generation: 'Erstellung',
    questionNumber: (number, count) => `Frage ${number} von ${count}`,
    multipleChoice: 'Multiple Choice',
    shortAnswer: 'Kurzantwort',
    modelAnswer: 'Musterlösung:',
    button: 'Zum vollständigen Test',
    biology: {
      kind: 'Unterricht',
      title: 'Klassenarbeit Biologie: die Zelle',
      source: 'Kurzer KI-Prompt',
      output: '20 Multiple-Choice-Fragen und 5 Kurzantwort-Fragen',
      description:
        'Vorschau auf die ersten drei Fragen. Der vollständige Test hat 20 Multiple-Choice-Fragen und 5 Kurzantwort-Fragen, mit Lösungen und Punkten pro Frage.',
      organelle: {
        question: 'Welches Organell erzeugt durch oxidative Phosphorylierung den Großteil des ATP der Zelle?',
        options: ['Der Zellkern', 'Das Mitochondrium', 'Der Golgi-Apparat', 'Das glatte endoplasmatische Retikulum'],
      },
      plantCell: {
        question:
          'Eine Pflanzenzelle wird in destilliertes Wasser gelegt. Sie schwillt an, platzt aber nicht. Welche Struktur erklärt das am besten?',
        options: [
          'Die Plasmamembran',
          'Die zentrale Vakuole',
          'Die feste Zellwand aus Cellulose',
          'Die Hülle des Chloroplasten',
        ],
      },
      membrane: {
        question:
          'Erklären Sie, wie die gefaltete Struktur der inneren Mitochondrienmembran mit ihrer Rolle bei der ATP-Produktion zusammenhängt. Zwei bis drei Sätze.',
        placeholder:
          'Hier tippen die Lernenden ihre Antwort ein. Die KI-gestützte Bewertung schlägt anhand des Bewertungsrasters Punkte vor.',
        answer:
          'Die Cristae falten die innere Membran, sodass ihre Oberfläche im Verhältnis zum Volumen groß ist. Dadurch finden mehr Komplexe der Atmungskette und mehr ATP-Synthasen Platz, und jedes Mitochondrium erzeugt mehr ATP.',
      },
      moreCount: '22 weitere Fragen',
      more: 'im vollständigen Test, darunter vier weitere Kurzantwort-Fragen.',
    },
    compliance: {
      kind: 'Unternehmen',
      title: 'Compliance-Test: Belästigung am Arbeitsplatz',
      source: 'Kurzer KI-Prompt',
      output: '20 Multiple-Choice-Fragen und 5 Kurzantwort-Fragen',
      description:
        'Vorschau auf die ersten drei Fragen. Der vollständige Test hat 20 Multiple-Choice-Fragen und 5 Kurzantwort-Fragen und wird anhand der Lösungen automatisch bewertet.',
      definition: {
        question: 'Was beschreibt Belästigung am Arbeitsplatz nach einer üblichen Unternehmensrichtlinie am besten?',
        options: [
          'Ein einzelnes höfliches Kompliment zur Präsentation eines Kollegen',
          'Wiederholte unerwünschte Bemerkungen über das Aussehen oder die Identität einer Person im Team',
          'Die Frage an einen Kollegen, wie sein Wochenende war',
          'Widerspruch zum Projektansatz eines Kollegen in einem Meeting',
        ],
      },
      firstStep: {
        question:
          'Sie beobachten bei der Arbeit etwas, das Sie für Belästigung halten. Was ist der empfohlene erste Schritt?',
        options: [
          'Die beschuldigte Person unter vier Augen zur Rede stellen',
          'Den Vorfall in einem öffentlichen sozialen Netzwerk posten',
          'Den Vorfall über die vorgesehene interne Meldestelle melden',
          'Abwarten, ob das Verhalten noch einmal vorkommt',
        ],
      },
      teamLead: {
        question:
          'Eine Teamleiterin hört, wie ein Mitarbeiter aus ihrem Team wiederholt unerwünschte Bemerkungen über den Akzent einer Kollegin macht. Beschreiben Sie die zwei Schritte, die sie unternehmen sollte, in der richtigen Reihenfolge. Zwei bis drei Sätze.',
        placeholder:
          'Hier tippen die Mitarbeitenden ihre Antwort ein. Die KI-gestützte Bewertung schlägt Punkte vor. HR kann sie ändern, bevor die Ergebnisse freigegeben werden.',
        answer:
          'Erstens unterbricht sie das Verhalten sofort, indem sie es benennt und den Mitarbeiter auffordert, damit aufzuhören. Zweitens meldet sie den Vorfall innerhalb eines Arbeitstages über die vorgesehene interne Meldestelle, damit HR ihn prüfen kann.',
      },
      moreCount: '22 weitere Fragen',
      more: 'im vollständigen Test, darunter vier weitere Kurzantwort-Fragen.',
    },
    football: {
      kind: 'Training',
      title: 'Fußball U15: Check nach dem Training',
      source: 'Eingefügte Trainingsnotizen einer Woche',
      output: '10 Multiple-Choice-Fragen, Zeitlimit 5 Minuten',
      description:
        'Vorschau auf die ersten drei Fragen. Der vollständige Test hat 10 Multiple-Choice-Fragen und ein Zeitlimit von fünf Minuten. Er zeigt, wer die taktischen Inhalte der Woche verstanden hat.',
      wingers: {
        question: 'Was ist im 4-3-3 aus dem Spiel heraus die Hauptaufgabe der beiden Flügelspieler?',
        options: [
          'Bei Ballverlust das zentrale Mittelfeld verteidigen',
          'Nur bei Standardsituationen nach hinten arbeiten',
          'Die gegnerische Abwehr in die Breite ziehen und Flanken in den Strafraum schlagen',
          'In die Viererkette zurückfallen und eine Fünferkette bilden',
        ],
      },
      pressing: {
        question:
          'Was war bei der Pressingübung am Mittwoch das Signal für die drei Angreifer, die gegnerische Abwehrreihe anzulaufen?',
        options: [
          'Jedes Mal, wenn der gegnerische Torwart den Ball hat',
          'Ein Rückpass auf einen Verteidiger oder eine schlechte Ballannahme',
          'Wenn sich der gegnerische Stürmer fallen lässt, um den Ball zu holen',
          'Immer wenn der Schiedsrichter pfeift',
        ],
      },
      underPressure: {
        question:
          'Sie nehmen den Ball in der eigenen Hälfte an, und zwei Gegenspieler laufen Sie gleichzeitig an. Was ist laut den Trainingsnotizen dieser Woche die erste Option?',
        options: [
          'Den Ball ins Aus spielen und mit dem Einwurf neu beginnen',
          'Versuchen, beide Gegenspieler auszudribbeln',
          'Mit dem nächsten freien Mitspieler einen Doppelpass spielen, um das Pressing zu überspielen',
          'Einen langen Ball nach vorne schlagen, egal wo die Mitspieler stehen',
        ],
      },
      moreCount: '7 weitere Fragen',
      more: 'im vollständigen Test, jede zu einer Übung aus dieser Woche.',
    },
  },

  inputs: {
    eyebrow: 'Auf einen Blick',
    title: 'Eingaben und Fragetypen',
    description: 'Die ehrliche Übersicht. Keine Funktionen, die auf einer Preisseite versteckt sind.',
    upload: {
      title: 'Was Sie hochladen können',
      label: 'Ausgangsmaterial',
      description:
        'PDF, DOCX, PPTX, TXT, eingefügter Text, Prompts, URLs und Links zu YouTube-Vorlesungen. Im Free-Tarif bis zu 100 Seiten oder 50 MB pro Datei, in den kostenpflichtigen Tarifen 500 Seiten.',
      pills: ['PDF', 'DOCX', 'PPTX', 'TXT', 'URL', 'YouTube', 'Prompt'],
    },
    questionTypes: {
      title: 'Welche Fragetypen Sie bekommen',
      label: 'Ausgabeformate',
      description:
        'Multiple Choice, wahr oder falsch, Lückentext, Kurzantwort, Zuordnung, numerische Fragen und offene Fragen. Mischen Sie Fragetypen in einem Test, legen Sie Punkte pro Frage fest und holen Sie sich die Lösungen, bevor Sie veröffentlichen.',
      pills: [
        'Multiple Choice',
        'Wahr oder falsch',
        'Lückentext',
        'Kurzantwort',
        'Zuordnung',
        'Numerisch',
        'Offene Fragen',
      ],
    },
    languages: {
      title: 'Sprachen',
      label: 'Ausgabe',
      description:
        'Über 180 Sprachen, darunter Englisch, Spanisch, Französisch, Hindi, Arabisch, Mandarin, Japanisch, Deutsch, Portugiesisch und Türkisch.',
    },
  },

  quality: {
    eyebrow: 'Qualität der Fragen',
    title: 'Tests mit Fragen, die Sie direkt verwenden können, statt jede Zeile zu prüfen',
    paragraphs: [
      'Wenn die KI einen Test entwirft, wählt sie für jede Frage den passenden Fragetyp, schreibt plausible falsche Antworten statt offensichtlicher Lückenfüller und legt dabei gleich die Lösungen fest. Multiple-Choice-Fragen bekommen vier Optionen, von denen zwei ernsthaft infrage kommen, nicht eine richtige und drei Scherzantworten. Kurzantworten bekommen klare Vorgaben, was als richtig gilt. Wahr-oder-falsch-Fragen kommen ohne doppelte Verneinung aus. Das sind die kleinen Entscheidungen, die man beim Erstellen eines Tests sonst bei jeder Frage selbst trifft.',
      'Jeder Entwurf landet im Formester-Editor und ist nie ein starres Ergebnis. Formulieren Sie die Frage um, tauschen Sie eine falsche Antwort aus, ändern Sie den Schwierigkeitsgrad, generieren Sie eine einzelne Frage neu oder ändern Sie die Lösung. Die KI erledigt die naheliegenden 80 %. Im Editor kommt bei den letzten 20 % Ihr Urteil dazu.',
    ],
    listLabel: 'Was die KI automatisch übernimmt',
    listTitle: 'Fünf Entscheidungen, die Sie nicht treffen müssen',
    wrongAnswers: {
      name: 'Plausible falsche Antworten',
      text: ' bei jeder Multiple-Choice-Frage statt offensichtlicher Lückenfüller, die man auf den ersten Blick ausschließt.',
    },
    answerKey: {
      name: 'Lösungen entstehen zusammen mit den Fragen',
      text: ', sodass Sie sie nach dem Bearbeiten der Fragen nicht neu anlegen müssen.',
    },
    difficulty: {
      name: 'Gemischte Schwierigkeitsgrade',
      text: ' im ganzen Test (leicht, mittel, schwer), damit sich die Punkte so verteilen wie bei einem echten Test.',
    },
    questionTypes: {
      name: 'Verschiedene Fragetypen',
      text: ' wie Multiple Choice, wahr oder falsch, Kurzantwort und Zuordnung statt 20 Multiple-Choice-Fragen hintereinander.',
    },
    cueWords: {
      name: 'Verräterische Wörter werden markiert',
      text: ' („immer“, „nie“, „alle oben genannten“), weil sie die Antwort verraten, bevor jemand die Optionen gelesen hat.',
    },
  },

  steps: {
    title: 'So erstellen Sie einen Online-Test in Sekunden',
    description:
      'Erstellen und starten Sie mit KI schnell einen vollständigen Test. Mit diesen einfachen Schritten generieren Sie Fragen, passen Ihren Test an und sammeln Antworten, ganz ohne Handarbeit.',
    generate: {
      title: 'Test mit KI generieren',
      description_markdown:
        'Melden Sie sich an, klicken Sie auf **Neues Formular erstellen** und wählen Sie das **KI-Quiz**. Geben Sie Ihren Prompt ein, zum Beispiel „Erstelle einen Test zum Klimawandel“, und klicken Sie auf **Generieren**.',
      imageAlt: 'Screenshot des KI-Generators in Formester',
    },
    customize: {
      title: 'Test anpassen',
      description_markdown:
        'Bearbeiten Sie das Layout, fügen Sie Fragen hinzu oder entfernen Sie sie und ändern Sie Fragetypen. Sie können [Bilder und Videos einbetten (Englisch)](/blog/how-to-upload-photo-to-online-form/) oder Wahr-oder-falsch- und Multiple-Choice-Fragen einfügen.',
      imageAlt: 'Screenshot des Formular-Editors in Formester',
    },
    design: {
      title: 'Test gestalten',
      description_markdown:
        'Sehen Sie das Ergebnis durch. Generieren Sie eine einzelne Frage neu, tauschen Sie eine falsche Antwort aus, ändern Sie eine richtige Antwort oder passen Sie die Punkte an. Fügen Sie eine Einleitung, ein Zeitlimit, eine Bestehensgrenze und Verzweigungen hinzu. Wenden Sie ein [fertiges Design](/features/branding-kit/) aus Ihrem Branding-Kit an, damit der Test nach Ihrer Schule aussieht und nicht nach einer Standardsoftware.',
      imageAlt: 'Screenshot der Design-Einstellungen in Formester',
    },
    scoring: {
      title: 'Punkte oder Ergebnisse festlegen',
      description_markdown:
        'Für die automatische Punktevergabe öffnen Sie den Tab **Erweitert**. Mit dem **Punkte-Quiz** weisen Sie jeder Antwort in jeder Frage Punkte zu.\n\nWenn je nach Antworten unterschiedliche Abschlussseiten erscheinen sollen, nutzen Sie das [Ergebnis-Quiz (Englisch)](/blog/how-to-create-an-outcome-quiz/).',
      imageAlt: 'Screenshot der Punktevergabe in Formester',
    },
    publish: {
      title: 'Veröffentlichen und teilen',
      description_markdown:
        'Wenn Sie mit Design und Funktion des Tests zufrieden sind, klicken Sie auf **Veröffentlichen**. Im Tab **Teilen** passen Sie dann die Einstellungen an.\n\nHier können Sie [Datum, Zeit und Anzahl der Einreichungen begrenzen](/features/form-limiter/). Kopieren Sie einfach den Link und teilen Sie ihn mit den Teilnehmenden, zum Beispiel in sozialen Netzwerken.',
      imageAlt: 'Screenshot der Optionen zum Veröffentlichen in Formester',
    },
    analyze: {
      title: 'Ergebnisse auswerten',
      description_markdown:
        'Im Tab **Ergebnisse** sehen Sie die Antworten der Teilnehmenden. Exportieren Sie die Ergebnisse als CSV-Datei oder [verbinden Sie Google Sheets](/integrations/google-sheets/).',
      imageAlt: 'Screenshot der Auswertung in Formester',
    },
  },

  whyPick: {
    eyebrow: 'Warum Formester',
    title: 'Warum Lehrkräfte und Trainer Formester als KI-Testgenerator wählen',
    description:
      'Sechs Gründe, aus denen Lehrkräfte und Weiterbildungsteams immer wiederkommen. Sie stammen aus der tatsächlichen Nutzung des Produkts, nicht aus einer Funktionsliste.',
    freePlan: {
      title: 'KI-Testgenerator im Free-Tarif',
      description:
        'Erstellen Sie einen vollständigen Test aus einem Prompt, einem Lehrplan als PDF oder einer Fragenliste, bevor Sie entscheiden, ob Sie zahlen möchten. Aus derselben Quelle können Sie auch [ein bearbeitbares Formular mit KI erstellen](/ai-form-generator/#ai-form-builder). Keine Kreditkarte, kein ablaufender Testzeitraum, kein Wasserzeichen auf dem gedruckten Test.',
    },
    answerKey: {
      title: 'Lösungen entstehen zusammen mit den Fragen',
      description:
        'Die Bewertung entsteht gleichzeitig mit den Fragen. Bearbeiten Sie eine Frage, tauschen Sie eine falsche Antwort aus oder ändern Sie die Lösung direkt im Editor. Die Punktzahl wird beim Absenden berechnet. Keine Tabelle, kein Bewertungsraster von Hand und kein neues Lösungsblatt um Mitternacht vor dem Unterricht.',
    },
    questionTypes: {
      title: 'Verschiedene Fragetypen in einem Test',
      description:
        'Multiple Choice, wahr oder falsch, Kurzantwort und Zuordnung stehen gemeinsam in einem Test. Die KI wählt für jede Frage den richtigen Typ, statt einfach 20 Multiple-Choice-Fragen hintereinander zu stellen.',
    },
    editable: {
      title: 'Jeder Entwurf ist bearbeitbar',
      description:
        'Das Ergebnis der KI ist der erste Entwurf, nie das letzte Wort. Formulieren Sie eine Frage um, generieren Sie eine einzelne Frage neu, ändern Sie den Schwierigkeitsgrad, tauschen Sie eine falsche Antwort aus oder nutzen Sie eine Vorlage. Nichts ist festgeschrieben.',
    },
    routing: {
      title: 'Weiterleitung nach Punktzahl mit bedingter Logik',
      description:
        'Schicken Sie Teilnehmende mit weniger als 60 % zu Übungsmaterial. Wer besteht, bekommt ein [Zertifikat (Englisch)](/blog/how-to-pre-fill-forms-for-certificates-and-feedback/), und wer mit Bestnote abschließt, kommt zum nächsten Modul. Die vollständige bedingte Logik gibt es ab dem Personal-Tarif.',
    },
    privacy: {
      title: 'Daten von Lernenden bleiben Daten von Lernenden',
      description:
        'Testantworten werden nicht für das Training von KI-Modellen, für Werbung oder für Analysen verwendet. Das steht in Abschnitt 4.4 unseres AVV. Wir erfüllen DSGVO, UK GDPR und CCPA. Die Daten sind bei der Speicherung und bei der Übertragung (TLS) verschlüsselt. Nachweise für Audits gibt es auf Anfrage.',
    },
  },

  exam: {
    eyebrow: 'Prüfungen',
    title: 'Klassenarbeit erstellen und als Prüfung durchführen, nicht nur als Quiz',
    description:
      'Ein Übungsquiz darf locker sein, eine Klassenarbeit oder Zertifizierungsprüfung nicht. Wenn die Punktzahl zählt, brauchen Sie eine Uhr, eine faire Bewertung für geratene Antworten und einen festen Zeitraum. Das alles bietet Formester in demselben Test, den Sie gerade generiert haben. Sie möchten lieber ein lockeres Übungsquiz erstellen? Probieren Sie den [KI-Quiz-Generator](/ai-quiz-maker/) aus.',
    timer: {
      title: 'Ein Zeitlimit, das dort startet, wo Sie wollen',
      before: 'Aktivieren Sie in den Formulareinstellungen',
      setting: 'Zeitlich begrenzte Einreichung',
      after:
        'und geben Sie zwei Stunden, 40 Minuten oder jede andere Zeit vor. Wählen Sie die Seite, auf der die Zeit startet, damit die Seite mit den Hinweisen nicht von der Prüfungszeit abgeht.',
    },
    negativeMarking: {
      title: 'Minuspunkte für geratene Antworten',
      description:
        'Geben Sie der richtigen Option einen Punkt und einer falschen Option minus einen. Wer rät, verliert Punkte. So zeigt die Punktzahl, was die Lernenden wirklich wissen. [So richten Sie eine Prüfung mit Zeitlimit und Minuspunkten ein (Englisch)](/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/).',
    },
    sections: {
      title: 'Abschnitte und ein fester Prüfungszeitraum',
      description:
        'Legen Sie jedes Fach auf eine eigene Seite, zum Beispiel Mathe, Naturwissenschaften und Englisch. Bestimmen Sie dann, [wann die Prüfung beginnt und endet](/features/form-limiter/), damit niemand nach Ablauf der Frist einreicht. Bei Aufsätzen und Kurzantworten schlägt die [KI-Bewertung](/ai-grading-software/) Punkte vor, die Sie übernehmen oder ändern.',
    },
  },

  audience: {
    title: 'Wer mit dem KI-Testgenerator von Formester arbeitet',
    description: 'Jeder Test hat eine Aufgabe. So passt Formester zu den Aufgaben, die wir am häufigsten sehen.',
    teachers: {
      title: 'Lehrkräfte und Dozierende',
      description:
        'Laden Sie das Kapitel hoch, das Sie gerade unterrichtet haben. Sie bekommen eine Klassenarbeit mit zwanzig Fragen, nach der Bloom-Taxonomie eingeordnet und mit Verweis auf die Seitenzahlen in Ihrem Material. Exportieren Sie sie nach Google Forms, Canvas oder Moodle, bevor es klingelt.',
      button: 'Quiz-Vorlagen ansehen',
    },
    corporate: {
      title: 'Weiterbildung und Trainer in Unternehmen',
      description:
        'Laden Sie die vierzigseitige Richtlinie gegen Belästigung hoch, die niemand liest. Sie bekommen einen Compliance-Test mit fünfzehn Fragen, der wirklich auf der Richtlinie beruht und nicht auf einer allgemeinen Vorlage. Stellen Sie je nach Berufsgruppe andere Fragen, bewerten Sie automatisch und übertragen Sie „bestanden“ oder „nicht bestanden“ direkt in Ihr LMS, damit HR niemandem hinterherlaufen muss.',
      button: 'Vorlagen für Schulungen ansehen',
    },
    recruiters: {
      title: 'Recruiting und Personalauswahl',
      description:
        'Prüfen Sie Bewerber mit einem Fachtest für die jeweilige Stelle, erstellt aus Ihrer Stellenbeschreibung oder Ihrem Bewertungsraster für Interviews. Bewerten Sie Kurzantworten mit KI-Unterstützung. Treffen Sie die Vorauswahl in einer Ansicht.',
      button: 'Vorlagen für Kompetenztests ansehen',
    },
    coaches: {
      title: 'Coaches und Bootcamps',
      description:
        'Laden Sie die Notizen der Woche hoch. Sie bekommen einen Verständnischeck mit zehn Fragen, den Sie per Slack oder WhatsApp teilen. Wer ihn abgeschlossen hat, sehen Sie live. So finden Sie die zwei Personen, die dasselbe Konzept nicht verstanden haben, noch vor dem Training der nächsten Woche.',
    },
    students: {
      title: 'Schüler, Studierende und Selbstlernende',
      description:
        'Fügen Sie die Vorlesungsnotizen einer Woche ein. Sie bekommen einen Übungstest mit Erklärungen, den Sie wiederholen und mischen können und in dem Sie die Fragen markieren, die noch nicht sitzen. Im Free-Tarif dauerhaft kostenlos.',
    },
  },

  developers: {
    eyebrow: 'Für Entwickler',
    title: 'Ihre Testergebnisse, bereit für die KI, die Sie schon nutzen',
    description:
      'Jeder Formester-Test kommt mit REST-API und MCP-Server, damit Punktzahlen nicht in einer CSV-Datei enden. Übertragen Sie Ergebnisse in Ihr LMS. Geben Sie Daten zu einzelnen Fragen an einen KI-Assistenten für den Unterricht weiter. Kein anderer Anbieter auf dieser Liste bietet MCP.',
    mcp: {
      badge: 'MCP-Server',
      title: 'Formester mit Claude, ChatGPT oder jedem MCP-fähigen Modell verbinden',
      chips: ['Claude', 'ChatGPT', 'Eigene Agenten'],
      description:
        'Verbinden Sie Formester mit einem beliebigen MCP-fähigen Modell, das Ihre Testergebnisse direkt liest. Fragen Sie Claude „Bei welchen Fragen hatten in diesem Halbjahr die meisten Lernenden Schwierigkeiten?“ oder lassen Sie einen eigenen Agenten die Teilnehmenden nach Punktebereichen gruppieren und einen Förderplan für das untere Viertel entwerfen.',
      button: 'MCP-Anleitung lesen (Englisch) →',
    },
    restApi: {
      badge: 'REST API v2',
      title: 'Oder bauen Sie direkt auf der REST-API auf',
      chips: ['Token per Self-Service', 'Webhooks', 'Ab Business-Tarif'],
      description:
        'Übertragen Sie Punktzahlen in Ihr LMS, holen Sie die Ergebnisse pro Frage in ein Notenbuch oder bauen Sie eine eigene Auswertung, die auf Lernende mit Förderbedarf hinweist. Ihr API-Token erstellen Sie unter app.formester.com/api selbst, mit zwei Klicks. Kein Support-Ticket, keine Wartezeit.',
      button: 'API-Dokumentation lesen (Englisch) →',
    },
  },

  extras: {
    title: 'Für den Prüfungstag gemacht, nicht für die Demo',
    autoresponder: {
      title: 'Automatische E-Mails',
      description_markdown:
        'Mit dem [Autoresponder](/features/autoresponder-email/) schicken Sie Teilnehmenden automatisch eigene Benachrichtigungen per SMTP-E-Mail.\n\nSie können auch Ihre eigene E-Mail-Adresse hinterlegen und werden bei jeder neuen Einreichung sofort benachrichtigt.',
      imageAlt: 'Screenshot des Autoresponders in Formester',
    },
    qrCode: {
      title: 'QR-Code-Generator',
      description_markdown:
        'Mit dem [integrierten QR-Code-Generator](/features/qr-code-generator/) erstellen Sie einen eigenen QR-Code für diesen Test und teilen ihn mit anderen.\n\nSie finden die Funktion in den Einstellungen unter **Teilen**. Laden Sie den QR-Code einfach herunter und teilen Sie ihn mit den Teilnehmenden.',
      imageAlt: 'Screenshot des QR-Code-Generators in Formester',
    },
    offline: {
      title: 'Der Test läuft offline, wenn das WLAN ausfällt',
      description_markdown:
        'Aktivieren Sie [Offline-Formulare](/features/offline-forms/), und der Test funktioniert weiter, auch wenn das Internet ausfällt. Einreichungen werden auf dem Gerät gesammelt und übertragen, sobald Sie wieder online sind. Das hilft bei Schulungen im Außeneinsatz, Prüfungen außer Haus und in jedem Klassenraum, in dem der Router im ungünstigsten Moment streikt.',
      imageAlt: 'Illustration von Offline-Formularen in Formester',
    },
    submissions: {
      title: 'Einreichungen steuern, passend zur Unterrichtszeit',
      description_markdown:
        'Legen Sie mit dem [Formular-Limit](/features/form-limiter/) genau fest, in welchem Zeitraum Ihr Test offen ist, und begrenzen Sie die Gesamtzahl der Einreichungen, damit nach dem Klingeln nichts mehr eingeht. Die [E-Mail-Verifizierung](/features/email-verification/) stellt sicher, dass jede Einreichung von einer echten Adresse kommt, die Sie erwarten. Der Spamschutz blockiert Bots, bevor sie einen Platz belegen.',
      imageAlt: 'Screenshot der Einstellungen für Einreichungen in Formester',
    },
  },

  privacy: {
    eyebrow: 'Datenschutz und Datenhoheit',
    title: 'Ihre Inhalte trainieren keine KI. Nicht Ihre, nicht unsere und keine andere.',
    paragraphs: [
      'Wenn Sie ein PDF hochladen, einen Prompt einfügen oder einen Test generieren, werden diese Inhalte nur zum Erstellen Ihres Tests verwendet und für nichts anderes. Nach Abschnitt 4.4 unseres Auftragsverarbeitungsvertrags (AVV) verwendet Formester Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining. Für die Google-Gemini-Integration, mit der wir die KI-Funktionen betreiben, gilt dieselbe Grenze.',
      'Verschlüsselt bei der Übertragung und bei der Speicherung, gehostet auf Heroku und AWS, mit automatischen verschlüsselten Backups, die 90 Tage aufbewahrt werden, und vollständiger Löschung auf Anfrage. Wir erfüllen DSGVO, UK GDPR und CCPA. Nach SOC 2 oder ISO 27001 sind wir noch nicht zertifiziert, und das sagen wir Ihnen direkt, statt drum herumzureden.',
    ],
    quoteLabel: 'Aus dem AVV',
    quote: '„Formester verwendet Kundendaten nicht für Analysen, Werbung, Marketing oder Produkttraining.“',
    quoteSource:
      'Abschnitt 4.4 des Formester Data Processing Agreement (AVV), gültig ab Januar 2026. Aus dem Englischen übersetzt.',
    dpaLink: 'AVV lesen →',
    securityLink: 'Sicherheit im Überblick →',
  },

  testimonials: {
    title: 'Das sagen unsere Kunden über Formester',
    note: 'Die Kundenstimmen wurden aus dem Englischen übersetzt.',
    thibaud:
      'Ich arbeite sehr gern mit Formester. Es ist übersichtlich und unkompliziert und macht genau das, was es soll, und zwar gut.',
    jilson:
      'Formester ist wirklich einfach zu bedienen und eine hervorragende Alternative zu Typeform. Wir nutzen es für Beitragseinreichungen, die Erfassung von Leads, Feedback und Umfragen. Einfacher geht es nicht.',
    costanza:
      'Formester ist einfach genug für Nicht-Entwickler und ausgereift genug für Entwickler. Dass man zwischen Einfachheit und Komplexität wählen kann, ist für mich eine der großen Stärken des Produkts. Außerdem beantwortet der Gründer selbst Fragen und klärt Unklarheiten. Das erlebt man nicht alle Tage.',
    deepika:
      'Der KI-Formular-Generator von Formester bietet viele Anpassungsmöglichkeiten. Online-Formulare lassen sich sehr einfach erstellen. Die erstellten Formulare sind benutzerfreundlich und funktionieren auf dem Smartphone und am Desktop. Wir können auch eigene Designs erstellen. Datei-Uploads sind in Umfragen ebenfalls möglich. Mir gefällt, wie einfach ich in wenigen Minuten Formulare erstellen kann, ganz ohne Programmierkenntnisse. Die Oberfläche ist sehr ansprechend und leicht zu bedienen. Vorkenntnisse braucht man keine.',
    chris:
      'Sehr intuitiv, und die Umfragen sehen direkt richtig professionell aus. Vor allem: Ich habe mir eine eigene Bewertungsskala gewünscht, und sie war innerhalb weniger Stunden fertig. Ein hervorragender Support, eindeutig besser als bei Jotform.',
    michele:
      'Ich ziehe gerade meine Formulare von Paperform um, das ich über 4 Jahre genutzt habe. Bisher bin ich begeistert! Die eingebetteten Formulare und Pop-ups von Paperform auf meinen Websites und denen meines Mannes habe ich schon durch Formester-Formulare ersetzt.',
    alex: 'Wir haben vorher etwa 4 Quiz-Tools für unseren Lead-Funnel ausprobiert, und ehrlich gesagt ist das hier das einzige, das mich am Ende nicht genervt hat. Die KI hat den Großteil der Arbeit erledigt, und die Anpassungen funktionieren wirklich.',
  },

  more: {
    title: 'Mehr von Formester für Lehrkräfte und Trainer',
    description: 'Erstellen Sie mehr als Tests. Vorlagen und Anleitungen für alles rund um Ihre Prüfungen.',
    quizMaker: 'Unser Quiz-Maker mit automatischer Bewertung',
    questionnaire: 'Online-Fragebogen erstellen',
    quizTemplates: 'Fertige Quiz-Vorlagen',
    schools: 'Formulare für Schulen und Hochschulen',
    training: 'Formulare für Schulungen und Weiterbildung',
    skills: 'Vorlage für einen Kompetenztest',
    teacherTools: 'Die besten Online-Quiz-Tools für Lehrkräfte (Englisch)',
    assessments: 'Formester für Schulungen und Prüfungen',
  },

  faq: {
    title: 'Häufig gestellte Fragen',
    items: [
      {
        category: 'Allgemeine Fragen',
        question: 'Was ist ein KI-Testgenerator?',
        answer:
          'Ein KI-Testgenerator ist ein Tool, das vollständige Tests automatisch erstellt. Sie geben einfach ein Thema oder einen kurzen Prompt ein, und das System erstellt Fragen, Antwortoptionen und Bewertungsregeln für Sie. Das spart Zeit, und Sie müssen nicht jede Frage selbst schreiben.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Kann ich mit Formester eine Klassenarbeit oder Prüfung erstellen?',
        answer:
          'Ja. Generieren Sie die Fragen aus Ihrem Lehrplan, Ihren Notizen oder einem PDF und teilen Sie die Prüfung in Abschnitte mit je einer Seite. Legen Sie ein Zeitlimit fest, vergeben Sie Minuspunkte, wenn Sie vom Raten abhalten möchten, und [bestimmen Sie, wann die Prüfung beginnt und endet](/features/form-limiter/). Formester bewertet Fragen mit festen Antworten beim Absenden, und die [KI-Bewertung](/ai-grading-software/) hilft bei schriftlichen Antworten.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Gibt es ein kostenloses Online-Tool, mit dem Lehrkräfte Prüfungen erstellen können?',
        answer:
          'Ja. Sie können mit Formester kostenlos starten. Lehrkräfte generieren eine Prüfung aus Notizen oder einem PDF, fügen einen Timer und Abschnitte hinzu und teilen sie als Link. Fragen mit festen Antworten werden automatisch bewertet, und die [KI-Bewertung](/ai-grading-software/) schlägt Punkte für schriftliche Antworten vor.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Was ist der Unterschied zwischen einem Testgenerator und einem Quiz-Generator?',
        answer:
          'Ein Quiz ist meist kurz, und es hängt wenig davon ab. Ein Test oder eine Prüfung zählt für die Note und braucht deshalb ein Zeitlimit, Bewertungsregeln und einen festen Zeitraum. Formester kann beides. Für kurze Übungsquizze nutzen Sie den [KI-Quiz-Generator](/ai-quiz-maker/).',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Wie funktioniert ein KI-Testgenerator?',
        answer:
          'Sie geben ein Thema ein, zum Beispiel „Test zu Grundlagen der Algebra“ oder „Quiz zur Arbeitssicherheit für Mitarbeitende“. Die KI analysiert Ihre Eingabe und erstellt passende Fragen mit Antwortoptionen. Danach können Sie die Fragen bearbeiten, den Schwierigkeitsgrad anpassen, Punkte festlegen und den Test veröffentlichen.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Wer kann einen KI-Testgenerator nutzen?',
        answer:
          'Lehrkräfte, Lernende, Trainer, HR-Teams und Unternehmen. Er hilft allen, die schnelle, zuverlässige und automatisch bewertete Tests brauchen.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Kann ich einen Test ohne Programmierkenntnisse erstellen?',
        answer:
          'Ja. Sie erstellen und veröffentlichen einen vollständigen Online-Test, ohne Code zu schreiben. Alles läuft über eine einfache Oberfläche: Thema eingeben, die erstellten Fragen prüfen und nach Bedarf anpassen.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Welche Dateien kann ich hochladen?',
        answer:
          'PDF und TXT, im Free-Tarif bis zu 100 Seiten oder 50 MB pro Datei. Sie können auch Text einfügen, eine URL angeben oder Formulare von anderen Plattformen wie Jotform, Typeform oder Google Forms übernehmen. Kombinieren Sie mehrere Quellen, wenn Ihr Test mehr als ein Dokument abdecken soll.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Ist der KI-Testgenerator kostenlos?',
        answer:
          'Ja. Der KI-Testgenerator von Formester ist kostenlos. Für die Registrierung brauchen Sie keine Kreditkarte, und Sie können Tests im Free-Tarif generieren und veröffentlichen. Kostenpflichtige Tarife bieten eigenes Branding, erweiterte Integrationen und höhere Antwortlimits.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Wie viele Fragen kann ich aus einem Upload generieren?',
        answer: 'Sie können unbegrenzt viele Fragen generieren.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Kann ich die von der KI erstellten Fragen bearbeiten?',
        answer:
          'Ja. Formulieren Sie jede Frage um, tauschen Sie eine falsche Antwort aus, ändern Sie die richtige Antwort, passen Sie die Punkte an oder generieren Sie eine einzelne Frage neu, ohne den Rest zu verändern. Nichts wird veröffentlicht, bevor Sie auf Veröffentlichen klicken.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Welche Fragetypen werden unterstützt?',
        answer:
          'Multiple Choice, wahr oder falsch, Lückentext, Kurzantwort, Zuordnung, numerische Fragen und offene Fragen.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Erstellt die KI auch Lösungen und Bewertungsregeln?',
        answer:
          'Ja. Jeder generierte Test enthält Lösungen, Punkte pro Frage und optional Teilpunkte bei mehrteiligen Fragen. Fragen mit festen Antworten werden automatisch bewertet, Kurzantworten bewerten Sie mit [KI-Unterstützung](/features/quiz-maker-features/). Sie können jede Punktzahl ändern und den Lernenden eine Notiz hinterlassen.',
      },
      {
        category: 'Allgemeine Fragen',
        question: 'Wie genau sind die Fragen, die die KI erstellt?',
        answer:
          'Jede Frage wird mit der Quelle abgeglichen, die Sie hochgeladen haben, und markiert, wenn sie sich mit dem Material nicht beantworten lässt.',
      },
      {
        category: 'Tests erstellen',
        question: 'Wie kann ich einen Multiple-Choice-Test erstellen?',
        answer:
          'Beschreiben Sie den Test im Eingabefeld, zum Beispiel einen Multiple-Choice-Test zur Zellbiologie mit 20 Fragen. Die KI erstellt die Fragen mit Antwortoptionen und schlägt eine Punkteverteilung vor. Prüfen Sie die Fragen im Editor und teilen Sie den Test per Link oder QR-Code.',
      },
      {
        category: 'Tests erstellen',
        question: 'Wie kann ich Multiple-Choice-Fragen erstellen?',
        answer:
          'Geben Sie im Eingabefeld das Thema und die gewünschte Zahl der Fragen an, zum Beispiel zehn Multiple-Choice-Fragen zur Französischen Revolution mit je vier Antwortoptionen. Die KI erstellt die Fragen mit Antwortoptionen und schlägt eine Punkteverteilung vor. Im Editor ändern Sie Antwortoptionen, legen die Punkte fest oder fügen weitere Fragen hinzu.',
      },
      {
        category: 'Tests erstellen',
        question: 'Kann ich ein Zeitlimit für meinen Test festlegen?',
        answer:
          'Ja. Aktivieren Sie unter **Formularverhalten** die Option **Zeitlich begrenzte Einreichung**, legen Sie die Zeit in Stunden, Minuten oder Sekunden fest und wählen Sie die Seite, auf der die Zeit startet. Für Prüfungen können Sie das Zeitlimit mit Minuspunkten kombinieren. Diese Anleitung zeigt beides: [So erstellen Sie eine Prüfung mit Zeitlimit und Minuspunkten (Englisch)](/blog/how-to-create-online-section-based-tests-and-quizzes-with-negative-scores-and-timer/).',
      },
      {
        category: 'Tests erstellen',
        question: 'Erstellt die KI auch die richtigen Antworten?',
        answer:
          'Ja. Der KI-Testgenerator von Formester erstellt nicht nur die Fragen, sondern schlägt auch die richtigen Antworten vor.',
      },
      {
        category: 'Tests erstellen',
        question: 'Können Teilnehmende pausieren und später weitermachen?',
        answer:
          'Ja, Teilnehmende können ihren Fortschritt speichern und später weitermachen. Das ist praktisch bei langen Tests oder schlechter Internetverbindung.',
      },
      {
        category: 'Tests erstellen',
        question: 'Kann ich meinen Test vor dem Teilen ansehen?',
        answer:
          'Ja. Vor dem Veröffentlichen sehen Sie Ihren mit KI erstellten Test in der Vorschau genau so, wie ihn die Teilnehmenden sehen.',
      },
      {
        category: 'Tests erstellen',
        question: 'Wem gehören die Tests, die ich erstelle?',
        answer:
          'Ihnen. Formester trainiert keine Modelle mit Ihren Uploads oder den generierten Tests. Sie können einen Test, eine Quelldatei oder einen ganzen Workspace jederzeit löschen.',
      },
      {
        category: 'Software und Tools',
        question: 'Was ist der beste KI-Testgenerator für Lehrkräfte?',
        answer:
          'Formester ist einer der besten. Formester erstellt Tests mit KI, bewertet Antworten automatisch, unterstützt Multimedia-Inhalte und ist einfach zu bedienen.',
      },
      {
        category: 'Software und Tools',
        question: 'Mit welchem Tool erstelle ich ein eigenes Quiz?',
        answer:
          'Mit dem [KI-Quiz-Generator](/ai-quiz-maker/) von Formester erstellen Sie schnell Ihr eigenes Quiz. Geben Sie einfach ein Thema ein, und die KI erstellt Fragen, Antworten und Punkte.',
      },
      {
        category: 'Software und Tools',
        question: 'Was ist die beste Software zum Erstellen von Tests?',
        answer:
          'Formester gehört zu den besten Tools zum Erstellen von Tests. Es bietet Tests mit KI, automatische Bewertung, Offline-Unterstützung und detaillierte Auswertungen.',
      },
    ],
  },
}
