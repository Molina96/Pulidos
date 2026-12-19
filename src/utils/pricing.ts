export type SurfaceType = 'marmol' | 'terrazo' | 'hidraulico' | 'granito';
export type ConditionLevel = 'abrillantado' | 'diamantado' | 'restauracion';
export type Municipality =
  | 'rafelcofer'
  | 'gandia'
  | 'oliva'
  | 'tavernes'
  | 'bellreguard'
  | 'otros_safor';

export interface QuoteInput {
  surface: SurfaceType;
  condition: ConditionLevel;
  areaSqm: number;
  municipality: Municipality;
  furnitureClear: boolean;
}

export interface QuoteEstimate {
  valid: boolean;
  error?: string;
  ratePerSqm: number;
  minTotal: number;
  maxTotal: number;
  travelFee: number;
  estimatedDays: number;
  discountPercent: number;
  steps: string[];
  summaryLabel: string;
}

export interface LeadFormData {
  name: string;
  phone: string;
  email: string;
  municipality: Municipality;
  surface: SurfaceType;
  areaSqm: string;
  notes: string;
}

const BASE_RATE_BY_CONDITION: Record<ConditionLevel, number> = {
  abrillantado: 4.0, // Tarifa de entrada anunciada en Wallapop (4 EUR)
  diamantado: 7.5,
  restauracion: 11.5,
};

const SURFACE_MULTIPLIER: Record<SurfaceType, number> = {
  terrazo: 1.0,
  marmol: 1.05,
  hidraulico: 1.35, // Requiere proceso artesanal delicado sin agresión ácida
  granito: 1.25,    // Mayor dureza mineral y abrasivos específicos
};

const TREATMENT_STEPS: Record<ConditionLevel, string[]> = {
  abrillantado: [
    'Limpieza neutra desengrasante de la superficie',
    'Cristalizado térmico con lana de acero y vitrificador',
    'Abrillantado final efecto espejo y sellado de poro',
  ],
  diamantado: [
    'Micropulido húmedo con discos diamantados (granos 200 a 800)',
    'Eliminación de rayaduras superficiales y marcas de uso',
    'Vitrificado protector de alta durabilidad y brillo natural',
  ],
  restauracion: [
    'Desbaste profundo nivelador para eliminar resaltes y juntas abiertas',
    'Emplastecido de fisuras con resina mineral al tono',
    'Pulido progresivo en 5 pasadas de diamante hasta grano 3000',
    'Cristalizado final antideslizante y protección hidrófuga',
  ],
};

export const SURFACE_LABELS: Record<SurfaceType, string> = {
  marmol: 'Mármol',
  terrazo: 'Terrazo',
  hidraulico: 'Suelo Hidráulico',
  granito: 'Granito',
};

export const CONDITION_LABELS: Record<ConditionLevel, string> = {
  abrillantado: 'Abrillantado y cristalizado',
  diamantado: 'Diamantado y vitrificado',
  restauracion: 'Rebajado y restauración integral',
};

export const MUNICIPALITY_LABELS: Record<Municipality, string> = {
  rafelcofer: 'Rafelcofer (Base)',
  gandia: 'Gandia / Grau',
  oliva: 'Oliva',
  bellreguard: 'Bellreguard / Piles / Miramar',
  tavernes: 'Tavernes de la Valldigna / Xeraco',
  otros_safor: 'Resto de La Safor / Valencia',
};

export function calculateQuoteEstimate(input: QuoteInput): QuoteEstimate {
  if (!Number.isFinite(input.areaSqm) || input.areaSqm < 15 || input.areaSqm > 2000) {
    return {
      valid: false,
      error: 'Introduce una superficie válida entre 15 m² y 2.000 m².',
      ratePerSqm: 0,
      minTotal: 0,
      maxTotal: 0,
      travelFee: 0,
      estimatedDays: 0,
      discountPercent: 0,
      steps: [],
      summaryLabel: '',
    };
  }

  const baseRate = BASE_RATE_BY_CONDITION[input.condition];
  const surfaceMult = SURFACE_MULTIPLIER[input.surface];

  let discountPercent = 0;
  if (input.areaSqm >= 180) {
    discountPercent = 15;
  } else if (input.areaSqm >= 80) {
    discountPercent = 8;
  }

  const rawRate = baseRate * surfaceMult * (1 - discountPercent / 100);
  const ratePerSqm = Math.round(rawRate * 10) / 10;

  const furnitureFee = input.furnitureClear ? 0 : Math.min(90, Math.round(input.areaSqm * 0.6));
  const travelFee =
    input.municipality === 'otros_safor' && input.areaSqm < 60 ? 20 : 0;

  const subtotal = Math.max(140, input.areaSqm * ratePerSqm) + furnitureFee + travelFee;
  const minTotal = Math.round(subtotal * 0.94);
  const maxTotal = Math.round(subtotal * 1.08);

  const dailyCapacity =
    input.condition === 'abrillantado'
      ? 95
      : input.condition === 'diamantado'
        ? 55
        : 35;

  const estimatedDays = Math.max(1, Math.ceil(input.areaSqm / dailyCapacity));

  const summaryLabel = `${SURFACE_LABELS[input.surface]} · ${CONDITION_LABELS[input.condition]} · ${input.areaSqm} m² en ${MUNICIPALITY_LABELS[input.municipality]} (estimado ${minTotal} € – ${maxTotal} €)`;

  return {
    valid: true,
    ratePerSqm,
    minTotal,
    maxTotal,
    travelFee,
    estimatedDays,
    discountPercent,
    steps: TREATMENT_STEPS[input.condition],
    summaryLabel,
  };
}

export function validateLeadForm(data: LeadFormData): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Indica tu nombre o el de la comunidad/empresa.';
  }

  const normalizedPhone = data.phone.replace(/[\s\-().+]/g, '');
  const spanishPhone = /^(?:34)?[6789]\d{8}$/;
  if (!spanishPhone.test(normalizedPhone)) {
    errors.phone = 'Introduce un teléfono español válido de 9 dígitos (ej. 612 345 678).';
  }

  if (data.email.trim().length > 0) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      errors.email = 'El correo electrónico no tiene un formato válido.';
    }
  }

  const parsedArea = Number(data.areaSqm);
  if (data.areaSqm.trim() !== '' && (!Number.isFinite(parsedArea) || parsedArea < 10 || parsedArea > 5000)) {
    errors.areaSqm = 'Indica los m² aproximados (entre 10 y 5.000).';
  }

  return errors;
}
