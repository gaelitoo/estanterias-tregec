export type Product = {
  id: string;
  name: string;
  tagline: string;
  capacity: string;
  heights: string;
  use: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "selectivo",
    name: "Rack selectivo",
    tagline: "Acceso directo a cada pallet. Ideal para rotación alta.",
    capacity: "Hasta 1.500 kg por nivel",
    heights: "Alturas configurables",
    use: "Depósitos, logística, retail",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "drive-in",
    name: "Rack drive-in",
    tagline: "Máxima densidad de almacenamiento por pasillo reducido.",
    capacity: "Alta densidad de pallets",
    heights: "Múltiples profundidades",
    use: "Productos homogéneos, frío",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "picking",
    name: "Rack picking",
    tagline: "Preparación de pedidos rápida y ordenada.",
    capacity: "Cargas medias",
    heights: "Niveles ergonómicos",
    use: "E-commerce y distribución",
    image:
      "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "cantilever",
    name: "Cantilever",
    tagline: "Para cargas largas: perfiles, tubería, madera.",
    capacity: "Brazos de gran resistencia",
    heights: "Simple o doble cara",
    use: "Talleres e industria",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
  },
];

export const company = {
  name: "Estanterías TreGec",
  shortName: "TreGec",
  tagline: "Racks industriales listos para tu depósito",
  whatsapp: "5491100000000",
  email: "ventas@estanteriastregec.com",
  phoneLabel: "+54 11 0000-0000",
};
