# 📋 CHANGELOG - Estanterías TreGec

---

## 🚀 Version 1.0.6 - n5 nivel extremo (2026-08-13)

### 🔧 **AJUSTE - La última foto ahora es casi imposible (2026-08-13 03:03:00)**

#### **🦎 n5 hundido entre las bolsas**
- ✅ **Changed**: Muñeco de n5 al 64% de tamaño, velo bajado de 0.25 a 0.11 y subido 10 px para quedar entre el plástico arrugado, que es la zona de textura más confusa
- ✅ **Kept**: Sigue presente y dentro del círculo de la revelación (diferencia medible contra la foto original, no está borrado)
- **Files**: `scripts/fix-instagram-meccha-v2-camuflaje.py`, `marketing/instagram-meccha-v2/para-subir/09-n5-desafio.png`
- **Impact**: El último desafío del carrusel es realmente extremo

### 📁 **FILES MODIFIED**
- `scripts/fix-instagram-meccha-v2-camuflaje.py`
- `marketing/instagram-meccha-v2/para-subir/`
- `package.json`, `CHANGELOG.md`

---

**👨‍💻 Developer**: AGC (AI-Generated Code) with Cursor  
**📅 Date**: 2026-08-13  
**🏷️ Version**: 1.0.6

---

## 🚀 Version 1.0.5 - Meccha más chico y más escondido (2026-08-13)

### 🔧 **AJUSTE - Tamaño y visibilidad del camuflaje (2026-08-13 02:52:00)**

#### **🦎 n3–n5 con el muñeco al 74% y menos velo**
- ✅ **Changed**: El muñeco de los desafíos 3, 4 y 5 se achicó al 74% y se corrió hacia adentro del estante, apoyado en la misma línea de piso que la revelación
- ✅ **Changed**: Velo bajado (n3 0.17, n4 0.20, n5 0.25) para que cueste más encontrarlo sin que desaparezca
- ✅ **Fixed**: En n4 quedaba sobre el parante blanco y era invisible; se corrió hacia las cajas para que tenga algo de contraste
- **Files**: `scripts/fix-instagram-meccha-v2-camuflaje.py`, `marketing/instagram-meccha-v2/para-subir/`
- **Impact**: Las tres fotos difíciles son un desafío real y el muñeco sigue dentro del círculo de la revelación

### 📁 **FILES MODIFIED**
- `scripts/fix-instagram-meccha-v2-camuflaje.py`
- `marketing/instagram-meccha-v2/para-subir/` (10 PNG)
- `package.json`, `CHANGELOG.md`

### 📈 **METRICS**
- **Bug Fixes**: 1
- **Files Modified**: 3

---

**👨‍💻 Developer**: AGC (AI-Generated Code) with Cursor  
**📅 Date**: 2026-08-13  
**🏷️ Version**: 1.0.5

---

## 🚀 Version 1.0.4 - Velo translúcido + PNG sin pérdida (2026-08-13)

### 🔧 **HOTFIX - El camuflaje no se veía y el JPG degradaba la foto (2026-08-13 02:42:00)**

#### **🦎 n3–n5 ahora usan el mismo velo que n1**
- 🐛 **Fixed**: El muñeco se pintaba opaco con un color del entorno y quedaba invisible; ahora es un velo translúcido que deja pasar el fondo y conserva la silueta, igual que n1 en el cajón verde
- 🐛 **Fixed**: Las salidas eran JPEG y perdían calidad en cada pasada; ahora se exportan en PNG sin pérdida, misma resolución
- ✅ **Added**: `scripts/boceto-instagram-meccha-v2.py` genera 3 intensidades por foto (suave / medio / visible) en `marketing/instagram-meccha-v2/bocetos/`
- ✅ **Changed**: Intensidad elegida — n3 suave, n4 suave, n5 medio
- **Files**: `scripts/fix-instagram-meccha-v2-camuflaje.py`, `scripts/boceto-instagram-meccha-v2.py`, `marketing/instagram-meccha-v2/para-subir/`, `marketing/instagram-meccha-v2/bocetos/`
- **Impact**: El Meccha se ve escondido de verdad en las 5 fotos y las estanterías no tienen artefactos de compresión

### 📁 **FILES MODIFIED**
- `scripts/fix-instagram-meccha-v2-camuflaje.py`
- `scripts/boceto-instagram-meccha-v2.py`
- `marketing/instagram-meccha-v2/para-subir/` (10 PNG, se borraron los JPG)
- `marketing/instagram-meccha-v2/bocetos/`
- `package.json`, `CHANGELOG.md`

### 📈 **METRICS**
- **Bug Fixes**: 2
- **New Features**: 1
- **Files Modified**: 5

---

