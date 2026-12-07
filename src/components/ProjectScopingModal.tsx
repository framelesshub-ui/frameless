'use client';

import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Mail, MessageCircle, X } from 'lucide-react';
import { useScopingModal } from '@/context/ScopingModalContext';

/* ---------- Plain-language options ---------- */

const NEEDS = [
  { id: 'branding', title: 'Logo & branding', desc: 'A logo, colours and a look for your brand.' },
  { id: 'video', title: 'Videos & ads', desc: 'Brand films, ads, reels or a photo/video shoot.' },
  { id: 'youtube', title: 'YouTube channel', desc: 'Editing, thumbnails and growing your channel.' },
  { id: 'social', title: 'Social media', desc: 'Posts, reels and managing your Instagram & more.' },
  { id: 'ads', title: 'Paid ads', desc: 'Ads on Instagram, Facebook, Google or YouTube.' },
  { id: 'unsure', title: 'Not sure yet', desc: 'Tell us your goal and we’ll suggest what fits.' },
] as const;

const START_OPTIONS = ['As soon as possible', 'Within a month', 'Just exploring for now'];
const BUDGET_OPTIONS = ['Under ₹50,000', '₹50,000 – ₹2 lakh', '₹2 lakh – ₹5 lakh', 'Above ₹5 lakh', 'Not sure yet'];

const WHATSAPP = '918248628371';
const EMAIL = 'hello@framelesshub.com';

function matchPreselected(discipline?: string): string[] {
  if (!discipline) return [];
  const d = discipline.toLowerCase();
  if (d.includes('brand') || d.includes('strategy')) return ['branding'];
  if (d.includes('video') || d.includes('content') || d.includes('film') || d.includes('photo')) return ['video'];
  if (d.includes('youtube')) return ['youtube'];
  if (d.includes('social') || d.includes('growth')) return ['social'];
  if (d.includes('ads') || d.includes('performance')) return ['ads'];
  return [];
}

/* ---------- Wizard (re-mounted each time the pop-up opens, so it always starts fresh) ---------- */

