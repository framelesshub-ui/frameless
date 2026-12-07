/**
 * Festive season campaign (Christmas + New Year 2027).
 *
 * Flip `enabled` to false after the season to switch off the snow, the offer
 * bar and the festive hero in one place — the rest of the site is unaffected.
 *
 * NOTE: the offer copy below is a placeholder until the final offer is confirmed.
 */
export interface FestiveOffer {
  eyebrow: string;
  title: string;
  highlight: string;
  detail: string;
  /** Short line used in the top announcement bar. */
  barText: string;
  /** ISO timestamp (with offset) when the offer ends. */
  endsAt: string;
  endsLabel: string;
  /** Optional scarcity line; leave null unless the number is real. */
  slotsLeft: number | null;
  slotsTotal: number | null;
}

export const FESTIVE = {
  enabled: true,
  snow: true,
  offer: {
    eyebrow: 'Festive launch offer',
    title: 'First reel',
    highlight: 'free.',
    detail: 'With any 3-month social media management plan booked this season.',
    barText: 'Festive offer live: first reel free with any 3-month plan',
    endsAt: '2026-12-31T23:59:59+05:30',
    endsLabel: 'Ends 31 Dec',
    slotsLeft: null,
    slotsTotal: null,
  } satisfies FestiveOffer,
  whatsappNumber: '918248628371',
  whatsappMessage: "Hi Frameless Hub! I'd like to claim the festive offer.",
} as const;

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqenkryn';

export function whatsappLink(message: string = FESTIVE.whatsappMessage): string {
  return `https://wa.me/${FESTIVE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
