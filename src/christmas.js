import "./christmas.css";

// Se desactiva automáticamente el 2 de enero de 2027 a las 00:00 (hora local).
const CHRISTMAS_END_DATE = new Date("2027-01-02T00:00:00");

export function initChristmasTheme(forceEnable = false) {
  if (!forceEnable && new Date() >= CHRISTMAS_END_DATE) {
    return;
  }

  document.body.classList.add("is-christmas");

  const mainEl = document.querySelector(".catalog-main");
  const metaEl = document.querySelector(".catalog-meta");
  if (!mainEl || !metaEl) return;

  const banner = document.createElement("section");
  banner.className = "christmas-banner";
  banner.setAttribute("aria-label", "Edición Navideña Elite Store");

  banner.innerHTML = `
    <div class="christmas-copy">
      <p class="christmas-eyebrow">Edición Navideña</p>
      <h1 class="christmas-title">Regalos con entrega inmediata</h1>
      <p class="christmas-sub">Pijamas seleccionadas para disfrutar y regalar esta Navidad.</p>
    </div>
    <div class="christmas-art">
      <img src="./christmas-scene.svg" alt="Ilustración navideña" />
    </div>
  `;

  mainEl.insertBefore(banner, metaEl);
}
