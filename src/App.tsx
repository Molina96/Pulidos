/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesBento } from './components/ServicesBento';
import { FinishShowcase } from './components/FinishShowcase';
import { QuoteCalculator } from './components/QuoteCalculator';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import type { Municipality, SurfaceType } from './utils/pricing';

interface PrefillQuote {
  surface: SurfaceType;
  municipality: Municipality;
  areaSqm: string;
  summaryLabel: string;
}

export default function App() {
  const [prefillQuote, setPrefillQuote] = useState<PrefillQuote | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyQuote = (payload: PrefillQuote) => {
    setPrefillQuote(payload);
    scrollToSection('contacto');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F4] text-[#14171C]">
      <Navbar onRequestQuote={() => scrollToSection('contacto')} />

      <main className="flex-1">
        <HeroSection
          onGoToCalculator={() => scrollToSection('calculadora')}
          onGoToShowcase={() => scrollToSection('acabados')}
        />
        <ServicesBento onSelectService={() => scrollToSection('calculadora')} />
        <FinishShowcase />
        <QuoteCalculator onApplyQuote={handleApplyQuote} />
        <ContactForm prefill={prefillQuote} />
      </main>

      <Footer />
    </div>
  );
}
