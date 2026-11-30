export type ProjectCategory = 'illustration' | 'branding' | 'print';

export interface ProjectItem {
  id: 'emoney' | 'kopipagi' | 'festival';
  category: ProjectCategory;
  kicker: string;
  title: string;
  summary: string;
  caseStudyDesc: string;
  year: string;
  editionNote: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  tools: string[];
  palette: { name: string; hex: string }[];
  featured?: boolean;
}

export interface StudioSwatch {
  name: string;
  hex: string;
  className: string;
}

export const STUDIO_SWATCHES: StudioSwatch[] = [
  { name: 'Ink Navy', hex: '#254454', className: 'bg-light-primary-container' },
  { name: 'Warm Peach', hex: '#F4D9B8', className: 'bg-swatch-peach' },
  { name: 'Studio Ochre', hex: '#8B6D3B', className: 'bg-swatch-ochre' },
  { name: 'Rich Umber', hex: '#633728', className: 'bg-swatch-umber' },
];

export const HERO_COLLAGE_PHOTOS = {
  editorial: {
    src: '/src/assets/images/collage_editorial_1796009853642.jpg',
    alt: 'Editorial cultural illustration by Givanly Torar',
    label: 'Editorial Cultural Motif',
  },
  astronaut: {
    src: '/src/assets/images/collage_astronaut_1796009854569.jpg',
    alt: 'Playful space explorer illustration by Givanly Torar',
    label: 'Space Explorer Sketch',
  },
};

export const AVATAR_IMAGE = {
  src: '/src/assets/images/avatar_givanly_portrait_1796010139041.jpg',
  alt: 'Illustrated portrait of Givanly Gracia Alinsky Torar holding a digital stylus',
};

export const DISCIPLINES: { label: string; filter: ProjectCategory | 'all' }[] = [
  { label: 'Brand Identity', filter: 'branding' },
  { label: 'Editorial Illustration', filter: 'illustration' },
  { label: 'Packaging Design', filter: 'branding' },
  { label: 'Print & Merchandise', filter: 'print' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'emoney',
    category: 'illustration',
    kicker: 'Studio Project · Card Illustration',
    title: 'E-Money Tap-Card Series',
    summary:
      'A collectible series of contactless transit and e-money cards pairing heritage folklore motifs with bold vector color blocking and tactile matte finishes.',
    caseStudyDesc:
      'Designed a six-card limited release celebrating regional folklore through layered vector shapes, custom lettering, and spot-UV card finishes. Each edition balances crisp micro-legibility at wallet scale with expressive storytelling across matte navy, aqua, and warm peach card stock.',
    year: '2026',
    editionNote: '2026 · 6 Editions',
    image: '/src/assets/images/project_emoney_cards_1796009855887.jpg',
    imageAlt: 'Custom illustrated contactless E-Money transit card series',
    deliverables: ['6 Illustrated Card Faces', 'Custom Numeric Lettering', 'Spot-UV Print Specs'],
    tools: ['Adobe Illustrator', 'Procreate', 'Print Prepress'],
    palette: [
      { name: 'Ink Navy', hex: '#0B2E3D' },
      { name: 'Aqua Brush', hex: '#83D3DE' },
      { name: 'Warm Peach', hex: '#F4D9B8' },
      { name: 'Studio Ochre', hex: '#8B6D3B' },
    ],
    featured: true,
  },
  {
    id: 'kopipagi',
    category: 'branding',
    kicker: 'Coursework · Brand & Packaging',
    title: 'Kopi Pagi Visual Identity',
    summary:
      'Warm illustrated coffee pouches, die-cut mascot stickers, and coasters for a neighborhood roastery.',
    caseStudyDesc:
      'Complete visual identity for a neighborhood coffee roastery, spanning illustrated roast pouches, die-cut mascot stickers, and kraft coasters. Built around a friendly sunrise emblem and tactile kraft-paper packaging that feels approachable on morning café shelves.',
    year: '2025',
    editionNote: '2025',
    image: '/src/assets/images/project_kopi_pagi_1796009856703.jpg',
    imageAlt: 'Kopi Pagi illustrated coffee pouch packaging and brand stickers',
    deliverables: ['Roast Pouch System', 'Mascot Illustration', 'Die-Cut Stickers & Coasters'],
    tools: ['Adobe Illustrator', 'Photoshop Mockups', 'Hand Lettering'],
    palette: [
      { name: 'Rich Umber', hex: '#633728' },
      { name: 'Studio Ochre', hex: '#8B6D3B' },
      { name: 'Warm Peach', hex: '#F4D9B8' },
      { name: 'Aqua Brush', hex: '#83D3DE' },
    ],
  },
  {
    id: 'festival',
    category: 'print',
    kicker: 'Campus Exhibition · Editorial & Print',
    title: 'Festival Seni Poster Series',
    summary:
      'A trio of screen-printed cultural arts posters combining expressive hand-lettering with layered geometric shapes.',
    caseStudyDesc:
      'A trio of screen-printed cultural arts posters combining expressive hand-lettering with layered geometric illustration and vibrant spot inks. Created for a campus exhibition to unify music, craft, and visual arts programming across three distinct poster formats.',
    year: '2025',
    editionNote: '2025',
    image: '/src/assets/images/project_festival_posters_1796009857044.jpg',
    imageAlt: 'Three framed graphic design posters for Festival Seni',
    deliverables: ['3 Screen-Print Posters', 'Modular Grid System', 'Custom Display Type'],
    tools: ['Adobe InDesign', 'Adobe Illustrator', '4-Color Screen Print'],
    palette: [
      { name: 'Ink Navy', hex: '#0B2E3D' },
      { name: 'Aqua Brush', hex: '#83D3DE' },
      { name: 'Warm Peach', hex: '#F4D9B8' },
      { name: 'Studio Ochre', hex: '#8B6D3B' },
    ],
  },
];

export const CONTACT_INFO = {
  email: 'givanearly@gmail.com',
  phone: '+62 896-9800-4011',
  phoneHref: 'tel:+6289698004011',
  instagramHandle: 'givanly_',
  instagramUrl: 'https://instagram.com/givanly_',
};
