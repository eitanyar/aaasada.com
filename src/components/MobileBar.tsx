"use client";

import React, { useEffect, useState } from "react";
import { PhoneIcon, WhatsAppIcon } from "./icons";

const WHATSAPP_URL =
  "https://wa.me/972526090930?text=%D7%A9%D7%9C%D7%95%D7%9D%2C%20%D7%A8%D7%A6%D7%99%D7%AA%D7%99%20%D7%9C%D7%A7%D7%91%D7%9C%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%A2%D7%9C%20%D7%A7%D7%99%D7%99%D7%98%D7%A8%D7%99%D7%A0%D7%92%20%D7%91%D7%A9%D7%A8%D7%99%20%D7%9B%D7%A9%D7%A8%20%D7%9C%D7%9E%D7%94%D7%93%D7%A8%D7%99%D7%9F";

// Fixed bar at the bottom of the screen on mobile: call, WhatsApp, and on pages
// with a menu a third action that follows the visitor's progress. Before any
// dish is chosen it leads to the menu; afterwards it shows the running total
// and leads to the order summary.
export default function MobileBar() {
  const [hasMenu, setHasMenu] = useState(false);
  const [away, setAway] = useState(false);
  const [progress, setProgress] = useState({ count: 0, total: 0 });

  useEffect(() => {
    const onProgress = (e: Event) => {
      setHasMenu(true);
      setProgress((e as CustomEvent<{ count: number; total: number }>).detail);
    };
    window.addEventListener("menu-progress", onProgress);
    // The menu may have announced itself before this listener existed
    const frame = requestAnimationFrame(() => {
      if (document.getElementById("menu-builder-app")) setHasMenu(true);
    });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("menu-progress", onProgress);
    };
  }, []);

  // Step aside while a form field is in use, so the bar does not cover the form
  // or pull people away from it.
  useEffect(() => {
    let timer = 0;
    const update = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const el = document.activeElement;
        setAway(!!el?.matches("form input, form select, form textarea"));
      }, 120);
    };
    document.addEventListener("focusin", update);
    document.addEventListener("focusout", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("focusin", update);
      document.removeEventListener("focusout", update);
    };
  }, []);

  const started = progress.count > 0;

  return (
    <div className={`floating-cta${away ? " is-away" : ""}`} data-cta="mobile-bar">
      <a href="tel:052-609-0930" className="btn btn-secondary">
        <PhoneIcon size={16} />
        <span>חייגו</span>
      </a>
      <a href={WHATSAPP_URL} className="btn btn-whatsapp">
        <WhatsAppIcon size={16} />
        <span>וואטסאפ</span>
      </a>
      {hasMenu && (
        <a href={started ? "#order-summary" : "#menu-builder-app"} className="btn btn-primary">
          <span>{started ? `לסיכום ₪${progress.total.toLocaleString()}` : "הרכבת תפריט"}</span>
        </a>
      )}
    </div>
  );
}
