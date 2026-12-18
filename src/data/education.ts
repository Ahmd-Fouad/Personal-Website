export interface Credential {
  name: string;
  issuer: string;
  year?: string;
  verifyUrl?: string;
}

export const education = {
  academic: {
    icon: 'fa6-solid:graduation-cap',
    title: 'Academic Education',
    degree: 'BSc Civil Engineering',
    meta: 'Zagazig University, Egypt | 2017 - 2022',
    grade: 'Grade: Very Good with Honours (84.6%)',
    description:
      'Specialized in wet utility design and sanitary infrastructure projects, including water and wastewater treatment plants.',
    languages: ['Arabic (Native)', 'English (Advanced, C1)', 'French (Basic)'],
  },
  // Certifications (issued credentials) are kept apart from training
  // courses. Add `year` and `verifyUrl` once each credential is confirmed.
  certifications: {
    icon: 'fa6-solid:certificate',
    title: 'Certifications',
    items: [
      { name: 'Autodesk Certified Professional: Civil 3D', issuer: 'Autodesk' },
      { name: 'Autodesk Certified Professional: Navisworks', issuer: 'Autodesk' },
      { name: 'Autodesk Certified Professional: ACC', issuer: 'Autodesk' },
      { name: 'EF SET English Certificate, C1 Advanced', issuer: 'EF SET' },
    ] as Credential[],
  },
  courses: {
    icon: 'fa6-solid:book-open',
    title: 'Courses & Training',
    items: [
      'BIM Coordination Diploma (Niqat Global)',
      'Advanced Dynamo for Civil 3D (Autodesk)',
      'Advanced Civil 3D, Advanced Navisworks Manage, Revit Coordination Workshop (Niqat Global)',
      'Web Development Diploma (Route Academy), supporting BIM tool development',
    ],
  },
  graduation: {
    icon: 'fa6-solid:graduation-cap',
    title: 'Graduation Project',
    subject: 'Complete Water-Cycle System',
    grade: 'Grade: Excellent',
    points: [
      'Designed a complete water cycle system covering collection, purification, distribution, and sewage treatment processes.',
      'Developed water and wastewater networks to transport treated water from the source to consumers and collect sewage for treatment.',
      'Integrated Water Treatment Plant (WTP) and Wastewater Treatment Plant (WWTP) designs to ensure sustainable reuse and safe disposal.',
      'Utilized AutoCAD, Civil 3D, SewerGEMS, WaterCAD, and ArcGIS for modelling, analysis, and hydraulic design.',
    ],
  },
} as const;

export interface VideoSlide {
  src: string;
  /** Visible title over the cover and in the player's accessible name. */
  title: string;
  /** Short line under the title: project / tool / what it shows. */
  subtitle: string;
  /** Second used as the cover frame (media fragment), before playback. */
  coverTime: number;
}

// Showreel videos (hosted on Supabase, as in the original site). They are
// click-to-play: nothing autoplays, and only the cover frame loads when the
// reel comes near the viewport.
const videoBase = 'https://oqqysohprgrosthyejeg.supabase.co/storage/v1/object/public/my%20website%20videos/';

export const videoSlides: VideoSlide[] = [
  {
    src: `${videoBase}Sadiyaat%20lagoon.mp4`,
    title: 'Saadiyat Lagoons: utilities model walkthrough',
    subtitle: 'Wet and dry utilities, Civil 3D + Navisworks',
    coverTime: 20,
  },
  {
    src: `${videoBase}PDA%2001.mp4`,
    title: '4D construction-sequencing simulation',
    subtitle: 'Utility networks phased in Navisworks TimeLiner',
    coverTime: 13,
  },
  {
    src: `${videoBase}PDA%2002.mp4`,
    title: 'Roads and utilities model drive-through',
    subtitle: 'Federated road corridor and utility networks',
    coverTime: 4.5,
  },
  {
    src: `${videoBase}Freelace.mp4`,
    title: 'Freelance: building model from photos',
    subtitle: 'Jeddah development, images turned into a 3D model',
    coverTime: 2.5,
  },
];
