'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import BookingForm, { BookingFormData } from './BookingForm';
import { triggerHaptic } from '../utils/haptics';

export interface BookingFormSectionProps {
  /**
   * Base folder path for background video frames
   * @default "/videos/video_3_frames"
   */
  videoFramePath?: string;
  /**
   * Total number of frames in sequence
   * @default 160
   */
  totalFrames?: number;
  /**
   * Zero pad digits (3 for frame_001.webp)
   * @default 3
   */
  zeroPad?: number;
  /**
   * Image format extension
   * @default "webp"
   */
  extension?: string;
  /**
   * Optional custom submit handler
   */
  onSubmit?: (data: BookingFormData) => Promise<void> | void;
  /**
   * Custom CSS classes for the section
   */
  className?: string;
  /**
   * Height multiplier for scroll track in vh units
   * @default 160
   */
  scrollTrackHeightVh?: number;
}

export const BookingFormSection: React.FC<BookingFormSectionProps> = ({
  videoFramePath = '/videos/video_3_frames',
  totalFrames = 160,
  zeroPad = 3,
  extension = 'webp',
  onSubmit,
  className = '',
  scrollTrackHeightVh = 160,
}) => {
  // ─── State Management ────────────────────────────────────────────────────────
  const [currentFrame, setCurrentFrame] = useState<number>(1);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isInView, setIsInView] = useState<boolean>(false);

  // ─── Refs ───────────────────────────────────────────────────────────────────
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const stickyContainerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesCacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const targetFrameRef = useRef<number>(1);
  const currentFrameFloatRef = useRef<number>(1);
  const animFrameIdRef = useRef<number | null>(null);

  // ─── Frame URL Generator ───────────────────────────────────────────────────
  const getFrameUrl = useCallback(
    (index: number): string => {
      const cleanPath = videoFramePath.replace(/\/$/, '');
      const paddedIndex = String(index).padStart(zeroPad, '0');
      const cleanExt = extension.replace(/^\./, '');
      return `${cleanPath}/frame_${paddedIndex}.${cleanExt}`;
    },
    [videoFramePath, zeroPad, extension]
  );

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
      { root: null, rootMargin: '300px 0px', threshold: 0.01 }
    );

    observer.observe(sectionElement);
    return () => observer.disconnect();
  }, []);

  // ─── 2. Preload Frames into Memory Cache ────────────────────────────────────
  useEffect(() => {
    if (!isInView) return;

    let isMounted = true;
    let loadedCount = 0;
    const maxFrames = totalFrames;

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

    loadSingleImage(1).then(() => {
      if (isMounted) renderCanvas(1);
      for (let i = 1; i <= maxFrames; i++) {
        if (i !== 1) loadSingleImage(i);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [isInView, totalFrames, getFrameUrl]);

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

  // ─── 5. Smooth Interpolation Loop ───────────────────────────────────────────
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
      }
      animFrameIdRef.current = requestAnimationFrame(tick);
    };

    animFrameIdRef.current = requestAnimationFrame(tick);
    return () => {
      active = false;
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
    };
  }, [renderCanvas]);

  // ─── 6. Scroll Tracking ─────────────────────────────────────────────────────
  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollableDistance = section.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / scrollableDistance));
      const calculatedTarget = 1 + progress * (totalFrames - 1);
      targetFrameRef.current = Math.min(totalFrames, Math.max(1, calculatedTarget));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [totalFrames]);

  return (
    <section
      id="book"
      ref={sectionRef}
      className={`relative w-full bg-black text-white ${className}`}
      style={{ minHeight: `${scrollTrackHeightVh}vh` }}
      aria-label="Appointment Booking Section"
    >
      {/* Pinned Background Video Scrubber Canvas (No page divider) */}
      <div
        ref={stickyContainerRef}
        className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center bg-black select-none pointer-events-none"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover block filter brightness-95 contrast-105"
          style={{ width: '100%', height: '100%' }}
        />

        {/* Ambient Subtle Vignette for maximum background video clarity */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/20 to-black/45 pointer-events-none" />

        {/* Loading Indicator */}
        {!isLoaded && isInView && (
          <div className="absolute top-8 right-8 z-30 bg-black/70 px-3.5 py-1.5 rounded-full border border-slate-700 text-xs font-semibold text-white backdrop-blur-md flex items-center gap-2">
            <div className="w-3.5 h-3.5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
            <span>Loading Experience {loadProgress}%</span>
          </div>
        )}
      </div>

      {/* Foreground Content: Transparent Booking Form Floating on Top */}
      <div className="relative z-20 -mt-[100vh] min-h-screen flex flex-col items-center justify-center py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl mx-auto space-y-6 sm:space-y-8">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight drop-shadow-lg">
              Reserve Your Consultation
            </h2>
            <p className="text-xs sm:text-base text-slate-100 drop-shadow-md max-w-xl mx-auto">
              Choose your preferred date and time to begin your journey to a radiant, confident smile.
            </p>
          </div>

          {/* Transparent Frosted Glass Booking Form */}
          <div className="w-full flex justify-center">
            <BookingForm onSubmit={onSubmit} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingFormSection;
