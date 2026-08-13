import Link from "next/link";
import { getFeaturedProducts } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ArrowRightIcon } from "@/components/common/Icons";

/** AGC: Bloque de productos destacados de la home. El catalogo completo vive en /productos. */
export function FeaturedProducts() {
  const featured = getFeaturedProducts(4);

  return (
    <section className="section-pad bg-steel-900">
      <div className="container-page">
        <SectionHeading
          eyebrow="Catálogo"
          title="Los sistemas que más se piden"
          text="Cada línea se cotiza según carga, altura libre y layout. Entrá a la ficha para ver capacidades, accesorios y usos recomendados."
          action={
            <Link href="/productos" className="btn-outline">
              Ver todo el catálogo
              <ArrowRightIcon />
            </Link>
          }
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, index) => (
            <Reveal key={product.slug} delay={index * 80} className="h-full">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
