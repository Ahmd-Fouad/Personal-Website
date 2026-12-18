import type { ImageMetadata } from 'astro';

// Featured portfolio tiles (the visible grid)
import p1 from '../assets/images/portfolio/main/1-sl.png';
import p2 from '../assets/images/portfolio/main/2-bl.png';
import p3 from '../assets/images/portfolio/main/3-sl.png';
import p4 from '../assets/images/portfolio/main/4-rapk.png';
import p5 from '../assets/images/portfolio/main/5-mon.png';
import p6 from '../assets/images/portfolio/main/6-mon.png';
import p7 from '../assets/images/portfolio/main/7-dyn.png';
import p8 from '../assets/images/portfolio/main/8-fl.png';
import p9 from '../assets/images/portfolio/29.jpg';

export interface PortfolioTile {
  image: ImageMetadata;
  title: string;
  subtitle: string;
  /** Filename number (1-29) of this tile's matching photo in the full gallery. */
  galleryNumber: number;
  /** Who made the image, shown in the always-visible caption. */
  credit: string;
}

const myWork = 'My work';

export const portfolioTiles: PortfolioTile[] = [
  { image: p9, title: 'Hessa Junction', subtitle: 'Roads & Utilities 3D Model', galleryNumber: 29, credit: myWork },
  { image: p1, title: 'Saadiyat Lagoons', subtitle: 'Navisworks Checking', galleryNumber: 1, credit: myWork },
  { image: p2, title: 'BalGhaiylam', subtitle: '2D Shop Drawing', galleryNumber: 10, credit: myWork },
  { image: p3, title: 'Saadiyat Lagoons', subtitle: 'Storm Profile', galleryNumber: 7, credit: myWork },
  { image: p4, title: 'Mina Al Arab', subtitle: 'Utilities Corridor', galleryNumber: 15, credit: myWork },
  { image: p5, title: 'Montage Wadi Safar', subtitle: 'MIDP', galleryNumber: 14, credit: myWork },
  { image: p6, title: 'Montage Wadi Safar', subtitle: 'Utilities Cross Section', galleryNumber: 18, credit: myWork },
  { image: p7, title: 'Dynamo Script', subtitle: 'Piperun From Polylines', galleryNumber: 26, credit: myWork },
  { image: p8, title: 'Jeddah Development', subtitle: 'Turn Images Into 3D', galleryNumber: 25, credit: myWork },
];

// Full gallery (1..29) shown in the "View More" lightbox.
// Imported via glob so all gallery files are optimized without one import line per file.
const galleryModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/portfolio/*.{png,jpg}',
  { eager: true },
);

const galleryEntries = Object.entries(galleryModules)
  .map(([path, mod]) => {
    const match = path.match(/\/(\d+)\.(?:png|jpg)$/);
    return { order: match ? parseInt(match[1], 10) : 0, image: mod.default };
  })
  .sort((a, b) => a.order - b.order);

export const galleryImages: ImageMetadata[] = galleryEntries.map((entry) => entry.image);

// Maps a gallery photo's filename number (1-29) to its zero-based index in
// `galleryImages`, so featured tiles can reference photos by their stable
// filename rather than a fragile array position.
const galleryIndexByNumber = new Map(galleryEntries.map((entry, index) => [entry.order, index]));

export function getGalleryIndex(galleryNumber: number): number {
  const index = galleryIndexByNumber.get(galleryNumber);
  if (index === undefined) {
    throw new Error(`Portfolio tile references gallery image #${galleryNumber}, which does not exist.`);
  }
  return index;
}
