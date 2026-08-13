"use client";

import { useMemo, useState } from "react";
import { productCategories, products, type ProductCategoryId } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";
import { Reveal } from "@/components/common/Reveal";

type FilterId = ProductCategoryId | "todos";

/** AGC: Catalogo interactivo con filtro por categoria y busqueda por texto. */
export function ProductExplorer() {
  const [filter, setFilter] = useState<FilterId>("todos");
  const [query, setQuery] = useState("");

  const activeCategory = productCategories.find((category) => category.id === filter);

  const visibleProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = filter === "todos" || product.category === filter;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      // AGC: La busqueda cubre nombre, bajada y usos para que sirva con terminos coloquiales.
      return [product.name, product.tagline, product.description, ...product.uses]
        .join(" ")
        .toLowerCase()
        .includes(normalized);
    });
  }, [filter, query]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {productCategories.map((category) => {
            const selected = category.id === filter;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setFilter(category.id)}
                aria-pressed={selected}
                className={`chip whitespace-nowrap ${
                  selected
                    ? "border-ember bg-ember/15 text-ember"
                    : "border-white/12 bg-steel-800/50 text-steel-200 hover:border-white/35 hover:text-white"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="buscador-catalogo" className="sr-only">
            Buscar en el catálogo
          </label>
          <input
            id="buscador-catalogo"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar: pallets, gavetas, picking…"
            className="field mt-0"
          />
        </div>
      </div>

      {activeCategory && (
        <p className="mt-6 text-sm text-steel-400">
          {activeCategory.description}{" "}
          <span className="text-steel-200">
            {visibleProducts.length}{" "}
            {visibleProducts.length === 1 ? "sistema disponible" : "sistemas disponibles"}.
          </span>
        </p>
      )}

      {visibleProducts.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product, index) => (
            <Reveal key={product.slug} delay={index * 60} className="h-full">
              <ProductCard product={product} priority={index < 3} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="mt-10 border border-dashed border-white/15 p-12 text-center">
          <p className="font-display text-2xl uppercase tracking-wide text-white">
            No encontramos ese sistema
          </p>
          <p className="mt-3 text-sm text-steel-400">
            Probá con otra palabra o escribinos: fabricamos configuraciones a medida.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("todos");
            }}
            className="btn-outline mt-6"
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
}
