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
      tools: 'Tools',
      polls: 'Online-Abstimmung',
      fillablePdf: 'Ausfüllbares PDF',
      consentForms: 'Einverständniserklärung',
      orderForms: 'Bestellformular',
      googleFormsAlternative: 'Google Forms Alternative',
      compare: 'Vergleiche',
      contactForms: 'Kontaktformular',
      contracts: 'Vertrag erstellen',
      canvaForms: 'Canva Formular',
      jotformAlternative: 'Jotform Alternative',
      typeformAlternative: 'Typeform Alternative',
      surveymonkeyAlternative: 'SurveyMonkey Alternative',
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
      features: 'Funktionen',
      featuresOverview: 'Alle Funktionen',
      conditionalLogic: 'Bedingte Logik',
      fileUpload: 'Datei-Upload',
      payments: 'Zahlungsformulare',
      embedForms: 'Formulare einbinden',
      offlineForms: 'Offline-Formulare',
      autoresponder: 'Bestätigungsmails',
      eSignature: 'Elektronische Unterschrift',
      qrCodes: 'QR-Code-Generator',
      formLimiter: 'Antworten begrenzen',
      integrations: 'Integrationen',
      saveAndContinue: 'Zwischenspeichern',
      approvals: 'Freigabe-Workflow',
      inspection: 'Prüfprotokoll-App',
      grading: 'KI-Korrektur',
      tallyAlternative: 'Tally Alternative',
      formstackAlternative: 'Formstack Alternative',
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
    subheading: 'Erfahren Sie, was unsere Kunden über ihre Erfahrungen mit uns sagen',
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

  integrationsDirectory: {
    heading: 'Alle Integrationen',
    searchPlaceholder: 'Integrationen suchen…',
    searchLabel: 'Integrationen suchen',
    showing: (n) => `${n} ${n === 1 ? 'Integration' : 'Integrationen'} angezeigt`,
    emptyTitle: 'Keine passende Integration gefunden',
    emptyBody:
      'Versuchen Sie einen anderen Namen oder verbinden Sie das Tool über Zapier und Webhooks. Damit erreichen Sie über 8.000 Apps.',
    request: 'Integration anfragen',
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
    heading: 'Vorgefertigte Vorlagen',
    subheading: 'Starten Sie schnell mit fertigen Formularvorlagen',
    moreTemplates: 'Weitere Vorlagen',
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
    quizPreviewNote: 'Vorschau. Sende den Test ab, um hier deine Punktzahl zu sehen. Antworten und Punktzahl werden nicht gespeichert.',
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
  // Fillable PDF creator (components/tools/pdf/*).
  pdfTool: {
    counts: {
      pages: (n) => `${n} ${n === 1 ? 'Seite' : 'Seiten'}`,
      fields: (n) => `${n} ${n === 1 ? 'Feld' : 'Felder'}`,
    },
    fieldTypes: {
      text: 'Text',
      multiline: 'Absatz',
      checkbox: 'Kontrollkästchen',
      radio: 'Optionsfeld',
      dropdown: 'Dropdown',
      date: 'Datum',
      signature: 'Unterschrift',
    },
    fieldTitles: {
      text: 'Textfeld',
      multiline: 'Absatzfeld',
      checkbox: 'Kontrollkästchen',
      radio: 'Optionsfeld',
      dropdown: 'Dropdown-Feld',
      date: 'Datumsfeld',
      signature: 'Unterschriftsfeld',
    },
    layoutTypes: { header: 'Überschrift', text: 'Text', line: 'Linie', rectangle: 'Rahmen', image: 'Bild' },
    palette: {
      fields: 'Felder',
      layout: 'Layout',
      add: (label) => `${label} hinzufügen`,
      hint: 'Ziehen Sie ein Feld auf die Seite oder klicken Sie darauf, um es unter dem letzten Feld einzufügen.',
    },
    editor: {
      savedInBrowser: 'in diesem Browser gespeichert',
      resumeTitle: 'Dort weitermachen, wo Sie aufgehört haben',
      resume: 'Bearbeitung fortsetzen',
      startOver: 'Neu beginnen',
      startOverConfirm: 'Neu beginnen? Das löscht das aktuelle Dokument aus diesem Browser.',
      dropAria: 'PDF hier ablegen oder klicken, um eine Datei auszuwählen',
      reading: 'Ihr PDF wird gelesen…',
      dropTitle: 'PDF ablegen, um es ausfüllbar zu machen',
      dropSub: 'Bis zu 10 MB · 50 Seiten · vorhandene Felder bleiben erhalten',
      choose: 'PDF auswählen',
      blankTitle: 'Mit einer leeren Seite beginnen',
      blankSub: 'Gestalten Sie Überschriften, Text und Felder selbst.',
      letterDims: '8,5 × 11 Zoll',
      a4Dims: '210 × 297 mm',
      portrait: 'Hochformat',
      landscape: 'Querformat',
      openBlank: 'Leeren Editor öffnen',
      brand: 'Ausfüllbares PDF erstellen',
      untitled: 'ohne Titel',
      undo: 'Rückgängig (⌘Z)',
      redo: 'Wiederholen (⇧⌘Z)',
      zoomOut: 'Verkleinern',
      zoomIn: 'Vergrößern',
      edit: 'Bearbeiten',
      testFill: 'Test-Ausfüllen',
      download: 'Herunterladen',
      bookmark: 'Lesezeichen für dieses Tool setzen',
      close: 'Editor schließen (Ihre Arbeit ist gespeichert)',
      testBannerTitle: 'Test-Modus.',
      testBannerText:
        'So sieht das PDF für Empfänger aus. Tippen Sie in die Felder, um Größen und Tabulatorreihenfolge zu prüfen. Nichts, was Sie hier eingeben, wird im Download gespeichert.',
      pages: 'Seiten',
      addPage: 'Seite hinzufügen',
      removePage: (n) => `Seite ${n} entfernen`,
      pageLabel: (n, total) => `Seite ${n} von ${total}`,
      generating: 'Ihr PDF wird erstellt…',
      previewTitle: 'Vorschau zum Test-Ausfüllen',
      tipsTitle: 'Nichts ausgewählt',
      tipsIntro: 'Klicken Sie auf ein Feld auf der Seite, um Name, Optionen und Aussehen zu bearbeiten.',
      tipsDrag: 'Ziehen Sie Elemente aus der Palette oder klicken Sie darauf, um sie zu platzieren.',
      tipsRadios: 'Optionsfelder mit demselben Feldnamen bilden eine Gruppe.',
      tipsSwitchBefore: 'Wechseln Sie zu ',
      tipsSwitchAfter: ', um das Formular vor dem Herunterladen auszuprobieren.',
      foundFields: (n) => `${n} vorhandene Felder in diesem PDF gefunden.`,
      bookmarkHint: (key) => `Drücken Sie ${key} + D, um ein Lesezeichen für dieses Tool zu setzen.`,
      previewFailed: 'Die Vorschau konnte nicht erstellt werden. Bitte versuchen Sie es erneut.',
      downloadedFlat: 'Eine reduzierte Kopie wurde heruntergeladen.',
      downloadedFillable: 'Ihr ausfüllbares PDF wurde heruntergeladen.',
      downloadFailed: 'Der Download ist fehlgeschlagen. Bitte versuchen Sie es erneut.',
    },
    props: {
      page: (n, w, h) => `Seite ${n} · ${w} × ${h} pt`,
      duplicate: 'Duplizieren (⌘D)',
      delete: 'Löschen',
      fieldType: 'Feldtyp',
      fieldName: 'Feldname',
      nameClash: (name) => `Ein anderes Feld verwendet diesen Namen. Es wird als ${name}_2 exportiert.`,
      nameHelp: 'Wird Tools angezeigt, die das PDF lesen. Der Name muss eindeutig sein.',
      optionValue: 'Wert dieser Option',
      optionHelp: 'Optionsfelder mit demselben Feldnamen bilden eine Gruppe.',
      options: 'Optionen (eine pro Zeile)',
      tooltip: 'Kurzinfo',
      tooltipDate: 'TT.MM.JJJJ',
      tooltipText: 'Wird beim Darüberfahren angezeigt',
      defaultValue: 'Standardwert',
      none: 'Keiner',
      required: 'Pflichtfeld',
      checkedByDefault: 'Standardmäßig aktiviert',
      allowCustom: 'Eigenen Text erlauben',
      readOnly: 'Schreibgeschützt',
      fontSize: 'Schriftgröße',
      maxLength: 'Maximale Länge',
      comb: 'Kammfelder (ein Zeichen pro Kästchen)',
      align: 'Ausrichtung',
      alignLeft: 'Links',
      alignCenter: 'Zentriert',
      alignRight: 'Rechts',
      border: 'Rahmen',
      textColour: 'Textfarbe',
      whiteFill: 'Weißer Hintergrund hinter dem Feld',
      text: 'Text',
      colour: 'Farbe',
      bold: 'Fett',
      borderColour: 'Rahmenfarbe',
      thickness: 'Stärke',
      position: 'Position und Größe (pt)',
      geoX: 'X',
      geoY: 'Y',
      geoW: 'B',
      geoH: 'H',
      shortcutsTitle: 'Tastenkürzel',
      shortcuts: '⌘D duplizieren · ⌫ löschen · Pfeiltasten verschieben · ⌘Z rückgängig',
    },
    download: {
      title: 'Passt alles? Wählen Sie, wie es weitergeht.',
      sub: (fields) => `${fields} · lässt sich in Acrobat, Vorschau, Chrome und Firefox ausfüllen.`,
      cardTitle: 'PDF herunterladen',
      cardSub: 'Kostenlos. Ohne Konto.',
      fillable: 'Ausfüllbares PDF',
      flattened: 'Reduzierte Kopie',
      preparing: 'Wird vorbereitet…',
      downloadingFlat: 'Ihre reduzierte Kopie wird heruntergeladen.',
      downloadingFillable: 'Ihr ausfüllbares PDF wird heruntergeladen.',
      shareNote: 'Kennen Sie jemanden, der noch nicht ausfüllbare PDFs verschickt? Teilen Sie dieses kostenlose Tool.',
      nextText:
        'Sollen Personen das online ausfüllen und die Antworten an einem Ort erhalten? Machen Sie daraus ein Online-Formular.',
      nextButton: 'In ein Online-Formular umwandeln',
      copied: 'Link kopiert',
      copyLink: 'Link kopieren',
      share: 'Teilen…',
      email: 'E-Mail',
      recommended: 'Empfohlen',
      fillLinkTitle: 'Stattdessen einen Link zum Ausfüllen erstellen',
      fillLinkSub: 'Senden Sie einen Link statt einer Datei.',
      fillLinkCopy:
        'Jeder füllt es auf einem beliebigen Gerät aus, alle Antworten landen an einem Ort, und Sie müssen keinen Anhängen mehr hinterherlaufen.',
      fillLinkBold: 'Kostenlos und unbegrenzt.',
      businessBefore: 'Soll dieses PDF für jede Antwort automatisch ausgefüllt werden? Das bietet Formester Business, ',
      businessPrice: '49 $/Monat',
      businessAfter: '.',
      createFillLink: 'Link zum Ausfüllen erstellen',
      signaturesTitle: 'Unterschriften anfordern',
      signaturesSub: 'Rechtsverbindlich, mit Prüfpfad.',
      privacy: 'In diesem Browser gespeichert. Es wurde nichts hochgeladen.',
      shareText:
        'Kostenloses Tool für ausfüllbare PDFs: Fügen Sie jedem PDF in Ihrem Browser echte Formularfelder hinzu. Ohne Anmeldung, ohne Wasserzeichen.',
      emailSubject: 'Ein kostenloses Tool für ausfüllbare PDFs',
      nativeTitle: 'Kostenloses Tool für ausfüllbare PDFs',
      copyPrompt: 'Diesen Link kopieren',
    },
  },

  testimonialWall: {
    aggregateLabel: 'Gesamtbewertungen',
    reviews: (n) => `${n} ${n === 1 ? 'Bewertung' : 'Bewertungen'}`,
    outOf5: (rating) => `${rating} von 5`,
    showLess: 'Weniger anzeigen',
    readMore: 'Mehr lesen',
    verified: 'Verifiziert',
  },

  comparisonTable: {
    alternative: 'Alternative',
    negative: 'no|none|not included|n/a|—|-|nein|keine|keiner|nicht enthalten',
  },

  mostUsedFeatures: {
    tagline: 'Begeistern Sie Nutzer. Gewinnen Sie mehr Leads. Bauen Sie Ihre Marke aus.',
  },

  simpleSteps: {
    imageAlt: 'Schrittabbildung',
  },

  usecases: {
    description: 'So kann Formester Ihr Unternehmen unterstützen.',
    previousSlide: 'Vorherige Folie',
    nextSlide: 'Nächste Folie',
    previousAlt: 'Zurück',
    nextAlt: 'Weiter',
  },

  heroTabs: {
    learnMore: 'Mehr erfahren',
    tickAlt: 'Häkchen',
    iconAlt: (label) => `Symbol für ${label}`,
    screenshotAlt: (label) => `Screenshot: ${label}`,
  },

  threeSteps: {
    heading: 'So erstellen Sie ein Online-Formular mit Formester in 3 einfachen Schritten',
    subheading:
      'Sie müssen nicht mehr lernen, HTML-Formulare von Grund auf zu programmieren. Mit Formester konzentrieren Sie sich auf die Fragen, die Sie stellen möchten, und erstellen ganz einfach kostenlose Online-Formulare. Steigern Sie Ihre Antwortquote mit unserem benutzerfreundlichen Formular-Generator!',
    step: (n) => `Schritt ${n}`,
    step1Title: 'Eigenes Formular erstellen',
    step1Description:
      'Öffnen Sie den Online-Formular-Generator von Formester. Entscheiden Sie, ob Sie mit einer leeren Seite starten oder eine der fertigen Vorlagen verwenden. Kombinieren Sie Blöcke zu einer Umfrage, einem Quiz, einem Anmeldeformular, einem Online-Bestellformular oder jedem anderen individuellen Webformular. Fügen Sie Standardfelder wie Name, E-Mail, Telefon, Datum, Texteingabe oder Datei-Upload hinzu, indem Sie die Blöcke einfach in Ihr Formular ziehen. Erstellen Sie Multiple-Choice-Fragen, Dropdown-Listen, Bewertungen und Skalen, alles mit wenigen Klicks. Sobald Ihre Fragen stehen, öffnen Sie den Formular-Designer. Wählen Sie ein integriertes Design, das Ihnen gefällt. Passen Sie Farben, Schriften und Buttons an, bis das Formular Ihre Marke wirklich widerspiegelt. Das war es schon, Ihr Formular ist fertig.',
    step1Alt: 'Formular einfach mit dem Formester-Formular-Generator erstellen',
    step2Title: 'Veröffentlichen und teilen',
    step2Description:
      'Aktivieren Sie das Formular im Bereich „Veröffentlichen“, damit andere es ansehen und ausfüllen können. Jetzt können alle auf Ihr Online-Formular zugreifen: Fügen Sie den Link zur Formularseite zu einem Button auf Ihrer Website hinzu. Oder teilen Sie einen direkten Link zu Ihrem Formular in sozialen Netzwerken. Wenn Sie ein Formular für Ihre Website brauchen, nutzen Sie den Einbettungscode, den der Website-Formular-Generator von Formester automatisch erstellt. Kopieren Sie ihn einfach auf die gewünschte Seite, HTML-Kenntnisse sind nicht nötig. Egal für welche Art des Teilens Sie sich entscheiden, Sie müssen keine zusätzlichen Server-Integrationen einrichten. Alles wird über die Software von Formester verarbeitet.',
    step2Alt: 'Formular teilen',
    step3Title: 'Antworten sammeln und auswerten',
    step3Description:
      'Sie müssen nicht ständig Ihr Dashboard auf neue Antworten prüfen, denn bei neuen Einreichungen erhalten Sie E-Mail-Benachrichtigungen. Lehnen Sie sich zurück und lernen Sie Ihre Kunden einzeln kennen. Exportieren Sie die Ergebnisse als Excel-Dokumente oder Google Sheets, um sie in Ruhe auszuwerten. Oder sehen Sie sich wichtige Kennzahlen und Antwortdaten in übersichtlichen Grafiken in der Weboberfläche von Formester an. Mit diesen Daten planen Sie die nächsten Schritte für Ihr Projekt oder Ihr Unternehmen.',
    step3Alt: 'Dritte Folie',
  },

  featureHero: {
    headingStart: 'Entfalten Sie das',
    headingHighlight: 'Potenzial',
    headingEnd: 'Ihrer Formulare mit Formester',
    subheading:
      'Erleben Sie die perfekte Mischung aus Einfachheit und Vielseitigkeit und erstellen Sie mühelos ansprechende, effiziente Formulare.',
    button: 'Formular kostenlos erstellen',
    noCard: 'Keine Kreditkarte erforderlich',
    unlimited: 'Unbegrenzte Formulare',
    imageAlt: 'Hero-Bild der Funktionen',
  },

  featureContainer: {
    viewMore: 'Mehr anzeigen',
  },
}
