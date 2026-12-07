/**
 * Contenido de las páginas de servicio (app/servicios/<slug>).
 * Sin precios, plazos ni mínimos: no están confirmados; cada página remite a la cotización.
 */
export type Servicio = {
  slug: string;
  nombre: string; // nombre corto, para enlaces y datos estructurados
  titulo: string; // <title> (la plantilla añade " | DTG Bordados")
  descripcion: string; // meta description (~155 caracteres)
  h1: string;
  intro: string;
  imagen: string;
  alt: string;
  waTexto: string;
  beneficios: [string, string][];
  paraQuien: string[];
  necesitamos: string[];
  faq: [string, string][];
  relacionados: string[]; // slugs
};

export const SERVICIOS: Servicio[] = [
  {
    slug: "bordado-de-gorras",
    nombre: "Bordado de gorras",
    titulo: "Bordado de gorras en Panamá",
    descripcion:
      "Gorras bordadas con tu logo en Panamá: relieve real, hilo de brillo duradero y producción desde una pieza hasta lotes. Cotiza por WhatsApp con DTG Bordados.",
    h1: "Bordado de gorras en Panamá",
    intro:
      "Una gorra bordada es la pieza de marca que más se ve y más dura. Bordamos tu logo con hilo de poliéster y rayón en gorras para empresas, equipos, eventos y emprendimientos, con puntadas limpias y relieve real.",
    imagen: "/media/servicio-gorra.jpg",
    alt: "Gorra con logo bordado a máquina",
    waTexto: "Hola, quiero cotizar gorras bordadas",
    beneficios: [
      ["Relieve real", "El bordado se siente y se ve: hilo con brillo que no se desprende como un estampado."],
      ["Logo adaptado a la gorra", "Ajustamos el tamaño y las puntadas al frente de la gorra para que el logo se lea bien."],
      ["Desde una pieza o por lotes", "Para una gorra de muestra o para todo un equipo, con el mismo cuidado en cada una."],
    ],
    paraQuien: ["Empresas y equipos de trabajo", "Eventos y activaciones de marca", "Equipos deportivos y clubes", "Emprendedores que quieren su marca en gorras"],
    necesitamos: ["Tu logo (idealmente en vectorial o imagen de buena resolución)", "Cantidad aproximada y colores de gorra", "Fecha en que las necesitas"],
    faq: [
      ["¿Pueden bordar el logo de mi empresa en gorras?", "Sí. Convertimos tu logo en un mapa de puntadas y lo bordamos en el frente de la gorra. Si todavía no tienes el logo en buen formato, también lo digitalizamos."],
      ["¿Hacen una sola gorra o solo lotes?", "Atendemos desde una pieza hasta producción por lotes. Cuéntanos la cantidad en tu solicitud y te respondemos con la cotización."],
      ["¿Las gorras las pongo yo?", "Puedes cotizar con tus propias gorras o consultarnos por las opciones disponibles. Pregúntanos por WhatsApp."],
    ],
    relacionados: ["uniformes-bordados", "digitalizacion-de-logos"],
  },
  {
    slug: "uniformes-bordados",
    nombre: "Uniformes bordados",
    titulo: "Uniformes bordados para empresas en Panamá",
    descripcion:
      "Uniformes bordados para empresas en Panamá: logo, nombres y cargos con control de color pieza por pieza y entregas programadas. Cotiza con DTG Bordados.",
    h1: "Uniformes bordados para empresas en Panamá",
    intro:
      "Un uniforme bien bordado dice mucho de tu empresa. Producimos por lotes con control de color y de calidad pieza por pieza, y podemos personalizar cada prenda con nombre y cargo.",
    imagen: "/media/zsk.jpg",
    alt: "Producción por lotes de prendas bordadas",
    waTexto: "Hola, quiero cotizar uniformes bordados",
    beneficios: [
      ["Igual en cada prenda", "Revisamos pieza por pieza para que el logo se vea igual en todo el lote."],
      ["Nombres y cargos", "Personalizamos cada prenda con tipografías nítidas, sin salir del mismo pedido."],
      ["Entregas programadas", "Planificamos la producción contigo para cumplir la fecha que necesitas."],
    ],
    paraQuien: ["Restaurantes, hoteles y comercios", "Clínicas, consultorios y laboratorios", "Constructoras e industrias", "Colegios, equipos y organizaciones"],
    necesitamos: ["Logo y dónde va en la prenda (pecho, manga, espalda)", "Tipo de prenda y cantidad por talla", "Lista de nombres y cargos, si aplica", "Fecha de entrega deseada"],
    faq: [
      ["¿Pueden bordar a cada empleado con su nombre y cargo?", "Sí. Personalizamos nombres, cargos y detalles individuales en cada prenda."],
      ["¿Qué prendas se pueden bordar?", "Uniformes, polos, camisas, chaquetas, batas, delantales, gorras, toallas y bolsos, entre otros. Si dudas de una prenda, consúltanos."],
      ["¿Cómo se cuida la consistencia del color en un lote grande?", "Hacemos una prueba de hilo antes de producir y revisamos pieza por pieza antes de empacar."],
    ],
    relacionados: ["bordado-de-gorras", "digitalizacion-de-logos"],
  },
  {
    slug: "impresion-dtf",
    nombre: "Impresión digital DTF",
    titulo: "Impresión DTF en Panamá",
    descripcion:
      "Impresión DTF en Panamá: diseños a todo color, con degradados y detalles finos, sobre textiles de algodón y poliéster. Cotiza con DTG Bordados por WhatsApp.",
    h1: "Impresión digital DTF en Panamá",
    intro:
      "La impresión DTF es la opción cuando tu diseño tiene muchos colores, degradados o detalles finos que el bordado no puede reproducir. Imprimimos a todo color sobre textiles de algodón y poliéster.",
    imagen: "/media/servicio-dtf.jpg",
    alt: "Impresión digital DTF a todo color sobre textil",
    waTexto: "Hola, quiero cotizar una impresión digital DTF",
    beneficios: [
      ["Todo color", "Degradados, fotografías y detalles finos con colores vivos."],
      ["Algodón y poliéster", "Funciona sobre los textiles más comunes en camisetas, uniformes y ropa deportiva."],
      ["Complementa el bordado", "Combínalo con bordado en la misma marca: bordado para el logo, DTF para el diseño a todo color."],
    ],
    paraQuien: ["Marcas de ropa y emprendedores", "Equipos y eventos", "Diseños con muchos colores o degradados", "Camisetas promocionales"],
    necesitamos: ["Tu diseño en la mejor resolución posible", "Tamaño y ubicación en la prenda", "Tipo de tela y cantidad", "Fecha en que lo necesitas"],
    faq: [
      ["¿Qué es la impresión DTF?", "Es una impresión digital a todo color que se transfiere a la tela. Permite degradados y detalles finos que son difíciles de bordar."],
      ["¿Cuándo conviene bordado y cuándo DTF?", "Bordado para logos, uniformes y gorras donde importa el relieve y la durabilidad; DTF cuando el diseño tiene muchos colores, degradados o detalles muy finos. Te orientamos al cotizar."],
      ["¿En qué telas se puede imprimir?", "Trabajamos sobre textiles de algodón y poliéster."],
    ],
    relacionados: ["uniformes-bordados", "digitalizacion-de-logos"],
  },
  {
    slug: "digitalizacion-de-logos",
    nombre: "Digitalización de logos para bordado",
    titulo: "Digitalización de logos para bordado en Panamá",
    descripcion:
      "Digitalización de logos para bordado en Panamá: convertimos tu logo en un mapa de puntadas optimizado para el mejor resultado. Cotiza con DTG Bordados.",
    h1: "Digitalización de logos para bordado",
    intro:
      "Para bordar un logo no basta con la imagen: hay que convertirlo en puntadas. Digitalizamos tu arte en un mapa de puntadas optimizado, con la densidad, los colores y el ángulo de satín pensados para la prenda.",
    imagen: "/media/digitalizacion.jpg",
    alt: "Digitalización de un logo en puntadas para bordado",
    waTexto: "Hola, necesito digitalizar mi logo para bordado",
    beneficios: [
      ["Mejor resultado en la prenda", "Un buen mapa de puntadas evita logos deformes, huecos o exceso de hilo."],
      ["Prueba de hilo", "Ajustamos densidad, colores y ángulos de satín antes de producir."],
      ["Reutilizable", "Una vez digitalizado, tu logo queda listo para futuros pedidos de uniformes, gorras y más."],
    ],
    paraQuien: ["Empresas que bordan por primera vez", "Logos que ya se ven mal bordados", "Clientes con la imagen pero sin el archivo de puntadas"],
    necesitamos: ["Tu logo en la mejor calidad que tengas", "Tamaño aproximado del bordado", "Tipo de prenda donde irá"],
    faq: [
      ["¿Qué es digitalizar un logo?", "Es convertir tu logo en un mapa de puntadas que la máquina de bordar pueda leer. Es el paso previo a bordar."],
      ["¿Necesito el logo en vectorial?", "Ayuda mucho, pero no es obligatorio. Envíanos el archivo que tengas y te decimos si sirve."],
      ["¿Los colores de mi logo se pueden respetar?", "Se pueden acercar con la paleta de hilos disponible, y lo ajustamos en la prueba de hilo."],
    ],
    relacionados: ["bordado-de-gorras", "uniformes-bordados"],
  },
];

export const getServicio = (slug: string) => SERVICIOS.find((s) => s.slug === slug);
