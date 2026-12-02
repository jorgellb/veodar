// SEO that the copy alone does not guarantee: the search words in the main heading of
// the pages whose headline is a brand line, and the system names of each sector and
// service linked to the glossary term that explains them.
// The built pages are checked by `npm run seo:audit`.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { H1_KEY_IDS, h1KeyOf } from '../src/data/h1-keys.ts';
import { termOfStack } from '../src/data/glossary.ts';
import { sectorsFor } from '../src/data/sectors.ts';
import { servicesFor } from '../src/data/services.ts';

const LANGS = ['es', 'en'];

describe('the keyword line of the main heading', () => {
  it('exists for the home, the indexes, contact, pricing and the dental product', () => {
    for (const id of ['home', 'servicios', 'sectores', 'glosario', 'contacto', 'precios', 'veodardental']) {
      for (const lang of LANGS) assert.ok(h1KeyOf(id, lang), `${id} (${lang})`);
    }
  });

  it('exists for every sector, in both languages', () => {
    for (const lang of LANGS) {
      for (const sector of sectorsFor(lang)) assert.ok(h1KeyOf(`sector:${sector.id}`, lang), `${sector.id} (${lang})`);
    }
  });

  it('exists for the services whose headline does not say what they are', () => {
    for (const slug of ['configuradores-3d', 'desarrollo-creativo', 'diseno-web', 'identidad-de-marca', 'seo-y-visibilidad']) {
      for (const lang of LANGS) assert.ok(h1KeyOf(`service:${slug}`, lang), `${slug} (${lang})`);
    }
  });

  it('names only pages that exist', () => {
    const fixed = new Set(['home', 'servicios', 'sectores', 'glosario', 'contacto', 'precios', 'veodardental', 'dentalCambio']);
    const sectors = new Set(sectorsFor('es').map((s) => `sector:${s.id}`));
    const services = new Set(servicesFor('es').map((s) => `service:${s.slug}`));
    for (const id of H1_KEY_IDS) assert.ok(fixed.has(id) || sectors.has(id) || services.has(id), id);
  });

  it('reads as a heading: sentence case, short, and not a copy of the headline under it', () => {
    for (const id of H1_KEY_IDS) {
      for (const lang of LANGS) {
        const key = h1KeyOf(id, lang);
        assert.ok(key.length >= 20 && key.length <= 64, `${id} (${lang}) is ${key.length} characters`);
        assert.match(key, /^[\p{Lu}0-9]/u, `${id} (${lang}) starts with a capital`);
        assert.doesNotMatch(key, /[.:]$/, `${id} (${lang}) has no final stop`);
        // English title case ("Software And AI For…") is for titles, not for this line.
        if (lang === 'en') assert.ok(!/ (For|And|With|The|Of) /.test(key), `${id} (en) is in sentence case`);
      }
    }
  });

  it('carries the words of the sector a sector page is about', () => {
    for (const sector of sectorsFor('es')) {
      const key = h1KeyOf(`sector:${sector.id}`, 'es').toLowerCase();
      assert.ok(key.startsWith('software e ia para'), `${sector.id}: ${key}`);
    }
    for (const sector of sectorsFor('en')) {
      const key = h1KeyOf(`sector:${sector.id}`, 'en').toLowerCase();
      assert.ok(key.startsWith('software and ai for'), `${sector.id}: ${key}`);
    }
  });
});

describe('system names linked to the glossary', () => {
  it('finds the term behind a sector system name, in each language', () => {
    const cases = [
      ['MES', 'es', 'mes'],
      ['SCADA', 'en', 'scada'],
      ['OPC UA', 'es', 'opc-ua'],
      ['SGA', 'es', 'sga'],
      ['WMS', 'en', 'sga'],
      ['TPV', 'es', 'tpv'],
      ['POS', 'en', 'tpv'],
      ['FUNDAE', 'es', 'fundae'],
      ['FUNDAE', 'en', 'fundae'],
      ['LexNET', 'es', 'lexnet'],
      ['GS1-128', 'en', 'gs1-128'],
      ['PMS', 'es', 'pms'],
      ['Channel manager', 'es', 'channel-manager'],
      ['Open banking (PSD2)', 'es', 'psd2-open-banking'],
      ['Proveedor KYC', 'es', 'kyc'],
      ['KYC provider', 'en', 'kyc'],
      ['SES.HOSPEDAJES', 'es', 'registro-de-viajeros'],
      ['Core Web Vitals', 'es', 'core-web-vitals'],
      ['Schema.org', 'en', 'datos-estructurados'],
      ['llms.txt', 'es', 'llms-txt'],
      ['MCP', 'es', 'mcp'],
    ];
    for (const [label, lang, id] of cases) assert.equal(termOfStack(label, lang), id, `${label} (${lang})`);
  });

  it('leaves products and generic words alone', () => {
    for (const label of ['Stripe', 'Business Central', 'Power BI', 'ERP', 'CRM', 'Moodle', 'Figma', 'Contenido']) {
      for (const lang of LANGS) assert.equal(termOfStack(label, lang), undefined, `${label} (${lang})`);
    }
  });
});

describe('what the organization says it knows about', () => {
  it('names every technology that has a page of its own', async () => {
    const { organizationLd } = await import('../src/data/site.ts');
    const { techsFor } = await import('../src/data/technologies.ts');
    const en = techsFor('en');
    // Proper names only: the same in both languages (not "IA generativa" or "Signed updates").
    const names = techsFor('es').filter((tech, i) => tech.name === en[i].name).map((tech) => tech.name);
    for (const name of names) assert.ok(organizationLd.knowsAbout.includes(name), name);
  });
});
