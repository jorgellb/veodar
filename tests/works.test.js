// Works: the projects the studio shows (/trabajos/). Four have a page of their own,
// VeodarDental links to the one it already had and four are a card with a link to the
// live site. Their routes, the length of what a result page shows, and what the copy may
// say: only what can be seen on the site itself, so no results, opinions or prices.
// The built pages are checked by `npm run seo:audit`.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, it } from 'node:test';
import { WORK_IDS, casesFor, featuredWorks, workById, worksFor, worksOfService } from '../src/data/works.ts';
import { alternatesOf, PAGES, WORK_PAGE_IDS, workHref } from '../src/i18n/index.ts';
import { sectorsFor } from '../src/data/sectors.ts';
import { servicesFor } from '../src/data/services.ts';
import { techsFor } from '../src/data/technologies.ts';
import { termsFor } from '../src/data/glossary.ts';

const LANGS = ['es', 'en'];
const SUFFIX = ' | Veodar'.length;
const CASES = ['actualidad-almanzora', 'oveja-bohemia', 'pets-drawings', 'clinica-dental-koral'];

describe('work routes', () => {
  it('has an index in each language', () => {
    assert.deepEqual(PAGES.trabajos, { es: '/trabajos/', en: '/en/work/' });
    assert.deepEqual(alternatesOf('/trabajos/'), PAGES.trabajos);
  });

  it('gives each case a path in each language, paired both ways', () => {
    assert.deepEqual([...WORK_PAGE_IDS], CASES);
    for (const id of CASES) {
      const es = workHref(id, 'es');
      const en = workHref(id, 'en');
      assert.equal(es, `/trabajos/${id}/`);
      assert.equal(en, `/en/work/${id}/`);
      assert.deepEqual(alternatesOf(es), { es, en });
      assert.deepEqual(alternatesOf(en), { es, en });
    }
  });

  it('has no page for a work that is only a card', () => {
    for (const id of ['oteo-dental', 'veodardental', 'toString']) {
      assert.equal(alternatesOf(`/trabajos/${id}/`), null, id);
      assert.equal(alternatesOf(`/en/work/${id}/`), null, id);
    }
  });
});

describe('the list of works', () => {
  it('is the nine agreed, in the same order in both languages', () => {
    assert.deepEqual(WORK_IDS, ['actualidad-almanzora', 'oveja-bohemia', 'veodardental', 'pets-drawings', 'clinica-dental-koral', 'oteo-dental', 'taller-el-pinon', 'excavaciones-tripiana', 'murcia-production-service']);
    for (const lang of LANGS) assert.deepEqual(worksFor(lang).map((w) => w.id), WORK_IDS);
  });

  it('sends every card somewhere: its page here, or the live site over https', () => {
    for (const lang of LANGS) {
      for (const work of worksFor(lang)) {
        if (CASES.includes(work.id)) assert.equal(work.href, workHref(work.id, lang), work.id);
        else if (work.id === 'veodardental') assert.equal(work.href, PAGES.veodardental[lang]);
        else {
          assert.ok(work.external, `${work.id} opens the live site`);
          assert.equal(work.href, work.site);
        }
        if (work.site) assert.match(work.site, /^https:\/\/[a-z.]+\/$/, work.id);
        assert.ok(work.site || work.id === 'veodardental', `${work.id} has a live site`);
      }
    }
  });

  it('has the screenshots it shows, each described in both languages', () => {
    for (const lang of LANGS) {
      for (const work of worksFor(lang)) {
        assert.ok(existsSync(new URL(`../src/assets/${work.shot}`, import.meta.url)), `${work.id}: ${work.shot}`);
        assert.ok(work.shotAlt.length >= 30, `${work.id} (${lang}): alt`);
      }
      for (const work of casesFor(lang)) {
        assert.ok(existsSync(new URL(`../src/assets/${work.detail.shot}`, import.meta.url)), `${work.id}: ${work.detail.shot}`);
        assert.ok(work.detail.alt.length >= 30, `${work.id} (${lang}): detail alt`);
      }
    }
  });

  it('links only to services, technologies, sectors and terms that exist', () => {
    const services = new Set(servicesFor('es').map((s) => s.slug));
    const techs = new Set(techsFor('es').map((t) => t.id));
    const sectors = new Set(sectorsFor('es').map((s) => s.id));
    const terms = new Set(termsFor('es').map((t) => t.id));
    for (const work of worksFor('es')) {
      assert.ok(work.services.length >= 1, `${work.id}: hangs from a service`);
      for (const id of work.services) assert.ok(services.has(id), `${work.id}: service ${id}`);
      for (const id of work.techs) assert.ok(techs.has(id), `${work.id}: technology ${id}`);
      for (const id of work.terms) assert.ok(terms.has(id), `${work.id}: term ${id}`);
      if (work.sector) assert.ok(sectors.has(work.sector), `${work.id}: sector ${work.sector}`);
    }
  });

  it('puts on the home page the newspaper, the shop and our own program', () => {
    for (const lang of LANGS) assert.deepEqual(featuredWorks(lang).map((w) => w.id), ['actualidad-almanzora', 'oveja-bohemia', 'veodardental']);
  });

  it('gives a service only works with a page here, and AI automation has some', () => {
    for (const lang of LANGS) {
      for (const service of servicesFor(lang)) {
        for (const work of worksOfService(service.slug, lang)) assert.ok(!work.external, `${service.slug}: ${work.id}`);
      }
      assert.deepEqual(worksOfService('automatizaciones-ia', lang).map((w) => w.id), ['actualidad-almanzora', 'oveja-bohemia']);
      // The desktop apps page already shows VeodarDental in a block of its own.
      assert.deepEqual(worksOfService('aplicaciones-escritorio', lang), []);
    }
  });
});

