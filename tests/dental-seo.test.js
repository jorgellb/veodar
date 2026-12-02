// VeodarDental in search: "free" in the title and heading of its product page, the other
// ways people ask for a free dental program answered on the free page, and the two clinic
// terms (odontogram, periodontal chart) explained in the glossary and pointing to it.
// The built pages are checked by `npm run seo:audit`.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { vdFor } from '../src/data/veodardental.ts';
import { freeFor } from '../src/data/dental-gratis.ts';
import { h1KeyOf } from '../src/data/h1-keys.ts';
import { termById, termsFor } from '../src/data/glossary.ts';
import { alternatesOf, termHref } from '../src/i18n/index.ts';

describe('free, said where search engines read it', () => {
  it('names the program as free in the title and the heading of its product page', () => {
    assert.match(vdFor('es').title, /gratis/i);
    assert.match(vdFor('en').title, /free/i);
    assert.match(h1KeyOf('veodardental', 'es'), /gratis/i);
    assert.match(h1KeyOf('veodardental', 'en'), /free/i);
    assert.match(vdFor('es').description, /^Programa gratis/);
    assert.match(vdFor('en').description, /^Free/);
  });

  it('asks "is it free?" on the product page, in both languages', () => {
    assert.ok(vdFor('es').faq.some((item) => /gratis/i.test(item.q)), 'es');
    assert.ok(vdFor('en').faq.some((item) => /free/i.test(item.q)), 'en');
  });

  it('answers the other ways people ask for it on the free page', () => {
    const questions = (lang) => freeFor(lang).faq.map((item) => item.q).join(' ');
    // a dentist working alone, where to download it, whether updates are free too
    for (const pattern of [/dentista/i, /descarg/i, /actualizaciones/i]) assert.match(questions('es'), pattern);
    for (const pattern of [/dentist/i, /download/i, /updates/i]) assert.match(questions('en'), pattern);
  });
});

describe('dental terms in the glossary', () => {
  it('explains the odontogram and the periodontal chart, in both languages, with their own pages', () => {
    for (const id of ['odontograma', 'periodontograma']) {
      for (const lang of ['es', 'en']) {
        const term = termById(id, lang);
        assert.ok(term, `${id} (${lang})`);
        assert.equal(term.cat, 'salud');
        assert.ok(term.sectors.includes('salud'), `${id}: belongs to healthcare`);
        assert.match(term.use, /VeodarDental/, `${id} (${lang}): says where it shows up`);
      }
      const es = termHref(id, 'es');
      const en = termHref(id, 'en');
      assert.deepEqual(alternatesOf(es), { es, en });
    }
    assert.equal(termHref('odontograma', 'en'), '/en/glossary/odontogram/');
    assert.equal(termHref('periodontograma', 'en'), '/en/glossary/periodontal-chart/');
  });

  it('keeps both languages with the same terms', () => {
    assert.deepEqual(
      termsFor('es').map((term) => term.id),
      termsFor('en').map((term) => term.id),
    );
  });
});
