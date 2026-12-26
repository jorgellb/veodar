// The four tasks the visitor puts to work on the home page (home/Machines.astro). Each
// one is a machine that already exists on the site, run between two moments of its own
// clock: it works from `from` to `hold`, waits there for a decision and, if the visitor
// confirms, goes on to `end`. What the texts say is what the drawing shows at that moment.
// All the data is made up, and the page says so.
import type { Lang } from '../i18n';
import type { Service } from './services';

export type HomeTask = {
  id: string;
  /** Isometric figure: src/generated/<figure>.svg and src/iso/live/fig-<figure>.ts. */
  figure: string;
  /** Seconds of the figure's clock. */
  from: number;
  hold: number;
  end: number;
  speed: number;
  name: string;
  doing: string;
  proposes: string;
  done: string;
  returned: string;
};
type Meta = Pick<HomeTask, 'id' | 'figure' | 'from' | 'hold' | 'end' | 'speed'>;
type Words = Omit<HomeTask, keyof Meta>;

const meta: Meta[] = [
  { id: 'factura', figure: 'balance', from: 7, hold: 9.2, end: 10.3, speed: 0.8 },
  { id: 'pedido', figure: 'shelf', from: 7.4, hold: 11.5, end: 13.4, speed: 1 },
  { id: 'correo', figure: 'archive', from: 0.3, hold: 7.9, end: 9.5, speed: 1.5 },
  { id: 'cita', figure: 'frontdesk', from: 0.4, hold: 2.35, end: 6.9, speed: 0.8 },
];

const words: Record<Lang, Record<string, Words>> = {
  es: {
    factura: { name: 'Factura', doing: 'Compara el cobro del banco con la factura.', proposes: 'No cuadra: sobran 10\u00a0€. Propone apartarla.', done: 'Apartada. Lo has decidido tú.', returned: 'No se toca nada.' },
    pedido: { name: 'Pedido', doing: 'Se vende otra unidad. Descuenta el stock.', proposes: 'Quedan 3. Propone pedir 5 más.', done: 'Repuestas. Lo has decidido tú.', returned: 'No se pide nada.' },
    correo: { name: 'Correo', doing: 'Busca la respuesta en tus documentos.', proposes: 'Respuesta lista, con dos documentos que la apoyan.', done: 'Enviada. Lo has decidido tú.', returned: 'No se envía nada.' },
    cita: { name: 'Cita', doing: 'Alguien cancela la cita de las 10:30.', proposes: 'Propone ofrecer el hueco a quien va primero en la lista.', done: 'Hueco ocupado. Lo has decidido tú.', returned: 'El hueco se queda libre.' },
  },
  en: {
    factura: { name: 'Invoice', doing: 'It checks the bank payment against the invoice.', proposes: 'No match: €10 too much. It suggests setting it aside.', done: 'Set aside. You decided.', returned: 'Nothing changes.' },
    pedido: { name: 'Order', doing: 'Another unit is sold. It updates the stock.', proposes: '3 left. It suggests ordering 5 more.', done: 'Restocked. You decided.', returned: 'Nothing is ordered.' },
    correo: { name: 'Email', doing: 'It looks for the answer in your documents.', proposes: 'Reply ready, with two documents to back it up.', done: 'Sent. You decided.', returned: 'Nothing is sent.' },
    cita: { name: 'Booking', doing: 'Someone cancels the 10:30 appointment.', proposes: 'It suggests offering the slot to the first person on the waitlist.', done: 'Slot filled. You decided.', returned: 'The slot stays open.' },
  },
};

export const homeTasks = (lang: Lang): HomeTask[] => meta.map((m) => ({ ...m, ...words[lang][m.id] }));

/**
 * The machine on a service's card on the home page: the one of its own page, except for
 * AI automation. Its sorting line (`plant`) is moved by Plant.astro, with controls of its
 * own, so the card uses the switchboard that routes each message to a system.
 */
export const serviceMachine = (service: Pick<Service, 'figure'>) => (service.figure === 'plant' ? 'switchboard' : service.figure);
