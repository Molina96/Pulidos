import { useState } from 'react';
import {
  calculateQuoteEstimate,
  CONDITION_LABELS,
  MUNICIPALITY_LABELS,
  SURFACE_LABELS,
  type ConditionLevel,
  type Municipality,
  type SurfaceType,
} from '../utils/pricing';

interface QuoteCalculatorProps {
  onApplyQuote: (payload: {
    surface: SurfaceType;
    municipality: Municipality;
    areaSqm: string;
    summaryLabel: string;
  }) => void;
}

const SURFACE_OPTIONS: SurfaceType[] = ['marmol', 'terrazo', 'hidraulico', 'granito'];
const CONDITION_OPTIONS: ConditionLevel[] = ['abrillantado', 'diamantado', 'restauracion'];
const AREA_PRESETS = [45, 85, 140, 220];

export function QuoteCalculator({ onApplyQuote }: QuoteCalculatorProps) {
  const [surface, setSurface] = useState<SurfaceType>('marmol');
  const [condition, setCondition] = useState<ConditionLevel>('abrillantado');
  const [municipality, setMunicipality] = useState<Municipality>('rafelcofer');
  const [areaInput, setAreaInput] = useState<string>('85');
  const [furnitureClear, setFurnitureClear] = useState<boolean>(true);

  const parsedArea = Number(areaInput);
  const estimate = calculateQuoteEstimate({
    surface,
    condition,
    areaSqm: parsedArea,
    municipality,
    furnitureClear,
  });

  const handleUseQuote = () => {
    if (!estimate.valid) return;
    onApplyQuote({
      surface,
      municipality,
      areaSqm: String(parsedArea),
      summaryLabel: estimate.summaryLabel,
    });
  };

  return (
    <section id="calculadora" className="py-16 md:py-24 border-b border-neutral-200 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#1E40AF]">
            Presupuesto orientativo transparente
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#14171C] mt-2 text-balance">
            Calcula el coste por metro cuadrado antes de solicitar visita.
          </h2>
          <p className="text-base text-neutral-600 mt-3 leading-relaxed">
            Partimos de nuestra tarifa base anunciada desde 4 €/m² para mantenimiento de abrillantado
            y ajustamos el cálculo según el estado real del pavimento y la superficie en La Safor.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 border border-neutral-200 rounded-xl p-6 md:p-8 bg-[#F6F6F4] space-y-6">
            <div>
              <span className="block text-sm font-semibold text-[#14171C] mb-2.5">
                01. Tipo de pavimento
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SURFACE_OPTIONS.map((item) => {
                  const selected = surface === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSurface(item)}
                      aria-pressed={selected}
                      className={`px-3 py-2.5 min-h-[42px] text-sm font-medium rounded-lg border cursor-pointer ${
                        selected
                          ? 'bg-[#14171C] text-white border-[#14171C]'
                          : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      {SURFACE_LABELS[item]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#14171C] mb-2.5">
                02. Tratamiento necesario
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {CONDITION_OPTIONS.map((item) => {
                  const selected = condition === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setCondition(item)}
                      aria-pressed={selected}
                      className={`px-3 py-2.5 min-h-[42px] text-left text-sm font-medium rounded-lg border cursor-pointer ${
                        selected
                          ? 'bg-[#1E40AF] text-white border-[#1E40AF]'
                          : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      {CONDITION_LABELS[item]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="calc-area-input"
                  className="block text-sm font-semibold text-[#14171C] mb-2"
                >
                  03. Superficie aproximada (m²)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="calc-area-input"
                    type="number"
                    min={15}
                    max={2000}
                    value={areaInput}
                    onChange={(e) => setAreaInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 rounded-lg font-mono text-base text-[#14171C] tabular-nums focus:outline-none focus:border-[#1E40AF]"
                  />
                  <span className="text-sm font-medium text-neutral-600 shrink-0">m²</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2.5">
                  {AREA_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setAreaInput(String(preset))}
                      className="px-2.5 py-1 text-xs font-mono font-medium bg-white border border-neutral-200 rounded text-neutral-700 hover:border-[#14171C] cursor-pointer tabular-nums"
                    >
                      {preset} m²
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="calc-municipality"
                  className="block text-sm font-semibold text-[#14171C] mb-2"
                >
                  04. Localidad en La Safor
                </label>
                <select
                  id="calc-municipality"
                  value={municipality}
                  onChange={(e) => setMunicipality(e.target.value as Municipality)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 rounded-lg text-sm text-[#14171C] focus:outline-none focus:border-[#1E40AF]"
                >
                  {(Object.keys(MUNICIPALITY_LABELS) as Municipality[]).map((key) => (
                    <option key={key} value={key}>
                      {MUNICIPALITY_LABELS[key]}
                    </option>
                  ))}
                </select>

                <label className="mt-3.5 flex items-center gap-2.5 text-sm text-neutral-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={furnitureClear}
                    onChange={(e) => setFurnitureClear(e.target.checked)}
                    className="w-4 h-4 accent-[#1E40AF] rounded cursor-pointer"
                  />
                  <span>Estancias despejadas de mobiliario pesado</span>
                </label>
              </div>
            </div>
          </div>

          {/* Output Summary Column */}
          <div className="lg:col-span-5 bg-[#14171C] text-white rounded-xl p-6 md:p-8 flex flex-col justify-between gap-6">
            {estimate.valid ? (
              <>
                <div className="space-y-4">
                  <p className="text-xs font-medium text-neutral-300">
                    Estimación orientativa · {SURFACE_LABELS[surface]}
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span
                      data-testid="quote-price-range"
                      className="font-mono text-3xl md:text-4xl font-bold tracking-tight tabular-nums text-white"
                    >
                      {estimate.minTotal.toLocaleString('es-ES')} € – {estimate.maxTotal.toLocaleString('es-ES')} €
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/15">
                    <div>
                      <p className="text-xs text-neutral-400">Tarifa media</p>
                      <p
                        data-testid="quote-rate"
                        className="font-mono text-base font-semibold text-white mt-0.5 tabular-nums"
                      >
                        {estimate.ratePerSqm.toFixed(1).replace('.', ',')} €/m²
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400">Duración</p>
                      <p className="font-mono text-base font-semibold text-white mt-0.5 tabular-nums">
                        {estimate.estimatedDays} {estimate.estimatedDays === 1 ? 'jornada' : 'jornadas'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400">Desplazamiento</p>
                      <p className="font-mono text-base font-semibold text-white mt-0.5 tabular-nums">
                        {estimate.travelFee === 0 ? 'Incluido' : `${estimate.travelFee} €`}
                      </p>
                    </div>
                  </div>

                  {estimate.discountPercent > 0 && (
                    <p className="text-xs text-blue-200 pt-1">
                      Aplicado descuento por superficie amplia ({estimate.discountPercent}% sobre tarifa base).
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-white/15 space-y-2.5">
                  <p className="text-xs font-semibold text-neutral-300">
                    Fases de trabajo incluidas
                  </p>
                  <ol className="space-y-1.5 text-sm text-neutral-200 list-decimal list-inside">
                    {estimate.steps.map((step) => (
                      <li key={step} className="leading-snug">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <button
                  type="button"
                  onClick={handleUseQuote}
                  className="w-full py-3 px-5 min-h-[44px] bg-[#1E40AF] hover:bg-[#2563EB] text-white text-sm font-semibold rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Usar cálculo en solicitud de visita
                </button>
              </>
            ) : (
              <div role="alert" className="py-8 space-y-3">
                <p className="text-base font-semibold text-white">
                  Revisa la superficie introducida
                </p>
                <p className="text-sm text-neutral-300">
                  {estimate.error}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
