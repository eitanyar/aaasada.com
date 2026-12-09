"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { PhoneIcon } from "./icons";
import styles from "./DeliveryDetails.module.css";

interface LocalDeliveryCardProps {
  cityName?: string;
  isShabbatChatanOverride?: boolean;
  priceText?: string;
  /** Azkarot only: show the two-tier minimum-order message (40 for ₪43, 30 for ₪58). */
  azkarotDual?: boolean;
}

export default function LocalDeliveryCard({
  cityName = "המרכז, השרון והשפלה",
  isShabbatChatanOverride = false,
  priceText = "₪58 בלבד למנה בשרית עשירה",
  azkarotDual = false
}: LocalDeliveryCardProps) {
  // The ?event= param is read after mount (not via useSearchParams) so the
  // card is part of the static HTML instead of a client-only render.
  const pathname = usePathname() || "";
  const [hash, setHash] = useState("");
  const [eventParam, setEventParam] = useState("");

  useEffect(() => {
    setHash(window.location.hash.toLowerCase());
    setEventParam((new URLSearchParams(window.location.search).get("event") || "").toLowerCase());
    const handleHashChange = () => {
      setHash(window.location.hash.toLowerCase());
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const isShabbatChatan =
    isShabbatChatanOverride ||
    hash.includes("shabbat-chatan") ||
    hash.includes("chatan") ||
    eventParam.includes("shabbat-chatan") ||
    eventParam.includes("chatan") ||
    eventParam.includes("שבת-חתן") ||
    eventParam.includes("שבת חתן") ||
    eventParam.includes("חתן");

  const isSpecificEvent = 
    pathname.includes("azkarot") || 
    pathname.includes("brit") || 
    pathname.includes("hina") || 
    pathname.includes("bar-mitzvah");

  return (
    <div
      className="card"
      style={{
        border: "2px solid var(--primary-gold)",
        backgroundColor: "var(--bg-warm-sand)",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        justifyContent: "center",
        maxWidth: "600px",
        margin: "0 auto",
        boxShadow: "var(--shadow-gold)",
        padding: "var(--spacing-md) var(--spacing-lg)",
        textAlign: "right"
      }}
    >
      <h3 style={{ fontFamily: "sans-serif", fontWeight: "700", color: "var(--secondary-green)", margin: 0, textAlign: "center", borderBottom: "2.5px solid var(--primary-gold)", paddingBottom: "10px" }}>
        📋 פרטי הזמנה ואספקת קייטרינג
      </h3>

      {azkarotDual && (
        <div style={{
          backgroundColor: "var(--primary-gold-light)",
          border: "2px solid var(--primary-gold)",
          borderRadius: "var(--border-radius-sm)",
          padding: "12px 14px",
          textAlign: "center"
        }}>
          <div style={{ fontWeight: 900, color: "var(--secondary-green)", fontSize: "1.05rem", marginBottom: "4px" }}>
            מינימום הזמנה
          </div>
          <div style={{ fontWeight: 800, color: "var(--text-dark)", fontSize: "1rem", lineHeight: 1.6 }}>
            תפריט מבצע ₪43 — החל מ-<span style={{ color: "var(--accent-terracotta)" }}>40 מנות</span>
            <br />
            תפריט מורחב ₪58 — החל מ-<span style={{ color: "var(--accent-terracotta)" }}>30 מנות</span>
          </div>
        </div>
      )}

      <ul className={styles.details}>
        <li style={{ borderBottom: "1px dashed var(--border-color)", paddingBottom: "8px" }}>
          <span style={{ color: "var(--text-muted)", fontWeight: "500" }}>כשרות מהודרת:</span>
          <strong style={{ color: "var(--secondary-green)" }}>בד"ץ יורה דעה (הרב שלמה מחפוד)</strong>
        </li>
        <li style={{ borderBottom: "1px dashed var(--border-color)", paddingBottom: "8px" }}>
          <span style={{ color: "var(--text-muted)", fontWeight: "500" }}>מחיר המנה:</span>
          <strong style={{ color: "var(--secondary-green)" }}>{azkarotDual ? "₪43 (מבצע) / ₪58 (מורחב)" : priceText}</strong>
        </li>
        {!azkarotDual && (
          <li style={{ borderBottom: "1px dashed var(--border-color)", paddingBottom: "8px" }}>
            <span style={{ color: "var(--text-muted)", fontWeight: "500" }}>מינימום הזמנה:</span>
            <strong style={{ color: "var(--secondary-green)" }}>30 מנות (אורחים)</strong>
          </li>
        )}
        <li style={{ borderBottom: "1px dashed var(--border-color)", paddingBottom: "8px" }}>
          <span style={{ color: "var(--text-muted)", fontWeight: "500" }}>אזור אספקה:</span>
          <strong style={{ color: "var(--secondary-green)" }}>{cityName} וסביבתה</strong>
        </li>
        <li style={{ paddingBottom: "2px" }}>
          <span style={{ color: "var(--text-muted)", fontWeight: "500" }}>אופן אספקה:</span>
          <strong style={{ color: "var(--accent-terracotta)" }}>
            {isShabbatChatan
              ? "מגיע בקירור מבוקר בשישי בצהריים (לחימום על הפלטה)"
              : isSpecificEvent
                ? "מגיע חם במארזים שומרי חום"
                : "מגיע חם במארזים שומרי חום (או בקירור לשבת חתן)"}
          </strong>
        </li>
      </ul>
      <div style={{ marginTop: "5px" }}>
        <a href="tel:052-609-0930" className="btn btn-secondary" style={{ width: "100%", gap: "8px", justifyContent: "center" }}>
          <PhoneIcon size={18} />
          <span>שיחה לתיאום והזמנה מהירה: 052-609-0930</span>
        </a>
      </div>
    </div>
  );
}
