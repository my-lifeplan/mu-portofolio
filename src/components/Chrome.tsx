import { AnimatePresence, motion } from 'framer-motion';
import { Download, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { assets, languages, profile, type Lang, type Lens, type UIKeys } from '../data/portfolioData';
import { useApp } from '../context';
import { EASE } from './shared';

/* ---------- Preloader (0.9s) ---------- */
export function Preloader({ onDone }: { onDone: () => void }) {
  const { t } = useApp();
  const [pct, setPct] = useState(0);
  const [show, setShow] = useState(true);
  useEffect(() => {
    const start = performance.now(); let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 900);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick); else setTimeout(() => setShow(false), 120);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <AnimatePresence onExitComplete={onDone}>
      {show && (
        <motion.div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#12100E] text-[#EAE5DC]"
          exit={{ y: '-100%', transition: { duration: 0.7, ease: EASE } }}>
          <div className="font-serif text-7xl font-semibold tabular-nums">{pct}%</div>
          <div className="mt-8 h-px w-56 overflow-hidden bg-white/15"><div className="h-full bg-[#8C2D38]" style={{ width: `${pct}%` }} /></div>
          <p className="mt-5 text-[10px] uppercase tracking-[0.3em] text-white/50">{t.loading}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const links: [string, keyof UIKeys][] = [
  ['overview', 'nav_overview'], ['deal', 'nav_deal'], ['credentials', 'nav_credentials'], ['leadership', 'nav_leadership'], ['competencies', 'nav_competencies'],
];

/* ---------- Floating glass pill navbar ---------- */
export function Navbar({ lang, setLang, dark, toggleDark }: { lang: Lang; setLang: (l: Lang) => void; dark: boolean; toggleDark: () => void }) {
  const { t, lens, setLens } = useApp();
  const [active, setActive] = useState('overview');
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' });
    links.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const f = (e: MouseEvent) => { if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false); };
    document.addEventListener('mousedown', f); return () => document.removeEventListener('mousedown', f);
  }, []);

  const onHero = active === 'overview';
  /* Saat di atas Hero Burgundy, gunakan kaca gelap transparan agar tidak pudar di Light Mode */
  const pillStyle = onHero
    ? 'bg-black/25 backdrop-blur-md border border-white/25 text-white shadow-lg'
    : 'glass text-fg';

  const btn = `grid h-9 w-9 place-items-center rounded-full transition ${onHero ? 'hover:bg-white/15' : 'hover:bg-fg/10'}`;
  const mobileLenses: [Lens, string][] = [
    ['assurance', 'Assurance'],
    ['advisory', 'Advisory'],
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex items-center justify-between gap-1.5 px-3.5 sm:px-8">
        {/* Kiri: Tombol Menu & Logo MU */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button className={`${pillStyle} grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-full transition-colors`} onClick={() => setOpen(true)} aria-label={t.menu}>
            <span className="flex flex-col gap-[5px]">
              <i className={`block h-px w-4 sm:w-5 ${onHero ? 'bg-white' : 'bg-fg'}`} />
              <i className={`block h-px w-4 sm:w-5 ${onHero ? 'bg-white' : 'bg-fg'}`} />
            </span>
          </button>
          <a href="#overview" aria-label="Home" className={`${pillStyle} grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-full transition-colors`}>
            <span className={`${onHero ? 'text-white/90' : 'emboss'} font-serif text-base sm:text-lg font-semibold tracking-wider`}>{profile.initials}</span>
          </a>
        </div>

        {/* Tengah (Phone Mode): View As Pill tepat di antara MU dan EN */}
        <div className={`${pillStyle} flex items-center rounded-full p-1 text-[10.5px] md:hidden`} role="group" aria-label={t.view_as}>
          {mobileLenses.map(([k, shortLabel]) => (
            <button
              key={k}
              onClick={() => setLens(k)}
              aria-pressed={lens === k}
              className="relative rounded-full px-2.5 py-1.5 font-semibold leading-none"
            >
              {lens === k && (
                <motion.span
                  layoutId="mobile-lens-pill"
                  className="absolute inset-0 rounded-full bg-accent2 shadow-sm transition-colors duration-300"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className={`relative ${lens === k ? 'text-white' : onHero ? 'text-white/75' : 'text-fg/75'}`}>
                {shortLabel}
              </span>
            </button>
          ))}
        </div>

        {/* Tengah (Desktop): Navigasi Utama */}
        <nav className={`${pillStyle} hidden items-center gap-1 rounded-full p-1 md:flex transition-colors`} aria-label="Primary">
          {links.map(([id, key]) => (
            <a key={id} href={`#${id}`} className="relative rounded-full px-4 py-2 text-[13px] font-medium">
              {active === id && <motion.span layoutId="nav-active" className={`absolute inset-0 rounded-full ${onHero ? 'bg-white/20' : 'bg-accent/15'}`} />}
              <span className={`relative ${active === id ? (onHero ? 'text-white font-semibold' : 'text-accent') : (onHero ? 'text-white/75 hover:text-white' : 'text-fg/70')}`}>{t[key]}</span>
            </a>
          ))}
        </nav>

        {/* Kanan: Bahasa & Tema (Bulan saat Dark Mode, Matahari saat Light Mode) */}
        <div className={`${pillStyle} flex shrink-0 items-center gap-0.5 sm:gap-1 rounded-full p-1 transition-colors`}>
          <div className="relative" ref={langRef}>
            <button className={`${btn} w-auto px-2.5 sm:px-3 text-[11px] sm:text-[12px] font-semibold uppercase tracking-wider`} onClick={() => setLangOpen((o) => !o)} aria-label="Language" aria-expanded={langOpen}>{lang}</button>
            <AnimatePresence>
              {langOpen && (
                <motion.ul initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="glass absolute right-0 mt-3 w-44 overflow-hidden rounded-xl py-1 text-sm text-fg">
                  {languages.map((l) => (
                    <li key={l.code}><button onClick={() => { setLang(l.code); setLangOpen(false); }} className={`w-full px-4 py-2 text-left hover:bg-fg/10 ${l.code === lang ? 'font-semibold text-accent' : ''}`}>{l.label}</button></li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
          <button className={btn} onClick={toggleDark} aria-label="Toggle theme">
            {dark ? <Moon size={15} /> : <Sun size={15} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-[70] bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside className="glass fixed bottom-3 left-3 top-3 z-[80] flex w-[min(86vw,340px)] flex-col rounded-2xl p-6"
              initial={{ x: '-110%' }} animate={{ x: 0 }} exit={{ x: '-110%' }} transition={{ duration: 0.5, ease: EASE }}>
              <div className="mb-8 flex items-center justify-between"><span className="font-serif text-2xl">{t.menu}</span>
                <button onClick={() => setOpen(false)} aria-label={t.close} className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-fg/10"><X size={18} /></button></div>
              <ul className="space-y-1">
                {links.map(([id, key]) => (
                  <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className="block border-b border-fg/10 py-3 font-serif text-2xl">{t[key]}</a></li>
                ))}
              </ul>
              <a href={assets.cv} download className="mt-auto flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white"><Download size={16} />{t.download_cv}</a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
