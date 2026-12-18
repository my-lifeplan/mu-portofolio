import { competencies, education, leadership, projects, type Lang, type Project, type Role } from './portfolioData';
import type { ContentText } from './translations/types';
import { id } from './translations/id';
import { zh } from './translations/zh';
import { de } from './translations/de';
import { fr } from './translations/fr';

const T: Partial<Record<Lang, ContentText>> = { id, zh, de, fr };

export function localizeProject(p: Project, lang: Lang): Project {
  const x = T[lang]?.projects[p.id];
  if (!x) return p;
  return {
    ...p, period: x.period ?? p.period, title: x.title ?? p.title, summary: x.summary ?? p.summary,
    headline: { ...p.headline, label: x.headlineLabel ?? p.headline.label },
    meta: { ...p.meta, ...x.meta },
    metrics: p.metrics.map((m, i) => ({ ...m, ...x.metrics?.[i] })),
    methodology: x.methodology ?? p.methodology, takeaways: x.takeaways ?? p.takeaways,
  };
}
export const localizedProjects = (lang: Lang) => projects.map((p) => localizeProject(p, lang));

export function localizeRole(r: Role, lang: Lang): Role {
  const x = T[lang]?.leadership[r.id];
  return x ? { ...r, ...x, bullets: x.bullets ?? r.bullets } : r;
}
export const localizedLeadership = (lang: Lang) => leadership.map((r) => localizeRole(r, lang));

export function localizedEducation(lang: Lang) {
  const x = T[lang]?.education;
  return { master: { ...education.master, ...x?.master }, bachelor: { ...education.bachelor, ...x?.bachelor } };
}
export const localizedCompetencies = (lang: Lang) => (T[lang]?.competencies.length ? T[lang]!.competencies : competencies);
