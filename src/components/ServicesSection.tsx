'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { triggerHaptic } from '../utils/haptics';

gsap.registerPlugin(ScrollTrigger);

interface DentalService {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: React.ReactNode;
  popular?: boolean;
}

const services: DentalService[] = [
  {
    id: 'cosmetic',
    title: 'Smile Design & Veneers',
    category: 'Aesthetic Dentistry',
    description:
      'Ultra-thin custom porcelain veneers and digital smile simulations designed to enhance your natural beauty with precision.',
    popular: true,
    icon: (
      <svg className="w-6 h-6 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    category: 'Restorative & Surgical',
    description:
      'Permanent, biocompatible titanium and zirconia implants that restore tooth function, bone integrity, and a confident smile.',
    popular: true,
    icon: (
      <svg className="w-6 h-6 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
  },
  {
    id: 'ortho',
    title: 'Invisalign & Clear Aligners',
    category: 'Modern Orthodontics',
    description:
      'Discreet, comfortable teeth straightening using custom 3D printed aligners without metal brackets or wires.',
    icon: (
      <svg className="w-6 h-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: 'whitening',
    title: 'Laser Teeth Whitening',
    category: 'Preventative & Cosmetic',
    description:
      'In-office advanced light-activated laser whitening that brightens enamel up to 8 shades in a single comfortable 60-minute visit.',
    icon: (
      <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 'hygiene',
    title: 'Comprehensive Hygiene & Spa',
    category: 'Periodontal Care',
    description:
      'Gentle ultrasonic scaling, airflow stain removal, and deep periodontal maintenance designed for soothing comfort.',
    icon: (
      <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    id: 'emergency',
    title: 'Emergency Dental Care',
    category: 'Immediate Relief',
    description:
      'Same-day priority appointments for acute tooth pain, broken crowns, dental trauma, and urgent restorations.',
    icon: (
      <svg className="w-6 h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export const ServicesSection: React.FC = () => {
  const pinContainerRef = useRef<HTMLDivElement | null>(null);
  const cardContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const pinContainer = pinContainerRef.current;
    const cardContainer = cardContainerRef.current;
    if (!pinContainer || !cardContainer) return;

    const cards = cardContainer.querySelectorAll('.treatment-card');
    if (cards.length === 0) return;

    // Check if on mobile vs desktop. On mobile, let's keep it simple or slightly adjusted
    const isMobile = window.innerWidth < 768;

    // Create custom GSAP timeline for scroll-driven card stacking
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinContainer,
        pin: true,
        scrub: 1,
        start: 'top top',
        end: `+=${cards.length * 90}%`,
        invalidateOnRefresh: true,
      },
    });

    // Set initial off-screen positioning for all cards except the first
    cards.forEach((card, index) => {
      if (index > 0) {
        gsap.set(card, {
          x: isMobile ? '120%' : '140%',
          rotate: isMobile ? 3 : 6,
          scale: 0.95,
        });
      }
    });

    // Animate cards one by one entering from the right and stacking over the previous ones
    cards.forEach((card, index) => {
      if (index > 0) {
        tl.to(card, {
          x: '0%',
          rotate: 0,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          onStart: () => {
            triggerHaptic(10);
          },
        });

        // Subtly scale down & dim the previous card to simulate layering / depth
        const prevCard = cards[index - 1];
        tl.to(
          prevCard,
          {
            scale: 0.94 - index * 0.015,
            y: isMobile ? '-10px' : '-20px',
            opacity: 0.7,
            duration: 0.8,
            ease: 'power2.inOut',
          },
          '<' // Starts at the same time as the current card transition
        );
      }
    });

    return () => {
      if (tl.scrollTrigger) {
        tl.scrollTrigger.kill();
      }
      tl.kill();
    };
  }, []);

  return (
    <div ref={pinContainerRef} className="relative w-full overflow-hidden bg-slate-50 text-slate-900">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-100/70 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Main Section Content Wrapper */}
      <div className="min-h-screen w-full flex flex-col justify-center py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100/90 text-sky-700 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
              World-Class Care
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Comprehensive Dental Treatments
            </h2>
            <p className="mt-3 text-xs sm:text-base text-slate-600 max-w-2xl mx-auto">
              From preventive wellness to complete cosmetic transformations, our specialized clinicians combine artistic precision with cutting-edge technology.
            </p>
          </div>

          {/* Cards Stack Viewport Container */}
          <div
            ref={cardContainerRef}
            className="relative w-full max-w-xl mx-auto h-[380px] sm:h-[350px] flex items-center justify-center"
          >
            {services.map((service, index) => (
              <div
                key={service.id}
                className="treatment-card absolute w-full h-full bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200/80 hover:border-sky-300 flex flex-col justify-between transition-colors duration-300"
                style={{
                  zIndex: index + 10,
                }}
              >
                {service.popular && (
                  <div className="absolute -top-3 right-6 bg-gradient-to-r from-sky-600 to-cyan-500 text-white text-[10px] sm:text-[11px] font-extrabold px-3 py-0.5 rounded-full shadow-sm">
                    Most Popular
                  </div>
                )}

                <div>
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4">
                    {service.icon}
                  </div>

                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600">
                    {service.category}
                  </span>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1 mb-2">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* CTA Action */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href="#book"
                    onClick={() => triggerHaptic(10)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors"
                  >
                    <span>Book This Treatment</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesSection;
