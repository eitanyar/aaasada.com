import { PhoneIcon, WhatsAppIcon } from "./icons";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_URL } from "../lib/lead";

// Phone and WhatsApp buttons for the moments when a visitor needs another way
// to reach us: after sending, after a failed send, and on the 404 page.
export default function ContactButtons({ place }: { place: string }) {
  return (
    <div className="contact-buttons" data-cta={place}>
      <a href={PHONE_HREF} className="btn btn-secondary">
        <PhoneIcon size={18} />
        <span>{PHONE_DISPLAY}</span>
      </a>
      <a href={WHATSAPP_URL} className="btn btn-whatsapp">
        <WhatsAppIcon size={18} />
        <span>וואטסאפ</span>
      </a>
    </div>
  );
}
