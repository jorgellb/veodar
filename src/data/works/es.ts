// Spanish text of the works. Structure, screenshots and relations are in ../works.ts;
// the English text, with the same keys, in ./en.ts. Read the rules of this copy there
// before changing it: everything here can be checked on the live site.
import type { WorkTexts } from '../works';

const START = 'De dónde partía';
const WHAT = 'Qué es';
const WHERE = 'Dónde';
const LANGUAGES = 'Idiomas';
const MADE = 'Hecho con';

export const worksEs: WorkTexts = {
  'actualidad-almanzora': {
    name: 'Actualidad Almanzora',
    kind: 'Periódico y radio · Almería',
    card: 'La redacción sigue publicando en WordPress. El lector tiene una web nueva y un asistente de IA que explica, lee y traduce cada noticia.',
    shotAlt: 'Portada de Actualidad Almanzora con la noticia de apertura, las secciones y el reproductor de la radio en directo.',
    title: 'Actualidad Almanzora: periódico digital con IA',
    description: 'La web de Actualidad Almanzora: la redacción sigue en WordPress y el lector puede preguntar, escuchar o traducir cada noticia con un asistente de IA.',
    h1: 'Un periódico digital con un asistente de IA que responde con lo publicado',
    lead: 'Actualidad Almanzora es un periódico y una radio de Almería, fundado en 1994. Cambiamos la web que ve el lector sin cambiar la herramienta con la que trabaja la redacción, y le añadimos un asistente que explica, lee en voz alta y traduce cada noticia.',
    facts: [
      [WHAT, 'Periódico digital con radio en directo y podcast'],
      [WHERE, 'Valle del Almanzora y Levante, en Almería'],
      [MADE, 'WordPress, Astro, React y Claude'],
    ],
    start: {
      h: START,
      p: [
        'La redacción publica en WordPress: las noticias, las fotos, los audios y el orden de la portada. Allí estaba también todo el archivo. No había que cambiar ese gestor, sino separar lo que usa la redacción de lo que ve el lector.',
        'Un periódico tiene además una exigencia propia: si se le pone IA, no puede atribuirle al diario algo que nunca publicó. Esa fue la regla de partida del asistente.',
      ],
    },
    built: {
      h: 'Qué construimos',
      items: [
        { h: 'WordPress detrás, Astro delante', p: 'La redacción escribe donde siempre. La web lee lo publicado y lo convierte en las páginas del diseño nuevo, sin que nadie tenga que hacer nada más para que salga una noticia.' },
        { h: 'El Redactor de guardia', p: 'Un botón en cada noticia para escucharla, leerla explicada en fácil, traducirla a cuatro idiomas o hacerle una pregunta. También responde con el archivo entero y dice de qué noticia sale cada dato.' },
        { h: 'Reglas escritas para la IA', p: 'El asistente trabaja con el texto de las noticias y con nada más. Tiene prohibido añadir cifras, nombres o fechas y, si no hay nada publicado sobre lo que se pregunta, lo dice. Usa Claude, con un tope de consultas por lector.' },
        { h: 'Radio y podcast', p: 'El directo de Radio Actualidad tiene su reproductor en la web, y cada noticia lleva el podcast de su mismo día.' },
        { h: 'La publicidad, desde el gestor', p: 'El periódico cambia sus anuncios en un mapa con los huecos de la página: qué imagen sale, entre qué fechas y cuántas vistas y clics lleva.' },
      ],
    },
    detail: {
      alt: 'Una noticia de Actualidad Almanzora con el Redactor de guardia abierto: escuchar, en fácil, traducir y un campo para preguntar.',
      caption: 'El Redactor de guardia, abierto sobre una noticia. Avisa de que contesta solo con lo publicado en el periódico.',
    },
  },

  'oveja-bohemia': {
    name: 'Oveja Bohemia',
    kind: 'Tienda online · Vera (Almería)',
    card: 'De WooCommerce a una tienda propia en siete idiomas, con una estilista de IA y una conexión para que los asistentes consulten el catálogo.',
    shotAlt: 'Portada de Oveja Bohemia: unas botas camperas con flecos en el desierto y el titular «Ropa con alma libre».',
    title: 'Oveja Bohemia: tienda online en Next.js con IA',
    description: 'Oveja Bohemia pasó de WooCommerce a una tienda propia en Next.js y Vendure: siete idiomas, pago sin salir de la web y conexión MCP para asistentes de IA.',
    h1: 'Una tienda online en siete idiomas que también entienden los asistentes de IA',
    lead: 'Oveja Bohemia vende ropa, calzado y complementos boho desde Vera (Almería). La pasamos de WooCommerce a una tienda hecha a medida, con una estilista de IA dentro y una conexión para que asistentes como Claude o ChatGPT busquen en el catálogo.',
    facts: [
      [WHAT, 'Tienda de moda y complementos'],
      [LANGUAGES, 'Español, inglés, francés, italiano, alemán, neerlandés y portugués'],
      [MADE, 'Next.js, React, Vendure, PostgreSQL y MCP'],
    ],
    start: {
      h: START,
      p: [
        'La tienda funcionaba sobre WooCommerce, con cientos de productos y sus direcciones ya recogidas en los buscadores. Cambiar de plataforma sin cuidar eso es perder de golpe las visitas que ya llegaban.',
        'Por eso el traslado empezó por un inventario de direcciones. Las que se podían conservar se conservaron, y las demás redirigen a su página nueva.',
      ],
    },
    built: {
      h: 'Qué construimos',
      items: [
        { h: 'Catálogo y compra a medida', p: 'Lo que ve quien compra está hecho en Next.js. Los productos, las tallas, las existencias y los pedidos viven en Vendure, un motor de comercio de código abierto que se adapta a la tienda.' },
        { h: 'Siete idiomas', p: 'Cada idioma tiene sus propias direcciones y sus textos, desde la portada hasta el pago. No es un traductor puesto encima de la página.' },
        { h: 'Una conexión para asistentes de IA', p: 'Un servidor MCP público y de solo lectura deja que un asistente busque productos, mire las tallas que quedan y prepare un enlace de compra. Quien compra lo confirma y paga en la tienda, como siempre.' },
        { h: 'La estilista con IA', p: 'Una conversación que propone piezas según la ocasión. Elige solo entre productos con existencias, y las fotos y los precios los pone la tienda, no el modelo.' },
        { h: 'Pago y recogida', p: 'Se paga con cuenta PayPal, con tarjeta o a plazos sin salir de la tienda, y se recoge en el punto InPost que se elige al comprar.' },
      ],
    },
    detail: {
      alt: 'Página de la colección de botas cowboy de Oveja Bohemia, con el texto de la colección, los filtros y las primeras piezas.',
      caption: 'Una colección de la tienda. Abajo a la derecha, el botón que abre la estilista.',
    },
  },

  veodardental: {
    name: 'VeodarDental',
    kind: 'Programa de escritorio propio',
    card: 'Nuestro programa de gestión para clínicas dentales: agenda, odontograma, radiografías y facturas VERI*FACTU. Gratuito, para Windows, macOS y Linux.',
    shotAlt: 'La agenda de VeodarDental con las citas del día repartidas por gabinetes. Los datos son inventados.',
  },

  'pets-drawings': {
    name: 'Pets Drawings',
    kind: 'Artista · tienda y encargos',
    card: 'La obra, la tienda y los encargos de una retratista de mascotas, en dos idiomas y con un panel propio para llevarlo todo.',
    shotAlt: 'Portada de Pets Drawings con varios retratos de mascotas a lápiz sujetos con cinta y el titular «Su mirada, para siempre».',
    title: 'Pets Drawings: tienda y encargos de una artista',
    description: 'Pets Drawings reúne la obra, la tienda y los encargos de la artista Meili Stringfellow en una web a medida, en español e inglés, con pago seguro.',
    h1: 'La tienda y los encargos de una artista, en la misma web',
    lead: 'Meili Stringfellow dibuja a lápiz retratos de mascotas a partir de fotografías. Su web reúne la obra, la tienda y los encargos en español e inglés, y todo se lleva desde un panel hecho para su forma de trabajar.',
    facts: [
      [WHAT, 'Galería, tienda y encargos de una artista'],
      [LANGUAGES, 'Español e inglés'],
      [MADE, 'Astro, PostgreSQL, Stripe y PayPal'],
    ],
    start: {
      h: START,
      p: [
        'Una taza o una tarjeta se venden solas: precio, existencias y pago. Un retrato no. Empieza con una foto y una conversación, su precio depende del tamaño y del detalle, y se dibuja a mano.',
        'La tienda anterior estaba en WooCommerce, que trata cualquier cosa como un producto más. Hacía falta una web que llevara las dos formas de vender, y también los mercados donde la artista pone su puesto.',
      ],
    },
    built: {
      h: 'Qué construimos',
      items: [
        { h: 'Encargos paso a paso', p: 'La página explica los tamaños, qué foto sirve y cómo se acuerda el precio. La solicitud llega al panel, y desde ahí sale el presupuesto con un enlace para pagarlo.' },
        { h: 'Una tienda que no vende dos veces lo mismo', p: 'La pieza queda reservada al pagar y vuelve a estar disponible si el pago no termina. Se paga con tarjeta, en Stripe, o con PayPal.' },
        { h: 'Un panel para la artista', p: 'Productos, existencias, pedidos, encargos y cupones en un solo sitio, con los textos en los dos idiomas.' },
        { h: 'El puesto del mercado', p: 'Un calendario público con los mercados y una venta rápida para apuntar lo que se vende allí. Un pedido de la web también se puede recoger en el puesto.' },
      ],
    },
    detail: {
      alt: 'La tienda de Pets Drawings, dibujada como un puesto con su toldo, con una fila de retratos de razas de perro para elegir.',
      caption: 'La tienda imita el puesto del mercado. Se elige un retrato y aparecen las piezas que lo llevan.',
    },
  },

  'clinica-dental-koral': {
    name: 'Clínica Dental Koral',
    kind: 'Clínica dental · Vera (Almería)',
    card: 'Una web en cinco idiomas para una clínica que atiende en los cinco, con una página y un dibujo propio para cada tratamiento.',
    shotAlt: 'Página de implantes de Clínica Dental Koral en alemán, con la ilustración de un implante y el botón para pedir cita.',
    title: 'Clínica Dental Koral: web en cinco idiomas',
    description: 'La web de Clínica Dental Koral, en Vera (Almería): nueve especialidades explicadas en español, inglés, alemán, neerlandés y francés, y cita a un paso.',
    h1: 'La web de una clínica dental que atiende en cinco idiomas',
    lead: 'Clínica Dental Koral está en Vera, en una costa con muchos vecinos de otros países. Su web explica cada tratamiento en los cinco idiomas en los que atiende la clínica y permite pedir cita desde cualquier página.',
    facts: [
      [WHAT, 'Web de una clínica dental'],
      [LANGUAGES, 'Español, inglés, alemán, neerlandés y francés'],
      [MADE, 'Astro, Tailwind CSS y Cloudflare'],
    ],
    start: {
      h: START,
      p: [
        'En el Levante almeriense, quien busca dentista no siempre lo busca en español. La clínica ya atendía en cinco idiomas y la web tenía que hacer lo mismo: no con un botón de traducir, sino con páginas que cada persona encuentre cuando busca en el suyo.',
        'Un tratamiento dental, además, se decide con dudas. Cada página tenía que resolver las más comunes antes de pedir la cita.',
      ],
    },
    built: {
      h: 'Qué construimos',
      items: [
        { h: 'Cinco versiones completas', p: 'Cada idioma tiene sus propias páginas, y los buscadores reciben la relación entre ellas para poder enseñar a cada persona la suya.' },
        { h: 'Una página por especialidad', p: 'Implantes, ortodoncia, endodoncia, odontopediatría y el resto de las nueve especialidades, cada una con sus preguntas frecuentes y los tratamientos relacionados.' },
        { h: 'Un dibujo para cada tratamiento', p: 'El implante, los alineadores y el coral que da nombre a la clínica son ilustraciones hechas para esta web.' },
        { h: 'La cita, siempre a mano', p: 'El botón de cita, el teléfono y WhatsApp acompañan en todas las páginas, y el formulario llega al correo de la clínica.' },
      ],
    },
    detail: {
      alt: 'Página de ortodoncia de Clínica Dental Koral en francés, con la ilustración de unos brackets y un alineador.',
      caption: 'La página de ortodoncia, en francés. El selector de arriba lleva a la misma página en los otros idiomas.',
    },
  },

  'oteo-dental': {
    name: 'Oteo Dental',
    kind: 'Clínica dental · Alcorcón (Madrid)',
    card: 'Web en español e inglés de una clínica familiar, con una página por tratamiento, guías para pacientes y petición de cita.',
    shotAlt: 'Portada de Oteo Dental con el titular «Tu dentista de confianza en Alcorcón» sobre fondo gris oscuro y bronce.',
  },
  'taller-el-pinon': {
    name: 'Taller El Piñón',
    kind: 'Taller mecánico · Purchena (Almería)',
    card: 'Lo que busca quien tiene el coche averiado: qué reparan, dónde están, el horario y un botón para escribir por WhatsApp.',
    shotAlt: 'Portada de Taller El Piñón con el dibujo técnico de un coche y el titular «Tu coche en manos de quienes realmente entienden».',
  },
  'excavaciones-tripiana': {
    name: 'Excavaciones Tripiana',
    kind: 'Movimientos de tierra · Almería',
    card: 'Los servicios, la maquinaria y las zonas de trabajo de una empresa de excavaciones, con el presupuesto y el teléfono siempre a la vista.',
    shotAlt: 'Portada de Excavaciones Tripiana con el dibujo de una excavadora en plena zanja, en amarillo sobre negro.',
  },
  'murcia-production-service': {
    name: 'Murcia Production Service',
    kind: 'Producción audiovisual · Murcia',
    card: 'Web en inglés para quien viene a rodar a Murcia: platós, equipo humano, localizaciones y posproducción, con aire de cine.',
    shotAlt: 'Portada de Murcia Production Service con el titular «Uncompromising Murcia» sobre una escena oscura de rodaje.',
  },
};
