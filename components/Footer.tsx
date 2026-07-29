import { company } from "@/lib/products";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-steel-950 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-3xl uppercase tracking-[0.08em] text-white">
            {company.name}
          </p>
          <p className="mt-2 text-sm text-steel-400">{company.tagline}</p>
        </div>
        <p className="text-sm text-steel-400">
          © {new Date().getFullYear()} {company.shortName}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
