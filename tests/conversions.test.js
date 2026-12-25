// Conversions counted as page views (src/scripts/conversions.ts): which path each one
// gets, and that every installer on the download list has its own.
import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { vdDownloads } from '../src/data/veodardental';
import { downloadPath, sentPath, watchConversions } from '../src/scripts/conversions';

describe('paths', () => {
  it('names the page where the message was sent', () => {
    assert.equal(sentPath('/contacto/'), '/evento/contacto-enviado/contacto/');
    assert.equal(sentPath('/en/contact/'), '/evento/contacto-enviado/en-contact/');
    assert.equal(sentPath('/'), '/evento/contacto-enviado/inicio/');
  });

  it('tells every installer and page apart', () => {
    const pages = ['/programa-gestion-dental-gratis/', '/en/free-dental-software/'];
    const paths = Object.keys(vdDownloads).flatMap((file) => pages.map((page) => downloadPath(file, page)));
    assert.equal(new Set(paths).size, Object.keys(vdDownloads).length * pages.length);
    for (const path of paths) assert.match(path, /^\/evento\/descarga\/[a-z-]+\/[a-z-]+\/$/);
  });
});

describe('watchConversions', () => {
  const saved = { document: globalThis.document, location: globalThis.location };
  let counted;
  beforeEach(() => {
    counted = [];
    globalThis.document = new EventTarget();
    globalThis.location = { pathname: '/contacto/' };
    watchConversions((path) => counted.push(path));
  });
  afterEach(() => Object.assign(globalThis, saved));

  const click = (link) => {
    const event = new Event('click');
    Object.defineProperty(event, 'target', { value: { closest: (selector) => (selector === '[data-download]' ? link : null) } });
    document.dispatchEvent(event);
  };

  it('counts a message once the form says it was sent', () => {
    document.dispatchEvent(new Event('veo:sent'));
    assert.deepEqual(counted, ['/evento/contacto-enviado/contacto/']);
  });

  it('counts downloads and no other click', () => {
    click(null);
    click({ dataset: { download: 'exe' } });
    assert.deepEqual(counted, ['/evento/descarga/exe/contacto/']);
  });
});
