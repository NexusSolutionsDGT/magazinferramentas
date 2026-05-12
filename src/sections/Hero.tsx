import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Image as ImageIcon } from 'lucide-react';
import { HERO_TEXTS } from '../constants';

const FRAME_COUNT = 240;

const pad = (num: number) => num.toString().padStart(3, '0');

/* ─── Decorative SVG elements ─────────────────────────────── */
function CrosshairCorner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <line x1="0" y1="20" x2="12" y2="20" stroke="currentColor" strokeWidth="1.5" />
      <line x1="20" y1="0" x2="20" y2="12" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ScanLine() {
  return (
    <motion.div
      className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary-500/60 to-transparent"
      initial={{ top: '0%', opacity: 0 }}
      animate={{ top: ['0%', '100%'], opacity: [0, 1, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
    />
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const touchStartYRef = useRef<number | null>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [framesValid, setFramesValid] = useState<boolean | null>(null);
  const [currentFrame, setCurrentFrame] = useState(0);

  const progress = useMotionValue(0);

  /* ─── Responsive detection ───────────────────────────────── */
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const handleChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  /* ─── Frame loading ──────────────────────────────────────── */
  useEffect(() => {
    let isMounted = true;
    const basePath = isMobile
      ? '/frames/mobile/ezgif-frame-'
      : '/frames/desktop/ezgif-frame-';

    setImages([]);
    setFramesValid(null);
    setCurrentFrame(0);
    progress.set(0);

    const testImg = new Image();
    testImg.src = `${basePath}${pad(1)}.jpg`;

    testImg.onload = () => {
      if (!isMounted) return;
      setFramesValid(true);
      const loadedImages: HTMLImageElement[] = [];
      for (let i = 1; i <= FRAME_COUNT; i += 1) {
        const img = new Image();
        img.src = `${basePath}${pad(i)}.jpg`;
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    testImg.onerror = () => {
      if (isMounted) setFramesValid(false);
    };

    return () => { isMounted = false; };
  }, [isMobile, progress]);

  /* ─── Spring / derived motion values ────────────────────── */
  const smoothProgress = useSpring(progress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const scale   = useTransform(smoothProgress, [0, 1], [1, 1.5]);
  const opacity = useTransform(smoothProgress, [0, 0.8, 1], [1, 1, 0]);
  const frameIndex = useTransform(smoothProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    return frameIndex.on('change', (latest) => {
      setCurrentFrame(Math.round(latest));
    });
  }, [frameIndex]);

  /* ─── Scroll / touch handlers ────────────────────────────── */
  useEffect(() => {
    const updateProgress = (delta: number) => {
      const current = progress.get();
      const next = Math.max(0, Math.min(1, current + delta));
      progress.set(next);
      return next;
    };

    const heroIsPinned = () => {
      const hero = containerRef.current;
      if (!hero) return false;
      const rect = hero.getBoundingClientRect();
      const nearTop = window.scrollY <= 2;
      const visible = rect.top < window.innerHeight && rect.bottom > 0;
      return nearTop && visible;
    };

    const handleWheel = (event: WheelEvent) => {
      if (framesValid !== true || !heroIsPinned()) return;
      const scrollingDown = event.deltaY > 0;
      const scrollingUp   = event.deltaY < 0;
      const current = progress.get();
      if ((scrollingDown && current < 1) || (scrollingUp && current > 0)) {
        event.preventDefault();
        updateProgress(event.deltaY / 1800);
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (framesValid !== true || !heroIsPinned() || touchStartYRef.current === null) return;
      const currentY = event.touches[0]?.clientY;
      if (typeof currentY !== 'number') return;
      const deltaY = touchStartYRef.current - currentY;
      const scrollingDown = deltaY > 0;
      const scrollingUp   = deltaY < 0;
      const current = progress.get();
      if ((scrollingDown && current < 1) || (scrollingUp && current > 0)) {
        event.preventDefault();
        updateProgress(deltaY / 900);
        touchStartYRef.current = currentY;
      }
    };

    const handleTouchEnd = () => { touchStartYRef.current = null; };

    window.addEventListener('wheel',        handleWheel,      { passive: false });
    window.addEventListener('touchstart',   handleTouchStart, { passive: true });
    window.addEventListener('touchmove',    handleTouchMove,  { passive: false });
    window.addEventListener('touchend',     handleTouchEnd,   { passive: true });

    return () => {
      window.removeEventListener('wheel',        handleWheel);
      window.removeEventListener('touchstart',   handleTouchStart);
      window.removeEventListener('touchmove',    handleTouchMove);
      window.removeEventListener('touchend',     handleTouchEnd);
    };
  }, [framesValid, progress]);

  /* ─── Canvas renderer ────────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !images.length || framesValid === false) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const getCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr  = window.devicePixelRatio || 1;
      return {
        width:         rect.width  * dpr,
        height:        rect.height * dpr,
        displayWidth:  rect.width,
        displayHeight: rect.height,
      };
    };

    const draw = (img: HTMLImageElement) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#020308';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const canvasAspect = canvas.width  / canvas.height;
      const imgAspect    = img.width / img.height;

      let drawWidth: number, drawHeight: number, offsetX: number, offsetY: number;

      if (canvasAspect > imgAspect) {
        drawWidth  = canvas.width;
        drawHeight = canvas.width / imgAspect;
        offsetX    = 0;
        offsetY    = (canvas.height - drawHeight) / 2;
      } else {
        drawHeight = canvas.height;
        drawWidth  = canvas.height * imgAspect;
        offsetX    = (canvas.width - drawWidth) / 2;
        offsetY    = 0;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const renderFrame = () => {
      const img = images[currentFrame] || images[0];
      if (!img) return;
      if (img.complete && img.naturalHeight !== 0) {
        draw(img);
      } else {
        img.onload = () => draw(img);
      }
    };

    const resizeCanvas = () => {
      const size = getCanvasSize();
      canvas.width        = size.width;
      canvas.height       = size.height;
      canvas.style.width  = `${size.displayWidth}px`;
      canvas.style.height = `${size.displayHeight}px`;
      renderFrame();
    };

    resizeCanvas();

    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 100);
    };

    window.addEventListener('resize',            handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize',            handleResize);
      window.removeEventListener('orientationchange', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [images, currentFrame, framesValid]);

  /* ─── Render ─────────────────────────────────────────────── */
  return (
    <div ref={containerRef} className="relative h-screen overflow-x-hidden bg-dark-950">
      <div className="flex h-screen w-full items-center justify-center overflow-hidden">

        {/* ── Background / canvas layer ── */}
        <div className="absolute inset-0 z-0 origin-center bg-dark-950">
          {/* Overlays */}
          <div className="absolute inset-0 z-10 bg-dark-950/40 pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 z-10 h-1/2 bg-gradient-to-t from-dark-950 to-transparent pointer-events-none" />
          <div className="absolute inset-x-0 top-0 z-10 h-1/4 bg-gradient-to-b from-dark-950 to-transparent pointer-events-none" />
          <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(255,230,0,0.15)_0%,transparent_60%)] mix-blend-screen pointer-events-none" />
          {/* Subtle scanline sweep */}
          <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
            <ScanLine />
          </div>

          {framesValid ? (
            <canvas
              ref={canvasRef}
              className="h-full w-full object-cover object-center will-change-transform"
              style={{ maxWidth: '100vw', maxHeight: '100vh' }}
            />
          ) : (
            <motion.div style={{ scale, opacity }} className="absolute inset-0 h-full w-full will-change-transform">
              {framesValid === false && (
                <div className="absolute top-24 left-1/2 z-50 flex w-[90%] max-w-md -translate-x-1/2 gap-4 rounded-xl border border-primary-500/50 bg-dark-900/80 p-4 text-sm backdrop-blur">
                  <div className="shrink-0 rounded-lg bg-primary-500/20 p-2 text-primary-500">
                    <ImageIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="mb-1 font-bold text-white">Aviso de desenvolvimento</p>
                    <div className="space-y-1 text-xs text-gray-400">
                      <p>Para ativar a animação de scroll, adicione os frames da parafusadeira em formato .jpg:</p>
                      <p><code className="rounded bg-black/50 px-1 py-0.5 text-primary-500">/public/frames/desktop/ezgif-frame-001.jpg</code></p>
                      <p><code className="rounded bg-black/50 px-1 py-0.5 text-primary-500">/public/frames/mobile/ezgif-frame-001.jpg</code></p>
                      <p className="mt-2 opacity-70">Dica: adicione arquivos até o ezgif-frame-240.jpg para as duas resoluções.</p>
                    </div>
                  </div>
                </div>
              )}
              <img
                src="https://images.unsplash.com/photo-1540104539509-7338baac5cb3?auto=format&fit=crop&q=80&w=2560"
                alt="Drill fallback"
                className="h-full w-full object-cover object-center brightness-75 contrast-125"
              />
            </motion.div>
          )}
        </div>

        {/* ── Corner crosshairs ── */}
        <div className="pointer-events-none absolute inset-4 z-20 sm:inset-8">
          <CrosshairCorner className="absolute top-0 left-0 h-10 w-10 text-primary-500/50 rotate-0" />
          <CrosshairCorner className="absolute top-0 right-0 h-10 w-10 text-primary-500/50 rotate-90" />
          <CrosshairCorner className="absolute bottom-0 left-0 h-10 w-10 text-primary-500/50 -rotate-90" />
          <CrosshairCorner className="absolute bottom-0 right-0 h-10 w-10 text-primary-500/50 rotate-180" />
        </div>

        {/* ── Vertical rule lines ── */}
        <div className="pointer-events-none absolute inset-0 z-20 flex justify-between px-4 sm:px-8">
          <div className="h-full w-px bg-gradient-to-b from-transparent via-primary-500/10 to-transparent" />
          <div className="h-full w-px bg-gradient-to-b from-transparent via-primary-500/10 to-transparent" />
        </div>

        {/* ── Main content ── */}
        <div className="relative z-20 flex h-full w-full max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-6">

          {/* Eyebrow label */}
          <motion.div
            className="mb-6 flex items-center gap-3"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
          </motion.div>

          {/* Animated headline texts */}
          {HERO_TEXTS.map((text, index) => {
            const start      = index * (1 / HERO_TEXTS.length);
            const end        = (index + 1) * (1 / HERO_TEXTS.length);
            const fadeStart  = start + 0.05;
            const fadeEnd    = end   - 0.05;

            const textOpacity = useTransform(smoothProgress, [start, fadeStart, fadeEnd, end], [0, 1, 1, 0]);
            const textY       = useTransform(smoothProgress, [start, fadeStart, fadeEnd, end], [50, 0, 0, -50]);
            const textScale   = useTransform(smoothProgress, [start, fadeStart, fadeEnd, end], [0.9, 1, 1, 1.1]);

            return (
              <motion.h1
                key={index}
                className="absolute w-full px-2 text-2xl font-black uppercase leading-tight tracking-tighter text-glow xs:text-3xl sm:px-4 sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl"
                style={{ opacity: textOpacity, y: textY, scale: textScale }}
              >
                {text}
              </motion.h1>
            );
          })}

          {/* Delivery badge */}
          <div className="absolute bottom-28 left-1/2 w-full max-w-3xl -translate-x-1/2 px-4">
            <motion.div
              className="mx-auto max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            >
              {/* Outer frame with corner ticks */}
              
            </motion.div>
          </div>
        </div>

        {/* ── Scroll indicator ── */}
        <motion.div
          className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 sm:bottom-12"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-primary-500/80 sm:text-[10px]">
            Scroll
          </span>
          {/* Animated track */}
          <div className="flex h-8 w-px flex-col overflow-hidden rounded-full bg-primary-500/20">
            <motion.div
              className="w-full bg-primary-500"
              animate={{ height: ['0%', '100%', '0%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <ChevronDown className="h-3 w-3 text-primary-500/60 sm:h-4 sm:w-4" />
        </motion.div>
      </div>
    </div>
  );
}