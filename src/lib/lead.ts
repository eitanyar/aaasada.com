// Shared by the two lead forms (menu order form and callback form).

export const PHONE_DISPLAY = "052-609-0930";
export const PHONE_HREF = "tel:052-609-0930";
export const WHATSAPP_URL =
  "https://wa.me/972526090930?text=" +
  encodeURIComponent("שלום, רציתי לקבל פרטים על קייטרינג בשרי כשר למהדרין");

export const LEAD_MESSAGES = {
  name: "חסר כאן השם שלכם.",
  phone: "חסר כאן מספר טלפון מלא, כדי שנוכל לחזור אליכם.",
  failed: "הפרטים לא נשלחו. אפשר להתקשר אלינו או לכתוב בוואטסאפ.",
};

// Nine digits covers landlines (03-1234567), mobiles, kosher phones and
// international numbers, however they are typed.
export function isPhoneComplete(value: string): boolean {
  return value.replace(/\D/g, "").length >= 9;
}

const EVENT_BY_SEGMENT: Record<string, string> = {
  "shabbat-chatan": "שבת חתן",
  azkarot: "אזכרה או שבעה",
  brit: "ברית",
  "bar-mitzvah": "בר מצווה",
  hina: "חינה",
  passover: "פסח",
  "rosh-hashanah": "ראש השנה",
};

/** Event type for an event page ("/brit"), a city event page ("/city/x/brit") or a holiday page. */
export function eventFromPath(pathname: string | null): string {
  const segment = (pathname || "").split("/").filter(Boolean).pop() || "";
  return EVENT_BY_SEGMENT[segment] || "";
}

/** Event type for a city page opened from an event link ("/city/x?event=brit"). */
export function eventFromParam(param: string): string {
  return EVENT_BY_SEGMENT[param] || "";
}

/** "שבת חתן, 40 אורחים, 12.1.2027 - דנה": what the team needs to see in the inbox. */
export function leadSubject(kind: string, name: string, details: string[]): string {
  const facts = details.filter(Boolean).join(", ");
  return `${kind}${facts ? `: ${facts}` : ""} - ${name}`;
}

export function shortDate(value: string): string {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return iso ? `${Number(iso[3])}.${Number(iso[2])}.${iso[1]}` : value;
}

interface Lead {
  name: string;
  phone: string;
  subject: string;
  message: string;
  email_confirm: string;
}

/** Sends a lead and reports only whether it arrived. Never surfaces server text. */
export async function sendLead(lead: Lead): Promise<boolean> {
  try {
    const response = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, page: window.location.pathname }),
    });
    const result = await response.json();
    return response.ok && result.success === true;
  } catch (err) {
    // `next dev` has no /api/submit, so pretend the lead was sent
    if (process.env.NODE_ENV === "development") {
      console.log("Lead (development only, not sent):", lead);
      return true;
    }
    console.error("Error submitting lead:", err);
    return false;
  }
}
