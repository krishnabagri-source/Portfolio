import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code2,
  Cpu,
  GitBranch,
  Sparkles,
  Terminal,
  BookOpen,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { skillGroups } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const groupIcons: Record<string, LucideIcon> = {
  languages: Code2,
  tools: GitBranch,
  'cs-fundamentals': Cpu,
  learning: BookOpen,
};

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bento-skill-card',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.bento-skills-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="section-space scroll-mt-16"
      aria-labelledby="skills-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          id="skills-heading"
          index="03"
          eyebrow="Capabilities"
          title="Technical"
          titleAccent="Foundations."
          description="Verified personal proficiencies and active learning areas — without arbitrary percentage bars or inflated framework claims."
        />

        {/* Bento Grid */}
        <div className="bento-skills-grid grid grid-cols-1 md:grid-cols-12 gap-5">
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.id] || Terminal;
            return (
              <div
                key={group.id}
                onMouseMove={handleCardMouseMove}
                className={`bento-skill-card bento-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-0.5 ${group.spanClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                      <h3 className="font-display font-bold text-lg sm:text-xl text-[#F5F5F5]">
                        {group.title}
                      </h3>
                      <p className="text-xs font-mono text-[#969696] mt-1">{group.subtitle}</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#C4C4C4]">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="p-3.5 rounded-2xl bg-[#101010] border border-white/[0.06] hover:border-white/[0.16] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                      >
                        <span className="font-display font-semibold text-sm text-[#F5F5F5]">
                          {item.name}
                        </span>
                        {item.detail && (
                          <span className="text-xs font-mono text-[#969696] sm:text-right">
                            {item.detail}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clarification Banner separating personal mastery vs AI-assisted project stacks */}
        <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#101010] border border-white/[0.06] flex items-start sm:items-center gap-3 text-xs text-[#969696]">
          <Sparkles size={14} className="text-[#C4C4C4] flex-shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <p className="leading-relaxed">
            <span className="text-[#F5F5F5] font-medium">Honest distinction:</span> Web interfaces for prototypes like SolarSim, TravelPilot, CereBro, and Languistic were developed using AI-assisted tooling and are documented separately from my independent C, C++, Python, and DSA foundations above.
          </p>
        </div>
      </div>
    </section>
  );
}
