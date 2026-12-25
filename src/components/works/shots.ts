// The screenshots of the works, by the path src/data/works.ts gives them (inside
// src/assets/). Taken from the live sites at 1440×900; VeodarDental's is one of its own.
import type { ImageMetadata } from 'astro';
import agenda from '../../assets/veodardental/agenda.png';

const files = import.meta.glob<{ default: ImageMetadata }>('../../assets/trabajos/*.jpg', { eager: true });
const shots: Record<string, ImageMetadata> = {
  'veodardental/agenda.png': agenda,
  ...Object.fromEntries(Object.entries(files).map(([path, file]) => [path.replace('../../assets/', ''), file.default])),
};

export const shotOf = (path: string): ImageMetadata => {
  const shot = shots[path];
  if (!shot) throw new Error(`No screenshot at src/assets/${path}`);
  return shot;
};
