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

  // Sagome delle tipologie (disegnate a mano, 96x40, muso a destra, terra a y=35).
  // alto: contorno dal paraurti posteriore a quello anteriore passando dal tetto (il fondo con i passaruota
  // lo aggiunge sagoma()); vetri: finestrini; linee: porte, maniglie, fari, barre; ruote: centri delle ruote.
  const SAGOME = {
    "SUV": { ruote: [24, 73], r: 6.6, sotto: 29.5,      // ruote grandi e piu' alto da terra
      alto: "M7 29.5Q5 29.5 5 27V20Q5 17 7 15L9.5 7.5Q10.5 5.5 13 5.5H53Q55.5 5.5 57 7.5L63 15.5L80 17Q88 18 89.5 21.5V27Q89.5 29.5 87 29.5",
      vetri: "M12.3 14.5L13.7 8.5Q14.1 7.5 15.2 7.5H35V14.5ZM37 7.5H53Q54.6 7.5 55.6 8.9L60 14.5H37Z",
      linee: "M14 3.3H50M36 15.5V28.5M28 18h3M48 18h3M83.5 19.5l4.5 1.2M5 17.5h3M5 24.5H89.5" },
    "Berlina": { ruote: [22, 72],
      alto: "M6 31Q4 31 4 28V22Q4 19.5 7 19L16 18L25 11Q27 9.5 30 9.5H48Q51 9.5 53.5 11.5L60 17L81 18.5Q88 19.5 89.5 23V28Q89.5 31 87 31",
      vetri: "M24 16.5L28.5 12Q30 11 31.5 11H40V16.5ZM42 11H48Q50.5 11 52 12.5L56.5 16.5H42Z",
      linee: "M41 17.5V30M33 20h3M50 20h3M84 21l4 1M4.5 21h3" },
    "City car": { ruote: [26, 64],
      alto: "M14 31Q12 31 12 28V18Q12 10 15 8.5Q17 7.5 21 7.5H49Q52 7.5 54 10L60 16.5L72 18.5Q78 19.5 79.5 23V28Q79.5 31 77 31",
      vetri: "M15.5 16V11.5Q15.5 10 17 10H20.5Q22 10 22 11.5V16ZM24 16V10H36V16ZM38 10H48.5Q50.5 10 51.5 11.5L55.5 16H38Z",
      linee: "M37 17V30M30 19h3M47 19h3M74 20.5l3.5 1M12.5 14.5h2.5M12 25.5H79.5" },
    "Station wagon": { ruote: [22, 73],
      alto: "M6 31Q4 31 4 28V20Q4 17.5 6 16L10 12Q11 10.5 13.5 10.5H50Q53 10.5 55 12.5L61 17.5L81 18.5Q88 19.5 89.5 23V28Q89.5 31 87 31",
      vetri: "M9.5 16.5L12 13Q12.7 12.2 14 12.2H22V16.5ZM24 12.2H38V16.5H24ZM40 12.2H50Q52 12.2 53.2 13.5L57 16.5H40Z",
      linee: "M12 8.3H49M39 17V30M31 19.5h3M49 19.5h3M84 21l4 1M4.5 18h3" },
    "Monovolume": { ruote: [22, 70],
      alto: "M6 31Q4 31 4 28V19Q4 15 6 12L8 9Q9.5 7 12 7H42Q45 7 47 9L58 18L78 19.5Q85 20.5 86.5 24V28Q86.5 31 84 31",
      vetri: "M8 15L10.3 10.3Q11 9.3 12.5 9.3H18V15ZM20 9.3H32V15H20ZM34 9.3H42.5Q44.5 9.3 46 10.5L53 15H34Z",
      linee: "M33 16V30M26 18h3M44 18h3M81 21.5l4 1M4.5 17h3" },
    "Coupé": { ruote: [22, 72],
      alto: "M6 31Q4 31 4 28V23Q4 20.5 7 20L14 19Q18 18.5 22 15L29 11Q32 9.5 36 9.5H45Q48 9.5 50.5 11.5L57 17L81 18.5Q88 19.5 89.5 23V28Q89.5 31 87 31",
      vetri: "M24 16.5L30 12.5Q32 11.2 34.5 11.2H38V16.5ZM40 11.2H45Q47.5 11.2 49 12.5L53.5 16.5H40Z",
      linee: "M39 17.5V30M56 18V30M44 20.5h3M84 21l4 1M5 21.5h3" },
    "Cabrio": { ruote: [22, 70],
      alto: "M6 31Q4 31 4 28V23Q4 20.5 7 20L27.5 19L30.5 15.5Q31.5 14.5 33 15L35.5 18H44L50.5 11.5L52 12.2L47.2 18L80 18.8Q87 19.8 88.5 23V28Q88.5 31 86 31",
      vetri: "",
      linee: "M38 19V30M55 19V30M42 21.5h3M41 18l1.8-2.8M82 21.5l4 1M5 21.5h3" },
    "Commerciale": { ruote: [22, 74],
      alto: "M6 31Q4 31 4 28V6Q4 4 6 4H60Q63 4 65 6L73 15L85 18Q91 19.5 91.5 23V28Q91.5 31 89 31",
      vetri: "M62 7H63.5Q64.8 7 65.8 8.5L70.5 15H62Z",
      linee: "M37 6.5V30M59.5 6.5V30M37 9H59.5M53 19h3M64 19h3M86 21l4 1M4.5 22h3M4 25.5H91.5" }
  };
  function sagoma(tipo, cls) {
    const s = SAGOME[tipo] || SAGOME["Berlina"];
    const [r, f] = s.ruote, R = s.r || 5.8, cy = 34.8 - R, sotto = s.sotto || 31;
    // fondo: da davanti a dietro, con l'arco dei passaruota sopra ogni ruota
    const A = R + 1.7, dx = +Math.sqrt(A * A - (sotto - cy) ** 2).toFixed(2);
    const fondo = `H${f + dx}A${A} ${A} 0 1 0 ${f - dx} ${sotto}H${r + dx}A${A} ${A} 0 1 0 ${r - dx} ${sotto}Z`;
    return `<svg class="${cls || "sagoma"}" viewBox="0 0 96 38" aria-hidden="true" focusable="false">` +
      `<g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">` +
      `<path d="${s.alto}${fondo}" stroke-width="1.7"/>` +
      (s.vetri ? `<path d="${s.vetri}" stroke-width="1.2"/>` : "") +
      `<path d="${s.linee}" stroke-width="1.1"/></g>` +
      s.ruote.map(x => `<circle cx="${x}" cy="${cy}" r="${R}" fill="currentColor"/><circle cx="${x}" cy="${cy}" r="${(R * .41).toFixed(1)}" class="mozzo"/>`).join("") +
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

  // Voce attiva della barra in alto, calcolata dall'indirizzo: Usato / Nuovo / Parco auto / Car finder.
  // La richiama anche elenco.js quando i filtri cambiano l'indirizzo.
  function segnaMenu() {
    const pagina = location.pathname.split("/").pop() || "index.html";
    const cond = new URLSearchParams(location.search).get("condizione");
    let attiva = null;
    if (pagina === "auto.html") attiva = cond === "usato" ? "auto.html?condizione=usato" : cond === "nuovo" ? "auto.html?condizione=nuovo" : "auto.html";
    else if (pagina === "scheda.html") attiva = "auto.html";
    else if (pagina === "car-finder.html") attiva = "car-finder.html";
    document.querySelectorAll(".menu a").forEach(a => {
      if (a.getAttribute("href") === attiva) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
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

  window.MP = { comparse, segnaMenu, CFG, AUTO, esc, euro, km, nomeAuto, CONDIZIONE, sagoma, foto, card, linkWhatsApp, SAGOME };
  document.addEventListener("DOMContentLoaded", () => { avvisoEsempio(); riempiContatti(); segnaMenu(); menuMobile(); testataScorre(); comparse(); });
})();
