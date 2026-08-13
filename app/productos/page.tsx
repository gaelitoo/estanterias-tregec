import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProductExplorer } from "@/components/products/ProductExplorer";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "Catálogo de racks y estanterías",
  description:
    "Estantería modular, picking, carga media, gavetas, rack selectivo de pallets, drive-in y cantilever. Filtrá por tipo de carga y mirá capacidades reales.",
};

/** AGC: Catalogo completo con filtro por categoria y buscador. */
export default function ProductosPage() {
  return (
    <>
      <PageHero
        eyebrow="Catálogo"
        title="Un sistema para cada tipo de carga"
        text="Ocho líneas de almacenaje metálico, de la estantería de repuestos al rack de pallets. Filtrá por tipo de carga o buscá por lo que necesitás guardar."
        image="/galeria/estanteria-modular-blanca.jpg"
        crumbs={[{ label: "Productos" }]}
      />

      <section className="section-pad bg-steel-900">
        <div className="container-page">
          <ProductExplorer />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
