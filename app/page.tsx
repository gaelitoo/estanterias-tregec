import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { ValueProps } from "@/components/home/ValueProps";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CtaBand } from "@/components/home/CtaBand";

/** AGC: Portada. Orden narrativo: propuesta, prueba social, valor, catálogo, obra, proceso y cierre. */
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ValueProps />
      <FeaturedProducts />
      <GalleryPreview />
      <ProcessSection />
      <CtaBand />
    </>
  );
}
