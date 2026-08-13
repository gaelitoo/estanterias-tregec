"use client";

import { useEffect, useState } from "react";
import { company, whatsappLink } from "@/lib/products";
import { WhatsAppIcon } from "@/components/common/Icons";

/**
 * AGC: Boton flotante de WhatsApp.
 * AGC: Aparece recien despues de 400 px de scroll para no tapar el hero en la primera pantalla.
 */
export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink(`Hola ${company.shortName}, quiero cotizar estanterías para mi depósito.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className={`group fixed bottom-6 right-5 z-40 flex items-center gap-3 bg-ember px-4 py-3.5 text-steel-950 shadow-ember transition-all duration-300 hover:bg-ember-soft sm:right-8 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span
          className="absolute inset-0 rounded-full bg-steel-950/25 animate-pulse-ring"
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative h-6 w-6" />
      </span>
      <span className="hidden text-xs font-bold uppercase tracking-[0.16em] sm:inline">
        Cotizar ahora
      </span>
    </a>
  );
}
