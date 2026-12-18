import { motion, useDragControls, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check, Copy, MapPin } from 'lucide-react';
import { useEffect, useState, type PointerEvent as RPointerEvent } from 'react';
import { assets, contact, profile } from '../data/portfolioData';
import { useApp } from '../context';
import { InstagramLogo, LinkedInLogo } from './Icons';

const face: React.CSSProperties = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' };

export default function CredentialCard() {
  const { t } = useApp();
  const [flipped, setFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  const controls = useDragControls();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 18 });
  const gx = useTransform(mx, [-0.5, 0.5], [0, 100]);
  const gy = useTransform(my, [-0.5, 0.5], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,.28), transparent 46%)`;

  useEffect(() => { if (flipped) { mx.set(0); my.set(0); } }, [flipped, mx, my]);
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (flipped) return; // keep the back still so links are easy to click
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); } catch { /* ignore */ }
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };
  const act = 'inline-flex h-10 items-center gap-2 rounded-md pass-box px-3 text-[12px] font-semibold transition hover:bg-white/10';

  return (
    <div className="flex flex-col items-center gap-5">
      {/* gentle levitation (pauses while showing the back) */}
      <motion.div className="[perspective:1400px]" style={{ transformStyle: 'preserve-3d' }}
        animate={flipped ? { y: 0, rotateY: 0 } : { y: [0, -10, 0], rotateY: [-3, 3, -3] }}
        transition={flipped ? { duration: 0.5 } : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
        <motion.div drag dragControls={controls} dragListener={false} dragSnapToOrigin dragElastic={0.22}
          dragTransition={{ bounceStiffness: 280, bounceDamping: 18 }}
          style={{ touchAction: 'pan-y', transformStyle: 'preserve-3d' }} className="cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => { if (!(e.target as Element).closest('a,button')) controls.start(e); }}
          onTap={(e) => { if ((e.target as Element).closest('a,button')) return; setFlipped((f) => !f); }}>
          <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} onPointerMove={onMove} onPointerLeave={() => { mx.set(0); my.set(0); }}>
            {/* portrait ID-card ratio, flips left/right around the vertical axis */}
            <motion.div className="relative aspect-[0.63] w-[min(82vw,320px)]" style={{ transformStyle: 'preserve-3d' }}
              animate={{ rotateY: flipped ? 180 : 0 }} transition={{ type: 'spring', stiffness: 110, damping: 17 }}>

              {/* ================= FRONT ================= */}
              <div className="pass absolute inset-0 overflow-hidden rounded-2xl" style={face}>
                {/* photo zone: B&W cut-out replaces the building photo */}
                <div className="absolute inset-x-0 top-[14%] h-[56%] overflow-hidden"
                  style={{ background: 'repeating-linear-gradient(90deg, rgba(255,255,255,.05) 0 2px, transparent 2px 22px), radial-gradient(70% 60% at 62% 38%, rgba(255,255,255,.22), transparent 70%)' }}>
                  {imgOk
                    ? <img src={assets.cardPhoto} alt={profile.name} onError={() => setImgOk(false)} draggable={false}
                        className="absolute bottom-0 right-[-4%] h-full w-auto max-w-none object-contain object-bottom [filter:grayscale(1)_contrast(1.08)]"
                        style={{ WebkitMaskImage: 'linear-gradient(to bottom, #000 62%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 62%, transparent 100%)' }} />
                    : <div className="grid h-full w-full place-items-center font-serif text-6xl opacity-30">{profile.initials}</div>}
                </div>

                <motion.div className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light" style={{ background: glare }} />

                <div className="relative z-[1] h-full">
                  <span className="absolute left-1/2 top-3 h-2 w-12 -translate-x-1/2 rounded-full bg-black/60 shadow-[inset_0_1px_2px_rgba(0,0,0,.9),0_1px_0_rgba(255,255,255,.18)]" />
                  {/* target tag + embossed initials */}
                  <div className="absolute inset-x-5 top-8 flex items-start justify-between">
                    <span className="pass-box max-w-[62%] rounded-[3px] px-2 py-1 text-[9px] font-semibold uppercase leading-tight tracking-[0.16em]">{profile.target}</span>
                    <span className="emboss-m font-serif text-[44px] leading-none">{profile.initials}</span>
                  </div>
                  {/* name block */}
                  <div className="absolute inset-x-5 bottom-[26%]">
                    <p className="font-sans text-[29px] font-extrabold uppercase leading-[1.02] tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,.7)]">Mayshar<wbr />oh<br />Ufairoh</p>
                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/75">{t.card_role}</p>
                  </div>
                  {/* bottom band: affiliation + GPA */}
                  <div className="absolute inset-x-0 bottom-0 flex h-[23%] items-center justify-between gap-3 border-t border-white/15 bg-black/30 px-5">
                    <p className="text-[11px] font-semibold uppercase leading-snug tracking-[0.22em]">{profile.affiliation}</p>
                    <div className="flex shrink-0 flex-col gap-1.5 tabular-nums">
                      {[[t.gpa_s1, profile.gpaBachelor], [t.gpa_s2, profile.gpaMaster]].map(([l, v]) => (
                        <div key={l} className="pass-box flex items-baseline gap-1.5 rounded-[3px] px-2 py-1">
                          <span className="text-[8px] font-semibold uppercase tracking-wider text-white/60">{l}</span>
                          <span className="text-[17px] font-bold leading-none">{v}</span>
                          <span className="text-[8px] text-white/50">/4.00</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ================= BACK ================= */}
              <div className="pass absolute inset-0 overflow-hidden rounded-2xl" style={{ ...face, transform: 'rotateY(180deg)' }}>
                <div className="relative z-[1] flex h-full flex-col p-6">
                  <span className="absolute left-1/2 top-3 h-2 w-12 -translate-x-1/2 rounded-full bg-black/60 shadow-[inset_0_1px_2px_rgba(0,0,0,.9),0_1px_0_rgba(255,255,255,.18)]" />
                  <div className="mt-4 flex items-start justify-between">
                    <span className="emboss-m font-serif text-[44px] leading-none">{profile.initials}</span>
                    <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70">{t.card_back}</span>
                  </div>
                  <div className="my-5 h-px bg-white/15" />

                  <div className="flex flex-1 flex-col justify-center gap-4">
                    <p className="font-sans text-[19px] font-extrabold uppercase leading-tight tracking-wide">{profile.name}</p>
                    <p className="flex items-center gap-2 text-[13px] text-white/80"><MapPin size={14} className="shrink-0" />{profile.city}</p>
                    <div className="flex items-center gap-2">
                      <a href={`mailto:${contact.email}`} className="min-w-0 flex-1 truncate text-[13px] font-medium underline-offset-2 hover:underline">{contact.email}</a>
                      <button onClick={copy} className={`${act} shrink-0 px-2.5`} aria-label={t.copy}>
                        {copied ? <Check size={14} /> : <Copy size={14} />}{copied ? t.copied : t.copy}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={act}><LinkedInLogo className="h-4 w-4" />LinkedIn ↗</a>
                    <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className={act}><InstagramLogo className="h-4 w-4" />Instagram ↗</a>
                  </div>
                  <p className="mt-4 text-center text-[10px] text-white/50">{t.phone_note}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
      <p className="text-[11px] opacity-60">{t.tap_flip}</p>
    </div>
  );
}
