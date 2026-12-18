// Grouped exactly as in the CV's Technical Skills section.
export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'BIM & Modelling',
    skills: ['Civil 3D', 'AutoCAD', 'Revit', 'Navisworks Manage', 'Inventor', 'Civil 3D Part Builder'],
  },
  {
    title: 'Automation & Information Management',
    skills: ['Dynamo', 'C#', 'Autodesk Construction Cloud (ACC)', 'Asite', 'Autodesk Forma', 'Sheet Set Manager'],
  },
  {
    title: 'Engineering & Reporting',
    skills: ['WaterGEMS', 'SewerGEMS', 'Power BI', 'Microsoft Office'],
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
    title: '3D Modeling & BIM Setup',
    description:
      'Creating detailed 3D models in Civil3D with proper standards, families, and project templates.',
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
