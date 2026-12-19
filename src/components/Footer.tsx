import { Download } from 'lucide-react';
import { COMPANY_ADDRESS, COMPANY_LOCATION } from '../data/companyData';

declare global {
  interface Window {
    __STANDALONE_HTML__?: boolean;
  }
}

export function Footer() {
  const isStandalone =
    typeof window !== 'undefined' &&
    (window.__STANDALONE_HTML__ === true || window.location.protocol === 'file:');

  return (
    <footer className="bg-[#14171C] text-neutral-300 py-12 border-t border-neutral-800">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="max-w-lg">
          <p className="font-display text-lg font-bold text-white">
            Pulidos Maravilla
          </p>
          <p className="text-sm text-neutral-400 mt-1">
            {COMPANY_ADDRESS} · {COMPANY_LOCATION}
          </p>
        </div>

        <nav aria-label="Enlaces del pie de página" className="flex flex-wrap lg:flex-nowrap items-center gap-5 text-sm shrink-0">
          <a href="#servicios" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            Servicios
          </a>
          <a href="#acabados" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            Acabados
          </a>
          <a href="#calculadora" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            Calculadora
          </a>
          <a href="#contacto" className="hover:text-white transition-colors whitespace-nowrap shrink-0">
            Contacto
          </a>
          {!isStandalone && (
            <a
              href="/pulidos-maravilla.html"
              download="pulidos-maravilla.html"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-white/25 text-white hover:bg-white hover:text-[#14171C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              Descargar HTML único
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
