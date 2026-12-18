import type { ImageMetadata } from 'astro';

// Cover images (optimized at build by astro:assets / Sharp)
import montage from '../assets/images/montage.jpg';
import mina from '../assets/images/Mina Al Arab.jpg';
import s5 from '../assets/images/s5.jpeg';
import baniyas from '../assets/images/Baniyas West.png';
import saadiyat from '../assets/images/Saadiyat-Lagoons.png';
import balGhaiylam from '../assets/images/Bal Ghaiylam.png';
import shura from '../assets/images/shura island.png';
import alSader from '../assets/images/projects/al-sader.png';
import alJurf from '../assets/images/projects/al-jurf-phase-3b.png';
import r1121Pk01 from '../assets/images/projects/r1121-1-al-khail-hessa.jpg';
import r1121Pk02 from '../assets/images/projects/r1121-2-jvc-access.jpg';

// Where a cover image comes from, shown as a caption so visitors can tell the
// developer's marketing renders apart from my own model and drawing work.
export const imageCredits = {
  developerRender: 'Developer’s project render, shown for context',
  rtaVisual: 'Project visualisation from the RTA contract documents',
} as const;

export interface ProjectHighlight {
  label: 'Scope' | 'Standards' | 'Coordination' | 'Deliverables' | 'Outcome';
  text: string;
}

// Every cover image is a local asset run through Astro's image pipeline
// (astro:assets / Sharp), so `image` is always resolved ImageMetadata.
export interface Project {
  id: number; // maps to the original data-project id / modal
  title: string;
  modalTitle?: string; // when the modal heading differs from the card
  image: ImageMetadata;
  /** Caption naming the image source (developer render, RTA visual, my work). */
  imageCredit: string;
  /** Stretch the whole cover image to fill the detail popup instead of cropping it. */
  modalImageFit?: 'stretch';
  location: string;
  companyShort: string; // shown on the card
  company: string; // shown in the modal details
  role: string;
  /** Employment period with that company, e.g. 2022–2024. */
  period: string;
  description: string;
  /** 3–4 project-specific points: scope, standards, deliverables, outcome. */
  highlights: ProjectHighlight[];
}

const parsons = { companyShort: 'Parsons', company: 'Parsons Corporation', role: 'BIM Coordinator', period: '2026–Present' };
const innovo = { companyShort: 'Innovo Group', company: 'Innovo Group', role: 'BIM Coordinator', period: '2025–2026' };
const ssh = { companyShort: 'SSH', company: 'SSH International', role: 'Infrastructure Design & BIM Engineer', period: '2024–2025' };
const trojan = { companyShort: 'Trojan', company: 'Trojan Construction Group', role: 'BIM Infrastructure Engineer', period: '2022–2024' };

