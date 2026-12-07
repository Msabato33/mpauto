/* Funzioni usate da tutte le pagine. Nessuna libreria esterna. */
(function () {
  "use strict";
  const CFG = window.MP_CONFIG || {};
  const AUTO = (window.MP_AUTO || []).filter(a => a.stato !== "venduta");

  // Ogni testo che arriva dai dati passa da qui prima di finire nell'HTML.
  function esc(v) {
    return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  const fmtEuro = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const fmtNum = new Intl.NumberFormat("it-IT");
  const euro = n => fmtEuro.format(n);
  const km = n => fmtNum.format(n) + " km";
  const nomeAuto = a => `${a.marca} ${a.modello}`;
  const CONDIZIONE = { usato: "Usato", km0: "Km 0", nuovo: "Nuovo" };

  // Sagome delle tipologie (disegnate a mano, 64x28)
  const SAGOME = {
    "SUV": ["M4 21V13l4-2 5-6h33l6 6 6 1q2 1 2 3v6Z", [15, 49]],
    "Berlina": ["M3 21v-6q0-2 5-3l9-1 7-6h16l7 6 10 1q4 1 4 4v5Z", [14, 50]],
    "City car": ["M8 21v-7q0-2 4-3l6-6h22q4 0 7 4l5 3q4 1 4 4v5Z", [17, 46]],
    "Station wagon": ["M3 21v-6q0-2 5-3l8-1 6-6h34l4 6q1 2 1 4v6Z", [14, 50]],
    "Monovolume": ["M5 21v-8L20 4h32q4 0 5 4l2 5q1 1 1 3v5Z", [16, 49]],
    "Coupé": ["M3 21v-5q0-2 5-3l12-1 10-5h10l12 5 6 1q3 1 3 4v4Z", [14, 50]],
    "Cabrio": ["M3 21v-5q0-2 5-3h14l4-3 4 3h28q3 1 3 4v4Z", [14, 50]],
    "Commerciale": ["M3 21V6q0-2 3-2h38l10 6 6 2v9Z", [14, 50]]
  };
  function sagoma(tipo, cls) {
    const s = SAGOME[tipo] || SAGOME["Berlina"];
    return `<svg class="${cls || "sagoma"}" viewBox="0 0 64 28" aria-hidden="true" focusable="false">` +
      `<path d="${s[0]}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      s[1].map(x => `<circle cx="${x}" cy="21" r="4.5" fill="currentColor"/><circle cx="${x}" cy="21" r="1.6" class="mozzo"/>`).join("") +
      `</svg>`;
  }

  function foto(a, cls) {
    if (a.foto && a.foto.length) {
      return `<img class="${cls}" src="img/auto/${esc(a.foto[0])}" alt="${esc(nomeAuto(a) + " " + a.versione)}" loading="lazy" width="800" height="600">`;
    }
    return `<div class="${cls} foto-vuota">${sagoma(a.tipologia, "sagoma sagoma-grande")}<span>Foto in arrivo</span></div>`;
  }

  function card(a) {
    const url = `scheda.html?id=${encodeURIComponent(a.id)}`;
    return `<article class="card-auto">
      <a class="card-link" href="${url}" aria-label="${esc(nomeAuto(a) + " " + a.versione + ", " + euro(a.prezzo))}"></a>
      <div class="card-foto">
        ${foto(a, "card-img")}
        <div class="etichette">
          <span class="etichetta etichetta-${esc(a.condizione)}">${esc(CONDIZIONE[a.condizione] || a.condizione)}</span>
          ${a.carburante === "Elettrica" || a.carburante === "Ibrida" ? `<span class="etichetta etichetta-verde">${esc(a.carburante)}</span>` : ""}
          ${a.stato === "in arrivo" ? '<span class="etichetta etichetta-arrivo">In arrivo</span>' : ""}
        </div>
      </div>
      <div class="card-testo">
        <h3>${esc(nomeAuto(a))}</h3>
        <p class="versione">${esc(a.versione)}</p>
        <ul class="dati">
          <li>${esc(a.anno)}</li><li>${esc(km(a.km))}</li><li>${esc(a.carburante)}</li><li>${esc(a.cambio)}</li>
        </ul>
        <div class="card-piede">
          <p class="prezzo">${esc(euro(a.prezzo))}</p>
          <span class="dettagli" aria-hidden="true">Dettagli <svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2"/></svg></span>
        </div>
      </div>
    </article>`;
  }

  function linkWhatsApp(testo) {
    if (!CFG.whatsapp) return null;
    return `https://wa.me/${encodeURIComponent(CFG.whatsapp)}?text=${encodeURIComponent(testo)}`;
  }

  // Riempie i punti della pagina marcati con data-cfg="campo"
  function riempiContatti() {
    document.querySelectorAll("[data-cfg]").forEach(el => {
      const k = el.dataset.cfg;
      let v = CFG[k];
      if (Array.isArray(v)) v = v.join(" · ");
      if (!v) { el.textContent = el.dataset.vuoto || "da inserire"; el.classList.add("da-inserire"); return; }
      if (k === "telefono" && el.tagName === "A") el.href = "tel:" + v.replace(/\s/g, "");
      if (k === "email" && el.tagName === "A") el.href = "mailto:" + v;
      el.textContent = v;
    });
    document.querySelectorAll("[data-wa]").forEach(el => {
      const url = linkWhatsApp(el.dataset.wa || `Ciao ${CFG.nome}, vorrei delle informazioni.`);
      if (url) { el.href = url; el.target = "_blank"; el.rel = "noopener"; }
      else { el.href = "#"; el.title = "Numero WhatsApp da inserire in data/config.js"; el.addEventListener("click", e => e.preventDefault()); }
    });
    document.querySelectorAll("[data-social]").forEach(el => {
      const u = (CFG.social || {})[el.dataset.social];
      if (u && /^https:\/\//.test(u)) { el.href = u; el.hidden = false; el.target = "_blank"; el.rel = "noopener"; }
    });
    const anno = document.getElementById("anno");
    if (anno) anno.textContent = new Date().getFullYear();
  }

  function avvisoEsempio() {
    if (!CFG.esempio) return;
    const d = document.createElement("div");
    d.className = "avviso-esempio";
    d.textContent = "Versione di lavoro: auto, prezzi e contatti sono di esempio.";
    document.body.prepend(d);
  }

  function menuMobile() {
    const btn = document.querySelector(".menu-btn");
    const nav = document.getElementById("menu");
    if (!btn || !nav) return;
    const imposta = apri => {
      btn.setAttribute("aria-expanded", String(apri));
      btn.setAttribute("aria-label", apri ? "Chiudi il menu" : "Apri il menu");
      nav.classList.toggle("aperto", apri);
    };
    btn.addEventListener("click", () => imposta(btn.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", e => { if (e.target.closest("a")) imposta(false); });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { imposta(false); btn.focus(); }
    });
  }

  // Scorrendo, la barra in alto si fa piu bassa e piu scura (classe .scorre)
  function testataScorre() {
    const t = document.querySelector(".testata");
    if (!t) return;
    // Sulla home la barra resta nascosta finche si e' sull'apertura e scende quando la si supera
    const apertura = document.querySelector(".apertura");
    const controlla = () => {
      t.classList.toggle("scorre", window.scrollY > 8);
      if (apertura) t.classList.toggle("visibile", window.scrollY > apertura.offsetHeight * 0.55);
    };
    window.addEventListener("scroll", controlla, { passive: true });
    controlla();
  }

  // Comparse: gli elementi con data-entra appaiono quando entrano nello schermo.
  // Tre livelli, perche un testo invisibile e peggio di un'animazione mancata:
  // IntersectionObserver, un controllo di riserva allo scroll, e dopo 2,5 s si mostra tutto.
  function comparse() {
    const els = [...document.querySelectorAll("[data-entra]")];
    const mostra = e => e.classList.add("visto");
    const controlla = () => els.forEach(e => {
      if (!e.classList.contains("visto") && e.getBoundingClientRect().top < innerHeight * 0.92) mostra(e);
    });
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(voci => voci.forEach(v => {
        if (v.isIntersecting) { mostra(v.target); io.unobserve(v.target); }
      }), { rootMargin: "0px 0px -8% 0px" });
      els.forEach(e => io.observe(e));
    }
    let attesa = false;
    addEventListener("scroll", () => { if (!attesa) { attesa = true; requestAnimationFrame(() => { controlla(); attesa = false; }); } }, { passive: true });
    addEventListener("resize", controlla);
    requestAnimationFrame(controlla);
    setTimeout(() => els.forEach(mostra), 2500);
  }

  window.MP = { comparse, CFG, AUTO, esc, euro, km, nomeAuto, CONDIZIONE, sagoma, foto, card, linkWhatsApp, SAGOME };
  document.addEventListener("DOMContentLoaded", () => { avvisoEsempio(); riempiContatti(); menuMobile(); testataScorre(); comparse(); });
})();
