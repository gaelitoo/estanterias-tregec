import Link from "next/link";
import { company, whatsappLink } from "@/lib/products";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/common/Icons";

/** AGC: Franja de cierre con los tres canales de contacto reales. */
export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-steel-900">
      <div className="absolute inset-0 rack-grid opacity-30" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-ember/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative grid gap-10 py-16 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:py-20">
        <div>
          <p className="eyebrow">
            <span className="h-px w-8 bg-ember" aria-hidden="true" />
            Cotización sin cargo
          </p>
          <h2 className="mt-4 heading-lg text-balance">
            Contanos qué guardás y te decimos cuánto entra
          </h2>
          <p className="mt-4 max-w-xl text-steel-200">
            Con el largo disponible, la altura libre y el tipo de carga alcanza para armarte una
            propuesta. Si querés, vamos a medir.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink(
                `Hola ${company.shortName}, quiero una cotización de estanterías.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Escribir por WhatsApp
            </a>
            <Link href="/contacto" className="btn-ghost">
              Completar formulario
            </Link>
          </div>
        </div>

        <div className="panel divide-y divide-white/10">
          <a
            href={`tel:${company.phone}`}
            className="group flex items-center gap-4 p-6 transition hover:bg-steel-800/60"
          >
            <span className="flex h-11 w-11 items-center justify-center border border-ember/40 text-ember">
              <PhoneIcon />
            </span>
            <span>
              <span className="block text-xs uppercase tracking-[0.18em] text-steel-400">
                Teléfono / WhatsApp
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
            <span className="flex h-11 w-11 items-center justify-center border border-ember/40 text-ember">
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
        </div>
      </div>
    </section>
  );
}
