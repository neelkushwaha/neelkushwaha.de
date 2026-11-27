/* ============================================================
   ALL CONTENT LIVES HERE. Edit this file to update the site.
   Every text has a German (de) and English (en) version.
   ============================================================ */

window.SITE = {
  // ---- Personal links: fill in your own ----
  email: "neelkushwaha3@gmail.com",
  linkedin: "https://www.linkedin.com/in/DEIN-PROFIL",   // TODO: replace with your LinkedIn URL
  cv: "assets/cv.pdf",                                     // TODO: put your final CV PDF here

  ui: {
    de: {
      skip: "Zum Inhalt springen",
      "nav.work": "Projekte", "nav.experience": "Erfahrung", "nav.skills": "Kompetenzen",
      "nav.about": "Über mich", "nav.contact": "Kontakt",
      "hero.eyebrow": "PMP® · Projekt- & Produktmanagement",
      "hero.title": "Projekte steuern –<br><em>in IT und Maschinenbau.</em>",
      "hero.lead": "Ich bin Projektmanager mit über 6 Jahren Erfahrung in IT/Software und Maschinenbau/Automotive. Ich verbinde ein technisches Fundament aus Maschinenbau und Wirtschaftsingenieurwesen mit PM-Methodik nach PMI – klassisch, agil und hybrid.",
      "hero.cta1": "Projekte ansehen", "hero.cta2": "Lebenslauf (PDF)",
      "meta.location": "Standort", "meta.role": "Aktuell", "meta.focus": "Fokus", "meta.languages": "Sprachen",
      "card.label": "PROFIL", "card.back": "ARBEITSWEISE", "card.role": "Projektmanager · PMP®",
      "card.hint": "Tippen zum Umdrehen ↻",
      "sec.work": "Ausgewählte Projekte", "sec.record": "In Zahlen", "sec.experience": "Berufserfahrung",
      "sec.education": "Ausbildung", "sec.certs": "Zertifizierungen", "sec.skills": "Kompetenzen", "sec.about": "Über mich",
      "skills.all": "Alle", "skills.used": "Eingesetzt bei", "skills.pick": "Wähle eine Kompetenz, um zu sehen, wo ich sie eingesetzt habe.",
      "about.languages": "Sprachen",
      "contact.title": "Lassen Sie uns <em>sprechen.</em>",
      "contact.lead": "Offen für Positionen im Projekt- und Produktmanagement – in IT, Maschinenbau und Automotive.",
      "contact.email": "E-Mail schreiben", "contact.linkedin": "LinkedIn", "contact.cv": "Lebenslauf",
      "footer.privacy": "Datenschutz", "footer.imprint": "Impressum",
      "status.done": "Abgeschlossen", "badge.current": "Aktuell"
    },
    en: {
      skip: "Skip to content",
      "nav.work": "Work", "nav.experience": "Experience", "nav.skills": "Skills",
      "nav.about": "About", "nav.contact": "Get in touch",
      "hero.eyebrow": "PMP® · Project & Product Management",
      "hero.title": "Running projects –<br><em>in IT and engineering.</em>",
      "hero.lead": "I'm a project manager with 6+ years of experience across IT/software and mechanical engineering/automotive. I combine a technical foundation in mechanical and industrial engineering with PMI project methodology – predictive, agile and hybrid.",
      "hero.cta1": "See the work", "hero.cta2": "Download CV",
      "meta.location": "Location", "meta.role": "Currently", "meta.focus": "Focus", "meta.languages": "Languages",
      "card.label": "PROFILE", "card.back": "HOW I WORK", "card.role": "Project Manager · PMP®",
      "card.hint": "Tap to flip ↻",
      "sec.work": "Selected work", "sec.record": "Track record", "sec.experience": "Experience",
      "sec.education": "Education", "sec.certs": "Certifications", "sec.skills": "Skills", "sec.about": "About",
      "skills.all": "All", "skills.used": "Used at", "skills.pick": "Pick a skill to see where I've used it.",
      "about.languages": "Languages",
      "contact.title": "Let's <em>talk.</em>",
      "contact.lead": "Open to project and product management roles – in IT, mechanical engineering and automotive.",
      "contact.email": "Send an email", "contact.linkedin": "LinkedIn", "contact.cv": "CV",
      "footer.privacy": "Privacy", "footer.imprint": "Legal notice",
      "status.done": "Completed", "badge.current": "Current"
    }
  },

  meta: {
    de: [["Standort", "Koblenz, Deutschland"], ["Aktuell", "Projektmanager, ZF Friedrichshafen AG"], ["Fokus", "Projekt-, Produkt- & Change-Management"], ["Sprachen", "Deutsch B2 · Englisch C1 · Hindi"]],
    en: [["Location", "Koblenz, Germany"], ["Currently", "Project Manager, ZF Friedrichshafen AG"], ["Focus", "Project, product & change management"], ["Languages", "German B2 · English C1 · Hindi"]]
  },

  cardHighlights: {
    de: ["6+ Jahre Projekt- & Produktmanagement", "IT/Software und Maschinenbau/Automotive", "M.Sc. Wirtschaftsingenieurwesen, TU Berlin"],
    en: ["6+ years of project & product management", "IT/software and engineering/automotive", "M.Sc. Industrial Engineering, TU Berlin"]
  },

  cardStack: {
    de: ["Klassisch, agil & hybrid", "Scrum (PSM)", "Risiko- & Kostensteuerung", "Change Management (ADKAR)", "KPI-Reporting", "Jira · SAP S/4HANA · MS Office"],
    en: ["Predictive, agile & hybrid", "Scrum (PSM)", "Risk & cost control", "Change management (ADKAR)", "KPI reporting", "Jira · SAP S/4HANA · MS Office"]
  },

  ticker: ["PMP®", "Scrum", "Stakeholder-Management", "Risikomanagement", "Change Management", "ADKAR", "Roadmapping", "Backlog-Priorisierung", "MVP", "KPI-Dashboards", "Lieferantenmanagement", "SAP S/4HANA", "Jira", "Post-Merger-Integration"],

  projects: [
    {
      tag: { de: "Change · Automotive", en: "Change · Automotive" },
      title: { de: "Post-Merger-Integration WABCO–ZF", en: "WABCO–ZF post-merger integration" },
      text: {
        de: "Change-Management über 6 Abteilungen mit ADKAR und Lewin; 450 betroffene Mitarbeitende durch die Integration begleitet.",
        en: "Change management across 6 departments using ADKAR and Lewin; supported 450 affected employees through the integration."
      },
      chips: ["ADKAR", "Lewin", "Stakeholder"]
    },
    {
      tag: { de: "Produkt · FinTech", en: "Product · FinTech" },
      title: { de: "Banking-MVP für Axis Bank", en: "Banking MVP for Axis Bank" },
      text: {
        de: "Agile Entwicklung über 18 Sprints mit einem 14-köpfigen Team; MVP in 4 Monaten termingerecht ausgeliefert.",
        en: "Agile delivery over 18 sprints with a 14-person team; MVP shipped on time in 4 months."
      },
      chips: ["Scrum", "Roadmap", "MVP"]
    },
    {
      tag: { de: "PMO · Governance", en: "PMO · Governance" },
      title: { de: "PM-Standards & KPI-Dashboards", en: "PM standards & KPI dashboards" },
      text: {
        de: "12 Projektvorlagen standardisiert und 4 KPI-Dashboards für Lenkungsausschüsse aufgebaut; Reporting-Aufwand um 35 % gesenkt.",
        en: "Standardised 12 project templates and built 4 KPI dashboards for steering committees; cut reporting effort by 35%."
      },
      chips: ["PMO", "KPI", "Reporting"]
    }
  ],

  stats: [
    { n: "6+", de: "Jahre Projekt- & Produktmanagement", en: "years in project & product management" },
    { n: "450", de: "Mitarbeitende im Change-Prozess begleitet", en: "employees supported through change" },
    { n: "24", de: "Projektrisiken früh erkannt & eskaliert", en: "project risks identified & escalated early" },
    { n: "35 %", de: "weniger Aufwand für Statusberichte", en: "less effort for status reporting" }
  ],

  // TODO: update the ZF Koblenz bullets once your final CV text is ready
  experience: [
    {
      dates: "07/2023 – heute", datesEn: "07/2023 – present", current: true,
      role: { de: "Projektmanager", en: "Project Manager" },
      org: "ZF Friedrichshafen AG · Koblenz",
      bullets: {
        de: ["Steuerung von IT- und Maschinenbauprojekten entlang Umfang, Zeit, Kosten und Risiko",
             "Ist-/Soll-Prozessanalysen und Ableitung von Handlungsempfehlungen mit Stakeholdern",
             "Planung und Umsetzung von Change-Maßnahmen inkl. Projektbeschaffung und Lieferantenmanagement"],
        en: ["Managing IT and engineering projects across scope, time, cost and risk",
             "As-is/to-be process analysis and recommendations together with stakeholders",
             "Planning and delivering change activities incl. project procurement and supplier management"]
      },
      chips: ["Projektmanagement", "Change", "SAP S/4HANA"]
    },
    {
      dates: "11/2021 – 03/2023", datesEn: "11/2021 – 03/2023",
      role: { de: "Praktikant Projektmanagement", en: "Project Management Intern" },
      org: "ZF Friedrichshafen AG · Hannover",
      bullets: {
        de: ["Change-Management über 6 Abteilungen in der Post-Merger-Integration WABCO–ZF, 450 betroffene Mitarbeitende",
             "12 PM-Vorlagen standardisiert, 4 KPI-Dashboards aufgebaut; Reporting-Aufwand −35 %",
             "8 Risiko-Workshops, 24 Risiken früh eskaliert; Terminverzug um 4 Wochen reduziert"],
        en: ["Change management across 6 departments in the WABCO–ZF post-merger integration, 450 employees affected",
             "Standardised 12 PM templates, built 4 KPI dashboards; reporting effort −35%",
             "Ran 8 risk workshops, escalated 24 risks early; cut schedule delay by 4 weeks"]
      },
      chips: ["ADKAR", "PMO", "Risk"]
    },
    {
      dates: "03/2019 – 09/2020", datesEn: "03/2019 – 09/2020",
      role: { de: "Junior-Projektmanager", en: "Junior Project Manager" },
      org: "Bhawani Industries · Mumbai",
      bullets: {
        de: ["Agile Entwicklung von Bank- und FinTech-Apps (Axis Bank, Dhani) über 18 Sprints, Team aus 14 Personen",
             "5 Prozessverbesserungen (u. a. einheitliche Definition of Done); Release-Fehlerquote −25 %",
             "MVP in 4 Monaten termingerecht an Axis Bank ausgeliefert"],
        en: ["Agile delivery of banking and FinTech apps (Axis Bank, Dhani) over 18 sprints, 14-person team",
             "5 process improvements (incl. a shared Definition of Done); release defect rate −25%",
             "Shipped the MVP to Axis Bank on time in 4 months"]
      },
      chips: ["Scrum", "Jira", "MVP"]
    },
    {
      dates: "06/2018 – 03/2019", datesEn: "06/2018 – 03/2019",
      role: { de: "Technischer Analyst", en: "Technical Analyst" },
      org: "eClerx · Mumbai",
      bullets: {
        de: ["Schnittstelle zwischen Product Owner und 10-köpfigem Entwicklungsteam; 6 BRDs erstellt",
             "35 Kundenfeedbacks analysiert, 12 Hypothesen validiert, 45 Backlog-Items abgeleitet",
             "8 Releases termingerecht ausgeliefert; 18 Wireframes und User Journeys für 3 Kunden"],
        en: ["Bridge between product owner and a 10-person dev team; wrote 6 BRDs",
             "Analysed 35 customer feedback items, validated 12 hypotheses, derived 45 backlog items",
             "Delivered 8 releases on time; 18 wireframes and user journeys for 3 clients"]
      },
      chips: ["Product", "BRD", "UX"]
    }
  ],

  education: [
    { dates: "09/2020 – 12/2022", title: { de: "M.Sc. Wirtschaftsingenieurwesen", en: "M.Sc. Industrial Engineering" }, org: "Technische Universität Berlin" },
    { dates: "04/2015 – 04/2018", title: { de: "Bachelor Maschinenbau", en: "Bachelor of Mechanical Engineering" }, org: "University of Mumbai" }
  ],

  // Add a "url" to each cert to show a "Verify" link (e.g. your Credly / PMI badge link)
  certs: [
    { name: "PMP®", full: "Project Management Professional", issuer: "PMI", url: "" },
    { name: "PSM", full: "Professional Scrum Master", issuer: "Scrum.org", url: "" },
    { name: "SAP S/4HANA", full: { de: "Integrierte Geschäftsprozesse, Produktionsplanung & Fertigung, SAP Activate", en: "Integrated business processes, production planning & manufacturing, SAP Activate" }, issuer: "SAP", url: "" }
  ],

  skillCats: [
    { id: "pm", de: "Projektmanagement", en: "Project management" },
    { id: "prod", de: "Produktmanagement", en: "Product management" },
    { id: "change", de: "Stakeholder & Change", en: "Stakeholder & change" },
    { id: "tools", de: "Tools", en: "Tools" }
  ],

  // "used" = where the skill was applied (shown in the detail panel)
  skills: [
    { cat: "pm", ab: "PM", name: { de: "PMP-Methodik", en: "PMP methodology" }, used: { de: "Grundlage aller Projekte bei ZF und Bhawani", en: "Basis for all projects at ZF and Bhawani" } },
    { cat: "pm", ab: "Hyb", name: { de: "Hybrides Vorgehen", en: "Hybrid delivery" }, used: { de: "Klassische Steuerung bei ZF, agile Lieferung im FinTech", en: "Predictive at ZF, agile delivery in FinTech" } },
    { cat: "pm", ab: "Ri", name: { de: "Risikomanagement", en: "Risk management" }, used: { de: "8 Risiko-Workshops, 24 Risiken früh eskaliert (ZF)", en: "8 risk workshops, 24 risks escalated early (ZF)" } },
    { cat: "pm", ab: "Scp", name: { de: "Umfangsmanagement", en: "Scope management" }, used: { de: "Projektsteuerung bei ZF Koblenz", en: "Project control at ZF Koblenz" } },
    { cat: "pm", ab: "Ko", name: { de: "Kosten & Termine", en: "Cost & schedule" }, used: { de: "Terminverzug um 4 Wochen reduziert (ZF)", en: "Cut schedule delay by 4 weeks (ZF)" } },
    { cat: "pm", ab: "Be", name: { de: "Projektbeschaffung", en: "Project procurement" }, used: { de: "Lieferantenmanagement bei ZF Koblenz", en: "Supplier management at ZF Koblenz" } },
    { cat: "pm", ab: "KPI", name: { de: "KPI-Reporting", en: "KPI reporting" }, used: { de: "4 Dashboards für Lenkungsausschüsse (ZF)", en: "4 steering-committee dashboards (ZF)" } },
    { cat: "pm", ab: "PMO", name: { de: "PMO-Standards", en: "PMO standards" }, used: { de: "12 Projektvorlagen standardisiert (ZF)", en: "Standardised 12 project templates (ZF)" } },

    { cat: "prod", ab: "Rm", name: { de: "Produkt-Roadmap", en: "Product roadmap" }, used: { de: "Roadmaps mit dem PO bei Bhawani und eClerx", en: "Roadmaps with the PO at Bhawani and eClerx" } },
    { cat: "prod", ab: "Bl", name: { de: "Backlog-Priorisierung", en: "Backlog prioritisation" }, used: { de: "45 Backlog-Items aus Kundenfeedback (eClerx)", en: "45 backlog items from customer feedback (eClerx)" } },
    { cat: "prod", ab: "Sc", name: { de: "Scrum", en: "Scrum" }, used: { de: "18 Sprints mit 14-köpfigem Team (Bhawani)", en: "18 sprints with a 14-person team (Bhawani)" } },
    { cat: "prod", ab: "MVP", name: { de: "MVP-Entwicklung", en: "MVP development" }, used: { de: "MVP in 4 Monaten an Axis Bank ausgeliefert", en: "MVP shipped to Axis Bank in 4 months" } },
    { cat: "prod", ab: "Hyp", name: { de: "Hypothesenvalidierung", en: "Hypothesis validation" }, used: { de: "12 Hypothesen mit dem UI/UX-Team validiert", en: "Validated 12 hypotheses with the UI/UX team" } },
    { cat: "prod", ab: "BRD", name: { de: "Anforderungsmanagement", en: "Requirements management" }, used: { de: "6 BRDs mit PO und Tech-Team (eClerx)", en: "6 BRDs with PO and tech team (eClerx)" } },
    { cat: "prod", ab: "UX", name: { de: "Wireframes & User Journeys", en: "Wireframes & user journeys" }, used: { de: "18 Wireframes für 3 Kunden (eClerx)", en: "18 wireframes for 3 clients (eClerx)" } },

    { cat: "change", ab: "St", name: { de: "Stakeholder-Management", en: "Stakeholder management" }, used: { de: "12 globale Stakeholder im Reporting (Bhawani), Lenkungsausschüsse (ZF)", en: "12 global stakeholders (Bhawani), steering committees (ZF)" } },
    { cat: "change", ab: "AD", name: { de: "ADKAR", en: "ADKAR" }, used: { de: "Post-Merger-Integration WABCO–ZF", en: "WABCO–ZF post-merger integration" } },
    { cat: "change", ab: "Lw", name: { de: "Lewin-Modell", en: "Lewin model" }, used: { de: "Post-Merger-Integration WABCO–ZF", en: "WABCO–ZF post-merger integration" } },
    { cat: "change", ab: "PMI", name: { de: "Post-Merger-Integration", en: "Post-merger integration" }, used: { de: "6 Abteilungen, 450 Mitarbeitende (ZF)", en: "6 departments, 450 employees (ZF)" } },
    { cat: "change", ab: "Pz", name: { de: "Ist-/Soll-Prozessanalyse", en: "As-is/to-be analysis" }, used: { de: "Prozessanalysen bei ZF Koblenz", en: "Process analysis at ZF Koblenz" } },

    { cat: "tools", ab: "Ji", name: { de: "Jira", en: "Jira" }, used: { de: "~30 Tickets pro Sprint (eClerx), Sprint-Steuerung (Bhawani)", en: "~30 tickets per sprint (eClerx), sprint control (Bhawani)" } },
    { cat: "tools", ab: "S4", name: { de: "SAP S/4HANA", en: "SAP S/4HANA" }, used: { de: "Projekte bei ZF Koblenz", en: "Projects at ZF Koblenz" } },
    { cat: "tools", ab: "MS", name: { de: "MS Office", en: "MS Office" }, used: { de: "Reporting und Dokumentation", en: "Reporting and documentation" } },
    { cat: "tools", ab: "Py", name: { de: "Python", en: "Python" }, used: { de: "Grundkenntnisse", en: "Working knowledge" } },
    { cat: "tools", ab: "Az", name: { de: "Azure", en: "Azure" }, used: { de: "Grundkenntnisse", en: "Working knowledge" } },
    { cat: "tools", ab: "Dk", name: { de: "Docker", en: "Docker" }, used: { de: "Grundkenntnisse", en: "Working knowledge" } }
  ],

  about: {
    de: [
      "Ich habe Maschinenbau in Mumbai studiert und danach den Master in Wirtschaftsingenieurwesen an der TU Berlin gemacht. Beruflich bin ich in der IT gestartet – erst als technischer Analyst, dann als Junior-Projektmanager für Banking-Apps – und arbeite heute als Projektmanager bei ZF.",
      "Diese Mischung ist mein Vorteil: Ich verstehe sowohl Softwareentwicklung als auch technische Produkte, und ich kann beide Welten mit sauberer PM-Methodik nach PMI zusammenbringen."
    ],
    en: [
      "I studied mechanical engineering in Mumbai, then did my master's in industrial engineering at TU Berlin. My career started in IT – first as a technical analyst, then as a junior project manager for banking apps – and today I work as a project manager at ZF.",
      "That mix is my edge: I understand both software delivery and engineered products, and I bring the two together with solid PMI methodology."
    ]
  },

  languages: {
    de: [["Deutsch", "B2"], ["Englisch", "C1"], ["Hindi", "Muttersprache"]],
    en: [["German", "B2"], ["English", "C1"], ["Hindi", "Native"]]
  }
};
