// Single source for verified business data (docs/business-research.md).
export const BUSINESS = {
  name: "Minka Espacios",
  phoneDisplay: "+34 620 300 089",
  phoneHref: "tel:+34620300089",
  whatsapp: "https://wa.me/34620300089",
  addressLines: ["Avinguda de les Corts Valencianes, 115", "46470 Albal · Valencia"],
  mapsUrl:
    "https://www.google.com/maps/place/Minka+Espacios/@39.3960376,-0.4067382,17z/data=!3m1!4b1!4m6!3m5!1s0xd604d31eb5d35ef:0x113ddc2cedb0e483!8m2!3d39.3960376!4d-0.4067382!16s%2Fg%2F11nk0jf9gt",
  instagram: "https://www.instagram.com/minkaespacios/",
  hours: [
    { days: "Lunes a viernes", time: "09:00 – 14:00 · 15:00 – 18:00" },
    { days: "Atención", time: "Con cita previa" },
  ],
};

export const waLink = (text) =>
  text ? `${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}` : BUSINESS.whatsapp;

// BASE_URL follows vite `base` ('./'), so images work at root domain and subpaths alike.
const BASE = import.meta.env.BASE_URL || "/";
export const IMG = (name) => `${BASE}images/minka/${name}`;
