# Estanterías TreGec

Sitio de venta de racks y estanterías industriales. Next.js 14 (App Router), React 18,
TypeScript y Tailwind CSS.

Versión actual: ver `CHANGELOG.md` y `package.json`.

## Estructura del sitio

| Ruta | Contenido |
| --- | --- |
| `/` | Portada: hero, sectores, diferenciales, destacados, galería, proceso y contacto |
| `/productos` | Catálogo filtrable por tipo de carga, con buscador |
| `/productos/[slug]` | Ficha de cada sistema: specs, prestaciones, aplicaciones y relacionados |
| `/galeria` | Fotos reales de instalaciones, con filtros y visor a pantalla completa |
| `/nosotros` | Cómo trabajamos, compromisos, proceso y sectores |
| `/contacto` | Canales directos, formulario de cotización y preguntas frecuentes |

## Dónde se edita cada cosa

- **Contacto (teléfono, WhatsApp, email, horario)**: objeto `company` en `lib/products.ts`
- **Catálogo de productos**: array `products` en `lib/products.ts`
- **Menú, galería, proceso, sectores y FAQ**: `lib/content.ts`
- **Fotos**: `public/galeria/` (referenciadas desde `lib/content.ts` y `lib/products.ts`)

## Desarrollo local

La forma más simple en Windows:

```bat
start.bat
```

O con PowerShell:

```powershell
.\start.ps1
```

También:

```bash
npm.cmd run dev
```

Abrí [http://localhost:3002](http://localhost:3002).

Si npm falla por certificados SSL (común en algunas redes), usá:

```powershell
$env:NODE_OPTIONS="--use-system-ca"
npm.cmd run dev
```

Si falla por ExecutionPolicy de PowerShell, usá `npm.cmd` (no `npm`) o `start.bat`.

## Datos de contacto

Editá teléfono, WhatsApp y email en `lib/products.ts` antes de publicar.  
Plantilla de env (opcional): `.env.local.example`.

## Publicar gratis (recomendado: Vercel)

Guía completa: [`docs/DEPLOY_VERCEL.md`](docs/DEPLOY_VERCEL.md).

1. Publicá el repo en GitHub (GitHub Desktop → **Publish repository**).
2. Entrá a [vercel.com](https://vercel.com), iniciá sesión con GitHub.
3. **Add New Project** → elegí `estanterias-tregec`.
4. Framework: Next.js → **Deploy**.
5. URL típica: `https://estanterias-tregec.vercel.app`.

### Dominio propio (opcional, pago)

En Vercel → Project → Settings → Domains.

### Otras opciones gratis

- **Netlify** / **Cloudflare Pages** con el mismo repo.

## Scripts

- `start.bat` / `start.ps1` — arranque local (puerto 3002)
- `npm run dev` — servidor local
- `npm run build` — build de producción
- `npm run start` — servir el build
