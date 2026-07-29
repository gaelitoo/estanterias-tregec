"use client";

import Image from "next/image";
import { useState } from "react";
import { products, company } from "@/lib/products";

export function ProductCatalog() {
  const [activeId, setActiveId] = useState(products[0].id);
  const active = products.find((p) => p.id === activeId) ?? products[0];
  const waMessage = encodeURIComponent(
    `Hola, quiero cotizar el ${active.name} de ${company.name}.`,
  );

  return (
    <section id="productos" className="section-pad bg-steel-900">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.28em] text-ember">Catálogo</p>
          <h2 className="mt-3 font-display text-4xl uppercase tracking-[0.06em] text-white sm:text-5xl">
            Racks listos para tu operación
          </h2>
          <p className="mt-4 text-steel-200">
            Elegí el sistema que mejor se adapta a tu depósito. Cada línea se cotiza a
            medida según carga, altura y layout.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {products.map((product) => {
              const selected = product.id === activeId;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setActiveId(product.id)}
                  className={`min-w-[200px] border px-4 py-4 text-left transition duration-300 lg:min-w-0 ${
                    selected
                      ? "border-ember bg-ember/10 text-white"
                      : "border-white/10 bg-steel-800/60 text-steel-200 hover:border-white/30"
                  }`}
                >
                  <span className="font-display text-xl uppercase tracking-wide">
                    {product.name}
                  </span>
                  <span className="mt-1 block text-sm text-steel-400">
                    {product.use}
                  </span>
                </button>
              );
            })}
          </div>

          <article className="overflow-hidden border border-white/10 bg-steel-800/40">
            <div className="relative aspect-[16/10] w-full">
              <Image
                key={active.id}
                src={active.image}
                alt={active.name}
                fill
                className="object-cover transition duration-700"
                sizes="(max-width: 1024px) 100vw, 70vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-steel-950/90 via-transparent to-transparent" />
            </div>
            <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:p-8">
              <div>
                <h3 className="font-display text-3xl uppercase tracking-[0.06em] text-white">
                  {active.name}
                </h3>
                <p className="mt-3 max-w-xl text-steel-200">{active.tagline}</p>
                <ul className="mt-5 space-y-2 text-sm text-steel-100">
                  <li className="flex gap-2">
                    <span className="text-ember">▸</span>
                    {active.capacity}
                  </li>
                  <li className="flex gap-2">
                    <span className="text-ember">▸</span>
                    {active.heights}
                  </li>
                  <li className="flex gap-2">
                    <span className="text-ember">▸</span>
                    Uso: {active.use}
                  </li>
                </ul>
              </div>
              <div className="flex flex-col justify-end gap-3">
                <a
                  href={`https://wa.me/${company.whatsapp}?text=${waMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary uppercase tracking-wider"
                >
                  Cotizar por WhatsApp
                </a>
                <a href="#contacto" className="btn-ghost uppercase tracking-wider">
                  Dejar datos
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
