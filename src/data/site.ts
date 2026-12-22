import archive01 from '../assets/images/archive/archive-01-try-it.jpg';
import archive02 from '../assets/images/archive/archive-02-radial.jpg';
import archive03 from '../assets/images/archive/archive-03-eye-glyphs.jpg';
import archive04 from '../assets/images/archive/archive-04-tape.jpg';
import archive05 from '../assets/images/archive/archive-05-casa-minimalista.png';
import archive06 from '../assets/images/archive/archive-06-bossa-nova.jpg';
import portrait from '../assets/images/about/portrait.jpg';
import type { ImageMetadata } from 'astro';

export const SITE = {
  title: 'Jakub "Rasken" Raška — Logo Design & Engineering',
  heroHeading: 'JAKUB "RASKEN" RAŠKA',
  description:
    'Building bold logos, brand identities, and AI-first software — from first sketch to production. Independent designer & developer based in Brno.',
  url: 'https://jakubrasken.com',
  ogImage: '/og-image.png',
  email: 'jakub.rasken@gmail.com',
  phone: '+420 607 490 785',
  linkedin: 'https://www.linkedin.com/in/jakub-raska',
  github: 'https://github.com/JakubRasken',
  location: 'Brno, Czechia',
  timezone: 'Europe/Prague',
};

export const STATS = [
  { value: '05', label: 'Design Works' },
  { value: '11', label: 'Code Builds' },
  { value: '05+', label: 'Years' },
];

export const NAV_ITEMS = [
  { index: '01', label: 'HOME', href: '/' },
  { index: '02', label: 'CODING', href: '/coding/' },
  { index: '03', label: 'DESIGN', href: '/design/' },
  { index: '04', label: 'ABOUT', href: '/about/' },
];

export const SOCIAL_LINKS = [
  { name: 'Instagram', icon: 'instagram' as const, href: 'https://www.instagram.com/_jakubraska/' },
  { name: 'GitHub', icon: 'github' as const, href: 'https://github.com/JakubRasken' },
  { name: 'X', icon: 'x' as const, href: 'https://x.com/jakub_rassky' },
  { name: 'LinkedIn', icon: 'linkedin' as const, href: 'https://www.linkedin.com/in/jakub-raska' },
  { name: 'WhatsApp', icon: 'whatsapp' as const, href: 'https://wa.me/420607490785' },
];

export interface ArchiveItem {
  image: ImageMetadata;
  title: string;
  titleCz: string;
  year: string;
  alt: string;
  slug?: string;
}

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    image: archive01,
    title: 'TRY IT — Kinetic Type',
    titleCz: 'TRY IT — Kinetická typografie',
    year: '2024',
    alt: 'TRY IT typographic motion experiment',
  },
  {
    image: archive04,
    title: 'Linear Turntable Concept',
    titleCz: 'Koncept lineárního gramofonu',
    year: '2024',
    alt: 'Minimal industrial audio hardware concept',
  },
  {
    image: archive03,
    title: 'H23 — Pixel Glyph Study',
    titleCz: 'H23 — Studie pixelových glyfů',
    year: '2023',
    alt: 'Monochrome portrait with H23 orange pixel glyphs',
    slug: 'h23',
  },
  {
    image: archive05,
    title: 'Casa Minimalista UI',
    titleCz: 'Casa Minimalista UI',
    year: '2023',
    alt: 'Casa Minimalista tablet interface mockup',
  },
  {
    image: archive02,
    title: 'Radial Grid Study',
    titleCz: 'Radiální geometrická studie',
    year: '2023',
    alt: 'Radial geometric pattern study',
  },
  {
    image: archive06,
    title: 'Bossa Nova — 70 Classic Hits',
    titleCz: 'Bossa Nova — 70 Classic Hits',
    year: '2022',
    alt: 'Bossa Nova 70 Classic Hits editorial cover',
  },
];

export const ABOUT = {
  periodStart: '2007',
  periodEnd: 'Present',
  portrait,
  portraitAlt: 'Jakub "Rasken" Raška portrait',
  bio: "Interfaces designer, Creative Director at Company.co (16'—present). Co-founder of 1988, a hardware art focused company.",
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
};
