// "How ordering works" in three steps, placed before the menu so a first-time
// visitor knows what the price covers and what happens after they choose.
const STEPS = [
  {
    title: "בוחרים",
    text: "בוחרים 7 סלטים, 3 תוספות חמות ו-3 מנות עיקריות, ומציינים כמה אורחים. המינימום הוא 30 מנות.",
  },
  {
    title: "מתאמים",
    text: "שולחים את הבחירה בטופס או מתקשרים. אנחנו חוזרים אליכם לסגור תאריך, שעה ומחיר משלוח.",
  },
  {
    title: "מקבלים",
    text: "האוכל מגיע במגשים סגורים, מוכן להגשה. לשבת חתן הוא מגיע מקורר ביום שישי, לחימום על הפלטה.",
  },
];

export default function OrderSteps() {
  return (
    <section className="section order-steps" aria-labelledby="order-steps-title">
      <div className="container">
        <h2 id="order-steps-title">מה כלול ב-58 ₪ למנה, ואיך מזמינים</h2>
        <ol className="order-steps-list">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <span className="order-steps-num" aria-hidden="true">{i + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
