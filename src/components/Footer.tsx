'use client';

import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Clinic Brand & Philosophy */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-600 to-cyan-400 flex items-center justify-center text-white shadow-md">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 2C8.5 2 6 4 6 7c0 4 2 6 2 11 0 2.2 1.8 4 4 4s4-1.8 4-4c0-5 2-7 2-11 0-3-2.5-5-6-5z" />
                  <path d="M9 10c1.5 1.5 4.5 1.5 6 0" />
                </svg>
              </div>
              <span className="text-base font-black tracking-tight text-white font-sans">
                WE DESIGN SMILES
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              State-of-the-art cosmetic, restorative, and preventative dental care. Setting the gold standard for patient comfort, digital precision, and radiant smiles.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-bold text-slate-300">
                AACD Member
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-bold text-slate-300">
                ADA Certified
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-bold text-slate-300">
                Invisalign Diamond
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#walkthrough" className="hover:text-cyan-400 transition-colors">Clinic Walkthrough</a></li>
              <li><a href="#results" className="hover:text-cyan-400 transition-colors">Smile Gallery</a></li>
              <li><a href="#clinic-flow" className="hover:text-cyan-400 transition-colors">Clinic Design</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Dental Treatments</a></li>
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">Our Doctors</a></li>
              <li><a href="#location" className="hover:text-cyan-400 transition-colors">Location & Map</a></li>
            </ul>
          </div>

          {/* Treatments Menu */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Specialized Care</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Porcelain Smile Veneers</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">All-on-4 & Single Implants</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Invisalign Clear Aligners</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Laser Enamel Brightening</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Periodontal Dental Spa</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Emergency Same-Day Care</a></li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Studio Contact</h4>
            <p className="text-slate-400">
              450 5th Avenue, Suite 400<br />
              New York, NY 10018
            </p>
            <p className="text-cyan-300 font-semibold">
              Direct: +1 (212) 555-0199
            </p>
            <p className="text-slate-400 text-[11px]">
              Mon - Thu: 7:30 AM - 7:00 PM<br />
              Fri: 8:00 AM - 5:30 PM &bull; Sat: By Appt
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} WE DESIGN SMILES. All rights reserved. Professional Dental Corporation.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">HIPAA Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Care</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Patient Portal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
