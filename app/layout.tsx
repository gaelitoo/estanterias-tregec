import type { Metadata } from "next";
import { Barlow_Condensed, Outfit } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { company } from "@/lib/products";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
});

// AGC: Base para resolver URLs absolutas de Open Graph. Definir NEXT_PUBLIC_SITE_URL en Vercel.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://estanterias-tregec.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // AGC: El template agrega el nombre de la marca al title de cada pagina interior.
  title: {
    default: `${company.name} | Racks y estanterías industriales`,
    template: `%s | ${company.name}`,
  },
  description:
    "Fabricación, venta e instalación de racks y estanterías metálicas: modular, picking, carga media, gavetas, selectivo de pallets, drive-in y cantilever. Cotizá tu depósito.",
  keywords: [
    "estanterías metálicas",
    "racks industriales",
    "rack selectivo",
    "estantería de picking",
    "almacenaje industrial",
    "estanterías para depósito",
  ],
  openGraph: {
    title: company.name,
    description: "Racks y estanterías industriales para depósitos que necesitan orden.",
    locale: "es_AR",
    type: "website",
    siteName: company.name,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${display.variable} ${body.variable} font-sans antialiased`}>
        {/* AGC: Salto de navegacion para lectores de pantalla y navegacion por teclado. */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ember focus:px-4 focus:py-2 focus:text-steel-950"
        >
          Ir al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
