// Works: the projects the studio shows on /trabajos/. Four have a page of their own (a
// "case"), VeodarDental links to the page it already had, and the rest are a card that
// opens the live site. Text in ./works/es.ts and en.ts; screenshots in src/assets/.
//
// Rules of this copy: it says where the project started and what was built, and only
// what anyone can check on the site itself. No results, no opinions, no prices, and
// nobody is called a client: some of these projects may be our own.
import { PAGES, WORK_PAGE_IDS, workHref, type Lang, type WorkPageId } from '../i18n';
import type { TechId } from './technologies';
import { worksEs } from './works/es';
import { worksEn } from './works/en';

export const WORK_IDS = [
  'actualidad-almanzora',
  'oveja-bohemia',
  'veodardental',
  'pets-drawings',
  'clinica-dental-koral',
  'oteo-dental',
  'taller-el-pinon',
  'excavaciones-tripiana',
  'murcia-production-service',
] as const;
export type WorkId = (typeof WORK_IDS)[number];

/** What every work says, wherever it is shown. */
export type WorkText = {
  name: string;
  /** What it is and where, over the name. */
  kind: string;
  card: string;
  /** What the screenshot shows. */
  shotAlt: string;
};

/** What a work with a page of its own adds. */
export type CaseText = WorkText & {
  /** <title> without the site name. */
  title: string;
  description: string;
  h1: string;
  lead: string;
  facts: [label: string, value: string][];
  start: { h: string; p: string[] };
  built: { h: string; items: { h: string; p: string }[] };
  /** The second screenshot. */
  detail: { alt: string; caption: string };
};

export type WorkTexts = Record<WorkPageId, CaseText> & Record<Exclude<WorkId, WorkPageId>, WorkText>;

type Meta = {
  id: WorkId;
  /** The live site. */
  site?: string;
  /** Screenshot, inside src/assets/. */
  shot: string;
  /** A second one, for its page. */
  detailShot?: string;
  services: string[];
  techs: TechId[];
  terms: string[];
  sector?: string;
};

const meta: Meta[] = [
  {
    id: 'actualidad-almanzora',
    site: 'https://www.actualidadalmanzora.es/',
    shot: 'trabajos/actualidad-almanzora.jpg',
    detailShot: 'trabajos/actualidad-almanzora-redactor.jpg',
    services: ['automatizaciones-ia', 'desarrollo-web'],
    techs: ['ia-generativa', 'wordpress', 'astro', 'react'],
    terms: ['rag', 'prompt-injection'],
  },
  {
    id: 'oveja-bohemia',
    site: 'https://ovejabohemia.com/',
    shot: 'trabajos/oveja-bohemia.jpg',
    detailShot: 'trabajos/oveja-bohemia-coleccion.jpg',
    services: ['automatizaciones-ia', 'desarrollo-web', 'rediseno-web'],
    techs: ['nextjs', 'react', 'nodejs', 'ia-generativa'],
    terms: ['mcp', 'llms-txt'],
    sector: 'retail-ecommerce',
  },
  { id: 'veodardental', shot: 'veodardental/agenda.png', services: ['aplicaciones-escritorio'], techs: ['rust', 'tauri', 'sqlite'], terms: ['verifactu'], sector: 'salud' },
  {
    id: 'pets-drawings',
    site: 'https://petsdrawings.com/',
    shot: 'trabajos/pets-drawings.jpg',
    detailShot: 'trabajos/pets-drawings-tienda.jpg',
    services: ['desarrollo-web', 'diseno-web'],
    techs: ['astro', 'nodejs'],
    terms: ['webhook', 'idempotencia'],
    sector: 'retail-ecommerce',
  },
  {
    id: 'clinica-dental-koral',
    site: 'https://clinicadentalkoral.es/',
    shot: 'trabajos/clinica-dental-koral.jpg',
    detailShot: 'trabajos/clinica-dental-koral-ortodoncia.jpg',
    services: ['diseno-web', 'seo-y-visibilidad'],
    techs: ['astro', 'javascript'],
    terms: ['datos-estructurados', 'core-web-vitals'],
    sector: 'salud',
  },
  { id: 'oteo-dental', site: 'https://www.oteodental.com/', shot: 'trabajos/oteo-dental.jpg', services: ['diseno-web', 'seo-y-visibilidad'], techs: ['astro'], terms: [], sector: 'salud' },
  { id: 'taller-el-pinon', site: 'https://tallerelpinon.com/', shot: 'trabajos/taller-el-pinon.jpg', services: ['diseno-web'], techs: ['astro'], terms: [] },
  { id: 'excavaciones-tripiana', site: 'https://excavacionestripiana.com/', shot: 'trabajos/excavaciones-tripiana.jpg', services: ['diseno-web', 'seo-y-visibilidad'], techs: ['astro'], terms: [] },
  { id: 'murcia-production-service', site: 'https://murciaproductionservice.com/', shot: 'trabajos/murcia-production-service.jpg', services: ['diseno-web', 'desarrollo-creativo'], techs: ['astro'], terms: [] },
];

export type Work = Meta &
  WorkText & {
    /** Where its card leads: its page here or, without one, the live site. */
    href: string;
    /** The card leaves veodar.com. */
    external: boolean;
  };
export type WorkCase = Work & Omit<CaseText, 'detail'> & { id: WorkPageId; site: string; detail: CaseText['detail'] & { shot: string } };

const texts: Record<Lang, WorkTexts> = { es: worksEs, en: worksEn };
const isCase = (id: WorkId): id is WorkPageId => (WORK_PAGE_IDS as readonly string[]).includes(id);

const build = (lang: Lang): Work[] =>
  meta.map((m) => {
    if (m.id === 'veodardental') return { ...m, ...texts[lang][m.id], href: PAGES.veodardental[lang], external: false };
    if (!isCase(m.id)) return { ...m, ...texts[lang][m.id], href: m.site!, external: true };
    const text = texts[lang][m.id];
    return { ...m, ...text, detail: { ...text.detail, shot: m.detailShot! }, href: workHref(m.id, lang), external: false };
  });
const all = { es: build('es'), en: build('en') };

export const worksFor = (lang: Lang) => all[lang];
export const workById = (id: string, lang: Lang) => all[lang].find((w) => w.id === id);
/** The works with a page of their own. */
export const casesFor = (lang: Lang) => all[lang].filter((w): w is WorkCase => isCase(w.id));

const FEATURED: WorkId[] = ['actualidad-almanzora', 'oveja-bohemia', 'veodardental'];
/** The works on the home page. */
export const featuredWorks = (lang: Lang) => FEATURED.map((id) => workById(id, lang)!);

/**
 * Works to show on a service page. Only cases: VeodarDental already has its own block on
 * the desktop apps page, and a card that leaves the site does not belong in that list.
 */
export const worksOfService = (service: string, lang: Lang) => casesFor(lang).filter((w) => w.services.includes(service));

/** The address of a live site as people write it: "ovejabohemia.com". */
export const siteName = (site: string) => new URL(site).hostname.replace(/^www\./, '');
