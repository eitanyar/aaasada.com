// Three questions a visitor should ask any caterer before comparing prices.
// It frames low "starting from" offers by what they usually leave out, without
// naming anyone, and answers each question for this menu.
const QUESTIONS = [
  {
    q: "כמה אוכל מגיע לכל אורח?",
    a: "מחיר \"החל מ\" נמוך מתקבל לא פעם ממנה קטנה. שאלו כמה מגשים מגיעים ל-30 איש, ואם זה מספיק גם למי שלוקח פעם שנייה. אצלנו המנות נדיבות, ואם אתם לא בטוחים כמה להזמין, נחשב יחד בטלפון.",
  },
  {
    q: "אילו בשרים כלולים במחיר הבסיס?",
    a: "יש תפריטים שבהם מחיר הבסיס כולל עוף בלבד, ועל בקר משלמים תוספת. אצלנו צלי בקר, רוסטביף וקבב כלולים ב-58 ₪.",
  },
  {
    q: "מכמה מנות בוחרים?",
    a: "אצלנו בוחרים 7 סלטים מתוך 23, 3 תוספות חמות מתוך 13 ו-3 מנות עיקריות מתוך 12.",
  },
];

export default function PriceQuestions() {
  return (
    <section className="section price-questions" aria-labelledby="price-questions-title">
      <div className="container">
        <h2 id="price-questions-title">לפני שמשווים מחירים, שלוש שאלות ששווה לשאול</h2>
        <p className="price-questions-intro">
          מחיר למנה הוא רק חלק מהתמונה. שתי הצעות יכולות להיראות דומות בטלפון ואחרת לגמרי על השולחן.
        </p>
        <div className="price-questions-grid">
          {QUESTIONS.map((item) => (
            <div key={item.q} className="price-question">
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
        <p className="price-questions-close">אחרי שיש תשובות לשלוש השאלות, אפשר להשוות מחיר למחיר.</p>
      </div>
    </section>
  );
}
