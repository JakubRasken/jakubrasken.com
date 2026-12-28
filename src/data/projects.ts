import type { ImageMetadata } from 'astro';
import type { Lang } from './i18n';

import ikaros01 from '../assets/images/projects/ikaros/01-cover.png';
import ikaros02 from '../assets/images/projects/ikaros/02-team.jpg';
import ikaros03 from '../assets/images/projects/ikaros/03-cansat-field.jpg';
import ikaros04 from '../assets/images/projects/ikaros/04-cansat-26.png';
import ikaros05 from '../assets/images/projects/ikaros/05-tshirt-back.jpg';

import gypri01 from '../assets/images/projects/gypri-dilna/01-cover.png';
import gypri02 from '../assets/images/projects/gypri-dilna/02-poster.png';
import gypri03 from '../assets/images/projects/gypri-dilna/03-wide.png';
import gypri04 from '../assets/images/projects/gypri-dilna/04-square-a.png';
import gypri05 from '../assets/images/projects/gypri-dilna/05-square-b.png';

import geschieden01 from '../assets/images/projects/geschieden/01-cover.jpg';
import geschieden02 from '../assets/images/projects/geschieden/02-spread.jpg';
import geschieden03 from '../assets/images/projects/geschieden/03-wide.jpg';

import h23_01 from '../assets/images/projects/h23/01-cover.png';
import h23_02 from '../assets/images/projects/h23/02-glyphs.png';
import h23_03 from '../assets/images/projects/h23/03-wide.png';
import h23_04 from '../assets/images/projects/h23/04-detail-a.png';
import h23_05 from '../assets/images/projects/h23/05-detail-b.jpg';

import adamax01 from '../assets/images/projects/adamax/01-cover.png';
import adamax02 from '../assets/images/projects/adamax/02-mark-reverse.png';
import adamax03 from '../assets/images/projects/adamax/03-meaning-wide.png';
import adamax04 from '../assets/images/projects/adamax/04-palette.png';
import adamax05 from '../assets/images/projects/adamax/05-typography.png';

export interface ProjectImage {
  src: ImageMetadata;
  alt: string;
}

export interface ProjectCopy {
  category: string;
  services: string;
  pageDescription: string;
  intro: string;
  info: string;
}

export interface Project {
  slug: string;
  title: string;
  pageTitle: string;
  category: string;
  year: string;
  services: string;
  pageDescription: string;
  intro: string;
  info: string;
  cz: ProjectCopy;
  featuredOnHome: boolean;
  featuredOnMobileOnly?: boolean;
  nextSlug: string;
  cover?: ProjectImage;
  topRight?: ProjectImage;
  fullWidth?: ProjectImage;
  bottomRow?: [ProjectImage, ProjectImage];
}

export function getProjectCopy(project: Project, lang: Lang): ProjectCopy {
  if (lang === 'cz') return project.cz;
  return {
    category: project.category,
    services: project.services,
    pageDescription: project.pageDescription,
    intro: project.intro,
    info: project.info,
  };
}

