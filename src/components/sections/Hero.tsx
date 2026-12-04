import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { personal } from '../../data/portfolio';
import { Button } from '../ui/Button';
import { Magnetic } from '../ui/Magnetic';
import { EditorialPortrait } from '../ui/EditorialPortrait';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  // Smooth continuous role transition
  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % personal.roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  // Subtle mouse-responsive ambient background drift on desktop hover devices
  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover || shouldReduceMotion) return;

    let rafId = 0;
    const handleMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        setMouseTilt({ x: nx * 14, y: ny * 10 });
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, [shouldReduceMotion]);

  const scrollToSection = (targetId: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: string, o?: object) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(targetId, { offset: -96 });
      return;
    }
    document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[min(100svh,820px)] flex flex-col justify-between pt-[clamp(6rem,11.5vh,7.25rem)] pb-6 sm:pb-7 overflow-x-clip"
      aria-label="Introduction"
    >
      {/* Subtle architectural coordinate grid with desktop mouse drift */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] transition-transform duration-700 ease-out"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.55) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
          transform: `translate3d(${-mouseTilt.x}px, ${-mouseTilt.y}px, 0)`,
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 48%, black 30%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 48%, black 30%, transparent 100%)',
        }}
      />

      {/* Top atmospheric soft-white light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full blur-[150px] opacity-[0.07]"
        style={{
          background: 'radial-gradient(circle, #F5F5F5 0%, transparent 70%)',
          transform: `translate3d(calc(-50% + ${mouseTilt.x * 0.45}px), ${mouseTilt.y * 0.45}px, 0)`,
        }}
      />

      <div className="container-editorial relative z-10 w-full">
        {/* 1. Minimal Centered Editorial Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-4 sm:mb-5 lg:mb-6">
          <motion.p
            initial={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-[10.5px] sm:text-[11px] font-mono uppercase tracking-[0.26em] text-[#969696] mb-2.5 sm:mb-3"
          >
            New Delhi, India — B.Tech CSE (AI &amp; ML)
          </motion.p>

          {/* Exact Name Heading — Centered, Uppercase, NO period */}
          <div className="overflow-hidden mb-1.5 sm:mb-2">
            <motion.h1
              initial={shouldReduceMotion ? {} : { y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-[-0.04em] text-[#F5F5F5] leading-[0.94] uppercase"
              style={{ fontSize: 'clamp(2.5rem, 6.2vw, 5.25rem)' }}
            >
              KRISHNA BAGRI
            </motion.h1>
          </div>

          {/* Minimal Animated Role */}
          <motion.div
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="relative h-6 sm:h-7 flex items-center justify-center overflow-hidden"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={personal.roles[roleIndex]}
                initial={shouldReduceMotion ? { opacity: 1 } : { y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { y: -12, opacity: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-sm sm:text-base font-normal text-[#969696] tracking-[0.02em] whitespace-nowrap"
              >
                {personal.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* 2. Spacious Centered Portrait Focal Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-10 items-center">
          {/* Center Column: Editorial B&W Bust Portrait (Dead Center, Face + Upper Torso Only) */}
          <div className="order-1 lg:order-2 lg:col-span-4 flex justify-center">
            <div className="relative w-full max-w-[235px] sm:max-w-[270px] md:max-w-[290px] lg:max-w-[310px] mx-auto overflow-visible">
              {/* Continuous Breathing Halo Behind Portrait (never over face) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 rounded-full blur-[75px] z-0 animate-halo-breathe"
                style={{
                  background: 'radial-gradient(circle, rgba(245,245,245,0.65) 0%, transparent 72%)',
                }}
              />

              {/* Subtle Architectural Hair-Ring Accent Behind Shoulders */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[112%] aspect-square rounded-full border border-white/[0.05] z-0"
              />

              {/* Bust Portrait with Bidirectional Scroll Scatter/Rebuild & Live Ambient Motes */}
              <EditorialPortrait
                src="/images/krishna-portrait.png"
                alt="Krishna Bagri"
                scrollTriggerEl={sectionRef}
              />
            </div>
          </div>

          {/* Left Column: Refined Editorial Intro + Magnetic CTAs */}
          <div className="order-2 lg:order-1 lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.p
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="text-[#969696] text-sm sm:text-[15px] leading-[1.65] max-w-sm mb-5 sm:mb-6 font-normal"
            >
              Computer Science undergraduate at{' '}
              <span className="text-[#F5F5F5]">MAIT Delhi</span> building strong engineering foundations in{' '}
              <span className="text-[#F5F5F5]">C++</span>,{' '}
              <span className="text-[#F5F5F5]">DSA</span>, and{' '}
              <span className="text-[#F5F5F5]">AI/ML</span>.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? {} : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <Magnetic>
                <Button
                  as="a"
                  href="#projects"
                  onClick={scrollToSection('#projects')}
                  variant="primary"
                  size="md"
                  rightIcon={
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  }
                >
                  Explore Projects
                </Button>
              </Magnetic>

              <Magnetic>
                <Button
                  as="a"
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="md"
                  rightIcon={<ArrowUpRight size={14} />}
                >
                  Resume
                </Button>
              </Magnetic>

              <div className="flex items-center gap-2">
                <motion.a
                  initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.86, ease: [0.22, 1, 0.36, 1] }}
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="p-2.5 rounded-full bg-[#141414] border border-white/[0.08] text-[#969696] hover:text-[#F5F5F5] hover:border-white/25 transition-all duration-300"
                >
                  <Github size={15} />
                </motion.a>
                <motion.a
                  initial={shouldReduceMotion ? {} : { opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.98, ease: [0.22, 1, 0.36, 1] }}
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="p-2.5 rounded-full bg-[#141414] border border-white/[0.08] text-[#969696] hover:text-[#F5F5F5] hover:border-white/25 transition-all duration-300"
                >
                  <Linkedin size={15} />
                </motion.a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Quiet Architectural Credentials with Staggered Entrances */}
          <div className="order-3 lg:order-3 lg:col-span-4 flex flex-col items-center lg:items-end text-center lg:text-right">
            <dl className="grid grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-8 lg:gap-5 w-full max-w-md lg:max-w-[220px] pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/[0.08] lg:pl-7">
              <motion.div
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
              >
                <dd className="font-display text-lg sm:text-xl font-bold text-[#F5F5F5] whitespace-nowrap">
                  9.25
                </dd>
                <dt className="text-[10px] font-mono text-[#969696] uppercase tracking-[0.16em] mt-0.5">
                  CGPA · MAIT
                </dt>
              </motion.div>
              <motion.div
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.88, ease: [0.22, 1, 0.36, 1] }}
              >
                <dd className="font-display text-lg sm:text-xl font-bold text-[#F5F5F5] whitespace-nowrap">
                  C++ · DSA
                </dd>
                <dt className="text-[10px] font-mono text-[#969696] uppercase tracking-[0.16em] mt-0.5">
                  Core Focus
                </dt>
              </motion.div>
              <motion.div
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 1.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <dd className="font-display text-lg sm:text-xl font-bold text-[#F5F5F5] whitespace-nowrap">
                  2029
                </dd>
                <dt className="text-[10px] font-mono text-[#969696] uppercase tracking-[0.16em] mt-0.5">
                  B.Tech CSE
                </dt>
              </motion.div>
            </dl>
          </div>
        </div>
      </div>

      {/* Minimal Scroll Indicator (appears cleanly as assembly completes) */}
      <motion.a
        href="#about"
        onClick={scrollToSection('#about')}
        initial={shouldReduceMotion ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.35, duration: 0.65 }}
        className="hidden sm:flex flex-col items-center gap-1.5 mt-4 lg:mt-5 mx-auto text-[10px] font-mono uppercase tracking-[0.24em] text-[#666666] hover:text-[#F5F5F5] transition-colors"
        aria-label="Scroll down to About section"
      >
        <span>Scroll</span>
        <span className="relative w-px h-6 bg-white/10 overflow-hidden">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-[#F5F5F5] animate-scroll-line" />
        </span>
        <ArrowDown size={11} className="opacity-60" />
      </motion.a>
    </section>
  );
}
