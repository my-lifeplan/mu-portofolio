import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImageIcon, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { certificates, profile, type Certificate, type Role, type RolePhoto } from '../data/portfolioData';
import { localizedCompetencies, localizedEducation, localizedLeadership } from '../data/localize';
import type { EduText } from '../data/translations/types';
import { useApp } from '../context';
import { Counter, EASE, SectionHeading, SpotCard, useIsNarrow } from './shared';

/* ---------- Executive metrics ---------- */
export function Metrics() {
  const { t } = useApp();
  const items = [
    { v: 3.59, d: 2, s: '/4.00', l: t.m_gpa }, { v: 6, d: 0, s: '', l: t.m_cases },
    { v: 10, d: 0, s: '+', l: t.m_frameworks }, { v: 2, d: 0, s: '', l: t.m_languages },
  ];
  return (
    <section id="metrics" className="mx-auto max-w-6xl px-5 sm:px-10">
      <div className="grid grid-cols-2 divide-x divide-y border-y border-fg/15 divide-fg/15 md:grid-cols-4 md:divide-y-0">
        {items.map((i) => (
          <div key={i.l} className="px-3.5 py-6 sm:px-5 sm:py-8">
            <div className="font-serif text-[28px] font-semibold tracking-tight sm:text-4xl md:text-5xl">
              <Counter to={i.v} decimals={i.d} suffix={i.s} />
            </div>
            <div className="mt-2 text-[10px] uppercase tracking-[0.16em] text-fg/55 sm:text-[11px] sm:tracking-[0.18em]">
              {i.l}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Education ---------- */
type EduD = EduText & { school: string; period: string; focus: string; thesis: string };
function Edu({ title, d, gpa, ongoing }: { title: string; d: EduD; gpa: string; ongoing?: boolean }) {
  const { t } = useApp();
  return (
    <SpotCard className="p-7">
      <div className="flex items-start justify-between gap-4">
        <div><h3 className="font-serif text-2xl font-semibold leading-tight">{title}</h3><p className="mt-1 text-sm text-fg/65">{d.school}</p></div>
        <div className="text-right"><div className="font-serif text-3xl font-semibold tabular-nums text-accent">{gpa}</div><div className="text-[10px] uppercase tracking-widest text-fg/50">/ 4.00</div></div>
      </div>
      <p className="mt-3 text-xs tabular-nums text-fg/55">{ongoing ? `${d.period.split(' – ')[0]} – ${t.present}` : d.period}</p>
      <p className="mt-4 text-[13px] text-fg/75">{d.focus}</p>
      <p className="mt-2 text-[13px] text-fg/60">{d.thesis}</p>
    </SpotCard>
  );
}
export function Education() {
  const { t, lang } = useApp();
  const e = localizedEducation(lang);
  return (
    <section id="credentials" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-24 sm:px-10">
      <SectionHeading>{t.edu_title}</SectionHeading>
      <div className="grid gap-5 md:grid-cols-2">
        <Edu title={t.edu_master} d={e.master} gpa={profile.gpaMaster} ongoing />
        <Edu title={t.edu_bachelor} d={e.bachelor} gpa={profile.gpaBachelor} />
      </div>
      <p className="mt-4 text-xs italic text-fg/50">{t.edu_note}</p>
    </section>
  );
}

/* ---------- 3D coverflow certificates ---------- */
function CertFace({ c }: { c: Certificate }) {
  const [bad, setBad] = useState(false);
  if (!bad) return <img src={c.image} alt={`${c.title} — ${c.issuer}`} onError={() => setBad(true)} className="h-full w-full object-cover" draggable={false} />;
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 border-[10px] border-double border-[#b9a98a] bg-[#faf6ec] p-5 text-center text-[#2b2620]">
      <p className="text-[9px] uppercase tracking-[0.3em] text-[#8c2d38]">Certificate of Completion</p>
      <p className="font-serif text-2xl font-semibold leading-tight">{c.title}</p>
      <p className="text-xs">{c.issuer}</p>{c.date && <p className="text-[11px] opacity-60">{c.date}</p>}
      <p className="mt-2 flex items-center gap-1 text-[9px] opacity-45"><ImageIcon size={10} />placeholder · add {c.image}</p>
    </div>
  );
}
export function Certificates() {
  const { t } = useApp();
  const narrow = useIsNarrow();
  const [i, setI] = useState(0);
  const [zoom, setZoom] = useState<Certificate | null>(null);
  const n = certificates.length;
  const go = (d: number) => setI((x) => Math.min(n - 1, Math.max(0, x + d)));
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (zoom) { if (e.key === 'Escape') setZoom(null); return; } if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  });
  const arrow = 'glass grid h-11 w-11 shrink-0 place-items-center rounded-full disabled:opacity-30';
  const current = certificates[i];

  return (
    <section className="mx-auto max-w-6xl overflow-hidden px-5 py-24 sm:px-10">
      <SectionHeading>{t.certs_title}</SectionHeading>
      <div className="relative mx-auto h-[300px] sm:h-[360px] [perspective:1400px]">
        {certificates.map((c, idx) => {
          const o = idx - i, a = Math.abs(o);
          return (
            <motion.button key={c.id} onClick={() => (o === 0 ? setZoom(c) : setI(idx))} aria-label={`${c.title} — ${t.zoom}`}
              className="absolute left-1/2 top-1/2 aspect-[1.414] w-[min(78vw,440px)] overflow-hidden rounded-md shadow-2xl hairline"
              style={{ zIndex: 10 - a, marginLeft: 'calc(min(78vw,440px) / -2)', marginTop: narrow ? -105 : -150 }}
              animate={{ x: o * (narrow ? 90 : 230), rotateY: o === 0 ? 0 : o > 0 ? -42 : 42, scale: 1 - Math.min(a, 3) * 0.14, opacity: a > 2 ? 0 : 1 - a * 0.25 }}
              transition={{ duration: 0.6, ease: EASE }}><CertFace c={c} /></motion.button>
          );
        })}
      </div>
      <div className="mt-6 flex items-center justify-center gap-5">
        <button className={arrow} onClick={() => go(-1)} disabled={i === 0} aria-label="Previous"><ChevronLeft size={18} /></button>
        <div className="min-w-[220px] text-center">
          <p className="font-serif text-2xl tabular-nums">{String(i + 1).padStart(2, '0')} <span className="text-fg/40">/ {String(n).padStart(2, '0')}</span></p>
          <p className="mt-1 font-serif text-xl font-semibold leading-tight">{current.title}</p>
          <p className="text-[11px] text-fg/55">{current.issuer}{current.date ? ` · ${current.date}` : ''}</p>
          {current.verifyUrl && (
            <a
              href={current.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1 rounded-full border border-accent2/45 bg-accent2/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-wider text-accent2 transition hover:bg-accent2 hover:text-white"
            >
              Verify Credential ↗
            </a>
          )}
        </div>
        <button className={arrow} onClick={() => go(1)} disabled={i === n - 1} aria-label="Next"><ChevronRight size={18} /></button>
      </div>
      <AnimatePresence>
        {zoom && (
          <motion.div className="fixed inset-0 z-[90] flex flex-col items-center justify-center gap-4 bg-black/80 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(null)}>
            <button className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white" aria-label={t.close}><X size={20} /></button>
            <motion.div initial={{ scale: 0.92 }} animate={{ scale: 1 }} className="aspect-[1.414] w-[min(94vw,900px)] overflow-hidden rounded-md" onClick={(e) => e.stopPropagation()}><CertFace c={zoom} /></motion.div>
            {zoom.verifyUrl && (
              <a
                href={zoom.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur transition hover:bg-white/20"
              >
                Verify on Credly ↗
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ---------- Leadership accordion ---------- */
function PhotoSwitcher({ photos }: { photos: RolePhoto[] }) {
  const { t } = useApp();
  const [k, setK] = useState(0);
  const [bad, setBad] = useState<Record<string, boolean>>({});
  const items = photos.map((p) => (typeof p === 'string' ? { src: p, caption: undefined } : p));
  const { src, caption } = items[k];
  return (
    <div className="mt-4 max-w-sm">
      <div className="hairline aspect-video overflow-hidden rounded-sm bg-fg/5">
        {bad[src] ? <div className="grid h-full place-items-center text-[11px] text-fg/45"><span className="flex items-center gap-1"><ImageIcon size={12} />add {src}</span></div>
          : <img src={src} alt={caption ?? ''} onError={() => setBad((b) => ({ ...b, [src]: true }))} className="h-full w-full object-cover" />}
      </div>
      {caption && <p className="mt-2 text-[11px] italic text-fg/55">{caption}</p>}
      {items.length > 1 && (
        <button onClick={() => setK((k + 1) % items.length)} className="mt-2 text-[11px] font-semibold uppercase tracking-widest text-accent2 tabular-nums">
          {k + 1}/{items.length} • {t.next_photo}
        </button>
      )}
    </div>
  );
}
function RoleRow({ r, open, toggle }: { r: Role; open: boolean; toggle: () => void }) {
  return (
    <div className="border-b border-fg/15">
      <button onClick={toggle} aria-expanded={open} className="flex w-full items-center gap-4 py-5 text-left">
        <span className="hidden w-36 shrink-0 text-xs tabular-nums text-fg/50 sm:block">{r.period}</span>
        <span className="flex-1"><span className="block font-serif text-2xl font-semibold leading-tight">{r.role}</span><span className="block text-[13px] text-fg/60">{r.org}</span></span>
        <span className="hidden rounded-full border border-accent2/50 px-3 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-accent2 sm:block">{r.tag}</span>
        <Plus size={18} className={`shrink-0 transition ${open ? 'rotate-45' : ''}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }} className="overflow-hidden">
            <div className="pb-6 sm:pl-40">
              <p className="mb-2 text-xs tabular-nums text-fg/50 sm:hidden">{r.period}</p>
              <ul className="list-disc space-y-1.5 pl-4 text-[13px] text-fg/75">{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              {r.photos && r.photos.length > 0 && <PhotoSwitcher photos={r.photos} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
export function Leadership() {
  const { t, lang } = useApp();
  const roles = localizedLeadership(lang);
  const [open, setOpen] = useState<string | null>('kkn');
  return (
    <section id="leadership" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-10">
      <SectionHeading>{t.lead_title}</SectionHeading>
      <div className="border-t border-fg/15">{roles.map((r) => <RoleRow key={r.id} r={r} open={open === r.id} toggle={() => setOpen(open === r.id ? null : r.id)} />)}</div>
    </section>
  );
}

/* ---------- Competencies ---------- */
export function Competencies() {
  const { t, lang } = useApp();
  return (
    <section id="competencies" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-28 sm:px-10">
      <SectionHeading>{t.comp_title}</SectionHeading>
      <div className="grid gap-5 md:grid-cols-3">
        {localizedCompetencies(lang).map((c, k) => (
          <SpotCard key={c.title} className="p-7">
            <span className="font-serif text-4xl text-accent/60 tabular-nums">0{k + 1}</span>
            <h3 className="mt-3 font-serif text-2xl font-semibold leading-tight">{c.title}</h3>
            <ul className="mt-4 space-y-2 text-[13px] text-fg/70">{c.items.map((i) => <li key={i} className="flex gap-2"><span className="text-accent2">—</span>{i}</li>)}</ul>
          </SpotCard>
        ))}
      </div>
    </section>
  );
}
