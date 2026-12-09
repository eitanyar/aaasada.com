"use client";

import React, { useState } from "react";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import { track } from "../lib/track";

const EVENT_TYPES = ["שבת חתן", "אזכרה או שבעה", "ברית", "בר מצווה", "חינה", "אירוע אחר"];

// Short callback form shown above the footer on every page. It is the target
// of the "צור קשר" links and the path for visitors who want a call without
// building a menu first.
export default function QuickContact() {
  const [form, setForm] = useState({ name: "", phone: "", eventType: "", guests: "", email_confirm: "" });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");

    const message = [
      "בקשה לשיחה חוזרת מהטופס הקצר:",
      "",
      `שם מלא: ${form.name}`,
      `טלפון: ${form.phone}`,
      `סוג האירוע: ${form.eventType || "לא צוין"}`,
      `מספר אורחים משוער: ${form.guests || "לא צוין"}`,
      `עמוד: ${typeof window !== "undefined" ? window.location.pathname : ""}`,
    ].join("\n");

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          subject: `בקשה לשיחה חוזרת - ${form.name}`,
          message,
          email_confirm: form.email_confirm,
        }),
      });
      const result = await response.json();
      if (response.ok && result.success) {
        setStatus("sent");
        track("generate_lead", { lead_source: "quick_contact", method: "form", event_type: form.eventType || "unknown" });
        return;
      }
      setError(result.message || "השליחה נכשלה. נסו שוב או התקשרו אלינו.");
    } catch {
      setError("אין חיבור לשרת. בדקו את החיבור לאינטרנט ונסו שוב, או התקשרו אלינו.");
    }
    setStatus("idle");
  };

  return (
    <section className="quick-contact" id="contact-section" data-cta="quick-contact">
      <div className="container quick-contact-inner">
        <div className="quick-contact-text">
          <h2>רוצים שנחזור אליכם?</h2>
          <p>
            השאירו שם וטלפון, ונחזור אליכם לתאם תפריט, כמות ומשלוח. מתאים לאירועים של 30 איש ומעלה.
          </p>
          <div className="quick-contact-direct">
            <a href="tel:052-609-0930" className="btn btn-secondary">
              <PhoneIcon size={18} />
              <span>052-609-0930</span>
            </a>
            <a
              href="https://wa.me/972526090930?text=%D7%A9%D7%9C%D7%95%D7%9D%2C%20%D7%A8%D7%A6%D7%99%D7%AA%D7%99%20%D7%9C%D7%A7%D7%91%D7%9C%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%A2%D7%9C%20%D7%A7%D7%99%D7%99%D7%98%D7%A8%D7%99%D7%A0%D7%92%20%D7%91%D7%A9%D7%A8%D7%99%20%D7%9B%D7%A9%D7%A8%20%D7%9C%D7%9E%D7%94%D7%93%D7%A8%D7%99%D7%9F"
              className="btn btn-whatsapp"
            >
              <WhatsAppIcon size={18} />
              <span>וואטסאפ</span>
            </a>
          </div>
        </div>

        {status === "sent" ? (
          <div className="quick-contact-form quick-contact-done" role="status">
            <strong>תודה, {form.name}.</strong>
            <p>קיבלנו את הפרטים ונחזור אליכם בהקדם למספר {form.phone}.</p>
          </div>
        ) : (
          <form className="quick-contact-form" onSubmit={onSubmit}>
            <div style={{ display: "none" }} aria-hidden="true">
              <input type="text" name="email_confirm" value={form.email_confirm} onChange={onChange} tabIndex={-1} autoComplete="off" />
            </div>
            <label>
              <span>שם מלא</span>
              <input type="text" name="name" value={form.name} onChange={onChange} required autoComplete="name" />
            </label>
            <label>
              <span>טלפון</span>
              <input type="tel" name="phone" value={form.phone} onChange={onChange} required autoComplete="tel" inputMode="tel" dir="ltr" />
            </label>
            <label>
              <span>סוג האירוע</span>
              <select name="eventType" value={form.eventType} onChange={onChange}>
                <option value="">בחרו</option>
                {EVENT_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              <span>כמה אורחים בערך?</span>
              <input type="number" name="guests" value={form.guests} onChange={onChange} min={1} inputMode="numeric" placeholder="30 ומעלה" />
            </label>
            <label className="quick-contact-consent">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
              <span>
                אני מסכים/ה ל<a href="/privacy" target="_blank">מדיניות הפרטיות ותנאי השימוש</a> ומאשר/ת יצירת קשר לצורך הצעת מחיר.
              </span>
            </label>
            {error && <p className="quick-contact-error" role="alert">{error}</p>}
            <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
              {status === "sending" ? "שולחים..." : "חזרו אליי"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
