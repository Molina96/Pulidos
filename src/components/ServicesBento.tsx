import { CRAFT_IMAGE, SERVICES } from '../data/companyData';

interface ServicesBentoProps {
  onSelectService: () => void;
}

export function ServicesBento({ onSelectService }: ServicesBentoProps) {
  return (
    <section id="servicios" className="py-16 md:py-24 border-b border-neutral-200 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#1E40AF]">
            Oficio y maquinaria especializada
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#14171C] mt-2 text-balance">
            Cada pavimento exige un proceso técnico distinto.
          </h2>
          <p className="text-base text-neutral-600 mt-3 leading-relaxed">
            No aplicamos ceras sintéticas que amarillean a los pocos meses. Trabajamos con platos
            planetarios de diamante y cristalizadores minerales adaptados a la dureza de cada piedra.
          </p>
        </div>

        {/* Asymmetric bento layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Marquee visual & craftsmanship block spanning 2 columns on desktop */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 border border-neutral-200 rounded-xl overflow-hidden bg-[#F6F6F4]">
            <div className="min-h-[260px] md:min-h-full bg-neutral-200">
              <img
                src={CRAFT_IMAGE}
                alt="Máquina rotativa planetaria mostrando la diferencia entre mármol mate rayado y mármol pulido espejo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 md:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-neutral-500">
                  Proceso en húmedo sin polvo
                </p>
                <h3 className="font-display text-xl font-bold text-[#14171C] mt-2">
                  De losa apagada y rayada a espejo mineral continuo
                </h3>
                <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
                  Combinamos rebaje de resina diamantada con pasadas progresivas hasta grano 3000.
                  El agua encapsula el polvo del desbaste para proteger paredes, rodapiés y carpintería.
                </p>
              </div>
              <div className="pt-4 border-t border-neutral-200 flex items-center justify-between gap-4">
                <span className="font-mono text-sm font-semibold text-[#14171C] tabular-nums">
                  4,00 € – 11,50 €/m²
                </span>
                <button
                  type="button"
                  onClick={onSelectService}
                  className="text-sm font-semibold text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Simular superficie
                </button>
              </div>
            </div>
          </div>

          {/* 01 Service */}
          <div className="p-6 md:p-7 border border-neutral-200 rounded-xl bg-white flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-bold text-[#14171C]">
                  {SERVICES[0].index}. {SERVICES[0].title}
                </h3>
              </div>
              <p className="font-mono text-sm font-semibold text-[#1E40AF] mt-2 tabular-nums">
                {SERVICES[0].startingRate}
              </p>
              <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
                {SERVICES[0].summary}
              </p>
            </div>
            <div className="pt-4 border-t border-neutral-100 text-xs text-neutral-500 space-y-1">
              <p>{SERVICES[0].surfaces}</p>
              <p className="text-[#14171C] font-medium">{SERVICES[0].outcome}</p>
            </div>
          </div>

          {/* 02, 03, 04 Services */}
          {SERVICES.slice(1).map((service) => (
            <div
              key={service.index}
              className="p-6 md:p-7 border border-neutral-200 rounded-xl bg-white flex flex-col justify-between gap-5"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-[#14171C]">
                  {service.index}. {service.title}
                </h3>
                <p className="font-mono text-sm font-semibold text-[#1E40AF] mt-2 tabular-nums">
                  {service.startingRate}
                </p>
                <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
                  {service.summary}
                </p>
              </div>
              <div className="pt-4 border-t border-neutral-100 text-xs text-neutral-500 space-y-1">
                <p>{service.surfaces}</p>
                <p className="text-[#14171C] font-medium">{service.outcome}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
