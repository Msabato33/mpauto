/* Elenco auto con filtri. I filtri stanno nell'indirizzo della pagina (?marca=Fiat&prezzoMax=15000):
   così i link dalla home funzionano e una ricerca si può copiare e mandare a qualcuno. */
(function () {
  "use strict";
  const { AUTO, esc, card, CONDIZIONE } = window.MP;
  const form = document.getElementById("filtri");
  const $ = s => document.querySelector(s);
  const ordinaIt = (a, b) => String(a).localeCompare(String(b), "it");
  const unici = (lista, campo) => [...new Set(lista.map(a => a[campo]))].sort(ordinaIt);

  function riempi(sel, valori, tutti) {
    const v = sel.value;
    sel.innerHTML = `<option value="">${tutti}</option>` + valori.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join("");
    if (valori.map(String).includes(v)) sel.value = v;
  }

  // Le opzioni di ogni menu dipendono dagli altri filtri già scelti (niente scelte che danno zero risultati)
  function aggiornaOpzioni() {
    const f = leggi();
    const base = campo => AUTO.filter(a => passa(a, { ...f, [campo]: "" }));
    riempi($("#f-marca"), unici(base("marca"), "marca"), "Tutte le marche");
    const perModello = base("modello").filter(a => !f.marca || a.marca === f.marca);
    riempi($("#f-modello"), f.marca ? unici(perModello, "modello") : [], f.marca ? "Tutti i modelli" : "Scegli prima la marca");
    $("#f-modello").disabled = !f.marca;
    riempi($("#f-tipologia"), unici(base("tipologia"), "tipologia"), "Tutte");
    riempi($("#f-carburante"), unici(base("carburante"), "carburante"), "Tutte");
    riempi($("#f-cambio"), unici(base("cambio"), "cambio"), "Tutti");
    const anni = unici(AUTO, "anno").reverse();
    riempi($("#f-anno"), anni, "Qualsiasi anno");
  }

  function leggi() {
    const d = Object.fromEntries(new FormData(form));
    d.ordina = $("#ordina").value;
    return d;
  }

  function passa(a, f) {
    const n = v => (v === "" || v == null ? null : Number(v));
    if (f.condizione && a.condizione !== f.condizione) return false;
    if (f.marca && a.marca !== f.marca) return false;
    if (f.modello && a.modello !== f.modello) return false;
    if (f.tipologia && a.tipologia !== f.tipologia) return false;
    if (f.carburante && a.carburante !== f.carburante) return false;
    if (f.cambio && a.cambio !== f.cambio) return false;
    if (n(f.prezzoMin) != null && a.prezzo < n(f.prezzoMin)) return false;
    if (n(f.prezzoMax) != null && a.prezzo > n(f.prezzoMax)) return false;
    if (n(f.kmMax) != null && a.km > n(f.kmMax)) return false;
    if (n(f.annoMin) != null && a.anno < n(f.annoMin)) return false;
    if (f.q) {
      const testo = [a.marca, a.modello, a.versione, a.tipologia, a.carburante, a.cambio, a.colore, CONDIZIONE[a.condizione]].join(" ").toLowerCase();
      if (!f.q.toLowerCase().split(/\s+/).filter(Boolean).every(p => testo.includes(p))) return false;
    }
    return true;
  }

  const ORDINI = {
    "recenti": (a, b) => AUTO.indexOf(b) - AUTO.indexOf(a),
    "prezzo-su": (a, b) => a.prezzo - b.prezzo,
    "prezzo-giu": (a, b) => b.prezzo - a.prezzo,
    "km": (a, b) => a.km - b.km,
    "anno": (a, b) => b.anno - a.anno
  };

  function mostra() {
    aggiornaOpzioni();
    const f = leggi();
    const lista = AUTO.filter(a => passa(a, f)).sort(ORDINI[f.ordina] || ORDINI.recenti);
    $("#conteggio").textContent = lista.length === 1 ? "1 auto trovata" : `${lista.length} auto trovate`;
    $("#chiudi-filtri").textContent = `Mostra ${lista.length} risultati`;
    $("#risultati").innerHTML = lista.length ? lista.map(card).join("") :
      `<div class="vuoto" style="grid-column:1/-1"><h3>Nessuna auto con questi filtri</h3><p>Prova a togliere qualche filtro, oppure scrivici: ti avvisiamo quando arriva.</p><button class="btn btn-blu" type="button" id="vuoto-azzera">Azzera filtri</button></div>`;
    const b = document.getElementById("vuoto-azzera");
    if (b) b.addEventListener("click", azzera);
    const titolo = f.condizione ? `Parco auto · ${CONDIZIONE[f.condizione]}` : "Parco auto";
    $("#titolo-elenco").textContent = f.marca ? `${f.marca} ${f.modello || ""} ${f.condizione ? "· " + CONDIZIONE[f.condizione] : ""}`.trim() : titolo;
    scriviIndirizzo(f);
  }

  function scriviIndirizzo(f) {
    const q = new URLSearchParams();
    Object.entries(f).forEach(([k, v]) => { if (v && !(k === "ordina" && v === "recenti")) q.set(k, v); });
    history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : ""));
    if (window.MP.segnaMenu) window.MP.segnaMenu();     // controllo: con un comune.js vecchio in cache non si blocca l'elenco
  }

  function daIndirizzo() {
    const q = new URLSearchParams(location.search);
    aggiornaOpzioni();
    // prima la marca (serve a riempire i modelli), poi il resto
    ["marca", "modello"].forEach(k => {
      if (!q.has(k)) return;
      const el = form.elements[k]; aggiornaOpzioni();
      if ([...el.options].some(o => o.value === q.get(k))) el.value = q.get(k);
      aggiornaOpzioni();
    });
    q.forEach((v, k) => {
      if (k === "ordina") { if (ORDINI[v]) $("#ordina").value = v; return; }
      if (k === "marca" || k === "modello") return;
      const el = form.elements[k];
      if (!el) return;
      if (el instanceof RadioNodeList) { el.value = v; return; }
      if (el.tagName === "SELECT" && ![...el.options].some(o => o.value === v)) return;
      el.value = v;
    });
  }

  function azzera() {
    form.reset();
    $("#ordina").value = "recenti";
    setTimeout(mostra, 0);
  }

  let attesa;
  form.addEventListener("input", e => {
    if (e.target.name === "marca") form.elements.modello.value = "";
    clearTimeout(attesa);
    attesa = setTimeout(mostra, e.target.type === "search" || e.target.type === "number" ? 250 : 0);
  });
  form.addEventListener("submit", e => e.preventDefault());
  form.addEventListener("reset", () => { $("#ordina").value = "recenti"; setTimeout(mostra, 0); });
  $("#ordina").addEventListener("change", mostra);
  $("#apri-filtri").addEventListener("click", () => { form.classList.add("aperto"); $("#chiudi-filtri").focus(); });
  $("#chiudi-filtri").addEventListener("click", () => { form.classList.remove("aperto"); $("#apri-filtri").focus(); });

  daIndirizzo();
  mostra();
})();
