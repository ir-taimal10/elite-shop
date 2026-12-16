# Runbook: Incorporar y publicar un nuevo producto

Sigue estos pasos en orden cada vez que el usuario pida agregar un producto nuevo a **La tienda élite**.

## 1. Guardar la imagen en `assets/products/`
- Guarda la imagen en `assets/products/<slug>.<ext>` usando minúsculas, guiones medios y sin tildes ni espacios (ej. `cafe-del-sur.jpg`, `creatina-monohidratada.png`, `conjunto-deportivo-negro.jpg`).
- Extensiones soportadas por `import.meta.glob` en `src/main.js`: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`.
- El `<slug>` (nombre del archivo sin extensión) debe coincidir exactamente con la clave en `PRODUCTS_META`.

## 2. Asignar o crear sección en `src/productsMeta.js`
Las secciones base definidas en `SECTIONS` (`src/productsMeta.js`) son:
- `pijamas` → **Pijamas**
- `suplementos` → **Suplementos**
- `variedades` → **Variedades** *(sección por defecto si el producto es único y no encaja en otra)*
- `ropa-deportiva` → **Ropa deportiva**

Reglas de sección:
- Si encaja en una sección existente, usa su `id` en `category`.
- **Si el producto es único y no encaja en ninguna sección existente, asígnalo a `category: "variedades"`** (que además es el valor de `DEFAULT_PRODUCT.category`).
- Si el producto inaugura una nueva categoría recurrente, agrega `{ id: "<nueva-cat>", label: "<Nombre>" }` al arreglo `SECTIONS` en `src/productsMeta.js` (la barra `#nav-filters` se renderiza automáticamente desde `SECTIONS`).

## 3. Asociar metadata al ítem en `src/productsMeta.js`
Agrega la entrada `PRODUCTS_META["<slug>"]` con estos campos:
- `name` *(string)*: nombre corto visible en la tarjeta (ej. `"Café del Sur"`).
- `category` *(string)*: `"pijamas"`, `"suplementos"`, `"variedades"`, `"ropa-deportiva"` o nueva sección.
- `categoryLabel` *(string)*: subtítulo en el modal Quick View (ej. `"Variedades · Entrega inmediata"`).
- `price` *(number)*: precio entero en COP sin puntos ni `$` (ej. `45000`). Si el usuario no indica precio, usa `DEFAULT_PRODUCT.price` (`85000`).
- `availableSizes` *(string[])*:
  - Para ropa (`pijamas`, `ropa-deportiva`): subconjunto de `ALL_SIZES` (`["XS", "S", "M", "L", "XL"]`).
  - Para ítems sin talla (`variedades`, `suplementos`): usa `[]` para ocultar los cuadros de talla, o variantes personalizadas si aplican (ej. `["250g", "500g"]`).
- `description` *(string)*: descripción clara incorporando los detalles pedidos por el usuario (ej. `"Buen café del sur, disponible para entrega inmediata."`).
- `order` *(number)*: entero incremental para controlar su posición en la grilla.

Ejemplo (producto único en Variedades):
```js
"cafe-del-sur": {
  name: "Café del Sur",
  category: "variedades",
  categoryLabel: "Variedades · Entrega inmediata",
  price: 38000,
  availableSizes: [],
  description: "Buen café del sur de origen seleccionado, listo para entrega inmediata.",
  order: 10
}
```

## 4. Validar el build localmente
```bash
npm ci
npm run build
```
Verifica que la nueva imagen aparezca emitida dentro de `dist/assets/` y que el build termine sin errores.

## 5. Crear PR y hacer merge a `main`
1. Crea una rama desde `main` actualizada y sube tus cambios:
   ```bash
   git checkout -b feat/add-<slug>
   git add assets/products/<slug>.<ext> src/productsMeta.js
   git commit -m "feat: agregar <name>"
   git push -u origin feat/add-<slug>
   ```
2. Crea el Pull Request hacia `main`:
   ```bash
   gh pr create --base main --head feat/add-<slug> \
     --title "feat: agregar <name>" \
     --body "Incorpora <name> en assets/products/<slug>.<ext> dentro de la sección <category> y su metadata en src/productsMeta.js."
   ```
3. Haz merge del PR a `main`:
   ```bash
   gh pr merge --squash --delete-branch
   ```

> **Nota sobre permisos en entornos sandbox (ej. GitHub Copilot Cloud):** si tu entorno no tiene permisos para hacer merge directo sobre `main`, deja el PR listo y **no** confirmes publicación; informa al usuario que falta aprobar/mergear el PR para disparar el despliegue.

## 6. Disparar y verificar GitHub Actions (`deploy.yml`)
El push/merge a `main` dispara automáticamente `.github/workflows/deploy.yml` (**Deploy Elite Store to GitHub Pages**).
Si necesitas dispararlo manualmente:
```bash
gh workflow run deploy.yml --ref main
```
Verifica que la ejecución en `main` finalice en estado `completed` y `success`:
```bash
gh run list --workflow=deploy.yml --branch main --limit 3
gh run watch --exit-status
```

## 7. Confirmación final
Únicamente después de comprobar que el PR quedó mergeado en `main` **y** que el workflow `deploy.yml` terminó con éxito (`success`), confirma al usuario exactamente con:

> Se ha publicado correctamente.

Incluye además el resumen del ítem agregado (nombre, sección, precio, opciones/tallas si aplica) y la URL pública: https://ir-taimal10.github.io/elite-shop/
