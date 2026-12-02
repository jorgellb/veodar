// The guide for clinics that want to leave their dental program: how VeodarDental brings
// patients, treatments, quotes, appointments, payments, balances and documents across.
// Everything here comes from the program's own migration guide (docs/migracion.md in
// jorgellb/veodardental, 13/11/2026, shipped in 0.2.1). What that guide has not checked
// with real data (the rest of GESDEN's tables, other programs' exports) is not promised:
// those columns are assigned by hand and the dry run reports what it cannot read.
import type { Lang } from '../i18n';
import type { Block, Faq } from './pages';

export type SwitchText = {
  /** <title> without the site name. */
  title: string;
  description: string;
  crumb: string;
  kicker: string;
  /** The claim under the keyword line (src/data/h1-keys.ts). */
  h1: string;
  lead: string;
  sceneTitle: string;
  blocks: Block[];
  faq: Faq[];
  deliverablesTitle: string;
  deliverables: string[];
  crossKicker: string;
  crossTitle: string;
  cross: { anchor: string; text: string }[];
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
};

const es: SwitchText = {
  title: 'Cómo cambiar de programa de gestión dental',
  description:
    'Cómo pasar pacientes, citas, presupuestos, cobros y saldos de tu programa dental, GESDEN incluido, a VeodarDental, con un simulacro previo que lo cuadra todo.',
  crumb: 'Cambiar de programa',
  kicker: 'Guía · VeodarDental',
  h1: 'Con un simulacro antes de tocar nada.',
  lead: 'Cambiar de programa de gestión dental es traer pacientes, tratamientos, presupuestos, citas, cobros y saldos sin perder ninguno. En VeodarDental se hace leyendo el programa anterior sin modificarlo, desde un Excel, un CSV o su base de datos SQL Server, como la de GESDEN, y con un simulacro que compara pacientes, deuda y citas antes de importar nada.',
  sceneTitle: 'Clasificadora de registros',
  blocks: [
    {
      id: 'que-se-trae',
      nav: 'Qué se trae',
      heading: 'Qué datos pasan de un programa a otro',
      paragraphs: [
        'Siete clases de datos: pacientes, tratamientos, presupuestos, citas, cobros, saldos y documentos. De cada paciente llegan sus datos de contacto, su número de historia, la mutua o tarifa, las alertas médicas y alergias y, si lo tiene, el responsable que paga, como el padre de un menor.',
        'Los tratamientos hechos llegan como historia: cerrados, sin gastar material y sin volver a facturarse ni a liquidarse a la mutua. Los pendientes son trabajo para el programa nuevo y se facturan cuando se hagan. Las citas pasadas quedan finalizadas; las futuras, con su recordatorio. Los cobros conservan el recibo del programa anterior y no descuadran la caja del día.',
        'Los documentos y las radiografías no se copian: se guarda la ruta de cada fichero, que se queda donde estaba, y el informe avisa de cuántos no están en ese ordenador.',
      ],
    },
    {
      id: 'desde-donde',
      nav: 'Desde dónde',
      heading: 'Desde GESDEN, desde un Excel o desde cualquier programa',
      paragraphs: [
        'Casi todos los programas dentales exportan a Excel o CSV. VeodarDental lee Excel (.xlsx, .xls), OpenDocument (.ods) y texto (.csv, .txt), y reconoce cada hoja de una carpeta por su nombre: la que contiene «pacient» son los pacientes; «cita», las citas; «cobro» o «pago», los cobros.',
        'Si el programa anterior guarda sus datos en SQL Server, como GESDEN, se leen directamente sus tablas o consultas, desde SQL Server 2008. Las columnas de los pacientes de GESDEN se reconocen solas; las del resto de tablas se asignan en el asistente, a mano o con un perfil guardado, y el simulacro dice qué filas no entiende.',
        'El programa anterior nunca se modifica: los ficheros se abren solo para leer y en la base de datos solo se hacen consultas de lectura. Pase lo que pase con el cambio, la clínica conserva su programa de siempre tal como estaba.',
      ],
    },
    {
      id: 'simulacro',
      nav: 'El simulacro',
      heading: 'El simulacro: comprobarlo todo antes de cambiar',
      paragraphs: [
        'El simulacro hace la importación entera sobre una copia y no cambia nada. Su informe da, por clase de dato, cuántas filas hay, cuántas son nuevas, cuántas ya estaban y cuántas no se pueden importar, cada una con su número de fila y el motivo: «el paciente S9 no está en la hoja de pacientes», «hora no válida».',
        'Después concilia el programa anterior con VeodarDental: pacientes, deuda, citas futuras, presupuestos abiertos y tratamientos pendientes, y lista los pacientes que no cuadran con lo que no cuadra. Ninguna fila se pierde: o se importa, o ya estaba, o sale en el informe.',
        'Solo se importa lo que dice el último simulacro; si los datos cambian, hay que repetirlo. Antes de importar se hace una copia de seguridad, y la importación queda en el registro de actividad.',
      ],
    },
    {
      id: 'duplicados',
      nav: 'Duplicados y deudas',
      heading: 'Pacientes repetidos y deudas que no cuadran',
      paragraphs: [
        'Un paciente que llega se parece a uno que ya estaba si coinciden el nombre y el NIF, el nombre y la fecha de nacimiento, o solo el NIF. Para cada caso se decide no importarlo, unirlo al que ya estaba o crearlo aparte. Dos personas nunca se unen solo por compartir NIF, como un hijo que usa el de su madre.',
        'La deuda se calcula con los tratamientos hechos menos los cobros importados y se compara, paciente a paciente, con la hoja de saldos del programa anterior. Si no coinciden, se puede apuntar un ajuste por la diferencia, una vez por paciente, que no cuenta como cobro ni como producción y no se factura.',
      ],
    },
    {
      id: 'repetir',
      nav: 'Repetir',
      heading: 'Se puede repetir sin duplicar nada',
      paragraphs: [
        'Cada registro importado guarda de qué programa, tabla y fila viene. Por eso una importación cortada, o hecha por partes, se termina repitiéndola entera: lo que ya estaba cuenta como «ya estaba» y no se duplica, aunque las filas vengan en otro orden.',
        'Eso permite preparar el cambio con calma: un primer simulacro con una exportación de prueba, las columnas corregidas y, el día del cambio, el mismo simulacro con los datos de ese día. La importación se hace con los demás ordenadores de la clínica cerrados.',
      ],
    },
    {
      id: 'quien',
      nav: 'Quién lo hace',
      heading: 'Hacerlo tú o pedírnoslo',
      paragraphs: [
        'El asistente viene en el programa gratis, en Configuración › Importar datos › Migración completa desde otro programa. Una clínica con alguien que se maneje con hojas de cálculo puede hacer el cambio sola, sin pagar nada.',
        'Si prefieres que lo hagamos nosotros, es parte del trabajo que se paga: con una exportación de tu programa hacemos el simulacro, te enseñamos el informe y solo cambiamos cuando cuadran los recuentos y los totales, saldos incluidos. Te lo presupuestamos por escrito después de verla.',
      ],
    },
  ],
  faq: [
    { q: '¿Puedo pasar mis datos desde GESDEN?', a: 'Sí. VeodarDental lee la base de datos de GESDEN en SQL Server sin modificarla. Las columnas de sus pacientes se reconocen solas; las de citas, cobros, saldos o historia se asignan en el asistente, y el simulacro dice qué filas no entiende antes de importar nada.' },
    { q: '¿Y desde otro programa dental?', a: 'Desde cualquiera que exporte a Excel, OpenDocument o CSV, o que guarde sus datos en SQL Server. Cada hoja se asigna columna a columna, y la asignación se puede guardar como perfil para repetirla.' },
    { q: '¿Se modifica o se borra algo en el programa anterior?', a: 'No. Los ficheros se abren solo para leer y en la base de datos solo se hacen consultas de lectura. El programa anterior queda exactamente como estaba.' },
    { q: '¿Se pasan las radiografías y los documentos?', a: 'Se pasa la referencia a cada fichero, con su paciente, su fecha y su tipo: panorámica, periapical, foto, TAC, escaneado 3D o documento. El fichero se queda en su carpeta y el informe avisa de los que no encuentra.' },
    { q: '¿Qué pasa si la importación se corta a medias?', a: 'Se repite entera. Cada registro sabe de qué programa y de qué fila viene, así que lo ya importado no se duplica.' },
    { q: '¿Cuánto cuesta cambiar de programa?', a: 'Si lo haces tú con el asistente, nada: viene en el programa gratis. Si quieres que lo hagamos nosotros, es trabajo que se paga y te lo presupuestamos por escrito después de ver tu exportación.' },
  ],
  deliverablesTitle: 'Qué dice el informe del simulacro',
  deliverables: [
    'Por clase de dato: filas nuevas, las que ya estaban y las que no entran',
    'Cada fila que no entra, con su número y el motivo',
    'Pacientes, deuda, citas futuras y presupuestos abiertos, conciliados',
    'Los pacientes que no cuadran, con lo que no cuadra',
    'Los documentos que no están en ese ordenador',
  ],
  crossKicker: 'VeodarDental',
  crossTitle: 'Antes y después del cambio',
  cross: [
    { anchor: 'Programa de gestión dental gratis', text: 'Descárgalo para Windows, Mac o Linux y prueba el simulacro con tus datos.' },
    { anchor: 'VeodarDental por dentro', text: 'Agenda, ficha, odontograma, cobros y facturas, pantalla a pantalla.' },
    { anchor: 'Software para clínicas', text: 'Qué más hacemos para clínicas y centros de salud.' },
  ],
  ctaTitle: '¿Lo probamos con una exportación de tu programa?',
  ctaText: 'Descarga VeodarDental gratis y haz el simulacro tú, o escríbenos y lo hacemos con tu exportación.',
  ctaLabel: 'Descargar gratis',
};

