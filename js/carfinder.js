/* Car finder: il cliente descrive l'auto che cerca.
   Mentre scrive gli diciamo quante auto del parco corrispondono gia (con il link),
   all'invio parte un messaggio WhatsApp gia compilato. Il sito non salva niente. */
(function () {
  "use strict";
  const { AUTO, CONDIZIONE, euro, linkWhatsApp } = window.MP;
  const form = document.getElementById("finder");
  const box = document.getElementById("trovate");
  const unici = campo => [...new Set(AUTO.map(a => a[campo]))].sort((a, b) => a.localeCompare(b, "it"));

  document.getElementById("cf-marche").innerHTML = unici("marca").map(m => `<option value="${window.MP.esc(m)}">`).join("");
  document.getElementById("cf-tipologia").insertAdjacentHTML("beforeend",
    Object.keys(window.MP.SAGOME).map(t => `<option>${window.MP.esc(t)}</option>`).join(""));

  const leggi = () => Object.fromEntries(new FormData(form));
  const num = v => (v === "" || v == null ? null : Number(v));
  const contiene = (a, b) => !b || a.toLowerCase().includes(b.trim().toLowerCase());

  function corrispondono(f) {
    return AUTO.filter(a =>
      (!f.condizione || a.condizione === f.condizione) &&
      contiene(a.marca, f.marca) && contiene(a.modello, f.modello) &&
      (num(f.budget) == null || a.prezzo <= num(f.budget)) &&
      (num(f.km) == null || a.km <= num(f.km)) &&
      (!f.carburante || a.carburante === f.carburante) &&
      (!f.cambio || a.cambio === f.cambio) &&
      (!f.tipologia || a.tipologia === f.tipologia) &&
      (num(f.anno) == null || a.anno >= num(f.anno)));
  }

  // Link al parco auto con gli stessi filtri (solo quelli che il parco auto conosce)
  function linkParco(f) {
    const q = new URLSearchParams();
    if (f.condizione) q.set("condizione", f.condizione);
    const testo = [f.marca, f.modello].filter(Boolean).join(" ").trim();
    if (testo) q.set("q", testo);
    if (f.budget) q.set("prezzoMax", f.budget);
    if (f.carburante) q.set("carburante", f.carburante);
    if (f.cambio) q.set("cambio", f.cambio);
    if (f.tipologia) q.set("tipologia", f.tipologia);
    return "auto.html" + (q.toString() ? "?" + q : "");
  }

  function aggiorna() {
    const f = leggi();
    const n = corrispondono(f).length;
    box.innerHTML = n
      ? `Abbiamo già <strong>${n}</strong> ${n === 1 ? "auto che corrisponde" : "auto che corrispondono"}. <a href="${linkParco(f)}">Guardale nel parco auto</a>, oppure invia la richiesta.`
      : "Nessuna auto del parco corrisponde adesso: invia la richiesta e ti avvisiamo quando arriva.";
  }

  function messaggio(f) {
    const righe = ["Ciao MP Auto, cerco un'auto:"];
    if (f.condizione) righe.push(`- Condizione: ${CONDIZIONE[f.condizione]}`);
    if (f.marca || f.modello) righe.push(`- Auto: ${[f.marca, f.modello].filter(Boolean).join(" ")}`);
    if (f.tipologia) righe.push(`- Tipologia: ${f.tipologia}`);
    if (f.budget) righe.push(`- Budget massimo: ${euro(Number(f.budget))}`);
    if (f.km) righe.push(`- Chilometri massimi: ${Number(f.km).toLocaleString("it-IT")}`);
    if (f.anno) righe.push(`- Immatricolata dal: ${f.anno}`);
    if (f.carburante) righe.push(`- Alimentazione: ${f.carburante}`);
    if (f.cambio) righe.push(`- Cambio: ${f.cambio}`);
    if (f.note && f.note.trim()) righe.push(`- Altro: ${f.note.trim().slice(0, 500)}`);
    if (righe.length === 1) righe.push("(scrivo qui cosa cerco)");
    return righe.join("\n");
  }

  form.addEventListener("input", aggiorna);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const url = linkWhatsApp(messaggio(leggi()));
    if (!url) { box.textContent = "Numero WhatsApp non ancora inserito (data/config.js): il messaggio pronto è questo → " + messaggio(leggi()).replace(/\n/g, " "); return; }
    window.open(url, "_blank", "noopener");
  });

  // Solo link alla mappa, niente mappa incorporata: nessun cookie di Google
  const u = (window.MP_CONFIG || {}).mappa, a = document.getElementById("link-mappa");
  if (u && /^https:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps)/.test(u)) { a.href = u; a.hidden = false; }

  aggiorna();
})();
