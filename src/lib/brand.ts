/**
 * Central brand constants for Amri's.
 * Update here once; reflected everywhere.
 */
export const BRAND = {
  name: "Amri's",
  founderName: "Amritha",
  // House names — note: "Drupati" has no 'h', "Vasthra" has one 'h'.
  houseDrupati: "Drupati Vasthra",
  houseDrupatiShort: "Drupati Vasthra",
  houseCrochet: "House of Crochet",

  // Contact
  email: "amris.by.amritha@gmail.com",
  phone: "7028333525",
  phoneDisplay: "+91 70283 33525",
  whatsapp: "7028333525",
  whatsappDisplay: "+91 70283 33525",
  instagram: "https://www.instagram.com/drupati_vasthra?igsh=MWw1czlxbjMwNnRsYg==",
  instagramHandle: "@drupati_vasthra",

  // Logo assets (the official brand logos — do NOT redesign)
  logoWordmark: "/logo-amris.svg", // "Amri's" wordmark
  logoMonogram: "/logo-amri-monogram.svg", // ornate "A" monogram
} as const;

// Tel/WhatsApp URI helpers
export const phoneHref = `tel:+91${BRAND.phone}`;
export const whatsappHref = `https://wa.me/91${BRAND.whatsapp}?text=${encodeURIComponent(
  "Hello Amri's, I'd love to begin a conversation about a creation."
)}`;
