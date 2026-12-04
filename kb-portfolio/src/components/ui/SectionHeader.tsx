import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeaderProps {
  id?: string;
  index?: string;
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  id,
  index,
  eyebrow,
  title,
  titleAccent,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.section-reveal-item',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const alignClass = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div ref={containerRef} className={`mb-12 sm:mb-16 ${align === 'center' ? 'max-w-3xl mx-auto' : ''}`}>
      <div className={`flex flex-col gap-3 ${alignClass}`}>
        {(index || eyebrow) && (
          <div className="section-reveal-item flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#969696]">
            {index && <span className="text-[#C4C4C4]">{index}</span>}
            {index && eyebrow && <span className="text-white/20">/</span>}
            {eyebrow && <span>{eyebrow}</span>}
          </div>
        )}

        <h2
          id={id}
          className="section-reveal-item font-display font-bold text-[#F5F5F5] tracking-[-0.03em] leading-[1.05]"
          style={{ fontSize: 'clamp(2rem, 4.4vw, 3.5rem)' }}
        >
          {title}
          {titleAccent && <span className="text-[#969696] block sm:inline"> {titleAccent}</span>}
        </h2>

        {description && (
          <p className="section-reveal-item text-[#969696] text-sm sm:text-base leading-relaxed max-w-2xl mt-1">
            {description}
          </p>
        )}
      </div>

      <div
        ref={lineRef}
        className="mt-8 h-px w-full bg-gradient-to-r from-white/[0.14] via-white/[0.06] to-transparent origin-left"
        aria-hidden="true"
      />
    </div>
  );
}
