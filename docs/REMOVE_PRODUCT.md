# Runbook: Despublicar y retirar un producto

Sigue estos pasos en orden cada vez que el usuario pida retirar o despublicar un producto de **La tienda élite**.

## 1. Identificar el producto (`<slug>`)
- Ubica su archivo de imagen en `assets/products/<slug>.<ext>`.
- Ubica su entrada correspondiente en `PRODUCTS_META["<slug>"]` dentro de `src/productsMeta.js`.

## 2. Eliminar imagen y metadata
1. Elimina la imagen del repositorio:
   ```bash
   rm assets/products/<slug>.<ext>
   ```
2. Elimina la clave `"<slug>"` de `PRODUCTS_META` en `src/productsMeta.js`.
3. Mantén las 4 secciones base en `SECTIONS` (`pijamas`, `suplementos`, `variedades`, `ropa-deportiva`). Solo si el producto pertenecía a una sección adicional creada a medida que ya queda sin uso y el usuario pide quitarla, elimínala también de `SECTIONS`.

## 3. Validar el build localmente
```bash
npm ci
npm run build
```
Verifica que la imagen eliminada ya no aparezca en `dist/assets/` y que el sitio compile sin errores.

## 4. Crear PR y hacer merge a `main`
1. Crea una rama desde `main` actualizada y sube tus cambios:
   ```bash
   git checkout -b feat/remove-<slug>
   git add -A assets/products src/productsMeta.js
   git commit -m "chore: retirar <name> del catálogo"
   git push -u origin feat/remove-<slug>
   ```
2. Crea el Pull Request hacia `main`:
   ```bash
   gh pr create --base main --head feat/remove-<slug> \
     --title "chore: retirar <name>" \
     --body "Despublica <name> eliminando assets/products/<slug>.<ext> y su entrada en src/productsMeta.js."
   ```
3. Haz merge del PR a `main`:
   ```bash
   gh pr merge --squash --delete-branch
   ```

> **Nota sobre permisos en entornos sandbox (ej. GitHub Copilot Cloud):** si tu entorno no tiene permisos para hacer merge directo sobre `main`, deja el PR listo y **no** confirmes despublicación; informa al usuario que falta aprobar/mergear el PR para actualizar GitHub Pages.

## 5. Disparar y verificar GitHub Actions (`deploy.yml`)
El push/merge a `main` dispara automáticamente `.github/workflows/deploy.yml`. Si hace falta relanzarlo manualmente:
```bash
gh workflow run deploy.yml --ref main
```
Verifica que termine en `completed` y `success`:
```bash
gh run list --workflow=deploy.yml --branch main --limit 3
gh run watch --exit-status
```

## 6. Confirmación final
Únicamente después de comprobar que el PR quedó mergeado en `main` **y** que el workflow `deploy.yml` terminó con éxito (`success`), responde al usuario confirmando:

> Se ha despublicado correctamente.

Incluye el nombre del ítem retirado y la URL pública: https://ir-taimal10.github.io/elite-shop/
