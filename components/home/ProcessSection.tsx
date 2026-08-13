import { processSteps } from "@/lib/content";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

/** AGC: Linea de tiempo del proceso comercial, de la consulta al montaje. */
export function ProcessSection() {
  return (
    <section className="section-pad bg-steel-900">
      <div className="container-page">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="De la consulta al depósito montado"
          text="Cuatro pasos, sin vueltas. Todo queda por escrito antes de que fabriquemos una sola pieza."
        />

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step.step} className="h-full">
              <Reveal delay={index * 90} className="h-full">
                <div className="flex h-full flex-col border-t-2 border-ember/40 bg-steel-800/40 p-7">
                  <span className="font-display text-5xl leading-none text-white/10">
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-display text-xl uppercase tracking-[0.04em] text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-steel-200">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
