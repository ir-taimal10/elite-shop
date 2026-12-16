# Runbook: Incorporar y publicar un nuevo producto

Sigue estos pasos en orden cada vez que el usuario pida agregar un producto nuevo al catálogo.

## 1. Guardar la imagen en `assets/products/`
- Guarda la imagen en `assets/products/<slug>.<ext>` usando minúsculas, guiones medios y sin tildes ni espacios (ej. `pijama-kuromi.jpg`, `cafe-del-sur.jpg`).
- Extensiones soportadas por `import.meta.glob` en `src/main.js`: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`.
- El `<slug>` (nombre del archivo sin extensión) debe coincidir exactamente con la clave en `PRODUCTS_META`.

## 2. Secciones de la página y categoría
Las secciones actuales definidas en `index.html` dentro de `<nav class="nav-filters">` son:
- `all` → **Todas** (incluye todos los productos automáticamente).
- `2p` → **2 Piezas** (`category: "2p"`).
- `3p` → **3 Piezas** (`category: "3p"`).

Cómo asignar sección:
- Si encaja en una sección existente, usa `category: "2p"` o `category: "3p"`.
- Si el producto requiere una sección nueva que no existe aún, agrega el botón en `index.html` dentro de `<nav class="nav-filters">`:
  ```html
  <button class="filter-btn" data-filter="<nueva-cat>" type="button"><Nombre visible></button>
  ```
  y asigna `category: "<nueva-cat>"` en `src/productsMeta.js`.

## 3. Asociar metadata al ítem en `src/productsMeta.js`
Agrega la entrada `PRODUCTS_META["<slug>"]` con estos campos:
- `name` *(string)*: título corto para la tarjeta (ej. `"Pijama Kuromi"`).
- `category` *(string)*: `"2p"`, `"3p"` o el `data-filter` de la sección correspondiente.
- `categoryLabel` *(string)*: subtítulo en el modal Quick View (ej. `"2 Piezas · Entrega inmediata"`).
- `price` *(number)*: precio entero en COP sin puntos ni `$` (ej. `85000`). Si el usuario no indica precio, usa `DEFAULT_PRODUCT.price` (`85000`).
- `availableSizes` *(string[])*: tallas disponibles tomadas de `ALL_SIZES` (`["XS", "S", "M", "L", "XL"]`). Las tallas que no estén en el arreglo se renderizan automáticamente tachadas.
- `description` *(string)*: descripción breve para el modal Quick View incorporando los detalles pedidos por el usuario.
- `order` *(number)*: orden de aparición en la grilla (usa el siguiente entero consecutivo al último producto existente, o un número menor si debe mostrarse primero).

Ejemplo:
```js
"pijama-kuromi": {
  name: "Pijama Kuromi",
  category: "2p",
  categoryLabel: "2 Piezas · Entrega inmediata",
  price: 85000,
  availableSizes: ["S", "M", "L"],
  description: "Conjunto de 2 piezas con estampado de Kuromi, tela suave y entrega inmediata.",
  order: 10
}
```

## 4. Validar el build localmente
```bash
npm ci
npm run build
```
Verifica que la nueva imagen aparezca emitida dentro de `dist/assets/` y que el comando termine sin errores.

## 5. Crear PR y hacer merge a `main`
1. Crea una rama desde `main` actualizada y sube tus cambios:
   ```bash
   git checkout -b feat/add-<slug>
   git add assets/products/<slug>.<ext> src/productsMeta.js index.html
   git commit -m "feat: agregar <name>"
   git push -u origin feat/add-<slug>
   ```
2. Crea el Pull Request hacia `main`:
   ```bash
   gh pr create --base main --head feat/add-<slug> \
     --title "feat: agregar <name>" \
     --body "Incorpora <name> en assets/products/<slug>.<ext> con su metadata en src/productsMeta.js."
   ```
3. Haz merge del PR a `main`:
   ```bash
   gh pr merge --squash --delete-branch
   ```

> **Nota sobre permisos en entornos sandbox (ej. GitHub Copilot Cloud):** si tu entorno no tiene permisos para hacer merge directo sobre `main`, deja el PR listo y **no** confirmes publicación; informa al usuario que solo falta aprobar/mergear el PR para disparar el despliegue.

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

Incluye además el resumen del ítem agregado (nombre, sección, precio y tallas) y la URL pública: https://ir-taimal10.github.io/elite-shop/
