import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/clinic';
import { ClinicLogo } from './ClinicLogo';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleMobileBookClick = () => {
    setMobileMenuOpen(false);
    onBookClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#102C46]/10 shadow-[0_8px_28px_-16px_rgba(16,44,70,0.18)]'
          : 'bg-white border-b border-[#102C46]/8'
      }`}
    >
      <div className="mx-auto flex h-16 lg:h-[74px] max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          aria-label="CITY DENTAL CLINIC — Return to top"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-offset-4"
        >
          <ClinicLogo variant="dark" size="md" />
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#3A4D60]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-underline py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#102C46]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single prominent primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#book-appointment"
            onClick={(e) => {
              e.preventDefault();
              onBookClick();
            }}
            className="hidden lg:inline-flex items-center justify-center rounded-lg bg-[#102C46] px-5 py-2.5 text-[13.5px] font-medium text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#1B3E5E] active:scale-[0.99] shadow-[0_6px_18px_-10px_rgba(16,44,70,0.6)]"
          >
            Book Appointment
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#102C46] border border-[#102C46]/12 transition-colors hover:bg-[#F5F7FA]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#102C46]/10 bg-white px-4 pb-6 pt-3 shadow-[0_24px_48px_-20px_rgba(16,44,70,0.22)]"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#102C46]/6">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavLinkClick}
                className="flex min-h-[46px] items-center justify-between text-[15px] font-medium text-[#102C46] transition-colors hover:text-[#7B602F]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <button
              type="button"
              onClick={handleMobileBookClick}
              className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#102C46] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#1B3E5E]"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
