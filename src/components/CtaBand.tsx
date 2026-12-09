import { PhoneIcon, WhatsAppIcon } from "./icons";

const WHATSAPP_URL =
  "https://wa.me/972526090930?text=%D7%A9%D7%9C%D7%95%D7%9D%2C%20%D7%A8%D7%A6%D7%99%D7%AA%D7%99%20%D7%9C%D7%A7%D7%91%D7%9C%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%A2%D7%9C%20%D7%A7%D7%99%D7%99%D7%98%D7%A8%D7%99%D7%A0%D7%92%20%D7%91%D7%A9%D7%A8%D7%99%20%D7%9B%D7%A9%D7%A8%20%D7%9C%D7%9E%D7%94%D7%93%D7%A8%D7%99%D7%9F";

interface CtaBandProps {
  /** One sentence that follows from the section above it. */
  text: string;
  /** Name reported with the click, e.g. "after-gallery". */
  place: string;
}

// A slim call / WhatsApp / callback strip placed between page sections, so a
// visitor who is ready does not have to scroll to the top or the bottom.
export default function CtaBand({ text, place }: CtaBandProps) {
  return (
    <div className="cta-band" data-cta={place}>
      <div className="container cta-band-inner">
        <p>{text}</p>
        <div className="cta-band-actions">
          <a href="tel:052-609-0930" className="btn btn-secondary">
            <PhoneIcon size={16} />
            <span>052-609-0930</span>
          </a>
          <a href={WHATSAPP_URL} className="btn btn-whatsapp">
            <WhatsAppIcon size={16} />
            <span>וואטסאפ</span>
          </a>
          <a href="#contact-section" className="cta-band-link">שנחזור אליכם?</a>
        </div>
      </div>
    </div>
  );
}
