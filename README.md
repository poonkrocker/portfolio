# Portfolio — Operations, Product & AI Automation Builder

Portfolio técnico y de producto listo para desplegar en **Vercel** con configuración cero y dominio propio `.com`.

## 1. Personalizar tus datos (2 minutos)

Todos los datos personales, links, fechas y textos están centralizados en un **único archivo**:

```
src/data/portfolio.ts
```

Buscá los comentarios `// EDIT THIS` y completá:
- `name` y `shortMark` (tu nombre completo e iniciales).
- `email`, `linkedin`, `websiteLabel`.
- Los años exactos (`[YYYY]`) en UNC (RDU y Mesa de Entradas / Despacho) y American Express.
- `loomUrl` en cada caso de estudio cuando grabes tus videos de 2 minutos en inglés (si queda vacío, el botón de Loom no se muestra roto).

> **Tip de CV ATS:** Al abrir el modal **Resume** y tocar **Print / Save as PDF**, el navegador aplica estilos de impresión limpios (hoja blanca, 1 página, sin sombras ni barras) para guardar tu CV en PDF listo para enviar.

## 2. Desarrollo local

```bash
pnpm install
pnpm dev       # servidor local en http://localhost:5173
pnpm build     # chequeo TypeScript + build de producción en /dist
pnpm preview   # previsualizar el build de producción
```

## 3. Desplegar gratis en Vercel

1. Entrá a [vercel.com](https://vercel.com) e iniciá sesión con tu cuenta de GitHub.
2. Tocá **Add New → Project**.
3. Elegí el repositorio `poonkrocker/portfolio` y tocá **Import**.
4. Vercel detecta automáticamente `Vite` (`vercel.json` ya está incluido):
   - **Framework Preset:** `Vite`
   - **Build Command:** `pnpm build`
   - **Output Directory:** `dist`
5. Tocá **Deploy**. En ~45 segundos tenés tu URL pública HTTPS (`*.vercel.app`). Cada `git push` a `main` actualiza el sitio automáticamente.

## 4. Conectar tu dominio `.com` propio

1. En Vercel → tu proyecto → **Settings → Domains**.
2. Escribí tu dominio (ej. `tunombre.com`) y tocá **Add**.
3. Vercel te muestra 2 registros DNS exactos (normalmente un `A` para `@` y un `CNAME` para `www`).
4. Cargalos en tu registrador (recomendado: **Cloudflare Registrar** o **Porkbun**, ~USD 10–12/año).
5. En pocos minutos Vercel activa el certificado SSL automáticamente.

---

*Built with React, TypeScript, Vite, and Vanilla CSS — zero runtime UI dependencies.*
