/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { GallerySection } from './components/GallerySection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>('Dental Consultation');

  const scrollToBooking = (focusFieldId: string = 'booking-patientName') => {
    const section = document.getElementById('book-appointment');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const target = document.getElementById(focusFieldId);
      if (target instanceof HTMLElement) {
        target.focus({ preventScroll: true });
      }
    }, 450);
  };

  const handleSelectTreatment = (treatmentTitle: string) => {
    setSelectedTreatment(treatmentTitle);
    scrollToBooking('booking-patientName');
  };

  return (
    <div className="min-h-screen bg-white text-[#102C46] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#102C46] focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar onBookClick={() => scrollToBooking()} />

      <main id="main-content">
        <HeroSection onBookClick={() => scrollToBooking()} />
        <AboutSection onBookClick={() => handleSelectTreatment('Dental Consultation')} />
        <ServicesSection onSelectTreatment={handleSelectTreatment} />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <GallerySection />
        <BookingSection selectedTreatment={selectedTreatment} />
        <ContactSection />
      </main>

      <Footer onSelectTreatment={handleSelectTreatment} />
    </div>
  );
}
