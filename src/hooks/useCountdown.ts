import { useSyncExternalStore } from 'react';

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 1000);
  return () => window.clearInterval(id);
}

const getSnapshot = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => null;

export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  done: boolean;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Live countdown to `target`. Returns null during SSR / first hydration pass so
 * server and client markup always match.
 */
export function useCountdown(target: string): CountdownParts | null {
  const nowSec = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (nowSec === null) return null;

  const diff = Math.max(0, Math.floor(new Date(target).getTime() / 1000) - nowSec);
  return {
    days: pad(Math.floor(diff / 86400)),
    hours: pad(Math.floor((diff % 86400) / 3600)),
    minutes: pad(Math.floor((diff % 3600) / 60)),
    seconds: pad(diff % 60),
    done: diff === 0,
  };
}
