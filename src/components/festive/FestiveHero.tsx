'use client';

import React, { useEffect, useRef } from 'react';
import { TreePine } from 'lucide-react';
import AnimatedCounter from '@/components/AnimatedCounter';
import AnimatedButton from '@/components/AnimatedButton';
import { useScopingModal } from '@/context/ScopingModalContext';
import { FESTIVE } from '@/data/festive';
import { useCountdown } from '@/hooks/useCountdown';
import OfferLeadForm from './OfferLeadForm';

/** Camera-viewfinder HUD drawn over the hero (decorative). */
function Viewfinder() {
  const tcRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = performance.now();
    const pad = (n: number) => String(n).padStart(2, '0');
    const id = window.setInterval(() => {
      const frames = Math.floor(((performance.now() - start) / 1000) * 25);
      const s = Math.floor(frames / 25);
      if (tcRef.current) {
        tcRef.current.textContent = `00:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(frames % 25)}`;
      }
    }, 40);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="fx-vf" aria-hidden="true">
      <i className="fx-vf-c tl" />
      <i className="fx-vf-c tr" />
      <i className="fx-vf-c bl" />
      <i className="fx-vf-c br" />
      <div className="fx-vf-rec">
        <span className="fx-rec-dot" />
        REC <span ref={tcRef} className="ml-2 tabular-nums">00:00:00:00</span>
      </div>
      <div className="fx-vf-spec hidden md:flex">
        <span>4K DCI</span>
        <span>25 FPS</span>
        <span>ISO 800</span>
        <span>5600K</span>
      </div>
      <div className="fx-vf-meter hidden sm:flex">
        {Array.from({ length: 14 }).map((_, i) => (
          <i key={i} style={{ animationDelay: `${(i * 137) % 900}ms` }} />
        ))}
      </div>
      <div className="fx-vf-scene hidden sm:block">Scene 2027 · Take 01</div>
      <div className="fx-vf-cross hidden lg:block" />
      <div className="fx-vf-focus hidden lg:block" />
    </div>
  );
}

function OfferTicket() {
  const cd = useCountdown(FESTIVE.offer.endsAt);
  const o = FESTIVE.offer;
  const parts: Array<[string, string | undefined]> = [
    ['Days', cd?.days],
    ['Hrs', cd?.hours],
    ['Min', cd?.minutes],
    ['Sec', cd?.seconds],
  ];

  return (
    <div id="festive-offer" className="fx-ticket hero-buttons-reveal scroll-mt-28">
      <div className="fx-ticket-shine" aria-hidden="true" />
      <div className="flex items-center justify-between">
        <span className="fx-eyebrow-gold">{o.eyebrow}</span>
        <TreePine className="w-6 h-6 text-[var(--fx-gold)]" aria-hidden="true" />
      </div>
      <p className="fx-ticket-title">
        {o.title} <span className="text-[#5c84ff]">{o.highlight}</span>
      </p>
      <p className="text-sm text-[var(--fx-ticket-muted)] mt-2 leading-relaxed">{o.detail}</p>

      <div className="fx-perf" aria-hidden="true" />

      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="fx-eyebrow-gold">{o.endsLabel}</span>
        {o.slotsLeft !== null && o.slotsTotal !== null && (
          <span className="text-xs text-[var(--fx-ticket-muted)]">
            {o.slotsLeft} of {o.slotsTotal} slots left
          </span>
        )}
      </div>
      <div className="fx-countdown" aria-label="Time left on the festive offer">
        {parts.map(([label, value]) => (
          <div key={label}>
            <b>{value ?? '--'}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <OfferLeadForm />
      </div>
    </div>
  );
}

export default function FestiveHero() {
  const { openScopingModal } = useScopingModal();

  const scrollToProjects = (e: React.MouseEvent) => {
    const el = document.getElementById('projects');
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="fx-hero relative min-h-screen flex flex-col justify-center pt-44 sm:pt-44 lg:pt-44 pb-14 sm:pb-16 text-[var(--color-text)] overflow-hidden"
    >
      <Viewfinder />

      <div className="editorial-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--glass-btn-bg)] border border-[var(--color-border)] mb-8 backdrop-blur-sm hero-subtext-reveal max-w-full">
              <span className="fx-rec-dot small" />
              <span className="text-[10px] min-[400px]:text-[11px] font-mono tracking-wider sm:tracking-widest uppercase text-[var(--color-muted)] truncate">
                Rolling · Festive season 2026 · Chennai
              </span>
            </div>

            <h1 className="hero-h1 fx-hero-h1 text-[var(--color-text)] mb-7 font-heading">
              <span className="hero-line-wrap">
                <span className="hero-line-inner hero-line-1">Lights.</span>
              </span>{' '}
              <span className="hero-line-wrap">
                <span className="hero-line-inner hero-line-2">Camera.</span>
              </span>{' '}
              <span className="hero-line-wrap">
                <span className="hero-line-inner hero-line-2 text-[#0047ff]" style={{ transitionDelay: '0.16s' }}>
                  2027<span className="text-[var(--color-text)]">.</span>
                </span>
              </span>
            </h1>

            <div className="hero-subtext-reveal mb-9">
              <p className="body-lead text-base sm:text-lg text-[var(--color-muted)] max-w-xl leading-relaxed">
                Branding, commercial films and social media management for brands that want to start the new year
                already trending. Made to stand apart<span className="text-[#0047ff]">.</span>
              </p>
            </div>

            <div className="hero-buttons-reveal flex flex-wrap items-center gap-4 mb-12">
              <AnimatedButton text="Start a project" showArrow variant="primary" size="md" onClick={() => openScopingModal()} />
              <AnimatedButton text="See our work" variant="secondary" size="md" href="#projects" onClick={scrollToProjects} />
            </div>

            <div className="hero-stats-reveal grid grid-cols-3 gap-6 sm:gap-10 pt-7 border-t border-[var(--color-border)] max-w-xl">
              <div>
                <div className="text-2xl sm:text-4xl font-bold font-heading tracking-tight">
                  <AnimatedCounter value={399} suffix="+" displayValue="399+" />
                </div>
                <div className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">Projects delivered</div>
              </div>
              <div>
                <div className="text-2xl sm:text-4xl font-bold font-heading tracking-tight">
                  <AnimatedCounter value={10} suffix="M+" displayValue="10M+" />
                </div>
                <div className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">Views generated</div>
              </div>
              <div>
                <div className="text-2xl sm:text-4xl font-bold font-heading tracking-tight">2026</div>
                <div className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">Founded in Chennai</div>
              </div>
            </div>
          </div>

          <OfferTicket />
        </div>
      </div>
    </section>
  );
}
