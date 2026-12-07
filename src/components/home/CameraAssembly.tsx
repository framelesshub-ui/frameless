'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * A cinema camera rig that assembles itself as you scroll:
 * tripod legs unfold → column rises → head → camera body → lens → matte box →
 * handle & mic → monitor → REC light on.
 */

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

const LABELS = [
  { at: 0.22, text: '01 · Tripod', x: 18, y: 470 },
  { at: 0.42, text: '02 · Head', x: 18, y: 230 },
  { at: 0.58, text: '03 · Camera', x: 20, y: 80 },
  { at: 0.72, text: '04 · Lens', x: 318, y: 226 },
  { at: 0.86, text: '05 · Audio', x: 250, y: 44 },
  { at: 0.93, text: '06 · Monitor', x: 24, y: 174 },
];

export default function CameraAssembly() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg) return;

    const q = (id: string) => svg.querySelector<SVGGElement>(`[data-part="${id}"]`);
    const parts = {
      legL: q('legL'),
      legR: q('legR'),
      legB: q('legB'),
      column: q('column'),
      head: q('head'),
      body: q('body'),
      lens: q('lens'),
      matte: q('matte'),
      top: q('top'),
      monitor: q('monitor'),
      rec: q('rec'),
      screen: q('screen'),
    };
    const labels = Array.from(svg.querySelectorAll<SVGTextElement>('[data-label]'));
    const caption = root.querySelector<HTMLElement>('[data-caption]');

    const set = (el: SVGGElement | null, transform: string, opacity: number) => {
      if (!el) return;
      el.setAttribute('transform', transform);
      el.style.opacity = String(opacity);
    };

    const render = (p: number) => {
      // Tripod: legs unfold and extend (0 → 0.25)
      const t = ease(seg(p, 0.02, 0.25));
      const legScale = 0.55 + 0.45 * t;
      [parts.legL, parts.legR, parts.legB].forEach((leg, i) => {
        const angle = i === 0 ? 24 : i === 1 ? -24 : -6;
        set(
          leg,
          `rotate(${angle * t} 210 300) translate(210 300) scale(1 ${legScale}) translate(-210 -300)`,
          i === 2 ? 0.15 + 0.6 * t : 0.25 + 0.75 * t
        );
      });

      const c = ease(seg(p, 0.2, 0.34));
      set(parts.column, `translate(0 ${70 * (1 - c)})`, c);

      const h = ease(seg(p, 0.32, 0.46));
      set(parts.head, `translate(0 ${-50 * (1 - h)})`, h);

      const b = ease(seg(p, 0.44, 0.6));
      set(parts.body, `translate(0 ${-150 * (1 - b)})`, b);

      const l = ease(seg(p, 0.58, 0.72));
      set(parts.lens, `translate(${90 * (1 - l)} 0)`, l);

      const m = ease(seg(p, 0.68, 0.78));
      set(parts.matte, `translate(${60 * (1 - m)} 0)`, m);

      const tp = ease(seg(p, 0.74, 0.86));
      set(parts.top, `translate(0 ${-70 * (1 - tp)})`, tp);

      const mo = ease(seg(p, 0.82, 0.92));
      set(parts.monitor, `translate(${-80 * (1 - mo)} 0)`, mo);

      const r = seg(p, 0.93, 0.99);
      set(parts.rec, '', r);
      set(parts.screen, '', r);
      svg.classList.toggle('is-rolling', r >= 1);

      labels.forEach((lab) => {
        const at = Number(lab.dataset.label);
        lab.style.opacity = String(seg(p, at - 0.04, at));
      });
      if (caption) caption.style.opacity = String(r);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      render(1);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    render(0);
    const section = root.closest('section') ?? root;
    const mm = gsap.matchMedia();
    // Desktop: hold the section in place while the rig assembles
    mm.add('(min-width: 1024px)', () => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'center center',
        end: '+=900',
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => render(self.progress),
      });
      return () => st.kill();
    });
    // Mobile / tablet: assemble while the section scrolls past
    mm.add('(max-width: 1023px)', () => {
      const st = ScrollTrigger.create({
        trigger: root,
        start: 'top 85%',
        end: 'bottom 40%',
        scrub: 0.5,
        onUpdate: (self) => render(self.progress),
      });
      return () => st.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef} className="fx-cam relative w-full max-w-[420px] mx-auto" aria-hidden="true">
      <svg ref={svgRef} viewBox="0 0 420 560" className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="camMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--cam-hi)" />
            <stop offset="1" stopColor="var(--cam-lo)" />
          </linearGradient>
          <radialGradient id="camGlass" cx="0.35" cy="0.35" r="0.8">
            <stop offset="0" stopColor="#7fa6ff" stopOpacity="0.9" />
            <stop offset="0.45" stopColor="#0b1a4d" />
            <stop offset="1" stopColor="#02040a" />
          </radialGradient>
        </defs>

        {/* floor shadow */}
        <ellipse cx="210" cy="545" rx="150" ry="10" fill="var(--cam-shadow)" />

        {/* tripod */}
        <g data-part="legB" style={{ opacity: 0 }}>
          <path d="M206 300 L214 300 L214 528 L206 528 Z" fill="url(#camMetal)" stroke="var(--cam-stroke)" strokeWidth="1.2" opacity="0.7" />
        </g>
        <g data-part="legL" style={{ opacity: 0 }}>
          <path d="M205 300 L215 300 L215 540 L205 540 Z" fill="url(#camMetal)" stroke="var(--cam-stroke)" strokeWidth="1.4" />
          <rect x="203" y="420" width="14" height="10" rx="2" fill="var(--cam-accent)" />
          <rect x="201" y="536" width="18" height="8" rx="3" fill="var(--cam-lo)" stroke="var(--cam-stroke)" />
        </g>
        <g data-part="legR" style={{ opacity: 0 }}>
          <path d="M205 300 L215 300 L215 540 L205 540 Z" fill="url(#camMetal)" stroke="var(--cam-stroke)" strokeWidth="1.4" />
          <rect x="203" y="420" width="14" height="10" rx="2" fill="var(--cam-accent)" />
          <rect x="201" y="536" width="18" height="8" rx="3" fill="var(--cam-lo)" stroke="var(--cam-stroke)" />
        </g>

        {/* center column + spider */}
        <g data-part="column" style={{ opacity: 0 }}>
          <rect x="202" y="222" width="16" height="84" rx="3" fill="url(#camMetal)" stroke="var(--cam-stroke)" strokeWidth="1.4" />
          <rect x="188" y="292" width="44" height="16" rx="5" fill="var(--cam-lo)" stroke="var(--cam-stroke)" strokeWidth="1.4" />
        </g>

        {/* fluid head + pan bar */}
        <g data-part="head" style={{ opacity: 0 }}>
          <rect x="176" y="200" width="68" height="26" rx="8" fill="url(#camMetal)" stroke="var(--cam-stroke)" strokeWidth="1.4" />
          <circle cx="210" cy="213" r="6" fill="var(--cam-accent)" />
          <path d="M178 214 L70 262" stroke="var(--cam-stroke)" strokeWidth="7" strokeLinecap="round" />
          <path d="M70 262 L56 268" stroke="var(--cam-accent)" strokeWidth="9" strokeLinecap="round" />
          <rect x="166" y="192" width="88" height="10" rx="3" fill="var(--cam-lo)" stroke="var(--cam-stroke)" />
        </g>

        {/* camera body */}
        <g data-part="body" style={{ opacity: 0 }}>
          <rect x="132" y="108" width="168" height="86" rx="12" fill="url(#camMetal)" stroke="var(--cam-stroke)" strokeWidth="1.6" />
          <rect x="146" y="122" width="48" height="30" rx="4" fill="var(--cam-lo)" stroke="var(--cam-stroke)" />
          <circle cx="160" cy="172" r="7" fill="none" stroke="var(--cam-stroke)" strokeWidth="1.4" />
          <circle cx="182" cy="172" r="7" fill="none" stroke="var(--cam-stroke)" strokeWidth="1.4" />
          <rect x="208" y="120" width="76" height="6" rx="3" fill="var(--cam-stroke)" opacity="0.35" />
          <rect x="208" y="132" width="56" height="6" rx="3" fill="var(--cam-stroke)" opacity="0.25" />
          <text x="208" y="182" fontFamily="var(--font-heading)" fontSize="11" fontWeight="700" fill="var(--cam-stroke)" opacity="0.85">FRAMELESS</text>
        </g>

        {/* lens */}
        <g data-part="lens" style={{ opacity: 0 }}>
          <rect x="300" y="120" width="56" height="62" rx="6" fill="url(#camMetal)" stroke="var(--cam-stroke)" strokeWidth="1.6" />
          <rect x="310" y="120" width="8" height="62" fill="var(--cam-accent)" opacity="0.85" />
          <rect x="330" y="120" width="4" height="62" fill="var(--cam-stroke)" opacity="0.35" />
          <ellipse cx="356" cy="151" rx="10" ry="31" fill="url(#camGlass)" stroke="var(--cam-stroke)" strokeWidth="1.4" />
        </g>

        {/* matte box */}
        <g data-part="matte" style={{ opacity: 0 }}>
          <path d="M366 112 L404 98 L404 204 L366 190 Z" fill="var(--cam-lo)" stroke="var(--cam-stroke)" strokeWidth="1.6" />
          <path d="M366 112 L404 98" stroke="var(--cam-accent)" strokeWidth="2" />
        </g>

        {/* top handle + shotgun mic */}
        <g data-part="top" style={{ opacity: 0 }}>
          <path d="M160 108 L160 86 Q160 76 170 76 L262 76 Q272 76 272 86 L272 108" fill="none" stroke="var(--cam-stroke)" strokeWidth="7" strokeLinecap="round" />
          <rect x="180" y="52" width="120" height="14" rx="7" fill="url(#camMetal)" stroke="var(--cam-stroke)" strokeWidth="1.4" />
          <rect x="294" y="54" width="22" height="10" rx="4" fill="var(--cam-lo)" stroke="var(--cam-stroke)" />
          <path d="M226 66 L226 76" stroke="var(--cam-stroke)" strokeWidth="4" />
        </g>

        {/* monitor */}
        <g data-part="monitor" style={{ opacity: 0 }}>
          <path d="M132 130 L100 130" stroke="var(--cam-stroke)" strokeWidth="5" strokeLinecap="round" />
          <rect x="24" y="100" width="80" height="54" rx="6" fill="var(--cam-lo)" stroke="var(--cam-stroke)" strokeWidth="1.6" />
          <rect x="30" y="106" width="68" height="42" rx="3" fill="#050a18" />
          <g data-part="screen" style={{ opacity: 0 }}>
            <rect x="30" y="106" width="68" height="42" rx="3" fill="url(#camGlass)" opacity="0.6" />
            <circle cx="40" cy="116" r="3.5" fill="#ff3b3b" className="fx-cam-blink" />
            <text x="47" y="119" fontFamily="ui-monospace, Menlo, monospace" fontSize="8" fill="#ffffff">REC</text>
            <path d="M40 140 L52 132 L62 137 L76 126 L90 134" fill="none" stroke="#7fa6ff" strokeWidth="1.4" />
          </g>
        </g>

        {/* REC tally light */}
        <g data-part="rec" style={{ opacity: 0 }}>
          <circle cx="288" cy="118" r="5" fill="#ff3b3b" className="fx-cam-blink" />
          <circle cx="288" cy="118" r="14" fill="#ff3b3b" opacity="0.25" className="fx-cam-blink" />
        </g>

        {/* part labels */}
        {LABELS.map((l) => (
          <text
            key={l.text}
            data-label={l.at}
            x={l.x}
            y={l.y}
            style={{ opacity: 0 }}
            fontFamily="ui-monospace, Menlo, monospace"
            fontSize="11"
            letterSpacing="2"
            fill="var(--cam-label)"
          >
            {l.text.toUpperCase()}
          </text>
        ))}
      </svg>
      <p data-caption className="text-center mt-4 font-mono text-[11px] tracking-[0.25em] uppercase text-[#ff5b5b]" style={{ opacity: 0 }}>
        ● Ready to roll
      </p>
    </div>
  );
}
