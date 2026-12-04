import React, { useEffect, useRef, useState } from 'react';

export function CursorSpotlight() {
  const [enabled, setEnabled] = useState(false);
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(hoverQuery.matches && !motionQuery.matches);
    };

    evaluate();
    hoverQuery.addEventListener('change', evaluate);
    motionQuery.addEventListener('change', evaluate);

    return () => {
      hoverQuery.removeEventListener('change', evaluate);
      motionQuery.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let isVisible = false;
    let hasPosition = false;

    const target = { x: -1000, y: -1000 };
    const current = { x: -1000, y: -1000 };
    let prevNow = performance.now();

    const showOrb = () => {
      if (!isVisible && orbRef.current) {
        isVisible = true;
        orbRef.current.style.opacity = '1';
      }
    };

    const hideOrb = () => {
      if (isVisible && orbRef.current) {
        isVisible = false;
        orbRef.current.style.opacity = '0';
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;

      // Snap cleanly on first entry or after re-entering so orb does not streak in from offscreen
      if (!hasPosition || !isVisible) {
        current.x = e.clientX;
        current.y = e.clientY;
        hasPosition = true;
        if (orbRef.current) {
          orbRef.current.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;
        }
      }

      showOrb();
    };

    const handleMouseLeave = () => {
      hideOrb();
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        hideOrb();
      }
    };

    const animate = (now: number) => {
      const dt = Math.min((now - prevNow) / 1000, 0.05);
      prevNow = now;

      if (hasPosition && orbRef.current) {
        // Frame-rate independent smooth exponential interpolation (~16 rate = minimal latency + silky trail)
        const factor = 1 - Math.exp(-16 * dt);
        current.x += (target.x - current.x) * factor;
        current.y += (target.y - current.y) * factor;

        orbRef.current.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('blur', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('blur', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
    >
      {/* 600px diameter = 300px radius; centered on cursor via -300px offset + translate3d */}
      <div
        ref={orbRef}
        className="pointer-events-none absolute w-[600px] h-[600px] rounded-full will-change-transform"
        style={{
          top: '-300px',
          left: '-300px',
          opacity: 0,
          transition: 'opacity 320ms ease-out',
          background:
            'radial-gradient(circle closest-side at center, rgba(245, 245, 245, 0.45) 0%, rgba(226, 226, 226, 0.24) 22%, rgba(196, 196, 196, 0.08) 48%, rgba(196, 196, 196, 0.015) 70%, transparent 92%)',
        }}
      />
    </div>
  );
}
