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
    home: string;
    coding: string;
    design: string;
    about: string;
  };
  prefooter: {
    backToTop: string;
    nextProject: string;
  };
  home: {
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
    heading: string;
  };
  design: {
    pageTitle: string;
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
    periodEnd: string;
    bio: string;
    servicesHeading: string;
    getInTouch: string;
    services: Array<{ index: string; title: string; description: string }>;
    experiencesHeading: string;
    experiencesSubtitle: string;
    experiences: Array<{ year: string; title: string; description: string }>;
  };
  form: {
    pageTitle: string;
    heading: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    submit: string;
    openingClient: string;
    subjectPrefix: string;
    bodyName: string;
    bodyEmail: string;
    bodyAbout: string;
  };
}

export const UI: Record<Lang, UIStrings> = {
  en: {
    siteTitle: 'Jakub "Rasken" Raška - Logo Designer',
    siteDescription:
      'But I’ll know. - I build logos and that isn’t a fucking group project — it’s about connecting the dots looking backwards and having the guts to trust them. Drama belongs to the project; quality belongs to the work. Less is more.',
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
        { index: '05', label: 'ARCHIVE', href: '/#archive' },
      ],
    },
    footer: {
      getInTouch: 'Get in Touch',
      navAria: 'Footer navigation',
      home: 'Home',
      coding: 'Coding',
      design: 'Design',
      about: 'About',
    },
    prefooter: {
      backToTop: 'Back to Top',
      nextProject: 'Next Project',
    },
    home: {
      recentHeading: 'RECENT DESIGN WORKS',
      seeAllProjects: 'See All Projects',
      view: 'View',
      viewProjectAria: (title) => `View ${title} project`,
      archiveHeading: 'ARCHIVE WORK',
      archiveSubtitle: "Series of past experiments and client work I've done along the years.",
      backToTop: 'Back To Top',
    },
    stats: [
      { value: '07', label: '+Projects' },
      { value: '06', label: '+Years' },
      { value: '06', label: '+Clients' },
    ],
    coding: {
      pageTitle: 'Coding - Jakub "Rasken" Raška - Logo Designer',
      heading: 'CODING',
    },
    design: {
      pageTitle: 'Design - Jakub "Rasken" Raška - Logo Designer',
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
      pageTitle: 'About - Jakub "Rasken" Raška - Logo Designer',
      periodEnd: 'Present',
      bio: "Interfaces designer, Creative Director at Company.co (16'—present). Co-founder of 1988, a hardware art focused company.",
      servicesHeading: 'SERVICES',
      getInTouch: 'Get in Touch',
      services: [
        {
          index: '[01]',
          title: 'Logo Design',
          description:
            'I specialize in creating visually striking logo designs that bring your ideas to life.',
        },
        {
          index: '[02]',
          title: 'Logo Design',
          description:
            'I specialize in creating visually striking logo designs that bring your ideas to life.',
        },
      ],
      experiencesHeading: 'EXPERIENCES',
      experiencesSubtitle: 'since 2020.',
      experiences: [
        {
          year: '2019',
          title: 'Logo Design',
          description:
            'I specialize in creating visually striking logo designs that bring your ideas to life.',
        },
        {
          year: '2021',
          title: 'Logo Design',
          description:
            'I specialize in creating visually striking logo designs that bring your ideas to life.',
        },
        {
          year: '2022',
          title: 'Logo Design',
          description:
            'I specialize in creating visually striking logo designs that bring your ideas to life.',
        },
        {
          year: '2024',
          title: 'Logo Design',
          description:
            'I specialize in creating visually striking logo designs that bring your ideas to life.',
        },
      ],
    },
    form: {
      pageTitle: 'Work With Me - Jakub "Rasken" Raška - Logo Designer',
      heading: 'WORK WITH ME',
      nameLabel: 'Name',
      namePlaceholder: 'Jane Smith',
      emailLabel: 'Email',
      emailPlaceholder: 'jane@framer.com',
      companyLabel: 'What does your company do?',
      companyPlaceholder: 'Briefly describe your products/services',
      submit: 'Submit',
      openingClient: 'Opening your email client…',
      subjectPrefix: 'Project Inquiry from',
      bodyName: 'Name',
      bodyEmail: 'Email',
      bodyAbout: 'About the company',
    },
  },
  cz: {
    siteTitle: 'Jakub "Rasken" Raška - Logo Designer',
    siteDescription:
      'Tvořím loga a vizuální identity, které dávají smysl a vyčnívají. Drama patří k projektu, kvalita patří k výsledku. Méně je více.',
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
        { index: '05', label: 'ARCHIV', href: '/cz/#archive' },
      ],
    },
    footer: {
      getInTouch: 'Napište mi',
      navAria: 'Navigace v patičce',
      home: 'Domů',
      coding: 'Kódování',
      design: 'Design',
      about: 'O mně',
    },
    prefooter: {
      backToTop: 'Zpět nahoru',
      nextProject: 'Další projekt',
    },
    home: {
      recentHeading: 'NEDÁVNÉ DESIGNY',
      seeAllProjects: 'Všechny projekty',
      view: 'Zobrazit',
      viewProjectAria: (title) => `Zobrazit projekt ${title}`,
      archiveHeading: 'ARCHIV PRACÍ',
      archiveSubtitle: 'Výběr dřívějších experimentů a klientských prací za poslední roky.',
      backToTop: 'Zpět nahoru',
    },
    stats: [
      { value: '07', label: '+Projektů' },
      { value: '06', label: '+Let' },
      { value: '06', label: '+Klientů' },
    ],
    coding: {
      pageTitle: 'Kódování - Jakub "Rasken" Raška - Logo Designer',
      heading: 'KÓDOVÁNÍ',
    },
    design: {
      pageTitle: 'Design - Jakub "Rasken" Raška - Logo Designer',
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
      pageTitle: 'O mně - Jakub "Rasken" Raška - Logo Designer',
      periodEnd: 'Současnost',
      bio: 'Designér rozhraní a kreativní ředitel. Spoluzakladatel 1988, studia zaměřeného na hardwarový design a vizuální identitu.',
      servicesHeading: 'SLUŽBY',
      getInTouch: 'Napište mi',
      services: [
        {
          index: '[01]',
          title: 'Tvorba loga',
          description:
            'Specializuji se na tvorbu vizuálně výrazných log, která přivedou vaše nápady k životu.',
        },
        {
          index: '[02]',
          title: 'Vizuální identita',
          description:
            'Specializuji se na tvorbu vizuálně výrazných log a značek, které přivedou vaše nápady k životu.',
        },
      ],
      experiencesHeading: 'ZKUŠENOSTI',
      experiencesSubtitle: 'od roku 2020.',
      experiences: [
        {
          year: '2019',
          title: 'Tvorba loga',
          description:
            'Specializuji se na tvorbu vizuálně výrazných log, která přivedou vaše nápady k životu.',
        },
        {
          year: '2021',
          title: 'Tvorba loga',
          description:
            'Specializuji se na tvorbu vizuálně výrazných log, která přivedou vaše nápady k životu.',
        },
        {
          year: '2022',
          title: 'Tvorba loga',
          description:
            'Specializuji se na tvorbu vizuálně výrazných log, která přivedou vaše nápady k životu.',
        },
        {
          year: '2024',
          title: 'Tvorba loga',
          description:
            'Specializuji se na tvorbu vizuálně výrazných log, která přivedou vaše nápady k životu.',
        },
      ],
    },
    form: {
      pageTitle: 'Spolupráce - Jakub "Rasken" Raška - Logo Designer',
      heading: 'SPOLUPRÁCE',
      nameLabel: 'Jméno',
      namePlaceholder: 'Jan Novák',
      emailLabel: 'E-mail',
      emailPlaceholder: 'jan@firma.cz',
      companyLabel: 'Čím se vaše firma zabývá?',
      companyPlaceholder: 'Stručně popište vaše produkty nebo služby',
      submit: 'Odeslat',
      openingClient: 'Otevírám e-mailového klienta…',
      subjectPrefix: 'Poptávka projektu od',
      bodyName: 'Jméno',
      bodyEmail: 'E-mail',
      bodyAbout: 'O projektu / firmě',
    },
  },
};
