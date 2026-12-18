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
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,.22), transparent 46%)`;

  useEffect(() => { if (flipped) { mx.set(0); my.set(0); } }, [flipped, mx, my]);
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (flipped) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); } catch { /* ignore */ }
    setCopied(true); setTimeout(() => setCopied(false), 1800);
  };
  const act = 'inline-flex h-8 items-center gap-1.5 rounded-md pass-box px-2.5 text-[11px] font-semibold transition hover:bg-white/15';

  return (
    <div className="flex flex-col items-center gap-3.5">
      {/* gentle levitation (pauses while showing the back) */}
      <motion.div className="[perspective:1400px]" style={{ transformStyle: 'preserve-3d' }}
        animate={flipped ? { y: 0, rotateY: 0 } : { y: [0, -8, 0], rotateY: [-2.5, 2.5, -2.5] }}
        transition={flipped ? { duration: 0.5 } : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
        <motion.div drag dragControls={controls} dragListener={false} dragSnapToOrigin dragElastic={0.22}
          dragTransition={{ bounceStiffness: 280, bounceDamping: 18 }}
          style={{ touchAction: 'pan-y', transformStyle: 'preserve-3d' }} className="cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => { if (!(e.target as Element).closest('a,button')) controls.start(e); }}
          onTap={(e) => { if ((e.target as Element).closest('a,button')) return; setFlipped((f) => !f); }}>
          <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} onPointerMove={onMove} onPointerLeave={() => { mx.set(0); my.set(0); }}>
            {/* Compact proportional ID-card ratio: smaller on phone (max 248px), sleek on desktop (272px) */}
            <motion.div className="relative aspect-[0.65] w-[min(64vw,248px)] sm:w-[272px]" style={{ transformStyle: 'preserve-3d' }}
              animate={{ rotateY: flipped ? 180 : 0 }} transition={{ type: 'spring', stiffness: 110, damping: 17 }}>

              {/* ================= FRONT (SOLID PASS WITHOUT TOP HOLE) ================= */}
              <div className="pass absolute inset-0 overflow-hidden rounded-2xl" style={face}>
                {/* Subtle olive-navy top accent bar */}
                <div className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-[#6c7d57] via-[#8ea175] to-[#243b53]" />

                {/* Photo zone: shifted right so left typography breathes cleanly */}
                <div className="absolute inset-x-0 top-[15%] h-[60%] overflow-hidden"
                  style={{ background: 'repeating-linear-gradient(90deg, rgba(255,255,255,.04) 0 1px, transparent 1px 18px), radial-gradient(65% 55% at 72% 40%, rgba(255,255,255,.16), transparent 70%)' }}>
                  {imgOk
                    ? <img src={assets.cardPhoto} alt={profile.name} onError={() => setImgOk(false)} draggable={false}
                        className="absolute bottom-0 right-[-6%] h-[96%] w-auto max-w-none object-contain object-bottom [filter:grayscale(1)_contrast(1.16)_brightness(0.83)]"
                        style={{ WebkitMaskImage: 'linear-gradient(to bottom, #000 72%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 72%, transparent 100%)' }} />
                    : <div className="grid h-full w-full place-items-center font-serif text-5xl opacity-30">{profile.initials}</div>}
                </div>

                <motion.div className="pointer-events-none absolute inset-0 z-10 mix-blend-soft-light" style={{ background: glare }} />

                <div className="relative z-[1] flex h-full flex-col justify-between">
                  {/* Top header without hole */}
                  <div className="flex items-start justify-between px-4 pt-4">
                    <span className="pass-box max-w-[68%] rounded-[4px] px-2 py-1 text-[8px] font-semibold uppercase leading-tight tracking-[0.15em] text-[#c5d4b0]">
                      {profile.target}
                    </span>
                    <span className="emboss-m font-serif text-[32px] leading-none">{profile.initials}</span>
                  </div>

                  {/* Middle-left editorial name block (Executive Summit style balance) */}
                  <div className="my-auto px-4 pt-6">
                    <div className="max-w-[62%]">
                      <p className="font-sans text-[20px] sm:text-[22px] font-extrabold uppercase leading-[1.06] tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,.85)]">
                        Mayshar<wbr />oh<br />Ufairoh
                      </p>
                      <p className="mt-1.5 text-[8.5px] font-semibold uppercase tracking-[0.2em] text-white/75">
                        {t.card_role}
                      </p>
                    </div>
                  </div>

                  {/* Bottom band: affiliation + clean, well-spaced GPA */}
                  <div className="flex items-center justify-between gap-2.5 border-t border-white/15 bg-[#0b1320]/75 px-4 py-3 backdrop-blur-sm">
                    <p className="text-[9px] font-semibold uppercase leading-snug tracking-[0.18em] text-white/80">
                      {profile.affiliation}
                    </p>
                    <div className="flex shrink-0 flex-col gap-1 tabular-nums">
                      {[[t.gpa_s1, profile.gpaBachelor], [t.gpa_s2, profile.gpaMaster]].map(([l, v]) => (
                        <div key={l} className="pass-box flex items-baseline justify-between gap-1.5 rounded-[4px] px-2 py-0.5">
                          <span className="text-[7px] font-semibold uppercase tracking-wider text-white/60">{l}</span>
                          <span className="text-[12.5px] font-bold leading-tight text-white">
                            {v}<span className="text-[7.5px] font-normal text-white/45">/4.00</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ================= BACK (SOLID CONTACT PASS) ================= */}
              <div className="pass absolute inset-0 overflow-hidden rounded-2xl" style={{ ...face, transform: 'rotateY(180deg)' }}>
                <div className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-[#6c7d57] via-[#8ea175] to-[#243b53]" />
                <div className="relative z-[1] flex h-full flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="emboss-m font-serif text-[32px] leading-none">{profile.initials}</span>
                      <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#c5d4b0]">{t.card_back}</span>
                    </div>
                    <div className="mt-3 h-px bg-white/15" />
                  </div>

                  <div className="flex flex-col gap-3">
                    <div>
                      <p className="font-sans text-[16px] font-extrabold uppercase leading-tight tracking-wide">{profile.name}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-white/75">
                        <MapPin size={12} className="shrink-0 text-[#9fb384]" />{profile.city}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-lg border border-white/12 bg-black/25 p-2">
                      <a href={`mailto:${contact.email}`} className="min-w-0 flex-1 truncate text-[11.5px] font-medium underline-offset-2 hover:underline">
                        {contact.email}
                      </a>
                      <button onClick={copy} className={`${act} shrink-0`} aria-label={t.copy}>
                        {copied ? <Check size={12} /> : <Copy size={12} />}{copied ? t.copied : t.copy}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="grid grid-cols-2 gap-2">
                      <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={`${act} justify-center`}>
                        <LinkedInLogo className="h-3.5 w-3.5" />LinkedIn ↗
                      </a>
                      <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className={`${act} justify-center`}>
                        <InstagramLogo className="h-3.5 w-3.5" />Instagram ↗
                      </a>
                    </div>
                    <p className="mt-3 text-center text-[9.5px] text-white/50">{t.phone_note}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
      <p className="text-[11px] opacity-65">{t.tap_flip}</p>
    </div>
  );
}
