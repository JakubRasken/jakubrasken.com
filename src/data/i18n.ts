export type Lang = 'en' | 'cz';

export const LANG_HTML: Record<Lang, string> = {
  en: 'en',
  cz: 'cs',
};

/**
 * Prefix an internal path (e.g. '/', '/design/', '/#archive') for the target language.
 */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return clean;
  if (clean === '/') return '/cz/';
  if (clean.startsWith('/#')) return `/cz${clean}`;
  return `/cz${clean}`;
}

/**
 * Map the current Astro.url.pathname to the corresponding route in targetLang.
 */
export function getAlternatePath(pathname: string, targetLang: Lang): string {
  if (pathname === '/404' || pathname === '/404.html' || pathname === '/404/') {
    return localizePath('/', targetLang);
  }
  let base = pathname;
  if (base === '/cz' || base === '/cz/') {
    base = '/';
  } else if (base.startsWith('/cz/')) {
    base = base.slice(3);
  }
  if (!base.startsWith('/')) base = `/${base}`;
  if (base !== '/' && !base.endsWith('/')) base = `${base}/`;
  return localizePath(base, targetLang);
}

export interface ExperienceBullet {
  lead: string;
  body: string;
}

export interface ExperienceEntry {
  title: string;
  stack: string;
  period: string;
  sourceLabel: string;
  sourceHref?: string;
  bullets: ExperienceBullet[];
}

export interface SkillPill {
  label: string;
  variant: 'orange' | 'light' | 'dark';
}

export interface SkillGroup {
  code: string;
  title: string;
  pills: SkillPill[];
}

export interface EducationEntry {
  school: string;
  detail: string;
  period: string;
}

export interface BeyondEntry {
  title: string;
  meta: string;
  description: string;
}

export interface UIStrings {
  siteTitle: string;
  siteDescription: string;
  location: string;
  nav: {
    logoAria: string;
    openMenu: string;
    closeMenu: string;
    primaryNav: string;
    langSwitch: string;
    items: Array<{ index: string; label: string; href: string }>;
  };
  footer: {
    getInTouch: string;
    navAria: string;
    socialAria: string;
    home: string;
    coding: string;
    design: string;
    about: string;
  };
  prefooter: {
    backToTop: string;
    nextProject: string;
    quoteWhite: string;
    quoteOrange: string;
  };
  home: {
    heroSubtitle: string;
    heroCta: string;
    scrollHint: string;
    recentHeading: string;
    seeAllProjects: string;
    view: string;
    viewProjectAria: (title: string) => string;
    archiveHeading: string;
    archiveSubtitle: string;
    backToTop: string;
  };
  stats: Array<{ value: string; label: string }>;
  coding: {
    pageTitle: string;
    pageDescription: string;
    heading: string;
  };
  design: {
    pageTitle: string;
    pageDescription: string;
    heading: string;
    seeProject: string;
    seeProjectAria: (title: string) => string;
  };
  caseStudy: {
    year: string;
    services: string;
    projectInfo: string;
  };
  about: {
    pageTitle: string;
    pageDescription: string;
    statusLocation: string;
    availability: string;
    heroLine1: string;
    heroAccent: string;
    heroLine2: string;
    portraitCaption: string;
    portraitSub: string;
    manifesto: string;
    getInTouch: string;
    highlights: Array<{ value: string; label: string }>;
    experienceIndex: string;
    experienceHeading: string;
    experienceNote: string;
    experiences: ExperienceEntry[];
    skillsIndex: string;
    skillsHeading: string;
    skillsNote: string;
    skillGroups: SkillGroup[];
    educationIndex: string;
    educationHeading: string;
    education: EducationEntry[];
    languagesNative: string;
    languagesEnglish: string;
    beyondIndex: string;
    beyondHeading: string;
    beyond: BeyondEntry[];
  };
  form: {
    pageTitle: string;
    pageDescription: string;
    heading: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    submit: string;
    privacyNote: string;
    directLabel: string;
    directHint: string;
    openingClient: string;
    subjectPrefix: string;
    bodyName: string;
    bodyEmail: string;
    bodyAbout: string;
  };
}

