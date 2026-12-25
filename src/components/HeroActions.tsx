import HeroCallButton from "./HeroCallButton";
import GoogleRating from "./GoogleRating";

interface HeroActionsProps {
  href: string;
  label: string;
  /** Off on pages where a reviews section with the rating follows the hero. */
  rating?: boolean;
}

// The hero's two actions (build a menu, call) and the Google rating under them.
export default function HeroActions({ href, label, rating = true }: HeroActionsProps) {
  return (
    <>
      <div className="hero-actions">
        <a href={href} className="btn btn-primary">
          <span>{label}</span>
        </a>
        <HeroCallButton />
      </div>
      {rating && <GoogleRating />}
    </>
  );
}
