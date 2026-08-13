// AGC: Fuente unica de verdad del catalogo y de los datos de contacto de Estanterias TreGec.
// AGC: Cualquier cambio de telefono, WhatsApp o email se hace SOLO en el objeto `company`.

/** AGC: Categorias usadas por el filtro interactivo del catalogo. */
export type ProductCategoryId = "liviana" | "media" | "pallets" | "especial";

/** AGC: Ficha tecnica de un producto (clave/valor) para renderizar tablas de specs. */
export type ProductSpec = {
  label: string;
  value: string;
};

/** AGC: Producto del catalogo. `slug` se usa como ruta en /productos/[slug]. */
export type Product = {
  slug: string;
  name: string;
  category: ProductCategoryId;
  tagline: string;
  description: string;
  image: string;
  /** AGC: true cuando la foto es de referencia y no del deposito propio. */
  referenceImage?: boolean;
  /** AGC: destacado en la home. */
  featured?: boolean;
  specs: ProductSpec[];
  features: string[];
  uses: string[];
};

/** AGC: Categorias del catalogo. `todos` es el filtro por defecto y no se guarda en los productos. */
export const productCategories: { id: ProductCategoryId | "todos"; label: string; description: string }[] = [
  {
    id: "todos",
    label: "Todos",
    description: "Todas las lineas de estanteria y racks que fabricamos y vendemos.",
  },
  {
    id: "liviana",
    label: "Carga liviana",
    description: "Estanterias de angulo ranurado y gaveteros para repuestos, cajas y insumos.",
  },
  {
    id: "media",
    label: "Carga media",
    description: "Racks con estantes reforzados para picking manual y bultos de mayor peso.",
  },
  {
    id: "pallets",
    label: "Pallets",
    description: "Sistemas para carga paletizada con acceso por autoelevador.",
  },
  {
    id: "especial",
    label: "Especiales",
    description: "Soluciones para cargas largas o layouts que no entran en un sistema estandar.",
  },
];

