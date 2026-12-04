import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { personal } from '../../data/portfolio';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(y > 32);
        setScrollProgress(docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0);
      });
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToTarget = (href: string) => {
    setIsOpen(false);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string | number, o?: object) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(href, { offset: -96 });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false);
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(0);
      return;
    }
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none" role="banner">
      <motion.div
        initial={shouldReduceMotion ? {} : { y: -22, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={`pointer-events-auto relative mx-auto transition-all duration-500 ease-out glass-nav rounded-2xl overflow-hidden ${
            scrolled
              ? 'max-w-4xl py-2.5 px-4 sm:px-5 shadow-[0_12px_40px_rgba(0,0,0,0.7)] border-white/[0.12]'
              : 'max-w-6xl py-3 sm:py-3.5 px-4 sm:px-6 border-white/[0.08]'
          }`}
        >
        <nav className="flex items-center justify-between gap-4" aria-label="Primary navigation">
          {/* Minimal Personal Monogram */}
          <a
            href="#"
            onClick={scrollToTop}
            className="flex items-center gap-2.5 group focus-visible:outline-none rounded-lg"
            aria-label="Krishna Bagri — Scroll to top"
          >
            <span className="w-8 h-8 rounded-lg border border-white/15 bg-white/[0.04] flex items-center justify-center font-display font-bold text-xs tracking-tight text-[#F5F5F5] group-hover:bg-[#F5F5F5] group-hover:text-[#080808] transition-colors duration-300">
              {personal.monogram}
            </span>
            <span
              className={`font-display font-semibold text-xs sm:text-sm tracking-[0.06em] text-[#F5F5F5] transition-all duration-300 ${
                scrolled ? 'hidden sm:inline-block' : 'inline-block'
              }`}
            >
              KRISHNA
            </span>
          </a>

          {/* Desktop Navigation Links with Animated Underline */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeSection === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToTarget(link.href);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3.5 py-2 text-xs font-mono tracking-wide transition-colors duration-200 rounded-lg focus-visible:outline-none ${
                      isActive ? 'text-[#F5F5F5]' : 'text-[#969696] hover:text-[#F5F5F5]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute left-3.5 right-3.5 bottom-1 h-[1.5px] bg-[#F5F5F5] rounded-full"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop Prominent Resume CTA */}
          <div className="hidden md:flex items-center">
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-mono font-medium bg-[#F5F5F5] text-[#080808] hover:bg-white transition-all duration-200 active:scale-[0.98]"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden p-2 rounded-lg text-[#C4C4C4] hover:text-[#F5F5F5] hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            {isOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </nav>

        {/* Thin Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/[0.04]"
        >
          <div
            className="h-full bg-[#F5F5F5]/75 origin-left"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
        </div>
      </motion.div>

      {/* Mobile Drawer Overlay & Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
              onClick={() => setIsOpen(false)}
              className="pointer-events-auto md:hidden fixed inset-0 top-0 bg-black/75 backdrop-blur-sm -z-10"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto md:hidden mt-2.5 mx-auto max-w-6xl rounded-2xl glass-nav border-white/[0.12] p-5 shadow-2xl"
            >
              <ul className="flex flex-col gap-1" role="list">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.href.slice(1);
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToTarget(link.href);
                        }}
                        className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-display transition-colors ${
                          isActive
                            ? 'bg-white/[0.08] text-[#F5F5F5] font-semibold'
                            : 'text-[#969696] hover:text-[#F5F5F5] hover:bg-white/[0.04]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="text-[11px] font-mono text-[#666666]">0{idx + 1}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 pt-4 border-t border-white/[0.08]">
                <a
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#F5F5F5] text-[#080808] font-mono text-xs font-semibold hover:bg-white transition-colors"
                >
                  <span>View Resume (PDF)</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
