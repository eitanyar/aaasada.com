"use client";

import React, { useState } from "react";

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  category: string;
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    src: "/images/real/gallery-grilled-chicken-kebab.webp",
    alt: "פרגיות וקבב צלויים על קרש הגשה עם עשבי תיבול - צילום מאירוע של טעם מהודר",
    title: "עוף וקבב צלויים",
    category: "mains"
  },
  {
    src: "/images/real/gallery-stuffed-vegetables-tray.webp",
    alt: "ממולאים ביתיים חמים בתבנית הגשה - צילום מאירוע של טעם מהודר",
    title: "ממולאים ביתיים בתבנית חמה",
    category: "mains"
  },
  {
    src: "/images/real/gallery-sliced-grilled-meat.webp",
    alt: "בשר צלוי פרוס עם בצל ירוק על קרש עץ - צילום מאירוע של טעם מהודר",
    title: "בשר צלוי פרוס בהגשה חגיגית",
    category: "mains"
  },
  {
    src: "/images/real/gallery-crispy-starter-tahini.webp",
    alt: "מנת ביניים פריכה עם טחינה ושומשום במגש הגשה - צילום מאירוע של טעם מהודר",
    title: "מנת ביניים פריכה עם טחינה",
    category: "mains"
  },
  {
    src: "/images/real/gallery-falafel-hummus-platter.webp",
    alt: "מגש חומוס עם כדורי פלאפל, גרגירי חומוס ופטרוזיליה - צילום מאירוע של טעם מהודר",
    title: "מגש חומוס ופלאפל",
    category: "salads"
  },
  {
    src: "/images/real/gallery-salads-olives-table.webp",
    alt: "סלט זיתים, טבולה וסלטים ביתיים על שולחן אירוע - צילום מאירוע של טעם מהודר",
    title: "סלטים ביתיים על השולחן",
    category: "salads"
  },
  {
    src: "/images/real/gallery-roasted-vegetables-pots.webp",
    alt: "ירקות קלויים בסירי הגשה מנירוסטה - צילום מאירוע של טעם מהודר",
    title: "ירקות קלויים בסירי הגשה",
    category: "salads"
  },
  {
    src: "/images/real/gallery-mushroom-vegetable-salad.webp",
    alt: "סלט פטריות וירקות מוקפצים בקערת הגשה - צילום מאירוע של טעם מהודר",
    title: "סלט פטריות וירקות",
    category: "salads"
  },
  {
    src: "/images/real/gallery-table-rolls-salads.webp",
    alt: "שולחן ערוך עם לחמניות, סלטים ומטבלים - צילום מאירוע של טעם מהודר",
    title: "לחמניות, סלטים ומטבלים",
    category: "tables"
  },
  {
    src: "/images/real/gallery-table-hummus-starters.webp",
    alt: "שולחן אירוע עם חומוס, סיגרים, צ'יפס וסלטים - צילום מאירוע של טעם מהודר",
    title: "חומוס, סיגרים וסלטים",
    category: "tables"
  },
  {
    src: "/images/real/gallery-table-brit-blue.webp",
    alt: "שולחן ערוך לברית עם בלונים תכלת, ירקות קלויים וסלטים - צילום מאירוע של טעם מהודר",
    title: "שולחן ערוך לברית",
    category: "tables"
  },
  {
    src: "/images/real/gallery-event-table-pink.webp",
    alt: "שולחן אירוע עגול עם מפיות ורודות, פרחים וסלטים - צילום מאירוע של טעם מהודר",
    title: "שולחן חגיגי לאירוע משפחתי",
    category: "tables"
  }
];

export default function ImageGallery() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const filteredImages = activeTab === "all" 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === activeTab);

  const tabs = [
    { id: "all", label: "הכל" },
    { id: "mains", label: "עיקריות וביניים" },
    { id: "salads", label: "סלטים ומטבלים" },
    { id: "tables", label: "על השולחן אצלכם" }
  ];

  return (
    <div style={{ marginTop: "40px" }}>
      {/* Category Tabs */}
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        gap: "10px", 
        marginBottom: "30px",
        flexWrap: "wrap"
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: "10px 24px",
              borderRadius: "50px",
              border: "1.5px solid var(--primary-gold)",
              backgroundColor: activeTab === tab.id ? "var(--secondary-green)" : "#ffffff",
              color: activeTab === tab.id ? "#ffffff" : "var(--secondary-green)",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all var(--transition-fast)",
              fontFamily: "inherit"
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Images Grid / Mobile Carousel */}
      <div className="gallery-grid">
        {filteredImages.map((img, idx) => (
          <div 
            key={`${img.category}-${idx}`} 
            className="card gallery-item" 
            style={{
              padding: 0,
              overflow: "hidden",
              border: "1px solid var(--border-color)",
              borderRadius: "var(--border-radius-md)",
              backgroundColor: "#ffffff",
              display: "flex",
              flexDirection: "column"
            }}
          >
            <div style={{ 
              position: "relative", 
              width: "100%", 
              height: "200px", 
              overflow: "hidden",
              backgroundColor: "#f1f5f9"
            }}>
              {/* Using standard img tags since Next.js image requires configuring domains for static export */}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transition: "transform var(--transition-normal)"
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
              />
            </div>
            <div style={{ padding: "15px", textAlign: "center" }}>
              <h3 style={{ 
                margin: 0, 
                fontSize: "1.1rem", 
                color: "var(--secondary-green)",
                fontFamily: "var(--font-frank-ruhl)",
                fontWeight: "bold"
              }}>
                {img.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
