---
name: deploy-vercel
description: Publicar Estanterias TreGec en Vercel conectando el repo de GitHub. Usar cuando la usuaria pida deploy, URL publica o subir el sitio a internet.
---

# Deploy Vercel — Estanterías TreGec

## Cuándo usar

Cuando la usuaria pida publicar el sitio, obtener una URL real (no localhost), o conectar el proyecto a Vercel.

## Prerrequisitos

- Repo en GitHub publicado (`estanterias-tregec`)
- Cuenta Vercel (login con GitHub)
- Contacto actualizado en `lib/products.ts` si va a producción

## Pasos (UI — recomendado)

1. Abrir https://vercel.com e iniciar sesión con GitHub
2. Add New Project → seleccionar `estanterias-tregec`
3. Framework preset: Next.js (default)
4. Deploy
5. Entregar a la usuaria la URL resultante (`*.vercel.app`)

## Pasos (CLI — si hay auth)

```bash
$env:NODE_OPTIONS="--use-system-ca"
npx.cmd --yes vercel login
npx.cmd --yes vercel --yes
npx.cmd --yes vercel --prod --yes
```

En esta PC a menudo falla npm por certificados SSL: usar `NODE_OPTIONS=--use-system-ca`.
Si `npm` falla por ExecutionPolicy, usar `npm.cmd` / `npx.cmd`.

## Qué NO hacer

- No desplegar a Google Cloud Run / Firebase Hosting salvo pedido explícito
- No commitear `.env.local` ni secretos
- No forzar push ni cambiar git config

## Documentación del repo

Ver también `docs/DEPLOY_VERCEL.md` y `README.md`.
