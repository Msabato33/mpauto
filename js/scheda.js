/* Scheda della singola auto: scheda.html?id=MP-001 */
(function () {
  "use strict";
  const { AUTO, CFG, esc, euro, km, nomeAuto, CONDIZIONE, foto, card, linkWhatsApp } = window.MP;
  const id = new URLSearchParams(location.search).get("id");
  const a = AUTO.find(x => x.id === id);
  const box = document.getElementById("scheda");

  if (!a) {
    document.getElementById("briciola").textContent = "Auto non trovata";
    box.innerHTML = `<div class="vuoto" style="margin:2rem 0 4rem"><h1>Questa auto non c'è più</h1><p>Forse è già stata venduta. Guarda le altre disponibili.</p><a class="btn btn-blu" href="auto.html">Tutte le auto</a></div>`;
    return;
  }

  const titolo = `${nomeAuto(a)} ${a.versione}`;
  document.title = `${titolo} | ${CONDIZIONE[a.condizione]} | MP Auto`;
  document.getElementById("briciola").textContent = nomeAuto(a);
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = `${titolo}, ${a.anno}, ${km(a.km)}, ${a.carburante}, ${euro(a.prezzo)}. ${CONDIZIONE[a.condizione]} da MP Auto.`;

  const msg = `Ciao MP Auto, mi interessa la ${titolo} (${a.anno}, ${km(a.km)}, ${euro(a.prezzo)}), rif. ${a.id}. È ancora disponibile?`;
  const wa = linkWhatsApp(msg);
  const tel = CFG.telefono ? `tel:${CFG.telefono.replace(/\s/g, "")}` : null;

  const righe = [
    ["Condizione", CONDIZIONE[a.condizione]], ["Immatricolazione", a.anno], ["Chilometri", km(a.km)],
    ["Alimentazione", a.carburante], ["Cambio", a.cambio], ["Potenza", a.cv ? `${a.cv} CV` : ""],
    ["Tipologia", a.tipologia], ["Porte", a.porte], ["Posti", a.posti], ["Colore", a.colore]
  ].filter(r => r[1] !== "" && r[1] != null);

  const fotoList = a.foto || [];
  box.innerHTML = `<div class="scheda">
    <div>
      <div class="galleria-principale" id="foto-grande">${foto(a, "foto-img")}</div>
      ${fotoList.length > 1 ? `<div class="miniature">${fotoList.map((f, i) =>
        `<button type="button" data-i="${i}" aria-label="Foto ${i + 1}" ${i === 0 ? 'aria-current="true"' : ""}><img src="img/auto/${esc(f)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
      <h2 style="margin-top:2rem">Caratteristiche</h2>
      <ul class="caratteristiche">${righe.map(r => `<li><span>${esc(r[0])}</span><strong>${esc(r[1])}</strong></li>`).join("")}</ul>
      ${a.note ? `<h2>Descrizione</h2><p>${esc(a.note)}</p>` : ""}
    </div>
    <aside class="riquadro-prezzo vetro">
      ${a.stato === "in arrivo" ? '<p class="etichetta etichetta-km0" style="display:inline-block;margin:0 0 .6rem">In arrivo</p>' : ""}
      <h1>${esc(nomeAuto(a))}</h1>
      <p class="versione">${esc(a.versione)}</p>
      <ul class="dati"><li>${esc(a.anno)}</li><li>${esc(km(a.km))}</li><li>${esc(a.carburante)}</li><li>${esc(a.cambio)}</li></ul>
      <p class="prezzo">${esc(euro(a.prezzo))}</p>
      <a class="btn btn-wa" ${wa ? `href="${esc(wa)}" target="_blank" rel="noopener"` : 'href="#" title="Numero WhatsApp da inserire in data/config.js"'}>Chiedi su WhatsApp</a>
      <a class="btn btn-chiaro" ${tel ? `href="${esc(tel)}"` : 'href="#" title="Telefono da inserire in data/config.js"'}>Chiama</a>
      <p class="rif">Riferimento ${esc(a.id)}</p>
    </aside>
  </div>`;

  box.querySelectorAll('a[href="#"]').forEach(l => l.addEventListener("click", e => e.preventDefault()));
  box.querySelectorAll(".miniature button").forEach(b => b.addEventListener("click", () => {
    const f = fotoList[Number(b.dataset.i)];
    box.querySelector("#foto-grande img").src = `img/auto/${f}`;
    box.querySelectorAll(".miniature button").forEach(x => x.removeAttribute("aria-current"));
    b.setAttribute("aria-current", "true");
  }));

  const simili = AUTO.filter(x => x.id !== a.id && (x.tipologia === a.tipologia || x.marca === a.marca)).slice(0, 4);
  if (simili.length) {
    document.getElementById("simili").innerHTML = simili.map(card).join("");
    document.getElementById("simili-sezione").hidden = false;
  }
})();
