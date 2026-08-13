"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { gallery, galleryTags } from "@/lib/content";
import { Reveal } from "@/components/common/Reveal";
import { CloseIcon, ZoomIcon } from "@/components/common/Icons";

/**
 * AGC: Galeria de instalaciones con filtro por tipo de trabajo y visor a pantalla completa.
 * AGC: El visor soporta teclado (Escape, flechas) y bloquea el scroll del fondo.
 */
export function GalleryGrid() {
  const [tag, setTag] = useState<string>("Todas");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = useMemo(
    () => (tag === "Todas" ? gallery : gallery.filter((item) => item.tag === tag)),
    [tag],
  );

  const close = useCallback(() => setOpenIndex(null), []);
  const move = useCallback(
    (direction: 1 | -1) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        const next = (current + direction + items.length) % items.length;
        return next;
      });
    },
    [items.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.classList.add("overflow-locked");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("overflow-locked");
    };
  }, [openIndex, close, move]);

  const active = openIndex === null ? null : items[openIndex];

  return (
    <div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-white/10 pb-6">
        {galleryTags.map((item) => {
          const selected = item === tag;
          return (
            <button
              key={item}
              type="button"
              onClick={() => {
                setTag(item);
                setOpenIndex(null);
              }}
              aria-pressed={selected}
              className={`chip whitespace-nowrap ${
                selected
                  ? "border-ember bg-ember/15 text-ember"
                  : "border-white/12 bg-steel-800/50 text-steel-200 hover:border-white/35 hover:text-white"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <Reveal key={item.src} delay={index * 70} className="h-full">
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              className="group relative block h-full w-full overflow-hidden border border-white/10 text-left transition duration-300 hover:border-ember/60"
            >
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-steel-950 via-steel-950/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center border border-white/20 bg-steel-950/70 text-white opacity-0 transition duration-300 group-hover:opacity-100">
                  <ZoomIcon />
                </span>
                <span className="absolute left-3 top-3 border border-white/20 bg-steel-950/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-steel-100">
                  {item.tag}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-xl uppercase tracking-[0.04em] text-white">
                  {item.title}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-steel-200">{item.credential}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-steel-950/95 p-4 animate-fade"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar imagen"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-white/20 text-white transition hover:border-ember hover:text-ember"
          >
            <CloseIcon />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              move(-1);
            }}
            aria-label="Imagen anterior"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 text-white transition hover:border-ember hover:text-ember sm:left-8"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              move(1);
            }}
            aria-label="Imagen siguiente"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 text-white transition hover:border-ember hover:text-ember sm:right-8"
          >
            ›
          </button>

          <figure
            className="max-h-[86vh] w-full max-w-3xl animate-zoom-in"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative mx-auto h-[64vh] w-full">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <figcaption className="mt-5 text-center">
              <p className="font-display text-2xl uppercase tracking-[0.05em] text-white">
                {active.title}
              </p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-steel-200">{active.credential}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-steel-600">
                {(openIndex ?? 0) + 1} / {items.length}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
