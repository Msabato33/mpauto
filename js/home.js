/* Home: ricerca rapida, tipologie, marche, auto in evidenza. */
(function () {
  "use strict";
  const { AUTO, esc, euro, sagoma, card } = window.MP;
  const $ = s => document.querySelector(s);
  let condizione = "";

  const perCondizione = () => AUTO.filter(a => !condizione || a.condizione === condizione);
  const contaPer = (lista, campo) => lista.reduce((m, a) => (m[a[campo]] = (m[a[campo]] || 0) + 1, m), {});
  const ordinaIt = (a, b) => a.localeCompare(b, "it");

  function opzioniMarca() {
    const sel = $("#r-marca"), prima = sel.value;
    const conta = contaPer(perCondizione(), "marca");
    sel.innerHTML = '<option value="">Qualsiasi marca</option>' +
      Object.keys(conta).sort(ordinaIt).map(m => `<option value="${esc(m)}">${esc(m)} (${conta[m]})</option>`).join("");
    sel.value = conta[prima] ? prima : "";
    opzioniModello();
  }

  function opzioniModello() {
    const marca = $("#r-marca").value, sel = $("#r-modello");
    if (!marca) { sel.innerHTML = '<option value="">Scegli prima la marca</option>'; sel.disabled = true; return; }
    const conta = contaPer(perCondizione().filter(a => a.marca === marca), "modello");
    sel.innerHTML = '<option value="">Tutti i modelli</option>' +
      Object.keys(conta).sort(ordinaIt).map(m => `<option value="${esc(m)}">${esc(m)} (${conta[m]})</option>`).join("");
    sel.disabled = false;
  }

  function opzioniPrezzo() {
    const max = Math.max(...AUTO.map(a => a.prezzo), 0);
    let html = '<option value="">Qualsiasi prezzo</option>';
    for (let p = 5000; p < max + 5000; p += 5000) html += `<option value="${p}">fino a ${euro(p)}</option>`;
    $("#r-prezzo").innerHTML = html;
  }

  // Immagine per tipologia: auto 3D (CC0) fotografate tutte uguali, vedi tipi_3d.py
  const IMG_TIPO = { "SUV": "suv", "Berlina": "berlina", "City car": "city-car", "Station wagon": "station-wagon",
    "Monovolume": "monovolume", "Coupé": "coupe", "Cabrio": "cabrio", "Commerciale": "commerciale" };

  function tipi() {
    const conta = contaPer(perCondizione(), "tipologia");
    $("#tipi").innerHTML = Object.keys(window.MP.SAGOME).map(t => {
      const q = new URLSearchParams({ tipologia: t });
      if (condizione) q.set("condizione", condizione);
      const fig = IMG_TIPO[t]
        ? `<span class="tipo-fig"><img src="img/tipi/${IMG_TIPO[t]}.webp" alt="" width="320" height="150" loading="lazy" decoding="async"></span>`
        : sagoma(t);
      return `<a class="tipo" href="auto.html?${q}">${fig}<span>${esc(t)}</span><small>${conta[t] || 0} auto</small></a>`;
    }).join("");
  }

  // Numeri della hero, calcolati dai dati (non scritti a mano)
  function numeri() {
    const n = AUTO.length, k = AUTO.filter(a => a.condizione !== "usato").length;
    const min = AUTO.length ? Math.min(...AUTO.map(a => a.prezzo)) : null;
    const scrivi = (id, testo) => { const el = document.getElementById(id); if (el) el.textContent = testo; };
    scrivi("n-auto", n);
    scrivi("n-km0", k);
    scrivi("n-da", min != null ? euro(min) : "–");
    scrivi("n-auto-2", `● ${n} disponibili`);
  }

  function evidenza() {
    let lista = AUTO.filter(a => a.evidenza);
    if (lista.length < 4) lista = lista.concat(AUTO.filter(a => !a.evidenza)).slice(0, 4);
    $("#evidenza").innerHTML = lista.slice(0, 8).map(card).join("");
  }

  function schede() {
    document.querySelectorAll(".schede button").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll(".schede button").forEach(x => x.setAttribute("aria-selected", String(x === b)));
      condizione = b.dataset.cond;
      $("#r-condizione").value = condizione;
      opzioniMarca();
      tipi();
    }));
  }

  // Invio: nell'indirizzo solo i campi compilati
  $("#ricerca").addEventListener("submit", e => {
    e.preventDefault();
    const q = new URLSearchParams();
    new FormData(e.target).forEach((v, k) => { if (v) q.set(k, v); });
    location.href = "auto.html" + (q.toString() ? "?" + q : "");
  });
  $("#r-marca").addEventListener("change", opzioniModello);

  schede(); opzioniPrezzo(); opzioniMarca(); tipi(); numeri(); evidenza();
})();
