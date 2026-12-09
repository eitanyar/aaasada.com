"use client";

import { useEffect } from "react";
import { track } from "../lib/track";

// One delegated listener reports every phone and WhatsApp tap on the site,
// with the section it came from, so each call to action can be compared.
export default function TrackClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      const method = href.startsWith("tel:") ? "phone" : href.includes("wa.me") ? "whatsapp" : "";
      if (!method) return;
      const place =
        link.closest("[data-cta]")?.getAttribute("data-cta") ||
        (link.closest(".hero-section") ? "hero" : "") ||
        link.closest("section[id]")?.id ||
        (link.closest("footer") ? "footer" : link.closest("header, .mobile-header-bar") ? "header" : "page");
      track("contact_click", { method, cta_location: place, page_path: window.location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
