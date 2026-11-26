// Contenuti del sito. Le foto sono segnaposto Unsplash: sostituirle con quelle dei progetti reali.
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop`;

export const images = {
  hero: { src: u("1704040686413-2c607dbd2f06"), alt: "Living con camino in marmo nero e grandi vetrate" },
  atelier: { src: u("1679797850019-3d0d8659a695"), alt: "Artigiano al lavoro su un pezzo di legno" },
  tools: { src: u("1426927308491-6380b6a9936f"), alt: "Attrezzi da falegnameria appesi in laboratorio" },
};

export const services = [
  {
    title: "Architettura d'interni",
    body: "Distribuzione degli spazi, flussi e percorsi, progettazione illuminotecnica. Ogni scelta parte dalle proporzioni della casa, non dalle tendenze.",
    tags: ["Space planning", "Lighting design", "Materiali", "Ristrutturazioni"],
    image: { src: u("1697947656193-a87d460b5fb5"), alt: "Living luminoso con arredi su misura" },
  },
  {
    title: "Design su misura",
    body: "Arredi progettati, non scelti: cucine, boiserie, cabine armadio, librerie, tavoli. Disegnati in studio e realizzati da artigiani italiani.",
    tags: ["Cucine", "Living & notte", "Bagno & wellness", "Cabine armadio", "Boiserie"],
    image: { src: u("1663337048816-2cac387bee81"), alt: "Cucina con isola su misura" },
  },
  {
    title: "Contract & retail",
    body: "Uffici, showroom, boutique e allestimenti fieristici. Spazi che lavorano per il brand e per chi li vive ogni giorno.",
    tags: ["Uffici", "Showroom", "Boutique", "Fiere"],
    image: { src: u("1491926626787-62db157af940"), alt: "Divano grigio davanti a una finestra con tende" },
  },
  {
    title: "Ristrutturazioni chiavi in mano",
    body: "Coordiniamo imprese, artigiani e tempi. Un unico interlocutore dall'idea alla consegna, con il fondatore presente su ogni cantiere.",
    tags: ["Project management", "Direzione lavori", "Spazi esterni"],
    image: { src: u("1598928506311-c55ded91a20c"), alt: "Soggiorno con camino in marmo" },
  },
];

export const projects = [
  {
    title: "Toscana — Appartamento di prestigio",
    sub: "300 mq · legno, ferro grezzo, tessuti",
    chips: ["Residenziale"],
    image: { src: u("1598928506311-c55ded91a20c"), alt: "Soggiorno con camino in marmo" },
  },
  {
    title: "Milano — Brera",
    sub: "Appartamento in centro storico",
    chips: ["Residenziale", "Su misura"],
    image: { src: u("1704040686428-7534b262d0d8"), alt: "Living luminoso con grande vetrata" },
  },
  {
    title: "Gressoney-La-Trinité",
    sub: "Casa in pietra di montagna",
    chips: [],
    image: { src: u("1590251024078-8a6d9f90b02d"), alt: "Divano verde scuro in velluto" },
  },
];

export const materials = ["Noce", "Ferro grezzo", "Travertino", "Velluto", "Ottone", "Rovere", "Lino", "Pietra"];

export const stats = [
  { value: 15, suffix: "+", label: "Anni di progetti" },
  { value: 5, suffix: "", label: "Fasi di metodo" },
  { value: 1, suffix: "", label: "Interlocutore unico" },
  { value: 100, suffix: "%", label: "Progettato su misura" },
];

export const steps = [
  { title: "Ascolto", body: "Capire come vivi, lavori, ricevi. Prima delle forme, le abitudini." },
  { title: "Interpretazione", body: "Trasformiamo desideri e vincoli in un'idea di spazio." },
  { title: "Progettazione", body: "Pianta, luce, materiali e ogni arredo disegnato su misura." },
  { title: "Produzione", body: "Artigiani italiani realizzano ogni pezzo, sotto la nostra guida." },
  { title: "Installazione", body: "Posa e consegna chiavi in mano, senza intermediari." },
];

export const contact = {
  email: "info@unodiuno.com",
  phones: ["+39 339 781 5395", "+39 366 734 9344"],
  address: "Via Pegoraro, 6 — 21013 Gallarate (VA)",
  hours: ["Lun–Sab 9:00–12:30", "Lun–Ven 14:30–18:30"],
  vat: "03493880128",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/unodiuno_studio_interni/" },
    { label: "Facebook", href: "https://it-it.facebook.com/unodiunoatelierdiarredo/" },
    { label: "LinkedIn", href: "https://it.linkedin.com/company/unodiuno" },
  ],
};