export const PROJECTS: Project[] = [
  {
    slug: 'adamax',
    title: 'ADAMAX',
    pageTitle: 'ADAMAX - Jakub "Rasken" Raška',
    category: 'Brand Identity',
    year: '2026',
    services: 'Brand Identity / Logo Design',
    pageDescription: 'The ADAMAX logo hides all six letters of the name in a geometric mark built from triangles and 30° angles.',
    intro:
      'A bold logo and complete brand identity system designed to give ADAMAX an unmistakable visual presence from day one.',
    info: 'For ADAMAX, I built an abstract geometric mark from triangles and 30° angles that subtly conceals every letter of A\u2011D\u2011A\u2011M\u2011A\u2011X while evoking both a mountain peak (ambition) and a forward arrow (progress). Avoiding an overly glossy look, the identity pairs Cosmic Octo Bold for the wordmark with Commissioner for editorial typography and a high-contrast deep navy and electric mint palette.',
    cz: {
      category: 'Vizuální identita',
      services: 'Vizuální identita / Tvorba loga',
      pageDescription: 'Logo ADAMAX ukrývá všech šest písmen názvu v geometrické značce složené z trojúhelníků a úhlů 30°.',
      intro:
        'Výrazné logo a kompletní vizuální identita navržená tak, aby značka ADAMAX od prvního dne bez problému vyčnívala.',
      info: 'Pro ADAMAX jsem vytvořil abstraktní geometrickou značku postavenou na trojúhelnících a 30° úhlech, ve které jsou skryta všechna písmena A\u2011D\u2011A\u2011M\u2011A\u2011X a která zároveň připomíná horu (cíl) i šipku vpřed (pokrok). Identita se záměrně vyhýbá „plastic“ vzhledu a kombinuje písmo Cosmic Octo Bold s písmem Commissioner a kontrastní paletou tmavě modré a mátové.',
    },
    featuredOnHome: false,
    nextSlug: 'gypri-dilna',
    cover: { src: adamax01, alt: 'ADAMAX primary logo lockup in deep navy on electric mint background' },
    topRight: { src: adamax02, alt: 'ADAMAX reverse geometric icon mark in electric mint on deep navy' },
    fullWidth: {
      src: adamax03,
      alt: 'ADAMAX logo meaning dissection showing hidden A, D, A, M, A, and X letterforms inside the mark',
    },
    bottomRow: [
      {
        src: adamax04,
        alt: 'ADAMAX brand color palette featuring deep navy #12172B, electric mint #65E7DE, and secondary tones',
      },
      { src: adamax05, alt: 'Cosmic Octo Bold logo typography specimen for ADAMAX' },
    ],
  },
  {
    slug: 'gypri-dilna',
    title: 'GYPRI DÍLNA',
    pageTitle: 'GYPRI DÍLNA - Jakub "Rasken" Raška',
    category: 'Brand Identity',
    year: '2026',
    services: 'Brand Identity / Logo Design',
    pageDescription: 'Explore the logo and visual identity for Gypri Dílna, a school workshop, with examples of the branding in print.',
    intro:
      'This project involved developing a thoughtful and engaging branding to move the workshop to its new chapter.',
    info: 'For the Gypri Dílna branding project, I took a holistic approach to exhibition curation and art direction. By carefully selecting and arranging the artworks, we aimed to create a balanced and immersive environment.',
    cz: {
      category: 'Vizuální identita',
      services: 'Vizuální identita / Tvorba loga',
      pageDescription: 'Logo a vizuální identita školní dílny Gypri Dílna s ukázkami použití značky na tiskovinách.',
      intro:
        'Součástí projektu byla tvorba promyšleného a výrazného brandingu, který posouvá školní dílnu do nové kapitoly.',
      info: 'K brandingu Gypri Dílny jsem přistoupil komplexně — od loga přes tiskoviny až po vizuální jazyk digitálních rozhraní. Výsledkem je ucelená, moderní a okamžitě rozpoznatelná identita.',
    },
    featuredOnHome: true,
    nextSlug: 'ikaros',
    cover: { src: gypri01, alt: 'GYPRI DÍLNA logo identity in white and teal on dark charcoal' },
    topRight: { src: gypri02, alt: 'GYPRI DÍLNA workshop promotional flyer layout' },
    fullWidth: { src: gypri03, alt: 'GYPRI DÍLNA brand identity presentation' },
    bottomRow: [
      { src: gypri04, alt: 'GYPRI DÍLNA square brand graphic' },
      { src: gypri05, alt: 'GYPRI DÍLNA secondary visual system graphic' },
    ],
  },
  {
    slug: 'ikaros',
    title: 'IKAROS CANSAT',
    pageTitle: 'IKAROS CANSAT - Jakub "Rasken" Raška',
    category: 'Logo Design',
    year: '2024',
    services: 'Logo Design',
    pageDescription: 'See how the IKAROS CanSat team uses its logo on team shirts and in the field.',
    intro:
      "For this project, I've worked closely with the team to deliver a creative solution that aligned with their vision.",
    info: 'In this logo design project, we explored a range of concepts to capture the essence of the brand. The goal was to create a versatile and modern identity that would resonate with them while maintaining a consistent look across various applications such as those cool t-shirts.',
    cz: {
      category: 'Tvorba loga',
      services: 'Tvorba loga',
      pageDescription: 'Podívejte se, jak tým IKAROS CanSat používá své logo na týmových tričkách i v terénu.',
      intro:
        'Na tomto projektu jsem úzce spolupracoval s celým týmem, abychom vytvořili kreativní řešení přesně podle jejich vize.',
      info: 'Při návrhu loga jsme prozkoumali řadu konceptů, abychom vystihli podstatu celého projektu. Cílem bylo vytvořit moderní a univerzální identitu, která tým reprezentuje a skvěle funguje napříč různými aplikacemi — včetně týmových triček.',
    },
    featuredOnHome: true,
    nextSlug: 'h23',
    cover: { src: ikaros01, alt: 'IKAROS CanSat logo on dark blue gradient background' },
    topRight: { src: ikaros02, alt: 'IKAROS team wearing branded navy t-shirts' },
    fullWidth: { src: ikaros03, alt: 'IKAROS CanSat team member holding satellite parachute on field' },
    bottomRow: [
      { src: ikaros04, alt: 'IKAROS Cansat 26 wordmark presentation' },
      { src: ikaros05, alt: 'Back print of IKAROS logo on navy team t-shirt' },
    ],
  },
  {
    slug: 'h23',
    title: 'H23',
    pageTitle: 'H23 - Jakub "Rasken" Raška',
    category: 'Brand Identity',
    year: '2023',
    services: 'Brand Identity / Motion',
    pageDescription: 'A visual identity concept for H23, a fictional Web3 agency, combining clean lines, monochrome graphics and orange accents.',
    intro:
      "H23 emerges in the digital realm as a cutting-edge Web3 agency, characterized by its minimalist, modern, and high-tech ethos. This fictional branding project encapsulates H23's mission to revolutionize the Web3 space with innovative solutions, sleek designs, and futuristic technology.",
    info: "The H23 project was embarked upon to establish a distinctive brand presence in the burgeoning Web3 industry. With a focus on blockchain technology, cryptocurrency, and NFTs, H23 positions itself as a leader in delivering next-generation digital experiences. The brand identity mirrors the agency's forward-thinking approach, incorporating clean lines, a monochromatic color scheme, and high-tech imagery to convey sophistication and innovation.",
    cz: {
      category: 'Vizuální identita',
      services: 'Vizuální identita / Motion',
      pageDescription: 'Návrh vizuální identity fiktivní Web3 agentury H23 spojuje čisté linie, monochromatickou grafiku a oranžové detaily.',
      intro:
        'H23 vstupuje do digitálního světa jako minimalistická, moderní a technologicky pokroková Web3 agentura. Tento konceptuální branding vystihuje její zaměření na čistý design a budoucnost technologií.',
      info: 'Cílem projektu H23 bylo vytvořit výraznou vizuální identitu pro moderní Web3 prostředí. Identita odráží progresivní přístup agentury prostřednictvím čistých linií, kontrastní monochromatické palety s oranžovým akcentem a precizních digitálních detailů.',
    },
    featuredOnHome: false,
    nextSlug: 'geschieden',
    cover: { src: h23_01, alt: 'H23 laptop mockup on matte black hardware with orange screen' },
    topRight: { src: h23_02, alt: 'H23 custom orange pixel glyphs on dark charcoal' },
    fullWidth: { src: h23_03, alt: 'H23 wide brand presentation' },
    bottomRow: [
      { src: h23_04, alt: 'H23 visual identity system graphic' },
      { src: h23_05, alt: 'H23 digital application showcase' },
    ],
  },
  {
    slug: 'geschieden',
    title: 'Geschieden',
    pageTitle: 'Geschieden - Jakub "Rasken" Raška',
    category: 'Editorial Design',
    year: '2021',
    services: 'Editorial Design / Type Design',
    pageDescription: 'Explore the editorial design of Geschieden and the custom typeface created for the publication.',
    intro:
      'In this project, we aimed to blend visual aesthetics with clear, impactful communication.',
    info: 'Geschieden was a project centered on editorial design, paired with custom typeface creation. The challenge was to design a cohesive reading experience while pushing the boundaries of typographic expression. Each design decision was made to support the content while delivering a bold, contemporary look. The result was an editorial piece that seamlessly integrated form and function, showcasing the power of type in conveying the narrative’s tone and message.',
    cz: {
      category: 'Editorial design',
      services: 'Editorial design / Typografie',
      pageDescription: 'Prohlédněte si grafickou úpravu publikace Geschieden a písmo vytvořené přímo pro ni.',
      intro:
        'V tomto projektu jsme propojili silnou vizuální estetiku s jasnou a působivou komunikací.',
      info: 'Geschieden se zaměřil na redakční design v kombinaci s tvorbou vlastního písma. Výzvou bylo vytvořit ucelený čtenářský zážitek a zároveň posunout hranice typografického výrazu. Každé rozhodnutí podporuje obsah a podtrhuje současný, odvážný vizuální charakter publikace.',
    },
    featuredOnHome: false,
    featuredOnMobileOnly: true,
    nextSlug: 'adamax',
    cover: { src: geschieden01, alt: 'Geschieden open editorial publication spread with bold typography' },
    topRight: { src: geschieden02, alt: 'Geschieden typographic specimen open book spread' },
    fullWidth: { src: geschieden03, alt: 'Geschieden editorial publication detail view' },
  },
];
