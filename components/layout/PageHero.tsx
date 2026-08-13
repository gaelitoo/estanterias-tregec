import Image from "next/image";
import Link from "next/link";

type Crumb = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  text?: string;
  image: string;
  crumbs?: Crumb[];
};

/** AGC: Cabecera de paginas interiores: imagen de fondo, breadcrumb y titulo. */
export function PageHero({ eyebrow, title, text, image, crumbs = [] }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <Image
        src={image}
        alt=""
        fill
        priority
        aria-hidden="true"
        className="object-cover object-center opacity-35"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-steel-950 via-steel-950/90 to-steel-950/50" />
      <div className="absolute inset-0 rack-grid opacity-30" />

      <div className="container-page relative pb-16 pt-36 lg:pb-20 lg:pt-44">
        {crumbs.length > 0 && (
          <nav aria-label="Ruta de navegación" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-steel-400">
              <li>
                <Link href="/" className="transition hover:text-ember">
                  Inicio
                </Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition hover:text-ember">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-steel-200">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <p className="eyebrow">
          <span className="h-px w-8 bg-ember" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-4 heading-xl max-w-3xl text-balance">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-base leading-relaxed text-steel-200">{text}</p>}
      </div>
    </section>
  );
}
