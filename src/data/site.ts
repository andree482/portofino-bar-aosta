// Dati del locale: unica fonte per link, SEO e dati strutturati (schema.org).
// I testi fissi del sito, nelle tre lingue, sono in src/i18n/.
// I campi vuoti ("") segnati TODO vanno completati prima della pubblicazione:
// finché sono vuoti, il sito mostra un segnaposto tra parentesi quadre (es. "[Numero]").
import type { Tradotto } from "../i18n/lingue";

export type OpeningHours = {
  /** Testo mostrato sul sito nelle tre lingue, es. { it: "Lunedì", fr: "Lundi", en: "Monday" }. */
  label: Tradotto;
  /** Giorni in inglese per Google (schema.org): Monday, Tuesday, ... */
  days: string[];
  /** Orario di apertura e chiusura, es. "08:00". Assenti se il locale è chiuso. */
  opens?: string;
  closes?: string;
};

export const site = {
  name: "Portofino",
  fullName: "Portofino Boutique Café",
  // Altri modi in cui la gente scrive o cerca il nome: Google e le AI (ChatGPT, Gemini,
  // Claude...) li collegano tutti a questo locale. Si possono aggiungere altre varianti.
  alternateNames: [
    "Portofino Boutique Caffè",
    "Portofino Boutique Cafe",
    "Portofino Café Aosta",
    "Portofino Aosta",
    "Bar Portofino Aosta",
  ],
  // Dati della società che gestisce il locale (sede legale = indirizzo del locale, sotto)
  // Ragione sociale completa: CHANTILLY SOCIETA' A RESPONSABILITA' LIMITATA SEMPLIFICATA
  legalName: "Chantilly S.r.l.s.",
  vatNumber: "01249930072", // partita IVA, uguale al codice fiscale (obbligatoria nel footer)
  // Slogan del titolo e descrizione per Google, in ogni lingua, sono in src/i18n/ (voce seo).

  // Google Analytics (statistiche delle visite). Parte solo se il visitatore accetta i cookie
  // facoltativi nel banner: vedi src/components/seo/GoogleAnalytics.astro.
  // Per spegnere le statistiche lascia "" (e aggiorna l'informativa in src/data/legal.ts).
  googleAnalyticsId: "G-RHDG5F8D3Z",

  contact: {
    phone: "+39 0165 040405",
    email: "contatti@portofinoboutiquecafe.it",
  },

  address: {
    street: "Via Sant'Anselmo, 6/b",
    city: "Aosta",
    postalCode: "11100",
    region: "Valle d'Aosta",
    country: "IT",
  },

  geo: {
    // Posizione del locale (dalla scheda Google Maps del café)
    latitude: 45.7381209,
    longitude: 7.3238748,
  },

  /** Link alla scheda Google Maps del locale. Se vuoto si usa una ricerca per indirizzo. */
  mapsUrl: "https://maps.app.goo.gl/uvnhjWQe5rUf8Hza6",

  // TODO: verificare con il locale l'orario di chiusura (ora: quello del design)
  openingHours: [
    {
      label: {
        it: "Martedì - Domenica",
        fr: "Mardi - Dimanche",
        en: "Tuesday - Sunday",
      },
      days: [
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
    { label: { it: "Lunedì", fr: "Lundi", en: "Monday" }, days: ["Monday"] },
  ] as OpeningHours[],

  social: {
    // Stesso nome del dominio, tutto attaccato
    instagram: "https://www.instagram.com/portofinoboutiquecafe",
    instagramHandle: "@portofinoboutiquecafe",
    facebook: "",
    tripadvisor: "",
  },

  priceRange: "€",
  servesCuisine: ["Italiana", "Caffetteria", "Aperitivi"],

  /** Immagine per le anteprime social (1200x630), in /public. */
  ogImage: "/og-image.jpg",

  // Foto vere del locale, in public/foto/ (lato lungo 1600px, circa 200-300 KB l'una).
  // Non si vedono nelle pagine: vanno nei dati strutturati e in /llms.txt, così Google, Bing
  // e le AI (ChatGPT...) mostrano le nostre foto e non quelle di altri locali.
  // Per aggiungerne una: copia il file in public/foto/ con un nome chiaro e aggiungi una riga.
  photos: [
    {
      src: "/foto/portofino-boutique-cafe-aosta-ingresso.jpg",
      caption: {
        it: "Ingresso di Portofino Boutique Café in via Sant'Anselmo, Aosta",
        fr: "Entrée du Portofino Boutique Café, via Sant'Anselmo, Aoste",
        en: "Entrance of Portofino Boutique Café on Via Sant'Anselmo, Aosta",
      },
    },
    {
      src: "/foto/portofino-boutique-cafe-aosta-dehors-via-sant-anselmo.jpg",
      caption: {
        it: "Il dehors con ombrelloni in via Sant'Anselmo",
        fr: "La terrasse avec parasols via Sant'Anselmo",
        en: "The outdoor seating with umbrellas on Via Sant'Anselmo",
      },
    },
    {
      src: "/foto/portofino-boutique-cafe-aosta-boutique-e-dehors.jpg",
      caption: {
        it: "La vetrina della boutique di abbigliamento accanto ai tavoli del bar",
        fr: "La vitrine de la boutique de vêtements à côté des tables du bar",
        en: "The clothing boutique window next to the café tables",
      },
    },
    {
      src: "/foto/portofino-boutique-cafe-aosta-vetrina-boutique.jpg",
      caption: {
        it: "Vetrina della boutique di abbigliamento Portofino",
        fr: "Vitrine de la boutique de vêtements Portofino",
        en: "Window of the Portofino clothing boutique",
      },
    },
    {
      src: "/foto/portofino-boutique-cafe-aosta-bancone.jpg",
      caption: {
        it: "Il bancone con brioche e prodotti da forno",
        fr: "Le comptoir avec viennoiseries",
        en: "The counter with pastries",
      },
    },
    {
      src: "/foto/portofino-boutique-cafe-aosta-bar-caffe.jpg",
      caption: {
        it: "Il bar con la macchina del caffè",
        fr: "Le bar avec la machine à café",
        en: "The bar with the espresso machine",
      },
    },
    {
      src: "/foto/portofino-boutique-cafe-aosta-parete-logo.jpg",
      caption: {
        it: "La parete con il logo Portofino Boutique Café",
        fr: "Le mur avec le logo Portofino Boutique Café",
        en: "The wall with the Portofino Boutique Café logo",
      },
    },
    {
      src: "/foto/portofino-boutique-cafe-aosta-sala-parete-vini.jpg",
      caption: {
        it: "Tavolo davanti alla parete dei vini",
        fr: "Table devant le mur à vins",
        en: "Table in front of the wine wall",
      },
    },
    {
      src: "/foto/portofino-boutique-cafe-aosta-angolo-blu.jpg",
      caption: {
        it: "L'angolo con la parete blu e il tavolo rotondo",
        fr: "Le coin avec le mur bleu et la table ronde",
        en: "The corner with the blue wall and round table",
      },
    },
    {
      src: "/foto/portofino-boutique-cafe-aosta-sala.jpg",
      caption: {
        it: "La sala con i tavoli in legno",
        fr: "La salle avec les tables en bois",
        en: "The dining room with wooden tables",
      },
    },
    {
      src: "/foto/portofino-boutique-cafe-aosta-boutique-interno.jpg",
      caption: {
        it: "Calzature esposte nella boutique",
        fr: "Chaussures exposées dans la boutique",
        en: "Shoes on display in the boutique",
      },
    },
  ] as { src: string; caption: Tradotto }[],
};

export type Site = typeof site;

/** Indirizzo su una riga, es. "Via Roma 1, 11100 Aosta". */
export const fullAddress = [
  site.address.street,
  `${site.address.postalCode} ${site.address.city}`,
]
  .filter(Boolean)
  .join(", ");

/** Link "Ottieni indicazioni": la scheda Maps se c'è, altrimenti una ricerca per indirizzo. */
export const directionsUrl =
  site.mapsUrl ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.fullName}, ${fullAddress}`)}`;

/** Link "Prenota un tavolo": chiama il locale se c'è il numero, altrimenti porta ai contatti. */
export const bookingUrl = site.contact.phone
  ? `tel:${site.contact.phone.replace(/\s/g, "")}`
  : "/#contatti";
