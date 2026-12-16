# La tienda élite — Guía para agentes

Catálogo minimalista multiproducto construido con **Vite 6** (JS/CSS vanilla, sin dependencias de runtime) y desplegado en **GitHub Pages** (`https://ir-taimal10.github.io/elite-shop/`).

## Estructura clave
- `index.html`: estructura principal, logo (`./la-tienda-elite-logo.svg`), header, modales y barra móvil `VER BOLSA (N)`.
- `assets/products/`: imágenes de productos; `src/main.js` las descubre y carga dinámicamente con `import.meta.glob`.
- `src/productsMeta.js`: secciones (`SECTIONS`), diccionario `PRODUCTS_META`, tallas (`ALL_SIZES`), defaults (`DEFAULT_PRODUCT` → `variedades`) y `WHATSAPP_NUMBER`.
- `src/main.js` y `src/styles.css`: filtros dinámicos de sección, tarjetas de producto, selector de tallas/opciones (oculto si `availableSizes: []`), vista rápida, bolsa lateral y vista móvil de 1 producto por pantalla.
- `src/christmas.js`, `src/christmas.css`, `public/christmas-scene.svg`: capa navideña aislada (se desactiva automáticamente el `2027-01-02`).
- `public/`: logos SVG (`la-tienda-elite-logo.svg`, `favicon.svg`, variantes) y `.nojekyll`.
- `.github/workflows/deploy.yml`: build de Vite (`npm ci && npm run build`) y despliegue de `dist/` en GitHub Pages al hacer push a `main` o `workflow_dispatch`.

## Secciones de la tienda
- `pijamas` (**Pijamas**)
- `suplementos` (**Suplementos**)
- `variedades` (**Variedades** — sección por defecto para ítems únicos que no encajan en otra sección)
- `ropa-deportiva` (**Ropa deportiva**)
- Se pueden agregar nuevas secciones en `SECTIONS` (`src/productsMeta.js`) conforme avance el catálogo.

## Comandos
- Desarrollo: `npm run dev`
- Build de producción (obligatorio antes de abrir PR): `npm run build`
- Vista previa: `npm run preview`

## Runbooks obligatorios
- **Publicar un nuevo producto**: [docs/ADD_PRODUCT.md](docs/ADD_PRODUCT.md)
- **Despublicar/retirar un producto**: [docs/REMOVE_PRODUCT.md](docs/REMOVE_PRODUCT.md)
- No editar archivos dentro de `dist/` ni incluir `node_modules/`, y mantener rutas relativas (`./...`).
