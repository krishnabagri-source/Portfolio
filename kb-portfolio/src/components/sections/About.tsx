import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, MapPin, Terminal } from 'lucide-react';
import { personal, projects } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { AnimatedCounter } from '../ui/AnimatedCounter';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-line-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-stat-card',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-stats-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-draw-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.0,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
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
      id="about"
      className="section-space scroll-mt-16"
      aria-labelledby="about-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          id="about-heading"
          index="01"
          eyebrow="About"
          title={personal.headlineIntro}
          titleAccent={personal.headlineAccent}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-6">
              <p className="about-line-reveal text-xl sm:text-2xl md:text-[26px] font-display font-medium text-[#F5F5F5] leading-[1.35] tracking-[-0.02em]">
                {personal.bio}
              </p>

              <div
                className="about-draw-line h-px w-full bg-white/[0.08] origin-left"
                aria-hidden="true"
              />

              <p className="about-line-reveal text-sm sm:text-base md:text-[17px] text-[#969696] leading-[1.75]">
                {personal.bioExtended}
              </p>
            </div>

            {/* Aspirations & Focus Strip */}
            <div className="about-line-reveal grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl surface-card space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C4C4C4]">
                  <Terminal size={13} aria-hidden="true" />
                  <span>Engineering Approach</span>
                </div>
                <p className="text-xs sm:text-sm text-[#969696] leading-relaxed">
                  Writing clean algorithmic logic in C++ and Python, strengthening core computer science fundamentals step by step.
                </p>
              </div>

              <div className="p-5 rounded-2xl surface-card space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C4C4C4]">
                  <GraduationCap size={13} aria-hidden="true" />
                  <span>Career Direction</span>
                </div>
                <p className="text-xs sm:text-sm text-[#969696] leading-relaxed">
                  Aspiring Software Engineer exploring AI/ML foundations and seeking real-world engineering opportunities to grow.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Statistical Highlights & Verified Academic Card */}
          <div className="lg:col-span-5 space-y-5">
            {/* Minimal Staggered Stats Grid */}
            <div className="about-stats-grid grid grid-cols-3 gap-3 sm:gap-4">
              <div className="about-stat-card p-4 sm:p-5 rounded-2xl surface-card">
                <span className="block font-display text-2xl sm:text-3xl font-bold text-[#F5F5F5] tracking-tight">
                  <AnimatedCounter target={personal.stats.cgpa} decimals={2} />
                </span>
                <span className="mt-1 block text-[10px] font-mono uppercase tracking-[0.16em] text-[#969696]">
                  Current CGPA
                </span>
              </div>

              <div className="about-stat-card p-4 sm:p-5 rounded-2xl surface-card">
                <span className="block font-display text-2xl sm:text-3xl font-bold text-[#F5F5F5] tracking-tight">
                  <AnimatedCounter target={personal.stats.graduationYear} from={2020} />
                </span>
                <span className="mt-1 block text-[10px] font-mono uppercase tracking-[0.16em] text-[#969696]">
                  Graduation
                </span>
              </div>

              <div className="about-stat-card p-4 sm:p-5 rounded-2xl surface-card">
                <span className="block font-display text-2xl sm:text-3xl font-bold text-[#F5F5F5] tracking-tight">
                  0<AnimatedCounter target={projects.length} />
                </span>
                <span className="mt-1 block text-[10px] font-mono uppercase tracking-[0.16em] text-[#969696]">
                  Projects
                </span>
              </div>
            </div>

            {/* Academic Snapshot Card */}
            <div className="about-line-reveal p-6 rounded-2xl surface-card space-y-5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#969696] block mb-1">
                    Academic Record
                  </span>
                  <h3 className="font-display font-semibold text-base sm:text-lg text-[#F5F5F5]">
                    MAIT, New Delhi
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-full border border-white/[0.1] bg-white/[0.03] text-[10px] font-mono text-[#C4C4C4]">
                  2025–2029
                </span>
              </div>

              <dl className="space-y-3 text-xs font-mono">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#969696]">Degree</dt>
                  <dd className="text-[#F5F5F5] text-right">B.Tech CSE (AI &amp; ML)</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#969696]">JEE Main</dt>
                  <dd className="text-[#F5F5F5]">96.62 Percentile</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#969696]">CBSE Class XII (2025)</dt>
                  <dd className="text-[#F5F5F5]">83.2%</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-[#969696]">CBSE Class X (2023)</dt>
                  <dd className="text-[#F5F5F5]">88.2%</dd>
                </div>
              </dl>

              <div className="pt-4 border-t border-white/[0.08] flex items-center gap-2 text-xs text-[#969696]">
                <MapPin size={13} className="text-[#C4C4C4] flex-shrink-0" aria-hidden="true" />
                <span>{personal.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
