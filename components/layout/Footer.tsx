import Link from "next/link";
import { navItems } from "@/lib/content";
import { company, products } from "@/lib/products";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/common/Icons";

/** AGC: Pie de pagina con navegacion secundaria, catalogo y datos de contacto reales. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-steel-950">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-3xl uppercase tracking-[0.08em] text-white">
              {company.name}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-steel-400">
              {company.tagline}. Fabricación, venta e instalación de sistemas de almacenaje
              metálico para depósitos, talleres e industria.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Escribir por WhatsApp"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-steel-200 transition hover:border-ember hover:text-ember"
              >
                <WhatsAppIcon />
              </a>
              <a
                href={`mailto:${company.email}`}
                aria-label="Enviar un email"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-steel-200 transition hover:border-ember hover:text-ember"
              >
                <MailIcon />
              </a>
              <a
                href={`tel:${company.phone}`}
                aria-label="Llamar por teléfono"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-steel-200 transition hover:border-ember hover:text-ember"
              >
                <PhoneIcon />
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ember">Secciones</p>
            <ul className="mt-5 space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-steel-200 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ember">Catálogo</p>
            <ul className="mt-5 space-y-3 text-sm">
              {products.slice(0, 6).map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/productos/${product.slug}`}
                    className="text-steel-200 transition hover:text-white"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ember">Contacto</p>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <span className="block text-xs uppercase tracking-[0.16em] text-steel-600">
                  Teléfono / WhatsApp
                </span>
                <a
                  href={`tel:${company.phone}`}
                  className="text-steel-100 transition hover:text-ember"
                >
                  {company.phoneLabel}
                </a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-[0.16em] text-steel-600">
                  Email
                </span>
                <a
                  href={`mailto:${company.email}`}
                  className="break-all text-steel-100 transition hover:text-ember"
                >
                  {company.email}
                </a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-[0.16em] text-steel-600">
                  Horario
                </span>
                <span className="text-steel-100">{company.scheduleLabel}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-steel-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.shortName}. Todos los derechos reservados.
          </p>
          <p className="uppercase tracking-[0.22em]">Racks · Estanterías · Almacenaje industrial</p>
        </div>
      </div>
    </footer>
  );
}
