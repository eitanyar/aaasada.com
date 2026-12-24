"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CheckIcon, GuestsIcon, LocationPinIcon, PhoneIcon, TruckIcon } from "./icons";
import styles from "./LocalDeliveryCard.module.css";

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

  const delivery = isShabbatChatan
    ? "מגיע בקירור מבוקר בשישי בצהריים (לחימום על הפלטה)"
    : isSpecificEvent
      ? "מגיע חם במארזים שומרי חום"
      : "מגיע חם במארזים שומרי חום (או בקירור לשבת חתן)";

  return (
    <div className={styles.facts}>
      <h3 className={styles.title}>פרטי הזמנה ואספקת קייטרינג</h3>

      {azkarotDual && (
        <p className={styles.dual}>
          <strong>מינימום הזמנה</strong>
          <span>תפריט מבצע ₪43 — החל מ-40 מנות</span>
          <span>תפריט מורחב ₪58 — החל מ-30 מנות</span>
        </p>
      )}

      <ul className={styles.list}>
        <li>
          <CheckIcon size={20} />
          <span>כשרות מהודרת:</span>
          <strong>בד"ץ יורה דעה (הרב שלמה מחפוד)</strong>
        </li>
        <li>
          <b className={styles.shekel} aria-hidden="true">₪</b>
          <span>מחיר המנה:</span>
          <strong>{azkarotDual ? "₪43 (מבצע) / ₪58 (מורחב)" : priceText}</strong>
        </li>
        {!azkarotDual && (
          <li>
            <GuestsIcon size={20} />
            <span>מינימום הזמנה:</span>
            <strong>30 מנות (אורחים)</strong>
          </li>
        )}
        <li>
          <LocationPinIcon size={20} />
          <span>אזור אספקה:</span>
          <strong>{cityName} וסביבתה</strong>
        </li>
        <li>
          <TruckIcon size={20} />
          <span>אופן אספקה:</span>
          <strong>{delivery}</strong>
        </li>
      </ul>

      <a href="tel:052-609-0930" className={`btn btn-secondary ${styles.call}`}>
        <PhoneIcon size={18} />
        <span>שיחה לתיאום והזמנה מהירה: <span className="nowrap">052-609-0930</span></span>
      </a>
    </div>
  );
}