export const UI: Record<Lang, UIStrings> = {
  en: {
    siteTitle: 'Jakub "Rasken" Raška — Logo Design & Engineering',
    siteDescription:
      'Building bold logos, brand identities, and AI-first software — from first sketch to production. Independent designer & developer based in Brno.',
    location: 'Brno, Czechia',
    nav: {
      logoAria: 'Jakub "Rasken" Raška — Home',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      primaryNav: 'Primary navigation',
      langSwitch: 'Language switcher',
      items: [
        { index: '01', label: 'HOME', href: '/' },
        { index: '02', label: 'CODING', href: '/coding/' },
        { index: '03', label: 'DESIGN', href: '/design/' },
        { index: '04', label: 'ABOUT', href: '/about/' },
      ],
    },
    footer: {
      getInTouch: 'Get in Touch',
      navAria: 'Footer navigation',
      socialAria: 'Social links',
      home: 'Home',
      coding: 'Coding',
      design: 'Design',
      about: 'About',
    },
    prefooter: {
      backToTop: 'Back to Top',
      nextProject: 'Next Project',
      quoteWhite: 'STAY HUNGRY, ',
      quoteOrange: 'STAY FOOLISH.',
    },
    home: {
      heroSubtitle: 'LOGO DESIGN & ENGINEERING — BRNO, CZ',
      heroCta: 'Get in Touch',
      scrollHint: 'SCROLL TO EXPLORE',
      recentHeading: 'RECENT DESIGN WORKS',
      seeAllProjects: 'See All Design Projects',
      view: 'View',
      viewProjectAria: (title) => `View ${title} project`,
      archiveHeading: 'ARCHIVE WORK',
      archiveSubtitle: "Series of past experiments and client work I've done along the years.",
      backToTop: 'Back To Top',
    },
    stats: [
      { value: '05', label: 'Design Works' },
      { value: '10', label: 'Code Builds' },
      { value: '05+', label: 'Years' },
    ],
    coding: {
      pageTitle: 'Coding & Engineering — Jakub "Rasken" Raška',
      pageDescription: 'Explore Jakub Raška’s developer tools, engineering projects and apps, including the IKAROS CanSat simulator, Tact and SpotZero.',
      heading: 'CODING',
    },
    design: {
      pageTitle: 'Logo & Brand Design — Jakub "Rasken" Raška',
      pageDescription: 'Browse logos, visual identities and editorial design by Jakub Raška, from the ADAMAX mark to the custom typeface for Geschieden.',
      heading: 'DESIGN',
      seeProject: 'See Project',
      seeProjectAria: (title) => `See ${title} project`,
    },
    caseStudy: {
      year: 'YEAR',
      services: 'SERVICES',
      projectInfo: 'PROJECT INFO',
    },
    about: {
      pageTitle: 'About — Jakub "Rasken" Raška',
      pageDescription: 'Meet Jakub Raška, a logo designer and developer based in Brno. Explore his experience, skills, education and interests outside work.',
      statusLocation: 'BRNO / KOPŘIVNICE, CZECHIA',
      availability: 'REMOTE & HYBRID',
      heroLine1: 'DESIGNING IDENTITIES.',
      heroAccent: 'AI-FIRST',
      heroLine2: 'ENGINEERING.',
      portraitCaption: 'JAKUB "RASKEN" RAŠKA',
      portraitSub: 'Computer Science · FI MUNI',
      manifesto:
        'Programming & Application Development student at FI MUNI combining AI-first engineering with a sharp eye for UI, web, and logo design. Instead of waiting for off-the-shelf solutions, I build custom tooling around coding agents, automate complex workflows, and ship products from first sketch all the way into production.',
      getInTouch: 'Get in Touch',
      highlights: [
        { value: '2nd', label: 'in Czechia · ESA CanSat 2026' },
        { value: '4×', label: 'MCP servers & AI dev tooling' },
        { value: '3×', label: 'Conference talks' },
      ],
      experienceIndex: '01',
      experienceHeading: 'SELECTED BUILDS & EXPERIENCE',
      experienceNote: 'Engineering systems, custom developer tools, hardware flight stacks, and visual identities shipped into real use.',
      experiences: [
        {
          title: 'Custom AI Coding Tooling & MCP Servers',
          stack: 'TypeScript · Python · Swift · Node.js',
          period: '2026',
          sourceLabel: 'GitHub',
          sourceHref: 'https://github.com/JakubRasken',
          bullets: [
            {
              lead: 'Agentic dev tooling:',
              body: 'cmdkite (Electron + SolidJS + Node daemon/SSE desktop GUI over Command Code CLI), opencmdc (OpenCode provider plugin with CI), cmdc-island (native macOS Swift Dynamic Island monitor for agent sessions), and cmdcs (CLI for GitHub Codespaces).',
            },
            {
              lead: 'MCP servers:',
              body: 'qblade-mcp-server (automated builds, headless wind-turbine simulations in QBlade engineering SW, and log parsing for AI agents), is-muni-mcp (XML schedule parsing incl. odd/even weeks & iCal deadlines from IS MUNI), and rea-details-mcp (design MCP reconstruction).',
            },
          ],
        },
        {
          title: 'IKAROS — ESA CanSat (4 seasons · 2nd in Czechia 2026)',
          stack: 'Software Commander · C++ · Web & Identity',
          period: '2022–2026',
          sourceLabel: 'ikaroscansat.cz',
          sourceHref: 'https://ikaroscansat.cz',
          bullets: [
            {
              lead: 'Custom ArduPilot fork (C++):',
              body: 'Used AI-assisted development to add missing I²C support for the 16-bit ADS1115 ADC on the Flywoo GOKU H743 Pro + 55A AM32 flight stack — verified on real hardware and flown on an autonomously landing VTOL drone (featured on Czech Television).',
            },
            {
              lead: 'Web & flight simulator:',
              body: 'Built the web platform, visual identity, and flight simulator for ikaroscansat.cz (131 commits — leaderboard, anti-cheat, admin panel, and timing bug fixes).',
            },
          ],
        },
        {
          title: 'AI Pipelines, Systems Research & Product Design',
          stack: 'Python · Swift · Kotlin · TypeScript',
          period: '2025–2026',
          sourceLabel: 'Independent Projects',
          bullets: [
            {
              lead: 'pdf-translator (Python + PyMuPDF + Gemini API):',
              body: 'Layout-preserving translation of technical manuals — table and graphic detection, byte-level redaction, binary-search font sizing, and API request batching.',
            },
            {
              lead: 'openairdrop (Swift + Android):',
              body: 'AirDrop transport and BLE wake-probe research; working Mac ↔ unrooted Android bridge directly inside macOS’s native AirDrop picker with SHA-256 transfer verification.',
            },
            {
              lead: 'Creative apps & brand craft:',
              body: 'Scarecrow (Tauri 2 + React + TS + SQLite creative canvas), LOGOJAM. (real-time logo sprint platform, TS + Supabase), openblockit (Kotlin Android app blocker), alongside original logos and brand identities.',
            },
          ],
        },
        {
          title: 'Gypri Dílna — Internal SW, Branding & Workshop Leadership',
          stack: 'Kotlin · Jetpack Compose · Hardware',
          period: '2023–2026',
          sourceLabel: 'gypridilna.cz',
          sourceHref: 'https://gypridilna.cz',
          bullets: [
            {
              lead: 'Production Android app Gypri-Dilna:',
              body: 'Built with Kotlin, Jetpack Compose, MVVM, CameraX + ML Kit barcode scanner, RFID access control, and Google Sheets API, plus contributions to v2.0, full brand identity, and the workshop website.',
            },
            {
              lead: 'Technical club leadership (2 years):',
              body: 'Led peer-to-peer workshops (“students teaching students”) covering 3D printing, electronics, programming, and building custom Raspberry Pi 5B game consoles.',
            },
          ],
        },
      ],
      skillsIndex: '02',
      skillsHeading: 'TOOLKIT & CRAFT',
      skillsNote: 'The daily stack spanning agentic AI systems, native & web engineering, embedded hardware, and brand design.',
      skillGroups: [
        {
          code: '01',
          title: 'AI-First & Agents',
          pills: [
            { label: 'MCP', variant: 'orange' },
            { label: 'Claude Code', variant: 'orange' },
            { label: 'ChatGPT Codex', variant: 'orange' },
            { label: 'Command Code', variant: 'light' },
            { label: 'Antigravity', variant: 'light' },
            { label: 'Agentic Coding', variant: 'dark' },
            { label: 'Context Engineering', variant: 'dark' },
            { label: 'Gemini / OpenAI API', variant: 'dark' },
            { label: 'DeepSeek & GLM', variant: 'dark' },
          ],
        },
        {
          code: '02',
          title: 'Languages & Stack',
          pills: [
            { label: 'TypeScript', variant: 'light' },
            { label: 'Python', variant: 'light' },
            { label: 'Kotlin', variant: 'light' },
            { label: 'Swift', variant: 'light' },
            { label: 'C++', variant: 'dark' },
            { label: 'Java', variant: 'dark' },
            { label: 'SQL', variant: 'dark' },
            { label: 'React', variant: 'dark' },
            { label: 'Node.js', variant: 'dark' },
            { label: 'Electron', variant: 'dark' },
            { label: 'Tauri', variant: 'dark' },
            { label: 'Jetpack Compose', variant: 'dark' },
            { label: 'SQLite / Supabase', variant: 'dark' },
            { label: 'REST / SSE', variant: 'dark' },
          ],
        },
        {
          code: '03',
          title: 'DevOps, HW & Design',
          pills: [
            { label: 'Logo & Brand Design', variant: 'orange' },
            { label: 'Web / UI Design', variant: 'light' },
            { label: 'Git & CI/CD', variant: 'dark' },
            { label: 'Docker', variant: 'dark' },
            { label: 'Linux CLI', variant: 'dark' },
            { label: 'ArduPilot / I²C', variant: 'dark' },
            { label: 'Raspberry Pi', variant: 'dark' },
            { label: '3D Printing (CAD)', variant: 'dark' },
          ],
        },
      ],
      educationIndex: '03',
      educationHeading: 'EDUCATION & LANGUAGES',
      education: [
        {
          school: 'Faculty of Informatics, Masaryk University (FI MUNI)',
          detail: 'Programming and Application Development · Brno',
          period: '2026 — Present',
        },
        {
          school: 'Masarykovo gymnázium, Příbor',
          detail: '8-year grammar school · Maturita 2026',
          period: '2018 — 2026',
        },
      ],
      languagesNative: 'Czech · Native',
      languagesEnglish: 'EN · Cambridge CAE C1 (192 pts)',
      beyondIndex: '04',
      beyondHeading: 'TALKS, LEADERSHIP & SPORT',
      beyond: [
        {
          title: 'Klima školy Conference, Ostrava',
          meta: '02/2026',
          description: 'Talk delivered in front of primary and secondary school principals.',
        },
        {
          title: 'GypriTech Conference',
          meta: '2× Speaker',
          description: 'Presenting original technology and student engineering projects.',
        },
        {
          title: 'Badminton — BK Kopřivnice',
          meta: '1st National League',
          description:
            '1st National Adult League player, multiple Czech Junior Championship medalist, and Moravian-Silesian Region representative at the Czech Youth Olympics (ODM).',
        },
      ],
    },
    form: {
      pageTitle: 'Work With Me — Jakub "Rasken" Raška',
      pageDescription: 'Contact Jakub Raška about a design or development project. Share your idea and contact details using the project form.',
      heading: 'WORK WITH ME',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      companyLabel: 'What does your company do?',
      companyPlaceholder: 'Briefly describe your project or idea…',
      submit: 'Submit',
      privacyNote: 'Opens your email client directly — no form data is stored or tracked.',
      directLabel: 'DIRECT EMAIL',
      directHint: 'Prefer writing directly? Reach out anytime — based in Brno, working worldwide.',
      openingClient: 'Opening your email client…',
      subjectPrefix: 'Project Inquiry from',
      bodyName: 'Name',
      bodyEmail: 'Email',
      bodyAbout: 'About the company',
    },
  },
  cz: {
    siteTitle: 'Jakub "Rasken" Raška — Logo Design & Vývoj',
    siteDescription:
      'Tvořím výrazná loga, vizuální identity a AI-first software — od prvního nápadu až po produkci. Nezávislý designér a vývojář z Brna.',
    location: 'Brno, Česko',
    nav: {
      logoAria: 'Jakub "Rasken" Raška — Domů',
      openMenu: 'Otevřít navigační menu',
      closeMenu: 'Zavřít navigační menu',
      primaryNav: 'Hlavní navigace',
      langSwitch: 'Přepínač jazyka',
      items: [
        { index: '01', label: 'DOMŮ', href: '/cz/' },
        { index: '02', label: 'KÓDOVÁNÍ', href: '/cz/coding/' },
        { index: '03', label: 'DESIGN', href: '/cz/design/' },
        { index: '04', label: 'O MNĚ', href: '/cz/about/' },
      ],
    },
    footer: {
      getInTouch: 'Napište mi',
      navAria: 'Navigace v patičce',
      socialAria: 'Sociální sítě',
      home: 'Domů',
      coding: 'Kódování',
      design: 'Design',
      about: 'O mně',
    },
    prefooter: {
      backToTop: 'Zpět nahoru',
      nextProject: 'Další projekt',
      quoteWhite: 'ZŮSTAŇ HLADOVÝ, ',
      quoteOrange: 'ZŮSTAŇ BLÁZNIVÝ.',
    },
    home: {
      heroSubtitle: 'LOGO DESIGN & VÝVOJ — BRNO, CZ',
      heroCta: 'Napište mi',
      scrollHint: 'POSUNOUT DOLŮ',
      recentHeading: 'NEDÁVNÉ DESIGNY',
      seeAllProjects: 'Všechny design projekty',
      view: 'Zobrazit',
      viewProjectAria: (title) => `Zobrazit projekt ${title}`,
      archiveHeading: 'ARCHIV PRACÍ',
      archiveSubtitle: 'Výběr dřívějších experimentů a klientských prací za poslední roky.',
      backToTop: 'Zpět nahoru',
    },
    stats: [
      { value: '05', label: 'Designů' },
      { value: '10', label: 'Kódových projektů' },
      { value: '05+', label: 'Let' },
    ],
    coding: {
      pageTitle: 'Vývoj & Kód — Jakub "Rasken" Raška',
      pageDescription: 'Prohlédněte si vývojářské nástroje a aplikace Jakuba Rašky včetně simulátoru IKAROS CanSat a aplikací Tact a SpotZero.',
      heading: 'KÓDOVÁNÍ',
    },
    design: {
      pageTitle: 'Logo & Brand Design — Jakub "Rasken" Raška',
      pageDescription: 'Prohlédněte si loga, vizuální identity a editorial design od Jakuba Rašky, od značky ADAMAX po vlastní písmo pro Geschieden.',
      heading: 'DESIGN',
      seeProject: 'Zobrazit projekt',
      seeProjectAria: (title) => `Zobrazit projekt ${title}`,
    },
    caseStudy: {
      year: 'ROK',
      services: 'SLUŽBY',
      projectInfo: 'O PROJEKTU',
    },
    about: {
      pageTitle: 'O mně — Jakub "Rasken" Raška',
      pageDescription: 'Seznamte se s Jakubem Raškou, designérem a vývojářem z Brna. Podívejte se na jeho zkušenosti, dovednosti, vzdělání a zájmy.',
      statusLocation: 'BRNO / KOPŘIVNICE',
      availability: 'REMOTE & HYBRID',
      heroLine1: 'TVOŘÍM IDENTITY.',
      heroAccent: 'AI-FIRST',
      heroLine2: 'VÝVOJ.',
      portraitCaption: 'JAKUB "RASKEN" RAŠKA',
      portraitSub: 'Programování a vývoj aplikací · FI MUNI',
      manifesto:
        'Student Programování a vývoje aplikací na FI MUNI, který propojuje AI-first vývoj se silným citem pro UI, web & logo design. Místo čekání na hotová řešení stavím vlastní nástroje kolem coding agentů, automatizuji složité workflow a dotahuji produkty od nápadu až do reálného provozu.',
      getInTouch: 'Napište mi',
      highlights: [
        { value: '2.', label: 'místo v ČR · ESA CanSat 2026' },
        { value: '4×', label: 'MCP servery & AI dev tooling' },
        { value: '3×', label: 'přednášky na konferencích' },
      ],
      experienceIndex: '01',
      experienceHeading: 'VYBRANÉ PROJEKTY A ZKUŠENOSTI',
      experienceNote: 'Vlastní AI nástroje, systémy, hardware i vizuální identity dotažené od nápadu až do produkce.',
      experiences: [
        {
          title: 'Vlastní AI Coding Tooling & MCP servery',
          stack: 'TypeScript · Python · Swift · Node.js',
          period: '2026',
          sourceLabel: 'GitHub',
          sourceHref: 'https://github.com/JakubRasken',
          bullets: [
            {
              lead: 'Agentic dev tooling:',
              body: 'cmdkite (Electron + SolidJS + Node daemon/SSE desktop GUI nad Command Code CLI), opencmdc (OpenCode provider plugin s CI), cmdc-island (nativní macOS Swift Dynamic Island monitor agent sessions) a cmdcs (CLI pro GitHub Codespaces).',
            },
            {
              lead: 'MCP servery:',
              body: 'qblade-mcp-server (automatická kompilace, headless simulace větrných turbín v inženýrském SW QBlade a parsování logů pro AI agenty), is-muni-mcp (parsování XML rozvrhu vč. sudých/lichých týdnů a iCal deadlinů z IS MUNI) a rea-details-mcp (rekonstrukce design MCP).',
            },
          ],
        },
        {
          title: 'IKAROS — ESA CanSat (4 ročníky · 2. místo v ČR 2026)',
          stack: 'Software Commander · C++ · Web & identita',
          period: '2022–2026',
          sourceLabel: 'ikaroscansat.cz',
          sourceHref: 'https://ikaroscansat.cz',
          bullets: [
            {
              lead: 'Custom fork ArduPilotu (C++):',
              body: 'S pomocí AI doplněna chybějící I²C podpora pro 16-bit ADC převodník ADS1115 na flightstacku Flywoo GOKU H743 Pro + 55A AM32; ověřeno na reálném hardwaru a nasazeno v ostrém letu autonomně přistávajícího VTOL dronu (reportáž ČT).',
            },
            {
              lead: 'Web a letový simulátor:',
              body: 'Vývoj a vizuální identita webu i letového simulátoru ikaroscansat.cz (131 commitů — leaderboard, anti-cheat, admin panel, opravy timing bugů).',
            },
          ],
        },
        {
          title: 'AI pipeline, systémový výzkum & produktový design',
          stack: 'Python · Swift · Kotlin · TypeScript',
          period: '2025–2026',
          sourceLabel: 'Vlastní projekty',
          bullets: [
            {
              lead: 'pdf-translator (Python + PyMuPDF + Gemini API):',
              body: 'Překlad technických manuálů se zachováním layoutu — detekce tabulek/grafiky, byte-level redakce, binární vyhledávání velikosti fontu a batching API volání.',
            },
            {
              lead: 'openairdrop (Swift + Android):',
              body: 'Výzkum AirDrop transportu a BLE wake probe; funkční Mac ↔ unrooted Android bridge přímo v nativním AirDrop pickeru macOS s SHA-256 verifikací přenosu.',
            },
            {
              lead: 'Kreativní aplikace & brand design:',
              body: 'Scarecrow (Tauri 2 + React + TS + SQLite kreativní canvas), LOGOJAM. (real-time platforma pro logo sprinty, TS + Supabase), openblockit (Kotlin Android app blocker) a vlastní logo design i grafické identity.',
            },
          ],
        },
        {
          title: 'Gypri Dílna — interní SW, branding & vedení kroužku',
          stack: 'Kotlin · Jetpack Compose · Hardware',
          period: '2023–2026',
          sourceLabel: 'gypridilna.cz',
          sourceHref: 'https://gypridilna.cz',
          bullets: [
            {
              lead: 'Produkční Android aplikace Gypri-Dilna:',
              body: 'Kotlin, Jetpack Compose, MVVM, CameraX + ML Kit barcode scanner, RFID přístupový systém, Google Sheets API + podíl na v2.0 a vizuální identitě & webu dílny.',
            },
            {
              lead: '2 roky vedení technického kroužku:',
              body: 'Koncept „žáci učí žáky“ — 3D tisk, elektronika, programování a stavba herních konzolí s Raspberry Pi 5B.',
            },
          ],
        },
      ],
      skillsIndex: '02',
      skillsHeading: 'TECHNICKÉ DOVEDNOSTI',
      skillsNote: 'Denní stack propojující AI-first agentní vývoj, nativní a webové aplikace, hardware i brand design.',
      skillGroups: [
        {
          code: '01',
          title: 'AI-First & agenti',
          pills: [
            { label: 'MCP', variant: 'orange' },
            { label: 'Claude Code', variant: 'orange' },
            { label: 'ChatGPT Codex', variant: 'orange' },
            { label: 'Command Code', variant: 'light' },
            { label: 'Antigravity', variant: 'light' },
            { label: 'Agentic Coding', variant: 'dark' },
            { label: 'Context Engineering', variant: 'dark' },
            { label: 'Gemini / OpenAI API', variant: 'dark' },
            { label: 'DeepSeek & GLM', variant: 'dark' },
          ],
        },
        {
          code: '02',
          title: 'Jazyky & stack',
          pills: [
            { label: 'TypeScript', variant: 'light' },
            { label: 'Python', variant: 'light' },
            { label: 'Kotlin', variant: 'light' },
            { label: 'Swift', variant: 'light' },
            { label: 'C++', variant: 'dark' },
            { label: 'Java', variant: 'dark' },
            { label: 'SQL', variant: 'dark' },
            { label: 'React', variant: 'dark' },
            { label: 'Node.js', variant: 'dark' },
            { label: 'Electron', variant: 'dark' },
            { label: 'Tauri', variant: 'dark' },
            { label: 'Jetpack Compose', variant: 'dark' },
            { label: 'SQLite / Supabase', variant: 'dark' },
            { label: 'REST / SSE', variant: 'dark' },
          ],
        },
        {
          code: '03',
          title: 'DevOps, HW & design',
          pills: [
            { label: 'Logo & Brand Design', variant: 'orange' },
            { label: 'Web / UI Design', variant: 'light' },
            { label: 'Git & CI/CD', variant: 'dark' },
            { label: 'Docker', variant: 'dark' },
            { label: 'Linux CLI', variant: 'dark' },
            { label: 'ArduPilot / I²C', variant: 'dark' },
            { label: 'Raspberry Pi', variant: 'dark' },
            { label: '3D tisk (CAD)', variant: 'dark' },
          ],
        },
      ],
      educationIndex: '03',
      educationHeading: 'VZDĚLÁNÍ A JAZYKY',
      education: [
        {
          school: 'FI Masarykovy univerzity (FI MUNI)',
          detail: 'Programování a vývoj aplikací · Brno',
          period: '2026 — současnost',
        },
        {
          school: 'Masarykovo gymnázium, Příbor',
          detail: 'Osmileté gymnázium · Maturita 2026',
          period: '2018 — 2026',
        },
      ],
      languagesNative: 'Čeština · rodilý',
      languagesEnglish: 'AJ · Cambridge CAE C1 (192 b.)',
      beyondIndex: '04',
      beyondHeading: 'PŘEDNÁŠKY, VEDENÍ A SPORT',
      beyond: [
        {
          title: 'Konference Klima školy, Ostrava',
          meta: '02/2026',
          description: 'Přednáška před řediteli základních a středních škol.',
        },
        {
          title: 'GypriTech konference',
          meta: '2× řečník',
          description: 'Prezentace technologických a studentských projektů.',
        },
        {
          title: 'Badminton — BK Kopřivnice',
          meta: '1. celostátní liga',
          description:
            '1. celostátní liga dospělých, několikanásobný medailista z MČR v juniorských kategoriích, reprezentace MSK na ODM.',
        },
      ],
    },
    form: {
      pageTitle: 'Spolupráce — Jakub "Rasken" Raška',
      pageDescription: 'Máte zájem o spolupráci s Jakubem Raškou na designu nebo vývoji? Popište svůj projekt a zanechte na sebe kontakt.',
      heading: 'SPOLUPRÁCE',
      nameLabel: 'Jméno',
      namePlaceholder: 'Vaše jméno',
      emailLabel: 'E-mail',
      emailPlaceholder: 'vas@email.cz',
      companyLabel: 'Čím se vaše firma zabývá?',
      companyPlaceholder: 'Stručně popište váš projekt nebo nápad…',
      submit: 'Odeslat',
      privacyNote: 'Otevře vašeho e-mailového klienta — web neukládá ani nesleduje žádná data.',
      directLabel: 'PŘÍMÝ E-MAIL',
      directHint: 'Raději napíšete napřímo? Ozvěte se kdykoli — působím v Brně, spolupracuji odkudkoli.',
      openingClient: 'Otevírám e-mailového klienta…',
      subjectPrefix: 'Poptávka projektu od',
      bodyName: 'Jméno',
      bodyEmail: 'E-mail',
      bodyAbout: 'O projektu / firmě',
    },
  },
};
