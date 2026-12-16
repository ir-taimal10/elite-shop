# Runbook: Incorporar y publicar un nuevo producto

Sigue estos pasos en orden cada vez que el usuario pida agregar un producto nuevo a **La tienda élite**.

## 1. Obtener y guardar la imagen en `assets/products/`
Antes de pedir ayuda o fallar, revisa en orden dónde viene la imagen:
1. ¿Ya existe el archivo en `assets/products/` o en otra ruta del workspace / `/tmp`? Si está fuera de `assets/products/`, muévelo o cópialo ahí.
2. ¿Viene una URL descargable en el prompt o en el cuerpo de un Issue (ej. `https://github.com/user-attachments/assets/...`)? Intenta descargarla con `curl -fL "<url>" -o assets/products/<slug>.jpg` y valida con `file assets/products/<slug>.jpg` que sea una imagen real (no HTML de login/error).
3. **Si el usuario adjuntó la imagen únicamente como vista inline en el chat de Copilot (sin archivo descargable en disco ni URL accesible):**
   - **No** pidas usar un "botón de clip/archivo" (en la app móvil de GitHub las fotos del chat llegan solo como vista previa visual al modelo y no crean un archivo binario en el contenedor).
   - Explica brevemente esa limitación y dale al usuario la forma directa de resolverlo desde el celular:
     1. Entrar al repositorio `ir-taimal10/elite-shop` en GitHub → carpeta `assets/products/` → **Add file / Upload files** (o subir la foto ahí con nombre `<slug>.jpg`).
     2. Avisar en el chat el nombre del archivo subido (o abrir un **Issue** con la imagen/URL) para completar `src/productsMeta.js`, compilar y publicar.
   - Detente ahí sin abrir PR roto ni confirmar publicación.

Convención del archivo:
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
