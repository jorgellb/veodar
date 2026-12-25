// The date each group of pages last changed in substance. The sitemap's <lastmod>,
// the schema.org dateModified and the visible "Actualizado" line all read from here,
// so search engines get one consistent, truthful signal. Bump a date only when that
// content really changes; a rebuild alone should not make every page look new.
export const UPDATED = {
  home: '2026-12-25',
  services: '2026-11-10',
  tech: '2026-11-11',
  sectors: '2026-12-02',
  pages: '2026-11-10',
  glossary: '2026-12-02',
  local: '2026-11-10',
  legal: '2026-12-25',
  veodardental: '2026-12-02',
  dentalGratis: '2026-12-02',
  dentalCambio: '2026-12-02',
  // The comparisons (src/data/comparisons.ts): published and last changed.
  comparisons: '2026-12-02',
  // The works (src/data/works.ts), published on this date.
  works: '2026-12-25',
} as const;
export type UpdatedKey = keyof typeof UPDATED;

// Pages that changed after the rest of their group.
const SERVICE_UPDATED: Record<string, string> = {
  'aplicaciones-moviles': '2026-12-02',
  // 2026-11-14: VeodarDental, our own desktop product, shown as a case.
  'aplicaciones-escritorio': '2026-11-14',
  // 2026-12-02: the search words over the headline (src/data/h1-keys.ts), and on the
  // mobile apps page an answer that now names the progressive web app.
  'configuradores-3d': '2026-12-02',
  'desarrollo-creativo': '2026-12-02',
  'identidad-de-marca': '2026-12-02',
  // 2026-12-25: the published projects where each of these services can be seen.
  'automatizaciones-ia': '2026-12-25',
  'desarrollo-web': '2026-12-25',
  'diseno-web': '2026-12-25',
  'rediseno-web': '2026-12-25',
  'seo-y-visibilidad': '2026-12-25',
};
/** The date a service page last changed in substance. */
export const serviceUpdated = (id: string) => SERVICE_UPDATED[id] ?? UPDATED.services;

// Sector pages that changed after the rest. On 2026-12-02 every sector page gained the
// search words over its headline and links from its systems to the glossary (healthcare
// also an answer about VeodarDental), so none is ahead of the group date right now.
const SECTOR_UPDATED: Record<string, string> = {};
/** The date a sector page last changed in substance. */
export const sectorUpdated = (id: string) => SECTOR_UPDATED[id] ?? UPDATED.sectors;