**👨‍💻 Developer**: AGC (AI-Generated Code) with Cursor  
**📅 Date**: 2026-08-13  
**🏷️ Version**: 1.0.4

---

## 🚀 Version 1.0.3 - Camuflaje tipo n1 (2026-08-13)

### 🔧 **HOTFIX - Pintura plana en n3–n5 (2026-08-13 02:28:00)**

#### **🦎 El muñeco toma la textura del estante, no un color solo**
- 🐛 **Fixed**: n3–n5 se veían como una silueta pintada de un color; ahora copian cajas, metal y bolsas del escondite (como n1 en el cajón verde)
- ✅ **Kept**: El personaje sigue en el mismo lugar que la revelación; no se borra
- **Files**: `scripts/fix-instagram-meccha-v2-camuflaje.py`, `marketing/instagram-meccha-v2/para-subir/`
- **Impact**: En el desafío hay que buscarlo; no salta a la vista como un muñeco marrón

### 📁 **FILES MODIFIED**
- `scripts/fix-instagram-meccha-v2-camuflaje.py`
- `marketing/instagram-meccha-v2/para-subir/`
- `package.json`, `CHANGELOG.md`

---

**👨‍💻 Developer**: AGC (AI-Generated Code) with Cursor  
**📅 Date**: 2026-08-13  
**🏷️ Version**: 1.0.3

---

## 🚀 Version 1.0.2 - Camuflaje n3–n5 restaurado (2026-08-13)

### 🔧 **HOTFIX - Muñeco borrado en desafíos 3 a 5 (2026-08-13 02:15:00)**

#### **🐛 El personaje volvía a existir en n3, n4 y n5**
- 🐛 **Fixed**: En las fotos 5, 7 y 9 el Meccha se había eliminado; ahora está pintado en el mismo escondite que la revelación (como n1 y n2)
- ✅ **Kept**: Las fotos 1–4 (desafío + revelación de n1 y n2) sin cambios; círculo naranja solo en revelaciones
- ✅ **Kept**: Perspectiva, luz, estanterías, cajas y encuadre originales
- **Files**: `scripts/fix-instagram-meccha-v2-camuflaje.py`, `marketing/instagram-meccha-v2/para-subir/`
- **Impact**: Al pasar de revelación a desafío, el muñeco se ve camuflado en el mismo lugar, no desaparecido

### 📁 **FILES MODIFIED**
- `scripts/fix-instagram-meccha-v2-camuflaje.py`
- `marketing/instagram-meccha-v2/para-subir/`
- `package.json`, `CHANGELOG.md`

### 📈 **METRICS**
- **Bug Fixes**: 1
- **Files Modified**: 4

---

**👨‍💻 Developer**: AGC (AI-Generated Code) with Cursor  
**📅 Date**: 2026-08-13  
**🏷️ Version**: 1.0.2

---

## 🚀 Version 1.0.1 - Camuflaje Meccha visible (2026-08-13)

### 🔧 **BUG FIXES**

#### **🦎 Carrusel Instagram: n3–n5 ya no se evaporan**
- 🐛 **Fixed**: En las fotos 3, 4 y 5 el muñeco copiaba el fondo al 100% y desaparecía; ahora se pinta del color de la zona y conserva el volumen 3D (como n1 y n2)
- ✅ **Kept**: Los 5 escondites de las revelaciones (cajón verde, caja FRÁGIL, bandeja, hueco del rack, cara de caja)
- ✅ **Changed**: Dificultad 1→5 por camuflaje de color, no por borrar la silueta; n5 igual de pintado que n1 pero más a la vista
- **Files**: `scripts/build-instagram-meccha-v2.py`, `marketing/instagram-meccha-v2/para-subir/`
- **Impact**: Las 5 fotos del desafío tienen al Meccha; cada una es más difícil de ver que la anterior

### 📁 **FILES MODIFIED**
- `scripts/build-instagram-meccha-v2.py`
- `marketing/instagram-meccha-v2/para-subir/`
- `package.json`, `CHANGELOG.md`

### 📈 **METRICS**
- **Bug Fixes**: 1
- **Files Modified**: 12

---

**👨‍💻 Developer**: AGC (AI-Generated Code) with Cursor  
**📅 Date**: 2026-08-13  
**🏷️ Version**: 1.0.1

---

## 🚀 Version 1.0.0 - Sitio multipágina profesional (2026-08-13)

### ⚠️ **BREAKING CHANGES**
- ⚠️ **Changed**: El sitio deja de ser una landing de una sola vista y pasa a ser un sitio multipágina con App Router (`/`, `/productos`, `/productos/[slug]`, `/galeria`, `/nosotros`, `/contacto`)
- ⚠️ **Removed**: Componentes planos `components/Header.tsx`, `Hero.tsx`, `Solutions.tsx`, `ProductCatalog.tsx`, `Contact.tsx`, `Footer.tsx` (reemplazados por carpetas por dominio)

