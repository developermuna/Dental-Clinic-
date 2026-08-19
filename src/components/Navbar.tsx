'use client';

import React, { useState, useEffect } from 'react';
import { triggerHaptic } from '../utils/haptics';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sectionIds = ['hero', 'services', 'about', 'location', 'book'];
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 250) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Clinic Experience', href: '#hero', id: 'hero' },
    { name: 'Treatments', href: '#services', id: 'services' },
    { name: 'About Us', href: '#about', id: 'about' },
    { name: 'Location', href: '#location', id: 'location' },
    { name: 'Book Visit', href: '#book', id: 'book' },
  ];

  const handleLinkClick = (href: string) => {
    triggerHaptic(12);
    setMobileMenuOpen(false);
  };

  const handleToggleMobileMenu = () => {
    triggerHaptic(15);
    setMobileMenuOpen((prev) => !prev);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-2.5 sm:py-3'
          : 'bg-gradient-to-b from-black/70 via-black/35 to-transparent py-3 sm:py-4 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={() => triggerHaptic(8)}
          className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus:ring-2 focus:ring-sky-500 rounded-xl"
          aria-label="We Design Smiles - Home"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-400 flex items-center justify-center shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform duration-200">
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2C8.5 2 6 4 6 7c0 4 2 6 2 11 0 2.2 1.8 4 4 4s4-1.8 4-4c0-5 2-7 2-11 0-3-2.5-5-6-5z" />
              <path d="M9 10c1.5 1.5 4.5 1.5 6 0" />
            </svg>
          </div>
          <div>
            <span
              className={`text-base sm:text-lg font-black tracking-tight leading-none block font-sans ${
                isScrolled ? 'text-slate-900' : 'text-white'
              }`}
            >
              WE DESIGN SMILES
            </span>
            <span
              className={`text-[9px] sm:text-[10px] font-bold tracking-widest uppercase block mt-0.5 ${
                isScrolled ? 'text-sky-600' : 'text-cyan-300'
              }`}
            >
              Vadodara &bull; Gujarat
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => triggerHaptic(8)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all ${
                  isScrolled
                    ? isActive
                      ? 'text-sky-600 bg-sky-50 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                    : isActive
                    ? 'text-cyan-300 bg-white/15 backdrop-blur-sm'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Button & Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <a
            href="#book"
            onClick={() => triggerHaptic([12, 25, 12])}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-sky-600 to-cyan-500 hover:from-sky-500 hover:to-cyan-400 text-white text-xs font-black shadow-md shadow-sky-500/25 hover:shadow-lg hover:shadow-sky-500/35 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Book Appointment
          </a>

          {/* Mobile Hamburger Toggle with Haptic Feedback */}
          <button
            type="button"
            onClick={handleToggleMobileMenu}
            className={`lg:hidden p-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors ${
              isScrolled ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg className="w-6 h-6 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.2">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu with Staggered Dropping / Cascading Animation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[56px] bg-slate-950/95 backdrop-blur-2xl border-b border-slate-800 shadow-2xl p-5 transition-all duration-400">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link, index) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                style={{
                  animationDelay: `${index * 60}ms`,
                }}
                className="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold text-white hover:bg-white/10 hover:text-cyan-300 transition-all transform animate-in slide-in-from-top-3 fade-in duration-300"
              >
                <span>{link.name}</span>
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}

            {/* Dropping CTA Button */}
            <div
              style={{ animationDelay: `${navLinks.length * 60}ms` }}
              className="pt-2 animate-in slide-in-from-top-3 fade-in duration-300"
            >
              <a
                href="#book"
                onClick={() => handleLinkClick('#book')}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 text-white font-extrabold text-sm shadow-xl shadow-cyan-500/20 active:scale-95 transition-transform"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book Your Appointment
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
