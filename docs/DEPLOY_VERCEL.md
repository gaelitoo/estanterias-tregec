# Deploy a Vercel — Estanterías TreGec

Guía corta para publicar el sitio y obtener una URL pública.

## Requisitos

1. Cuenta en [GitHub](https://github.com) (gratis).
2. Repositorio `estanterias-tregec` publicado (GitHub Desktop → **Publish repository**).
3. Cuenta en [Vercel](https://vercel.com) (gratis), preferible con login de GitHub.

## Pasos

1. Entrá a [vercel.com](https://vercel.com) e iniciá sesión con GitHub.
2. **Add New Project** → elegí el repo `estanterias-tregec`.
3. Dejá Framework: **Next.js** y el resto por defecto.
4. **Deploy**.
5. En unos minutos tendrás una URL tipo `https://estanterias-tregec.vercel.app`.

## Después de cada cambio

1. Commit + push desde GitHub Desktop (o sync).
2. Vercel vuelve a desplegar solo si el proyecto está conectado al repo.

## Dominio propio (opcional)

En Vercel → Project → **Settings** → **Domains** podés conectar un dominio comprado.
El hosting sigue gratis; el dominio suele costar unos USD/año.

## Contacto antes de publicar

Editá WhatsApp, email y teléfono en `lib/products.ts` (`company`).

## VPN

Si GitHub o Vercel no cargan o no sincronizan, desconectá la VPN y reintentá.
