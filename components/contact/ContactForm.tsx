"use client";

import { useState, type FormEvent } from "react";
import { company, mailtoLink, products, whatsappLink } from "@/lib/products";
import { MailIcon, WhatsAppIcon } from "@/components/common/Icons";

type Channel = "whatsapp" | "email";

type FormState = {
  nombre: string;
  empresa: string;
  telefono: string;
  email: string;
  sistema: string;
  medidas: string;
  mensaje: string;
};

const initialState: FormState = {
  nombre: "",
  empresa: "",
  telefono: "",
  email: "",
  sistema: "",
  medidas: "",
  mensaje: "",
};

/**
 * AGC: Formulario de cotizacion sin backend.
 * AGC: Arma un mensaje ordenado y lo envia por WhatsApp o por email segun el canal elegido.
 */
export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [channel, setChannel] = useState<Channel>("whatsapp");
  const [sent, setSent] = useState(false);

  const update = (field: keyof FormState) => (value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  /** AGC: Arma el cuerpo del mensaje solo con los campos completados. */
  function buildMessage(): string {
    const lines = [
      `Consulta de cotización — ${company.name}`,
      `Nombre: ${form.nombre}`,
      form.empresa && `Empresa: ${form.empresa}`,
      `Teléfono: ${form.telefono}`,
      form.email && `Email: ${form.email}`,
      form.sistema && `Sistema de interés: ${form.sistema}`,
      form.medidas && `Espacio disponible: ${form.medidas}`,
      form.mensaje && `Detalle: ${form.mensaje}`,
    ].filter(Boolean);
    return lines.join("\n");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = buildMessage();

    if (channel === "whatsapp") {
      window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailtoLink(
        `Cotización de estanterías — ${form.nombre || "consulta web"}`,
        message,
      );
    }
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="panel p-6 sm:p-8">
      <fieldset>
        <legend className="field-label">Canal de respuesta</legend>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {(
            [
              { id: "whatsapp", label: "WhatsApp", icon: <WhatsAppIcon className="h-4 w-4" /> },
              { id: "email", label: "Email", icon: <MailIcon className="h-4 w-4" /> },
            ] as const
          ).map((option) => {
            const selected = channel === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setChannel(option.id)}
                aria-pressed={selected}
                className={`chip justify-center ${
                  selected
                    ? "border-ember bg-ember/15 text-ember"
                    : "border-white/12 bg-steel-950 text-steel-200 hover:border-white/35 hover:text-white"
                }`}
              >
                {option.icon}
                {option.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="field-label">Nombre y apellido *</span>
          <input
            required
            name="nombre"
            value={form.nombre}
            onChange={(event) => update("nombre")(event.target.value)}
            className="field"
            placeholder="Ej: Marina López"
          />
        </label>
        <label className="block">
          <span className="field-label">Empresa</span>
          <input
            name="empresa"
            value={form.empresa}
            onChange={(event) => update("empresa")(event.target.value)}
            className="field"
            placeholder="Opcional"
          />
        </label>
        <label className="block">
          <span className="field-label">Teléfono *</span>
          <input
            required
            type="tel"
            name="telefono"
            value={form.telefono}
            onChange={(event) => update("telefono")(event.target.value)}
            className="field"
            placeholder="Con característica"
          />
        </label>
        <label className="block">
          <span className="field-label">Email</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={(event) => update("email")(event.target.value)}
            className="field"
            placeholder="tucorreo@empresa.com"
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="field-label">Sistema de interés</span>
        <select
          name="sistema"
          value={form.sistema}
          onChange={(event) => update("sistema")(event.target.value)}
          className="field"
        >
          <option value="">Todavía no sé cuál me conviene</option>
          {products.map((product) => (
            <option key={product.slug} value={product.name}>
              {product.name}
            </option>
          ))}
        </select>
      </label>

      <label className="mt-5 block">
        <span className="field-label">Espacio disponible</span>
        <input
          name="medidas"
          value={form.medidas}
          onChange={(event) => update("medidas")(event.target.value)}
          className="field"
          placeholder="Ej: 12 m de largo x 3,50 m de altura libre"
        />
      </label>

      <label className="mt-5 block">
        <span className="field-label">Qué necesitás guardar *</span>
        <textarea
          required
          rows={4}
          name="mensaje"
          value={form.mensaje}
          onChange={(event) => update("mensaje")(event.target.value)}
          className="field resize-y"
          placeholder="Ej: cajas de repuestos de hasta 25 kg, unas 300 posiciones"
        />
      </label>

      <button type="submit" className="btn-primary mt-7 w-full">
        {channel === "whatsapp" ? (
          <>
            <WhatsAppIcon className="h-4 w-4" />
            Enviar por WhatsApp
          </>
        ) : (
          <>
            <MailIcon className="h-4 w-4" />
            Enviar por email
          </>
        )}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-steel-400">
        Al enviar se abre tu {channel === "whatsapp" ? "WhatsApp" : "cliente de correo"} con el
        mensaje ya redactado. No guardamos tus datos en ningún servidor.
      </p>

      {sent && (
        <p className="mt-4 border border-ember/40 bg-ember/10 px-4 py-3 text-sm text-ember-soft">
          Listo, abrimos {channel === "whatsapp" ? "WhatsApp" : "tu correo"} con la consulta
          cargada. Si no se abrió, escribinos a {company.phoneLabel} o {company.email}.
        </p>
      )}
    </form>
  );
}
