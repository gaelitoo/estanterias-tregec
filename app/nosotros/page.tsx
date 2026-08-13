import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CtaBand } from "@/components/home/CtaBand";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ArrowRightIcon, CheckIcon } from "@/components/common/Icons";
import { sectors, valueProps } from "@/lib/content";
import { company } from "@/lib/products";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Cómo trabaja Estanterías TreGec: relevamiento en obra, cálculo por carga real, fabricación, entrega y montaje de sistemas de almacenaje metálico.",
};

const commitments = [
  "Presupuesto detallado por sistema, accesorios y montaje",
  "Perfiles y espesores acordes a la carga declarada",
  "Anclaje a piso y nivelación incluidos en el montaje",
  "Sistemas ampliables: sumás cuerpos sin cambiar lo instalado",
  "Asesoramiento sobre circulación y seguridad del depósito",
];

/** AGC: Pagina institucional: quienes somos, compromisos, proceso y sectores. */
export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title="Especialistas en ordenar depósitos que ya no dan más"
        text="Trabajamos con empresas que crecieron más rápido que su galpón. Antes de vender un rack, entendemos cómo se mueve el stock adentro."
        image="/galeria/pasillo-deposito.jpg"
        crumbs={[{ label: "Nosotros" }]}
      />

      <section className="section-pad bg-steel-900">
        <div className="container-page grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">
              <span className="h-px w-8 bg-ember" aria-hidden="true" />
              La empresa
            </p>
            <h2 className="mt-4 heading-lg text-balance">
              Fabricamos, vendemos e instalamos. Las tres cosas.
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-steel-200">
              <p>
                {company.name} nació resolviendo un problema concreto: depósitos con mercadería
                apilada en el piso, pasillos que se achican y stock que aparece cuando ya se
                volvió a comprar.
              </p>
              <p>
                Como controlamos la fabricación, no dependemos del stock de un tercero para
                ajustar una medida. Y como hacemos el montaje, nos hacemos cargo del resultado
                completo: no entregamos un pallet de perfiles con un manual adentro.
              </p>
              <p>
                Trabajamos igual con una estantería de repuestos para un taller que con una línea
                de racks selectivos para un centro de distribución. Cambia la escala, no el
                criterio.
              </p>
            </div>

            <ul className="mt-8 space-y-3">
              {commitments.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-steel-100">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-ember/15 text-ember">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/contacto" className="btn-primary mt-9">
              Hablemos de tu depósito
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden border border-white/10">
              <Image
                src="/galeria/estanteria-niveles-senalizados.jpg"
                alt="Estantería metálica con niveles numerados para control de inventario"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 45vw, 22vw"
              />
            </div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden border border-white/10">
              <Image
                src="/galeria/estanteria-gavetas.jpg"
                alt="Estantería con gavetas plásticas etiquetadas para repuestos pequeños"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 45vw, 22vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-steel-950">
        <div className="container-page">
          <SectionHeading
            eyebrow="Criterio de trabajo"
            title="Cuatro cosas que no negociamos"
            text="Son las que evitan el reclamo posterior y las que hacen que un cliente vuelva cuando necesita ampliar."
          />
          <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2">
            {valueProps.map((item, index) => (
              <Reveal key={item.title} delay={index * 80} className="h-full">
                <div className="flex h-full flex-col bg-steel-900 p-8">
                  <span className="font-display text-4xl leading-none text-ember/80">
                    0{index + 1}
                  </span>
                  <h3 className="mt-5 font-display text-2xl uppercase tracking-[0.04em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-steel-200">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />

      <section className="section-pad bg-steel-950">
        <div className="container-page">
          <SectionHeading
            eyebrow="Sectores"
            title="Depósitos donde ya trabajamos"
            text="Cada rubro tiene su lógica de carga y de rotación. El sistema se elige por eso, no por catálogo."
          />
          <div className="mt-10 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((sector) => (
              <div
                key={sector}
                className="bg-steel-900 p-6 text-sm uppercase tracking-[0.1em] text-steel-200 transition hover:bg-steel-800 hover:text-white"
              >
                {sector}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
