import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { personal, socialLinks } from '../../data/portfolio';
import { Magnetic } from '../ui/Magnetic';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-wordmark',
        { y: '40%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className="relative z-10 border-t border-white/[0.08] bg-[#080808]/60 pt-14 pb-10 overflow-hidden"
      role="contentinfo"
    >
      <div className="container-editorial">
        {/* Top Row: Info & Social Links + Back To Top */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-white/[0.06]">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-md border border-white/[0.14] bg-white/[0.03] flex items-center justify-center font-display font-bold text-[11px] text-[#F5F5F5]">
                {personal.monogram}
              </span>
              <span className="font-display font-semibold text-sm text-[#F5F5F5]">
                {personal.displayName}
              </span>
            </div>
            <p className="text-xs font-mono text-[#969696]">
              B.Tech CSE (AI &amp; ML) @ MAIT, New Delhi • CGPA 9.25
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target={link.icon === 'mail' ? undefined : '_blank'}
                rel={link.icon === 'mail' ? undefined : 'noopener noreferrer'}
                className="group inline-flex items-center gap-1 text-xs font-mono text-[#969696] hover:text-[#F5F5F5] transition-colors link-underline"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  size={12}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ))}

            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-xs font-mono text-[#969696] hover:text-[#F5F5F5] transition-colors link-underline"
            >
              <span>Resume</span>
              <ArrowUpRight
                size={12}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <Magnetic strength={0.25}>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                title="Back to top"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#141414] border border-white/[0.1] text-xs font-mono text-[#C4C4C4] hover:text-[#F5F5F5] hover:border-white/25 transition-colors cursor-pointer"
              >
                <span>Top</span>
                <ArrowUp size={13} />
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Large Editorial Scroll-Reveal Closing Text */}
        <div className="py-10 sm:py-12 overflow-hidden" aria-hidden="true">
          <p
            className="footer-wordmark font-display font-bold uppercase tracking-[-0.04em] text-white/[0.06] leading-none select-none text-center whitespace-nowrap"
            style={{ fontSize: 'clamp(2.4rem, 11vw, 9.5rem)' }}
          >
            KRISHNA BAGRI
          </p>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#666666]">
          <p>© {year} {personal.displayName}. All rights reserved.</p>
          <p>{personal.location}</p>
        </div>
      </div>
    </footer>
  );
}
