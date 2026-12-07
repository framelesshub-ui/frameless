'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES } from '@/data/capabilities';
import { SERVICES } from '@/data/services';

export default function ServicesPageContent() {
  return (
    <div className="bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen pt-32 sm:pt-40 pb-28">
      <div className="editorial-container">
        {/* Page Hero */}
        <div className="mb-16 sm:mb-24 max-w-3xl">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0047ff]" />
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[var(--color-muted)]">
              Services
            </span>
          </div>
          <h1 className="hero-h1 text-[var(--color-text)] font-heading mb-6">
            What we do<span className="text-[#0047ff]">.</span>
          </h1>
          <p className="body-lead text-lg sm:text-2xl text-[var(--color-muted)] leading-relaxed font-normal">
            Strategy, branding, content and growth. Everything your brand needs, from one team in Chennai.
          </p>
        </div>

        {/* Four teams, each with its services */}
        <div className="space-y-10 sm:space-y-12">
          {CAPABILITIES.map((cap) => {
            const teamName = cap.title.charAt(0) + cap.title.slice(1).toLowerCase();
            const services = cap.serviceIds
              .map((id) => SERVICES.find((s) => s.id === id))
              .filter((s): s is (typeof SERVICES)[number] => Boolean(s));

            return (
              <section
                key={cap.id}
                id={cap.id}
                className="scroll-mt-28 p-8 sm:p-12 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] hover:border-[#0047ff] transition-colors duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-4">
                    <span className="text-xs font-mono text-[#0047ff] uppercase tracking-widest block font-semibold mb-3">
                      {cap.number} / 04
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[var(--color-text)] mb-4">
                      {teamName}
                    </h2>
                    <p className="text-base text-[var(--color-muted)] leading-relaxed mb-6">{cap.description}</p>
                    <Link
                      href={`/contact?service=${encodeURIComponent(teamName)}`}
                      className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--color-text)] hover:text-[#0047ff] transition-colors"
                    >
                      <span>Talk to us about {teamName.toLowerCase()}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#0047ff]" />
                    </Link>
                  </div>

                  <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service) => (
                      <div
                        key={service.id}
                        className={`p-6 rounded-xl bg-[var(--color-tint)] border border-[var(--color-border)] ${
                          services.length === 1 ? 'md:col-span-2' : ''
                        }`}
                      >
                        <h3 className="text-lg font-bold font-heading text-[var(--color-text)] mb-2">
                          {service.title}
                        </h3>
                        <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-4">
                          {service.shortDescription}
                        </p>
                        <ul className="space-y-2">
                          {service.deliverables.map((item) => (
                            <li key={item} className="flex items-center gap-2.5 text-sm text-[var(--color-text)]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0047ff] flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-28 pt-20 border-t border-[var(--color-border)] text-center max-w-2xl mx-auto">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--color-muted)] mb-3">
            Not sure what you need?
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-heading text-[var(--color-text)] mb-6">
            Tell us your goal.
          </h2>
          <p className="text-base sm:text-lg text-[var(--color-muted)] mb-8">
            We&apos;ll suggest the right mix of services for your brand and budget.
          </p>
          <Link href="/contact" className="glass-btn-blue text-xs font-semibold py-3.5 px-8">
            <span>Start a project</span>
            <ArrowUpRight className="w-4 h-4 ml-2 inline-block" />
          </Link>
        </div>
      </div>
    </div>
  );
}
