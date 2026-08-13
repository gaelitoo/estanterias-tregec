import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { productCategories } from "@/lib/products";
import { ArrowRightIcon } from "@/components/common/Icons";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

/** AGC: Tarjeta de producto usada en la home y en el catalogo filtrable. */
export function ProductCard({ product, priority = false }: ProductCardProps) {
  const category = productCategories.find((item) => item.id === product.category);

  return (
    <Link
      href={`/productos/${product.slug}`}
      className="group flex h-full flex-col border border-white/10 bg-steel-800/40 transition duration-300 hover:border-ember/60 hover:bg-steel-800"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          className="object-cover transition duration-700 group-hover:scale-[1.05]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-steel-950 via-steel-950/25 to-transparent"
          aria-hidden="true"
        />
        {category && (
          <span className="absolute left-3 top-3 border border-white/20 bg-steel-950/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-steel-100">
            {category.label}
          </span>
        )}
        {product.referenceImage && (
          <span className="absolute right-3 top-3 border border-white/15 bg-steel-950/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-steel-400">
            Foto de referencia
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl uppercase leading-tight tracking-[0.04em] text-white transition group-hover:text-ember-soft">
          {product.name}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-steel-200">{product.tagline}</p>
        <p className="mt-4 text-xs uppercase tracking-[0.14em] text-steel-400">
          {product.specs[0]?.label}: <span className="text-steel-100">{product.specs[0]?.value}</span>
        </p>
        <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ember">
          Ver ficha
          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
