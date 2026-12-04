import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Editorial bust crop bounds from original 1086x1448 portrait PNG
const SRC_FULL_W = 1086;
const SRC_FULL_H = 1448;
const CROP_X = 185;
const CROP_Y = 0;
const CROP_W = 745;
const CROP_H = 860;

const SHADE_BUCKETS = 12;
const SPRITE_SIZE = 16;
const INITIAL_ASSEMBLY_MS = 1480;

interface DustParticle {
  tx: number;
  ty: number;
  dx: number;
  dy: number;
  curlX: number;
  curlY: number;
  radius: number;
  bucket: number;
  baseAlpha: number;
  scrollStagger: number;
  introStagger: number;
  phase: number;
}

interface AmbientMote {
  angle: number;
  radiusX: number;
  radiusY: number;
  speed: number;
  size: number;
  alpha: number;
  phase: number;
}

interface EditorialPortraitProps {
  src: string;
  alt: string;
  scrollTriggerEl: React.RefObject<HTMLElement>;
}

// Pre-render soft anti-aliased circular dust sprites across monochrome luminance buckets
function createDustSpriteSheet(): HTMLCanvasElement {
  const sheet = document.createElement('canvas');
  sheet.width = SPRITE_SIZE * SHADE_BUCKETS;
  sheet.height = SPRITE_SIZE;
  const ctx = sheet.getContext('2d');
  if (!ctx) return sheet;

  const half = SPRITE_SIZE / 2;
  for (let b = 0; b < SHADE_BUCKETS; b++) {
    const lum = Math.round(68 + (b / (SHADE_BUCKETS - 1)) * 180);
    const cx = b * SPRITE_SIZE + half;
    const cy = half;
    const grad = ctx.createRadialGradient(cx, cy, 0.5, cx, cy, half - 1);
    grad.addColorStop(0, `rgba(${lum},${lum},${lum},1)`);
    grad.addColorStop(0.52, `rgba(${lum},${lum},${lum},0.72)`);
    grad.addColorStop(1, `rgba(${lum},${lum},${lum},0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, half - 1, 0, Math.PI * 2);
    ctx.fill();
  }
  return sheet;
}

export function EditorialPortrait({ src, alt, scrollTriggerEl }: EditorialPortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const scatterCanvasRef = useRef<HTMLCanvasElement>(null);
  const ambientCanvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const spriteSheetRef = useRef<HTMLCanvasElement | null>(null);

  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  // Independent Animation System Refs:
  // 'assembling' (System A, runs once on load) -> 'scroll' (System B, ScrollTrigger controlled)
  const modeRef = useRef<'assembling' | 'scroll'>('assembling');
  const introStartTimeRef = useRef<number | null>(null);
  const particlesBuiltRef = useRef(false);
  const targetScrollRef = useRef(0);
  const smoothedScrollRef = useRef(0);
  const currentVisualDispersionRef = useRef(1);
  const particlesRef = useRef<DustParticle[]>([]);
  const dimsRef = useRef({ w: 300, h: 346, pad: 120 });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      modeRef.current = 'scroll';
      if (imgRef.current) imgRef.current.style.opacity = '0.94';
    }
    const handler = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        modeRef.current = 'scroll';
        if (imgRef.current) imgRef.current.style.opacity = '0.94';
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // 1. Sample bust crop pixels into unified particle field (shared by System A & System B)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    if (!spriteSheetRef.current) {
      spriteSheetRef.current = createDustSpriteSheet();
    }

    let cancelled = false;
    const img = new Image();
    img.decoding = 'async';
    img.src = src;

    const buildParticles = () => {
      if (cancelled || !containerRef.current || !scatterCanvasRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const w = Math.max(200, Math.round(rect.width || 300));
      const h = Math.round((w * CROP_H) / CROP_W);
      const isMobile = window.innerWidth < 768;
      const pad = isMobile ? 64 : 130;
      dimsRef.current = { w, h, pad };

      const canvas = scatterCanvasRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = (w + pad * 2) * dpr;
      canvas.height = (h + pad * 2) * dpr;

      const offscreen = document.createElement('canvas');
      offscreen.width = w;
      offscreen.height = h;
      const octx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!octx) return;

      octx.drawImage(img, CROP_X, CROP_Y, CROP_W, CROP_H, 0, 0, w, h);

      let data: Uint8ClampedArray;
      try {
        data = octx.getImageData(0, 0, w, h).data;
      } catch {
        modeRef.current = 'scroll';
        if (imgRef.current) imgRef.current.style.opacity = '0.94';
        return;
      }

      const lowCores = (navigator.hardwareConcurrency || 4) <= 2;
      const step = isMobile || lowCores ? 5 : 4;
      const list: DustParticle[] = [];

      const faceCenterX = w * 0.48;
      const faceCenterY = h * 0.26;

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const idx = (y * w + x) * 4;
          const alpha = data[idx + 3];
          if (alpha > 45) {
            const bottomFade = y > h * 0.76 ? Math.max(0, 1 - (y - h * 0.76) / (h * 0.24)) : 1;
            if (bottomFade <= 0.08) continue;

            const rawLum = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
            const contrasted = Math.min(255, Math.max(0, (rawLum - 128) * 1.14 + 134));
            const bucket = Math.min(
              SHADE_BUCKETS - 1,
              Math.max(0, Math.round(((contrasted - 68) / 180) * (SHADE_BUCKETS - 1)))
            );

            const normY = y / h;
            const faceDist = Math.hypot((x - faceCenterX) / (w * 0.34), (y - faceCenterY) / (h * 0.28));
            const edgeFactor = Math.abs(x - w * 0.5) / (w * 0.5);

            // System B scroll stagger: chest/outer edges scatter first, face holds sharpest longest
            let scrollStagger = 0;
            if (faceDist < 0.85) {
              scrollStagger = 0.38 + (1 - faceDist) * 0.18 + Math.random() * 0.06;
            } else if (normY < 0.62) {
              scrollStagger = 0.14 + (1 - edgeFactor) * 0.14 + Math.random() * 0.06;
            } else {
              scrollStagger = Math.max(0, 0.02 + (1 - normY) * 0.22 + (1 - edgeFactor) * 0.08);
            }

            // System A intro stagger: facial core emerges gently early while shoulders/chest lock around it
            const introStagger =
              faceDist < 0.85
                ? Math.random() * 0.1
                : 0.08 + Math.min(0.16, normY * 0.14) + Math.random() * 0.06;

            const angle = Math.atan2(y - h * 0.42, x - faceCenterX) + (Math.random() - 0.5) * 0.95;
            const force = (isMobile ? 75 : 130) + Math.random() * (isMobile ? 95 : 185);
            const dx = Math.cos(angle) * force;
            const dy = Math.sin(angle) * force - (15 + Math.random() * 45);

            const curlAmp = (Math.random() - 0.5) * (isMobile ? 28 : 48);
            const curlX = -Math.sin(angle) * curlAmp;
            const curlY = Math.cos(angle) * curlAmp;

            const jitterX = (Math.random() - 0.5) * (step * 0.75);
            const jitterY = (Math.random() - 0.5) * (step * 0.75);

            list.push({
              tx: x + pad + jitterX,
              ty: y + pad + jitterY,
              dx,
              dy,
              curlX,
              curlY,
              radius: isMobile ? 1.45 + Math.random() * 0.85 : 1.15 + Math.random() * 0.95,
              bucket,
              baseAlpha: Math.min(0.95, (0.55 + Math.random() * 0.4) * bottomFade),
              scrollStagger: Math.min(0.58, Math.max(0, scrollStagger)),
              introStagger,
              phase: Math.random() * Math.PI * 2,
            });
          }
        }
      }

      particlesRef.current = list;
      particlesBuiltRef.current = true;

      // Start System A clock cleanly once particles exist (unless visitor already scrolled past top)
      if (introStartTimeRef.current === null && modeRef.current === 'assembling') {
        if (window.scrollY > 40 || targetScrollRef.current > 0.04) {
          modeRef.current = 'scroll';
          smoothedScrollRef.current = targetScrollRef.current;
        } else {
          introStartTimeRef.current = performance.now();
        }
      }

      ScrollTrigger.refresh();
    };

    img.onload = buildParticles;
    img.onerror = () => {
      modeRef.current = 'scroll';
      if (imgRef.current) imgRef.current.style.opacity = '0.94';
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (img.complete && img.naturalWidth > 0) buildParticles();
      }, 220);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      cancelled = true;
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, [src]);

  // 2. Unified Render Loop Coordinating System A (Initial Assembly) -> System B (Scroll Scatter/Rebuild)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const triggerNode = scrollTriggerEl.current;
    if (reduced || !triggerNode) return;

    const trigger = ScrollTrigger.create({
      trigger: triggerNode,
      start: 'top top',
      end: 'bottom 20%',
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        targetScrollRef.current = self.progress;
      },
    });
    ScrollTrigger.refresh();

    let rafId = 0;
    let prevNow = performance.now();

    const renderLoop = (now: number) => {
      const dt = Math.min((now - prevNow) / 1000, 0.05);
      prevNow = now;

      const imgEl = imgRef.current;
      const frameEl = frameRef.current;
      const canvas = scatterCanvasRef.current;
      const sheet = spriteSheetRef.current;
      const particles = particlesRef.current;
      const { w, h, pad } = dimsRef.current;

      // Interrupt System A smoothly if visitor scrolls down during initial assembly
      if (modeRef.current === 'assembling' && targetScrollRef.current > 0.03) {
        modeRef.current = 'scroll';
        smoothedScrollRef.current = currentVisualDispersionRef.current;
      }

      if (modeRef.current === 'assembling') {
        // ── SYSTEM A: One-Shot Initial Cinematic Assembly (~1.78s) ──
        if (!particlesBuiltRef.current || introStartTimeRef.current === null) {
          if (imgEl) imgEl.style.opacity = '0';
        } else {
          const elapsed = now - introStartTimeRef.current;
          const tNorm = Math.min(elapsed / INITIAL_ASSEMBLY_MS, 1);

          // Crossfade crisp B&W photo in during the final 38% of assembly
          const resolveBlend = tNorm > 0.62 ? Math.min(1, (tNorm - 0.62) / 0.38) : 0;
          const easeResolve = 1 - Math.pow(1 - resolveBlend, 2.2);

          if (frameEl) {
            const maskStr = 'linear-gradient(to bottom, black 0%, black 74%, transparent 100%)';
            frameEl.style.maskImage = maskStr;
            frameEl.style.webkitMaskImage = maskStr;
          }
          if (imgEl) {
            imgEl.style.opacity = (0.94 * easeResolve).toFixed(3);
          }

          if (canvas && sheet) {
            const ctx = canvas.getContext('2d');
            if (ctx) {
              const dpr = Math.min(window.devicePixelRatio || 1, 2);
              ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
              ctx.clearRect(0, 0, w + pad * 2, h + pad * 2);

              // Fade dust softly in at start (0..0.11) and cleanly out into sharp image (0.68..1.0)
              const introAppear = Math.min(1, tNorm / 0.11);
              const introDisappear = tNorm > 0.68 ? Math.max(0, 1 - (tNorm - 0.68) / 0.32) : 1;
              const masterAlpha = introAppear * introDisappear;

              // Track global visual dispersion for seamless mid-assembly scroll handoff
              const globalEase = 1 - Math.pow(1 - tNorm, 3.4);
              currentVisualDispersionRef.current = (1 - globalEase) * 0.72;

              if (masterAlpha > 0.01) {
                for (let i = 0; i < particles.length; i++) {
                  const p = particles[i];
                  const localT = Math.min(
                    Math.max((tNorm - p.introStagger) / (0.88 - p.introStagger * 0.5), 0),
                    1
                  );
                  const converge = 1 - Math.pow(1 - localT, 3.6);
                  const remaining = 1 - converge; // Starts 1.0 scattered -> 0.0 assembled

                  const scatterMag = remaining * 0.72;
                  const curl = Math.sin(remaining * Math.PI);
                  const drift = Math.sin(now * 0.002 + p.phase) * 3.0 * remaining;

                  const cx = p.tx + p.dx * scatterMag + p.curlX * curl * 0.8 + drift;
                  const cy = p.ty + p.dy * scatterMag + p.curlY * curl * 0.8 - drift * 0.5;

                  const alpha = p.baseAlpha * masterAlpha * (0.55 + 0.45 * converge);
                  if (alpha <= 0.015) continue;

                  const drawSize = p.radius * 2 * (0.75 + 0.25 * converge);
                  ctx.globalAlpha = alpha;
                  ctx.drawImage(
                    sheet,
                    p.bucket * SPRITE_SIZE,
                    0,
                    SPRITE_SIZE,
                    SPRITE_SIZE,
                    cx - drawSize * 0.5,
                    cy - drawSize * 0.5,
                    drawSize,
                    drawSize
                  );
                }
                ctx.globalAlpha = 1;
              }
            }
          }

          if (tNorm >= 1) {
            modeRef.current = 'scroll';
            smoothedScrollRef.current = 0;
            currentVisualDispersionRef.current = 0;
            if (imgEl) imgEl.style.opacity = '0.94';
            if (canvas) {
              const ctx = canvas.getContext('2d');
              ctx?.clearRect(0, 0, canvas.width, canvas.height);
            }
          }
        }
      } else {
        // ── SYSTEM B: Bidirectional Scroll-Controlled Scatter & Rebuild ──
        const target = targetScrollRef.current;
        const current = smoothedScrollRef.current;
        const smoothing = 1 - Math.exp(-10.5 * dt);
        const next = Math.abs(target - current) < 0.0003 ? target : current + (target - current) * smoothing;
        smoothedScrollRef.current = next;
        currentVisualDispersionRef.current = next;

        if (imgEl && frameEl) {
          const maskRise = Math.min(1, next / 0.35);
          const solidStop = Math.round(74 - maskRise * 32);
          const fadeEnd = Math.round(100 - maskRise * 24);
          const maskStr = `linear-gradient(to bottom, black 0%, black ${solidStop}%, transparent ${fadeEnd}%)`;
          frameEl.style.maskImage = maskStr;
          frameEl.style.webkitMaskImage = maskStr;

          const imgAlpha =
            next <= 0.14
              ? 0.94
              : next >= 0.54
                ? 0
                : 0.94 * (1 - (next - 0.14) / 0.4);
          imgEl.style.opacity = imgAlpha.toFixed(3);
        }

        if (canvas && sheet) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w + pad * 2, h + pad * 2);

            if (next > 0.004) {
              const tailFade = next > 0.84 ? Math.max(0, 1 - (next - 0.84) / 0.16) : 1;

              for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                const localRaw = (next - p.scrollStagger) / Math.max(0.25, 1 - p.scrollStagger * 0.72);
                const localP = Math.min(Math.max(localRaw, 0), 1);

                if (localP <= 0.005) continue;

                const ease = 1 - Math.pow(1 - localP, 2.2);
                const curl = Math.sin(localP * Math.PI);
                const drift = localP > 0.08 ? Math.sin(now * 0.0018 + p.phase) * 2.5 * ease : 0;

                const cx = p.tx + p.dx * ease + p.curlX * curl + drift;
                const cy = p.ty + p.dy * ease + p.curlY * curl - drift * 0.6;

                const emergeAlpha = Math.min(1, localP / 0.16);
                const disperseFade = localP > 0.72 ? Math.max(0, 1 - (localP - 0.72) / 0.28) : 1;
                const alpha = p.baseAlpha * emergeAlpha * disperseFade * tailFade;
                if (alpha <= 0.015) continue;

                const drawSize = p.radius * 2 * (1 - ease * 0.28);
                ctx.globalAlpha = alpha;
                ctx.drawImage(
                  sheet,
                  p.bucket * SPRITE_SIZE,
                  0,
                  SPRITE_SIZE,
                  SPRITE_SIZE,
                  cx - drawSize * 0.5,
                  cy - drawSize * 0.5,
                  drawSize,
                  drawSize
                );
              }
              ctx.globalAlpha = 1;
            }
          }
        }
      }

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      trigger.kill();
      cancelAnimationFrame(rafId);
    };
  }, [scrollTriggerEl]);

  // 3. SYSTEM C: Continuous Ambient Orbiting Motes (independent & non-stopping while visible)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const canvas = ambientCanvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let rafId = 0;
    let isVisible = true;
    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 14 : 26;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(260, Math.round(rect.width || 400));
      const h = Math.max(300, Math.round(rect.height || 440));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w, h };
    };

    let dims = resize();

    const motes: AmbientMote[] = Array.from({ length: count }, (_, i) => ({
      angle: (i / count) * Math.PI * 2 + Math.random() * 0.5,
      radiusX: 0.37 + Math.random() * 0.11,
      radiusY: 0.37 + Math.random() * 0.11,
      speed: (0.00014 + Math.random() * 0.0002) * (i % 2 === 0 ? 1 : -1),
      size: 1.0 + Math.random() * 1.25,
      alpha: 0.14 + Math.random() * 0.24,
      phase: Math.random() * Math.PI * 2,
    }));

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.04 }
    );
    observer.observe(container);

    const handleResize = () => {
      dims = resize();
    };
    window.addEventListener('resize', handleResize, { passive: true });

    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      if (isVisible) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = dims;
          ctx.clearRect(0, 0, w, h);

          for (let i = 0; i < motes.length; i++) {
            const m = motes[i];
            m.angle += m.speed * dt;
            const pulse = 0.6 + 0.4 * Math.sin(now * 0.0014 + m.phase);
            const x = w * 0.5 + Math.cos(m.angle) * (w * m.radiusX);
            const y = h * 0.48 + Math.sin(m.angle) * (h * m.radiusY);

            ctx.fillStyle = `rgba(245, 245, 245, ${(m.alpha * pulse).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, m.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const imgWidthPct = (SRC_FULL_W / CROP_W) * 100;
  const imgHeightPct = (SRC_FULL_H / CROP_H) * 100;
  const imgLeftPct = -(CROP_X / CROP_W) * 100;

  return (
    <div
      ref={containerRef}
      className="relative w-full mx-auto overflow-visible select-none"
      style={{ aspectRatio: `${CROP_W} / ${CROP_H}` }}
    >
      {/* SYSTEM C: Continuous Ambient Orbiting Particles behind & around bust */}
      <canvas
        ref={ambientCanvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 sm:-inset-14 z-0 w-[calc(100%+5rem)] sm:w-[calc(100%+7rem)] h-[calc(100%+5rem)] sm:h-[calc(100%+7rem)]"
      />

      {/* Synchronized Float Wrapper */}
      <div
        className={`relative z-10 w-full h-full overflow-visible ${
          !reducedMotion ? 'animate-float-portrait' : ''
        }`}
      >
        {/* Editorial Bust Frame: Img starts at opacity 0 until System A converges (prevents any pre-assembly flash) */}
        <div
          ref={frameRef}
          className="relative w-full h-full overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to bottom, black 0%, black 74%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 74%, transparent 100%)',
          }}
        >
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            width={SRC_FULL_W}
            height={SRC_FULL_H}
            loading="eager"
            decoding="async"
            className="absolute max-w-none pointer-events-none drop-shadow-[0_18px_36px_rgba(0,0,0,0.9)]"
            style={{
              width: `${imgWidthPct.toFixed(4)}%`,
              height: `${imgHeightPct.toFixed(4)}%`,
              left: `${imgLeftPct.toFixed(4)}%`,
              top: '0%',
              opacity: reducedMotion ? 0.94 : 0,
              filter: 'grayscale(100%) contrast(1.12) brightness(1.03)',
            }}
          />
        </div>

        {/* Shared SYSTEM A (Initial Assembly) + SYSTEM B (Scroll Scatter/Rebuild) Canvas */}
        <canvas
          ref={scatterCanvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[64px] md:-inset-[130px] z-20 w-[calc(100%+128px)] md:w-[calc(100%+260px)] h-[calc(100%+128px)] md:h-[calc(100%+260px)]"
        />
      </div>
    </div>
  );
}
