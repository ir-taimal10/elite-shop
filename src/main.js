import "./styles.css";
// TEMPORADA NAVIDEÑA: para retirar el 2 de enero, elimina estas 2 líneas (también se desactiva automáticamente el 2027-01-02)
import { initChristmasTheme } from "./christmas.js";
initChristmasTheme();

import {
  ALL_SIZES,
  DEFAULT_PRODUCT,
  PRODUCTS_META,
  WHATSAPP_NUMBER
} from "./productsMeta.js";

const productModules = import.meta.glob(
  "/assets/products/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}",
  { eager: true, import: "default" }
);

function formatTitleFromId(id) {
  return id
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function buildProductsCatalog() {
  return Object.entries(productModules)
    .map(([filePath, imageUrl]) => {
      const fileName = filePath.split("/").pop() || "";
      const id = fileName.replace(/\.[^.]+$/, "");
      const meta = PRODUCTS_META[id] || {};

      return {
        id,
        image: imageUrl,
        name: meta.name || formatTitleFromId(id),
        category: meta.category || DEFAULT_PRODUCT.category,
        categoryLabel: meta.categoryLabel || DEFAULT_PRODUCT.categoryLabel,
        price: meta.price ?? DEFAULT_PRODUCT.price,
        availableSizes: meta.availableSizes || DEFAULT_PRODUCT.availableSizes,
        description: meta.description || DEFAULT_PRODUCT.description,
        order: meta.order ?? Number.MAX_SAFE_INTEGER
      };
    })
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, "es"));
}

const PRODUCTS = buildProductsCatalog();

const state = {
  filter: "all",
  selectedSizes: {},
  bag: [],
  activeProductId: null
};

const gridEl = document.getElementById("product-grid");
const catalogCountEl = document.getElementById("catalog-count");
const bagCountEl = document.getElementById("bag-count");
const bagItemsEl = document.getElementById("bag-items");
const bagTotalEl = document.getElementById("bag-total");
const quickviewBackdrop = document.getElementById("quickview-backdrop");
const bagBackdrop = document.getElementById("bag-backdrop");
const mobileBagBar = document.getElementById("mobile-bag-bar");
const mobileBagBtn = document.getElementById("mobile-bag-btn");
const qvBagActions = document.getElementById("qv-bag-actions");
const qvViewBagBtn = document.getElementById("qv-view-bag");

function formatCOP(amount) {
  return "$" + amount.toLocaleString("es-CO");
}

function getDefaultSize(product) {
  return state.selectedSizes[product.id] || product.availableSizes[0];
}

function createSizeButtons(product, onSelect, highlightDefault = false) {
  const fragment = document.createDocumentFragment();
  const activeSize = highlightDefault
    ? getDefaultSize(product)
    : state.selectedSizes[product.id];

  ALL_SIZES.forEach((size) => {
    const isAvailable = product.availableSizes.includes(size);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "size-box";
    btn.textContent = size;

    if (!isAvailable) {
      btn.classList.add("is-unavailable");
      btn.disabled = true;
      btn.setAttribute("aria-label", `Talla ${size} agotada`);
    } else {
      if (size === activeSize) {
        btn.classList.add("is-selected");
      }
      btn.setAttribute("aria-label", `Seleccionar talla ${size}`);
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        state.selectedSizes[product.id] = size;
        onSelect(size);
      });
    }

    fragment.appendChild(btn);
  });

  return fragment;
}

function renderProducts() {
  const filtered = state.filter === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === state.filter);

  catalogCountEl.textContent = `${filtered.length} ${filtered.length === 1 ? "prenda" : "prendas"}`;
  gridEl.innerHTML = "";

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const media = document.createElement("div");
    media.className = "product-media";
    media.addEventListener("click", () => openQuickView(product.id));

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";

    const quickAdd = document.createElement("button");
    quickAdd.type = "button";
    quickAdd.className = "product-quick-add";
    quickAdd.textContent = "Agregar";
    quickAdd.addEventListener("click", (event) => {
      event.stopPropagation();
      addToBag(product.id, getDefaultSize(product));
      openBag();
    });

    media.appendChild(img);
    media.appendChild(quickAdd);

    const sizeRow = document.createElement("div");
    sizeRow.className = "size-row";
    sizeRow.appendChild(createSizeButtons(product, () => renderProducts()));

    const title = document.createElement("h3");
    title.className = "product-title";
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatCOP(product.price);

    const mobileAdd = document.createElement("button");
    mobileAdd.type = "button";
    mobileAdd.className = "product-mobile-add";
    mobileAdd.textContent = "Agregar";
    mobileAdd.addEventListener("click", (event) => {
      event.stopPropagation();
      const chosenSize = getDefaultSize(product);
      addToBag(product.id, chosenSize);
      mobileAdd.classList.add("is-added");
      mobileAdd.textContent = `Agregado (${chosenSize})`;
      window.setTimeout(() => {
        mobileAdd.classList.remove("is-added");
        mobileAdd.textContent = "Agregar";
      }, 1200);
    });

    card.appendChild(media);
    card.appendChild(sizeRow);
    card.appendChild(title);
    card.appendChild(price);
    card.appendChild(mobileAdd);
    gridEl.appendChild(card);
  });
}

