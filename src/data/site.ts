// Global site metadata, navigation, and contact details.
// Single source of truth for anything that appears in more than one place.

export const site = {
  name: 'Ahmed Osman Fouad',
  shortName: 'A.FOUAD',
  role: 'BIM Coordinator | Infrastructure Engineer',
  title: 'Ahmed Fouad | BIM Coordinator & Infrastructure Engineer',
  url: 'https://ahmed-fouad.netlify.app',
  description:
    'BIM Coordinator and Infrastructure Engineer with 4+ years delivering coordinated road and utility models across 10+ UAE and GCC projects for clients including RTA and Aldar. ISO 19650, EIR compliance, BEP/MIDP, federated coordination, and Dynamo/C# automation.',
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
  location: 'Dubai, UAE',
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Skills', href: '#skills' },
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
  { label: 'X (Twitter)', href: 'https://x.com/Ahmd_0sman', icon: 'fa6-brands:x-twitter' },
  { label: 'Facebook', href: 'https://www.facebook.com/Ahmd0sman/', icon: 'fa6-brands:facebook-f' },
  { label: 'Instagram', href: 'https://www.instagram.com/ahmd0sman/', icon: 'fa6-brands:instagram' },
];

export const hero = {
  eyebrow: ['BIM Coordinator', 'Infrastructure', 'Dubai, UAE'],
  name: ['Ahmed Osman', 'Fouad'],
  lede:
    'I coordinate road and utility models across disciplines so drawings reach site without clashes. I’m now on the consultant side with Parsons, overseeing contractor BIM delivery on RTA projects.',
  // Headline evidence from the CV, shown as a drawing title block.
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
  // The two sides of a BIM submission this career has covered.
  sides: [
    {
      label: 'Delivery side',
      period: '2022 – 2026',
      summary: 'Modelling, coordinating and issuing: Civil 3D utility and road models, federated clash detection, shop drawings, and BEP/MIDP authoring.',
      firms: ['Trojan Construction Group', 'SSH International', 'Innovo Group'],
    },
    {
      label: 'Oversight side',
      period: '2026 – now',
      summary: 'Reviewing and enforcing: EIR and ISO 19650 compliance, BIM mobilization plans, LOD 400/500 checks, and review comments with corrective actions.',
      firms: ['Parsons, for RTA'],
    },
  ],
  competencies: [
    'ISO 19650 information management',
    'EIR compliance',
    'BEP, MIDP, TIDP',
    'CDE management (ACC, Asite)',
    'Federated model coordination',
    'Clash detection and resolution',
    'BIM QA/QC and model auditing',
    'LOD 300/400/500',
    'Wet and dry utility modelling',
    'Roadworks and grading',
    'Shop drawings and as-builts',
    'Dynamo and C# automation',
  ],
} as const;

export const footer = {
  // Year is resolved at build time so the notice never goes stale.
  copyright: `© ${new Date().getFullYear()} Ahmed Fouad. All rights reserved.`,
  tagline: 'Built with passion for BIM & Design Infrastructure',
} as const;
