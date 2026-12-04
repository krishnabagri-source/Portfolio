import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown, Github, ExternalLink } from 'lucide-react';
import { projects, Project } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

// Monochromatic architectural system previews representing each project's verified architecture
function ProjectVisual({ project }: { project: Project }) {
  switch (project.id) {
    case 'cerebro':
      return (
        <div className="relative w-full h-full p-5 sm:p-7 flex flex-col justify-between gap-4 bg-[#0E0E0E] select-none">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C4C4C4]">
              Adaptive Learning Flow
            </span>
            <span className="text-[10px] font-mono text-[#969696] px-2.5 py-0.5 rounded-full border border-white/[0.08]">
              Prototype Architecture
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 flex-1 content-center py-2">
            {[
              { step: '01', label: 'Diagnostic Quiz', note: 'Baseline mapping' },
              { step: '02', label: 'Mastery Graph', note: 'Concept tracking' },
              { step: '03', label: 'Study Workflow', note: 'Personalized path' },
              { step: '04', label: 'Spaced Repetition', note: 'Retention cadence' },
            ].map((node) => (
              <div
                key={node.step}
                className="p-3.5 rounded-xl bg-[#141414] border border-white/[0.07] flex flex-col justify-between gap-2"
              >
                <span className="text-[10px] font-mono text-[#666666]">{node.step}</span>
                <div>
                  <p className="text-xs sm:text-sm font-display font-semibold text-[#F5F5F5]">
                    {node.label}
                  </p>
                  <p className="text-[11px] text-[#969696] mt-0.5">{node.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#969696] pt-3 border-t border-white/[0.08]">
            <span>Learner Progress Visualization</span>
            <span>AI-Assisted Prototype</span>
          </div>
        </div>
      );

    case 'travelpilot':
      return (
        <div className="relative w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-[#0E0E0E] select-none">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C4C4C4]">
              Itinerary Synthesis
            </span>
            <span className="text-[10px] font-mono text-[#969696]">Schedule Engine</span>
          </div>

          <div className="space-y-2.5 my-auto py-3">
            {[
              { label: 'Inputs', desc: 'Destination · Dates · Budget · Preferences' },
              { label: 'Validation', desc: 'Scheduling conflict checks & timing constraints' },
              { label: 'Replanning', desc: 'Day-wise itinerary & alternative suggestions' },
            ].map((row, idx) => (
              <div
                key={row.label}
                className="p-3 rounded-xl bg-[#141414] border border-white/[0.07] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-[#969696] block">
                    Stage 0{idx + 1} · {row.label}
                  </span>
                  <p className="text-xs text-[#F5F5F5] truncate mt-0.5">{row.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#969696] pt-3 border-t border-white/[0.08]">
            <span>Dynamic Replanning</span>
            <span>AI-Assisted Prototype</span>
          </div>
        </div>
      );

    case 'solarsim':
      return (
        <div className="relative w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-[#0E0E0E] select-none">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C4C4C4]">
              Numerical Integration
            </span>
            <span className="text-[10px] font-mono text-[#F5F5F5]">C++ Core</span>
          </div>

          {/* Crisp SVG representation of discrete solar curve integration */}
          <div className="my-auto py-3">
            <svg viewBox="0 0 320 110" className="w-full h-24 sm:h-28" aria-hidden="true">
              <defs>
                <linearGradient id="monoArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5F5F5" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#F5F5F5" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              {/* Baseline grid */}
              <line x1="12" y1="92" x2="308" y2="92" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
              {[48, 96, 144, 192, 240, 288].map((x) => (
                <line
                  key={x}
                  x1={x}
                  y1="20"
                  x2={x}
                  y2="92"
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
              ))}
              {/* Integrated area */}
              <path
                d="M 16 92 C 70 86, 110 18, 160 18 C 210 18, 250 86, 304 92 Z"
                fill="url(#monoArea)"
              />
              {/* Curve */}
              <path
                d="M 16 92 C 70 86, 110 18, 160 18 C 210 18, 250 86, 304 92"
                fill="none"
                stroke="#F5F5F5"
                strokeWidth="2"
              />
              {/* Sample points */}
              {[
                [16, 92],
                [64, 72],
                [112, 34],
                [160, 18],
                [208, 34],
                [256, 72],
                [304, 92],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="3" fill="#F5F5F5" />
              ))}
            </svg>
            <div className="flex items-center justify-between text-[11px] font-mono text-[#C4C4C4] mt-1">
              <span>Composite Simpson&apos;s 1/3</span>
              <span className="text-[#969696]">vs. Trapezoidal Rule</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#969696] pt-3 border-t border-white/[0.08]">
            <span>Discrete Dataset Integration</span>
            <span>Live Interactive Web</span>
          </div>
        </div>
      );

    case 'languistic':
      return (
        <div className="relative w-full h-full p-5 sm:p-7 flex flex-col justify-between bg-[#0E0E0E] select-none">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C4C4C4]">
              Human-Centered Reframing
            </span>
            <span className="text-[10px] font-mono text-[#969696]">Accessibility Prototype</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto py-4">
            <div className="p-3.5 rounded-xl bg-[#141414] border border-white/[0.07]">
              <span className="text-[10px] font-mono text-[#666666] uppercase block mb-1">Input</span>
              <p className="text-xs text-[#969696]">Ambiguous or tense digital phrasing</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#191919] border border-white/[0.14]">
              <span className="text-[10px] font-mono text-[#C4C4C4] uppercase block mb-1">Transform</span>
              <p className="text-xs text-[#F5F5F5]">Empathy &amp; clarity calibration</p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#141414] border border-white/[0.07]">
              <span className="text-[10px] font-mono text-[#666666] uppercase block mb-1">Outcome</span>
              <p className="text-xs text-[#F5F5F5]">Lower psychological friction</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#969696] pt-3 border-t border-white/[0.08]">
            <span>Open-Source Repository</span>
            <span>AI-Assisted Prototype</span>
          </div>
        </div>
      );

    default:
      return null;
  }
}

function ProjectCard({
  project,
  layout,
}: {
  project: Project;
  layout: 'featured' | 'wide' | 'standard';
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanTilt(hover && !reduced);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const isHorizontal = layout === 'featured' || layout === 'wide';

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label={`Project: ${project.title}`}
      className="project-card group rounded-3xl bg-[#141414] border border-white/[0.08] hover:border-white/[0.2] transition-[border-color,background-color] duration-500 overflow-hidden shadow-surface"
      style={{
        transform: canTilt
          ? `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          : undefined,
        transition:
          tilt.rx === 0 && tilt.ry === 0
            ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.4s ease'
            : 'transform 0.1s ease-out, border-color 0.4s ease',
      }}
    >
      <div className={isHorizontal ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col h-full'}>
        {/* Visual Container with Mask Reveal & Hover Zoom */}
        <div
          className={`project-preview-mask relative overflow-hidden border-white/[0.08] ${
            isHorizontal
              ? 'lg:col-span-6 border-b lg:border-b-0 lg:border-r min-h-[260px] sm:min-h-[320px]'
              : 'border-b h-60 sm:h-64'
          }`}
        >
          <div className="project-preview-parallax w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <ProjectVisual project={project} />
          </div>
        </div>

        {/* Content Body — Essential info always visible without hover */}
        <div
          className={`flex flex-col justify-between p-6 sm:p-8 ${
            isHorizontal ? 'lg:col-span-6' : 'flex-1'
          }`}
        >
          <div>
            {/* Index & Category */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#969696]">
                <span className="text-[#F5F5F5]">{project.index}</span>
                <span className="text-white/20">/</span>
                <span>{project.category}</span>
              </div>
              {project.featured && (
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#F5F5F5] text-[#080808] font-semibold">
                  Featured
                </span>
              )}
            </div>

            {/* Title & Tagline */}
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#F5F5F5] tracking-tight mb-1.5">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-[#C4C4C4] mb-4">{project.tagline}</p>

            {/* Concise Description */}
            <p className="text-sm text-[#969696] leading-relaxed mb-5">{project.description}</p>

            {/* Problem & Solution */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              <div className="p-3.5 rounded-xl bg-[#101010] border border-white/[0.06]">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#666666] block mb-1">
                  Problem
                </span>
                <p className="text-xs text-[#969696] leading-relaxed">{project.problem}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#101010] border border-white/[0.08]">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#C4C4C4] block mb-1">
                  Solution
                </span>
                <p className="text-xs text-[#C4C4C4] leading-relaxed">{project.solution}</p>
              </div>
            </div>

            {/* Expandable Architecture / Key Functionality & Contribution */}
            <div className="mb-5">
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C4C4C4] hover:text-[#F5F5F5] transition-colors cursor-pointer"
              >
                <span>{expanded ? 'Hide details' : 'Functionality & contribution'}</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                />
              </button>

              {expanded && (
                <div className="mt-3 p-4 rounded-xl bg-[#0E0E0E] border border-white/[0.07] space-y-3 text-xs">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#969696] block mb-1.5">
                      Key Functionality
                    </span>
                    <ul className="space-y-1 text-[#C4C4C4] list-disc list-inside">
                      {project.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-white/[0.06]">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#969696] block mb-1">
                      Documented Contribution ({project.developmentNote})
                    </span>
                    <p className="text-[#969696] leading-relaxed">{project.contribution}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Project Tech Tags */}
            <div className="flex flex-wrap gap-1.5 mb-6" role="list" aria-label="Technologies used">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  role="listitem"
                  className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/[0.03] text-[#969696] border border-white/[0.08] group-hover:border-white/[0.15] group-hover:text-[#C4C4C4] transition-colors duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5F5F5] text-[#080808] text-xs font-mono font-semibold hover:bg-white transition-all"
              >
                <ExternalLink size={13} />
                <span>Live Demo</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </a>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.12] text-[#F5F5F5] text-xs font-mono hover:bg-white/[0.1] hover:border-white/25 transition-all"
              >
                <Github size={13} />
                <span>Repository</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#101010] border border-white/[0.06] text-[11px] font-mono text-[#666666]">
                <Github size={12} />
                <span>Repository private / prototype</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.project-preview-mask').forEach((mask) => {
        gsap.fromTo(
          mask,
          { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: mask,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.project-preview-parallax').forEach((inner) => {
        gsap.fromTo(
          inner,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: inner,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cerebro = projects.find((p) => p.id === 'cerebro') ?? projects[0];
  const travelpilot = projects.find((p) => p.id === 'travelpilot') ?? projects[1];
  const solarsim = projects.find((p) => p.id === 'solarsim') ?? projects[2];
  const languistic = projects.find((p) => p.id === 'languistic') ?? projects[3];

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-space scroll-mt-16 bg-[#0B0B0B]/55 border-y border-white/[0.06]"
      aria-labelledby="projects-heading"
    >
      <div className="container-editorial">
        <SectionHeader
          id="projects-heading"
          index="02"
          eyebrow="Selected Work"
          title="Featured"
          titleAccent="Projects."
          description="An asymmetric showcase of core engineering implementations and AI-assisted prototypes, explicitly separating personal code foundations from AI-assisted builds."
        />

        {/* Asymmetric Layout: Featured 12-col CereBro -> 7/5 Split -> Wide 12-col Languistic */}
        <div className="space-y-6 lg:space-y-8">
          <ProjectCard project={cerebro} layout="featured" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-7 flex">
              <ProjectCard project={travelpilot} layout="standard" />
            </div>
            <div className="lg:col-span-5 flex">
              <ProjectCard project={solarsim} layout="standard" />
            </div>
          </div>

          <ProjectCard project={languistic} layout="wide" />
        </div>
      </div>
    </section>
  );
}
