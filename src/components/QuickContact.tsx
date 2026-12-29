"use client";

import React, { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import ContactButtons from "./ContactButtons";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import { LEAD_MESSAGES, eventFromParam, eventFromPath, isPhoneComplete, leadSubject, sendLead } from "../lib/lead";
import { track } from "../lib/track";
import { useEventParam } from "../lib/useEventParam";

const EVENT_TYPES = ["שבת חתן", "אזכרה או שבעה", "ברית", "בר מצווה", "חינה", "אירוע אחר"];

// Short callback form shown above the footer on every page. It is the target
// of the "צור קשר" links and the path for visitors who want a call without
// building a menu first.
export default function QuickContact() {
  const pathname = usePathname();
  const eventParam = useEventParam();
  const pageEvent = eventFromPath(pathname) || eventFromParam(eventParam);
  // eventType is null until the visitor changes the page's own event
  const [form, setForm] = useState({ name: "", phone: "", eventType: null as string | null, guests: "", email_confirm: "" });
  const eventType = form.eventType ?? pageEvent;
  // Holiday pages add their own holiday to the list
  const eventTypes = !pageEvent || EVENT_TYPES.includes(pageEvent) ? EVENT_TYPES : [pageEvent, ...EVENT_TYPES];
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [failed, setFailed] = useState(false);
  const [invalid, setInvalid] = useState<"name" | "phone" | null>(null);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (e.target.name === invalid) setInvalid(null);
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const report = (field: "name" | "phone") => {
    setInvalid(field);
    setFailed(false);
    formRef.current?.querySelector<HTMLInputElement>(`[name="${field}"]`)?.focus();
  };

  // Checked on the button's click (Enter in a field also clicks it), before the
  // browser fires "submit", so lead trackers never count an incomplete form.
  const onSubmitClick = (e: React.MouseEvent) => {
    const missing = !form.name.trim() ? "name" : !isPhoneComplete(form.phone) ? "phone" : null;
    if (!missing) return;
    e.preventDefault();
    report(missing);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setFailed(false);

    const sent = await sendLead({
      name: form.name,
      phone: form.phone,
      subject: leadSubject("בקשה לשיחה חוזרת", form.name, [
        eventType,
        form.guests && `${form.guests} אורחים`,
      ]),
      message: [
        "בקשה לשיחה חוזרת מהטופס הקצר:",
        "",
        `שם מלא: ${form.name}`,
        `טלפון: ${form.phone}`,
        `סוג האירוע: ${eventType || "לא צוין"}`,
        `מספר אורחים משוער: ${form.guests || "לא צוין"}`,
      ].join("\n"),
      email_confirm: form.email_confirm,
    });

    if (sent) {
      setStatus("sent");
      track("generate_lead", { lead_source: "quick_contact", method: "form", event_type: eventType || "unknown" });
      return;
    }
    setFailed(true);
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
            <p>מעדיפים לדבר עכשיו? הנה הטלפון והוואטסאפ שלנו.</p>
            <ContactButtons place="callback-sent" />
            <a href={document.getElementById("menu-builder-app") ? "#menu-builder-app" : "/#menu-section"} className="quick-contact-menu-link">
              בינתיים אפשר להרכיב תפריט
            </a>
          </div>
        ) : (
          <form className="quick-contact-form" ref={formRef} onSubmit={onSubmit}>
            <div style={{ display: "none" }} aria-hidden="true">
              <input type="text" name="email_confirm" value={form.email_confirm} onChange={onChange} tabIndex={-1} autoComplete="off" />
            </div>
            <label>
              <span>שם מלא</span>
              <input type="text" name="name" value={form.name} onChange={onChange} required autoComplete="name" aria-invalid={invalid === "name"} aria-describedby={invalid === "name" ? "quick-contact-error" : undefined} />
            </label>
            <label>
              <span>טלפון</span>
              <input type="tel" name="phone" value={form.phone} onChange={onChange} required autoComplete="tel" inputMode="tel" dir="ltr" aria-invalid={invalid === "phone"} aria-describedby={invalid === "phone" ? "quick-contact-error" : undefined} />
            </label>
            <label>
              <span>סוג האירוע</span>
              <select name="eventType" value={eventType} onChange={onChange}>
                <option value="">בחרו</option>
                {eventTypes.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              <span>כמה אורחים בערך?</span>
              <input type="number" name="guests" value={form.guests} onChange={onChange} min={1} inputMode="numeric" placeholder="30 ומעלה" />
            </label>
            {(invalid || failed) && (
              <p className="quick-contact-error" id="quick-contact-error" role="alert">
                {invalid ? LEAD_MESSAGES[invalid] : LEAD_MESSAGES.failed}
              </p>
            )}
            <button type="submit" className="btn btn-primary" disabled={status === "sending"} onClick={onSubmitClick}>
              {status === "sending" ? "שולחים..." : "חזרו אליי"}
            </button>
            {failed && <ContactButtons place="callback-failed" />}
            <p className="quick-contact-consent">
              בשליחת הטופס אתם מאשרים את <a href="/privacy" target="_blank">מדיניות הפרטיות</a>.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
