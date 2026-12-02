// Texto en español de las comparativas. Estructura y relaciones en ../comparisons.ts;
// el inglés, con las mismas claves y el mismo número de elementos, en ./en.ts.
// Habla a un lector («tu aplicación»), dice lo que suele ser cierto y que lo es, y no da
// cifras que no se puedan sostener ni precios.
import type { ComparisonId, ComparisonText } from '../comparisons';

export const comparisonsEs: Record<ComparisonId, ComparisonText> = {
  'tauri-o-electron': {
    title: 'Tauri o Electron: diferencias y cuál elegir',
    description: 'Tauri o Electron para tu app de escritorio: tamaño, memoria, seguridad, aspecto en cada sistema y equipo. Cuándo conviene cada uno y cómo migrar.',
    kicker: 'Comparativa · Apps de escritorio',
    h1: 'Tauri o Electron: cuál elegir para tu app de escritorio',
    lead: 'Tauri y Electron sirven para lo mismo: hacer una aplicación de escritorio para Windows, macOS y Linux con la interfaz en tecnología web. La diferencia está en lo que llevan dentro. Electron incluye un navegador completo y Node.js; Tauri usa el navegador que ya trae el sistema y pone la lógica en Rust.',
    options: ['Tauri', 'Electron'],
    short: {
      title: 'La respuesta corta',
      text: 'Para una aplicación nueva que tiene que pesar poco, gastar poca memoria o trabajar con archivos y aparatos, Tauri suele encajar mejor. Electron sigue siendo razonable si la aplicación ya existe y funciona, si el equipo solo trabaja en JavaScript o si la interfaz tiene que verse idéntica en todos los sistemas sin excepción.',
    },
    table: {
      title: 'Tauri y Electron, punto por punto',
      caption: 'Comparación de Tauri y Electron por criterio',
      rows: [
        ['Motor de la ventana', 'El del sistema: WebView2 en Windows y WebKit en macOS y Linux', 'Chromium propio, el mismo en todos los sistemas'],
        ['Lógica de la aplicación', 'Rust', 'Node.js, en JavaScript o TypeScript'],
        ['Tamaño del instalador', 'Unos pocos megas: no lleva navegador', 'Decenas de megas: lleva Chromium y Node.js'],
        ['Memoria en uso', 'Suele ser menor', 'Suele ser mayor, por el navegador propio'],
        ['Aspecto en cada sistema', 'Puede variar un poco: hay que probar en los tres', 'Idéntico, porque el motor es el mismo'],
        ['Permisos de la ventana', 'Solo lo declarado, orden por orden y carpeta por carpeta', 'Depende de la configuración: aislamiento y puente'],
        ['Madurez', 'Versión 2 estable desde 2024', 'En uso desde 2013, con un ecosistema muy amplio'],
        ['Móvil', 'Tauri 2 también genera apps para iOS y Android', 'Solo escritorio'],
      ],
    },
    pick: [
      {
        title: 'Elige Tauri si…',
        items: ['La aplicación es nueva o está a tiempo de cambiar de base', 'Importa el tamaño del instalador o la memoria, por ejemplo en equipos modestos', 'Tiene que trabajar con archivos, impresoras o aparatos del equipo', 'Quieres que la interfaz solo pueda hacer lo que se le permite'],
      },
      {
        title: 'Elige Electron si…',
        items: ['La aplicación ya existe en Electron y funciona', 'El equipo que la mantendrá solo trabaja en JavaScript', 'Depende de módulos de Node.js sin equivalente en Rust', 'Necesitas el mismo motor, píxel a píxel, en todos los sistemas'],
      },
    ],
    sections: [
      {
        h: 'De dónde sale la diferencia de tamaño',
        p: [
          'Cada aplicación de Electron lleva su propia copia de Chromium y de Node.js. Es lo que le da un comportamiento idéntico en todas partes, y también lo que hace que el instalador pese decenas de megas y que cada aplicación abierta sea, en la práctica, un navegador más en memoria.',
          'Tauri no lleva navegador: pide al sistema el suyo. El instalador se queda en unos pocos megas y la memoria en uso suele ser menor. A cambio, la interfaz se dibuja con el motor de cada sistema, y eso hay que tenerlo en cuenta al probar.',
        ],
      },
      {
        h: 'La interfaz no siempre se ve igual',
        p: [
          'Con Tauri, Windows dibuja la ventana con WebView2, que se basa en Chromium, y macOS y Linux con WebKit. Para una aplicación de gestión las diferencias son pequeñas: alguna tipografía, el desplazamiento, una función muy reciente de CSS. Se resuelven probando en los tres sistemas desde el principio, no al final.',
          'Si la aplicación depende de funciones del navegador muy nuevas o de un aspecto exacto al píxel, Electron lo pone más fácil, porque el motor es siempre el mismo.',
        ],
      },
      {
        h: 'Pasar de Electron a Tauri',
        p: [
          'La interfaz se conserva casi entera: sigue siendo HTML, CSS y JavaScript. Lo que cambia es la parte que usa Node.js para tocar el sistema, que se reescribe en Rust o se sustituye por complementos de Tauri.',
          'Antes de decidir conviene revisar qué módulos nativos usa la aplicación, porque son los que marcan el esfuerzo. Muchas veces el primer paso no es migrar, sino aligerar y asegurar la aplicación que ya funciona.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Tauri es más rápido que Electron?',
        a: 'Arranca con menos peso y suele gastar menos memoria, porque no lleva navegador propio. En la velocidad de la interfaz la diferencia depende más de cómo esté hecha la aplicación que de la base. Donde Tauri gana claramente es en el trabajo pesado, que se hace en Rust.',
      },
      {
        q: '¿Hace falta saber Rust para usar Tauri?',
        a: 'Para la interfaz no: es tecnología web. Para lo que la aplicación hace con el sistema sí, aunque suele ser poco código y muy estable. Lo dejamos documentado para que tu equipo sepa qué partes puede tocar.',
      },
      {
        q: '¿Electron es inseguro?',
        a: 'No por serlo. El riesgo está en configuraciones antiguas que dejan a la ventana acceder directamente al sistema y en dependencias sin actualizar. Con la ventana aislada, un puente con las funciones justas y Electron al día, es tan segura como cualquier otra aplicación.',
      },
      {
        q: '¿Se puede migrar una app de Electron a Tauri por partes?',
        a: 'Sí. Se suele empezar por las pantallas y las funciones que menos dependen de Node.js, con las dos versiones comparables mientras dura el cambio, para que quien la usa no note más que el instalador nuevo.',
      },
      {
        q: '¿Qué pasa con las actualizaciones automáticas?',
        a: 'Las dos tienen actualización automática. En Tauri la firma de cada actualización es obligatoria; en Electron depende de cómo se monte. En los dos casos conviene firmar el instalador para que Windows y macOS no muestren avisos.',
      },
    ],
    cta: { title: '¿Tu aplicación es nueva o ya existe?', text: 'Cuéntanos qué hace, en qué sistemas se instala y qué necesita del equipo, y te decimos qué base le conviene.' },
    card: 'Navegador propio o el del sistema, Node.js o Rust: cuándo conviene cada uno para una app de escritorio.',
  },

  'app-nativa-o-multiplataforma': {
    title: 'App nativa o multiplataforma: cuál elegir',
    description: 'App nativa en Swift y Kotlin o multiplataforma con React Native: coste, rendimiento, mantenimiento y equipo. Cuándo conviene cada camino.',
    kicker: 'Comparativa · Apps móviles',
    h1: 'App nativa o multiplataforma: qué conviene a tu proyecto',
    lead: 'Una app nativa se escribe dos veces, en Swift para iPhone y en Kotlin para Android. Una multiplataforma, con React Native, se escribe una vez para los dos sistemas y usa igualmente los componentes de cada uno. La elección depende de lo que la app tenga que exprimir del teléfono y de quién la vaya a mantener.',
    options: ['Nativa (Swift y Kotlin)', 'Multiplataforma (React Native)'],
    short: {
      title: 'La respuesta corta',
      text: 'Para la mayoría de apps de empresa, de gestión y de clientes, una base multiplataforma con React Native da el mismo resultado con un solo código y menos mantenimiento. La app nativa compensa cuando el núcleo es el propio teléfono: gráficos exigentes, realidad aumentada, uso intensivo del hardware o funciones del sistema el mismo día que salen.',
    },
    table: {
      title: 'Nativa y multiplataforma, punto por punto',
      caption: 'Comparación de app nativa y app multiplataforma por criterio',
      rows: [
        ['Bases de código', 'Dos: Swift para iPhone y Kotlin para Android', 'Una para los dos sistemas'],
        ['Interfaz', 'Componentes del sistema, con su diseño', 'También componentes del sistema, descritos desde JavaScript'],
        ['Novedades del sistema', 'Disponibles desde el primer día', 'Cuando existe el módulo, o escribiendo uno nativo'],
        ['Rendimiento', 'El máximo, sin capa intermedia', 'Suficiente para la gran mayoría de apps de gestión y de clientes'],
        ['Coste de cada cambio', 'Mayor: se hace dos veces', 'Menor: un cambio sirve para los dos'],
        ['Actualizaciones', 'Siempre por la tienda', 'Los cambios de JavaScript pueden llegar sin esperar a la tienda, con Expo'],
        ['Equipo', 'Programadores de iOS y de Android', 'Un equipo de JavaScript o TypeScript, con nativo para lo puntual'],
        ['Relación con la web', 'Independiente', 'Parte de la lógica se comparte con una web en React'],
      ],
    },
    pick: [
      {
        title: 'Elige nativa si…',
        items: ['El núcleo de la app es gráfico, cámara, realidad aumentada o sensores', 'Necesitas las funciones nuevas del sistema el día que salen', 'Solo vas a publicar en uno de los dos sistemas', 'Ya tienes equipo de iOS y de Android'],
      },
      {
        title: 'Elige multiplataforma si…',
        items: ['La app tiene que estar en iPhone y Android con las mismas funciones', 'Es una app de gestión, de trabajo de campo o de clientes', 'Quieres un solo equipo y un solo código que mantener', 'Hay una web en React con la que compartir lógica'],
      },
    ],
    sections: [
      {
        h: 'Multiplataforma no significa una web metida en una app',
        p: [
          'React Native no dibuja la interfaz en un navegador: usa los botones, listas y campos de cada sistema, así que la app se comporta como una más del teléfono. Lo que se escribe una sola vez es la lógica y la descripción de las pantallas.',
          'Cuando hace falta algo que no tiene módulo, como un periférico concreto, se escribe esa pieza en Swift o en Kotlin y la app la usa como una función más. No hay que elegir todo o nada.',
        ],
      },
      {
        h: 'Dónde se nota el coste',
        p: [
          'La diferencia no está tanto en la primera versión como en los años siguientes: cada pantalla, cada corrección y cada actualización del sistema se hacen dos veces en nativo y una en multiplataforma.',
          'A cambio, una app nativa no depende de que el equipo de React Native adapte los módulos a cada versión nueva de iOS o Android, que a veces tarda unas semanas.',
        ],
      },
      {
        h: '¿Y Flutter?',
        p: [
          'Flutter es otra opción multiplataforma seria, con su propio lenguaje, Dart, y su propio motor de dibujo. Nosotros trabajamos con React Native porque comparte lenguaje y forma de trabajar con la web, y eso permite mantener la web y la app con el mismo equipo.',
          'Si tu app ya está en Flutter, lo razonable casi siempre es continuarla, no rehacerla.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Una app en React Native va más lenta?',
        a: 'Para listas, formularios, mapas y la mayoría de pantallas de una app de empresa, la diferencia no se nota. Se nota en animaciones o gráficos muy exigentes, y ahí se puede escribir esa parte en nativo dentro de la misma app.',
      },
      {
        q: '¿Las tiendas aceptan apps multiplataforma?',
        a: 'Sí. Para App Store y Google Play una app en React Native es una app más, y pasa la misma revisión. Muchas apps muy conocidas usan React Native en parte o del todo.',
      },
      {
        q: '¿Se puede pasar de nativa a multiplataforma más adelante?',
        a: 'Se puede, pero es reescribir la app. Por eso conviene decidirlo al principio, pensando en quién la mantendrá dentro de unos años y en si tiene que estar en los dos sistemas.',
      },
      {
        q: '¿Y si solo la necesito en Android, o solo en iPhone?',
        a: 'Entonces la ventaja principal de la multiplataforma, un solo código para dos sistemas, desaparece, y nativo suele ser la opción más directa. Salvo que más adelante vayas a necesitar el otro sistema.',
      },
      {
        q: '¿Funciona sin conexión igual en los dos casos?',
        a: 'Sí. En los dos se guarda una base de datos en el teléfono, normalmente SQLite, y se sincroniza al volver la cobertura. Es una cuestión de diseño de la app, no de la tecnología elegida.',
      },
    ],
    cta: { title: '¿En qué teléfonos y para quién?', text: 'Cuéntanos qué tiene que hacer la app, en qué sistemas y quién la usará, y te decimos qué camino le conviene.' },
    card: 'Dos códigos o uno solo: cuándo compensa Swift y Kotlin y cuándo React Native.',
  },

  'app-o-web-progresiva': {
    title: 'App o web progresiva (PWA): cuál necesitas',
    description: 'App en las tiendas o web progresiva (PWA): instalación, avisos push en iPhone, trabajo sin conexión, acceso al teléfono y coste. Cuándo basta la web.',
    kicker: 'Comparativa · Apps y web',
    h1: 'App o web progresiva: cuándo hace falta una app de verdad',
    lead: 'Una web progresiva, o PWA, es una web que se puede instalar en el teléfono, funcionar sin conexión y mandar avisos, sin pasar por las tiendas. Una app se publica en App Store y Google Play y tiene acceso completo al teléfono. Para muchos proyectos la web basta; para otros, la app es lo único que funciona.',
    options: ['App en las tiendas', 'Web progresiva (PWA)'],
    short: {
      title: 'La respuesta corta',
      text: 'Si se usa para consultar y para trámites cortos, con cobertura, una web progresiva suele bastar y cuesta menos. Si hay trabajo repetido fuera de la oficina, avisos que tienen que llegar siempre, uso sin red o aparatos conectados por Bluetooth o NFC, hace falta una app. En iPhone, la web tiene más límites que en Android.',
    },
    table: {
      title: 'App y web progresiva, punto por punto',
      caption: 'Comparación de app de tienda y web progresiva por criterio',
      rows: [
        ['Cómo se instala', 'Desde App Store y Google Play', 'Desde el navegador, sin tienda'],
        ['Cuentas y revisión', 'Cuentas de desarrollador y revisión de cada versión', 'Ninguna: se publica como una web'],
        ['Actualizaciones', 'Por la tienda, salvo cambios de JavaScript con Expo', 'Inmediatas, al volver a abrirla'],
        ['Avisos push', 'Sí, en los dos sistemas', 'Sí en Android; en iPhone desde iOS 16.4 y solo si está en la pantalla de inicio'],
        ['Trabajo sin conexión', 'Completo, con base de datos en el teléfono', 'Posible; el navegador puede borrar los datos de una web que no está instalada'],
        ['Acceso al teléfono', 'Completo: Bluetooth, NFC, segundo plano', 'Limitado y distinto según el navegador, con menos en Safari'],
        ['Coste', 'Mayor: tiendas y dos sistemas', 'Menor: una web sirve para todos'],
        ['Cómo te encuentran', 'Búsqueda dentro de las tiendas', 'Buscadores y enlaces'],
      ],
    },
    pick: [
      {
        title: 'Elige una app si…',
        items: ['Se usa a diario fuera de la oficina, a menudo sin cobertura', 'Los avisos tienen que llegar siempre, también en iPhone', 'Hay que leer aparatos por Bluetooth o etiquetas NFC', 'Tus clientes la buscarán en la tienda'],
      },
      {
        title: 'Elige una web progresiva si…',
        items: ['Se usa para consultar y para trámites cortos', 'Quieres una sola versión para todos los dispositivos', 'Las actualizaciones tienen que llegar al momento', 'No quieres depender de la revisión de las tiendas'],
      },
    ],
    sections: [
      {
        h: 'Lo que una web progresiva ya puede hacer',
        p: [
          'Se instala desde el navegador y abre a pantalla completa, con su icono, como una app. Guarda datos para trabajar sin conexión, usa la cámara y la ubicación, y en Android manda avisos igual que una app.',
          'Para un portal de clientes, una herramienta interna de consulta o un catálogo, eso cubre casi todo, y con una sola versión para teléfonos, tabletas y ordenadores.',
        ],
      },
      {
        h: 'Dónde se queda corta, sobre todo en iPhone',
        p: [
          'En iPhone los avisos solo llegan si la persona ha añadido la web a la pantalla de inicio, algo que mucha gente no hace. El navegador también puede borrar los datos guardados de una web que no está instalada y lleva tiempo sin usarse.',
          'El acceso a Bluetooth, a NFC o al trabajo en segundo plano es limitado o no existe según el navegador. Si la app vive de eso, la web no es una opción.',
        ],
      },
      {
        h: 'No es obligatorio elegir para siempre',
        p: [
          'Un camino habitual es empezar con una web progresiva para validar el uso y pasar a app cuando aparece una de esas necesidades. Si la web está hecha en React, buena parte de la lógica se aprovecha en una app con React Native.',
          'También se puede tener las dos: la web para quien consulta de vez en cuando y la app para quien trabaja con ella cada día.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Una web progresiva se puede publicar en Google Play?',
        a: 'Sí, envuelta en una app ligera que la abre a pantalla completa. En App Store es más difícil: Apple pide que la app aporte algo más que mostrar una web, así que suele hacer falta una app de verdad.',
      },
      {
        q: '¿Los avisos de una web llegan en iPhone?',
        a: 'Desde iOS 16.4 sí, pero solo si la persona ha añadido la web a su pantalla de inicio y ha dado permiso. Si los avisos son esenciales y tus usuarios usan iPhone, es un argumento fuerte para la app.',
      },
      {
        q: '¿Una web progresiva funciona sin internet?',
        a: 'Puede guardar las pantallas y los datos para trabajar sin conexión y enviarlos al volver la red. Para un uso intenso sin cobertura durante días, una app con base de datos en el teléfono es más fiable.',
      },
      {
        q: '¿Cuál es más barata de mantener?',
        a: 'La web progresiva: una sola versión, sin tiendas ni revisiones. La app añade las cuentas de desarrollador, las revisiones y la adaptación a cada versión nueva de iOS y Android.',
      },
      {
        q: '¿La web progresiva ayuda a que me encuentren en Google?',
        a: 'Sí, porque sigue siendo una web: sus páginas se pueden indexar y enlazar. El contenido de una app no aparece en los buscadores salvo que tenga también su versión web.',
      },
    ],
    cta: { title: '¿Quién la usará, y dónde?', text: 'Cuéntanos qué tiene que hacer, en qué teléfonos y si habrá cobertura, y te decimos si basta una web o hace falta una app.' },
    card: 'Cuándo basta una web instalable y cuándo hace falta publicar en las tiendas.',
  },

  'software-a-medida-o-estandar': {
    title: 'Software a medida o estándar: cuál conviene',
    description: 'Software a medida o programa estándar (SaaS o ERP): coste, encaje con tu proceso, propiedad del código, integraciones y riesgos. Cuándo conviene cada uno.',
    kicker: 'Comparativa · Software',
    h1: 'Software a medida o programa estándar: qué le conviene a tu empresa',
    lead: 'Un programa estándar, sea un SaaS o un ERP, se contrata y se configura: es rápido de poner en marcha y el proceso se adapta a él. El software a medida se construye para tu proceso y es tuyo, pero cuesta más al principio. En la mayoría de empresas la respuesta no es una cosa o la otra, sino dónde poner cada una.',
    options: ['Programa estándar (SaaS o ERP)', 'Software a medida'],
    short: {
      title: 'La respuesta corta',
      text: 'Usa programas estándar para lo que todas las empresas hacen igual: contabilidad, nóminas, correo, facturación. Reserva el desarrollo a medida para lo que diferencia a tu negocio y para unir esos programas entre sí, que es donde hoy se pierden horas copiando datos. Rehacer a medida algo que ya resuelve bien un programa estándar rara vez compensa.',
    },
    table: {
      title: 'Estándar y a medida, punto por punto',
      caption: 'Comparación de programa estándar y software a medida por criterio',
      rows: [
        ['Puesta en marcha', 'Rápida: se contrata y se configura', 'Más lenta: se diseña y se construye'],
        ['Forma de pago', 'Cuota periódica, por usuario o por uso', 'Inversión inicial y mantenimiento'],
        ['Encaje con tu proceso', 'El proceso se adapta al programa', 'El programa se adapta al proceso'],
        ['Propiedad', 'Del proveedor: tienes una licencia de uso', 'El código y los datos, a nombre de tu empresa'],
        ['Evolución', 'La decide el proveedor, para todos sus clientes', 'La decides tú, cuando la necesitas'],
        ['Integraciones', 'Las que ofrezca, normalmente por API', 'Las que necesites'],
        ['Riesgo principal', 'Cambios de precio, de producto o el cierre del proveedor', 'Depender de quien lo construyó si no hay documentación ni acceso al código'],
        ['Dónde encaja', 'Lo que todas las empresas hacen igual', 'Lo que diferencia a la tuya, y la unión entre programas'],
      ],
    },
    pick: [
      {
        title: 'Elige un programa estándar si…',
        items: ['El proceso es el mismo en cualquier empresa del sector', 'Necesitas empezar a usarlo cuanto antes', 'Prefieres un pago periódico a una inversión', 'No te importa adaptar tu forma de trabajar al programa'],
      },
      {
        title: 'Elige software a medida si…',
        items: ['Tu forma de trabajar es lo que te diferencia', 'Los programas que usas no se hablan entre sí', 'Las licencias por usuario se han vuelto caras', 'Quieres que el código y los datos sean de tu empresa'],
      },
    ],
    sections: [
      {
        h: 'El término medio suele ser el acertado',
        p: [
          'Lo más habitual no es sustituir el ERP o el CRM, sino conectarlos: que un pedido entre una sola vez y llegue solo a facturación, a almacén y al cliente. Eso se hace con integraciones y automatizaciones a medida sobre los programas que ya tienes.',
          'Así se mantiene lo que funciona, se elimina el trabajo de copiar datos y la inversión se concentra donde se nota.',
        ],
      },
      {
        h: 'Lo que hay que mirar en un programa estándar',
        p: [
          'Que tenga una API documentada para conectarlo con lo demás, que deje exportar todos tus datos en un formato abierto y cómo ha subido de precio en los últimos años. Son las tres cosas que deciden si podrás salir de él el día que lo necesites.',
          'Y cuánto de tu proceso habrá que cambiar para encajar en él. Si la respuesta es «casi todo», merece la pena hacer las cuentas del desarrollo a medida.',
        ],
      },
      {
        h: 'Lo que hay que exigir en un desarrollo a medida',
        p: [
          'Que el código, los servidores y las cuentas queden a nombre de tu empresa, con documentación suficiente para que otro equipo pueda continuarlo. Sin eso, el riesgo de depender del proveedor es el mismo que con un programa estándar, o mayor.',
          'Y que empiece por lo que más duele, en una versión pequeña que se usa de verdad, en lugar de por un proyecto enorme que tarda en dar fruto.',
        ],
      },
    ],
    faq: [
      {
        q: '¿El software a medida es siempre más caro?',
        a: 'Al principio, sí. A lo largo de los años depende: las licencias por usuario se acumulan y lo hecho a medida no tiene cuota. Para un proceso común con pocos usuarios, el estándar suele salir más barato; para un proceso propio con muchos usuarios, no siempre.',
      },
      {
        q: '¿Se puede conectar mi ERP con un desarrollo a medida?',
        a: 'Casi siempre, si el ERP tiene API o permite intercambiar ficheros. Es uno de los encargos más habituales: que los datos pasen solos entre el ERP, la web, la tienda y el resto de herramientas.',
      },
      {
        q: '¿Qué pasa si el proveedor del desarrollo desaparece?',
        a: 'Si el código, los servidores y las cuentas están a tu nombre y hay documentación, otro equipo puede continuarlo. Por eso es lo primero que conviene exigir en cualquier encargo a medida.',
      },
      {
        q: '¿Y si el programa estándar sube de precio o cierra?',
        a: 'Es el riesgo principal. Se mitiga eligiendo programas que dejan exportar todos los datos y teniendo las integraciones bien documentadas, para que cambiar de programa no obligue a rehacerlo todo.',
      },
      {
        q: '¿Por dónde se empieza?',
        a: 'Por el trabajo que hoy se hace a mano entre dos programas: copiar pedidos, cruzar facturas, rehacer informes. Automatizar eso suele ser el primer paso con más retorno, sin tocar lo que ya funciona.',
      },
    ],
    cta: { title: '¿Qué programas usas hoy y dónde se pierde el tiempo?', text: 'Cuéntanoslo y te decimos qué conviene mantener, qué conectar y qué, si algo, hacer a medida.' },
    card: 'Qué dejar en un programa estándar, qué hacer a medida y cómo unir las dos cosas.',
  },

  'wordpress-o-astro': {
    title: 'WordPress o Astro: cuál elegir para tu web',
    description: 'WordPress o Astro para tu web: edición del contenido, velocidad, seguridad, mantenimiento y posicionamiento. Cuándo conviene cada uno y cómo combinarlos.',
    kicker: 'Comparativa · Desarrollo web',
    h1: 'WordPress o Astro: qué conviene a la web de tu empresa',
    lead: 'WordPress es un gestor de contenidos: guarda los textos, da un editor a tu equipo y genera cada página en el servidor. Astro es un framework que construye la web como páginas ya preparadas, que se sirven al momento y llevan muy poco JavaScript. No compiten del todo: se pueden usar juntos.',
    options: ['WordPress', 'Astro'],
    short: {
      title: 'La respuesta corta',
      text: 'Si tu equipo publica a menudo y necesita un editor que ya conoce, con plugins para casi todo, WordPress sigue siendo una opción sólida. Si lo que importa es que la web cargue rápido, dé pocos problemas de seguridad y apenas necesite mantenimiento, Astro suele encajar mejor. Y si quieres las dos cosas, WordPress puede guardar el contenido y Astro mostrarlo.',
    },
    table: {
      title: 'WordPress y Astro, punto por punto',
      caption: 'Comparación de WordPress y Astro por criterio',
      rows: [
        ['Qué es', 'Un gestor de contenidos completo, en PHP', 'Un framework que construye la web'],
        ['Edición del contenido', 'Editor visual incluido', 'Con archivos o con un gestor aparte, que puede ser WordPress'],
        ['Cómo sirve las páginas', 'Las genera en el servidor, con caché', 'Ya preparadas, desde una red de distribución'],
        ['Velocidad de carga', 'Depende del tema, los plugins y la caché', 'Alta de partida: poco JavaScript en cada página'],
        ['Seguridad', 'Superficie amplia: núcleo, tema y plugins que actualizar', 'Superficie pequeña: sin base de datos ni panel expuesto'],
        ['Mantenimiento', 'Actualizaciones frecuentes del núcleo y los plugins', 'Pocas: lo publicado no cambia solo'],
        ['Ampliaciones', 'Miles de plugins, de calidad muy variable', 'Se programa lo que haga falta'],
        ['Alojamiento', 'Servidor con PHP y base de datos', 'Alojamiento estático, sencillo y barato de mantener'],
      ],
    },
    pick: [
      {
        title: 'Elige WordPress si…',
        items: ['Tu equipo ya lo usa y publica a menudo', 'Necesitas funciones que resuelve un plugin conocido', 'La web tiene tienda o socios con WooCommerce u otro plugin', 'Prefieres que alguien sin conocimientos técnicos lo controle todo'],
      },
      {
        title: 'Elige Astro si…',
        items: ['La velocidad y la puntuación de Core Web Vitals importan', 'Quieres una web con poco mantenimiento y poca superficie de ataque', 'El contenido cambia poco o lo editáis desde un gestor aparte', 'Es una web de marca, de documentación o de catálogo'],
      },
    ],
    sections: [
      {
        h: 'Las dos cosas a la vez',
        p: [
          'Una combinación habitual es dejar WordPress como gestor, donde tu equipo sigue escribiendo como siempre, y que Astro lea ese contenido y construya la web pública. Se conserva el editor y se gana velocidad y seguridad.',
          'Lo que hay que revisar antes son los plugins que pintan cosas en la web, como formularios o galerías, porque dejarán de verse y hay que rehacerlos en Astro.',
        ],
      },
      {
        h: 'Velocidad y posicionamiento',
        p: [
          'Astro facilita que las páginas carguen rápido y lleguen completas al buscador, que son buenas condiciones de partida para el posicionamiento. Un WordPress bien cuidado también puede ser rápido, aunque cuesta más mantenerlo así con el tiempo.',
          'En los dos casos, lo que decide el posicionamiento es el contenido, la estructura y los enlaces. Ninguna herramienta lo hace por sí sola.',
        ],
      },
      {
        h: 'Cambiar de una a otra',
        p: [
          'Pasar de WordPress a Astro es un rediseño técnico: hay que conservar las direcciones de las páginas o redirigirlas, para no perder lo ganado en Google. Con un mapa de redirecciones hecho antes, el cambio no se nota en el buscador.',
          'El camino contrario es raro: suele hacerse cuando el equipo necesita editar mucho y no quiere un gestor aparte.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Puedo seguir editando el contenido si la web pasa a Astro?',
        a: 'Sí. El contenido puede seguir en WordPress o en otro gestor de contenidos, y Astro lo lee para construir la web. Tu equipo escribe donde ya lo hacía y la web pública gana velocidad.',
      },
      {
        q: '¿Una web en Astro posiciona mejor que una en WordPress?',
        a: 'Parte con ventaja en velocidad y en cómo llegan las páginas al buscador. Pero el posicionamiento depende sobre todo del contenido, la estructura y los enlaces, y un WordPress bien hecho puede posicionar igual de bien.',
      },
      {
        q: '¿Astro sirve para una tienda online?',
        a: 'Para un catálogo con pago integrado, sí, conectado a una plataforma de pagos o de comercio. Para una tienda grande con mucha gestión de pedidos, una plataforma de comercio o WooCommerce suele ser más directa.',
      },
      {
        q: '¿Es más barato mantener una web en Astro?',
        a: 'Suele serlo: no hay núcleo ni plugins que actualizar cada mes y el alojamiento estático es sencillo. A cambio, añadir una función nueva es programarla, no instalar un plugin.',
      },
      {
        q: '¿Qué pasa con las direcciones de mi web si cambio?',
        a: 'Se conservan o se redirigen una a una a su nueva dirección, con un mapa de redirecciones preparado antes del cambio. Es lo que evita perder el posicionamiento que ya tiene la web.',
      },
    ],
    cta: { title: '¿Qué web tienes hoy y quién la edita?', text: 'Cuéntanos con qué está hecha, cada cuánto se publica y qué te preocupa de ella, y te decimos qué base le conviene.' },
    card: 'Un gestor de contenidos completo o páginas ya preparadas: cuándo conviene cada uno y cómo combinarlos.',
  },

  'react-o-nextjs': {
    title: 'React o Next.js: diferencias y cuál usar',
    description: 'React o Next.js para tu aplicación o tu web: qué añade Next.js, posicionamiento, servidor, alojamiento y equipo. Cuándo basta React y cuándo conviene Next.js.',
    kicker: 'Comparativa · Desarrollo web',
    h1: 'React o Next.js: qué necesita tu proyecto',
    lead: 'React es la biblioteca con la que se construye la interfaz. Next.js es un framework que usa React y le añade rutas, páginas generadas en el servidor y funciones de servidor. La pregunta no es cuál de los dos, sino si necesitas lo que añade Next.js.',
    options: ['React (con Vite)', 'Next.js'],
    short: {
      title: 'La respuesta corta',
      text: 'Para una aplicación detrás de un inicio de sesión, como un panel interno o una herramienta de gestión, React con Vite suele bastar y es más sencillo de alojar. Para una web pública que tiene que posicionar, o una aplicación que mezcla páginas públicas con áreas privadas, Next.js aporta la generación en el servidor y las rutas que hacen falta.',
    },
    table: {
      title: 'React y Next.js, punto por punto',
      caption: 'Comparación de React con Vite y Next.js por criterio',
      rows: [
        ['Qué es', 'Una biblioteca para la interfaz', 'Un framework construido sobre React'],
        ['Rutas', 'Se añaden con una biblioteca aparte', 'Incluidas, a partir de las carpetas'],
        ['Dónde se genera la página', 'En el navegador de quien la abre', 'En el servidor o al compilar, y luego en el navegador'],
        ['Posicionamiento', 'Más difícil: el buscador recibe una página casi vacía', 'Más fácil: el buscador recibe la página completa'],
        ['Funciones de servidor', 'Hace falta un backend aparte', 'Incluidas: formularios, API y acceso a datos'],
        ['Alojamiento', 'Cualquier alojamiento estático', 'Un servidor con Node.js o una plataforma compatible'],
        ['Complejidad', 'Menor: menos piezas que entender', 'Mayor: hay que decidir qué se genera dónde'],
        ['Uso típico', 'Paneles, herramientas internas, apps tras un inicio de sesión', 'Webs públicas, comercio, portales con parte pública y privada'],
      ],
    },
    pick: [
      {
        title: 'Elige React con Vite si…',
        items: ['Todo está detrás de un inicio de sesión', 'Ya tienes un backend que da los datos', 'Quieres el alojamiento más sencillo posible', 'Es una herramienta interna o un panel'],
      },
      {
        title: 'Elige Next.js si…',
        items: ['Hay páginas públicas que tienen que posicionar', 'Mezclas parte pública y área privada', 'Quieres las funciones de servidor en el mismo proyecto', 'La primera carga tiene que ser rápida en móviles modestos'],
      },
    ],
    sections: [
      {
        h: 'Por qué importa dónde se genera la página',
        p: [
          'Una aplicación React sin más se dibuja en el navegador: el servidor manda una página casi vacía y el JavaScript la rellena. Para quien ya ha iniciado sesión eso no es un problema, pero el buscador tarda más en ver el contenido y la primera carga es más lenta.',
          'Next.js puede generar la página en el servidor o al compilar, así que llega completa. Por eso encaja en webs públicas, donde la velocidad de la primera carga y el posicionamiento cuentan.',
        ],
      },
      {
        h: 'Lo que cuesta la comodidad de Next.js',
        p: [
          'Next.js resuelve mucho de serie, pero añade decisiones: qué se genera al compilar, qué en cada petición y qué en el navegador. Hacerlo bien exige conocerlo, y una aplicación mal repartida puede acabar más lenta que una React sencilla.',
          'También condiciona el alojamiento: necesita un servidor con Node.js o una plataforma preparada para él, mientras que una aplicación React se aloja en cualquier sitio.',
        ],
      },
      {
        h: 'Pasar de React a Next.js',
        p: [
          'Una aplicación React existente se puede llevar a Next.js por partes: los componentes se conservan y lo que cambia son las rutas y la forma de pedir los datos. Compensa cuando aparece una parte pública que tiene que posicionar.',
          'Si la aplicación es privada y funciona, no hay motivo para migrarla solo por estar en Next.js.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Next.js sustituye a React?',
        a: 'No. Una aplicación en Next.js es, por dentro, una aplicación React. Next.js añade alrededor las rutas, la generación en el servidor y las funciones de servidor.',
      },
      {
        q: '¿Una web en React puede posicionar en Google?',
        a: 'Puede, porque Google ejecuta JavaScript, pero con más dificultad y más lentitud que una página que llega completa. Para una web pública que vive del buscador, generar las páginas en el servidor o al compilar es lo prudente.',
      },
      {
        q: '¿Usar Next.js garantiza posicionar?',
        a: 'No. Da buenas condiciones técnicas, pero el posicionamiento depende del contenido, la estructura y los enlaces. Una web lenta o mal organizada en Next.js posiciona tan mal como en cualquier otra herramienta.',
      },
      {
        q: '¿Next.js obliga a alojar en un proveedor concreto?',
        a: 'No. Funciona en cualquier servidor con Node.js y en varias plataformas. Algunas funciones avanzadas están más pulidas en unos proveedores que en otros, y lo revisamos antes de elegir dónde alojar.',
      },
      {
        q: '¿Y Astro en lugar de Next.js?',
        a: 'Para una web de contenido con poca interacción, Astro suele ser más ligero y más sencillo. Next.js encaja mejor cuando la web es también una aplicación, con cuentas, estados y mucha interacción.',
      },
    ],
    cta: { title: '¿Es una web pública, una aplicación privada o las dos cosas?', text: 'Cuéntanos qué tiene que hacer y quién la usará, y te decimos si basta React o conviene Next.js.' },
    card: 'Cuándo basta React con Vite y cuándo compensa lo que añade Next.js.',
  },

  'nodejs-o-python': {
    title: 'Node.js o Python: cuál usar en tu backend',
    description: 'Node.js o Python para tu backend, tus integraciones o tus automatizaciones con IA: rendimiento, datos, bibliotecas y equipo. Cuándo conviene cada uno.',
    kicker: 'Comparativa · Backend y automatización',
    h1: 'Node.js o Python: qué conviene a tu backend',
    lead: 'Node.js y Python sirven para lo mismo en un backend: recibir peticiones, hablar con otros sistemas y guardar datos. Node.js usa JavaScript, el mismo lenguaje que la web, y destaca atendiendo muchas conexiones a la vez. Python destaca tratando datos, generando informes y en todo lo que rodea a la inteligencia artificial.',
    options: ['Node.js', 'Python'],
    short: {
      title: 'La respuesta corta',
      text: 'Para una API, integraciones entre sistemas, avisos en tiempo real o un backend que comparte equipo con una web en JavaScript, Node.js suele encajar mejor. Para tratar datos, cruzar hojas de cálculo, generar informes o trabajar con modelos de IA propios, Python lo pone más fácil. Para llamar a un modelo de IA por API sirven los dos, y a menudo conviven.',
    },
    table: {
      title: 'Node.js y Python, punto por punto',
      caption: 'Comparación de Node.js y Python por criterio',
      rows: [
        ['Lenguaje', 'JavaScript o TypeScript, el mismo que la web', 'Python, muy legible'],
        ['Punto fuerte', 'Muchas conexiones y esperas a la vez', 'Datos, informes y cálculo'],
        ['Tiempo real', 'Natural: avisos, chats, conexiones abiertas', 'Posible, con más piezas'],
        ['Tratamiento de datos', 'Correcto para lo habitual', 'El ecosistema más completo: pandas, NumPy'],
        ['IA', 'Bibliotecas oficiales para llamar a los modelos', 'Las mismas, más todo el ecosistema para entrenar y analizar'],
        ['Tipos', 'TypeScript da tipos comprobados al compilar', 'Anotaciones de tipo opcionales'],
        ['Equipo', 'El mismo que hace la web en JavaScript', 'Perfiles de datos y de automatización'],
        ['Scripts y tareas sueltas', 'Bien', 'Muy bien: es su terreno natural'],
      ],
    },
    pick: [
      {
        title: 'Elige Node.js si…',
        items: ['Es una API o un backend para una web o una app', 'Hay que atender muchas conexiones o avisos en tiempo real', 'El equipo ya trabaja en JavaScript o TypeScript', 'Conectas sistemas por webhooks y API'],
      },
      {
        title: 'Elige Python si…',
        items: ['El trabajo es tratar datos, cruzar ficheros o generar informes', 'Hay hojas de cálculo, PDF o bases de datos que limpiar', 'Usas o entrenas modelos de IA más allá de llamarlos por API', 'Son tareas programadas que corren solas cada noche'],
      },
    ],
    sections: [
      {
        h: 'En la mayoría de proyectos conviven',
        p: [
          'Lo habitual no es elegir uno para todo. Un backend en Node.js atiende la web, recibe los avisos de otros sistemas y da los permisos; un proceso en Python prepara los documentos, cruza los datos o genera el informe del mes.',
          'Se comunican por una cola o por una API interna, y cada uno hace lo que mejor se le da.',
        ],
      },
      {
        h: 'La inteligencia artificial',
        p: [
          'Para usar un modelo de lenguaje por API, como Claude, GPT o Gemini, los dos lenguajes tienen bibliotecas oficiales y el resultado es el mismo. La diferencia aparece cuando hay que preparar mucho dato antes: extraer texto de PDF, limpiar tablas, buscar en documentos. Ahí Python tiene más herramientas maduras.',
          'Para un asistente que vive dentro de una web y responde en tiempo real, Node.js encaja con naturalidad.',
        ],
      },
      {
        h: 'Rendimiento',
        p: [
          'Node.js atiende muchas peticiones que esperan a la red o a la base de datos con muy pocos recursos. Python es más lento en cálculo puro, pero sus bibliotecas de datos están escritas en lenguajes rápidos por debajo, así que tratar grandes tablas sigue siendo rápido.',
          'Cuando ninguno de los dos llega, la parte crítica se escribe en un lenguaje compilado, como Rust, y se llama desde el que ya tienes.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Cuál es más rápido, Node.js o Python?',
        a: 'Depende del trabajo. Node.js atiende muchas conexiones y esperas con menos recursos; Python trata grandes volúmenes de datos con bibliotecas que por debajo son muy rápidas. Para un backend normal, ninguno de los dos será el cuello de botella.',
      },
      {
        q: '¿Qué lenguaje es mejor para la IA?',
        a: 'Para llamar a un modelo por API, los dos funcionan igual. Para preparar datos, analizar documentos o entrenar modelos propios, Python tiene el ecosistema más completo.',
      },
      {
        q: '¿Se pueden usar los dos en el mismo proyecto?',
        a: 'Sí, y es frecuente: Node.js para la API y lo que ve el usuario, Python para el tratamiento de datos y los informes. Se comunican por una cola o una API interna.',
      },
      {
        q: '¿Cuál es más fácil de mantener?',
        a: 'El que conozca el equipo que lo va a mantener. Con TypeScript, Node.js detecta muchos errores al compilar; Python es muy legible. Lo decisivo es el orden del código, las pruebas y la documentación.',
      },
      {
        q: '¿Puedo automatizar mis hojas de cálculo con cualquiera de los dos?',
        a: 'Con los dos, pero Python es el más cómodo para leer, cruzar y limpiar hojas de cálculo y generar informes en Excel o PDF. Es uno de los encargos de automatización más habituales.',
      },
    ],
    cta: { title: '¿Qué tiene que hacer tu backend?', text: 'Cuéntanos qué sistemas conecta, qué datos trata y quién lo mantendrá, y te decimos qué lenguaje le conviene.' },
    card: 'Conexiones y tiempo real o datos e informes: cuándo conviene cada uno y cuándo los dos.',
  },

  'dotnet-o-tauri': {
    title: '.NET o Tauri: qué usar para una app de escritorio',
    description: '.NET o Tauri para tu aplicación de escritorio: sistemas operativos, interfaz, informes, integración con Windows y equipo. Cuándo conviene cada uno.',
    kicker: 'Comparativa · Apps de escritorio',
    h1: '.NET o Tauri: qué usar en tu aplicación de escritorio',
    lead: '.NET es la plataforma de Microsoft y la forma más directa de hacer aplicaciones de gestión para Windows. Tauri hace aplicaciones para Windows, macOS y Linux con la interfaz en tecnología web y el núcleo en Rust. La elección depende sobre todo de en qué sistemas se va a usar y de cómo es la interfaz.',
    options: ['.NET', 'Tauri'],
    short: {
      title: 'La respuesta corta',
      text: 'Si la aplicación solo se usa en Windows, es de gestión, con muchos formularios, rejillas e informes, y tiene que integrarse con Office o con las cuentas de la empresa, .NET suele ser lo más directo. Si tiene que funcionar también en macOS o Linux, quieres reutilizar una interfaz web o necesitas un instalador ligero, Tauri encaja mejor.',
    },
    table: {
      title: '.NET y Tauri, punto por punto',
      caption: 'Comparación de .NET y Tauri por criterio',
      rows: [
        ['Sistemas', 'Pensado para Windows; hay opciones multiplataforma dentro de .NET', 'Windows, macOS y Linux con el mismo código'],
        ['Interfaz', 'Controles de Windows: formularios y rejillas', 'Tecnología web: HTML, CSS y JavaScript'],
        ['Lenguaje', 'C#', 'Rust para el núcleo y JavaScript para la interfaz'],
        ['Informes e impresión', 'Herramientas maduras e integración con Office', 'Se hacen con tecnología web o desde el núcleo'],
        ['Integración con Windows', 'Profunda: cuentas de la empresa, servicios, componentes antiguos', 'La necesaria, desde Rust'],
        ['Tamaño del instalador', 'Depende de si incluye el entorno de .NET', 'Unos pocos megas'],
        ['Aplicaciones heredadas', 'Lo natural para modernizar Windows Forms o WPF', 'Una reescritura de la interfaz'],
        ['Equipo', 'Programadores de C# y .NET', 'Equipo web, con Rust para el núcleo'],
      ],
    },
    pick: [
      {
        title: 'Elige .NET si…',
        items: ['Solo se va a usar en Windows', 'Es una aplicación de gestión con muchos formularios e informes', 'Tiene que integrarse con Office, las cuentas o los servicios de Windows', 'Ya existe en Windows Forms o WPF y hay que modernizarla'],
      },
      {
        title: 'Elige Tauri si…',
        items: ['Tiene que funcionar en Windows, macOS y Linux', 'Quieres reutilizar una interfaz web o el equipo es web', 'Importa que el instalador pese poco', 'El núcleo necesita velocidad o hablar con aparatos'],
      },
    ],
    sections: [
      {
        h: 'La interfaz decide mucho',
        p: [
          'Una aplicación de gestión con decenas de formularios, rejillas editables y validaciones se construye con soltura en .NET, que tiene controles hechos para eso y años de herramientas alrededor.',
          'Una aplicación con una interfaz más visual, de marca, o que ya existe como web, se hace con más naturalidad en Tauri, porque la interfaz es tecnología web.',
        ],
      },
      {
        h: 'Pueden convivir',
        p: [
          'No es obligatorio elegir una sola pieza. Una aplicación .NET puede llamar a una biblioteca escrita en Rust para el cálculo pesado o para hablar con un aparato, y conservar sus pantallas.',
          'Y una empresa puede tener la herramienta interna de Windows en .NET y la aplicación para clientes, en varios sistemas, en Tauri.',
        ],
      },
      {
        h: 'Si ya tienes una aplicación en .NET',
        p: [
          'Lo habitual es modernizarla dentro de .NET: pasar de .NET Framework al .NET actual y sustituir los componentes sin soporte, módulo a módulo, con la aplicación en uso.',
          'Cambiar a Tauri solo compensa si de verdad hace falta salir de Windows o rehacer la interfaz por otros motivos.',
        ],
      },
    ],
    faq: [
      {
        q: '¿.NET funciona en Mac y Linux?',
        a: 'El .NET actual sí, pero las interfaces clásicas de escritorio, Windows Forms y WPF, son solo de Windows. Para una aplicación con interfaz en varios sistemas hay opciones dentro de .NET y fuera de él, como Tauri, y las comparamos con el caso delante.',
      },
      {
        q: '¿Tauri sirve para una aplicación de gestión con muchos formularios?',
        a: 'Sí, con tecnología web se hacen formularios y tablas de sobra. Lo que .NET aporta de más son controles e integración con Windows y Office ya hechos, que en Tauri hay que construir o resolver con bibliotecas web.',
      },
      {
        q: '¿Cuál es más rápido?',
        a: 'Para una aplicación de gestión, los dos van sobrados. En cálculo pesado, Rust y C# rinden bien; la diferencia suele estar en cómo se hace la aplicación, no en la plataforma.',
      },
      {
        q: '¿Puedo pasar mi aplicación de Windows Forms a Tauri?',
        a: 'Se puede, pero es rehacer la interfaz entera. Si la aplicación solo se usa en Windows, suele compensar más modernizarla dentro de .NET, que conserva el código de negocio y las pantallas.',
      },
      {
        q: '¿Y Electron?',
        a: 'Es otra opción multiplataforma con interfaz web, más pesada que Tauri porque lleva su propio navegador. Lo comparamos aparte en Tauri o Electron.',
      },
    ],
    cta: { title: '¿En qué sistemas y para quién?', text: 'Cuéntanos qué hace la aplicación, en qué equipos se usa y si ya existe, y te decimos qué base le conviene.' },
    card: 'Gestión en Windows o una app en los tres sistemas: cuándo conviene .NET y cuándo Tauri.',
  },
};
