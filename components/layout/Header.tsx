"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { navItems } from "@/lib/content";
import { company, whatsappLink } from "@/lib/products";
import { ChevronDownIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/common/Icons";

/**
 * AGC: Header principal del sitio.
 * AGC: Resuelve navegacion multipagina con estado activo, submenu desplegable de productos,
 * AGC: panel lateral en mobile, barra de progreso de lectura y barra superior de contacto.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const [desktopMenu, setDesktopMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // AGC: La home tiene hero a pantalla completa, por eso el header arranca transparente solo ahi.
  const transparentTop = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 24);
      setProgress(max > 0 ? Math.min(scrollTop / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // AGC: Al cambiar de ruta cerramos cualquier panel abierto.
  useEffect(() => {
    setMobileOpen(false);
    setMobileSubmenu(null);
    setDesktopMenu(null);
  }, [pathname]);

  // AGC: Bloqueo del scroll de fondo mientras el panel mobile esta abierto.
  useEffect(() => {
    document.body.classList.toggle("overflow-locked", mobileOpen);
    return () => document.body.classList.remove("overflow-locked");
  }, [mobileOpen]);

  // AGC: Escape cierra tanto el panel mobile como el desplegable de escritorio.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      setDesktopMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = useCallback(
    (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href)),
    [pathname],
  );

  // AGC: Pequeño retardo al salir del submenu para poder desplazar el mouse hasta el panel.
  const openDesktopMenu = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDesktopMenu(label);
  };
  const scheduleCloseDesktopMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setDesktopMenu(null), 140);
  };

  const solid = scrolled || mobileOpen || !transparentTop;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* AGC: Barra superior con datos de contacto directos, se oculta al hacer scroll. */}
      <div
        className={`hidden overflow-hidden border-b border-white/5 bg-steel-950 transition-all duration-300 lg:block ${
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        }`}
      >
        <div className="container-page flex h-10 items-center justify-between text-xs text-steel-400">
          <p className="uppercase tracking-[0.22em]">
            {company.areaLabel} · {company.scheduleLabel}
          </p>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${company.phone}`}
              className="flex items-center gap-2 transition hover:text-ember"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {company.phoneLabel}
            </a>
            <a
              href={`mailto:${company.email}`}
              className="flex items-center gap-2 transition hover:text-ember"
            >
              <MailIcon className="h-3.5 w-3.5" />
              {company.email}
            </a>
          </div>
        </div>
      </div>

      <div
        className={`transition-colors duration-300 ${
          solid ? "border-b border-white/10 bg-steel-950/95 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="container-page flex items-center justify-between py-4">
          <Link href="/" className="group flex items-center gap-3" aria-label="Ir al inicio">
            <span className="flex h-9 w-9 items-center justify-center border border-ember/60 bg-ember/10">
              <span className="slot-texture h-5 w-1.5 bg-ember/70" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-2xl tracking-[0.1em] text-white transition group-hover:text-ember-soft">
                {company.shortName}
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.32em] text-steel-400">
                Estanterías
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const hasChildren = Boolean(item.children?.length);
              const open = desktopMenu === item.label;

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => hasChildren && openDesktopMenu(item.label)}
                  onMouseLeave={() => hasChildren && scheduleCloseDesktopMenu()}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                        active ? "text-ember" : "text-steel-200 hover:text-white"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-ember transition-transform duration-300 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                        aria-hidden="true"
                      />
                    </Link>
                    {hasChildren && (
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-label={`Ver secciones de ${item.label}`}
                        onClick={() => (open ? setDesktopMenu(null) : openDesktopMenu(item.label))}
                        className={`-ml-1 p-1 transition ${
                          open ? "rotate-180 text-ember" : "text-steel-400 hover:text-white"
                        }`}
                      >
                        <ChevronDownIcon className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {hasChildren && open && (
                    <div
                      className="absolute left-1/2 top-full z-50 w-[520px] -translate-x-1/2 pt-4 animate-slide-down"
                      onMouseEnter={() => openDesktopMenu(item.label)}
                      onMouseLeave={scheduleCloseDesktopMenu}
                    >
                      <div className="border border-white/10 bg-steel-900 p-2 shadow-panel">
                        <div className="grid grid-cols-2 gap-1">
                          {item.children?.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="group/item block border border-transparent p-3 transition hover:border-white/10 hover:bg-steel-800"
                            >
                              <span className="block text-sm font-semibold text-white transition group-hover/item:text-ember">
                                {child.label}
                              </span>
                              <span className="mt-1 block text-xs leading-snug text-steel-400">
                                {child.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                        <Link
                          href="/productos"
                          className="mt-1 flex items-center justify-between border-t border-white/10 px-3 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ember transition hover:bg-steel-800"
                        >
                          Ver catálogo completo
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <a
              href={whatsappLink(`Hola ${company.shortName}, quiero cotizar estanterías.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary ml-4 px-5 py-2.5 text-xs"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Cotizar
            </a>
          </nav>

          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            <span
              className={`h-0.5 w-6 bg-white transition duration-300 ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-white transition duration-300 ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* AGC: Indicador de progreso de lectura de la pagina. */}
        <div className="h-px w-full bg-white/5">
          <div
            className="h-px origin-left bg-ember transition-transform duration-150"
            style={{ transform: `scaleX(${progress})` }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* AGC: Panel de navegacion mobile. Se posiciona con top-full para no depender */}
      {/* AGC: de una altura fija de header, y el fondo va detras con -z-10. */}
      <div
        className={`lg:hidden ${mobileOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!mobileOpen}
      >
        <div
          className={`fixed inset-0 -z-10 bg-steel-950/80 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <nav
          className={`absolute inset-x-0 top-full max-h-[78vh] overflow-y-auto border-b border-white/10 bg-steel-950 transition-all duration-300 ${
            mobileOpen ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          }`}
          aria-label="Navegación mobile"
        >
          <div className="container-page py-6">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const hasChildren = Boolean(item.children?.length);
              const open = mobileSubmenu === item.label;

              return (
                <div key={item.href} className="border-b border-white/10">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className={`flex-1 py-4 font-display text-2xl uppercase tracking-[0.05em] transition ${
                        active ? "text-ember" : "text-white"
                      }`}
                    >
                      {item.label}
                    </Link>
                    {hasChildren && (
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-label={`Ver secciones de ${item.label}`}
                        onClick={() => setMobileSubmenu(open ? null : item.label)}
                        className={`p-3 text-steel-400 transition ${open ? "rotate-180 text-ember" : ""}`}
                      >
                        <ChevronDownIcon />
                      </button>
                    )}
                  </div>
                  {hasChildren && open && (
                    <div className="animate-slide-down pb-4">
                      {item.children?.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block border-l border-ember/40 py-2 pl-4 text-sm text-steel-200 transition hover:text-ember"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={whatsappLink(`Hola ${company.shortName}, quiero cotizar estanterías.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Cotizar por WhatsApp
              </a>
              <a href={`tel:${company.phone}`} className="btn-ghost w-full">
                <PhoneIcon className="h-4 w-4" />
                {company.phoneLabel}
              </a>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center justify-center gap-2 py-2 text-sm text-steel-400 transition hover:text-ember"
              >
                <MailIcon className="h-4 w-4" />
                {company.email}
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
