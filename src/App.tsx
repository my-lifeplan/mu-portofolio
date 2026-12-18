import { useEffect, useMemo, useState } from 'react';
import { profile, ui, type Lang, type Lens } from './data/portfolioData';
import { AppCtx } from './context';
import { Navbar, Preloader } from './components/Chrome';
import Hero from './components/Hero';
import DealSheet from './components/DealSheet';
import { Certificates, Competencies, Education, Leadership, Metrics } from './components/Sections';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [lens, setLens] = useState<Lens>('assurance');
  const [dark, setDark] = useState(() => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
  useEffect(() => { document.documentElement.dataset.lens = lens; }, [lens]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const ctx = useMemo(() => ({ lang, t: ui[lang], lens, setLens, dark }), [lang, lens, dark]);
  return (
    <AppCtx.Provider value={ctx}>
      <Preloader onDone={() => setLoaded(true)} />
      <Navbar lang={lang} setLang={setLang} dark={dark} toggleDark={() => setDark((d) => !d)} />
      <main>
        <Hero loaded={loaded} />
        <Metrics />
        <Education />
        <DealSheet />
        <Certificates />
        <Leadership />
        <Competencies />
      </main>
      <footer className="border-t border-fg/15 py-8 text-center text-[11px] text-fg/45">© {new Date().getFullYear()} {profile.name} · {profile.city}</footer>
    </AppCtx.Provider>
  );
}
