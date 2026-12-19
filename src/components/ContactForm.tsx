import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COMPANY_ADDRESS, COMPANY_LOCATION, COVERAGE_TOWNS } from '../data/companyData';
import {
  MUNICIPALITY_LABELS,
  SURFACE_LABELS,
  validateLeadForm,
  type LeadFormData,
  type Municipality,
  type SurfaceType,
} from '../utils/pricing';

interface ContactFormProps {
  prefill?: {
    surface: SurfaceType;
    municipality: Municipality;
    areaSqm: string;
    summaryLabel: string;
  } | null;
}

export function ContactForm({ prefill }: ContactFormProps) {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    phone: '',
    email: '',
    municipality: 'rafelcofer',
    surface: 'marmol',
    areaSqm: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (prefill) {
      setFormData((prev) => ({
        ...prev,
        surface: prefill.surface,
        municipality: prefill.municipality,
        areaSqm: prefill.areaSqm,
        notes: `Referencia de calculadora: ${prefill.summaryLabel}`,
      }));
      setSubmittedSummary(null);
    }
  }, [prefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateLeadForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      const summary = `${formData.name.trim()} · ${formData.phone.trim()} · ${SURFACE_LABELS[formData.surface]}${formData.areaSqm ? ` (${formData.areaSqm} m²)` : ''} en ${MUNICIPALITY_LABELS[formData.municipality]}`;
      setSubmittedSummary(summary);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      municipality: 'rafelcofer',
      surface: 'marmol',
      areaSqm: '',
      notes: '',
    });
    setErrors({});
    setSubmittedSummary(null);
  };

  return (
    <section id="contacto" className="py-16 md:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left info column */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-sm font-medium text-[#1E40AF]">
              Contacto directo en La Safor
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#14171C] mt-2 text-balance">
              Solicita una cata gratuita o visita de valoración.
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              Acudimos desde Rafelcofer para revisar el estado real del pavimento, comprobar si
              requiere solo abrillantado o diamantado, y darte un presupuesto cerrado por escrito.
            </p>
          </div>

          <div className="border-t border-neutral-200 pt-6 space-y-4">
            <div>
              <p className="text-xs font-semibold text-neutral-500">
                Dirección
              </p>
              <p className="text-sm font-medium text-[#14171C] mt-1">
                {COMPANY_ADDRESS}
              </p>
              <p className="text-sm text-neutral-600">
                {COMPANY_LOCATION}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-neutral-500">
                Zona de cobertura sin desplazamiento
              </p>
              <p className="text-sm text-[#14171C] mt-1.5 leading-relaxed">
                {COVERAGE_TOWNS.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Right form column */}
        <div className="lg:col-span-7 border border-neutral-200 rounded-xl p-6 md:p-8 bg-[#F6F6F4]">
          {submittedSummary ? (
            <div data-testid="contact-success" role="status" className="py-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[#1E40AF]">
                <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-[#14171C]">
                  Solicitud registrada correctamente
                </h3>
              </div>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Hemos preparado tu ficha de valoración: <strong className="text-[#14171C]">{submittedSummary}</strong>.
                El equipo de Pulidos Maravilla se pondrá en contacto contigo para concertar la visita de inspección.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2.5 min-h-[42px] text-sm font-medium text-[#14171C] bg-white border border-neutral-300 rounded-lg hover:border-[#14171C] transition-colors cursor-pointer"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {prefill && (
                <div className="p-3.5 bg-white border border-neutral-200 rounded-lg text-xs text-neutral-700">
                  <span className="font-semibold text-[#1E40AF]">Cálculo adjunto:</span>{' '}
                  {prefill.summaryLabel}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="lead-name" className="block text-sm font-medium text-[#14171C] mb-1.5">
                    Nombre o comunidad
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Ej. María Ferrer"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 rounded-lg text-sm text-[#14171C] focus:outline-none focus:border-[#1E40AF]"
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="lead-phone" className="block text-sm font-medium text-[#14171C] mb-1.5">
                    Teléfono de contacto
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="Ej. 612 345 678"
                    aria-invalid={Boolean(errors.phone)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 rounded-lg text-sm font-mono text-[#14171C] focus:outline-none focus:border-[#1E40AF]"
                  />
                  {errors.phone && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="lead-email" className="block text-sm font-medium text-[#14171C] mb-1.5">
                    Correo (opcional)
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    placeholder="nombre@correo.es"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 rounded-lg text-sm text-[#14171C] focus:outline-none focus:border-[#1E40AF]"
                  />
                  {errors.email && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="lead-surface" className="block text-sm font-medium text-[#14171C] mb-1.5">
                    Pavimento
                  </label>
                  <select
                    id="lead-surface"
                    value={formData.surface}
                    onChange={(e) => setFormData((p) => ({ ...p, surface: e.target.value as SurfaceType }))}
                    className="w-full px-3 py-2.5 min-h-[44px] bg-white border border-neutral-300 rounded-lg text-sm text-[#14171C] focus:outline-none focus:border-[#1E40AF]"
                  >
                    {(Object.keys(SURFACE_LABELS) as SurfaceType[]).map((key) => (
                      <option key={key} value={key}>
                        {SURFACE_LABELS[key]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lead-area" className="block text-sm font-medium text-[#14171C] mb-1.5">
                    Metros (m²)
                  </label>
                  <input
                    id="lead-area"
                    type="number"
                    min={10}
                    max={5000}
                    value={formData.areaSqm}
                    onChange={(e) => setFormData((p) => ({ ...p, areaSqm: e.target.value }))}
                    placeholder="Ej. 85"
                    aria-invalid={Boolean(errors.areaSqm)}
                    className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 rounded-lg text-sm font-mono text-[#14171C] tabular-nums focus:outline-none focus:border-[#1E40AF]"
                  />
                  {errors.areaSqm && (
                    <p role="alert" className="text-xs text-red-700 mt-1">
                      {errors.areaSqm}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="lead-municipality" className="block text-sm font-medium text-[#14171C] mb-1.5">
                  Municipio de la obra
                </label>
                <select
                  id="lead-municipality"
                  value={formData.municipality}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, municipality: e.target.value as Municipality }))
                  }
                  className="w-full px-3.5 py-2.5 min-h-[44px] bg-white border border-neutral-300 rounded-lg text-sm text-[#14171C] focus:outline-none focus:border-[#1E40AF]"
                >
                  {(Object.keys(MUNICIPALITY_LABELS) as Municipality[]).map((key) => (
                    <option key={key} value={key}>
                      {MUNICIPALITY_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="lead-notes" className="block text-sm font-medium text-[#14171C] mb-1.5">
                  Detalles del estado del suelo
                </label>
                <textarea
                  id="lead-notes"
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                  placeholder="Indica si el piso está vacío, si hay juntas abiertas o manchas..."
                  className="w-full px-3.5 py-2.5 bg-white border border-neutral-300 rounded-lg text-sm text-[#14171C] focus:outline-none focus:border-[#1E40AF]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-6 min-h-[46px] text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
              >
                Solicitar presupuesto sin compromiso
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