describe('work copy', () => {
  for (const lang of LANGS) {
    it(`${lang}: titles and descriptions fit a result page and are unique`, () => {
      const cases = casesFor(lang);
      assert.deepEqual(cases.map((w) => w.id), CASES);
      for (const w of cases) {
        assert.ok(w.title.length + SUFFIX >= 30 && w.title.length + SUFFIX <= 62, `${w.id} title is ${w.title.length + SUFFIX}`);
        assert.ok(w.description.length >= 110 && w.description.length <= 160, `${w.id} description is ${w.description.length}`);
      }
      for (const key of ['title', 'description', 'h1', 'lead', 'card']) assert.equal(new Set(cases.map((w) => w[key])).size, cases.length, `${key} repeated`);
    });

    it(`${lang}: every case says where it started, what was built and what it is made with`, () => {
      for (const w of casesFor(lang)) {
        assert.ok(w.start.p.join(' ').length > 200, `${w.id}: the starting point`);
        assert.ok(w.built.items.length >= 4, `${w.id}: what was built`);
        for (const item of w.built.items) assert.ok(item.p.length > 70, `${w.id}: ${item.h}`);
        assert.ok(w.facts.length >= 3, `${w.id}: facts`);
      }
    });

    it(`${lang}: claims no results, opinions or prices, and calls nobody a client`, () => {
      const banned = /(garantizamos|we guarantee|100 ?%|€|\$\d|\bclientes?\b|\bclients?\b|el mejor|the best\b|\d+ ?% (más|menos|more|less|faster)|ventas subieron|sales grew|opiniones de|testimoni)/i;
      for (const w of worksFor(lang)) {
        const found = JSON.stringify(w).match(banned);
        assert.ok(!found, `${w.id}: ${found?.[0]}`);
      }
    });
  }

  it('says the same number of things in both languages', () => {
    const en = casesFor('en');
    casesFor('es').forEach((w, i) => {
      assert.equal(en[i].start.p.length, w.start.p.length, `${w.id}: starting point`);
      assert.equal(en[i].built.items.length, w.built.items.length, `${w.id}: built`);
      assert.equal(en[i].facts.length, w.facts.length, `${w.id}: facts`);
    });
  });

  it('finds a work by its id, and nothing for one that does not exist', () => {
    assert.equal(workById('oveja-bohemia', 'es').name, 'Oveja Bohemia');
    assert.equal(workById('no-existe', 'es'), undefined);
  });
});
