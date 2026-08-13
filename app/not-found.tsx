import Link from "next/link";
import { ArrowRightIcon } from "@/components/common/Icons";

/** AGC: Pagina 404 con salida clara hacia catalogo y contacto. */
export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-steel-950 pt-32">
      <div className="absolute inset-0 rack-grid opacity-40" aria-hidden="true" />
      <div className="container-page relative">
        <p className="eyebrow">
          <span className="h-px w-8 bg-ember" aria-hidden="true" />
          Error 404
        </p>
        <h1 className="mt-4 heading-xl">Esta posición está vacía</h1>
        <p className="mt-5 max-w-xl text-steel-200">
          La página que buscás no existe o cambió de lugar. Probá con el catálogo completo o
          escribinos y te orientamos.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/productos" className="btn-primary">
            Ver catálogo
            <ArrowRightIcon />
          </Link>
          <Link href="/contacto" className="btn-ghost">
            Contacto
          </Link>
        </div>
      </div>
    </section>
  );
}
