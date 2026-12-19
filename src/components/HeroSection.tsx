import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/companyData';

interface HeroSectionProps {
  onGoToCalculator: () => void;
  onGoToShowcase: () => void;
}

const KEY_METRICS = [
  {
    value: 'Desde 4 €/m²',
    label: 'Abrillantado de mantenimiento sin intermediarios',
  },
  {
    value: 'Rafelcofer · La Safor',
    label: 'Desplazamiento gratuito en Gandia, Oliva y comarca',
  },
  {
    value: 'Mármol · Terrazo · Hidráulico',
    label: 'Diamantado húmedo, rebaje nivelador y vitrificado',
  },
  {
    value: 'Cata previa sin coste',
    label: 'Prueba directa sobre un metro cuadrado antes de empezar',
  },
];

export function HeroSection({ onGoToCalculator, onGoToShowcase }: HeroSectionProps) {
  return (
    <section id="inicio" className="pt-10 pb-14 md:pt-14 md:pb-20 border-b border-neutral-200">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div className="space-y-6">
              <p className="text-sm font-medium text-neutral-600">
                Carrer de la Condesa de Pardo Bazán, 1 · Rafelcofer, La Safor
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.6rem)] font-bold tracking-tight leading-[1.08] text-[#14171C] text-balance">
                Pulido, diamantado y vitrificado de suelos con brillo espejo real.
              </h1>

              <p className="text-base md:text-lg leading-relaxed text-neutral-600 max-w-[54ch]">
                Recuperamos el reflejo mineral y la planimetría original de pavimentos de mármol,
                terrazo y baldosa hidráulica en viviendas, comunidades y comercios de La Safor,
                con maquinaria rotativa profesional y sin polvo en suspensión.
              </p>
            </div>

            <div className="pt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onGoToCalculator}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#1E40AF] rounded-lg hover:bg-[#1E3A8A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
              >
                Calcular presupuesto al instante
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onGoToShowcase}
                className="inline-flex items-center px-1 py-2 min-h-[44px] text-sm font-medium text-[#14171C] underline underline-offset-4 decoration-neutral-400 hover:decoration-[#1E40AF] hover:text-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ver acabados reales
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[300px] lg:min-h-[430px] rounded-xl overflow-hidden border border-neutral-200 bg-neutral-200">
              <img
                src={HERO_IMAGE}
                alt="Salón en La Safor con suelo de mármol crema marfil recién pulido reflejando la luz natural"
                referrerPolicy="no-referrer"
                className="w-full h-full lg:h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-6">
                <p className="text-sm font-medium text-white">
                  Mármol Crema Marfil · Diamantado húmedo y cristalizado térmico
                </p>
                <p className="text-xs text-neutral-200 mt-1">
                  Pulidos Maravilla · Acabado efecto espejo sin ceras plásticas
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column craft & trust strip below the hero split */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200 rounded-xl overflow-hidden">
          {KEY_METRICS.map((item) => (
            <div key={item.value} className="bg-white p-5 md:p-6">
              <p className="font-display text-base font-bold text-[#14171C] tabular-nums">
                {item.value}
              </p>
              <p className="text-sm text-neutral-600 mt-1 leading-snug">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
