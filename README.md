# Estanterías TreGec

Web de venta de racks de estantería industrial.

## Desarrollo local

```bash
cd estanterias-tregec
npm run dev
```

Abrí [http://localhost:3002](http://localhost:3002).

Si npm falla por certificados SSL (común en algunas redes), usá:

```bash
$env:NODE_OPTIONS="--use-system-ca"
npm run dev
```

## Datos de contacto

Editá teléfono, WhatsApp y email en `lib/products.ts` antes de publicar.

## Publicar gratis (recomendado: Vercel)

1. Creá una cuenta en [GitHub](https://github.com) (gratis).
2. Subí este proyecto a un repositorio nuevo.
3. Entrá a [vercel.com](https://vercel.com), iniciá sesión con GitHub.
4. Click en **Add New Project** → elegí el repo `estanterias-tregec`.
5. Dejá los valores por defecto (Framework: Next.js) y deploy.
6. En unos minutos tendrás una URL tipo `https://estanterias-tregec.vercel.app`.

### Dominio propio (opcional, pago)

En Vercel → Project → Settings → Domains podés conectar un dominio comprado (por ejemplo en Namecheap, Google Domains, etc.). El hosting sigue siendo gratis; el dominio suele costar unos USD/año.

### Otras opciones gratis

- **Netlify**: conectar el mismo repo de GitHub.
- **Cloudflare Pages**: también gratis con Next.js (puede requerir ajuste de build).

## Scripts

- `npm run dev` — servidor local
- `npm run build` — build de producción
- `npm run start` — servir el build
