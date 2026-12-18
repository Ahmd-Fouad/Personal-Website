// Global site metadata, navigation, and contact details.
// Single source of truth for anything that appears in more than one place.

export const site = {
  name: 'Ahmed Osman Fouad',
  shortName: 'A.FOUAD',
  role: 'BIM Coordinator | Infrastructure Engineer',
  title: 'Ahmed Fouad | BIM Coordinator & Infrastructure Engineer',
  url: 'https://ahmed-fouad.netlify.app',
  // Kept under ~160 characters so search results show it in full.
  description:
    'BIM Coordinator and Infrastructure Engineer in Dubai: 4+ years of ISO 19650 BIM delivery for roads and utilities on 10+ UAE and GCC projects for RTA and Aldar.',
  keywords:
    'Ahmed Fouad, BIM Coordinator, Infrastructure Engineer, Civil Engineer, ISO 19650, EIR, BEP, MIDP, CDE, Clash Detection, BIM QA/QC, Wet Utilities, Dry Utilities, Roadworks, Dynamo, C#, Civil 3D, Navisworks, Revit, ACC, Asite, RTA, Aldar, Dubai, UAE, GCC Projects, BIM Infrastructure',
  author: 'Ahmed Fouad',
  googleSiteVerification: 'NCm2X4ABNu66XOHAQMHYevCKYvW5QCOu0kex3LxWbGw',
  cvPath: '/cv.pdf',
  cvDownloadName: 'Ahmed-Fouad_BIM-Coordinator_CV.pdf',
} as const;

export const contact = {
  email: 'Ahmd.O.Fouad@gmail.com',
  phone: '+971562959168',
  phoneDisplay: '+971 56 295 9168',
  location: 'Dubai, UAE',
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export interface SocialLink {
  label: string;
  href: string;
  icon: string; // astro-icon name
}

export const socials: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ahmd-fouad', icon: 'fa6-brands:linkedin-in' },
  { label: 'GitHub', href: 'https://github.com/Ahmd-Fouad', icon: 'fa6-brands:github' },
];

export const hero = {
  // Only line above the name.
  location: 'Dubai, UAE',
  name: 'Ahmed Osman Fouad',
  title: 'BIM Coordinator & Infrastructure Engineer',
  tagline:
    'Coordinating ISO 19650 BIM delivery for roads and wet & dry utilities — from contractor-side modelling and shop drawings on Aldar and Modon projects to consultant-side oversight of RTA projects in Dubai.',
  // Proof strip under the hero: value + one short line each.
  proof: [
    { value: '4+ years', label: 'Infrastructure experience' },
    { value: '10+ projects', label: 'Across the UAE and GCC' },
    { value: 'Parsons / RTA', label: 'Consultant-side BIM oversight' },
  ],
} as const;

// Headline figures from the CV, shown as a drawing title block under the
// road cross-section.
export const titleBlock = {
  record: [
    { value: '500+', label: 'Clashes resolved before submission' },
    { value: '300+', label: 'Shop drawings delivered' },
    { value: '~35%', label: 'Less modelling time with Dynamo' },
    { value: '10+', label: 'Infrastructure projects in the UAE & GCC' },
  ],
  now: { label: 'Now', value: 'Parsons · RTA', note: 'Consultant-side BIM oversight' },
} as const;

export const about = {
  paragraphs: [
    'I’m a BIM Coordinator and Infrastructure Engineer with 4+ years of experience delivering coordinated road and utility models across 10+ major infrastructure projects in the UAE and GCC, for clients including RTA and Aldar.',
    'I bring a rare combination of contractor-side BIM delivery and consultant-side oversight. My work covers EIR compliance, BEP and MIDP preparation and review, federated model coordination, CDE workflows in ACC and Asite, and BIM QA/QC under ISO 19650. Today I review contractor deliverables for LOD 400/500 compliance on RTA projects in Dubai.',
    'I build Dynamo and C# automation that has cut modelling time by ~35% and production time by ~30%, and I use Civil 3D, Navisworks Manage, Revit, and Inventor to turn complex infrastructure into coordinated, buildable models.',
  ],
  highlights: [
    { value: '10+', label: 'Projects Delivered' },
    { value: '4+', label: 'Years Experience' },
    { value: '500+', label: 'Clashes Resolved' },
    { value: '300+', label: 'Shop Drawings' },
  ],
} as const;

export const footer = {
  // Year is resolved at build time so the notice never goes stale.
  copyright: `© ${new Date().getFullYear()} Ahmed Fouad. All rights reserved.`,
  tagline: 'Built with passion for BIM & Infrastructure Design',
} as const;
