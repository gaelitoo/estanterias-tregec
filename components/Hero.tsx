import Image from "next/image";
import { company } from "@/lib/products";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-[100svh] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=85"
        alt="Estanterías metálicas industriales en depósito"
        fill
        priority
        className="object-cover object-center animate-fade"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-steel-950 via-steel-950/85 to-steel-900/40" />
      <div className="absolute inset-0 rack-grid opacity-40" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-5 pb-16 pt-28 sm:justify-center sm:px-8 sm:pb-24">
        <p className="animate-rise font-display text-5xl uppercase leading-none tracking-[0.06em] text-white sm:text-7xl md:text-8xl lg:text-9xl">
          {company.name}
        </p>
        <span className="mt-4 h-1 w-24 origin-left scale-x-0 bg-ember animate-sweep" />
        <h1 className="mt-6 max-w-xl animate-rise-delay font-display text-2xl uppercase tracking-[0.08em] text-concrete sm:text-3xl">
          Racks de estantería para venta
        </h1>
        <p className="mt-4 max-w-md animate-rise-delay-2 text-base leading-relaxed text-steel-200 sm:text-lg">
          Diseñamos e instalamos sistemas de almacenamiento metálico para depósitos
          que necesitan orden, resistencia y más metros cúbicos útiles.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 animate-rise-delay-2">
          <a href="#productos" className="btn-primary uppercase tracking-wider">
            Ver racks
          </a>
          <a href="#contacto" className="btn-ghost uppercase tracking-wider">
            Cotizar ahora
          </a>
        </div>
      </div>
    </section>
  );
}
