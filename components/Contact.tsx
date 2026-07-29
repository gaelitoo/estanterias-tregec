"use client";

import { FormEvent, useState } from "react";
import { company } from "@/lib/products";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const nombre = String(form.get("nombre") || "");
    const telefono = String(form.get("telefono") || "");
    const mensaje = String(form.get("mensaje") || "");
    const text = encodeURIComponent(
      `Hola, soy ${nombre}. Tel: ${telefono}. Necesito cotizar racks TreGec. ${mensaje}`,
    );
    window.open(`https://wa.me/${company.whatsapp}?text=${text}`, "_blank");
    setSent(true);
  }

  return (
    <section id="contacto" className="section-pad bg-steel-900">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-ember">Contacto</p>
          <h2 className="mt-3 font-display text-4xl uppercase tracking-[0.06em] text-white sm:text-5xl">
            Pedí tu cotización
          </h2>
          <p className="mt-4 max-w-md text-steel-200">
            Contanos medidas del depósito, tipo de carga y cantidad estimada de
            posiciones. Te respondemos con una propuesta de venta.
          </p>
          <div className="mt-8 space-y-3 text-steel-100">
            <p>
              <span className="text-steel-400">WhatsApp: </span>
              {company.phoneLabel}
            </p>
            <p>
              <span className="text-steel-400">Email: </span>
              {company.email}
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-white/10 bg-steel-800/50 p-6 sm:p-8"
        >
          <label className="block text-sm uppercase tracking-wider text-steel-200">
            Nombre
            <input
              required
              name="nombre"
              className="mt-2 w-full border border-white/15 bg-steel-950 px-4 py-3 text-white outline-none transition focus:border-ember"
            />
          </label>
          <label className="mt-4 block text-sm uppercase tracking-wider text-steel-200">
            Teléfono
            <input
              required
              name="telefono"
              type="tel"
              className="mt-2 w-full border border-white/15 bg-steel-950 px-4 py-3 text-white outline-none transition focus:border-ember"
            />
          </label>
          <label className="mt-4 block text-sm uppercase tracking-wider text-steel-200">
            Qué necesitás
            <textarea
              required
              name="mensaje"
              rows={4}
              placeholder="Ej: rack selectivo para 80 pallets, altura libre 6 m"
              className="mt-2 w-full border border-white/15 bg-steel-950 px-4 py-3 text-white outline-none transition focus:border-ember"
            />
          </label>
          <button type="submit" className="btn-primary mt-6 w-full uppercase tracking-wider">
            Enviar por WhatsApp
          </button>
          {sent && (
            <p className="mt-3 text-sm text-ember-soft">
              Se abrió WhatsApp con tu mensaje. Completá el número real en{" "}
              <code className="text-white">lib/products.ts</code>.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
