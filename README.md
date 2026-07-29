# Estanterías TreGec

Web de venta de racks de estantería industrial.

Versión actual: ver `CHANGELOG.md` y `package.json`.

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
