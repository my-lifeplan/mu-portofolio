import { motion, useScroll, useTransform } from 'framer-motion';
import { Download, Mail } from 'lucide-react';
import { assets, contact, lensCopy, profile, type Lens } from '../data/portfolioData';
import { useApp } from '../context';
import CredentialCard from './CredentialCard';
import { InstagramLogo, LinkedInLogo } from './Icons';
import { rise, stagger } from './shared';

export default function Hero({ loaded }: { loaded: boolean }) {
  const { t, lens, setLens, lang } = useApp();
  const { scrollY } = useScroll();
  const wy = useTransform(scrollY, [0, 700], [0, 120]);
  const bgOpacity = useTransform(scrollY, [0, 650], [1, 0.35]);

  // Ikon sosial otomatis mengikuti warna tema aktif (Navy untuk Assurance, Olive untuk Advisory)
  const icon =
    'grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-accent2/75 text-white backdrop-blur transition-colors duration-300 hover:bg-accent2 hover:border-white/50';
  const lenses: [Lens, string][] = [
    ['assurance', t.lens_assurance],
    ['advisory', t.lens_advisory],
  ];

  return (
    <section
      id="overview"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-24 pt-24 text-white sm:px-10"
    >
      <motion.div aria-hidden style={{ opacity: bgOpacity }} className="hero-bg absolute inset-0" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-bg" />

      {/* Watermark PORTFOLIO: diposisikan lebih tinggi di mobile agar tidak menabrak pill View As */}
      <motion.div
        style={{ y: wy }}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[34%] flex select-none justify-center lg:inset-0 lg:items-center"
      >
        <span className="whitespace-nowrap font-serif text-[13vw] font-semibold leading-none text-white/[0.045]">
          PORTFOLIO
        </span>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate={loaded ? 'show' : 'hidden'}
        className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.2fr_0.85fr] lg:gap-12"
      >
        <div className="order-2 lg:order-1">
          <motion.div
            variants={rise}
            className="mb-6 hidden md:inline-flex flex-wrap items-center gap-1 rounded-full border border-white/20 bg-black/30 p-1 text-[12px] backdrop-blur"
            role="group"
            aria-label={t.view_as}
          >
            <span className="px-3 text-white/70">{t.view_as}</span>
            {lenses.map(([k, label]) => (
              <button
                key={k}
                onClick={() => setLens(k)}
                aria-pressed={lens === k}
                className="relative rounded-full px-3.5 py-1.5 font-semibold"
              >
                {lens === k && (
                  <motion.span
                    layoutId="lens-pill"
                    className="absolute inset-0 rounded-full bg-accent2 shadow-md transition-colors duration-300"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span className={`relative ${lens === k ? 'text-white' : 'text-white/75'}`}>{label}</span>
              </button>
            ))}
          </motion.div>

          <motion.h1
            variants={rise}
            className="font-serif text-4xl font-medium uppercase leading-[0.98] tracking-wide sm:text-5xl lg:text-[4.15rem]"
          >
            Maysharoh
            <br />
            Ufairoh
          </motion.h1>
          <motion.p
            key={`${lens}-${lang}`}
            variants={rise}
            initial={false}
            animate={{ opacity: 1 }}
            className="mt-5 max-w-xl text-[14px] leading-relaxed text-white/85 sm:text-[14.5px]"
          >
            {lensCopy[lang][lens]}
          </motion.p>

          <motion.div variants={rise} className="mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href={assets.cv}
              download
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-accent shadow-lg transition hover:bg-white/90 sm:text-sm"
            >
              <Download size={15} />
              {t.download_cv}
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={icon}
            >
              <LinkedInLogo className="h-4 w-4" />
            </a>
            <a href={`mailto:${contact.email}`} aria-label="Email" className={icon}>
              <Mail size={16} />
            </a>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={icon}
            >
              <InstagramLogo className="h-4 w-4" />
            </a>
          </motion.div>
          <motion.p variants={rise} className="mt-5 text-xs text-white/60">
            {profile.city}
          </motion.p>
        </div>

        <motion.div variants={rise} className="order-1 flex justify-center lg:order-2">
          <CredentialCard />
        </motion.div>
      </motion.div>

      <a
        href="#metrics"
        className="absolute bottom-5 left-1/2 z-[1] flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.28em] text-fg/60"
      >
        {t.scroll} ↓
        <motion.span
          className="block h-7 w-px origin-top bg-fg/40"
          animate={{ scaleY: [0.2, 1, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </a>
    </section>
  );
}
