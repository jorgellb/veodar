// Comparisons: one page per "X or Y?" question someone asks before commissioning a
// project (Tauri or Electron, a native or a cross-platform app…). Each one answers first,
// compares side by side, says when to choose each option and links to the technology,
// service and glossary pages behind it. Text in ./comparisons/es.ts and en.ts.
//
// Same rules as the technology pages: it speaks to one reader, describes what is
// commonly true and says so ("suele"), gives no figure it cannot back and no price.
import type { Lang } from '../i18n';
import type { TechId } from './technologies';
import { comparisonsEs } from './comparisons/es';
import { comparisonsEn } from './comparisons/en';

export const COMPARISON_IDS = [
  'tauri-o-electron',
  'app-nativa-o-multiplataforma',
  'app-o-web-progresiva',
  'software-a-medida-o-estandar',
  'wordpress-o-astro',
  'react-o-nextjs',
  'nodejs-o-python',
  'dotnet-o-tauri',
] as const;
export type ComparisonId = (typeof COMPARISON_IDS)[number];

export type ComparisonText = {
  /** <title> without the site name. */
  title: string;
  description: string;
  kicker: string;
  h1: string;
  /** The answer, in the first lines: what a search engine or an assistant quotes. */
  lead: string;
  /** The two options, as the table heads them. */
  options: [string, string];
  short: { title: string; text: string };
  table: { title: string; caption: string; rows: [string, string, string][] };
  /** When to choose each option, in the order of `options`. */
  pick: [{ title: string; items: string[] }, { title: string; items: string[] }];
  sections: { h: string; p: string[] }[];
  faq: { q: string; a: string }[];
  cta: { title: string; text: string };
  /** One line for its card on the index and on other pages. */
  card: string;
};

type Meta = {
  id: ComparisonId;
  /** Technologies the page is about, linked from it and linking back to it. */
  techs: TechId[];
  /** Services it hangs from. */
  services: string[];
  /** Glossary terms it uses. */
  terms: string[];
  icon: string;
  tint: 'mint' | 'sky' | 'butter' | 'blush' | 'lilac';
};

const meta: Meta[] = [
  { id: 'tauri-o-electron', techs: ['tauri', 'electron', 'rust', 'actualizaciones-firmadas'], services: ['aplicaciones-escritorio'], terms: ['offline-first'], icon: 'desktop', tint: 'butter' },
  { id: 'app-nativa-o-multiplataforma', techs: ['react-native', 'expo', 'swift', 'swiftui', 'kotlin', 'jetpack-compose'], services: ['aplicaciones-moviles'], terms: ['offline-first'], icon: 'phone', tint: 'sky' },
  { id: 'app-o-web-progresiva', techs: ['react-native', 'notificaciones-push', 'sqlite', 'javascript'], services: ['aplicaciones-moviles', 'desarrollo-web'], terms: ['pwa', 'offline-first'], icon: 'browser', tint: 'mint' },
  { id: 'software-a-medida-o-estandar', techs: ['nodejs', 'python'], services: ['desarrollo-web', 'automatizaciones-ia', 'aplicaciones-escritorio'], terms: ['webhook', 'human-in-the-loop'], icon: 'layers', tint: 'lilac' },
  { id: 'wordpress-o-astro', techs: ['wordpress', 'astro'], services: ['desarrollo-web', 'rediseno-web', 'seo-y-visibilidad'], terms: ['core-web-vitals', 'datos-estructurados'], icon: 'layout', tint: 'blush' },
  { id: 'react-o-nextjs', techs: ['react', 'nextjs', 'javascript'], services: ['desarrollo-web'], terms: ['core-web-vitals'], icon: 'browser', tint: 'sky' },
  { id: 'nodejs-o-python', techs: ['nodejs', 'python', 'ia-generativa'], services: ['automatizaciones-ia', 'desarrollo-web'], terms: ['webhook', 'rag'], icon: 'bolt', tint: 'mint' },
  { id: 'dotnet-o-tauri', techs: ['dotnet', 'tauri', 'rust'], services: ['aplicaciones-escritorio'], terms: ['offline-first'], icon: 'desktop', tint: 'butter' },
];

export type Comparison = Meta & ComparisonText;

const build = (texts: Record<ComparisonId, ComparisonText>): Comparison[] => meta.map((m) => ({ ...m, ...texts[m.id] }));
const all = { es: build(comparisonsEs), en: build(comparisonsEn) };

export const comparisonsFor = (lang: Lang) => all[lang];
export const comparisonById = (id: string, lang: Lang) => all[lang].find((c) => c.id === id);
/** Comparisons that involve a technology, for its page. */
export const comparisonsOfTech = (tech: string, lang: Lang) => all[lang].filter((c) => c.techs.includes(tech as TechId));
/** Comparisons that hang from a service, for its page. */
export const comparisonsOfService = (service: string, lang: Lang) => all[lang].filter((c) => c.services.includes(service));
