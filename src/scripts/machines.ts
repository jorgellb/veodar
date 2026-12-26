// The machines the visitor sets going (home/Machines.astro and home/ServiceMachines.astro).
// Unlike Figure.astro, which loops on its own, here the page holds the clock: `bring` puts
// the drawing in its box, in the language of the page, and returns what moves it.
import type { Factory, Live } from '../iso/live/runtime';

const lives = import.meta.glob<{ default: Factory }>('../iso/live/fig-*.ts');
const motions = import.meta.glob<{ default: unknown }>('../generated/*.json');

/** Resolves to nothing if the drawing cannot be loaded: the texts work without it. */
export async function bring(box: HTMLElement, figure: string): Promise<Live | undefined> {
  const live = lives[`../iso/live/fig-${figure}.ts`];
  const motion = motions[`../generated/${figure}.json`];
  if (!live || !motion) return;
  try {
    const response = await fetch(`/figures/${document.documentElement.lang}/${figure}.svg`);
    if (!response.ok) return;
    const [svg, { default: create }, { default: M }] = await Promise.all([response.text(), live(), motion()]);
    box.innerHTML = svg;
    return create(box, M);
  } catch {
    return;
  }
}

export const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Runs `then` once, the first time the element comes this near the viewport. */
export const whenNear = (el: Element, then: () => void, rootMargin = '500px') =>
  new IntersectionObserver(
    (entries, io) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      io.disconnect();
      then();
    },
    { rootMargin },
  ).observe(el);

/** Seconds since the previous frame, capped so a pause never makes a machine jump. */
export const frameClock = () => {
  let last = 0;
  return {
    step: (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 1 / 24) : 1 / 60;
      last = now;
      return dt;
    },
    reset: () => (last = 0),
  };
};
