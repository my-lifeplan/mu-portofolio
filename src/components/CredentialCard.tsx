import { motion, useDragControls, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Check, Copy, MapPin } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { assets, contact, profile } from '../data/portfolioData';
import { useApp } from '../context';
import { InstagramLogo, LinkedInLogo } from './Icons';

const face: React.CSSProperties = { backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' };

export default function CredentialCard() {
  const { t } = useApp();
  const [flipped, setFlipped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  const isDraggingRef = useRef(false);

  const controls = useDragControls();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Spring lebih responsif saat mengikuti kursor
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [9, -9]), { stiffness: 260, damping: 22 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), { stiffness: 260, damping: 22 });
  const gx = useSpring(useTransform(mx, [-0.5, 0.5], [0, 100]), { stiffness: 260, damping: 25 });
  const gy = useSpring(useTransform(my, [-0.5, 0.5], [0, 100]), { stiffness: 260, damping: 25 });
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.28), rgba(255,255,255,0.06) 35%, transparent 65%)`;

  useEffect(() => {
    if (flipped) {
      mx.set(0);
      my.set(0);
    }
  }, [flipped, mx, my]);

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (flipped) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const handleLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  const copy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(contact.email);
    } catch {
      /* ignore */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if (isDraggingRef.current) return;
    if ((e.target as Element).closest('a,button')) return;
    setFlipped((f) => !f);
  };

  const act =
    'inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-md pass-box px-2.5 text-[11px] font-semibold text-white transition hover:bg-white/20 active:scale-95';

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Levitation halus (berhenti otomatis saat kursor diarahkan atau kartu dibalik) */}
      <motion.div
        className="[perspective:1400px]"
        style={{ transformStyle: 'preserve-3d' }}
        animate={flipped || hovered ? { y: 0, rotateY: 0 } : { y: [0, -7, 0], rotateY: [-2, 2, -2] }}
        transition={flipped || hovered ? { duration: 0.3 } : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          drag
          dragControls={controls}
          dragListener={false}
          dragSnapToOrigin
          dragElastic={0.2}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
          onDragStart={() => {
            isDraggingRef.current = true;
          }}
          onDragEnd={() => {
            setTimeout(() => {
              isDraggingRef.current = false;
            }, 80);
          }}
          style={{ touchAction: 'pan-y', transformStyle: 'preserve-3d' }}
          className="cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            if (!(e.target as Element).closest('a,button')) controls.start(e);
          }}
          onClick={handleCardClick}
        >
          <motion.div
            style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
            onPointerEnter={() => setHovered(true)}
            onPointerMove={onMove}
            onPointerLeave={handleLeave}
          >
            <motion.div
              className="relative aspect-[0.65] w-[min(64vw,248px)] sm:w-[272px]"
              style={{ transformStyle: 'preserve-3d' }}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 130, damping: 18 }}
            >
              {/* ================= FRONT ================= */}
              <div
                className={`pass absolute inset-0 overflow-hidden rounded-2xl ${
                  flipped ? 'pointer-events-none' : 'pointer-events-auto'
                }`}
                style={face}
              >
                {/* Photo zone: digeser sedikit ke kiri (-2%) agar postur bahu lebih proporsional */}
                <div
                  className="absolute inset-x-0 top-[14%] h-[62%] overflow-hidden"
                  style={{
                    background:
                      'repeating-linear-gradient(90deg, rgba(255,255,255,.035) 0 1px, transparent 1px 18px), radial-gradient(65% 55% at 70% 42%, rgba(255,255,255,.14), transparent 70%)',
                  }}
                >
                  {imgOk ? (
                    <img
                      src={assets.cardPhoto}
                      alt={profile.name}
                      onError={() => setImgOk(false)}
                      draggable={false}
                      className="absolute bottom-0 right-[-2%] h-[96%] w-auto max-w-none object-contain object-bottom [filter:grayscale(1)_contrast(1.16)_brightness(0.84)]"
                      style={{
                        WebkitMaskImage: 'linear-gradient(to bottom, #000 74%, transparent 100%)',
                        maskImage: 'linear-gradient(to bottom, #000 74%, transparent 100%)',
                      }}
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center font-serif text-5xl opacity-30">
                      {profile.initials}
                    </div>
                  )}
                </div>

                {/* Kilauan interaktif mengikuti kursor */}
                <motion.div
                  className="pointer-events-none absolute inset-0 z-10 mix-blend-screen"
                  style={{ background: glare }}
                />

                <div className="relative z-[1] flex h-full flex-col justify-between">
                  {/* Top Header */}
                  <div className="flex items-start justify-between px-4 pt-4">
                    <span className="pass-box max-w-[68%] rounded-[4px] px-2 py-1 text-[8px] font-semibold uppercase leading-tight tracking-[0.15em] text-white/85">
                      {profile.target}
                    </span>
                    <span className="emboss-gold font-serif text-[32px] leading-none">{profile.initials}</span>
                  </div>

                  {/* Middle-left Name */}
                  <div className="my-auto px-4 pt-6">
                    <div className="max-w-[66%]">
                      <p className="font-sans text-[16.5px] font-extrabold uppercase leading-[1.1] tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,.9)] sm:text-[18.5px]">
                        <span className="block whitespace-nowrap">Maysharoh</span>
                        <span className="block whitespace-nowrap">Ufairoh</span>
                      </p>
                      <p className="mt-1.5 text-[8.5px] font-semibold uppercase tracking-[0.2em] text-white/75">
                        {t.card_role}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Footer Band */}
                  <div className="flex items-center justify-between gap-2.5 border-t border-white/15 bg-black/45 px-4 py-3 backdrop-blur-sm">
                    <p className="text-[9px] font-semibold uppercase leading-snug tracking-[0.18em] text-white/85">
                      {profile.affiliation}
                    </p>
                    <div className="flex shrink-0 flex-col gap-1 tabular-nums">
                      {[
                        [t.gpa_s1, profile.gpaBachelor],
                        [t.gpa_s2, profile.gpaMaster],
                      ].map(([l, v]) => (
                        <div
                          key={l}
                          className="pass-box flex items-baseline justify-between gap-1.5 rounded-[4px] px-2 py-0.5"
                        >
                          <span className="text-[7px] font-semibold uppercase tracking-wider text-white/60">{l}</span>
                          <span className="text-[12.5px] font-bold leading-tight text-white">
                            {v}
                            <span className="text-[7.5px] font-normal text-white/45">/4.00</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ================= BACK (SEMUA TOMBOL BISA DIKLIK) ================= */}
              <div
                className={`pass absolute inset-0 overflow-hidden rounded-2xl ${
                  flipped ? 'pointer-events-auto' : 'pointer-events-none'
                }`}
                style={{ ...face, transform: 'rotateY(180deg)' }}
              >
                <div className="relative z-20 flex h-full flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="emboss-gold font-serif text-[32px] leading-none">{profile.initials}</span>
                      <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-white/70">
                        {t.card_back}
                      </span>
                    </div>
                    <div className="mt-3 h-px bg-white/15" />
                  </div>

                  <div className="flex flex-col gap-3">
                    <div>
                      <p className="font-sans text-[15px] font-extrabold uppercase leading-tight tracking-wide text-white sm:text-[16px]">
                        {profile.name}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/75">
                        <MapPin size={12} className="shrink-0 text-white/65" />
                        {profile.city}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/30 p-2">
                      <a
                        href={`mailto:${contact.email}`}
                        onClick={(e) => e.stopPropagation()}
                        className="min-w-0 flex-1 truncate text-[11px] font-medium text-white underline-offset-2 hover:underline"
                      >
                        {contact.email}
                      </a>
                      <button type="button" onClick={copy} className={`${act} shrink-0`} aria-label={t.copy}>
                        {copied ? <Check size={12} /> : <Copy size={12} />}
                        {copied ? t.copied : t.copy}
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={act}
                      >
                        <LinkedInLogo className="h-3.5 w-3.5 shrink-0" />
                        <span>LinkedIn ↗</span>
                      </a>
                      <a
                        href={contact.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={act}
                      >
                        <InstagramLogo className="h-3.5 w-3.5 shrink-0" />
                        <span>Instagram ↗</span>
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
