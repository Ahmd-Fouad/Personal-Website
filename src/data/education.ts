export const education = {
  academic: {
    icon: 'fa6-solid:graduation-cap',
    title: 'Academic Education',
    degree: 'BSc Civil Engineering',
    meta: 'Zagazig University, Egypt | 2017 - 2022',
    grade: 'Grade: Very Good with Honours (84.6%)',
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
    subject: 'Complete water-cycle system',
    grade: 'Grade: Excellent',
    points: [
      'Collection, purification, distribution and sewage treatment, designed using AutoCAD, SewerGEMS, WaterCAD, Civil 3D and ArcGIS.',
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
