export type SkillLevel = 'Expert' | 'Advanced' | 'Working';

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillGroup {
  title: string;
  icon: string; // astro-icon name (fa6-solid)
  motion: 'floating' | 'floating-slow' | 'floating-reverse';
  skills: Skill[];
}

// Levels replace the old percentages: Expert = daily lead tool, Advanced =
// regular production use, Working = used on projects when needed.
// Civil 3D, Navisworks and Dynamo lead their groups as core tools.
export const skillGroups: SkillGroup[] = [
  {
    title: 'BIM & Modelling',
    icon: 'fa6-solid:cube',
    motion: 'floating',
    skills: [
      { name: 'Civil 3D', level: 'Expert' },
      { name: 'Navisworks Manage', level: 'Expert' },
      { name: 'AutoCAD', level: 'Expert' },
      { name: 'Civil 3D Part Builder', level: 'Advanced' },
      { name: 'Revit', level: 'Working' },
      { name: 'Inventor', level: 'Working' },
    ],
  },
  {
    title: 'Automation & Information Management',
    icon: 'fa6-solid:diagram-project',
    motion: 'floating-reverse',
    skills: [
      { name: 'Dynamo', level: 'Expert' },
      { name: 'Autodesk Construction Cloud (ACC)', level: 'Expert' },
      { name: 'Sheet Set Manager (SSM)', level: 'Expert' },
      { name: 'Asite', level: 'Advanced' },
      { name: 'C#', level: 'Working' },
      { name: 'Autodesk Forma', level: 'Working' },
    ],
  },
  {
    title: 'Coordination & Standards',
    icon: 'fa6-solid:compass-drafting',
    motion: 'floating-slow',
    skills: [
      { name: 'Federated Coordination & Clash Detection', level: 'Expert' },
      { name: 'Shop Drawings & As-builts', level: 'Expert' },
      { name: 'ISO 19650 Information Management', level: 'Advanced' },
      { name: 'EIR Compliance, BEP, MIDP & TIDP', level: 'Advanced' },
      { name: 'BIM QA/QC & Model Auditing', level: 'Advanced' },
      { name: '4D Construction Simulation', level: 'Advanced' },
    ],
  },
  {
    title: 'Engineering & Reporting',
    icon: 'fa6-solid:chart-line',
    motion: 'floating',
    skills: [
      { name: 'Microsoft Office', level: 'Expert' },
      { name: 'SewerGEMS', level: 'Advanced' },
      { name: 'Quantity Take-offs (Cut/Fill)', level: 'Advanced' },
      { name: 'WaterGEMS', level: 'Working' },
      { name: 'Power BI', level: 'Working' },
    ],
  },
];

export interface ProcessStep {
  title: string;
  description: string;
}

export const process: ProcessStep[] = [
  {
    title: 'Requirements & BIM Planning',
    description:
      'Reviewing the EIR and project scope, then setting up the BEP, MIDP/TIDP, and CDE workflows the team delivers against.',
  },
  {
    title: '3D Modelling & BIM Setup',
    description:
      'Creating detailed 3D models in Civil 3D with proper standards, styles, and project templates.',
  },
  {
    title: 'Coordination & Clash Detection',
    description:
      'Federating discipline models in Navisworks Manage, running clash detection, and resolving issues with MEP, architectural, and structural teams.',
  },
  {
    title: 'Shop Drawings & Layout Sheets',
    description:
      'Producing precise, construction-ready shop drawings and detailed layout sheets aligned with BIM models.',
  },
  {
    title: 'QA/QC & Delivery',
    description:
      'Auditing models against LOD and EIR requirements, then issuing coordinated models, shop drawings, and as-builts through the CDE.',
  },
];
