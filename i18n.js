/* eslint-disable */
/* Synced from HireMe-Frontend src/i18n/locales/{en,de,pl}/home.ts and common.ts,
   including the shared home.mobile.* keys. */
window.HIREME_I18N = {
  en: {
    home: {
      hero: {
        titleLine1: "Fight fire",
        titleAccent: "with fire.",
        subtitle:
          "Employers use software to filter you out. HireMe! writes a CV for each job, keeps track of where you applied and collects the replies.",
        selfHosted: "It's open source, and you run it on your own server.",
        openDashboard: "Open dashboard",
        getStarted: "Get started",
      },
      mobile: {
        openApp: "Open mobile app",
        title: "HireMe! in your pocket",
        description:
          "HireMe! Mobile is a dedicated app for iOS and Android, built as an installable Progressive Web App. It connects to your own HireMe! server and puts job capture, CVs and your mailbox on your phone.",
        installHint:
          "No app store needed: open the app in Safari or Chrome and add it to your Home Screen. On first launch, enter your server URL (for example https://hireme.anims.club or your own instance).",
        viewSource: "View mobile source on GitHub",
        highlights: {
          quickCapture: {
            term: "Quick Capture on the go",
            text: "Add a job from a link, screenshot, photo or PDF, or share it straight from LinkedIn or Indeed on Android.",
          },
          parity: {
            term: "The full workflow",
            text: "CV tracker, tailored CVs with PDF share, Space mailbox, profile editor and AI chat are all there.",
          },
          install: {
            term: "No app store",
            text: "Installable PWA with an offline app shell and English, German and Polish UI.",
          },
        },
      },
      steps: {
        profile: {
          title: "Set up your profile once",
          paragraph1:
            "Import a CV you already have (PDF, TXT, Markdown, HTML or ZIP), then edit it by chatting with the AI. If a rewrite is worse, undo it.",
          paragraph2:
            "Each candidate gets their own Space with its own forwarding address. Forward employer emails there and they're linked to the matching application.",
          imageAlt: "A candidate Space with the AI profile editor and mailbox",
        },
        job: {
          title: "Paste in the job",
          paragraph1:
            "Give it a link, a screenshot from your clipboard or a file. HireMe! reads the listing and fills in the application for you.",
          paragraph2:
            "Status, salary and recruiter contact stay together, from draft through applied and interviewing to offer.",
          imageAlt: "The CV tracker and job listing importer",
        },
        cv: {
          title: "Get a CV written for that employer",
          paragraph1:
            "A larger model plans what to emphasise and how the page should look. A faster one builds it. You can also use only the fast one while you iterate.",
          paragraph2:
            "You get an A4 PDF that applicant tracking systems can read, based on your real experience. Every version is kept.",
          imageAlt: "The two-model CV generation pipeline",
        },
      },
      details: {
        title: "Running it yourself",
        ai: {
          term: "Your choice of AI",
          text: "OpenAI-compatible APIs (OpenAI, OpenRouter, Ollama, LiteLLM), OpenCode Go in both OpenAI and Anthropic formats, or Antigravity's local agy CLI.",
        },
        agentic: {
          term: "Agentic tools",
          text: "OpenCode Go models can page through PDFs, search ZIPs, fetch job links and check their own JSON and CV HTML over several turns.",
        },
        sharedSpaces: {
          term: "Shared Spaces",
          text: "Owners and Mods can share a Space. Administration (all Spaces, users, Hangfire and app settings) is for Ops only.",
        },
        backgroundJobs: {
          term: "Background jobs",
          text: "Hangfire, backed by PostgreSQL, runs CV generation and inbox sync. Ops can inspect it in the built-in dashboard.",
        },
        security: {
          term: "Security",
          text: "API keys and mail credentials never leave the backend. Argon2 hashing, RSA-signed tokens, user bans and optional Turnstile.",
        },
        browserSettings: {
          term: "Settings in the browser",
          text: "Discover and test models, switch between them, set upload limits and turn profile chat on or off.",
        },
      },
      source: {
        title: "Source code",
        description:
          "Managed by <orgLink>HireMeOrganisation</orgLink>. All three repositories are public on GitHub with setup guides, mail routing config and AI provider docs.",
        frontend: {
          text: "The web app you're looking at.",
          stack:
            "React 19 · TypeScript · Vite · Material UI 9 · Zustand · OpenAPI-TS",
        },
        backend: {
          text: "The API and background workers.",
          stack: ".NET 10 · PostgreSQL · Hangfire · Playwright · MailKit",
        },
        mobile: {
          text: "The dedicated iOS and Android app.",
          stack:
            "React 19 · TypeScript · Vite · Material UI 9 · vite-plugin-pwa",
        },
      },
      license: {
        title: "License",
        description:
          "HireMe! is free software. You can run, inspect and improve it. If you offer a modified version to others over a network, you must publish your changes under the same license.",
        name: "GNU Affero General Public License v3.0",
        summary:
          "The full license text is in the LICENSE file in all three repositories.",
        copyright: "Copyright © {{year}} HireMeOrganisation",
        read: "Read the license",
        viewFile: "View LICENSE",
      },
      footer: "© {{year}} HireMeOrganisation — Job hunting on your own terms.",
      backToTop: "Back to top ↑",
    },
    ui: {
      changeLanguage: "Change language",
      languageMenu: "Language",
      toggleTheme: "Toggle color theme",
      skipToContent: "Skip to content",
    },
  },
  de: {
    home: {
      hero: {
        titleLine1: "Mit Feuer",
        titleAccent: "gegen Feuer.",
        subtitle:
          "Arbeitgeber filtern dich mit Software aus. HireMe! schreibt für jede Stelle einen Lebenslauf, behält den Überblick über deine Bewerbungen und sammelt die Antworten.",
        selfHosted:
          "Open Source – und du betreibst es auf deinem eigenen Server.",
        openDashboard: "Dashboard öffnen",
        getStarted: "Loslegen",
      },
      mobile: {
        openApp: "Mobile-App öffnen",
        title: "HireMe! für die Hosentasche",
        description:
          "HireMe! Mobile ist eine eigene App für iOS und Android, gebaut als installierbare Progressive Web App. Sie verbindet sich mit deinem eigenen HireMe!-Server und bringt Stellenerfassung, Lebensläufe und dein Postfach aufs Handy.",
        installHint:
          "Kein App Store nötig: Öffne die App in Safari oder Chrome und füge sie zum Home-Bildschirm hinzu. Beim ersten Start gibst du deine Server-URL ein (zum Beispiel https://hireme.anims.club oder deine eigene Instanz).",
        viewSource: "Quellcode auf GitHub ansehen",
        highlights: {
          quickCapture: {
            term: "Quick Capture unterwegs",
            text: "Erfasse eine Stelle per Link, Screenshot, Foto oder PDF oder teile sie auf Android direkt aus LinkedIn oder Indeed.",
          },
          parity: {
            term: "Der komplette Workflow",
            text: "Bewerbungs-Tracker, maßgeschneiderte Lebensläufe mit PDF-Teilen, Space-Postfach, Profil-Editor und KI-Chat sind alle dabei.",
          },
          install: {
            term: "Kein App Store",
            text: "Installierbare PWA mit Offline-App-Shell und Oberfläche auf Englisch, Deutsch und Polnisch.",
          },
        },
      },
      steps: {
        profile: {
          title: "Profil einmal einrichten",
          paragraph1:
            "Importiere einen vorhandenen Lebenslauf (PDF, TXT, Markdown, HTML oder ZIP) und bearbeite ihn im Chat mit der KI. Wenn eine Überarbeitung schlechter ist, mach sie rückgängig.",
          paragraph2:
            "Jede Person bekommt einen eigenen Space mit eigener Weiterleitungsadresse. Leite Arbeitgeber-E-Mails dorthin und sie werden mit der passenden Bewerbung verknüpft.",
          imageAlt: "Ein Kandidaten-Space mit KI-Profil-Editor und Postfach",
        },
        job: {
          title: "Stelle einfügen",
          paragraph1:
            "Gib einen Link, einen Screenshot aus der Zwischenablage oder eine Datei an. HireMe! liest die Anzeige und füllt die Bewerbung für dich aus.",
          paragraph2:
            "Status, Gehalt und Ansprechpartner bleiben zusammen – vom Entwurf über Bewerbung und Gespräche bis zum Angebot.",
          imageAlt: "Der Bewerbungs-Tracker und der Stellenanzeigen-Import",
        },
        cv: {
          title: "Einen passenden Lebenslauf für diesen Arbeitgeber erstellen",
          paragraph1:
            "Ein größeres Modell plant, was betont wird und wie die Seite aussehen soll. Ein schnelleres setzt es um. Beim Feintuning kannst du auch nur das schnelle verwenden.",
          paragraph2:
            "Du erhältst ein A4-PDF, das Bewerbermanagement-Systeme lesen können, basierend auf deiner echten Erfahrung. Jede Version wird aufbewahrt.",
          imageAlt: "Die zweistufige Lebenslauf-Pipeline",
        },
      },
      details: {
        title: "Selbst betreiben",
        ai: {
          term: "Freie Wahl bei der KI",
          text: "OpenAI-kompatible APIs (OpenAI, OpenRouter, Ollama, LiteLLM), OpenCode Go im OpenAI- und Anthropic-Format oder die lokale agy-CLI von Antigravity.",
        },
        agentic: {
          term: "Agentische Tools",
          text: "OpenCode-Go-Modelle können über mehrere Runden PDFs durchblättern, ZIPs durchsuchen, Stellenlinks abrufen und ihr eigenes JSON und CV-HTML prüfen.",
        },
        sharedSpaces: {
          term: "Geteilte Spaces",
          text: "Inhaber und Mods können einen Space teilen. Administration (alle Spaces, Benutzer, Hangfire und App-Einstellungen) ist nur für Ops.",
        },
        backgroundJobs: {
          term: "Hintergrundaufgaben",
          text: "Hangfire mit PostgreSQL führt die Lebenslauf-Erstellung und die Postfach-Synchronisierung aus. Ops können es im integrierten Dashboard einsehen.",
        },
        security: {
          term: "Sicherheit",
          text: "API-Schlüssel und Mail-Zugangsdaten verlassen nie das Backend. Argon2-Hashing, RSA-signierte Tokens, Benutzersperren und optionales Turnstile.",
        },
        browserSettings: {
          term: "Einstellungen im Browser",
          text: "Modelle entdecken und testen, wechseln, Upload-Limits festlegen und den Profil-Chat ein- oder ausschalten.",
        },
      },
      source: {
        title: "Quellcode",
        description:
          "Verwaltet von <orgLink>HireMeOrganisation</orgLink>. Alle drei Repositories sind öffentlich auf GitHub – mit Einrichtungsanleitungen, Mail-Routing-Konfiguration und KI-Provider-Dokumentation.",
        frontend: {
          text: "Die Web-App, die du gerade siehst.",
          stack:
            "React 19 · TypeScript · Vite · Material UI 9 · Zustand · OpenAPI-TS",
        },
        backend: {
          text: "Die API und die Hintergrund-Worker.",
          stack: ".NET 10 · PostgreSQL · Hangfire · Playwright · MailKit",
        },
        mobile: {
          text: "Die eigene App für iOS und Android.",
          stack:
            "React 19 · TypeScript · Vite · Material UI 9 · vite-plugin-pwa",
        },
      },
      license: {
        title: "Lizenz",
        description:
          "HireMe! ist freie Software. Du kannst sie betreiben, einsehen und verbessern. Wenn du eine veränderte Version anderen über ein Netzwerk anbietest, musst du deine Änderungen unter derselben Lizenz veröffentlichen.",
        name: "GNU Affero General Public License v3.0",
        summary:
          "Der vollständige Lizenztext steht in der Datei LICENSE in allen drei Repositories.",
        copyright: "Copyright © {{year}} HireMeOrganisation",
        read: "Lizenz lesen",
        viewFile: "LICENSE ansehen",
      },
      footer:
        "© {{year}} HireMeOrganisation — Jobsuche zu deinen eigenen Bedingungen.",
      backToTop: "Nach oben ↑",
    },
    ui: {
      changeLanguage: "Sprache ändern",
      languageMenu: "Sprache",
      toggleTheme: "Farbschema wechseln",
      skipToContent: "Zum Inhalt springen",
    },
  },
  pl: {
    home: {
      hero: {
        titleLine1: "Zwalczaj ogień",
        titleAccent: "ogniem.",
        subtitle:
          "Pracodawcy odsiewają cię za pomocą oprogramowania. HireMe! pisze CV pod każdą ofertę, śledzi twoje aplikacje i zbiera odpowiedzi.",
        selfHosted:
          "To open source — uruchamiasz aplikację na własnym serwerze.",
        openDashboard: "Otwórz panel",
        getStarted: "Zacznij",
      },
      mobile: {
        openApp: "Otwórz aplikację mobilną",
        title: "HireMe! w twojej kieszeni",
        description:
          "HireMe! Mobile to dedykowana aplikacja na iOS i Androida zbudowana jako instalowalna Progressive Web App. Łączy się z twoim własnym serwerem HireMe! i przenosi na telefon szybkie dodawanie ofert, CV oraz skrzynkę.",
        installHint:
          "Bez sklepu z aplikacjami: otwórz aplikację w Safari lub Chrome i dodaj ją do ekranu głównego. Przy pierwszym uruchomieniu podaj adres serwera (na przykład https://hireme.anims.club lub własnej instancji).",
        viewSource: "Zobacz kod źródłowy na GitHubie",
        highlights: {
          quickCapture: {
            term: "Quick Capture w drodze",
            text: "Dodaj ofertę z linku, zrzutu ekranu, zdjęcia lub PDF-a albo udostępnij ją bezpośrednio z LinkedIn lub Indeed na Androidzie.",
          },
          parity: {
            term: "Pełny zakres funkcji",
            text: "Tracker aplikacji, dopasowane CV z udostępnianiem PDF, skrzynka przestrzeni, edytor profilu i czat AI — wszystko jest na miejscu.",
          },
          install: {
            term: "Bez sklepu z aplikacjami",
            text: "Instalowalna PWA z powłoką offline i interfejsem po angielsku, niemiecku i polsku.",
          },
        },
      },
      steps: {
        profile: {
          title: "Skonfiguruj profil raz",
          paragraph1:
            "Zaimportuj istniejące CV (PDF, TXT, Markdown, HTML lub ZIP), a następnie edytuj je, rozmawiając z AI. Jeśli przepisana wersja jest gorsza, cofnij zmianę.",
          paragraph2:
            "Każdy kandydat ma własną przestrzeń z osobnym adresem przekierowania. Przekieruj tam e-maile od pracodawców, a zostaną powiązane z odpowiednią aplikacją.",
          imageAlt: "Przestrzeń kandydata z edytorem profilu AI i skrzynką",
        },
        job: {
          title: "Wklej ofertę",
          paragraph1:
            "Podaj link, zrzut ekranu ze schowka lub plik. HireMe! odczyta ogłoszenie i wypełni aplikację za ciebie.",
          paragraph2:
            "Status, wynagrodzenie i kontakt do rekrutera są w jednym miejscu — od szkicu, przez wysłane zgłoszenie i rozmowy, aż po ofertę.",
          imageAlt: "Tracker aplikacji i importer ogłoszeń",
        },
        cv: {
          title: "Otrzymaj CV napisane pod tego pracodawcę",
          paragraph1:
            "Większy model planuje, co podkreślić i jak ma wyglądać strona. Szybszy ją buduje. W trakcie dopracowywania możesz też używać wyłącznie tego szybszego.",
          paragraph2:
            "Otrzymujesz PDF A4, który systemy ATS potrafią odczytać, oparty na twoim rzeczywistym doświadczeniu. Każda wersja jest zachowywana.",
          imageAlt: "Dwuetapowy proces generowania CV",
        },
      },
      details: {
        title: "Uruchom u siebie",
        ai: {
          term: "Twój wybór AI",
          text: "API zgodne z OpenAI (OpenAI, OpenRouter, Ollama, LiteLLM), OpenCode Go w formatach OpenAI i Anthropic lub lokalne CLI agy od Antigravity.",
        },
        agentic: {
          term: "Narzędzia agentowe",
          text: "Modele OpenCode Go mogą przeglądać PDF-y, przeszukiwać archiwa ZIP, pobierać linki do ofert i sprawdzać własny JSON oraz HTML CV w kilku turach.",
        },
        sharedSpaces: {
          term: "Współdzielone przestrzenie",
          text: "Właściciele i moderatorzy mogą udostępnić przestrzeń. Administracja (wszystkie przestrzenie, użytkownicy, Hangfire i ustawienia aplikacji) jest tylko dla Ops.",
        },
        backgroundJobs: {
          term: "Zadania w tle",
          text: "Hangfire z PostgreSQL uruchamia generowanie CV i synchronizację skrzynki. Ops mogą je sprawdzić we wbudowanym panelu.",
        },
        security: {
          term: "Bezpieczeństwo",
          text: "Klucze API i dane poczty nigdy nie opuszczają backendu. Hashowanie Argon2, tokeny podpisane RSA, blokady użytkowników i opcjonalny Turnstile.",
        },
        browserSettings: {
          term: "Ustawienia w przeglądarce",
          text: "Wykrywaj i testuj modele, przełączaj się między nimi, ustaw limity przesyłania i włączaj lub wyłączaj czat profilu.",
        },
      },
      source: {
        title: "Kod źródłowy",
        description:
          "Projekt zarządzany przez <orgLink>HireMeOrganisation</orgLink>. Wszystkie trzy repozytoria są publiczne na GitHubie — zawierają instrukcję wdrożenia, konfigurację poczty i dokumentację dostawców AI.",
        frontend: {
          text: "Aplikacja webowa, którą właśnie widzisz.",
          stack:
            "React 19 · TypeScript · Vite · Material UI 9 · Zustand · OpenAPI-TS",
        },
        backend: {
          text: "API i procesy w tle.",
          stack: ".NET 10 · PostgreSQL · Hangfire · Playwright · MailKit",
        },
        mobile: {
          text: "Dedykowana aplikacja na iOS i Androida.",
          stack:
            "React 19 · TypeScript · Vite · Material UI 9 · vite-plugin-pwa",
        },
      },
      license: {
        title: "Licencja",
        description:
          "HireMe! jest wolnym oprogramowaniem. Możesz je uruchamiać, analizować i ulepszać. Jeśli udostępniasz zmodyfikowaną wersję innym przez sieć, musisz opublikować swoje zmiany na tej samej licencji.",
        name: "GNU Affero General Public License v3.0",
        summary:
          "Pełny tekst licencji znajduje się w pliku LICENSE we wszystkich trzech repozytoriach.",
        copyright: "Copyright © {{year}} HireMeOrganisation",
        read: "Przeczytaj licencję",
        viewFile: "Zobacz LICENSE",
      },
      footer:
        "© {{year}} HireMeOrganisation — Szukanie pracy na własnych zasadach.",
      backToTop: "Do góry ↑",
    },
    ui: {
      changeLanguage: "Zmień język",
      languageMenu: "Język",
      toggleTheme: "Przełącz motyw kolorystyczny",
      skipToContent: "Przejdź do treści",
    },
  },
};
