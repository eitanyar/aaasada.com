import type { Metadata } from "next";
import ContactButtons from "../components/ContactButtons";

export const metadata: Metadata = {
  title: "הדף הזה כבר לא קיים | טעם מהודר",
};

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container">
        <h1>הדף הזה כבר לא קיים.</h1>
        <p>אפשר לעבור לדף הבית, להרכיב תפריט או להתקשר אלינו.</p>
        <div className="contact-buttons">
          <a href="/#menu-section" className="btn btn-primary">הרכבת תפריט</a>
          <a href="/" className="btn btn-outline">לדף הבית</a>
        </div>
        <ContactButtons place="not-found" />
      </div>
    </section>
  );
}