### 🆕 **NEW FEATURES**

#### **🧭 Navegación interactiva**
- ✅ **Added**: Header fijo con estado activo por ruta, barra superior de contacto que se oculta al scrollear, mega-menú desplegable de Productos y barra de progreso de lectura
- ✅ **Added**: Panel de navegación mobile con submenú acordeón, bloqueo de scroll de fondo y cierre con Escape
- ✅ **Added**: Botón flotante de WhatsApp que aparece después del hero
- **Files**: `components/layout/Header.tsx`, `components/layout/Footer.tsx`, `components/layout/WhatsAppFab.tsx`, `components/layout/PageHero.tsx`

#### **📄 Páginas nuevas**
- ✅ **Added**: Inicio con hero en dos columnas, franja de sectores, diferenciales, destacados, adelanto de galería, proceso y cierre de contacto
- ✅ **Added**: Catálogo filtrable por tipo de carga + buscador por texto (8 sistemas)
- ✅ **Added**: Ficha de producto con specs, prestaciones, aplicaciones, relacionados y datos estructurados JSON-LD
- ✅ **Added**: Galería con filtro por tipo de trabajo y visor a pantalla completa con teclado (Escape / flechas)
- ✅ **Added**: Página institucional Nosotros y página de Contacto con formulario, checklist y FAQ acordeón
- ✅ **Added**: Página 404 propia, `sitemap.xml` y `robots.txt` generados por Next
- **Files**: `app/page.tsx`, `app/productos/`, `app/galeria/`, `app/nosotros/`, `app/contacto/`, `app/not-found.tsx`, `app/sitemap.ts`, `app/robots.ts`

#### **📸 Fotos reales del depósito**
- ✅ **Added**: 6 fotos propias seleccionadas con criterio comercial en `public/galeria/`
- ✅ **Descartadas**: 3 tomas con material suelto en el piso, bolsa de residuos o la estantería tapada por una escalera (restan credibilidad)
- **Files**: `public/galeria/*.jpg`, `lib/content.ts`

#### **📞 Datos de contacto reales**
- ✅ **Changed**: Teléfono/WhatsApp `93400442692` y email `endline222@gmail.com` cargados en `lib/products.ts`
- ✅ **Added**: Helpers `whatsappLink()` y `mailtoLink()` para no repetir URLs de contacto en los componentes
- **Files**: `lib/products.ts`

#### **🎨 Sistema de diseño**
- ✅ **Added**: Clases utilitarias (`container-page`, `heading-xl`, `panel`, `chip`, `field`), animaciones nuevas y soporte de `prefers-reduced-motion`
- ✅ **Added**: Componente `Reveal` con IntersectionObserver para animar secciones al entrar en viewport
- **Files**: `app/globals.css`, `tailwind.config.ts`, `components/common/`

### 🔧 **BUG FIXES**
- 🐛 **Fixed**: Clave `pulse-ring` sin comillas en `tailwind.config.ts` rompía la compilación de CSS
- 🐛 **Fixed**: `metadataBase` faltante generaba advertencias de Open Graph en build

### 📁 **FILES MODIFIED**
- `app/` — layout, home, 4 secciones nuevas, ficha dinámica, 404, sitemap y robots
- `components/common|layout|home|products|gallery|contact/` — 16 componentes organizados por dominio
- `lib/products.ts` — catálogo de 8 sistemas + contacto real + helpers
- `lib/content.ts` — navegación, galería, proceso, sectores y FAQ
- `app/globals.css`, `tailwind.config.ts`, `public/galeria/`
- `package.json` — versión 1.0.0, `CHANGELOG.md`

### 📈 **METRICS**
- **Páginas generadas**: 19 (estáticas + 8 fichas SSG)
- **New Features**: 6 bloques mayores
- **Bug Fixes**: 2
- **Files Modified**: 30+

---

**👨‍💻 Developer**: AGC (AI-Generated Code) with Cursor  
**📅 Date**: 2026-08-13  
**🏷️ Version**: 1.0.0

---

## 🚀 Version 0.3.0 - Carrusel 5 fotos Meccha Chameleon (2026-08-12)

### 🆕 **NEW FEATURES**
- ✅ **Added**: Carrusel completo 1080×1350 — 5 desafíos + 5 revelaciones sobre las fotos originales del depósito
- ✅ **Added**: Poses distintas del mismo muñeco (de pie, brazos arriba, círculo)
- ✅ **Added**: Camuflaje camaleón por zona (cada parte copia el fondo) con dificultad 1 fácil → 5 extremo
- **Files**: `scripts/build-instagram-meccha-v2.py`, `marketing/instagram-meccha-v2/para-subir/`, `marketing/instagram-meccha-v2/poses/`, `marketing/instagram-meccha-v2/caption.txt`
- **Impact**: 10 imágenes listas para subir a Instagram, depósito intacto, solo se pega el muñeco

