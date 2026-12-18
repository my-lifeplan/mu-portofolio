import type { Project } from '../portfolioData';
/** Everything is optional: anything you leave out falls back to the English text in portfolioData.ts.
 *  Arrays (metrics / methodology / takeaways / bullets) must keep the SAME ORDER as the English ones. */
export interface ProjectText {
  period?: string; title?: string; summary?: string; headlineLabel?: string;
  meta?: Partial<Project['meta']>;
  metrics?: { label?: string; value?: string; note?: string }[];
  methodology?: string[]; takeaways?: string[];
}
export interface RoleText { org?: string; role?: string; period?: string; tag?: string; bullets?: string[] }
export interface EduText { period?: string; focus?: string; thesis?: string }
export interface ContentText {
  projects: Record<string, ProjectText>;
  leadership: Record<string, RoleText>;
  education: { master: EduText; bachelor: EduText };
  competencies: { title: string; items: string[] }[];
}
