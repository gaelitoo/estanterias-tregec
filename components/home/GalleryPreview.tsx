import Image from "next/image";
import Link from "next/link";
import { gallery } from "@/lib/content";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ArrowRightIcon } from "@/components/common/Icons";

/** AGC: Adelanto de la galeria en la home. Muestra 3 fotos reales y deriva a /galeria. */
export function GalleryPreview() {
  const preview = gallery.slice(0, 3);

  return (
    <section className="section-pad bg-steel-950">
      <div className="container-page">
        <SectionHeading
          eyebrow="Instalaciones"
          title="Fotos de depósitos, no de catálogo"
          text="Estas son estanterías trabajando: cargadas, señalizadas y en uso diario. Es la mejor forma de mostrar cómo se ve el resultado en un galpón real."
          action={
            <Link href="/galeria" className="btn-outline">
              Ver galería completa
              <ArrowRightIcon />
            </Link>
          }
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {preview.map((item, index) => (
            <Reveal key={item.src} delay={index * 90}>
              <Link
                href="/galeria"
                className="group relative block overflow-hidden border border-white/10 transition duration-300 hover:border-ember/60"
              >
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-steel-950 via-steel-950/20 to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ember">
                    {item.tag}
                  </p>
                  <p className="mt-2 font-display text-xl uppercase tracking-[0.04em] text-white">
                    {item.title}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
