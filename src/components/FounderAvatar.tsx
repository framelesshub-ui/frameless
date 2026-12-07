import { FOUNDER } from '@/data/team';

/** Founder photo with an initials fallback until a photo is added in src/data/team.ts. */
export default function FounderAvatar({ size = 56, className = '' }: { size?: number; className?: string }) {
  const style = { width: size, height: size };
  if (FOUNDER.photo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={FOUNDER.photo}
        alt={`${FOUNDER.name}, ${FOUNDER.title}`}
        width={size}
        height={size}
        style={style}
        className={`rounded-full object-cover border-2 border-[#0047ff] shadow-[0_0_30px_rgba(0,71,255,0.35)] ${className}`}
      />
    );
  }
  return (
    <div
      style={style}
      className={`rounded-full bg-white/10 border border-white/20 flex items-center justify-center font-bold text-white font-mono ${className}`}
      aria-label={FOUNDER.name}
    >
      <span style={{ fontSize: size * 0.32 }}>{FOUNDER.initials}</span>
    </div>
  );
}
