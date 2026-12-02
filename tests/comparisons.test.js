// Comparisons: the pages that answer "X or Y?" (Tauri or Electron, native or
// cross-platform…). Their routes in both languages, the length of what a result page
// shows, and what the copy may say: no invented figures, prices or promises, and only
// links to pages that exist. The built pages are checked by `npm run seo:audit`.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { COMPARISON_IDS, comparisonsFor } from '../src/data/comparisons.ts';
import { alternatesOf, compareHref, PAGES } from '../src/i18n/index.ts';
import { techsFor } from '../src/data/technologies.ts';
import { servicesFor } from '../src/data/services.ts';
import { termsFor } from '../src/data/glossary.ts';

const LANGS = ['es', 'en'];
const SUFFIX = ' | Veodar'.length;

describe('comparison routes', () => {
  it('has an index in each language', () => {
    assert.deepEqual(PAGES.comparativas, { es: '/comparativas/', en: '/en/comparisons/' });
  });

  it('gives each comparison a path in each language, paired both ways', () => {
    assert.deepEqual(COMPARISON_IDS, [
      'tauri-o-electron',
      'app-nativa-o-multiplataforma',
      'app-o-web-progresiva',
      'software-a-medida-o-estandar',
      'wordpress-o-astro',
      'react-o-nextjs',
      'nodejs-o-python',
      'dotnet-o-tauri',
    ]);
    for (const id of COMPARISON_IDS) {
      const es = compareHref(id, 'es');
      const en = compareHref(id, 'en');
      assert.match(es, /^\/comparativas\/[a-z0-9-]+\/$/);
      assert.match(en, /^\/en\/comparisons\/[a-z0-9-]+\/$/);
      assert.deepEqual(alternatesOf(es), { es, en });
      assert.deepEqual(alternatesOf(en), { es, en });
    }
    assert.equal(compareHref('tauri-o-electron', 'en'), '/en/comparisons/tauri-vs-electron/');
    assert.equal(compareHref('wordpress-o-astro', 'en'), '/en/comparisons/wordpress-vs-astro/');
    assert.equal(compareHref('dotnet-o-tauri', 'es'), '/comparativas/dotnet-o-tauri/');
  });
});

describe('comparison copy', () => {
  for (const lang of LANGS) {
    const all = comparisonsFor(lang);

    it(`${lang}: has every comparison, in the same order`, () => {
      assert.deepEqual(
        all.map((c) => c.id),
        COMPARISON_IDS,
      );
    });

    it(`${lang}: titles and descriptions fit a result page and are unique`, () => {
      for (const c of all) {
        assert.ok(c.title.length + SUFFIX >= 30 && c.title.length + SUFFIX <= 62, `${c.id} title is ${c.title.length + SUFFIX}`);
        assert.ok(c.description.length >= 110 && c.description.length <= 160, `${c.id} description is ${c.description.length}`);
      }
      for (const key of ['title', 'description', 'h1']) assert.equal(new Set(all.map((c) => c[key])).size, all.length, `${key} repeated`);
    });

    it(`${lang}: answers first, then compares side by side`, () => {
      for (const c of all) {
        assert.ok(c.short.text.length > 160, `${c.id}: the short answer says something`);
        assert.equal(c.options.length, 2, `${c.id}: two options`);
        assert.ok(c.table.rows.length >= 6, `${c.id}: at least six criteria`);
        for (const row of c.table.rows) assert.equal(row.length, 3, `${c.id}: a row is [criterion, first, second]`);
        for (const side of c.pick) assert.ok(side.items.length >= 3, `${c.id}: when to choose each one`);
        assert.ok(c.sections.length >= 2, `${c.id}: sections`);
        assert.ok(c.faq.length >= 4, `${c.id}: questions`);
        for (const item of c.faq) {
          assert.match(item.q, /\?$/, `${c.id}: a question ends in "?"`);
          assert.ok(item.a.length > 80, `${c.id}: an answer says something`);
        }
      }
    });

    it(`${lang}: promises nothing the studio cannot back`, () => {
      const banned = /\b(garantizamos|100 ?%|€|\$\d|en \d+ (días|semanas)|in \d+ (days|weeks)|we guarantee|nuestros clientes dicen|our clients say|el mejor|the best)\b/i;
      for (const c of all) assert.ok(!banned.test(JSON.stringify(c)), c.id);
    });
  }

  it('says the same number of things in both languages', () => {
    const [es, en] = LANGS.map(comparisonsFor);
    es.forEach((c, i) => {
      const o = en[i];
      assert.equal(o.table.rows.length, c.table.rows.length, `${c.id}: rows`);
      assert.equal(o.sections.length, c.sections.length, `${c.id}: sections`);
      assert.equal(o.faq.length, c.faq.length, `${c.id}: questions`);
      o.pick.forEach((side, j) => assert.equal(side.items.length, c.pick[j].items.length, `${c.id}: pick ${j}`));
    });
  });

  it('links only to technologies, services and glossary terms that exist', () => {
    const techs = new Set(techsFor('es').map((t) => t.id));
    const services = new Set(servicesFor('es').map((s) => s.slug));
    const terms = new Set(termsFor('es').map((t) => t.id));
    for (const c of comparisonsFor('es')) {
      for (const id of c.techs) assert.ok(techs.has(id), `${c.id}: technology ${id}`);
      for (const id of c.services) assert.ok(services.has(id), `${c.id}: service ${id}`);
      for (const id of c.terms) assert.ok(terms.has(id), `${c.id}: term ${id}`);
      assert.ok(c.services.length >= 1, `${c.id}: hangs from a service`);
    }
  });
});

describe('comparisons in running text', () => {
  it('link the question they answer, in each language, before the names inside it', async () => {
    const { linkify, startLinks } = await import('../src/i18n/links.ts');
    const cases = [
      ['es', 'La comparativa Tauri o Electron lo repasa.', '/comparativas/tauri-o-electron/'],
      ['es', 'Lo explicamos en software a medida o estándar.', '/comparativas/software-a-medida-o-estandar/'],
      ['en', 'Our Tauri vs Electron comparison goes through it.', '/en/comparisons/tauri-vs-electron/'],
      ['en', 'Our app vs progressive web app comparison has the detail.', '/en/comparisons/app-vs-progressive-web-app/'],
      ['es', 'La comparativa WordPress o Astro lo repasa.', '/comparativas/wordpress-o-astro/'],
      ['es', 'Más en la comparativa .NET o Tauri.', '/comparativas/dotnet-o-tauri/'],
      ['en', 'Our React vs Next.js comparison goes further.', '/en/comparisons/react-vs-nextjs/'],
      ['en', 'Our Node.js vs Python comparison sets out the criteria.', '/en/comparisons/nodejs-vs-python/'],
    ];
    for (const [lang, text, href] of cases) {
      const page = `/test-${lang}-${href}`;
      startLinks(page);
      assert.ok(linkify(text, lang, page, 1).includes(`href="${href}"`), `${lang}: ${text}`);
    }
  });
});
