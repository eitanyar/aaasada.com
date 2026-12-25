// Photo row right under the hero: the visitor picks the event and lands on the
// page written for it. Photos are from customer events.
const EVENTS = [
  { slug: "shabbat-chatan", label: "שבת חתן" },
  { slug: "azkarot", label: "אזכרות" },
  { slug: "brit", label: "ברית מילה" },
  { slug: "bar-mitzvah", label: "בר מצווה" },
  { slug: "hina", label: "חינה" },
];

interface EventPickerProps {
  /** City slug, for cities that have their own event pages. */
  citySlug?: string;
}

export default function EventPicker({ citySlug }: EventPickerProps) {
  return (
    <nav className="event-picker" aria-labelledby="event-picker-title">
      <div className="container">
        <p id="event-picker-title" className="event-picker-title">לאיזה אירוע אתם מזמינים?</p>
        <ul className="event-picker-list">
          {EVENTS.map((event) => (
            <li key={event.slug}>
              <a href={citySlug ? `/city/${citySlug}/${event.slug}` : `/${event.slug}`} className="event-tile">
                <img src={`/images/events/${event.slug}.webp`} alt="" width={480} height={360} decoding="async" />
                <span>{event.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
