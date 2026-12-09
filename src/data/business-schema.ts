// Single business entity for all JSON-LD on the site.
// Office address is Rishon LeZion (matches the Google Business Profile);
// service areas are listed per page via areaServed.
export const BUSINESS_ID = "https://aaasada.com/#business";

export const BUSINESS_NODE = {
  "@type": "FoodEstablishment",
  "@id": BUSINESS_ID,
  "name": "קייטרינג טעם מהודר",
  "url": "https://aaasada.com/",
  "telephone": "052-609-0930",
  "priceRange": "$$",
  "image": "https://aaasada.com/images/real/hero-home-real-event-table.webp",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "ראשון לציון",
    "addressCountry": "IL"
  }
};