function Wizard({ onClose, preselected }: { onClose: () => void; preselected?: string }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [needs, setNeeds] = useState<string[]>(() => matchPreselected(preselected));
  const [business, setBusiness] = useState('');
  const [start, setStart] = useState(START_OPTIONS[1]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[4]);
  const [details, setDetails] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleNeed = (id: string) => {
    setError('');
    setNeeds((prev) => (prev.includes(id) ? prev.filter((n) => n !== id) : [...prev, id]));
  };

  const needTitles = NEEDS.filter((n) => needs.includes(n.id)).map((n) => n.title);

  const brief = [
    `Hi Frameless Hub! I'd like to start a project.`,
    ``,
    `Name: ${name.trim() || '-'}`,
    `Phone / WhatsApp: ${phone.trim() || '-'}`,
    `Business: ${business.trim() || '-'}`,
    `I need: ${needTitles.join(', ') || '-'}`,
    `When: ${start}`,
    `Budget: ${budget}`,
    details.trim() ? `About the project: ${details.trim()}` : '',
  ]
    .filter((l, i, arr) => !(l === '' && arr[i - 1] === ''))
    .join('\n')
    .trim();

  const next = () => {
    if (step === 1 && needs.length === 0) {
      setError('Pick at least one option, or choose “Not sure yet”.');
      return;
    }
    if (step === 2 && business.trim().length < 2) {
      setError('Enter your business or brand name.');
      return;
    }
    setError('');
    setStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s));
  };

  const back = () => {
    setError('');
    setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s));
  };

  const readyToSend = () => {
    if (name.trim().length < 2) {
      setError('Enter your name.');
      return false;
    }
    if (!/^\+?[0-9][0-9\s-]{8,15}$/.test(phone.trim())) {
      setError('Enter a valid phone or WhatsApp number.');
      return false;
    }
    setError('');
    return true;
  };

  const sendWhatsApp = () => {
    if (!readyToSend()) return;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(brief)}`, '_blank', 'noopener,noreferrer');
  };

  const sendEmail = () => {
    if (!readyToSend()) return;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `New project: ${business.trim() || name.trim()}`
    )}&body=${encodeURIComponent(brief)}`;
  };

  const copyBrief = () => {
    navigator.clipboard
      ?.writeText(brief)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => setCopied(false));
  };

  const STEPS = ['What you need', 'About your project', 'Send it to us'];

  const chip = (active: boolean) =>
    `px-4 py-2.5 rounded-full text-sm border transition-colors ${
      active ? 'bg-[#0047ff] border-[#0047ff] text-white' : 'bg-white/[0.04] border-white/10 text-white/80 hover:border-white/30'
    }`;

  const input =
    'w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none focus:border-[#0047ff] focus:ring-2 focus:ring-[#0047ff]/30';

  return (
    <div
      className="relative z-10 w-full max-w-2xl bg-[#090a0f] border border-white/10 text-[#F4F4F5] rounded-3xl shadow-[0_0_80px_rgba(0,0,0,0.9)] overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Start a project"
    >
      {/* Header */}
      <div className="px-6 sm:px-8 pt-6 pb-5 border-b border-white/[0.08]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-white/50">Start a project · takes about a minute</p>
            <p role="heading" aria-level={2} className="font-heading font-bold text-xl sm:text-2xl text-white mt-1 leading-tight">
              Step {step} of 3: {STEPS[step - 1]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] text-white/70 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step tracker */}
        <ol className="grid grid-cols-3 gap-2 mt-5">
          {STEPS.map((label, i) => {
            const n = i + 1;
            const done = n < step;
            const active = n === step;
            return (
              <li key={label} className="flex flex-col gap-2">
                <span className={`h-1 rounded-full ${n <= step ? 'bg-[#0047ff]' : 'bg-white/10'}`} />
                <span className={`flex items-center gap-1.5 text-[11px] sm:text-xs ${active ? 'text-white' : 'text-white/45'}`}>
                  <span
                    className={`w-4 h-4 rounded-full grid place-items-center text-[10px] ${
                      done ? 'bg-[#0047ff] text-white' : active ? 'border border-[#0047ff] text-white' : 'border border-white/20'
                    }`}
                  >
                    {done ? <Check className="w-2.5 h-2.5" /> : n}
                  </span>
                  {label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Body */}
      <div className="p-6 sm:p-8 max-h-[62vh] overflow-y-auto">
        {step === 1 && (
          <div>
            <p className="text-white/70 text-sm mb-5">Choose everything you need. You can pick more than one.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {NEEDS.map((n) => {
                const active = needs.includes(n.id);
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => toggleNeed(n.id)}
                    aria-pressed={active}
                    className={`text-left p-4 rounded-2xl border transition-colors flex gap-3 ${
                      active ? 'bg-[#0047ff]/15 border-[#0047ff]' : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md flex-shrink-0 grid place-items-center border ${
                        active ? 'bg-[#0047ff] border-[#0047ff]' : 'border-white/25'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 text-white" />}
                    </span>
                    <span>
                      <span className="block font-semibold text-white">{n.title}</span>
                      <span className="block text-sm text-white/55 mt-0.5">{n.desc}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <label className="block">
              <span className="block text-sm font-semibold text-white mb-2">Business or brand name</span>
              <input className={input} value={business} onChange={(e) => { setBusiness(e.target.value); setError(''); }} placeholder="ORA Kitchen" />
            </label>
            <div>
              <span className="block text-sm font-semibold text-white mb-2">When would you like to start?</span>
              <div className="flex flex-wrap gap-2">
                {START_OPTIONS.map((o) => (
                  <button key={o} type="button" className={chip(start === o)} onClick={() => setStart(o)} aria-pressed={start === o}>
                    {o}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="block text-sm font-semibold text-white mb-1">Rough budget</span>
              <span className="block text-xs text-white/45 mb-2">Just a guide. It helps us suggest the right plan.</span>
              <div className="flex flex-wrap gap-2">
                {BUDGET_OPTIONS.map((o) => (
                  <button key={o} type="button" className={chip(budget === o)} onClick={() => setBudget(o)} aria-pressed={budget === o}>
                    {o}
                  </button>
                ))}
              </div>
            </div>
            <label className="block">
              <span className="block text-sm font-semibold text-white mb-2">
                Anything else? <span className="font-normal text-white/45">(optional)</span>
              </span>
              <textarea className={`${input} min-h-[90px] resize-y`} value={details} onChange={(e) => setDetails(e.target.value)} placeholder="We’re launching a new menu and need reels for Instagram." />
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="block text-sm font-semibold text-white mb-2">Your name</span>
                <input className={input} value={name} onChange={(e) => { setName(e.target.value); setError(''); }} placeholder="Your name" autoComplete="name" />
              </label>
              <label className="block">
                <span className="block text-sm font-semibold text-white mb-2">Phone / WhatsApp</span>
                <input className={input} value={phone} onChange={(e) => { setPhone(e.target.value); setError(''); }} placeholder="+91 98765 43210" inputMode="tel" autoComplete="tel" />
              </label>
            </div>

            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/50">Your message (we’ll send this)</span>
                <button type="button" onClick={copyBrief} className="inline-flex items-center gap-1.5 text-xs text-white/70 hover:text-white">
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="whitespace-pre-wrap text-sm text-white/80 font-sans leading-relaxed">{brief}</pre>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button type="button" onClick={sendWhatsApp} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25d366] text-[#04210f] font-semibold py-3.5 hover:brightness-110 transition">
                <MessageCircle className="w-4 h-4" /> Send on WhatsApp
              </button>
              <button type="button" onClick={sendEmail} className="inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.06] border border-white/15 text-white font-semibold py-3.5 hover:bg-white/[0.1] transition">
                <Mail className="w-4 h-4" /> Send by email
              </button>
            </div>
            <p className="text-xs text-white/45 text-center">We reply within 24–48 hours.</p>
          </div>
        )}

        {error && (
          <p className="mt-5 text-sm text-[#ff6b6b]" role="alert">
            {error}
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 sm:px-8 py-4 border-t border-white/[0.08] flex items-center justify-between">
        {step > 1 ? (
          <button type="button" onClick={back} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        ) : (
          <span />
        )}
        {step < 3 && (
          <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-full bg-[#0047ff] text-white text-sm font-semibold px-6 py-3 hover:brightness-110 transition shadow-[0_0_24px_rgba(0,71,255,0.45)]">
            Next <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export default function ProjectScopingModal() {
  const { isOpen, closeScopingModal, preselectedDiscipline } = useScopingModal();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeScopingModal();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, closeScopingModal]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 overflow-y-auto" data-lenis-prevent>
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={closeScopingModal} aria-hidden="true" />
      <Wizard onClose={closeScopingModal} preselected={preselectedDiscipline} />
    </div>
  );
}
