'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { FESTIVE, FORMSPREE_ENDPOINT, whatsappLink } from '@/data/festive';

type Status = 'idle' | 'loading' | 'success' | 'error';

const PHONE_RE = /^\+?[0-9][0-9\s-]{8,15}$/;

/** Two-field quick lead capture for the festive offer (posts to Formspree). */
export default function OfferLeadForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [status, setStatus] = useState<Status>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = 'Enter your name';
    if (!PHONE_RE.test(phone.trim())) next.phone = 'Enter a valid WhatsApp number';
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus('loading');
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          contact: phone.trim(),
          service: 'Festive offer',
          message: `Festive offer claim — ${FESTIVE.offer.title} ${FESTIVE.offer.highlight} (${FESTIVE.offer.detail})`,
          _subject: 'New festive offer lead — Frameless Hub website',
        }),
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="fx-lead-success" role="status">
        <CheckCircle2 className="w-5 h-5 text-[#3ddc97] flex-shrink-0" aria-hidden="true" />
        <div>
          <p className="font-semibold">Offer reserved, {name.split(' ')[0]}.</p>
          <p className="text-sm text-[var(--color-muted)]">We&apos;ll message you on WhatsApp shortly.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <label className="block">
          <span className="sr-only">Your name</span>
          <input
            className={`fx-input ${errors.name ? 'has-error' : ''}`}
            placeholder="Your name"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            aria-invalid={!!errors.name}
          />
          {errors.name && <span className="fx-input-error">{errors.name}</span>}
        </label>
        <label className="block">
          <span className="sr-only">WhatsApp number</span>
          <input
            className={`fx-input ${errors.phone ? 'has-error' : ''}`}
            placeholder="WhatsApp number"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
            }}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && <span className="fx-input-error">{errors.phone}</span>}
        </label>
      </div>
      <button type="submit" className="fx-claim-btn" disabled={status === 'loading'}>
        {status === 'loading' ? (
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
        ) : (
          <>
            Claim the offer <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </>
        )}
      </button>
      {status === 'error' && (
        <p className="fx-input-error" role="alert">
          Couldn&apos;t send that. Try again, or message us on WhatsApp.
        </p>
      )}
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="fx-wa-link">
        <MessageCircle className="w-4 h-4" aria-hidden="true" /> Or claim it on WhatsApp
      </a>
    </form>
  );
}