const en: SwitchText = {
  title: 'How to Switch Dental Practice Management Software',
  description:
    'How to move patients, appointments, treatment plans, payments and balances from your dental program, GESDEN included, to VeodarDental, after a dry run.',
  crumb: 'Switching software',
  kicker: 'Guide · VeodarDental',
  h1: 'With a dry run before any change.',
  lead: 'Switching dental practice software means bringing across patients, treatments, treatment plans, appointments, payments and balances without losing any. VeodarDental does it by reading the previous program without changing it, from an Excel file, a CSV or its SQL Server database, such as GESDEN’s, and with a dry run that compares patients, debt and appointments before importing anything.',
  sceneTitle: 'Record sorter',
  blocks: [
    {
      id: 'que-se-trae',
      nav: 'What moves',
      heading: 'What data moves from one program to the other',
      paragraphs: [
        'Seven kinds of data: patients, treatments, treatment plans, appointments, payments, balances and documents. Each patient arrives with their contact details, record number, insurer or price list, medical alerts and allergies and, if there is one, the person who pays, such as a minor’s parent.',
        'Completed treatments arrive as history: closed, using no stock and never invoiced or claimed from the insurer again. Pending ones are work for the new program and are invoiced when done. Past appointments are marked finished; future ones keep their reminder. Payments keep the previous program’s receipt and do not unbalance the day’s till.',
        'Documents and X-rays are not copied: the path to each file is kept, the file stays where it was, and the report says how many are not on that computer.',
      ],
    },
    {
      id: 'desde-donde',
      nav: 'From where',
      heading: 'From GESDEN, from Excel or from any program',
      paragraphs: [
        'Almost every dental program exports to Excel or CSV. VeodarDental reads Excel (.xlsx, .xls), OpenDocument (.ods) and text (.csv, .txt), and recognises each sheet in a folder by its name: the one containing “pacient” is patients; “cita”, appointments; “cobro” or “pago”, payments.',
        'If the previous program keeps its data in SQL Server, as GESDEN does, its tables or queries are read directly, from SQL Server 2008 on. GESDEN’s patient columns are recognised automatically; those of its other tables are assigned in the assistant, by hand or from a saved profile, and the dry run reports which rows it cannot read.',
        'The previous program is never changed: files are opened read-only and the database only receives read queries. Whatever happens with the switch, the clinic keeps its old program exactly as it was.',
      ],
    },
    {
      id: 'simulacro',
      nav: 'The dry run',
      heading: 'The dry run: check everything before switching',
      paragraphs: [
        'The dry run performs the whole import on a copy and changes nothing. Its report gives, for each kind of data, how many rows there are, how many are new, how many were already there and how many cannot be imported, each with its row number and the reason: “patient S9 is not in the patients sheet”, “invalid time”.',
        'It then reconciles the previous program with VeodarDental: patients, debt, future appointments, open treatment plans and pending treatments, and lists the patients that do not add up, with what does not. No row is lost: it is imported, was already there or shows in the report.',
        'Only what the latest dry run shows can be imported; if the data changes, it has to be run again. A backup is made before importing, and the import is recorded in the activity log.',
      ],
    },
    {
      id: 'duplicados',
      nav: 'Duplicates and debts',
      heading: 'Repeated patients and debts that do not add up',
      paragraphs: [
        'An incoming patient looks like one already there when name and tax ID match, name and date of birth match, or only the tax ID matches. For each case you decide whether to skip it, merge it into the existing patient or create it separately. Two people are never merged just for sharing a tax ID, such as a child using their mother’s.',
        'Debt is worked out as completed treatments minus imported payments and compared, patient by patient, with the previous program’s balance sheet. If they differ, an adjustment for the difference can be recorded, once per patient; it does not count as a payment or as production and is not invoiced.',
      ],
    },
    {
      id: 'repetir',
      nav: 'Repeating',
      heading: 'It can be repeated without duplicating anything',
      paragraphs: [
        'Every imported record keeps the program, table and row it came from. So an import that stopped halfway, or was done in parts, is finished by running it again in full: what was already there counts as “already there” and is not duplicated, even if the rows come in a different order.',
        'That makes it possible to prepare the switch calmly: a first dry run with a test export, the columns corrected and, on switch day, the same dry run with that day’s data. The import is done with the clinic’s other computers closed.',
      ],
    },
    {
      id: 'quien',
      nav: 'Who does it',
      heading: 'Do it yourself or ask us',
      paragraphs: [
        'The assistant comes with the free program, under Settings › Import data › Full migration from another program. A clinic with someone comfortable with spreadsheets can make the switch on its own, without paying anything.',
        'If you would rather we did it, it is part of the paid work: with an export from your program we run the dry run, show you the report and only switch once the counts and totals add up, balances included. We quote it in writing after seeing your export.',
      ],
    },
  ],
  faq: [
    { q: 'Can I move my data from GESDEN?', a: 'Yes. VeodarDental reads GESDEN’s SQL Server database without changing it. Its patient columns are recognised automatically; those for appointments, payments, balances or history are assigned in the assistant, and the dry run reports which rows it cannot read before importing anything.' },
    { q: 'And from another dental program?', a: 'From any program that exports to Excel, OpenDocument or CSV, or keeps its data in SQL Server. Each sheet is assigned column by column, and the assignment can be saved as a profile to repeat it.' },
    { q: 'Is anything changed or deleted in the previous program?', a: 'No. Files are opened read-only and the database only receives read queries. The previous program stays exactly as it was.' },
    { q: 'Do X-rays and documents come across?', a: 'The reference to each file comes across, with its patient, date and type: panoramic, periapical, photo, CT, 3D scan or document. The file stays in its folder and the report flags the ones it cannot find.' },
    { q: 'What if the import stops halfway?', a: 'It is run again in full. Every record knows which program and row it came from, so what was already imported is not duplicated.' },
    { q: 'How much does switching cost?', a: 'If you do it yourself with the assistant, nothing: it comes with the free program. If you want us to do it, it is paid work and we quote it in writing after seeing your export.' },
  ],
  deliverablesTitle: 'What the dry run report says',
  deliverables: [
    'For each kind of data: new rows, rows already there and rows left out',
    'Every row left out, with its number and the reason',
    'Patients, debt, future appointments and open treatment plans, reconciled',
    'The patients that do not add up, with what does not',
    'The documents that are not on that computer',
  ],
  crossKicker: 'VeodarDental',
  crossTitle: 'Before and after the switch',
  cross: [
    { anchor: 'Free dental practice management software', text: 'Download it for Windows, Mac or Linux and try the dry run with your data.' },
    { anchor: 'Inside VeodarDental', text: 'Scheduling, records, odontogram, payments and invoices, screen by screen.' },
    { anchor: 'Software for clinics', text: 'What else we build for clinics and healthcare centres.' },
  ],
  ctaTitle: 'Shall we try it with an export from your program?',
  ctaText: 'Download VeodarDental free and run the dry run yourself, or write to us and we will do it with your export.',
  ctaLabel: 'Download free',
};

export const switchFor = (lang: Lang) => (lang === 'en' ? en : es);
