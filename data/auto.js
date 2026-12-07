/* Parco auto. ATTENZIONE: queste sono AUTO DI ESEMPIO per provare il sito,
   non sono in vendita. Vanno sostituite con quelle vere prima di pubblicare.

   Campi di ogni auto:
   id           codice unico, finisce nel link della scheda (es. MP-001)
   condizione   "usato" | "km0" | "nuovo"
   marca, modello, versione
   tipologia    "SUV" | "Berlina" | "City car" | "Station wagon" | "Monovolume" | "Coupé" | "Cabrio" | "Commerciale"
   anno         anno di immatricolazione (per il nuovo: anno del modello)
   km           chilometri
   prezzo       euro, numero senza punti
   carburante   "Benzina" | "Diesel" | "Ibrida" | "Elettrica" | "GPL" | "Metano"
   cambio       "Manuale" | "Automatico"
   cv, porte, posti, colore
   stato        "disponibile" | "in arrivo" | "venduta"   (le vendute non compaiono)
   evidenza     true = compare nella home tra i "Veicoli in evidenza"
   foto         elenco di file in img/auto/, la prima è la copertina. Vuoto = segnaposto.
   note         testo libero della scheda
*/
window.MP_AUTO = [
  { id: "MP-001", condizione: "usato", marca: "Fiat", modello: "Panda", versione: "1.0 Hybrid City Life",
    tipologia: "City car", anno: 2022, km: 31500, prezzo: 11900, carburante: "Ibrida", cambio: "Manuale",
    cv: 70, porte: 5, posti: 5, colore: "Bianco", stato: "disponibile", evidenza: true, foto: [],
    note: "Esempio di descrizione: tagliandi, proprietari, optional principali." },
  { id: "MP-002", condizione: "usato", marca: "Volkswagen", modello: "Golf", versione: "2.0 TDI Life",
    tipologia: "Berlina", anno: 2021, km: 68000, prezzo: 18900, carburante: "Diesel", cambio: "Manuale",
    cv: 115, porte: 5, posti: 5, colore: "Grigio", stato: "disponibile", evidenza: true, foto: [], note: "" },
  { id: "MP-003", condizione: "km0", marca: "Peugeot", modello: "2008", versione: "1.2 PureTech Allure",
    tipologia: "SUV", anno: 2025, km: 10, prezzo: 23500, carburante: "Benzina", cambio: "Automatico",
    cv: 130, porte: 5, posti: 5, colore: "Blu", stato: "disponibile", evidenza: true, foto: [], note: "" },
  { id: "MP-004", condizione: "usato", marca: "Jeep", modello: "Compass", versione: "1.3 T4 PHEV Limited",
    tipologia: "SUV", anno: 2021, km: 54000, prezzo: 24900, carburante: "Ibrida", cambio: "Automatico",
    cv: 190, porte: 5, posti: 5, colore: "Nero", stato: "in arrivo", evidenza: true, foto: [], note: "" },
  { id: "MP-005", condizione: "nuovo", marca: "Fiat", modello: "600", versione: "1.2 Hybrid La Prima",
    tipologia: "SUV", anno: 2025, km: 0, prezzo: 27900, carburante: "Ibrida", cambio: "Automatico",
    cv: 100, porte: 5, posti: 5, colore: "Arancio", stato: "disponibile", evidenza: false, foto: [], note: "" },
  { id: "MP-006", condizione: "usato", marca: "Audi", modello: "A4 Avant", versione: "35 TDI S tronic Business",
    tipologia: "Station wagon", anno: 2020, km: 98000, prezzo: 22400, carburante: "Diesel", cambio: "Automatico",
    cv: 163, porte: 5, posti: 5, colore: "Grigio", stato: "disponibile", evidenza: false, foto: [], note: "" },
  { id: "MP-007", condizione: "usato", marca: "Toyota", modello: "Yaris", versione: "1.5 Hybrid Trend",
    tipologia: "City car", anno: 2021, km: 42000, prezzo: 15900, carburante: "Ibrida", cambio: "Automatico",
    cv: 116, porte: 5, posti: 5, colore: "Rosso", stato: "disponibile", evidenza: false, foto: [], note: "" },
  { id: "MP-008", condizione: "usato", marca: "BMW", modello: "Serie 4 Coupé", versione: "420d Msport",
    tipologia: "Coupé", anno: 2019, km: 87000, prezzo: 27500, carburante: "Diesel", cambio: "Automatico",
    cv: 190, porte: 2, posti: 4, colore: "Bianco", stato: "disponibile", evidenza: false, foto: [], note: "" },
  { id: "MP-009", condizione: "km0", marca: "Citroën", modello: "C3", versione: "1.2 PureTech Plus",
    tipologia: "City car", anno: 2025, km: 15, prezzo: 16400, carburante: "Benzina", cambio: "Manuale",
    cv: 100, porte: 5, posti: 5, colore: "Verde", stato: "disponibile", evidenza: false, foto: [], note: "" },
  { id: "MP-010", condizione: "usato", marca: "Ford", modello: "Puma", versione: "1.0 EcoBoost Hybrid ST-Line",
    tipologia: "SUV", anno: 2022, km: 39000, prezzo: 19800, carburante: "Ibrida", cambio: "Manuale",
    cv: 125, porte: 5, posti: 5, colore: "Grigio", stato: "disponibile", evidenza: false, foto: [], note: "" },
  { id: "MP-011", condizione: "usato", marca: "Mercedes-Benz", modello: "Classe B", versione: "180 d Sport",
    tipologia: "Monovolume", anno: 2020, km: 76000, prezzo: 21900, carburante: "Diesel", cambio: "Automatico",
    cv: 116, porte: 5, posti: 5, colore: "Nero", stato: "disponibile", evidenza: false, foto: [], note: "" },
  { id: "MP-012", condizione: "usato", marca: "Mini", modello: "Cabrio", versione: "Cooper 1.5",
    tipologia: "Cabrio", anno: 2019, km: 52000, prezzo: 18500, carburante: "Benzina", cambio: "Manuale",
    cv: 136, porte: 2, posti: 4, colore: "Blu", stato: "disponibile", evidenza: false, foto: [], note: "" },
  { id: "MP-013", condizione: "usato", marca: "Fiat", modello: "Doblò", versione: "1.6 MJT Cargo",
    tipologia: "Commerciale", anno: 2020, km: 110000, prezzo: 12900, carburante: "Diesel", cambio: "Manuale",
    cv: 105, porte: 4, posti: 2, colore: "Bianco", stato: "disponibile", evidenza: false, foto: [], note: "" },
  { id: "MP-014", condizione: "usato", marca: "Alfa Romeo", modello: "Giulia", versione: "2.2 Turbodiesel Super",
    tipologia: "Berlina", anno: 2019, km: 93000, prezzo: 21500, carburante: "Diesel", cambio: "Automatico",
    cv: 160, porte: 4, posti: 5, colore: "Rosso", stato: "in arrivo", evidenza: false, foto: [], note: "" },
  { id: "MP-015", condizione: "nuovo", marca: "Peugeot", modello: "208", versione: "1.2 Hybrid Active",
    tipologia: "City car", anno: 2025, km: 0, prezzo: 21900, carburante: "Ibrida", cambio: "Automatico",
    cv: 100, porte: 5, posti: 5, colore: "Giallo", stato: "disponibile", evidenza: false, foto: [], note: "" },
  { id: "MP-016", condizione: "km0", marca: "Jeep", modello: "Avenger", versione: "1.2 Turbo Longitude",
    tipologia: "SUV", anno: 2025, km: 20, prezzo: 22900, carburante: "Benzina", cambio: "Manuale",
    cv: 100, porte: 5, posti: 5, colore: "Grigio", stato: "disponibile", evidenza: false, foto: [], note: "" }
];