// New projects first; previous project order remains preserved.
export const projects: Project[] = [
  {
    id: 10,
    title: 'Hessa Junction',
    modalTitle: 'R1121-PK01: Development of the Junction Between Al Khail Road and Hessa Street',
    image: r1121Pk01,
    imageCredit: imageCredits.rtaVisual,
    modalImageFit: 'stretch',
    location: 'Dubai, UAE',
    ...parsons,
    description:
      'Contract R1121-PK01 for Dubai’s Roads and Transport Authority (RTA) develops the junction between Hessa Street and Al Khail Road. Parsons is the consultant overseeing the contractor’s BIM delivery.',
    highlights: [
      { label: 'Scope', text: 'Road corridors and ramps, bridges, an underpass, and wet and dry utilities segregated by authority.' },
      { label: 'Standards', text: 'Contractor delivery checked against the EIR and ISO 19650: an LOD 400 construction model and an LOD 500 as-built and asset information model.' },
      { label: 'Deliverables', text: 'Reviews of the contractor’s BIM Mobilization Plan, BEP and information delivery schedule; monitoring of CDE workflows and information exchange.' },
      { label: 'Outcome', text: 'I lead the BIM coordination meetings, track implementation progress, and issue technical review comments with corrective actions.' },
    ],
  },
  {
    id: 11,
    title: 'JVC Access',
    modalTitle: 'R1121-PK02: Development of Access to Jumeirah Village Circle from Hessa Street',
    image: r1121Pk02,
    imageCredit: imageCredits.rtaVisual,
    modalImageFit: 'stretch',
    location: 'Dubai, UAE',
    ...parsons,
    description:
      'Contract R1121-PK02 for RTA improves access to Jumeirah Village Circle from Hessa Street, between Al Khail Road and Sheikh Mohammed Bin Zayed Road. Parsons is the consultant overseeing the contractor’s BIM delivery.',
    highlights: [
      { label: 'Scope', text: 'The IC02 and IC05 interchanges and their bridges, the IC4-UP1 underpass, road corridors, and eleven utility networks (four wet, seven dry) in one federated model georeferenced to Dubai Local TM.' },
      { label: 'Standards', text: 'Contractor delivery checked against the EIR and ISO 19650, with LOD 400 construction and LOD 500 as-built requirements.' },
      { label: 'Deliverables', text: 'Reviews of the contractor’s BIM Mobilization Plan, BEP and information delivery schedule; monitoring of CDE workflows and information exchange.' },
      { label: 'Outcome', text: 'I lead the BIM coordination meetings, track implementation progress, and issue technical review comments with corrective actions.' },
    ],
  },
  {
    id: 8,
    title: 'Al-Sader',
    modalTitle: 'Al-Sader National Housing',
    image: alSader,
    imageCredit: imageCredits.developerRender,
    location: 'Abu Dhabi, UAE',
    ...innovo,
    description:
      'Al-Sader National Housing is a large-scale infrastructure development in Abu Dhabi, delivered by Aldar Projects for the Abu Dhabi Housing Authority (ADHA): a residential community of 840 plots and 800 villas across 209.41 hectares.',
    highlights: [
      { label: 'Scope', text: 'Roads, streetscapes, sidewalks, cycle tracks, stormwater, sewerage, water, electrical and telecom networks.' },
      { label: 'Standards', text: 'BEP and MIDP prepared and maintained per ISO 19650 and Aldar EIR v3.0; property sets assigned so model elements carry the required information.' },
      { label: 'Deliverables', text: 'The MIDP of model deliverables and responsibilities, BEP updates, and drawing sets organised and batch-published with Sheet Set Manager.' },
      { label: 'Outcome', text: 'Federated coordination across disciplines, part of the 500+ clashes I resolved before client submissions at Innovo.' },
    ],
  },
  {
    id: 9,
    title: 'Qasr Al-Jurf (Phase 3B)',
    image: alJurf,
    imageCredit: imageCredits.developerRender,
    location: 'Abu Dhabi, UAE',
    ...innovo,
    description:
      'Qasr Al-Jurf (Phase 3B) is an infrastructure development in Ghantoot, Abu Dhabi, within IMKAN’s Al Jurf coastal community. It covers approximately 226,547 m² of villas, apartment buildings, townhouses and retail areas.',
    highlights: [
      { label: 'Scope', text: 'Model coordination for the roads, utilities and infrastructure networks serving Phase 3B.' },
      { label: 'Standards', text: 'Information managed under ISO 19650 workflows in ACC, with model data and drawing outputs reviewed for consistency.' },
      { label: 'Deliverables', text: 'Shop drawings, coordination drawings and as-built documentation.' },
      { label: 'Outcome', text: 'Federated coordination across disciplines, part of the 500+ clashes I resolved before client submissions at Innovo.' },
    ],
  },
  {
    id: 5,
    title: 'Montage Wadi Safar',
    image: montage,
    imageCredit: imageCredits.developerRender,
    location: 'Riyadh, Saudi Arabia',
    ...ssh,
    description:
      'Montage Wadi Safar is a luxury development in the Wadi Safar area of Riyadh, with villas, hospitality and resort amenities.',
    highlights: [
      { label: 'Scope', text: 'Detailed 3D models of all utility networks and roads.' },
      { label: 'Standards', text: 'Delivery planned with a TIDP and Sheet Set Manager; Dynamo used to assign property sets to every model element.' },
      { label: 'Deliverables', text: 'Coordinated models and sheets issued through ACC, plus the MIDP and utilities cross sections shown in the Visual Portfolio.' },
      { label: 'Outcome', text: 'Clash-free models checked in Navisworks; part of the 300+ shop drawings and 15+ Dynamo scripts (~35% less manual modelling time) I delivered at SSH.' },
    ],
  },
  {
    id: 7,
    title: 'Mina Al Arab',
    image: mina,
    imageCredit: imageCredits.developerRender,
    location: 'Ras Al Khaimah, UAE',
    ...ssh,
    description:
      'Mina Al Arab is a waterfront community in Ras Al Khaimah, with beaches, landscaped areas and residential developments.',
    highlights: [
      { label: 'Scope', text: '2D and 3D models of the wet utilities and roads, including the utilities corridor shown in the Visual Portfolio.' },
      { label: 'Coordination', text: 'Coordinated with the other disciplines in ACC and checked in Navisworks to zero clashes before issue.' },
      { label: 'Deliverables', text: 'Detailed shop drawing sheets for utilities and roads.' },
      { label: 'Outcome', text: 'Zero-clash models at issue; part of the 300+ shop drawings I delivered at SSH, reducing potential RFIs.' },
    ],
  },
  {
    id: 6,
    title: 'S5 Development',
    image: s5,
    imageCredit: imageCredits.developerRender,
    location: 'Sabah Al-Ahmad, Kuwait',
    ...ssh,
    description:
      'S5 Development is a residential zone within Sabah Al-Ahmad Residential City, Kuwait, with organised layouts, wide roads and the infrastructure that serves them.',
    highlights: [
      { label: 'Scope', text: '2D and 3D models of the wet utilities and roads.' },
      { label: 'Coordination', text: 'Coordinated with the other disciplines in ACC and checked in Navisworks to zero clashes before issue.' },
      { label: 'Deliverables', text: 'Detailed shop drawing sheets for utilities and roads.' },
      { label: 'Outcome', text: 'Zero-clash models at issue; part of the 300+ shop drawings I delivered at SSH, reducing potential RFIs.' },
    ],
  },
  {
    id: 2,
    title: 'Baniyas West',
    image: baniyas,
    imageCredit: imageCredits.developerRender,
    location: 'Abu Dhabi, UAE',
    ...trojan,
    description:
      'Baniyas West is a waterfront community by the Abu Dhabi Housing Authority, with over 4,000 villas along canals for UAE citizens.',
    highlights: [
      { label: 'Scope', text: 'Detailed wet utilities for Zone 3: sewer, storm, irrigation and potable water.' },
      { label: 'Standards', text: 'Modelled in Civil 3D to LOD 400.' },
      { label: 'Deliverables', text: 'Clash-free 2D models for Zone 3 and installed long-section profiles for the wet utility networks.' },
      { label: 'Outcome', text: 'All clashes between sewer, storm, irrigation and potable water resolved before issue.' },
    ],
  },
  {
    id: 1,
    title: 'Saadiyat Lagoons',
    image: saadiyat,
    imageCredit: imageCredits.developerRender,
    location: 'Abu Dhabi, UAE',
    ...trojan,
    description:
      'Saadiyat Lagoons is a residential community on Saadiyat Island, Abu Dhabi, set among mangroves and lagoons.',
    highlights: [
      { label: 'Scope', text: 'Wet and dry utilities for Cluster 1A.' },
      { label: 'Standards', text: 'Modelled in Civil 3D to LOD 400, with clash detection run on all models.' },
      { label: 'Deliverables', text: 'Profiles with construction data, the Navisworks checks and storm profile shown in the Visual Portfolio, and the model walkthrough in the showreel.' },
      { label: 'Outcome', text: 'My cluster coordinated with the adjacent package clusters before federation.' },
    ],
  },
  {
    id: 3,
    title: 'BalGhaiylam',
    image: balGhaiylam,
    imageCredit: imageCredits.developerRender,
    location: 'Abu Dhabi, UAE',
    ...trojan,
    description:
      'BalGhaiylam is a residential development in Abu Dhabi by the Abu Dhabi Housing Authority, with over 1,700 villas, green spaces and coastal views.',
    highlights: [
      { label: 'Scope', text: 'Detailed wet utilities and telecom, with clash detection across all cluster networks.' },
      { label: 'Standards', text: 'Modelled in Civil 3D to LOD 400.' },
      { label: 'Deliverables', text: 'Detailed shop drawings for the wet utilities, plus 4D and 5D models and a construction simulation video.' },
      { label: 'Outcome', text: 'All 2D clashes resolved across the networks before issue.' },
    ],
  },
  {
    id: 4,
    title: 'Shura Island',
    image: shura,
    imageCredit: imageCredits.developerRender,
    location: 'Tabuk, Saudi Arabia',
    companyShort: 'Al-Dafe',
    company: 'Al-Dafe Company',
    role: 'BIM Modeller',
    period: '2023',
    description:
      'Shura Island is the centrepiece of Saudi Arabia’s Red Sea Project, planned as a luxury tourism destination with resorts and beaches.',
    highlights: [
      { label: 'Scope', text: 'Wet utilities for Zones 2, 4, 7 and 9, including precise excavation trenches.' },
      { label: 'Coordination', text: 'Coordinated with the other companies on the project in BIM 360.' },
      { label: 'Deliverables', text: 'Detailed 2D shop drawings for the wet utilities.' },
    ],
  },
];
