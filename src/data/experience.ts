export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
  keyProjects?: string[];
}

// Content sourced from the CV (public/cv.pdf).
export const experience: Experience[] = [
  {
    company: 'Parsons Corporation',
    role: 'BIM Coordinator (Consultant)',
    period: 'Jul 2026 - Present',
    location: 'Dubai, UAE',
    points: [
      'Oversee BIM implementation across RTA infrastructure projects, monitoring contractor compliance with EIR, ISO 19650, and contractual BIM requirements.',
      'Review contractors’ BIM Mobilization Plans and information delivery schedules, and coordinate BEP preparation and submission.',
      'Monitor LOD 400/500 compliance, CDE workflows, and information exchange procedures.',
      'Lead BIM coordination meetings, track implementation progress, and issue technical review comments with corrective actions.',
    ],
    keyProjects: [
      'R1121-PK01: Development of the Junction Between Al Khail Road and Hessa Street (RTA)',
      'R1121-PK02: Development of Access to Jumeirah Village Circle from Hessa Street (RTA)',
    ],
  },
  {
    company: 'Innovo Group',
    role: 'BIM Coordinator',
    period: 'May 2025 - Jul 2026',
    location: 'Abu Dhabi, UAE',
    points: [
      'Led infrastructure BIM coordination for major Abu Dhabi developments, covering roads, grading, wet and dry utilities, and architectural and MEP interfaces.',
      'Prepared and maintained BIM Execution Plans (BEP) and Master Information Delivery Plans (MIDP) per ISO 19650 and Aldar EIR v3.0.',
      'Coordinated federated models across five disciplines, resolving 500+ clashes before client submissions.',
      'Built roadworks and rough-grading models, extracted cut/fill quantities, and streamlined shop-drawing creation and batch publishing with Sheet Set Manager.',
      'Managed model review, issue tracking, and CDE workflows in Navisworks Manage and ACC.',
    ],
    keyProjects: ['Qasr Al-Jurf (Phase 3B), Abu Dhabi', 'Al-Sader, Abu Dhabi'],
  },
  {
    company: 'SSH International',
    role: 'Infrastructure Design & BIM Engineer',
    period: 'Feb 2024 - Apr 2025',
    location: 'Cairo, Egypt (Gulf projects)',
    points: [
      'Designed sewerage, stormwater, potable water, and irrigation networks in SewerGEMS and WaterGEMS.',
      'Built detailed Civil 3D wet and dry utility models and ran Navisworks review cycles for clash detection and resolution.',
      'Delivered 300+ shop drawings across wet utilities, dry utilities, and roadworks, reducing potential RFIs.',
      'Developed 15+ Dynamo scripts for Civil 3D, cutting manual modelling time by ~35%.',
    ],
    keyProjects: [
      'Montage Wadi Safar, Riyadh, Saudi Arabia',
      'S5 Development, Sabah Al-Ahmad, Kuwait',
      'Mina Al Arab, Ras Al Khaimah, UAE',
    ],
  },
  {
    company: 'Trojan Construction Group',
    role: 'BIM Infrastructure Engineer',
    period: 'Nov 2022 - Feb 2024',
    location: 'Cairo, Egypt (Gulf projects)',
    points: [
      'Modelled complete wet and dry utility networks in Civil 3D to LOD 400 across three Abu Dhabi master developments.',
      'Produced coordinated 2D shop drawings, resolving model discrepancies before issue.',
      'Automated repetitive Civil 3D tasks with custom Dynamo scripts, cutting production time by ~30%.',
      'Delivered a clash-free federated model in Navisworks Manage and a 4D construction-sequencing simulation.',
    ],
    keyProjects: ['Baniyas West, Abu Dhabi', 'BalGhaiylam, Abu Dhabi', 'Saadiyat Lagoons, Abu Dhabi'],
  },
];
