# Elite Store — Guía para agentes

Catálogo minimalista de ropa construido con **Vite 6** (JS/CSS vanilla, sin dependencias de runtime) y desplegado en **GitHub Pages** (`https://ir-taimal10.github.io/elite-shop/`).

## Estructura clave
- `index.html`: estructura principal, filtros de sección (`.nav-filters`: `all`, `2p`, `3p`), header, modales y barra móvil `VER BOLSA (N)`.
- `assets/products/`: imágenes de productos; `src/main.js` las carga dinámicamente con `import.meta.glob`.
- `src/productsMeta.js`: diccionario `PRODUCTS_META`, tallas (`ALL_SIZES`), defaults (`DEFAULT_PRODUCT`) y `WHATSAPP_NUMBER`.
- `src/main.js` y `src/styles.css`: renderizado de tarjetas, selector de tallas, vista rápida, bolsa lateral y vista móvil de 1 prenda por pantalla.
- `src/christmas.js`, `src/christmas.css`, `public/christmas-scene.svg`: capa navideña aislada (se desactiva automáticamente el `2027-01-02`).
- `public/`: logos SVG (`elite-store-logo-heart.svg`, `favicon.svg`, variantes) y `.nojekyll`.
- `.github/workflows/deploy.yml`: build de Vite (`npm ci && npm run build`) y publicación de `dist/` en GitHub Pages al hacer push a `main` o `workflow_dispatch`.

## Comandos
- Desarrollo: `npm run dev`
- Build de producción (obligatorio antes de abrir PR): `npm run build`
- Vista previa: `npm run preview`

## Reglas rápidas
- No editar archivos dentro de `dist/` ni incluir `node_modules/`.
- Mantener rutas relativas (`./...` o `import.meta.glob`) para compatibilidad con GitHub Pages (`/elite-shop/`).
- **Para incorporar y publicar un nuevo producto**, sigue paso a paso: [docs/ADD_PRODUCT.md](docs/ADD_PRODUCT.md).
