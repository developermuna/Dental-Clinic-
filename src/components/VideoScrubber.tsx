import React, { useEffect, useRef, useState, useCallback } from 'react';

export interface VideoScrubberProps {
  /**
   * Base folder path where frames are located (e.g., "/videos/video_1_frames")
   */
  folderPath?: string;
  /**
   * Total number of frames in the sequence
   */
  totalFrames?: number;
  /**
   * Custom function to get frame file path.
   * If provided, overrides default folderPath + pattern resolution.
   */
  getFrameUrl?: (index: number) => string;
  /**
   * File extension format ('jpg' | 'png' | 'webp')
   * Default is 'jpg' or 'png'
   */
  extension?: string;
  /**
   * Number of digits to pad (e.g. 4 for frame_0001, 6 for frame_000001, 3 for frame_001)
   */
  zeroPad?: number;
  /**
   * File prefix before the number, default is 'frame_'
   */
  filePrefix?: string;
  /**
   * Starting frame index (usually 1 or 0)
   */
  startIndex?: number;
  /**
   * Interaction mode: 'slider' | 'drag' | 'hover' | 'scroll' | 'autoplay'
   */
  mode?: 'slider' | 'drag' | 'hover' | 'scroll' | 'autoplay';
  /**
   * Frames per second for autoplay mode
   */
  fps?: number;
  /**
   * Canvas object fit: 'cover' | 'contain'
   */
  objectFit?: 'cover' | 'contain';
  /**
   * Custom CSS class names
   */
  className?: string;
  /**
   * Aspect ratio string (e.g. "16/9", "4/3", "1/1")
   */
  aspectRatio?: string;
  /**
   * Callback fired when current frame changes
   */
  onFrameChange?: (currentFrame: number, progress: number) => void;
  /**
   * Children / Overlay content to render over canvas
   */
  children?: React.ReactNode;
}

export const VideoScrubber: React.FC<VideoScrubberProps> = ({
  folderPath = '/videos/video_1_frames',
  totalFrames = 240,
  getFrameUrl,
  extension = 'webp',
  zeroPad = 6,
  filePrefix = 'frame_',
  startIndex = 1,
  mode = 'drag',
  fps = 30,
  objectFit = 'contain',
  className = '',
  aspectRatio = '16/9',
  onFrameChange,
  children,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [currentFrame, setCurrentFrame] = useState<number>(startIndex);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(mode === 'autoplay');
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Cached Image elements
  const imagesRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  // Helper to build frame URL
  const resolveFrameUrl = useCallback(
    (index: number) => {
      if (getFrameUrl) {
        return getFrameUrl(index);
      }
      const paddedNumber = String(index).padStart(zeroPad, '0');
      const cleanFolderPath = folderPath.replace(/\/$/, '');
      const cleanExtension = extension.replace(/^\./, '');
      return `${cleanFolderPath}/${filePrefix}${paddedNumber}.${cleanExtension}`;
    },
    [getFrameUrl, folderPath, zeroPad, filePrefix, extension]
  );

  // Preload frame images
  useEffect(() => {
    let loadedCount = 0;
    const maxFrames = totalFrames;
    const targetStartIndex = startIndex;
    const targetEndIndex = targetStartIndex + maxFrames - 1;
    imagesRef.current.clear();
    setIsLoaded(false);
    setLoadProgress(0);

    for (let i = targetStartIndex; i <= targetEndIndex; i++) {
      const img = new Image();
      const frameUrl = resolveFrameUrl(i);
      img.src = frameUrl;

      img.onload = () => {
        imagesRef.current.set(i, img);
        loadedCount++;
        const progress = Math.round((loadedCount / maxFrames) * 100);
        setLoadProgress(progress);
        if (loadedCount >= maxFrames) {
          setIsLoaded(true);
        }
      };

      img.onerror = () => {
        loadedCount++;
        if (loadedCount >= maxFrames) {
          setIsLoaded(true);
        }
      };
    }
  }, [totalFrames, startIndex, resolveFrameUrl]);

  // Render current frame to canvas
  const renderFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const img = imagesRef.current.get(frameIndex);
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const { width: canvasWidth, height: canvasHeight } = canvas;
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      if (objectFit === 'contain') {
        const hRatio = canvasWidth / img.naturalWidth;
        const vRatio = canvasHeight / img.naturalHeight;
        const ratio = Math.min(hRatio, vRatio);
        const centerShiftX = (canvasWidth - img.naturalWidth * ratio) / 2;
        const centerShiftY = (canvasHeight - img.naturalHeight * ratio) / 2;

        ctx.drawImage(
          img,
          0,
          0,
          img.naturalWidth,
          img.naturalHeight,
          centerShiftX,
          centerShiftY,
          img.naturalWidth * ratio,
          img.naturalHeight * ratio
        );
      } else {
        // cover
        const hRatio = canvasWidth / img.naturalWidth;
        const vRatio = canvasHeight / img.naturalHeight;
        const ratio = Math.max(hRatio, vRatio);
        const centerShiftX = (canvasWidth - img.naturalWidth * ratio) / 2;
        const centerShiftY = (canvasHeight - img.naturalHeight * ratio) / 2;

        ctx.drawImage(
          img,
          0,
          0,
          img.naturalWidth,
          img.naturalHeight,
          centerShiftX,
          centerShiftY,
          img.naturalWidth * ratio,
          img.naturalHeight * ratio
        );
      }
    },
    [objectFit]
  );

  // Keep canvas resolution synced to container
  const updateCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    renderFrame(currentFrame);
  }, [currentFrame, renderFrame]);

  useEffect(() => {
    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, [updateCanvasSize]);

  // Update canvas whenever currentFrame changes
  useEffect(() => {
    renderFrame(currentFrame);
    if (onFrameChange) {
      const progress = (currentFrame - startIndex) / (totalFrames - 1 || 1);
      onFrameChange(currentFrame, Math.max(0, Math.min(1, progress)));
    }
  }, [currentFrame, renderFrame, onFrameChange, startIndex, totalFrames]);

  // Autoplay loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = 1000 / fps;
    const animate = (time: number) => {
      if (time - lastTimeRef.current >= interval) {
        lastTimeRef.current = time;
        setCurrentFrame((prev) => {
          const next = prev + 1;
          return next > startIndex + totalFrames - 1 ? startIndex : next;
        });
      }
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, fps, startIndex, totalFrames]);

  // Coordinate / Ratio to frame index calculation
  const setFrameFromPosition = useCallback(
    (clientX: number) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const targetFrame = Math.round(startIndex + ratio * (totalFrames - 1));
      setCurrentFrame(targetFrame);
    },
    [startIndex, totalFrames]
  );

  // Mouse / Touch handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mode === 'drag' || mode === 'slider') {
      setIsDragging(true);
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      setFrameFromPosition(e.clientX);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mode === 'hover') {
      setFrameFromPosition(e.clientX);
    } else if (isDragging) {
      setFrameFromPosition(e.clientX);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative select-none overflow-hidden rounded-xl bg-black ${className}`}
      style={{ aspectRatio, touchAction: 'none' }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* Frame Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block cursor-ew-resize"
      />

      {/* Loading Bar Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 text-white backdrop-blur-sm z-20">
          <div className="text-sm font-medium mb-2">Loading Sequence {loadProgress}%</div>
          <div className="w-48 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 transition-all duration-150"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Optional Interactive Controls / Children Overlay */}
      {children}
    </div>
  );
};

export default VideoScrubber;
