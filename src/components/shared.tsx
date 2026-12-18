import { animate, useInView, type Variants } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.14 } } };
export const rise: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.75, ease: EASE } },
};

export function Counter({ to, decimals = 0, suffix = '' }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 0.8, ease: 'easeOut', onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref} className="tabular-nums">{v.toFixed(decimals)}{suffix}</span>;
}

export function SectionHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <div id={id} className="mb-10 scroll-mt-28 flex items-end gap-6">
      <h2 className="font-serif text-4xl font-semibold leading-none sm:text-5xl">{children}</h2>
      <span className="mb-2 hidden h-px flex-1 bg-fg/15 sm:block" />
    </div>
  );
}

/** Mouse-tracking spotlight border-card */
export function SpotCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`spot hairline relative rounded-sm ${className}`}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >{children}</div>
  );
}

export function useIsNarrow() {
  const [n, setN] = useState(typeof window !== 'undefined' && window.innerWidth < 640);
  useEffect(() => { const f = () => setN(window.innerWidth < 640); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
  return n;
}
