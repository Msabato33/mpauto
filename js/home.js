/* Home: ricerca rapida, tipologie, marche, auto in evidenza. */
(function () {
  "use strict";
  const { AUTO, esc, euro, sagoma, card } = window.MP;
  const $ = s => document.querySelector(s);

  const perCondizione = () => AUTO; // ricerca generale: la condizione si sceglie dopo, nel parco auto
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
    if (!marca) { sel.innerHTML = '<option value="">Prima la marca</option>'; sel.disabled = true; return; }
    const conta = contaPer(perCondizione().filter(a => a.marca === marca), "modello");
    sel.innerHTML = '<option value="">Tutti i modelli</option>' +
      Object.keys(conta).sort(ordinaIt).map(m => `<option value="${esc(m)}">${esc(m)} (${conta[m]})</option>`).join("");
    sel.disabled = false;
  }

  // Budget: cursore da prezzo minimo a massimo (arrotondati a 500 €); in fondo a destra = qualsiasi prezzo
  function opzioniPrezzo() {
    const prezzi = AUTO.map(a => a.prezzo).filter(p => p > 0);
    const r = $("#r-budget");
    if (!prezzi.length) { r.closest(".budget").hidden = true; return; }
    r.min = Math.floor(Math.min(...prezzi) / 500) * 500;
    r.max = Math.ceil(Math.max(...prezzi) / 500) * 500;
    r.value = r.max;
    budget();
  }

  // Conta le auto che stanno nel budget, tenendo conto di marca e modello scelti
  function budget() {
    const r = $("#r-budget"), v = +r.value, tutto = v >= +r.max;
    const marca = $("#r-marca").value, modello = $("#r-modello").value;
    const lista = AUTO.filter(a => (!marca || a.marca === marca) && (!modello || a.modello === modello) && (tutto || a.prezzo <= v));
    $("#r-prezzo").value = tutto ? "" : v;
    $("#r-budget-val").textContent = tutto ? "Qualsiasi prezzo" : "fino a " + euro(v);
    $("#r-budget-n").textContent = lista.length === 1 ? "1 auto in questo budget" : `${lista.length} auto in questo budget`;
    r.style.setProperty("--pieno", ((v - r.min) / ((r.max - r.min) || 1) * 100) + "%");
  }

  // Immagine per tipologia: auto 3D (CC0) fotografate tutte uguali, rese una volta e salvate in img/tipi
  const IMG_TIPO = { "SUV": "suv", "Berlina": "berlina", "City car": "city-car", "Station wagon": "station-wagon",
    "Monovolume": "monovolume", "Coupé": "coupe", "Cabrio": "cabrio", "Commerciale": "commerciale" };

  function tipi() {
    const conta = contaPer(perCondizione(), "tipologia");
    $("#tipi").innerHTML = Object.keys(window.MP.SAGOME).map(t => {
      const q = new URLSearchParams({ tipologia: t });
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


  // Invio: nell'indirizzo solo i campi compilati
  $("#ricerca").addEventListener("submit", e => {
    e.preventDefault();
    const q = new URLSearchParams();
    new FormData(e.target).forEach((v, k) => { if (v) q.set(k, v); });
    location.href = "auto.html" + (q.toString() ? "?" + q : "");
  });
  // Campo scelto: la riga lucida resta accesa; alla scelta passa un riflesso di luce sul campo
  function segna(campo, lampo) {
    const seg = campo.closest(".seg");
    seg.classList.toggle("scelto", !!campo.value);
    if (lampo && campo.value) { seg.classList.remove("lampo"); void seg.offsetWidth; seg.classList.add("lampo"); }
  }
  document.querySelectorAll(".pillola .seg").forEach(s => s.addEventListener("animationend", () => s.classList.remove("lampo")));

  $("#r-marca").addEventListener("change", () => { opzioniModello(); budget(); segna($("#r-marca"), true); segna($("#r-modello")); });
  $("#r-modello").addEventListener("change", () => { budget(); segna($("#r-modello"), true); });
  $("#r-q").addEventListener("input", () => segna($("#r-q")));
  $("#r-q").addEventListener("change", () => segna($("#r-q"), true));
  $("#r-budget").addEventListener("input", budget);

  opzioniPrezzo(); opzioniMarca(); tipi(); numeri(); evidenza();
})();
