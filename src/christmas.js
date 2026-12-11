import "./christmas.css";

// Se desactiva automáticamente el 2 de enero de 2027 a las 00:00 (hora local).
const CHRISTMAS_END_DATE = new Date("2027-01-02T00:00:00");

export function initChristmasTheme(forceEnable = false) {
  if (!forceEnable && new Date() >= CHRISTMAS_END_DATE) {
    return;
  }

  document.body.classList.add("is-christmas");

  const bgLayer = document.createElement("div");
  bgLayer.className = "christmas-bg";
  bgLayer.style.backgroundImage = 'url("./christmas-scene.svg")';
  bgLayer.setAttribute("aria-hidden", "true");
  document.body.prepend(bgLayer);

  const titleEl = document.querySelector(".catalog-title");
  if (titleEl) {
    titleEl.textContent = "Edición Navideña · Entrega inmediata";
  }
}
