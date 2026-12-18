import { createContext, useContext } from 'react';
import type { Lang, Lens, UIKeys } from './data/portfolioData';
export interface Ctx { lang: Lang; t: UIKeys; lens: Lens; setLens: (l: Lens) => void; dark: boolean }
export const AppCtx = createContext<Ctx>(null as unknown as Ctx);
export const useApp = () => useContext(AppCtx);
