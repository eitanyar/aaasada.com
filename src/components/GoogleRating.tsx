import { GOOGLE_RATING } from "../data/business-schema";

// Visible Google rating with a link to the profile, so the figure in the
// structured data is one visitors can see and verify.
export default function GoogleRating() {
  return (
    <a
      className="google-rating"
      href={GOOGLE_RATING.profileUrl}
      target="_blank"
      rel="noopener"
      aria-label={`דירוג ${GOOGLE_RATING.value} מתוך 5 לפי ${GOOGLE_RATING.count} ביקורות בגוגל. לצפייה בביקורות`}
    >
      <span className="google-rating-stars" aria-hidden="true">★★★★★</span>
      <span>
        <strong>{GOOGLE_RATING.value}</strong> מתוך 5 · {GOOGLE_RATING.count} ביקורות בגוגל
      </span>
    </a>
  );
}
