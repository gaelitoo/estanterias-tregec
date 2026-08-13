import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { Faq } from "@/components/contact/Faq";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/common/Icons";
import { company, whatsappLink } from "@/lib/products";

export const metadata: Metadata = {
  title: "Contacto y cotización",
  description: `Pedí tu cotización de racks y estanterías. Teléfono y WhatsApp ${company.phoneLabel} · Email ${company.email}.`,
};

const checklist = [
  "Largo disponible de pared o pasillo",
  "Altura libre hasta el techo o hasta la viga más baja",
  "Qué vas a guardar y peso aproximado por posición",
  "Si vas a operar a mano, con zorra o con autoelevador",
];

/** AGC: Pagina de contacto: canales directos, formulario, checklist y preguntas frecuentes. */
export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Pedí tu cotización"
        text="Respondemos con una propuesta concreta: sistema recomendado, cantidad de posiciones y precio. Sin compromiso de compra."
        image="/galeria/picking-estantes-madera.jpg"
        crumbs={[{ label: "Contacto" }]}
      />

      <section className="section-pad bg-steel-900">
        <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow">
              <span className="h-px w-8 bg-ember" aria-hidden="true" />
              Canales directos
            </p>
            <h2 className="mt-4 heading-lg">Escribinos por donde te quede cómodo</h2>

            <div className="mt-8 divide-y divide-white/10 border border-white/10">
              <a
                href={whatsappLink(
                  `Hola ${company.shortName}, quiero cotizar estanterías para mi depósito.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-6 transition hover:bg-steel-800/60"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ember/40 text-ember">
                  <WhatsAppIcon />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-steel-400">
                    WhatsApp
                  </span>
                  <span className="mt-1 block text-lg text-white transition group-hover:text-ember-soft">
                    {company.phoneLabel}
                  </span>
                </span>
              </a>

              <a
                href={`tel:${company.phone}`}
                className="group flex items-center gap-4 p-6 transition hover:bg-steel-800/60"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ember/40 text-ember">
                  <PhoneIcon />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-steel-400">
                    Teléfono
                  </span>
                  <span className="mt-1 block text-lg text-white transition group-hover:text-ember-soft">
                    {company.phoneLabel}
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${company.email}`}
                className="group flex items-center gap-4 p-6 transition hover:bg-steel-800/60"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ember/40 text-ember">
                  <MailIcon />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-[0.18em] text-steel-400">
                    Email
                  </span>
                  <span className="mt-1 block break-all text-lg text-white transition group-hover:text-ember-soft">
                    {company.email}
                  </span>
                </span>
              </a>

              <div className="flex items-center gap-4 p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 text-steel-400">
                  ⏱
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-steel-400">
                    Horario de atención
                  </span>
                  <span className="mt-1 block text-lg text-white">{company.scheduleLabel}</span>
                </span>
              </div>
            </div>

            <div className="mt-8 border border-ember/30 bg-ember/5 p-6">
              <p className="font-display text-xl uppercase tracking-[0.04em] text-white">
                Tené a mano estos datos
              </p>
              <ul className="mt-4 space-y-2 text-sm text-steel-200">
                {checklist.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-ember" aria-hidden="true">
                      ▸
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-steel-400">
                Con una foto del espacio ya podemos empezar a trabajar.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="section-pad bg-steel-950">
        <div className="container-page max-w-4xl">
          <SectionHeading
            eyebrow="Preguntas frecuentes"
            title="Lo que nos preguntan antes de comprar"
            align="center"
          />
          <div className="mt-10">
            <Faq />
          </div>
        </div>
      </section>
    </>
  );
}
