const HEADERS = {
  "Content-Type": "application/json;charset=UTF-8",
  "Access-Control-Allow-Origin": "*",
};

const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: HEADERS });

// Visitors see their own wording for a failed send. The real reason goes to the log.
const failed = (status) => reply(status, { success: false, message: "הפרטים לא נשלחו" });

const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const oneLine = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);

// 0521234567, 052-123-4567 and +972 52 1234567 all become 972521234567
const internationalPhone = (phone) => {
  const digits = String(phone).replace(/\D/g, "").replace(/^00/, "");
  return digits.startsWith("0") ? `972${digits.slice(1)}` : digits.replace(/^9720/, "972");
};

const emailHtml = ({ name, phone, message, page }) => {
  const international = internationalPhone(phone);
  // Israeli landlines have no WhatsApp; Israeli mobiles are 9725XXXXXXXX
  const hasWhatsApp = !international.startsWith("972") || /^9725\d{8}$/.test(international);
  const button = (href, label, color) =>
    `<a href="${href}" style="display: inline-block; margin: 0 0 8px 8px; padding: 12px 22px; background-color: ${color}; color: #ffffff; font-size: 1.05rem; font-weight: bold; text-decoration: none; border-radius: 6px;">${label}</a>`;
  const path = typeof page === "string" && /^\/(?!\/)/.test(page) ? page.slice(0, 200) : "";

  return `
    <div style="direction: rtl; text-align: right; font-family: sans-serif; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
      <h2 style="color: #244d20; border-bottom: 2px solid #d4af37; padding-bottom: 8px;">ליד חדש מקייטרינג טעם מהודר</h2>
      <p style="font-size: 1.1rem;"><strong>👤 שם מלא:</strong> ${escapeHtml(name)}</p>
      <p style="font-size: 1.1rem;"><strong>📞 טלפון:</strong> <span dir="ltr">${escapeHtml(phone)}</span></p>
      <p style="margin: 16px 0 8px;">
        ${button(`tel:+${international}`, "התקשרו ללקוח", "#3e4e22")}
        ${hasWhatsApp ? button(`https://wa.me/${international}`, "וואטסאפ ללקוח", "#15803d") : ""}
      </p>
      ${path ? `<p>נשלח מהעמוד: <a href="https://aaasada.com${escapeHtml(encodeURI(path))}" dir="ltr">${escapeHtml(path)}</a></p>` : ""}
      <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
      <h3 style="color: #244d20;">🍽️ פרטי הפנייה:</h3>
      <pre style="background-color: #f9f9f9; padding: 15px; border-radius: 4px; white-space: pre-wrap; font-family: sans-serif; font-size: 1rem; direction: rtl;">${escapeHtml(message)}</pre>
    </div>`;
};

export async function onRequestPost(context) {
  try {
    const data = await context.request.json();
    const { name, phone, subject, message, email_confirm } = data;

    // Honeypot spam bot check
    if (email_confirm) {
      console.warn("Spam bot submission blocked on backend.");
      return reply(200, { success: true, message: "הפנייה נשלחה בהצלחה" });
    }

    if (!name || !phone || !message) {
      return reply(400, { success: false, message: "נא למלא את כל שדות החובה (שם וטלפון)" });
    }

    const resendApiKey = context.env.RESEND_API_KEY;
    const toEmail = context.env.TO_EMAIL || "eliinga1206@gmail.com";
    const fromEmail = context.env.FROM_EMAIL || "onboarding@resend.dev";

    if (!resendApiKey) {
      console.error("Lead not sent: RESEND_API_KEY is missing.");
      return failed(500);
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: oneLine(subject, 200) || `ליד חדש מקייטרינג טעם מהודר - ${oneLine(name, 100)}`,
        html: emailHtml(data),
      }),
      // A slow email service must not leave the visitor waiting on "sending"
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      console.error("Lead not sent: Resend answered", response.status, await response.text());
      return failed(502);
    }
    const result = await response.json();
    return reply(200, { success: true, id: result.id });
  } catch (error) {
    console.error("Lead not sent:", error);
    return failed(500);
  }
}

// Support preflight requests for CORS if called from other domains
export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
