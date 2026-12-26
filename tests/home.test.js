// The home page: the four machines the visitor puts to work (src/data/home-tasks.ts)
// and the machine on each service card. Everything named here has to exist already
// drawn (src/generated/) and with its movement (src/iso/live/).
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { homeTasks, serviceMachine } from '../src/data/home-tasks.ts';
import { servicesFor } from '../src/data/services.ts';

const LANGS = ['es', 'en'];
const at = (path) => new URL(`../src/${path}`, import.meta.url);
const ready = (figure) => existsSync(at(`generated/${figure}.svg`)) && existsSync(at(`generated/${figure}.json`)) && existsSync(at(`iso/live/fig-${figure}.ts`));

describe('home machines', () => {
  it('offers the same four tasks in both languages, each with its own machine', () => {
    const [es, en] = LANGS.map(homeTasks);
    assert.deepEqual(es.map((t) => t.id), ['factura', 'pedido', 'correo', 'cita']);
    assert.deepEqual(en.map((t) => t.id), es.map((t) => t.id));
    assert.equal(new Set(es.map((t) => t.figure)).size, 4);
    for (const task of es) assert.ok(ready(task.figure), `${task.figure} is not drawn or does not move`);
  });

  it('starts, waits for a decision and ends, in that order', () => {
    for (const t of homeTasks('es')) assert.ok(t.from < t.hold && t.hold < t.end && t.speed > 0, t.id);
  });

  it('says every step in both languages, and never the same text in the two', () => {
    const [es, en] = LANGS.map(homeTasks);
    es.forEach((task, i) => {
      for (const key of ['name', 'doing', 'proposes', 'done', 'returned']) {
        assert.ok(task[key].trim() && en[i][key].trim(), `${task.id}.${key}`);
        assert.notEqual(task[key], en[i][key], `${task.id}.${key} is not translated`);
      }
    });
  });

  it('gives every service a machine that moves', () => {
    for (const lang of LANGS) for (const s of servicesFor(lang)) assert.ok(ready(serviceMachine(s)), `${s.slug}: ${serviceMachine(s)}`);
  });
});

describe('home headings', () => {
  it('are set in one style, with no word apart', () => {
    for (const file of ['views/Home', ...['Hero', 'Machines', 'Pillars', 'Works', 'Process', 'Sectors', 'Principles'].map((n) => `components/home/${n}`)])
      assert.doesNotMatch(readFileSync(at(`${file}.astro`), 'utf8'), /<em[\s>]/, file);
  });
});
