'use client';

import { Gift } from 'lucide-react';
import { FESTIVE } from '@/data/festive';
import { useScopingModal } from '@/context/ScopingModalContext';

/** Slim announcement strip rendered at the very top of the fixed header. */
export default function OfferBar({ hidden }: { hidden: boolean }) {
  const { openScopingModal } = useScopingModal();
  if (!FESTIVE.enabled) return null;

  const scrollToOffer = () => {
    const el = document.getElementById('festive-offer');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    else openScopingModal();
  };

  return (
    <div className={`fx-offer-bar ${hidden ? 'is-hidden' : ''}`} aria-hidden={hidden}>
      <div className="editorial-container flex items-center justify-center gap-2 sm:gap-3 h-full">
        <Gift className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
        <span className="truncate">
          <strong className="font-bold">{FESTIVE.offer.barText}</strong>
          <span className="hidden md:inline opacity-80"> · {FESTIVE.offer.endsLabel}</span>
        </span>
        <button type="button" onClick={scrollToOffer} tabIndex={hidden ? -1 : 0} className="fx-offer-bar-btn">
          Claim now
        </button>
      </div>
    </div>
  );
}
