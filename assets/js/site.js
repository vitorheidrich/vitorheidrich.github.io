// Rendering and theme toggle. Content lives in data.js.

function formatAuthors(a) {
  return a.replace(/Heidrich V([*†]*)/g, '<span class="me">Heidrich V</span>$1');
}

function pubHTML(p, withImage) {
  const url = "https://doi.org/" + p.doi;
  const side = withImage && p.img
    ? `<div class="pub-side"><img class="pub-img" src="assets/img/pubs/${p.img}" alt=""></div>` : "";
  return `
    <li class="pub">
      ${side}
      <div class="pub-body">
        <a class="pub-title" href="${url}" target="_blank" rel="noopener">${p.title}</a>
        <div class="pub-authors">${formatAuthors(p.authors)}</div>
        <div class="pub-meta"><em>${p.venue}</em>, ${p.year}
          <a class="btn" href="${url}" target="_blank" rel="noopener">DOI</a>
        </div>
      </div>
    </li>`;
}

function renderSelected(el) {
  el.innerHTML = PUBLICATIONS.filter(p => p.selected).map(p => pubHTML(p, true)).join("");
}

function renderAll(el) {
  const years = [...new Set(PUBLICATIONS.map(p => p.year))].sort((a, b) => b - a);
  el.innerHTML = years.map(y => `
    <h2 class="year">${y}</h2>
    <ol class="pubs">${PUBLICATIONS.filter(p => p.year === y).map(p => pubHTML(p, false)).join("")}</ol>
  `).join("");
}

// Theme: follows the system setting until the visitor clicks the toggle.
(function () {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved) document.documentElement.setAttribute("data-theme", saved);
})();

function toggleTheme() {
  const root = document.documentElement;
  const current = root.getAttribute("data-theme") ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  const s = document.getElementById("selected-pubs");
  if (s) renderSelected(s);
  const a = document.getElementById("all-pubs");
  if (a) renderAll(a);
  const c = document.getElementById("pub-count");
  if (c) c.textContent = PUBLICATIONS.length;
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