function addToBag(productId, size) {
  const existing = state.bag.find((item) => item.productId === productId && item.size === size);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({ productId, size, qty: 1 });
  }
  renderBag();
}

function removeFromBag(index) {
  state.bag.splice(index, 1);
  renderBag();
}

function renderBag() {
  const totalQty = state.bag.reduce((sum, item) => sum + item.qty, 0);
  bagCountEl.textContent = String(totalQty);
  document.body.classList.toggle("has-bag-items", totalQty > 0);
  mobileBagBar.hidden = totalQty === 0;
  mobileBagBtn.textContent = `VER BOLSA (${totalQty})`;
  qvBagActions.hidden = totalQty === 0;
  qvViewBagBtn.textContent = `VER BOLSA (${totalQty})`;
  bagItemsEl.innerHTML = "";

  if (state.bag.length === 0) {
    const empty = document.createElement("p");
    empty.className = "bag-empty";
    empty.textContent = "Tu bolsa está vacía.";
    bagItemsEl.appendChild(empty);
    bagTotalEl.textContent = "$0";
    return;
  }

  let totalAmount = 0;

  state.bag.forEach((item, index) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product) return;

    totalAmount += product.price * item.qty;

    const row = document.createElement("div");
    row.className = "bag-item";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;

    const info = document.createElement("div");
    const title = document.createElement("p");
    title.className = "bag-item-title";
    title.textContent = product.name;

    const meta = document.createElement("p");
    meta.className = "bag-item-meta";
    meta.textContent = `Talla ${item.size} · Cant. ${item.qty} · ${formatCOP(product.price * item.qty)}`;

    info.appendChild(title);
    info.appendChild(meta);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "bag-item-remove";
    removeBtn.textContent = "Quitar";
    removeBtn.addEventListener("click", () => removeFromBag(index));

    row.appendChild(img);
    row.appendChild(info);
    row.appendChild(removeBtn);
    bagItemsEl.appendChild(row);
  });

  bagTotalEl.textContent = formatCOP(totalAmount);
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  state.activeProductId = productId;
  document.getElementById("qv-image").src = product.image;
  document.getElementById("qv-image").alt = product.name;
  document.getElementById("qv-category").textContent = product.categoryLabel;
  document.getElementById("qv-title").textContent = product.name;
  document.getElementById("qv-price").textContent = formatCOP(product.price);
  document.getElementById("qv-desc").textContent = product.description;
  document.getElementById("qv-feedback").textContent = "";

  const qvSizes = document.getElementById("qv-sizes");
  qvSizes.innerHTML = "";
  qvSizes.appendChild(
    createSizeButtons(product, () => {
      renderProducts();
      openQuickView(productId);
    }, true)
  );

  quickviewBackdrop.hidden = false;
}

function closeQuickView() {
  quickviewBackdrop.hidden = true;
  state.activeProductId = null;
}

function openBag() {
  bagBackdrop.hidden = false;
}

function closeBag() {
  bagBackdrop.hidden = true;
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    state.filter = btn.dataset.filter;
    renderProducts();
  });
});

document.getElementById("qv-close").addEventListener("click", closeQuickView);
quickviewBackdrop.addEventListener("click", (e) => {
  if (e.target === quickviewBackdrop) closeQuickView();
});

document.getElementById("qv-add").addEventListener("click", () => {
  const product = PRODUCTS.find((p) => p.id === state.activeProductId);
  if (!product) return;

  const size = getDefaultSize(product);
  addToBag(product.id, size);
  document.getElementById("qv-feedback").textContent = `Agregado: ${product.name} (Talla ${size})`;
});

document.getElementById("bag-trigger").addEventListener("click", openBag);
document.getElementById("bag-close").addEventListener("click", closeBag);
document.getElementById("bag-continue").addEventListener("click", closeBag);
mobileBagBtn.addEventListener("click", openBag);
document.getElementById("qv-continue").addEventListener("click", closeQuickView);
qvViewBagBtn.addEventListener("click", () => {
  closeQuickView();
  openBag();
});
bagBackdrop.addEventListener("click", (e) => {
  if (e.target === bagBackdrop) closeBag();
});

document.getElementById("bag-order").addEventListener("click", () => {
  if (state.bag.length === 0) return;

  const lines = state.bag.map((item) => {
    const product = PRODUCTS.find((p) => p.id === item.productId);
    return `• ${product.name} (Talla ${item.size}) x${item.qty} - ${formatCOP(product.price * item.qty)}`;
  });

  const message = encodeURIComponent(`Hola Elite Store, me interesa pedir:\n${lines.join("\n")}`);
  const baseUrl = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
    : `https://wa.me/?text=${message}`;
  window.open(baseUrl, "_blank", "noopener,noreferrer");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeQuickView();
    closeBag();
  }
});

renderProducts();
renderBag();
