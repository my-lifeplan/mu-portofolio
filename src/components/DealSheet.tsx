import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { type Project, type Track } from '../data/portfolioData';
import { localizedProjects } from '../data/localize';
import { useApp } from '../context';
import { EASE, SectionHeading } from './shared';

function Tombstone({ p }: { p: Project }) {
  const { t } = useApp();
  const cells: [string, string][] = [[t.sector, p.meta.sector], [t.engagement, p.meta.engagement], [t.methodology, p.meta.methodology], [t.jurisdiction, p.meta.jurisdiction]];
  return (
    <dl className="grid grid-cols-2 divide-fg/15 border-y border-fg/15 text-[11px] sm:grid-cols-4 sm:divide-x">
      {cells.map(([k, v]) => (
        <div key={k} className="px-3 py-2.5 first:pl-0"><dt className="text-[9px] font-semibold uppercase tracking-[0.2em] text-accent2">{k}</dt><dd className="mt-0.5 leading-snug text-fg/80">{v}</dd></div>
      ))}
    </dl>
  );
}

function TearSheet({ p, onClose }: { p: Project; onClose: () => void }) {
  const { t } = useApp();
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto bg-black/60 p-3 sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.article role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-3xl rounded-sm bg-bg p-6 shadow-2xl sm:p-10 hairline"
        initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1, transition: { duration: 0.5, ease: EASE } }} exit={{ y: 30, opacity: 0 }}>
        <button onClick={onClose} aria-label={t.close} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full hover:bg-fg/10"><X size={18} /></button>
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent">{p.period ?? t.brief}</p>
        <h3 className="mt-2 pr-8 font-serif text-3xl font-semibold leading-tight sm:text-4xl">{p.title}</h3>
        <div className="mt-5"><Tombstone p={p} /></div>
        <div className="mt-6 flex items-baseline gap-4 border-b border-fg/15 pb-5">
          <span className="font-serif text-5xl font-semibold text-accent">{p.headline.value}</span>
          <span className="max-w-xs text-xs text-fg/65">{p.headline.label}</span>
        </div>
        <h4 className="mt-6 text-[10px] font-semibold uppercase tracking-[0.24em] text-accent2">{t.key_metrics}</h4>
        <table className="mt-2 w-full text-left text-[13px] tabular-nums">
          <tbody>
            {p.metrics.map((m) => (
              <tr key={m.label} className="border-b border-fg/10 align-top">
                <td className="py-2.5 pr-4 text-fg/75">{m.label}{m.note && <span className="mt-0.5 block text-[11px] text-fg/50">{m.note}</span>}</td>
                <td className="whitespace-nowrap py-2.5 text-right font-semibold">{m.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-7 grid gap-7 sm:grid-cols-2">
          <div><h4 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent2">{t.methodology}</h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[13px] text-fg/75">{p.methodology.map((m) => <li key={m}>{m}</li>)}</ul></div>
          <div><h4 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-accent2">{t.takeaways}</h4>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[13px] text-fg/75">{p.takeaways.map((m) => <li key={m}>{m}</li>)}</ul></div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function DealSheet() {
  const { t, lens, lang } = useApp();
  const all = useMemo(() => localizedProjects(lang), [lang]);
  const [filter, setFilter] = useState<'all' | Track>('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const tabs: ['all' | Track, string][] = [['all', t.f_all], ['audit', t.f_audit], ['advisory', t.f_advisory], ['asset', t.f_asset]];
  const list = useMemo(() => all.filter((p) => filter === 'all' || p.track === filter).sort((a, b) => b.lensWeight[lens] - a.lensWeight[lens]), [all, filter, lens]);
  const open = all.find((p) => p.id === openId);

  return (
    <section id="deal" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-10">
      <SectionHeading>{t.deal_title}</SectionHeading>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist">
        {tabs.map(([k, label]) => (
          <button key={k} role="tab" aria-selected={filter === k} onClick={() => setFilter(k)}
            className={`rounded-full border px-4 py-1.5 text-[12px] font-semibold transition ${filter === k ? 'border-accent bg-accent text-white' : 'border-fg/20 text-fg/70 hover:border-fg/50'}`}>{label}</button>
        ))}
      </div>
      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.button layout key={p.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.45, ease: EASE }}
              onClick={() => setOpenId(p.id)} className="group hairline flex flex-col rounded-sm bg-bg/40 p-6 text-left transition hover:border-accent/60 hover:bg-fg/[0.03]">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-2xl font-semibold leading-tight">{p.title}</h3>
                <ArrowUpRight size={18} className="mt-1 shrink-0 text-fg/40 transition group-hover:text-accent" />
              </div>
              <div className="my-4"><Tombstone p={p} /></div>
              <p className="text-[13px] leading-relaxed text-fg/70">{p.summary}</p>
              <div className="mt-auto flex items-end justify-between pt-5">
                <div><span className="font-serif text-3xl font-semibold text-accent">{p.headline.value}</span><span className="ml-2 text-[11px] text-fg/55">{p.headline.label}</span></div>
              </div>
              <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent2">{t.open_sheet} →</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>{open && <TearSheet p={open} onClose={() => setOpenId(null)} />}</AnimatePresence>
    </section>
  );
}
