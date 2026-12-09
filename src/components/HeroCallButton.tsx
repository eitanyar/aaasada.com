import { PhoneIcon } from "./icons";

// Secondary hero action: a direct call. The reviews and video sit right
// below the hero, so a jump link to them added nothing.
export default function HeroCallButton() {
  return (
    <a href="tel:052-609-0930" className="btn btn-outline hero-call-btn">
      <PhoneIcon size={18} />
      <span>התקשרו: 052-609-0930</span>
    </a>
  );
}
