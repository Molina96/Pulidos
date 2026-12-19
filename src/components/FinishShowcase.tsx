import { useState } from 'react';
import { CRAFT_IMAGE, SHOWCASE_PROJECTS } from '../data/companyData';

type FilterCategory = 'todos' | 'marmol' | 'terrazo' | 'hidraulico';

const FILTER_OPTIONS: { id: FilterCategory; label: string }[] = [
  { id: 'todos', label: 'Todos los pavimentos' },
  { id: 'marmol', label: 'Mármol' },
  { id: 'terrazo', label: 'Terrazo' },
  { id: 'hidraulico', label: 'Suelo Hidráulico' },
];

export function FinishShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('todos');
  const [sliderPos, setSliderPos] = useState<number>(52);

  const visibleProjects =
    activeFilter === 'todos'
      ? SHOWCASE_PROJECTS
      : SHOWCASE_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="acabados" className="py-16 md:py-24 border-b border-neutral-200 bg-[#F6F6F4]">
      <div className="max-w-[1200px] mx-auto px-6 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#1E40AF]">
              Acabados verificados por superficie
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#14171C] mt-2 text-balance">
              Resultados reales en mármol, terrazo y mosaico hidráulico.
            </h2>
          </div>

          {/* Interactive filter bar (functional buttons) */}
          <div
            role="group"
            aria-label="Filtrar trabajos por tipo de pavimento"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-neutral-200 rounded-lg"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setActiveFilter(option.id)}
                  aria-pressed={isActive}
                  className={`px-3 py-2 min-h-[36px] text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#14171C] text-white'
                      : 'text-neutral-600 hover:text-[#14171C] hover:bg-neutral-100'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered project cards */}
        <div
          data-testid="showcase-grid"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div className="aspect-[4/3] bg-neutral-200 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs text-neutral-500">
                    {project.categoryLabel} · {project.location} · <span className="tabular-nums">{project.area}</span>
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#14171C] mt-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-neutral-600 mt-2">
                    {project.technique}
                  </p>
                </div>
                <p className="pt-3 border-t border-neutral-100 text-xs font-medium text-[#14171C]">
                  {project.metric}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Before / After Comparison Module */}
        <div className="bg-white border border-neutral-200 rounded-xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-medium text-[#1E40AF]">
              Comparativa interactiva de desgaste
            </p>
            <h3 className="font-display text-2xl font-bold text-[#14171C] text-balance">
              Desliza para comprobar el cambio entre suelo mate y acabado vitrificado.
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Un pavimento desgastado por el tránsito diario acumula micro-arañazos que dispersan la luz.
              El diamantado progresivo nivela el poro de la piedra hasta recuperar una reflexión nítida.
            </p>

            <div className="pt-2 space-y-2">
              <div className="flex items-center justify-between text-xs font-medium text-neutral-600">
                <span>Estado original (rayado)</span>
                <span className="font-mono tabular-nums text-[#14171C]">Corte al {sliderPos}%</span>
                <span>Pulido diamante</span>
              </div>
              <input
                type="range"
                min={10}
                max={90}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Comparador interactivo de brillo antes y después"
                className="w-full accent-[#1E40AF] cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-neutral-200 select-none bg-neutral-900">
              {/* Right / Polished layer */}
              <img
                src={CRAFT_IMAGE}
                alt="Superficie de piedra natural después del diamantado y cristalizado efecto espejo"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover contrast-110 brightness-105"
              />

              {/* Left / Worn matte layer clipped by sliderPos */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={CRAFT_IMAGE}
                  alt="Superficie de piedra natural antes del pulido con aspecto mate y arañazos"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale-[45%] contrast-75 brightness-95 blur-[0.4px]"
                />
              </div>

              {/* Divider Line */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 w-0.5 bg-white shadow"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#1E40AF] border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                  ↔
                </div>
              </div>

              {/* Clean bottom labels */}
              <div className="absolute bottom-3 left-3 bg-[#14171C]/85 text-white text-xs font-medium px-2.5 py-1 rounded">
                Antes · Mate y rayado
              </div>
              <div className="absolute bottom-3 right-3 bg-[#1E40AF]/90 text-white text-xs font-medium px-2.5 py-1 rounded">
                Después · Brillo espejo
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
