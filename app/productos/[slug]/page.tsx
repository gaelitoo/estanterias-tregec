import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  company,
  getProductBySlug,
  mailtoLink,
  productCategories,
  products,
  whatsappLink,
} from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";
import { ArrowRightIcon, CheckIcon, MailIcon, WhatsAppIcon } from "@/components/common/Icons";

type PageProps = {
  params: { slug: string };
};

/** AGC: Prerender de todas las fichas en build. El catalogo es estatico. */
export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return { title: "Producto no encontrado" };

  return {
    title: product.name,
    description: product.tagline,
    openGraph: {
      title: `${product.name} | ${company.name}`,
      description: product.tagline,
      images: [{ url: product.image }],
    },
  };
}

/** AGC: Ficha de producto con specs, prestaciones, usos y productos relacionados. */
export default function ProductoPage({ params }: PageProps) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const category = productCategories.find((item) => item.id === product.category);
  const related = products
    .filter((item) => item.slug !== product.slug && item.category === product.category)
    .concat(products.filter((item) => item.slug !== product.slug))
    .filter((item, index, list) => list.findIndex((i) => i.slug === item.slug) === index)
    .slice(0, 3);

  const consultaWhatsapp = whatsappLink(
    `Hola ${company.shortName}, quiero cotizar el sistema "${product.name}".`,
  );
  const consultaEmail = mailtoLink(
    `Consulta por ${product.name}`,
    `Hola, quiero información y precio del sistema "${product.name}".`,
  );

  // AGC: Datos estructurados para que buscadores muestren la ficha como producto.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: category?.label,
    brand: { "@type": "Brand", name: company.name },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-white/10 bg-steel-950 pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="container-page">
          <nav aria-label="Ruta de navegación" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-steel-400">
              <li>
                <Link href="/" className="transition hover:text-ember">
                  Inicio
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <Link href="/productos" className="transition hover:text-ember">
                  Productos
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                <span className="text-steel-200">{product.name}</span>
              </li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/10 shadow-panel">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
              {product.referenceImage && (
                <p className="mt-3 text-xs uppercase tracking-[0.16em] text-steel-600">
                  Imagen de referencia del sistema
                </p>
              )}
            </div>

            <div>
              {category && (
                <p className="eyebrow">
                  <span className="h-px w-8 bg-ember" aria-hidden="true" />
                  {category.label}
                </p>
              )}
              <h1 className="mt-4 heading-xl text-balance">{product.name}</h1>
              <p className="mt-5 text-lg leading-relaxed text-ember-soft">{product.tagline}</p>
              <p className="mt-5 leading-relaxed text-steel-200">{product.description}</p>

              <dl className="mt-9 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="bg-steel-900 p-5">
                    <dt className="text-xs uppercase tracking-[0.16em] text-steel-400">
                      {spec.label}
                    </dt>
                    <dd className="mt-2 font-display text-xl tracking-wide text-white">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={consultaWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Cotizar este sistema
                </a>
                <a href={consultaEmail} className="btn-ghost">
                  <MailIcon className="h-4 w-4" />
                  Consultar por email
                </a>
              </div>

              <p className="mt-4 text-xs text-steel-400">
                Respondemos con precio por cuerpo, accesorios y opción de montaje.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-steel-900">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">
              <span className="h-px w-8 bg-ember" aria-hidden="true" />
              Prestaciones
            </p>
            <h2 className="mt-4 heading-lg">Qué incluye el sistema</h2>
            <ul className="mt-8 space-y-4">
              {product.features.map((feature) => (
                <li key={feature} className="flex gap-4 border-b border-white/10 pb-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-ember/15 text-ember">
                    <CheckIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-steel-100">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">
              <span className="h-px w-8 bg-ember" aria-hidden="true" />
              Aplicaciones
            </p>
            <h2 className="mt-4 heading-lg">Dónde rinde mejor</h2>
            <div className="mt-8 grid gap-4">
              {product.uses.map((use, index) => (
                <div
                  key={use}
                  className="flex items-center gap-5 border border-white/10 bg-steel-800/40 p-5"
                >
                  <span className="font-display text-3xl leading-none text-white/15">
                    0{index + 1}
                  </span>
                  <span className="text-steel-100">{use}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 border border-ember/30 bg-ember/5 p-6">
              <p className="font-display text-xl uppercase tracking-[0.04em] text-white">
                ¿No estás seguro de que sea este?
              </p>
              <p className="mt-3 text-sm leading-relaxed text-steel-200">
                Mandanos una foto del espacio y el peso aproximado de lo que vas a guardar. Te
                decimos qué sistema conviene y por qué.
              </p>
              <Link href="/contacto" className="btn-outline mt-6">
                Pedir asesoramiento
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-steel-950">
        <div className="container-page">
          <SectionHeading
            eyebrow="También te puede servir"
            title="Otros sistemas del catálogo"
            action={
              <Link href="/productos" className="btn-outline">
                Ver catálogo
                <ArrowRightIcon />
              </Link>
            }
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80} className="h-full">
                <ProductCard product={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
