import type { SurfaceType } from '../utils/pricing';

export interface ServiceItem {
  index: string;
  title: string;
  startingRate: string;
  summary: string;
  surfaces: string;
  outcome: string;
}

export interface ShowcaseProject {
  id: string;
  title: string;
  category: Exclude<SurfaceType, 'granito'>;
  categoryLabel: string;
  location: string;
  area: string;
  technique: string;
  image: string;
  alt: string;
  metric: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_polished_marble_1796668136633.jpg';
export const CRAFT_IMAGE = '/src/assets/images/diamond_polishing_craft_1796668138532.jpg';

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Abrillantado y cristalizado',
    startingRate: 'Desde 4 €/m²',
    summary:
      'Mantenimiento rápido sin polvo para viviendas habitadas, portales de comunidades y comercios. Cierra el poro del pavimento y devuelve el reflejo natural.',
    surfaces: 'Mármol · Terrazo · Caliza',
    outcome: 'Acabado seco al instante en 1 jornada',
  },
  {
    index: '02',
    title: 'Diamantado de precisión',
    startingRate: 'Desde 7,5 €/m²',
    summary:
      'Pasadas progresivas con platos planetarios diamantados húmedos que borran arañazos de mobiliario, marcas de arrastre y velos opacos acumulados.',
    surfaces: 'Mármol · Terrazo · Granito',
    outcome: 'Brillo mineral profundo sin ceras plásticas',
  },
  {
    index: '03',
    title: 'Desbaste y nivelado integral',
    startingRate: 'Desde 11,5 €/m²',
    summary:
      'Rebajado mecánico para igualar cejas entre losas, sanear juntas abiertas con masilla mineral al tono y recuperar pavimentos antiguos tras reforma.',
    surfaces: 'Terrazo antiguo · Mármol crema marfil',
    outcome: 'Superficie continua y plana efecto espejo',
  },
  {
    index: '04',
    title: 'Recuperación de suelo hidráulico',
    startingRate: 'Presupuesto tras cata',
    summary:
      'Tratamiento respetuoso de baldosas hidráulicas centenarias de casas de pueblo en La Safor. Limpieza pH neutro sin ácidos y vitrificado satinado protector.',
    surfaces: 'Mosaico hidráulico tradicional · Nolla',
    outcome: 'Conserva el pigmento original sin dañarlo',
  },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'marmol-gandia',
    title: 'Vivienda unifamiliar en mármol crema marfil',
    category: 'marmol',
    categoryLabel: 'Mármol',
    location: 'Gandia · La Safor',
    area: '140 m²',
    technique: 'Diamantado grano 3000 + cristalizado',
    image: HERO_IMAGE,
    alt: 'Salón luminoso en Gandia con suelo de mármol crema marfil pulido efecto espejo',
    metric: '2 jornadas · 0 polvo en suspensión',
  },
  {
    id: 'terrazo-rafelcofer',
    title: 'Planta baja tradicional en terrazo grano fino',
    category: 'terrazo',
    categoryLabel: 'Terrazo',
    location: 'Rafelcofer · La Safor',
    area: '95 m²',
    technique: 'Desbaste nivelador + vitrificado',
    image: '/src/assets/images/terrazzo_restoration_1796668136845.jpg',
    alt: 'Pasillo señorial en Rafelcofer con suelo de terrazo recién diamantado y reflejo continuo',
    metric: 'Recuperado tras 28 años sin tratar',
  },
  {
    id: 'hidraulico-oliva',
    title: 'Mosaico hidráulico geométrico en casco antiguo',
    category: 'hidraulico',
    categoryLabel: 'Hidráulico',
    location: 'Oliva · La Safor',
    area: '62 m²',
    technique: 'Limpieza neutra + sellado satinado',
    image: '/src/assets/images/hydraulic_mosaic_floor_1796668138265.jpg',
    alt: 'Suelo hidráulico tradicional valenciano restaurado con acabado satinado en Oliva',
    metric: 'Pigmento cobalto y ocre intacto',
  },
];

export const COMPANY_ADDRESS = 'Carrer de la Condesa de Pardo Bazán, 1';
export const COMPANY_LOCATION = 'Rafelcofer · Comarca de La Safor, Valencia';

export const COVERAGE_TOWNS = [
  'Rafelcofer',
  'Gandia y Grau',
  'Oliva',
  'Bellreguard',
  'Piles',
  'Miramar',
  'Xeraco',
  'Tavernes de la Valldigna',
  'Almoines',
  'Daimús',
];
