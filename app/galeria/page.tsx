import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Galería de instalaciones",
  description:
    "Fotos reales de estanterías y racks instalados: líneas continuas, picking con estante macizo, ubicaciones señalizadas y sistemas trabajando a plena carga.",
};

/** AGC: Galeria de obra con filtros y visor a pantalla completa. */
export default function GaleriaPage() {
  return (
    <>
      <PageHero
        eyebrow="Instalaciones"
        title="Así se ve nuestro trabajo cargado y en uso"
        text="Sin renders ni fotos de banco de imágenes: estanterías montadas, señalizadas y soportando el stock del día a día."
        image="/galeria/rack-carga-cajas.jpg"
        crumbs={[{ label: "Galería" }]}
      />

      <section className="section-pad bg-steel-900">
        <div className="container-page">
          <GalleryGrid />

          <div className="mt-14 border border-white/10 bg-steel-800/40 p-8 lg:p-10">
            <h2 className="font-display text-2xl uppercase tracking-[0.04em] text-white">
              Qué mirar en estas fotos
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                  Alineación
                </p>
                <p className="mt-2 text-sm leading-relaxed text-steel-200">
                  Los parantes quedan a plomo y los niveles a la misma altura en toda la línea.
                  Eso es montaje nivelado, no suerte.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                  Comportamiento en carga
                </p>
                <p className="mt-2 text-sm leading-relaxed text-steel-200">
                  Estantes cargados con bultos voluminosos y sin flecha visible: la estructura
                  está dimensionada, no al límite.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">
                  Señalización
                </p>
                <p className="mt-2 text-sm leading-relaxed text-steel-200">
                  Niveles numerados y gavetas etiquetadas. Un depósito así se inventaría sin
                  depender de la memoria de nadie.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
