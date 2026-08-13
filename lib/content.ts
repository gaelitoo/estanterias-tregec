// AGC: Contenido editorial del sitio (navegacion, galeria, proceso, FAQ y sectores).
// AGC: Se separa de `lib/products.ts` para que el catalogo quede aislado del copy de marketing.

import { products } from "./products";

/** AGC: Item de navegacion. `children` habilita el menu desplegable del header. */
export type NavItem = {
  href: string;
  label: string;
  description?: string;
  children?: { href: string; label: string; description: string }[];
};

/** AGC: Navegacion principal. El submenu de Productos se genera del catalogo real. */
export const navItems: NavItem[] = [
  { href: "/", label: "Inicio", description: "Volver a la portada" },
  {
    href: "/productos",
    label: "Productos",
    description: "Catálogo completo de sistemas",
    children: products.slice(0, 6).map((product) => ({
      href: `/productos/${product.slug}`,
      label: product.name,
      description: product.tagline,
    })),
  },
  { href: "/galeria", label: "Galería", description: "Instalaciones reales" },
  { href: "/nosotros", label: "Nosotros", description: "Cómo trabajamos" },
  { href: "/contacto", label: "Contacto", description: "Pedí tu cotización" },
];

/** AGC: Imagen de galeria. `credential` explica que demuestra la foto al visitante. */
export type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  credential: string;
  tag: "Instalación" | "Picking" | "Carga" | "Organización";
  width: number;
  height: number;
};

// AGC: Solo fotos reales del deposito. Se descartaron las tomas con material suelto
// AGC: en el piso o con la estanteria tapada porque restan credibilidad al producto.
export const gallery: GalleryItem[] = [
  {
    src: "/galeria/pasillo-deposito.jpg",
    alt: "Pasillo de depósito con racks metálicos de carga media en línea continua",
    title: "Línea continua de racks",
    credential: "Instalación completa de pasillo con cuerpos alineados y niveles numerados.",
    tag: "Instalación",
    width: 768,
    height: 1024,
  },
  {
    src: "/galeria/picking-estantes-madera.jpg",
    alt: "Rack de picking con estantes de madera maciza y gaveteras plásticas",
    title: "Picking con estante macizo",
    credential: "Niveles ergonómicos, estante de madera y gaveteras identificadas por posición.",
    tag: "Picking",
    width: 768,
    height: 1024,
  },
  {
    src: "/galeria/estanteria-modular-blanca.jpg",
    alt: "Estantería metálica modular blanca de varios cuerpos con estantes regulables",
    title: "Modular de varios cuerpos",
    credential: "Cuerpos que comparten parante, estantes regulables y terminación epoxi pareja.",
    tag: "Instalación",
    width: 768,
    height: 1024,
  },
  {
    src: "/galeria/estanteria-niveles-senalizados.jpg",
    alt: "Estantería metálica con niveles numerados para control de inventario",
    title: "Ubicaciones señalizadas",
    credential: "Cada nivel numerado: el depósito queda listo para inventariar por ubicación.",
    tag: "Organización",
    width: 768,
    height: 1024,
  },
  {
    src: "/galeria/rack-carga-cajas.jpg",
    alt: "Rack de carga media cargado con cajas voluminosas de cartón",
    title: "Rack en carga real",
    credential: "Estructura trabajando a plena carga con bultos voluminosos, sin deformación.",
    tag: "Carga",
    width: 768,
    height: 1024,
  },
  {
    src: "/galeria/estanteria-gavetas.jpg",
    alt: "Estantería con gavetas plásticas azules y negras para repuestos pequeños",
    title: "Gaveteras por pieza",
    credential: "Sistema de gavetas etiquetadas para piezas chicas y control de stock mínimo.",
    tag: "Organización",
    width: 768,
    height: 1024,
  },
];

/** AGC: Etiquetas de filtro de la galeria, derivadas de los tags cargados. */
export const galleryTags = ["Todas", ...Array.from(new Set(gallery.map((item) => item.tag)))];

/** AGC: Diferenciales mostrados en la home y en Nosotros. */
export const valueProps = [
  {
    title: "Medimos antes de cotizar",
    text: "Vamos al depósito, tomamos alturas libres, columnas y radios de giro. El presupuesto sale de datos reales, no de un catálogo genérico.",
  },
  {
    title: "Estructura según carga declarada",
    text: "Cada sistema se dimensiona por el peso real que va a soportar. Nada de perfiles al límite para bajar el precio.",
  },
  {
    title: "Entrega e instalación",
    text: "Llevamos, montamos, nivelamos y anclamos. Te entregamos el depósito operativo, no un pallet de perfiles.",
  },
  {
    title: "Crecimiento por módulos",
    text: "Empezás por lo urgente y sumás cuerpos después. Los sistemas son compatibles entre sí a lo largo del tiempo.",
  },
];

/** AGC: Pasos del proceso comercial mostrados en Nosotros y en la home. */
export const processSteps = [
  {
    step: "01",
    title: "Contanos qué necesitás",
    text: "Por WhatsApp o mail: qué guardás, cuánto pesa y qué espacio tenés. Con eso ya podemos orientarte.",
  },
  {
    step: "02",
    title: "Relevamiento y layout",
    text: "Medimos el espacio y proponemos una distribución con cantidad de posiciones y circulación.",
  },
  {
    step: "03",
    title: "Cotización cerrada",
    text: "Precio por sistema, con accesorios y montaje detallados. Sin sorpresas al momento de facturar.",
  },
  {
    step: "04",
    title: "Fabricación y montaje",
    text: "Producimos, entregamos e instalamos. Te dejamos el depósito listo para cargar.",
  },
];

/** AGC: Sectores atendidos, usados como prueba de versatilidad del producto. */
export const sectors = [
  "Logística y distribución",
  "Industria metalúrgica",
  "E-commerce",
  "Talleres y pañoles",
  "Retail y mayoristas",
  "Electrónica y repuestos",
  "Alimentos y bebidas",
  "Corralones",
];

/** AGC: Preguntas frecuentes del acordeon de la pagina de contacto. */
export const faqs = [
  {
    question: "¿Hacen medidas especiales?",
    answer:
      "Sí. Trabajamos con medidas estándar porque son más económicas, pero fabricamos a medida cuando la columna, la altura libre o el tipo de carga lo exigen.",
  },
  {
    question: "¿La instalación está incluida?",
    answer:
      "Se cotiza aparte y siempre queda detallada en el presupuesto. Podés comprar solo el material y montarlo vos, o dejarlo llave en mano.",
  },
  {
    question: "¿Cuánto peso soporta cada estante?",
    answer:
      "Depende del sistema y del largo del nivel. Va desde 80 kg por estante en la línea liviana hasta 1.500 kg por nivel en rack selectivo de pallets. Siempre dimensionamos según la carga que nos declarás.",
  },
  {
    question: "¿Puedo ampliar la estantería más adelante?",
    answer:
      "Sí, esa es la idea. Los cuerpos adicionales comparten parante con el existente, así que ampliar sale bastante menos que comprar un sistema nuevo.",
  },
  {
    question: "¿Qué información necesitan para cotizar?",
    answer:
      "Largo disponible, altura libre hasta el techo, qué vas a guardar y peso aproximado por posición. Con una foto del espacio ya podemos avanzar.",
  },
  {
    question: "¿Entregan fuera de la ciudad?",
    answer:
      "Sí, coordinamos envío por transporte. El flete se cotiza según destino y volumen del pedido.",
  },
];
