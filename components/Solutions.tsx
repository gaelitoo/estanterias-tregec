const items = [
  {
    title: "Más capacidad útil",
    text: "Optimizamos pasillos, niveles y alturas para aprovechar cada metro cúbico del depósito.",
  },
  {
    title: "Estructura resistente",
    text: "Perfiles metálicos dimensionados según carga, con anclajes y accesorios de seguridad.",
  },
  {
    title: "Cotización a medida",
    text: "Medimos tu espacio, proponemos layout y entregamos presupuesto claro para comprar e instalar.",
  },
];

export function Solutions() {
  return (
    <section id="soluciones" className="relative section-pad overflow-hidden bg-steel-950">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-ember/10 blur-3xl" />
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-sm uppercase tracking-[0.28em] text-ember">Por qué TreGec</p>
          <h2 className="mt-3 font-display text-4xl uppercase tracking-[0.06em] text-white sm:text-5xl">
            Estanterías pensadas para vender productividad
          </h2>
        </div>

        <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-3">
          {items.map((item, index) => (
            <div
              key={item.title}
              className="bg-steel-900 p-8 transition duration-300 hover:bg-steel-800"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="font-display text-4xl text-ember/80">
                0{index + 1}
              </span>
              <h3 className="mt-4 font-display text-2xl uppercase tracking-wide text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-steel-200">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
