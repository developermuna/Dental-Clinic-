'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { triggerHaptic } from '../utils/haptics';

export interface HeroVideoSectionProps {
  /**
   * Additional custom CSS classes for the container
   */
  className?: string;
  /**
   * Height multiplier for scroll track in vh units (320vh allows smooth pacing for 415 frames)
   * @default 320
   */
  scrollTrackHeightVh?: number;
}

const TOTAL_SEGMENT_1_FRAMES = 240; // video_1_frames (frame_000001.webp - frame_000240.webp)
const TOTAL_SEGMENT_2_FRAMES = 175; // video_2_frames (frame_001.webp - frame_175.webp)
const TOTAL_COMBINED_FRAMES = TOTAL_SEGMENT_1_FRAMES + TOTAL_SEGMENT_2_FRAMES; // 415 frames

export const HeroVideoSection: React.FC<HeroVideoSectionProps> = ({
  className = '',
  scrollTrackHeightVh = 320,
}) => {
  // ─── State Management ────────────────────────────────────────────────────────
  const [currentFrame, setCurrentFrame] = useState<number>(1);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isInView, setIsInView] = useState<boolean>(false);
  const [hasScrolled, setHasScrolled] = useState<boolean>(false);
  const [activePhase, setActivePhase] = useState<1 | 2>(1);

  // ─── Refs ───────────────────────────────────────────────────────────────────
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const stickyContainerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesCacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const targetFrameRef = useRef<number>(1);
  const currentFrameFloatRef = useRef<number>(1);
  const animFrameIdRef = useRef<number | null>(null);

  // ─── Helper: Generate Combined Frame URL ───────────────────────────────────
  const getFrameUrl = useCallback((index: number): string => {
    if (index <= TOTAL_SEGMENT_1_FRAMES) {
      const paddedIndex = String(index).padStart(6, '0');
      return `/videos/video_1_frames/frame_${paddedIndex}.webp`;
    } else {
      const localIndex = index - TOTAL_SEGMENT_1_FRAMES;
      const paddedIndex = String(localIndex).padStart(3, '0');
      return `/videos/video_2_frames/frame_${paddedIndex}.webp`;
    }
  }, []);

  // ─── 1. Intersection Observer for Lazy Loading ──────────────────────────────
  useEffect(() => {
    const sectionElement = sectionRef.current;
    if (!sectionElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { root: null, rootMargin: '200px 0px', threshold: 0.01 }
    );

    observer.observe(sectionElement);
    return () => observer.disconnect();
  }, []);

  // ─── 2. Progressive Frame Preloading ────────────────────────────────────────
  useEffect(() => {
    if (!isInView) return;

    let isMounted = true;
    let loadedCount = 0;
    const maxFrames = TOTAL_COMBINED_FRAMES;

    imagesCacheRef.current.clear();
    setIsLoaded(false);
    setLoadProgress(0);

    const loadSingleImage = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = getFrameUrl(index);

        img.onload = () => {
          if (!isMounted) return;
          imagesCacheRef.current.set(index, img);
          loadedCount++;
          setLoadProgress(Math.round((loadedCount / maxFrames) * 100));
          if (loadedCount >= maxFrames) {
            setIsLoaded(true);
          }
          resolve();
        };

        img.onerror = () => {
          if (!isMounted) return;
          loadedCount++;
          if (loadedCount >= maxFrames) {
            setIsLoaded(true);
          }
          resolve();
        };
      });
    };

    Promise.all([loadSingleImage(1), loadSingleImage(TOTAL_SEGMENT_1_FRAMES + 1)]).then(() => {
      if (isMounted) {
        renderCanvas(1);
      }

      for (let i = 1; i <= maxFrames; i++) {
        if (i !== 1 && i !== TOTAL_SEGMENT_1_FRAMES + 1) {
          loadSingleImage(i);
        }
      }
    });

    return () => {
      isMounted = false;
    };
  }, [isInView, getFrameUrl]);

  // ─── 3. Canvas Rendering Routine ────────────────────────────────────────────
  const renderCanvas = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let img = imagesCacheRef.current.get(frameIndex);
    if (!img || !img.complete || img.naturalWidth === 0) {
      const cachedKeys = Array.from(imagesCacheRef.current.keys());
      if (cachedKeys.length > 0) {
        const nearest = cachedKeys.reduce((prev, curr) =>
          Math.abs(curr - frameIndex) < Math.abs(prev - frameIndex) ? curr : prev
        );
        img = imagesCacheRef.current.get(nearest);
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const { width: canvasWidth, height: canvasHeight } = canvas;
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    const hRatio = canvasWidth / imgWidth;
    const vRatio = canvasHeight / imgHeight;
    const ratio = Math.max(hRatio, vRatio);

    const renderW = imgWidth * ratio;
    const renderH = imgHeight * ratio;
    const shiftX = (canvasWidth - renderW) / 2;
    const shiftY = (canvasHeight - renderH) / 2;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, imgWidth, imgHeight, shiftX, shiftY, renderW, renderH);
  }, []);

  // ─── 4. Sync Canvas Resolution ──────────────────────────────────────────────
  const updateCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    const container = stickyContainerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    renderCanvas(Math.round(currentFrameFloatRef.current));
  }, [renderCanvas]);

  useEffect(() => {
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize, { passive: true });
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, [updateCanvasSize]);

  // ─── 5. Smooth Interpolation Loop (Lerp for 60fps) ──────────────────────────
  useEffect(() => {
    let active = true;

    const tick = () => {
      if (!active) return;
      const diff = targetFrameRef.current - currentFrameFloatRef.current;
      if (Math.abs(diff) > 0.01) {
        currentFrameFloatRef.current += diff * 0.15;
        const roundedFrame = Math.round(currentFrameFloatRef.current);
        setCurrentFrame(roundedFrame);
        renderCanvas(roundedFrame);

        if (roundedFrame > TOTAL_SEGMENT_1_FRAMES) {
          setActivePhase(2);
        } else {
          setActivePhase(1);
        }
      }
      animFrameIdRef.current = requestAnimationFrame(tick);
    };

    animFrameIdRef.current = requestAnimationFrame(tick);
    return () => {
      active = false;
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [renderCanvas]);

  // ─── 6. Scroll Tracking & Haptics ───────────────────────────────────────────
  useEffect(() => {
    let lastReportedPhase = 1;

    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollableDistance = section.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / scrollableDistance));
      if (progress > 0.02 && !hasScrolled) {
        setHasScrolled(true);
      }

      // Haptic bump on phase change
      const currentPhaseCalc = progress > 0.55 ? 2 : 1;
      if (currentPhaseCalc !== lastReportedPhase) {
        lastReportedPhase = currentPhaseCalc;
        triggerHaptic(10);
      }

      const calculatedTarget = 1 + progress * (TOTAL_COMBINED_FRAMES - 1);
      targetFrameRef.current = Math.min(TOTAL_COMBINED_FRAMES, Math.max(1, calculatedTarget));
    };

    const handleWheel = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        if (!hasScrolled && Math.abs(e.deltaY) > 5) {
          setHasScrolled(true);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [hasScrolled]);

  return (
    <section
      ref={sectionRef}
      className={`relative w-full bg-black text-slate-900 ${className}`}
      style={{ height: `${scrollTrackHeightVh}vh` }}
      aria-label="We Design Smiles Walkthrough and Results Experience"
    >
      {/* Pinned / Sticky Viewport Container */}
      <div
        ref={stickyContainerRef}
        className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center bg-black select-none"
      >
        {/* Full-width Canvas Wrapper */}
        <div className="relative w-full h-full max-w-full flex items-center justify-center">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover block cursor-default"
            style={{ width: '100%', height: '100%' }}
          />

          {/* Lazy Preload Progress Indicator */}
          {!isLoaded && isInView && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/70 backdrop-blur-md transition-opacity duration-500">
              <div className="flex items-center space-x-3 text-white">
                <div className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                <span className="text-xs sm:text-sm font-bold tracking-wider uppercase">
                  Loading Experience ({loadProgress}%)
                </span>
              </div>
              <div className="w-44 sm:w-56 h-1.5 bg-white/20 rounded-full mt-3 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 transition-all duration-150"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Top Subtle Gradient */}
          <div className="absolute top-0 inset-x-0 h-24 sm:h-32 bg-gradient-to-b from-black/50 via-black/20 to-transparent pointer-events-none z-10" />

          {/* Center Call-to-Action "Book Appointment" Button */}
          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-4">
            <a
              href="#book"
              onClick={() => triggerHaptic([15, 30, 15])}
              className="pointer-events-auto inline-flex items-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-600 hover:from-sky-500 hover:to-cyan-400 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50 border border-white/30 backdrop-blur-md transform transition-all duration-300 hover:scale-105 active:scale-95 animate-pulse"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>Book Appointment</span>
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          {/* Bottom 15% White Gradient Overlay */}
          <div className="absolute bottom-0 inset-x-0 h-[32%] sm:h-[26%] lg:h-[20%] bg-gradient-to-t from-white/95 via-white/85 to-transparent pointer-events-none z-10" />

          {/* Bottom Dynamic Typography Overlay (Cross-fading between Walkthrough & Smile Gallery without phase labels) */}
          <div className="absolute bottom-0 inset-x-0 z-20 px-4 sm:px-6 pb-6 sm:pb-10 lg:pb-12 flex flex-col items-center text-center">
            <div className="max-w-4xl mx-auto space-y-1.5 sm:space-y-2.5 relative w-full">
              {/* Message 1 (Reception to Chair) */}
              <div
                className={`transition-all duration-600 ease-out transform ${
                  activePhase === 1
                    ? 'opacity-100 translate-y-0 pointer-events-auto scale-100'
                    : 'opacity-0 -translate-y-3 pointer-events-none absolute inset-0 scale-95'
                }`}
              >
                <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 drop-shadow-sm font-sans leading-tight">
                  We Design Smiles - Professional Dental Care
                </h1>
                <p className="text-xs sm:text-base md:text-lg lg:text-xl font-semibold text-slate-700 max-w-2xl mx-auto drop-shadow-sm mt-1 sm:mt-1.5 leading-snug">
                  Your journey to perfect smiles starts here.
                </p>
              </div>

              {/* Message 2 (Smile Transformations) */}
              <div
                className={`transition-all duration-600 ease-out transform ${
                  activePhase === 2
                    ? 'opacity-100 translate-y-0 pointer-events-auto scale-100'
                    : 'opacity-0 translate-y-3 pointer-events-none absolute inset-0 scale-95'
                }`}
              >
                <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 drop-shadow-sm font-sans leading-tight">
                  See Our Smile Transformations - Before & After Results
                </h2>
                <p className="text-xs sm:text-base md:text-lg lg:text-xl font-semibold text-slate-700 max-w-2xl mx-auto drop-shadow-sm mt-1 sm:mt-1.5 leading-snug">
                  Join hundreds of satisfied patients who achieved their dream smiles.
                </p>
              </div>
            </div>

            {/* Subtle Scroll Indicator */}
            <div
              className={`mt-3 sm:mt-5 transition-all duration-700 flex flex-col items-center gap-1 ${
                hasScrolled ? 'opacity-30 hover:opacity-100' : 'opacity-100'
              }`}
            >
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-600">
                Scroll to Explore
              </span>
              <div className="flex flex-col items-center animate-bounce">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 text-slate-800"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroVideoSection;
