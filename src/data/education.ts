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
  certifications: {
    icon: 'fa6-solid:certificate',
    title: 'Certifications & Courses',
    items: [
      'Autodesk Certified Professional: Civil 3D',
      'Autodesk Certified Professional: Navisworks',
      'Autodesk Certified Professional: ACC',
      'BIM Coordination Diploma (Niqat Global)',
      'Advanced Dynamo for Civil 3D (Autodesk)',
      'Advanced Civil 3D, Advanced Navisworks Manage, Revit Coordination Workshop (Niqat Global)',
      'EF SET English Certificate, C1 Advanced',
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
      'Utilized AutoCAD, Civil 3D, SewerGEMS, WaterCAD, and ArcGIS for modeling, analysis, and hydraulic design.',
    ],
  },
} as const;

export interface VideoSlide {
  src: string;
  label: string;
}

// Showreel videos (hosted on Supabase, as in the original site).
export const videoSlides: VideoSlide[] = [
  {
    src: 'https://oqqysohprgrosthyejeg.supabase.co/storage/v1/object/public/my%20website%20videos/Sadiyaat%20lagoon.mp4',
    label: 'Saadiyat Lagoons walkthrough',
  },
  {
    src: 'https://oqqysohprgrosthyejeg.supabase.co/storage/v1/object/public/my%20website%20videos/PDA%2001.mp4',
    label: 'Project design animation 01',
  },
  {
    src: 'https://oqqysohprgrosthyejeg.supabase.co/storage/v1/object/public/my%20website%20videos/PDA%2002.mp4',
    label: 'Project design animation 02',
  },
  {
    src: 'https://oqqysohprgrosthyejeg.supabase.co/storage/v1/object/public/my%20website%20videos/Freelace.mp4',
    label: 'Freelance project reel',
  },
];
