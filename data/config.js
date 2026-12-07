/* Dati dell'attività. Tutto quello che è "" va chiesto al titolare e inserito qui:
   il sito lo legge da questo file e lo mostra in tutte le pagine.
   NIENTE dati inventati: finché un campo è vuoto, il sito mostra "da inserire". */
window.MP_CONFIG = {
  nome: "MP Auto",
  titolare: "",            // ragione sociale come in visura, es. "MP Auto di ..."
  partitaIva: "",
  indirizzo: "",           // via, numero, CAP, città
  citta: "",               // usata nei titoli: "Auto usate a ..."
  telefono: "",            // es. "+39 0833 000000"
  whatsapp: "",            // solo cifre col prefisso, es. "393331234567"
  email: "",
  orari: [],               // es. ["Lun-Ven 9:00-12:30 / 15:30-19:30", "Sab 9:00-12:30"]
  mappa: "",               // link a Google Maps (solo link, niente mappa incorporata: meno cookie)
  social: { facebook: "", instagram: "", tiktok: "" },

  // true mostra in alto la striscia "Versione di lavoro: dati di esempio". Spenta su richiesta di Mario (2026-12-06), anche se le auto sono ancora di esempio.
  esempio: true
};
