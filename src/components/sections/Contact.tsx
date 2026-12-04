import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail, Send } from 'lucide-react';
import { personal } from '../../data/portfolio';
import { Button } from '../ui/Button';
import { Magnetic } from '../ui/Magnetic';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      form.subject || `Portfolio Inquiry from ${form.name || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${personal.email}?subject=${mailSubject}&body=${mailBody}`;
    setSentNotice(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-space scroll-mt-16"
      aria-labelledby="contact-heading"
    >
      <div className="container-editorial">
        {/* Large Cinematic Closing Heading */}
        <div className="max-w-4xl mb-14 sm:mb-20">
          <div className="contact-reveal flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#969696] mb-4">
            <span className="text-[#C4C4C4]">05</span>
            <span className="text-white/20">/</span>
            <span>Contact</span>
          </div>

          <h2
            id="contact-heading"
            className="contact-reveal font-display font-bold text-[#F5F5F5] tracking-[-0.035em] leading-[1.02] mb-5"
            style={{ fontSize: 'clamp(2.35rem, 5.5vw, 4.5rem)' }}
          >
            Let&apos;s build something meaningful.
          </h2>

          <p className="contact-reveal text-[#969696] text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed">
            {personal.availability}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Channels & Links */}
          <div className="lg:col-span-5 space-y-5">
            {/* Email Quick Copy Card */}
            <div className="contact-reveal p-6 rounded-2xl surface-card space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#969696] block mb-1">
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${personal.email}`}
                    className="font-mono text-xs sm:text-sm text-[#F5F5F5] hover:text-[#C4C4C4] truncate block link-underline"
                  >
                    {personal.email}
                  </a>
                </div>

                <Magnetic strength={0.2}>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="p-2.5 rounded-full bg-[#101010] border border-white/[0.1] text-[#C4C4C4] hover:text-[#F5F5F5] hover:border-white/25 transition-colors cursor-pointer flex-shrink-0"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </Magnetic>
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#969696]">
                <span>Phone</span>
                <span className="text-[#C4C4C4]">{personal.phone}</span>
              </div>
            </div>

            {/* Verified External Links */}
            <div className="contact-reveal space-y-3">
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl surface-card"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-xl bg-[#101010] border border-white/[0.08] text-[#C4C4C4] group-hover:text-[#F5F5F5] transition-colors">
                    <Github size={16} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-display font-semibold text-[#F5F5F5] block">
                      GitHub
                    </span>
                    <span className="text-[11px] font-mono text-[#969696] truncate block">
                      github.com/krishnabagri-source
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  size={15}
                  className="text-[#969696] group-hover:text-[#F5F5F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                />
              </a>

              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl surface-card"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-xl bg-[#101010] border border-white/[0.08] text-[#C4C4C4] group-hover:text-[#F5F5F5] transition-colors">
                    <Linkedin size={16} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-display font-semibold text-[#F5F5F5] block">
                      LinkedIn
                    </span>
                    <span className="text-[11px] font-mono text-[#969696] truncate block">
                      in/krishna-bagri-750a87382
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  size={15}
                  className="text-[#969696] group-hover:text-[#F5F5F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                />
              </a>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-2xl surface-card"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-xl bg-[#101010] border border-white/[0.08] text-[#C4C4C4] group-hover:text-[#F5F5F5] transition-colors">
                    <FileText size={16} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-display font-semibold text-[#F5F5F5] block">
                      Resume
                    </span>
                    <span className="text-[11px] font-mono text-[#969696] truncate block">
                      PDF Document
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  size={15}
                  className="text-[#969696] group-hover:text-[#F5F5F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Direct Message Form */}
          <div className="lg:col-span-7 contact-reveal">
            <div className="p-6 sm:p-8 rounded-3xl surface-card">
              <div className="flex items-center gap-2.5 mb-2">
                <Mail size={16} className="text-[#C4C4C4]" aria-hidden="true" />
                <h3 className="font-display font-bold text-lg text-[#F5F5F5]">
                  Send a Message
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#969696] mb-6">
                Fill out the details below to open a pre-formatted draft in your default mail client.
              </p>

              {sentNotice ? (
                <div className="p-8 rounded-2xl bg-[#101010] border border-white/[0.12] text-center space-y-3">
                  <div className="w-11 h-11 rounded-full bg-[#F5F5F5] text-[#080808] flex items-center justify-center mx-auto">
                    <Check size={20} />
                  </div>
                  <h4 className="font-display font-bold text-base text-[#F5F5F5]">
                    Mail Client Triggered
                  </h4>
                  <p className="text-xs text-[#969696] max-w-sm mx-auto leading-relaxed">
                    Your default email client should open with the drafted message. You can also reach me directly at{' '}
                    <span className="text-[#F5F5F5] font-mono">{personal.email}</span>.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSentNotice(false)}
                    className="mt-2"
                  >
                    Compose Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#969696] mb-1.5"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-white/[0.08] text-[#F5F5F5] text-sm placeholder:text-[#666666] focus:outline-none focus:border-white/35 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#969696] mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-white/[0.08] text-[#F5F5F5] text-sm placeholder:text-[#666666] focus:outline-none focus:border-white/35 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#969696] mb-1.5"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Internship Opportunity / Technical Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-white/[0.08] text-[#F5F5F5] text-sm placeholder:text-[#666666] focus:outline-none focus:border-white/35 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#969696] mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Hi Krishna, I reviewed your portfolio and wanted to connect..."
                      className="w-full px-4 py-3 rounded-xl bg-[#101010] border border-white/[0.08] text-[#F5F5F5] text-sm placeholder:text-[#666666] focus:outline-none focus:border-white/35 transition-colors resize-none"
                    />
                  </div>

                  <Magnetic className="w-full" strength={0.14}>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full"
                      rightIcon={<Send size={14} />}
                    >
                      Compose Email
                    </Button>
                  </Magnetic>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