export const products: Product[] = [
  {
    slug: "estanteria-modular",
    name: "Estantería metálica modular",
    category: "liviana",
    tagline: "El sistema base: crece de a cuerpos y se regula sin herramientas.",
    description:
      "Estantería de ángulo ranurado con estantes regulables cada 5 cm. Se arma en línea continua compartiendo parantes, por lo que cada cuerpo adicional cuesta menos que el primero. Ideal para depósitos de repuestos, insumos y cajas identificadas.",
    image: "/galeria/estanteria-modular-blanca.jpg",
    featured: true,
    specs: [
      { label: "Carga por estante", value: "80 a 150 kg distribuidos" },
      { label: "Altura estándar", value: "2,00 m / 2,50 m / 3,00 m" },
      { label: "Fondo", value: "30, 40, 50 y 60 cm" },
      { label: "Terminación", value: "Pintura epoxi en polvo" },
    ],
    features: [
      "Estantes regulables en altura sin desarmar la estructura",
      "Cuerpos adicionales que comparten parante para ahorrar espacio y costo",
      "Refuerzo en cruz posterior para rigidez",
      "Bases niveladoras para pisos irregulares",
    ],
    uses: ["Depósitos de repuestos", "Almacenes de insumos", "Archivos y back office"],
  },
  {
    slug: "rack-picking",
    name: "Rack de picking con estantes reforzados",
    category: "media",
    tagline: "Preparación de pedidos rápida, con cada posición a la vista.",
    description:
      "Rack de carga media pensado para trabajo manual: niveles a altura ergonómica, estante macizo y frente libre para operar con gaveteras y cajas de picking. Es el sistema que más reduce el tiempo de armado de pedidos.",
    image: "/galeria/picking-estantes-madera.jpg",
    featured: true,
    specs: [
      { label: "Carga por nivel", value: "300 a 600 kg distribuidos" },
      { label: "Largo de nivel", value: "1,50 m a 2,40 m" },
      { label: "Estante", value: "Metálico o madera maciza" },
      { label: "Niveles", value: "3 a 7 según altura libre" },
    ],
    features: [
      "Alturas de trabajo ergonómicas para picking manual",
      "Compatible con gaveteras plásticas y cajas normalizadas",
      "Numeración de niveles para control de inventario",
      "Estante de madera opcional para piezas que se deslizan",
    ],
    uses: ["E-commerce y distribución", "Pañoles de mantenimiento", "Líneas de producción"],
  },
  {
    slug: "rack-carga-media",
    name: "Rack de carga media",
    category: "media",
    tagline: "Para bultos pesados sin necesidad de autoelevador.",
    description:
      "Estructura de larga travesaño con estante reforzado, dimensionada para cajas voluminosas y bultos que se manipulan a mano o con zorra hidráulica. Permite aprovechar altura sin pasar a un sistema de pallets.",
    image: "/galeria/rack-carga-cajas.jpg",
    featured: true,
    specs: [
      { label: "Carga por nivel", value: "600 a 1.000 kg distribuidos" },
      { label: "Altura", value: "Hasta 4,00 m" },
      { label: "Fondo", value: "60 a 100 cm" },
      { label: "Estructura", value: "Perfil laminado en frío" },
    ],
    features: [
      "Larguero con enganche de seguridad",
      "Estante desmontable para carga voluminosa",
      "Anclaje a piso incluido",
      "Ampliable en altura con kits de sobre-estantería",
    ],
    uses: ["Depósitos de cajas", "Logística de e-commerce", "Almacenes de embalaje"],
  },
  {
    slug: "estanteria-gavetas",
    name: "Estantería con gavetas plásticas",
    category: "liviana",
    tagline: "Orden visual: cada pieza chica con su lugar y su etiqueta.",
    description:
      "Panel o estantería con gaveteras plásticas apilables para tornillería, componentes electrónicos y repuestos pequeños. Es la forma más económica de eliminar el tiempo perdido buscando piezas sueltas.",
    image: "/galeria/estanteria-gavetas.jpg",
    featured: true,
    specs: [
      { label: "Gavetas", value: "Tamaños 1 a 6, apilables" },
      { label: "Formato", value: "Panel de pared, carro móvil o estantería" },
      { label: "Identificación", value: "Portaetiquetas frontal" },
      { label: "Colores", value: "Azul, negro, verde y rojo" },
    ],
    features: [
      "Gavetas extraíbles con tope antivuelco",
      "Combinable con estantería modular existente",
      "Sistema de etiquetado para control de stock mínimo",
      "Versión móvil sobre ruedas con freno",
    ],
    uses: ["Tornillería y bulonería", "Componentes electrónicos", "Talleres y pañoles"],
  },
  {
    slug: "estanteria-multinivel",
    name: "Estantería multinivel señalizada",
    category: "liviana",
    tagline: "Pensada para inventariar: cada nivel y cada cuerpo tienen código.",
    description:
      "Configuración de estantería liviana con numeración de niveles y cartelería de posición, lista para trabajar con sistema de gestión de stock. Convierte el depósito en un mapa de ubicaciones legible por cualquier operario.",
    image: "/galeria/estanteria-niveles-senalizados.jpg",
    specs: [
      { label: "Carga por estante", value: "80 a 150 kg distribuidos" },
      { label: "Niveles", value: "5 a 8 por cuerpo" },
      { label: "Señalización", value: "Numeración de nivel y código de cuerpo" },
      { label: "Separadores", value: "Divisores metálicos opcionales" },
    ],
    features: [
      "Codificación de ubicaciones lista para inventario",
      "Divisores para subdividir cada estante",
      "Laterales cerrados opcionales para evitar caídas",
      "Compatible con etiquetas de código de barras",
    ],
    uses: ["Control de inventario", "Depósitos con alta variedad de SKU", "Repuestos técnicos"],
  },
  {
    slug: "rack-selectivo",
    name: "Rack selectivo para pallets",
    category: "pallets",
    tagline: "Acceso directo al 100% de las posiciones. El estándar del depósito.",
    description:
      "Sistema de pallets más usado: cada posición se alcanza sin mover otra. Se dimensiona según el pallet, el autoelevador y la altura libre disponible. Máxima flexibilidad para operaciones con mucha rotación y variedad.",
    image: "/galeria/pasillo-deposito.jpg",
    featured: true,
    specs: [
      { label: "Carga por nivel", value: "Hasta 1.500 kg por par de largueros" },
      { label: "Altura", value: "Configurable según altura libre" },
      { label: "Pallet", value: "Estándar 1,00 x 1,20 m u otras medidas" },
      { label: "Accesorios", value: "Protectores de columna y guardarraíles" },
    ],
    features: [
      "Acceso directo a cada pallet, sin movimientos previos",
      "Largueros regulables para cambiar el perfil de carga",
      "Cálculo de estructura según carga real declarada",
      "Protecciones de columna en zonas de circulación",
    ],
    uses: ["Logística y distribución", "Retail y mayoristas", "Industria y producción"],
  },
  {
    slug: "rack-drive-in",
    name: "Rack drive-in",
    category: "pallets",
    tagline: "Máxima densidad: hasta un 80% más de pallets por metro cuadrado.",
    description:
      "El autoelevador entra dentro de la estructura y deposita los pallets en profundidad. Elimina pasillos y multiplica la capacidad. Recomendado para pocos productos distintos con muchos pallets de cada uno.",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1600&q=80",
    referenceImage: true,
    specs: [
      { label: "Sistema", value: "Carga por acumulación (LIFO / FIFO)" },
      { label: "Profundidad", value: "Hasta 10 pallets por calle" },
      { label: "Aprovechamiento", value: "Elimina pasillos intermedios" },
      { label: "Aplicación", value: "Cámaras de frío y producto homogéneo" },
    ],
    features: [
      "Rieles de apoyo continuos en toda la profundidad",
      "Guías de piso para el ingreso del autoelevador",
      "Refuerzos superiores de arriostramiento",
      "Estudio previo de layout y ciclos de carga",
    ],
    uses: ["Cámaras frigoríficas", "Bebidas y alimentos", "Producción por lotes"],
  },
  {
    slug: "cantilever",
    name: "Cantilever para cargas largas",
    category: "especial",
    tagline: "Perfiles, tubos, chapas y maderas sin columnas que molesten.",
    description:
      "Estructura de brazos voladizos sin frontales: se carga de lado, con cualquier largo. Es la única solución razonable para barras, caños, perfiles y placas que no entran en un rack convencional.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1600&q=80",
    referenceImage: true,
    specs: [
      { label: "Carga por brazo", value: "300 a 1.200 kg según modelo" },
      { label: "Brazos", value: "Simple o doble cara, regulables" },
      { label: "Largo de carga", value: "Sin límite entre columnas" },
      { label: "Base", value: "Anclada a piso con placa reforzada" },
    ],
    features: [
      "Brazos regulables en altura según el material",
      "Topes de seguridad en punta de brazo",
      "Configuración simple o doble cara",
      "Versión interior o intemperie con galvanizado",
    ],
    uses: ["Metalúrgicas y herrerías", "Corralones y madereras", "Talleres de mecanizado"],
  },
];

/** AGC: Devuelve un producto por slug. Se usa en la ruta dinamica /productos/[slug]. */
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

/** AGC: Productos marcados como destacados para la home. */
export function getFeaturedProducts(limit = 4): Product[] {
  return products.filter((product) => product.featured).slice(0, limit);
}

// AGC: DATOS DE CONTACTO — editar solo aca antes de publicar.
export const company = {
  name: "Estanterías TreGec",
  shortName: "TreGec",
  tagline: "Racks y estanterías industriales para depósitos que necesitan orden",
  /** AGC: numero tal cual lo informo la usuaria (solo digitos, sin espacios). */
  phone: "93400442692",
  /** AGC: mismo numero usado para los links de wa.me. */
  whatsapp: "93400442692",
  phoneLabel: "93400442692",
  email: "endline222@gmail.com",
  scheduleLabel: "Lunes a viernes de 8 a 18 h",
  areaLabel: "Fabricación, venta e instalación",
};

/** AGC: Arma el link de WhatsApp con mensaje prellenado y codificado. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** AGC: Arma el link mailto con asunto y cuerpo opcional. */
export function mailtoLink(subject: string, body?: string): string {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  return `mailto:${company.email}?${params.toString()}`;
}
