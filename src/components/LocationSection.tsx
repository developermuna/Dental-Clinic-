'use client';

import React from 'react';
import { triggerHaptic } from '../utils/haptics';

export interface BusinessHours {
  weekdays?: string;
  saturday?: string;
  sunday?: string;
}

export interface LocationSectionProps {
  /**
   * Clinic Name
   * @default "WE DESIGN SMILES"
   */
  clinicName?: string;
  /**
   * Physical Address
   * @default "301-304 Crystal Square, RC Dutt Road, Alkapuri, Vadodara, Gujarat 390007"
   */
  address?: string;
  /**
   * Primary Contact Phone Number
   * @default "+91 98765 43210"
   */
  phone?: string;
  /**
   * Primary Contact Email Address
   * @default "care@wedesignsmiles.com"
   */
  email?: string;
  /**
   * Operating Business Hours
   */
  hours?: BusinessHours;
  /**
   * Google Maps Embed Iframe URL
   * @default pre-configured Vadodara, Gujarat Google Maps embed
   */
  mapEmbedUrl?: string;
  /**
   * Directions link URL for "Get Directions" button
   */
  directionsUrl?: string;
  /**
   * Descriptive text about the clinic's accessibility/location
   */
  locationDescription?: string;
  /**
   * Additional custom CSS classes for the section
   */
  className?: string;
}

export const LocationSection: React.FC<LocationSectionProps> = ({
  clinicName = 'WE DESIGN SMILES',
  address = '301-304 Crystal Square, RC Dutt Road, Alkapuri, Vadodara, Gujarat 390007',
  phone = '+91 98765 43210',
  email = 'care@wedesignsmiles.com',
  hours = {
    weekdays: '9:00 AM – 6:00 PM',
    saturday: '10:00 AM – 4:00 PM',
    sunday: 'Closed (Emergency On-Call)',
  },
  mapEmbedUrl = 'https://maps.google.com/maps?q=Alkapuri,+Vadodara,+Gujarat,+India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=Alkapuri,+Vadodara,+Gujarat',
  locationDescription = 'Conveniently situated in the heart of Alkapuri, Vadodara. Features dedicated patient valet parking, wheelchair-accessible elevators, and state-of-the-art diagnostic imaging suites.',
  className = '',
}) => {
  const cleanPhone = phone.replace(/[^+\d]/g, '');

  return (
    <section
      id="location"
      className={`py-20 sm:py-28 bg-gradient-to-b from-slate-900 via-slate-950 to-black text-white relative overflow-hidden ${className}`}
      aria-label="Clinic Location & Contact Information"
    >
      {/* Glow */}
      <div
        className="absolute top-1/4 -left-20 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-20"
        style={{ backgroundColor: '#06b6d4' }}
      />
      <div
        className="absolute bottom-10 -right-20 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-15"
        style={{ backgroundColor: '#0284c7' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border backdrop-blur-md shadow-sm"
            style={{
              backgroundColor: 'rgba(6, 182, 212, 0.1)',
              borderColor: 'rgba(6, 182, 212, 0.3)',
              color: '#06b6d4',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: '#06b6d4' }} />
            Visit Our Studio
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Location & Contact Details
          </h2>

          <p className="mt-3.5 text-xs sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Experience premium dental care in Vadodara, Gujarat. We are easily accessible with dedicated patient parking and modern clinic amenities.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Contact Card */}
          <div className="lg:col-span-5 bg-slate-900/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-800 shadow-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-5 sm:space-y-6">
              {/* Brand & Badge */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800/80">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-sans">
                    {clinicName}
                  </h3>
                  <span className="text-xs font-bold uppercase tracking-widest block mt-0.5" style={{ color: '#06b6d4' }}>
                    Vadodara &bull; Gujarat
                  </span>
                </div>

                <div className="flex flex-col items-end shrink-0 bg-slate-800/90 px-3 py-1.5 rounded-xl border border-slate-700">
                  <div className="flex items-center text-amber-400 text-xs font-black">
                    <span>★ 5.0</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-medium">Top Rated Studio</span>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-md"
                  style={{ backgroundColor: 'rgba(6, 182, 212, 0.15)', color: '#06b6d4' }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Clinic Address
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-slate-200 leading-relaxed">
                    {address}
                  </p>
                </div>
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <svg className="w-4 h-4" style={{ color: '#06b6d4' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Phone</span>
                  </div>
                  <a
                    href={`tel:${cleanPhone}`}
                    onClick={() => triggerHaptic(8)}
                    className="text-xs sm:text-sm font-bold text-white hover:text-cyan-300 transition-colors block"
                  >
                    {phone}
                  </a>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-cyan-500/40 transition-colors">
                  <div className="flex items-center gap-2 mb-1">
                    <svg className="w-4 h-4" style={{ color: '#06b6d4' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-400">Email</span>
                  </div>
                  <a
                    href={`mailto:${email}`}
                    onClick={() => triggerHaptic(8)}
                    className="text-xs font-bold text-white hover:text-cyan-300 transition-colors block truncate"
                    title={email}
                  >
                    {email}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
                <div className="flex items-center gap-2 mb-2.5">
                  <svg className="w-4 h-4" style={{ color: '#06b6d4' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Business Hours
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs">
                  <li className="flex justify-between items-center text-slate-300 pb-1.5 border-b border-slate-800/80">
                    <span className="font-medium">Monday &ndash; Friday</span>
                    <span className="font-bold text-white">{hours.weekdays}</span>
                  </li>
                  <li className="flex justify-between items-center text-slate-300 pb-1.5 border-b border-slate-800/80">
                    <span className="font-medium">Saturday</span>
                    <span className="font-bold text-white">{hours.saturday}</span>
                  </li>
                  <li className="flex justify-between items-center text-slate-300">
                    <span className="font-medium">Sunday</span>
                    <span className="font-semibold text-rose-400">{hours.sunday}</span>
                  </li>
                </ul>
              </div>

              {locationDescription && (
                <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed italic">
                  &ldquo;{locationDescription}&rdquo;
                </p>
              )}
            </div>

            {/* "Get Directions" */}
            <div className="pt-1">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerHaptic(12)}
                style={{ backgroundColor: '#06b6d4' }}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg hover:brightness-110 active:scale-98 transition-all"
              >
                <span>Get Directions</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Embed */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="relative w-full aspect-[16/9] max-h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-950 group">
              <iframe
                title={`Google Map Location of ${clinicName} in Vadodara, Gujarat`}
                src={mapEmbedUrl}
                className="w-full h-full border-0 filter contrast-125 opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                style={{ minHeight: '300px' }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

              <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-slate-950/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/80 text-[11px] sm:text-xs font-bold text-white shadow-xl flex items-center gap-2">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#06b6d4' }} />
                <span>Vadodara Studio &bull; Open Now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
