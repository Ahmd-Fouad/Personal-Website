export interface Skill {
  name: string;
  level: number;
}

export interface SkillGroup {
  title: string;
  icon: string; // astro-icon name (fa6-solid)
  motion: 'floating' | 'floating-slow' | 'floating-reverse';
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'BIM & Modelling',
    icon: 'fa6-solid:cube',
    motion: 'floating',
    skills: [
      { name: 'Civil 3D', level: 85 },
      { name: 'Navisworks Manage', level: 90 },
      { name: 'Revit', level: 75 },
      { name: 'AutoCAD', level: 95 },
      { name: 'Inventor', level: 70 },
      { name: 'Civil 3D Part Builder', level: 80 },
    ],
  },
  {
    title: 'Automation & Information Management',
    icon: 'fa6-solid:diagram-project',
    motion: 'floating-reverse',
    skills: [
      { name: 'Dynamo', level: 90 },
      { name: 'C#', level: 70 },
      { name: 'Autodesk Construction Cloud (ACC)', level: 95 },
      { name: 'Asite', level: 80 },
      { name: 'Autodesk Forma', level: 65 },
      { name: 'Sheet Set Manager (SSM)', level: 90 },
    ],
  },
  {
    title: 'Coordination & Standards',
    icon: 'fa6-solid:compass-drafting',
    motion: 'floating-slow',
    skills: [
      { name: 'ISO 19650 Information Management', level: 85 },
      { name: 'EIR Compliance, BEP, MIDP & TIDP', level: 85 },
      { name: 'Federated Coordination & Clash Detection', level: 90 },
      { name: 'BIM QA/QC & Model Auditing', level: 85 },
      { name: 'Shop Drawings & As-builts', level: 90 },
      { name: '4D Construction Simulation', level: 85 },
    ],
  },
  {
    title: 'Engineering & Reporting',
    icon: 'fa6-solid:chart-line',
    motion: 'floating',
    skills: [
      { name: 'WaterGEMS', level: 75 },
      { name: 'SewerGEMS', level: 80 },
      { name: 'Quantity Take-offs (Cut/Fill)', level: 80 },
      { name: 'Power BI', level: 70 },
      { name: 'Microsoft Office', level: 95 },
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
