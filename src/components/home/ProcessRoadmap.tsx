'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Film, Lightbulb, MessageCircle, Rocket, Sparkles, Video } from 'lucide-react';
import AnimatedButton from '@/components/AnimatedButton';
import { useScopingModal } from '@/context/ScopingModalContext';
import { whatsappLink } from '@/data/festive';

interface Stop {
  title: string;
  when: string;
  text: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STOPS: Stop[] = [
  { title: 'Idea', when: 'Week 1', text: 'We study your brand, audience and competitors, then find the big idea.', icon: Lightbulb },
  { title: 'Storyboard', when: 'Week 1–2', text: 'Scripts, shot lists and a moodboard you approve before we roll.', icon: Compass },
  { title: 'Shoot', when: 'Week 2', text: 'Cinema cameras, lighting and sound with a full crew on set.', icon: Film },
  { title: 'Craft', when: 'Week 3', text: 'Edit, colour, sound design, motion graphics and captions.', icon: Sparkles },
  { title: 'Launch', when: 'Week 4', text: 'We publish, boost and report what worked — then do it again.', icon: Rocket },
];

/* Desktop road (viewBox 1200 × 440) */
const VB_W = 1200;
const VB_H = 440;
const ROAD =
  'M40 330 C 220 330, 250 110, 430 110 S 640 330, 800 320 S 1020 100, 1160 110';
const FRACTIONS = [0.015, 0.25, 0.5, 0.75, 0.985];

export default function ProcessRoadmap() {
  const { openScopingModal } = useScopingModal();
  const sectionRef = useRef<HTMLElement | null>(null);
  const drawRef = useRef<SVGPathElement | null>(null);
  const markerRef = useRef<HTMLDivElement | null>(null);
  const stopRefs = useRef<Array<HTMLDivElement | null>>([]);
  const mobileFillRef = useRef<HTMLDivElement | null>(null);
  const mobileMarkerRef = useRef<HTMLDivElement | null>(null);
  const mobileStopRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const draw = drawRef.current;
    if (!section || !draw) return;

    const L = draw.getTotalLength();
    const points = FRACTIONS.map((f) => draw.getPointAtLength(L * f));

    // Position desktop stops on the road (percent of the SVG box → responsive)
    stopRefs.current.forEach((el, i) => {
      if (!el) return;
      el.style.left = `${(points[i].x / VB_W) * 100}%`;
      el.style.top = `${(points[i].y / VB_H) * 100}%`;
      el.dataset.side = points[i].y < VB_H / 2 ? 'top' : 'bottom';
    });

    const setProgress = (p: number) => {
      draw.style.strokeDasharray = `${L}`;
      draw.style.strokeDashoffset = `${L * (1 - p)}`;
      const pt = draw.getPointAtLength(L * p);
      if (markerRef.current) {
        markerRef.current.style.left = `${(pt.x / VB_W) * 100}%`;
        markerRef.current.style.top = `${(pt.y / VB_H) * 100}%`;
      }
      FRACTIONS.forEach((f, i) => stopRefs.current[i]?.classList.toggle('is-on', p >= f - 0.01));

      if (mobileFillRef.current) mobileFillRef.current.style.transform = `scaleY(${p})`;
      if (mobileMarkerRef.current) mobileMarkerRef.current.style.top = `${p * 100}%`;
      mobileStopRefs.current.forEach((el, i) => el?.classList.toggle('is-on', p >= i / (STOPS.length - 1) - 0.02));
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    setProgress(0);

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=1100',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => setProgress(self.progress),
      });
      return () => st.kill();
    });
    mm.add('(max-width: 1023px)', () => {
      const st = ScrollTrigger.create({
        trigger: section.querySelector('.fx-road-mobile') ?? section,
        start: 'top 70%',
        end: 'bottom 60%',
        scrub: 0.4,
        onUpdate: (self) => setProgress(self.progress),
      });
      return () => st.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="fx-roadmap relative bg-[var(--color-bg)] text-[var(--color-text)] border-t border-[var(--color-border)] overflow-hidden scroll-mt-20"
    >
      <div className="editorial-container py-20 sm:py-24 lg:py-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-6">
          <div>
            <span className="text-[11px] font-mono tracking-[0.25em] uppercase text-[#0047ff] font-semibold">
              04 / Our process
            </span>
            <h2 className="font-heading font-bold tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.02] mt-4">
              Your roadmap from
              <br />
              idea to launch<span className="text-[#0047ff]">.</span>
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[var(--color-muted)] max-w-sm leading-relaxed">
            Five stops. One team. You always know exactly where your project is on the road.
          </p>
        </div>

        {/* Desktop: winding road */}
        <div className="fx-road-desktop hidden lg:block relative w-full" style={{ aspectRatio: `${VB_W} / ${VB_H}` }}>
          <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="absolute inset-0 w-full h-full" aria-hidden="true">
            <path d={ROAD} className="fx-road-base" />
            <path d={ROAD} className="fx-road-lane" />
            <path ref={drawRef} d={ROAD} className="fx-road-draw" />
          </svg>
          {STOPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.title} ref={(el) => { stopRefs.current[i] = el; }} className="fx-stop">
                <div className="fx-stop-pin">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="fx-stop-label">
                  <span className="fx-stop-when">{s.when}</span>
                  <h3 className="font-heading font-bold text-lg">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </div>
            );
          })}
          <div ref={markerRef} className="fx-road-marker" aria-hidden="true">
            <Video className="w-5 h-5" />
          </div>
        </div>

        {/* Mobile / tablet: vertical road */}
        <div className="fx-road-mobile lg:hidden relative pl-14">
          <div className="fx-rail" aria-hidden="true">
            <div ref={mobileFillRef} className="fx-rail-fill" />
            <div ref={mobileMarkerRef} className="fx-rail-marker">
              <Video className="w-4 h-4" />
            </div>
          </div>
          <ol>
          {STOPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title} ref={(el) => { mobileStopRefs.current[i] = el; }} className="fx-mstop">
                <span className="fx-mstop-pin">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="fx-stop-when">{s.when}</span>
                <h3 className="font-heading font-bold text-lg mt-1">{s.title}</h3>
                <p className="text-sm text-[var(--color-muted)] mt-1 leading-relaxed">{s.text}</p>
              </li>
            );
          })}
          </ol>
        </div>

        <div className="flex flex-wrap items-center gap-4 mt-12 lg:mt-16">
          <AnimatedButton text="Start at stop one" showArrow variant="primary" size="md" onClick={() => openScopingModal()} />
          <a href={whatsappLink("Hi Frameless Hub! I'd like to plan a project with you.")} target="_blank" rel="noopener noreferrer" className="fx-wa-link">
            <MessageCircle className="w-4 h-4" aria-hidden="true" /> Talk to us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
