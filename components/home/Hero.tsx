import Image from "next/image";
import Link from "next/link";
import { company, whatsappLink } from "@/lib/products";
import { ArrowRightIcon, CheckIcon, WhatsAppIcon } from "@/components/common/Icons";

const highlights = [
  "Relevamiento y layout sin cargo",
  "Estructura calculada por carga real",
  "Entrega, montaje y anclaje",
];

/**
 * AGC: Hero de la home en dos columnas.
 * AGC: Se usa composicion con fotos verticales reales del deposito en vez de una foto full-bleed,
 * AGC: porque las tomas originales son verticales y un recorte panoramico las degradaria.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-steel-950 pb-20 pt-32 lg:pb-28 lg:pt-44">
      <div className="absolute inset-0 rack-grid opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-ember/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-ember/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="animate-rise eyebrow">
            <span className="h-px w-8 bg-ember" aria-hidden="true" />
            {company.areaLabel}
          </p>

          <h1 className="mt-5 animate-rise font-display text-5xl uppercase leading-[0.92] tracking-[0.03em] text-white sm:text-6xl lg:text-7xl">
            Racks y estanterías
            <span className="block text-ember">para depósitos reales</span>
          </h1>

          <span
            className="mt-6 block h-1 w-24 origin-left animate-sweep bg-ember"
            aria-hidden="true"
          />

          <p className="mt-6 max-w-xl animate-rise-delay text-lg leading-relaxed text-steel-200">
            Diseñamos, fabricamos e instalamos sistemas de almacenaje metálico que multiplican
            la capacidad de tu depósito sin agrandar el galpón. Desde una estantería de
            repuestos hasta una línea completa de racks para pallets.
          </p>

          <ul className="mt-8 flex animate-rise-delay-2 flex-col gap-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-steel-100">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-ember/15 text-ember">
                  <CheckIcon className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex animate-rise-delay-3 flex-wrap gap-3">
            <a
              href={whatsappLink(
                `Hola ${company.shortName}, quiero cotizar estanterías para mi depósito.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Pedir cotización
            </a>
            <Link href="/productos" className="btn-ghost">
              Ver catálogo
              <ArrowRightIcon />
            </Link>
          </div>
        </div>

        <div className="relative animate-fade">
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 shadow-panel">
            <Image
              src="/galeria/pasillo-deposito.jpg"
              alt="Pasillo de depósito con racks metálicos instalados en línea continua"
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-steel-950/80 via-transparent to-transparent"
              aria-hidden="true"
            />
            <span className="absolute left-4 top-4 border border-ember/50 bg-steel-950/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ember">
              Instalación real
            </span>
          </div>

          <div className="absolute -bottom-8 -left-6 hidden w-44 overflow-hidden border border-white/10 shadow-panel sm:block lg:-left-12 lg:w-52">
            <div className="relative aspect-[3/4] w-full">
              <Image
                src="/galeria/picking-estantes-madera.jpg"
                alt="Rack de picking con estantes de madera y gaveteras identificadas"
                fill
                className="object-cover"
                sizes="220px"
              />
            </div>
          </div>

          <div className="absolute -right-4 bottom-10 hidden border border-white/10 bg-steel-900/95 px-5 py-4 shadow-panel backdrop-blur md:block lg:-right-8">
            <p className="font-display text-2xl uppercase leading-none tracking-wide text-ember">
              Medición
            </p>
            <p className="mt-2 max-w-[9rem] text-xs leading-snug text-steel-200">
              y propuesta de layout sin cargo antes de comprar
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
