import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

// AGC: Definir NEXT_PUBLIC_SITE_URL en Vercel para que el sitemap salga con el dominio real.
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://estanterias-tregec.vercel.app";

/** AGC: Sitemap con las rutas estaticas mas las fichas del catalogo. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = ["", "/productos", "/galeria", "/nosotros", "/contacto"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/productos/${product.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes];
}
