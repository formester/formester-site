// German text for shared components. Same keys as en.js (tests/messages.test.mjs
// checks that). Terms follow the app's German UI in formester-app
// (app/javascript/locales/de): formal "Sie", "Einreichungen", "Vorlage verwenden",
// and the plan names stay Free, Personal and Business.

export default {
  links: {
    // ?locale=de opens the app's sign-up and log-in pages in German.
    signup: 'https://app.formester.com/users/sign_up?locale=de',
    login: 'https://app.formester.com/users/sign_in?locale=de',
  },

  nav: {
    login: 'Anmelden',
    startFree: 'Kostenlos starten',
    toggle: 'Navigation umschalten',
    menuIconAlt: 'Menü',
    short: {
      aiFormGenerator: 'KI-Formular-Generator',
      surveys: 'Umfragen',
      questionnaires: 'Fragebögen',
      quizzes: 'Quiz',
      tests: 'Tests',
      pricing: 'Preise',
    },
  },

  footer: {
    tagline: 'Der KI-Formular-Generator für Teams, die schnell arbeiten und dabei Compliance-Vorgaben einhalten.',
    hipaaTitle: 'Unseren HIPAA-Compliance-Status ansehen',
    hipaaAlt: 'HIPAA-konform, verifiziert von Accountable',
    copyright: (year) => `© ${year} Formester, Inc. Alle Rechte vorbehalten.`,
    legal: {
      dpa: 'AVV',
      privacy: 'Datenschutz',
      terms: 'AGB',
      cookies: 'Cookies',
      status: 'Status',
      security: 'Sicherheit',
    },
    short: {
      product: 'Produkt',
      company: 'Unternehmen',
      aiFormGenerator: 'KI-Formular-Generator',
      surveys: 'Umfrage erstellen',
      questionnaires: 'Fragebogen erstellen',
      quizzes: 'Quiz erstellen',
      tests: 'Test erstellen',
      pricing: 'Preise',
      about: 'Über uns',
      security: 'Sicherheit',
      contact: 'Kontakt',
      help: 'Hilfe-Center',
    },
  },

  languageSwitcher: {
    label: (language) => `${language}, Sprache wählen`,
  },

  languageBar: {
    text: 'Diese Seite gibt es auch auf Deutsch.',
    cta: 'Auf Deutsch ansehen',
    close: 'Schließen',
  },

  cookieBanner: {
    label: 'Cookie-Einwilligung',
    heading: 'Wir verwenden Cookies, um unsere Website zu verbessern',
    text: 'Cookies helfen uns, die Leistung unserer Website zu messen, ihre Nutzung zu analysieren und technische Probleme zu erkennen. Mehr dazu in unserer',
    policyLink: 'Cookie-Richtlinie',
    reject: 'Ablehnen',
    accept: 'Akzeptieren',
  },

  callToAction: {
    heading: 'Bereit, Ihr perfektes Formular zu erstellen?',
    description:
      'Formester ist der einfachste Weg, Formulare zu erstellen, Daten zu sammeln und Ihre Workflows zu automatisieren',
    button: 'Jetzt kostenlos starten',
  },

  faq: {
    badge: 'FAQ',
    heading: 'Häufig gestellte Fragen',
    description: 'Hier finden Sie Antworten auf häufige Fragen. Für weitere Hilfe wenden Sie sich gern an unser Team.',
  },

  testimonials: {
    badge: 'Kundenstimmen',
    readMore: 'Mehr lesen',
    readLess: 'Weniger anzeigen',
    previous: 'Vorherige Kundenstimme',
    next: 'Nächste Kundenstimme',
    quote: (text) => `„${text}“`,
  },

  trustSeals: {
    label: 'Im Einsatz bei führenden Organisationen',
  },

  trustBadges: {
    fiveStars: '5 Sterne',
    fourAndHalfStars: '4,5 Sterne',
  },

  integrations: {
    badge: 'Integrationen',
    heading: 'Passt zu Ihrem Tool-Stack.',
    description: 'Native Anbindungen an über 50 Tools, dazu Webhooks und eine typisierte API für alles andere.',
    browseAll: 'Alle Integrationen ansehen',
  },

  cardCarousel: {
    previous: 'Vorherige Karte',
    next: 'Nächste Karte',
  },

  cardGrid: {
    learnMore: 'Mehr erfahren',
  },

  featureShowcase: {
    step: (n) => `SCHRITT ${n}`,
    imageAlt: 'Funktionsabbildung',
  },

  benefits: {
    iconAlt: 'Funktionssymbol',
  },

  heroV2: {
    screenshotAlt: 'Formester-Dashboard',
  },

  templateCard: {
    preview: 'Vorschau',
    useTemplate: 'Vorlage verwenden',
  },

  templateSection: {
    categories: 'Vorlagenkategorien',
  },

  templatePreview: {
    label: 'Formularvorschau',
    banner: 'Dies ist eine schreibgeschützte Vorschau. Antworten werden nicht gespeichert.',
    badge: 'Vorschaumodus',
    close: 'Vorschau schließen',
    frameTitle: 'Vollständige Formularvorschau',
  },

  aiHero: {
    button: 'Formular generieren',
    placeholder: 'Beschreiben Sie das Formular, das Sie brauchen …',
    footer: ['Dauerhaft kostenlos', 'Keine Kreditkarte nötig', 'Ihr Prompt bleibt privat'],
    suggestionsTitle: 'Beispiel ausprobieren',
    usePrompt: 'Klicken, um diesen Prompt zu verwenden',
    templatesText: 'Lieber mit einer Vorlage starten? Vorlagen ansehen',
    dropFiles: 'Dateien hier ablegen',
    attach: 'PDF oder Bild anhängen',
    removeFile: (name) => `${name} entfernen`,
    limits: (files, mb) => `Bis zu ${files} Dateien mit je ${mb} MB`,
    waitForUploads: 'Warten Sie, bis Ihre Dateien hochgeladen sind',
    promptFirst: 'Geben Sie zuerst Ihren Prompt ein oder wählen Sie unten ein Beispiel',
    generating: 'Ihr Formular wird erstellt …',
    generatingHint: 'Das kann einen Moment dauern. Bitte haben Sie etwas Geduld.',
    progress: (n) => `${n} % abgeschlossen`,
    tryAnother: 'Neues Formular',
    saveNote: 'Noch kein Konto? Speichern Sie Ihr Formular und bearbeiten Sie es kostenlos weiter.',
    saveCta: 'Formular kostenlos speichern',
    previewTitle: 'Formularvorschau',
    error: 'Ihr Formular konnte nicht erstellt werden. Bitte versuchen Sie es erneut.',
    uploadErrors: {
      tooMany: (max) => `Maximal ${max} Dateien erlaubt.`,
      unsupported: 'Dieser Dateityp wird nicht unterstützt. Bitte laden Sie eine PDF- oder Bilddatei hoch.',
      tooLarge: 'Die Datei überschreitet die Grenze von 10 MB.',
      failed: 'Upload fehlgeschlagen. Bitte versuchen Sie es erneut.',
    },
  },

  pricing: {
    // Plan names stay English, as in the app.
    plans: {
      free: 'Free',
      personal: 'Personal',
      business: 'Business',
    },
    perMonth: 'pro Monat',
    letsTalk: 'Auf Anfrage',
    popular: 'Beliebt',
    mostPopular: 'AM BELIEBTESTEN',
    freeForever: 'Dauerhaft kostenlos',
    contactSales: 'Vertrieb kontaktieren',
    startForFree: 'Kostenlos starten',
    getStarted: 'Jetzt starten',
    getStartedTable: 'Jetzt starten',
    included: 'Enthalten',
    infoIconAlt: 'Info-Symbol',
  },

  platform: {
    eyebrow: 'Eine vernetzte Plattform',
    heading: 'Daten einmal erfassen. Überall nutzen.',
    description:
      'Erfassen Sie Daten über Formulare oder verbundene Systeme und nutzen Sie sie, um Dokumente zu erstellen, Workflows auszuführen und die nächsten Schritte zu automatisieren.',
    tabs: {
      forms: {
        label: 'Formulare',
        cta: 'Formulare entdecken',
        title: 'Die richtigen Informationen von allen erfassen.',
        description:
          'Erstellen Sie Formulare mit KI, starten Sie mit einer Vorlage oder einem PDF und füllen Sie jedes Formular mit Daten voraus, die Sie bereits haben.',
        features: [
          {
            title: 'Schneller erstellen',
            description:
              'Machen Sie aus einem Prompt, einer Vorlage oder einem PDF in Minuten ein bearbeitbares Formular.',
          },
          {
            title: 'Nur das Nötige fragen',
            description:
              'Nutzen Sie Logik und vorhandene Daten, damit jede Person nur die Fragen sieht, die sie beantworten muss.',
          },
        ],
      },
      database: {
        label: 'Datenbank',
        cta: 'Verbundene Daten entdecken',
        title: 'Führen Sie Ihre Geschäftsdaten zusammen und nutzen Sie sie direkt.',
        description:
          'Speichern Sie Formularantworten, importieren Sie Datensätze aus anderen Systemen und nutzen Sie dieselben Daten in Formularen, Dokumenten, Workflows und Automatisierungen.',
        features: [
          {
            title: 'Daten einbinden',
            description: 'Kombinieren Sie Formularantworten mit Datensätzen aus Tabellen, Apps und APIs.',
          },
          {
            title: 'Überall nutzen',
            description:
              'Füllen Sie Formulare voraus, befüllen Sie Dokumente und steuern Sie jeden Prozess aus einer gemeinsamen Datenbasis.',
          },
        ],
      },
      documents: {
        label: 'Dokumente',
        cta: 'Dokumente entdecken',
        title: 'Aus aktuellen Daten einsatzbereite Dokumente machen.',
        description:
          'Befüllen Sie Verträge, Rechnungen, Zertifikate und PDFs mit Daten aus Formularen, der Datenbank oder verbundenen Systemen.',
        features: [
          {
            title: 'Eigene Vorlagen nutzen',
            description: 'Gestalten Sie professionelle Dokumente, die zu Ihrer Marke und Ihren Abläufen passen.',
          },
          {
            title: 'Erstellen und versenden',
            description: 'Erzeugen Sie das passende Dokument aus aktuellen Daten und versenden Sie es automatisch.',
          },
        ],
      },
      workflows: {
        label: 'Workflows',
        cta: 'Workflows entdecken',
        title: 'Daten und Menschen durch jeden Schritt führen.',
        description:
          'Bauen Sie mehrstufige Prozesse mit Formularen, Zuweisungen, Freigaben, Dokumenten und menschlichen Entscheidungen.',
        features: [
          {
            title: 'Alle Beteiligten koordinieren',
            description:
              'Weisen Sie jeder Person zur richtigen Zeit den passenden Schritt zu. Geben Sie ihr alle Daten, die sie für ihre Entscheidung braucht.',
          },
          {
            title: 'Den ganzen Kontext behalten',
            description:
              'Nutzen Sie durchgängig denselben Datensatz, von der Erfassung über Prüfung und Freigabe bis zur Auslieferung.',
          },
        ],
      },
      automations: {
        label: 'Automatisierungen',
        cta: 'Automatisierungen entdecken',
        title: 'Den nächsten Schritt ohne manuelles Nachfassen ausführen.',
        description:
          'Reagieren Sie auf Formulareinreichungen, geänderte Datensätze und Workflow-Ereignisse mit E-Mails, Integrationen, KI-Aktionen und Hintergrundaufgaben.',
        features: [
          {
            title: 'Auf jedes Ereignis reagieren',
            description: 'Lösen Sie Nachrichten und Aktionen aus, sobald sich Daten oder ein Status ändern.',
          },
          {
            title: 'Jedes System verbinden',
            description: 'Senden Sie Daten an die Apps und APIs, auf die Ihr Unternehmen bereits setzt.',
          },
        ],
      },
    },
    formsMock: {
      ai: 'KI',
      prompt: 'Erstelle ein Aufnahmeformular',
      title: 'Kundenaufnahme',
      ready: 'Fertig',
      fields: [
        { label: 'Vollständiger Name', type: 'Kurztext' },
        { label: 'Geschäftliche E-Mail', type: 'E-Mail' },
        { label: 'Dokumente hochladen', type: 'Datei-Upload' },
      ],
      logic: 'Bedingte Folgefrage hinzugefügt',
      flowLabel: 'Einreichungsdaten fließen in die vernetzte Plattform',
      flow: ['Einreichung', 'Datenbank', 'Workflow'],
    },
    databaseMock: {
      eyebrow: 'Datenbank',
      title: 'Kundendatensätze',
      sources: '3 Quellen verbunden',
      columns: ['Name', 'Status', 'Quelle'],
      statuses: { ready: 'Bereit', review: 'Prüfung', new: 'Neu' },
      sourceNames: { form: 'Formular', hubspot: 'HubSpot', csv: 'CSV-Import' },
      usesLabel: 'Daten nutzen in',
      uses: ['Formularen', 'Dokumenten', 'Workflows'],
    },
    documentsMock: {
      invoice: 'RECHNUNG',
      certificate: 'ZERTIFIKAT',
      contract: 'VERTRAG',
      quote: 'ANGEBOT',
    },
    workflowsMock: {
      eyebrow: 'Kunden-Onboarding',
      title: 'Workflow',
      live: 'Live',
      steps: [
        { title: 'Kunde sendet Aufnahmeformular', detail: 'Formularschritt', state: 'Erledigt' },
        { title: 'Team prüft die Angaben', detail: 'Manuelle Freigabe', state: 'Aktiv' },
        { title: 'Vertrag erstellen', detail: 'Dokumentschritt', state: 'Als Nächstes' },
        { title: 'Zur Unterschrift senden', detail: 'Letzter Schritt', state: 'Wartet' },
      ],
    },
    automationsMock: {
      newMessage: 'Neue Nachricht',
      to: 'An',
      subject: 'Betreff',
      subjectText: 'Danke für Ihre Einreichung! 🎉',
    },
  },

  aiBuilderDemo: {
    eyebrow: 'KI-Formular-Generator',
    heading: 'Von der Idee zum fertigen Formular',
    description:
      'Beschreiben Sie, was Sie brauchen. Der KI-Agent von Formester strukturiert die Fragen, ergänzt Logik und Validierung und liefert Ihnen ein Formular, das Sie direkt bearbeiten und veröffentlichen können.',
    frameTitle: 'Der Formester-KI-Agent erstellt und prüft ein Formular für das Kunden-Onboarding',
    // Built by scripts/translate-motion-demo.mjs
    frameSrc: '/ai-form-builder-motion/index.de.html',
    cta: 'KI-Formular-Generator testen',
    mobile: {
      label: 'KI-generiertes Onboarding-Formular, bereit zur Veröffentlichung',
      ai: 'KI',
      agentTitle: 'Aus Ihrer Beschreibung erstellt',
      agentDetail: '7 Felder · Logik und Validierung ergänzt',
      ready: 'Fertig',
      formTitle: 'Kunden-Onboarding',
      formIntro: 'Erzählen Sie uns von Ihrem Unternehmen und Projekt.',
      publish: 'Bereit zur Veröffentlichung',
      companySection: 'Unternehmensdaten',
      contactName: 'Ansprechperson',
      contactNameHint: 'Vor- und Nachname',
      workEmail: 'Geschäftliche E-Mail',
      workEmailHint: 'name@firma.de',
      companyName: 'Firmenname',
      companyNameHint: 'Eingetragener Firmenname',
      projectSection: 'Projektanforderungen',
      projectType: 'Projektart',
      projectChoices: ['Website-Relaunch', 'Neues Produkt'],
      documents: 'Unterlagen',
      upload: 'Dateien hochladen',
      consent: 'Zustimmung zur Freigabe enthalten',
    },
  },
}
