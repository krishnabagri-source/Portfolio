import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap, Keyboard, Sparkles } from 'lucide-react';
import { additionalHighlights, timelineItems } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Progressive timeline spine drawing on scroll
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-container',
              start: 'top 72%',
              end: 'bottom 78%',
              scrub: 0.6,
            },
          }
        );
      }

      // Staggered card & node illumination
      gsap.utils.toArray<HTMLElement>('.timeline-row').forEach((row) => {
        const card = row.querySelector('.timeline-card');
        const node = row.querySelector('.timeline-node');

        if (card) {
          gsap.fromTo(
            card,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }

        if (node) {
          gsap.fromTo(
            node,
            { scale: 0.75, borderColor: 'rgba(255,255,255,0.12)', backgroundColor: '#141414' },
            {
              scale: 1,
              borderColor: 'rgba(245,245,245,0.75)',
              backgroundColor: '#F5F5F5',
              color: '#080808',
              duration: 0.45,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 76%',
                once: true,
              },
            }
          );
        }
      });

      gsap.fromTo(
        '.highlight-item',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.highlights-grid',
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="section-space scroll-mt-16 bg-[#0B0B0B]/55 border-y border-white/[0.06]"
      aria-labelledby="journey-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          id="journey-heading"
          index="04"
          eyebrow="Chronicle"
          title="Education &"
          titleAccent="Journey."
          description="Verified academic progression from secondary school through JEE Main to undergraduate Computer Science & Engineering at MAIT."
        />

        {/* Progressive Vertical Timeline (Alternating Desktop, Clean Single-Column Mobile) */}
        <div className="timeline-container relative max-w-5xl mx-auto">
          {/* Background guide track */}
          <div
            aria-hidden="true"
            className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-px bg-white/[0.08]"
          />

          {/* Progressive Animated Spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[1.5px] bg-[#F5F5F5] origin-top"
          />

          <ol className="space-y-10 sm:space-y-14" aria-label="Academic timeline">
            {timelineItems.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <li
                  key={item.id}
                  className="timeline-row relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-start pl-12 md:pl-0"
                >
                  {/* Node Marker */}
                  <div
                    className="timeline-node absolute left-4 md:left-1/2 -translate-x-1/2 top-5 w-8 h-8 rounded-full border border-white/20 bg-[#141414] text-[#F5F5F5] flex items-center justify-center z-10 shadow-[0_0_24px_rgba(245,245,245,0.12)]"
                    aria-hidden="true"
                  >
                    {item.type === 'education' ? <GraduationCap size={14} /> : <Award size={14} />}
                  </div>

                  {/* Card Alignment (Alternating on Desktop) */}
                  <div
                    className={
                      isLeft
                        ? 'md:col-start-1 md:text-right'
                        : 'md:col-start-2 md:text-left'
                    }
                  >
                    <div
                      className={`timeline-card p-6 sm:p-7 rounded-2xl surface-card ${
                        item.active ? 'border-white/[0.22]' : ''
                      }`}
                    >
                      <div
                        className={`flex flex-wrap items-center gap-2.5 mb-3 ${
                          isLeft ? 'md:justify-end' : 'justify-start'
                        }`}
                      >
                        <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#969696]">
                          {item.date}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#F5F5F5] text-[#080808] font-semibold">
                          {item.metric}
                        </span>
                        {item.active && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono border border-white/20 text-[#F5F5F5]">
                            <Sparkles size={10} /> Current
                          </span>
                        )}
                      </div>

                      <h3 className="font-display font-bold text-lg sm:text-xl text-[#F5F5F5] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs font-mono text-[#C4C4C4] mb-3">{item.institution}</p>
                      <p className="text-xs sm:text-sm text-[#969696] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Additional Verified Highlights Strip (Touch Typing 70+ WPM, DSA Topics, Branch) */}
        <div className="mt-20 pt-14 border-t border-white/[0.08]">
          <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-[#969696] mb-6">
            <Keyboard size={13} className="text-[#C4C4C4]" aria-hidden="true" />
            <span>Additional Verified Highlights</span>
          </div>

          <div className="highlights-grid grid grid-cols-1 md:grid-cols-3 gap-5">
            {additionalHighlights.map((h) => (
              <div key={h.id} className="highlight-item p-6 rounded-2xl surface-card space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#969696] block">
                  {h.label}
                </span>
                <p className="font-display font-bold text-xl sm:text-2xl text-[#F5F5F5]">
                  {h.value}
                </p>
                <p className="text-xs text-[#969696] leading-relaxed">{h.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
