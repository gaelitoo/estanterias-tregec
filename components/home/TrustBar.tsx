import { sectors } from "@/lib/content";

/** AGC: Franja de sectores atendidos. Refuerza versatilidad del producto sin inventar metricas. */
export function TrustBar() {
  return (
    <section className="border-y border-white/10 bg-steel-900" aria-label="Sectores que atendemos">
      <div className="container-page py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.22em] text-ember">
            Trabajamos con
          </p>
          <ul className="no-scrollbar flex gap-3 overflow-x-auto sm:flex-wrap sm:overflow-visible">
            {sectors.map((sector) => (
              <li
                key={sector}
                className="whitespace-nowrap border border-white/10 px-3 py-1.5 text-xs uppercase tracking-[0.12em] text-steel-200"
              >
                {sector}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
