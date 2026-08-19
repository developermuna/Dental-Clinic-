import React from 'react';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import Navbar from './components/Navbar';
import HeroVideoSection from './components/HeroVideoSection';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import LocationSection from './components/LocationSection';
import BookingFormSection from './components/BookingFormSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-cyan-500 selection:text-white">
        {/* Sticky Header / Navigation */}
        <Navbar />

        <main>
          {/* ========================================================================= */}
          {/* 1. UNIFIED HERO VIDEO SECTION: Phase 1 (Walkthrough) + Phase 2 (Results)  */}
          {/* ========================================================================= */}
          <section id="hero" className="relative">
            <HeroVideoSection scrollTrackHeightVh={320} />
          </section>

          {/* ========================================================================= */}
          {/* 2. SERVICES / TREATMENTS MENU SECTION                                     */}
          {/* ========================================================================= */}
          <ServicesSection />

          {/* ========================================================================= */}
          {/* 3. ABOUT US & DOCTOR CREDENTIALS SECTION                                  */}
          {/* ========================================================================= */}
          <AboutSection />

          {/* ========================================================================= */}
          {/* 4. LOCATION & RESPONSIVE GOOGLE MAP SECTION (Vadodara, Gujarat)           */}
          {/* ========================================================================= */}
          <LocationSection />

          {/* ========================================================================= */}
          {/* 5. BOOK APPOINTMENT WITH PHASE 3 CLINIC DESIGN VIDEO BACKGROUND           */}
          {/* ========================================================================= */}
          <BookingFormSection
            videoFramePath="/videos/video_3_frames"
            totalFrames={160}
            zeroPad={3}
            extension="webp"
          />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
