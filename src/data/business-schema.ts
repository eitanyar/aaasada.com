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

// Google Business Profile rating, as shown on the profile. Update both numbers
// together whenever the profile changes; the visible badge and the structured
// data read from here so they can never disagree.
export const GOOGLE_RATING = {
  value: "4.8",
  count: "62",
  profileUrl: "https://share.google/SjMNLUVt26uVYd74b",
  checkedOn: "2026-12-09",
};
