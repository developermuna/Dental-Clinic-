'use client';

import React from 'react';
import { triggerHaptic } from '../utils/haptics';

interface TeamMember {
  name: string;
  role: string;
  credentials: string;
  specialty: string;
  bio: string;
  imageBg: string;
}

const teamMembers: TeamMember[] = [
  {
    name: 'Dr. Elena Vance, DDS, FAGD',
    role: 'Lead Cosmetic Dentist & Founder',
    credentials: 'Columbia University College of Dental Medicine',
    specialty: 'Smile Aesthetics & Digital Veneers',
    bio: 'With over 14 years of clinical artistry, Dr. Vance combines high-precision digital dentistry with bespoke aesthetics to craft harmonious, radiant smiles.',
    imageBg: 'from-sky-700 to-cyan-800',
  },
  {
    name: 'Dr. Marcus Sterling, DMD, MS',
    role: 'Board-Certified Prosthodontist & Surgeon',
    credentials: 'Harvard School of Dental Medicine',
    specialty: 'Implantology & Full-Mouth Restorations',
    bio: 'Specializing in computer-guided 3D implant surgery and full-arch rehabilitation, Dr. Sterling is dedicated to restoring full function and long-lasting health.',
    imageBg: 'from-slate-700 to-sky-900',
  },
  {
    name: 'Dr. Chloe Aris, DDS',
    role: 'Orthodontic Specialist',
    credentials: 'UCSF School of Dentistry',
    specialty: 'Invisalign Diamond Provider & Airway Ortho',
    bio: 'Dr. Aris focuses on non-invasive aligner therapy that optimizes facial symmetry, dental alignment, and airway health for teens and adults.',
    imageBg: 'from-teal-700 to-cyan-900',
  },
];

const stats = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '12,500+', label: 'Smiles Transformed' },
  { value: '99.8%', label: 'Patient Satisfaction' },
  { value: '5.0 ★', label: 'Over 650+ Reviews' },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white text-slate-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16 sm:mb-20">
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-50 text-cyan-700 text-xs font-bold uppercase tracking-wider shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
              Our Story & Mission
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Where Clinical Excellence Meets Bespoke Artistry
            </h2>
            <p className="text-sm sm:text-lg text-slate-600 leading-relaxed">
              At <strong className="text-slate-900 font-bold">WE DESIGN SMILES</strong>, we believe dental visits should feel like a rejuvenating wellness experience rather than a clinical chore. Founded with a vision to redefine modern dentistry, we blend 3D facial imaging, biomimetic techniques, and calming spa-inspired spaces.
            </p>
            <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
              Our mission is simple: to listen closely to your goals, deliver transparent care with zero anxiety, and craft healthy smiles that elevate your confidence for a lifetime.
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-7 h-7 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">Digital Precision</h4>
                  <p className="text-[11px] text-slate-500">Zero radiation 3D scanning</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="w-7 h-7 rounded-xl bg-cyan-100 text-cyan-600 flex items-center justify-center shrink-0 font-bold text-xs">
                  ✓
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">Anxiety-Free Comfort</h4>
                  <p className="text-[11px] text-slate-500">Sedation & noise-canceling audio</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5 sm:gap-5">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                onClick={() => triggerHaptic(6)}
                className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-50 to-sky-50/50 border border-slate-200/80 text-center flex flex-col justify-center items-center shadow-xs hover:shadow-md transition-shadow cursor-default"
              >
                <div className="text-2xl sm:text-4xl lg:text-5xl font-black bg-gradient-to-r from-sky-600 to-cyan-500 bg-clip-text text-transparent mb-1">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs font-bold text-slate-600 uppercase tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Doctors Team Grid */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <h3 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Meet Our Specialist Clinicians
            </h3>
            <p className="mt-2 text-xs sm:text-base text-slate-600">
              Passionate leaders in aesthetic and restorative dental medicine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {teamMembers.map((doc, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl sm:rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                {/* Doctor Avatar / Header */}
                <div
                  className={`h-40 sm:h-48 bg-gradient-to-br ${doc.imageBg} p-5 sm:p-6 flex flex-col justify-between text-white relative`}
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-base sm:text-lg font-bold">
                    {doc.name.charAt(4)}
                  </div>
                  <div>
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-cyan-200 block mb-1">
                      {doc.specialty}
                    </span>
                    <h4 className="text-base sm:text-lg font-bold leading-snug">{doc.name}</h4>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-xs font-bold text-sky-600 mb-1">{doc.role}</div>
                    <div className="text-[11px] text-slate-500 font-medium mb-3 flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      </svg>
                      {doc.credentials}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{doc.bio}</p>
                  </div>

                  <a
                    href="#book"
                    onClick={() => triggerHaptic(10)}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 sm:py-3 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-xs font-bold text-slate-800 hover:text-sky-600 transition-colors active:scale-98"
                  >
                    Consult with {doc.name.split(',')[0]}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