---

## 🚀 Version 0.2.4 - Camuflaje camaleón por zona (2026-08-12)

### 🔧 **AJUSTE**
- ✅ **Changed**: El cuerpo copia el fondo píxel a píxel (cabeza/torso/piernas = lo que hay detrás)
- **Files**: `scripts/build-foto1-boceto.py`, `marketing/instagram-meccha-v2/boceto/`

---

## 🚀 Version 0.2.3 - Foto 1 dificultad fácil equilibrada (2026-08-12)

### 🔧 **AJUSTE**
- ✅ **Changed**: Muñeco más grande, pintado de verde junto al cajón (se busca, no se regala ni se esconde imposible)
- **Files**: `scripts/build-foto1-boceto.py`, `marketing/instagram-meccha-v2/boceto/`

---

## 🚀 Version 0.2.2 - Foto 1 camuflaje profesional (2026-08-12)

### 🔧 **AJUSTE**
- ✅ **Fixed**: Recorte completo del muñeco (dos brazos, dos piernas)
- ✅ **Fixed**: Camuflaje por clonado de píxeles reales del rack, no sticker blanco
- **Files**: `scripts/build-foto1-boceto.py`, `marketing/instagram-meccha-v2/boceto/`
- **Impact**: Desafío de la foto 1 más difícil de ver a primera vista

---

## 🚀 Version 0.2.1 - Boceto foto 1 con muñeco de referencia (2026-08-12)

### 🔧 **AJUSTE — mismo muñeco, foto original intacta**
- ✅ **Added**: Recorte de la pose de pie del muñeco blanco que envió la usuaria
- ✅ **Added**: Foto 1 — desafío camuflado + revelación en blanco (1080×1350)
- 🐛 **Fixed**: La foto del depósito no se redibuja; solo se pega el personaje
- **Files**: `scripts/build-foto1-boceto.py`, `marketing/instagram-meccha-v2/boceto/`
- **Impact**: Boceto de una sola foto para aprobar antes de seguir

---

## 🚀 Version 0.2.0 - Carrusel Instagram Meccha Chameleon (2026-08-12)

### 🆕 **NEW FEATURES**

#### **📸 Carrusel “Encontrá al Meccha Chameleon — versión depósito”**
- ✅ **Added**: Piezas de marketing 1080×1350 (4:5) para publicación de Instagram
- ✅ **Added**: Portada + 5 desafíos con el personaje camuflado en fotos reales del depósito
- ✅ **Added**: 5 revelaciones con círculo, zoom y CTA para comentarios
- **Files**: `marketing/instagram-meccha/`, `scripts/build-instagram-meccha.py`
- **Impact**: Contenido listo para subir como carrusel y generar vistas en el perfil

### 📁 **FILES MODIFIED**
- `scripts/build-instagram-meccha.py` — compositor del carrusel
- `marketing/instagram-meccha/` — JPGs finales + caption
- `package.json` — versión 0.2.0
- `CHANGELOG.md`

---

## 🚀 Version 0.1.0 - Sitio web inicial (2026-07-29)

### 🆕 **FEATURE - Landing de racks industriales (2026-07-29)**

#### **🛒 Catálogo y contacto**
- ✅ **Added**: Landing Next.js con hero, soluciones, catálogo de racks y sección de contacto
- ✅ **Added**: Productos base (selectivo, drive-in, picking, cantilever) en `lib/products.ts`
- ✅ **Added**: Datos de empresa / WhatsApp / email editables en `lib/products.ts`
- ✅ **Added**: Scripts de arranque local (`start.bat`, `start.ps1`) en puerto **3002**
- ✅ **Added**: Reglas de proyecto (`.cursorrules`, `.cursor/rules`) y guía de deploy a Vercel
- **Impact**: Base lista para desarrollo local y publicación en Vercel/GitHub

#### **📁 Files**
- `app/`, `components/`, `lib/products.ts`
- `start.bat`, `start.ps1`, `CHANGELOG.md`, `README.md`
- `.cursorrules`, `.cursor/rules/cursorrules.mdc`
- `.agent/skills/deploy/skill.md`, `docs/DEPLOY_VERCEL.md`
- `.env.local.example`, `public/`

---

**👨‍💻 Developer**: AGC (AI-Generated Code) with Cursor  
**📅 Date**: 2026-07-29  
**🏷️ Version**: 0.1.0

---
