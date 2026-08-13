import { valueProps } from "@/lib/content";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

/** AGC: Diferenciales de TreGec. Grilla con separadores de 1 px al estilo tablero industrial. */
export function ValueProps() {
  return (
    <section className="relative section-pad overflow-hidden bg-steel-950">
      <div
        className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-ember/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="Por qué TreGec"
          title="No vendemos hierro: vendemos metros cúbicos utilizables"
          text="Un depósito ordenado se nota en el tiempo de preparación de pedidos y en la cantidad de stock que entra en el mismo galpón. Ese es el resultado que cotizamos."
        />

        <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((item, index) => (
            <Reveal key={item.title} delay={index * 90} className="h-full">
              <div className="flex h-full flex-col bg-steel-900 p-8 transition duration-300 hover:bg-steel-800">
                <span className="font-display text-4xl leading-none text-ember/80">
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-display text-xl uppercase leading-tight tracking-[0.04em] text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-steel-200">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
