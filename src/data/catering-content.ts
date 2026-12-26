export interface Dish {
  id: string;
  name: string;
  description: string;
  isPremium?: boolean;
  premiumPrice?: number;
  pricePerGuest?: boolean;
  image?: string; // optional dish thumbnail (e.g. "/images/dishes/sl1.webp")
}

export interface MenuCategory {
  id: string;
  name: string;
  limit: number; // how many they can choose
  image?: string; // section photo, when the default for this section does not fit the menu
  options: Dish[];
}

export interface CityConfig {
  slug: string;
  name: string;
  deliveryFee: number;
  minGuests: number;
  region: string;
  customHeading: string;
  customIntro: string;
  localTrustHook?: string;
  neighborhoods?: string[];
  synagogues?: string[];
  isFocus?: boolean;
  neighborSlugs?: string[];
}

export const CATERING_MENU: MenuCategory[] = [
  {
    id: "salads",
    name: "סלטים טריים (בחירה של 7 סלטים)",
    limit: 7,
    options: [
      { id: "sl1", name: "חומוס הבית", description: "חומוס יפואי אורגינל עשיר עם שמן זית ופטרוזיליה", image: "/images/dishes/sl1.webp" },
      { id: "sl2", name: "טחינה", description: "טחינה עבודת יד עם לימון, שום ופטרוזיליה טרייה", image: "/images/dishes/sl2.webp" },
      { id: "sl3", name: "מסייר", description: "ירקות מוחמצים בסגנון ביתי אותנטי", image: "/images/dishes/sl3.webp" },
      { id: "sl4", name: "טבולה", description: "סלט בורגול עשיר עם ירק קצוץ, לימון ושמן זית", image: "/images/dishes/sl4.webp" },
      { id: "sl5", name: "הום פרייז", description: "קוביות בטטה אפויות ברוטב צ'ילי מתוק ושומשום קלוי", image: "/images/dishes/sl5.webp" },
      { id: "sl6", name: "סלט ישראלי", description: "מלפפון, עגבניות ובצל קצוצים דק בתיבול קלאסי", image: "/images/dishes/sl6.webp" },
      { id: "sl7", name: "טריקולור פלפלים", description: "רצועות פלפלים בשלושה צבעים עם בצל סגול ותחמיץ", image: "/images/dishes/sl7.webp" },
      { id: "sl8", name: "גזר חי בלימון", description: "סלט גזר פריך ורענן עם מיץ לימון טבעי ושום", image: "/images/dishes/sl8.webp" },
      { id: "sl9", name: "גזר מרוקאי", description: "גזר מבושל בתיבול כמון, פפריקה חריפה וכוסברה", image: "/images/dishes/sl9.webp" },
      { id: "sl10", name: "סלק אדום", description: "סלק מבושל בתיבול ביתי של חומץ, כמון ושום", image: "/images/dishes/sl10.webp" },
      { id: "sl11", name: "מטבוחה מרוקאית", description: "סלט עגבניות ופלפלים חריפים מבושל שעות בבישול ארוך", image: "/images/dishes/sl11.webp" },
      { id: "sl12", name: "חציל מטוגן", description: "פרוסות חציל קלויות ושחומות בטעם של פעם", image: "/images/dishes/sl12.webp" },
      { id: "sl13", name: "חציל מיונז", description: "סלט חציל קלוי במיונז עשיר ושום כתוש", image: "/images/dishes/sl13.webp" },
      { id: "sl14", name: "חציל בטחינה", description: "חציל קלוי על האש בשילוב טחינה ביתית איכותית", image: "/images/dishes/sl14.webp" },
      { id: "sl15", name: "זעלוק חציל", description: "סלט חציל מרוקאי מבושל עם עגבניות, שום ותבלינים", image: "/images/dishes/sl15.webp" },
      { id: "sl16", name: "סלט השוק", description: "לקט ירקות העונה טריים ופריכים בתיבול שמן זית ולימון", image: "/images/dishes/sl16.webp" },
      { id: "sl17", name: "קולסלאו", description: "סלט כרוב וגזר קצוצים ברוטב מיונז וחרדל עדין", image: "/images/dishes/sl17.webp" },
      { id: "sl18", name: "כרוב חמוציות", description: "סלט כרוב לבן פריך עם חמוציות מתוקות ברוטב חמוץ-מתוק", image: "/images/dishes/sl18.webp" },
      { id: "sl19", name: "כרוב אדום במיונז", description: "כרוב אדום קצוץ דק ברוטב מיונז עשיר ולימון", image: "/images/dishes/sl19.webp" },
      { id: "sl20", name: "תפו\"א במיונז", description: "סלט תפוחי אדמה מבושלים עם אפונה, גזר ומלפפון חמוץ במיונז", image: "/images/dishes/sl20.webp" },
      { id: "sl21", name: "פלפל חריף מטוגן", description: "פלפלים חריפים מטוגנים בשמן עמוק ומומלצים לפתיחת התיאבון", image: "/images/dishes/sl21.webp" },
      { id: "sl22", name: "תירס צ'יליאני", description: "סלט גרגירי תירס מתוקים עם פלפלים צבעוניים ורוטב צ'ילי", image: "/images/dishes/sl22.webp" },
      { id: "sl23", name: "נלסון", description: "סלט כרוב צבעוני עם אגוזים וחמוציות בתיבול מיוחד", image: "/images/dishes/sl23.webp" },
    ]
  },
  {
    id: "sides",
    name: "תוספות חמות (בחירה של 3 תוספות)",
    limit: 3,
    options: [
      { id: "s1", name: "אורז לבן / מג'דרה / אורז אדום", description: "מגוון סגנונות של אורז בסמטי חגיגי ואוורירי", image: "/images/dishes/s1.webp" },
      { id: "s2", name: "אורז לנטריה", description: "אורז בסמטי מבושל עם אטריות שחומות בתיבול ביתי", image: "/images/dishes/s2.webp" },
      { id: "s3", name: "תפודים", description: "תפוחי אדמה זעירים אפויים בגריל עם שמן זית ורוזמרין", image: "/images/dishes/s3.webp" },
      { id: "s4", name: "תפו\"א אפוי", description: "פלחי תפוחי אדמה זהובים ופריכים בתיבול פפריקה ועשבי תיבול", image: "/images/dishes/s4.webp" },
      { id: "s5", name: "קוסקוס מרוקאי אוורירי", description: "קוסקוס סולת מסורתי המוכן בעבודת יד", image: "/images/dishes/s5.webp" },
      { id: "s6", name: "מרק ירקות עשיר לקוסקוס", description: "מרק עם דלעת, קישואים, גזר וגרגירי חומוס מבושלים", image: "/images/dishes/s6.webp" },
      { id: "s7", name: "זיתים מבושלים ברוטב", description: "תבשיל זיתים ירוקים ברוטב עגבניות פיקנטי וכמון", image: "/images/dishes/s7.webp" },
      { id: "s8", name: "ארטישוק ופטריות", description: "תבשיל לבבות ארטישוק ופטריות יער בתיבול עדין", image: "/images/dishes/s8.webp" },
      { id: "s9", name: "אפונה וסלרי", description: "אפונה ירוקה עדינה מבושלת עם גבעולי סלרי ריחניים", image: "/images/dishes/s9.webp" },
      { id: "s10", name: "שעועית ברוטב עגבניות", description: "שעועית ירוקה או צהובה מבושלת ברוטב עגבניות ביתי", image: "/images/dishes/s10.webp" },
      { id: "s11", name: "אפונה וגזר", description: "תבשיל אפונה וקוביות גזר בתיבול עדין וטעים", image: "/images/dishes/s11.webp" },
      { id: "s12", name: "ירקות מוקפצים תאילנדי", description: "לקט ירקות העונה מוקפצים בווק עם שומשום ורוטב סויה", image: "/images/dishes/s12.webp" },
      { id: "s13", name: "שעועית מוקפצת בסויה", description: "שעועית ירוקה מוקפצת קלות עם שום, סויה ושומשום קלוי", image: "/images/dishes/s13.webp" },
    ]
  },
  {
    id: "mains",
    name: "מנות עיקריות (בחירה של 3 מנות)",
    limit: 3,
    options: [
      { id: "m1", name: "צלי בקר ברוטב פטריות", description: "פרוסות בקר רכות בבישול ארוך עם רוטב פטריות עשיר", image: "/images/dishes/m1.webp" },
      { id: "m2", name: "רוסטביף", description: "נתח בקר מובחר צלוי בתיבול חרדל, פלפל שחור גרוס ועשבי תיבול", image: "/images/dishes/m2.webp" },
      { id: "m3", name: "סטייק פרגית על האש", description: "נתחי פרגית עסיסיים במרינדת תבלינים ים-תיכונית", image: "/images/dishes/m3.webp" },
      { id: "m4", name: "קבב הבית", description: "קציצות בקר משובחות עם בצל ופטרוזיליה, צלויות על הגריל", image: "/images/dishes/m4.webp" },
      { id: "m5", name: "חזה עוף בגריל", description: "נתחי חזה עוף טריים עשויים על הגריל בתיבול עדין", image: "/images/dishes/m5.webp" },
      { id: "m6", name: "עוף בגריל - כרעיים", description: "כרעי עוף עסיסיים אפויים בתנור עם שום, דבש ורוזמרין", image: "/images/dishes/m6.webp" },
      { id: "m7", name: "שניצל ביתי", description: "חזה עוף טרי בציפוי פירורי לחם מוזהבים ושומשום פריך", image: "/images/dishes/m7.webp" },
      { id: "m8", name: "מוקפץ סיני עם ירקות", description: "נתחי עוף מוקפצים עם ירקות העונה ברוטב אסייתי עשיר", image: "/images/dishes/m8.webp" },
      { id: "m9", name: "קציצות בשר ברוטב", description: "קציצות בקר נימוחות בבישול ביתי עם רוטב עגבניות עשיר", image: "/images/dishes/m9.webp" },
      { id: "m10", name: "פלפל ממולא טבעוני", description: "פלפל אדום ממולא באורז, ירקות ועשבי תיבול ברוטב עגבניות", image: "/images/dishes/m10.webp" },
      { id: "m11", name: "אסאדו ביין", description: "בשר אסאדו שמן ועסיסי בצלייה ארוכה עם יין אדום ודבש", isPremium: true, premiumPrice: 7, pricePerGuest: true, image: "/images/dishes/m11.webp" },
      { id: "m12", name: "צלי בקר מס' 5", description: "נתח בקר מובחר בבישול ביתי איטי עם ירקות שורש", isPremium: true, premiumPrice: 7, pricePerGuest: true, image: "/images/dishes/m12.webp" },
    ]
  },
  {
    id: "intermediates",
    name: "מנות ביניים (+₪15 | אפשר לפצל)",
    limit: 99,
    options: [
      { id: "i1", name: "פילה מושט מרוקאי", description: "פילה דג מושט מבושל ברוטב פיקנטי עשיר עם גזר, שום וכוסברה", isPremium: true, premiumPrice: 15, pricePerGuest: true, image: "/images/dishes/i1.webp" },
      { id: "i2", name: "נסיכת הנילוס בחריימה", description: "נתחי דג נסיכת הנילוס ברוטב חריימה פיקנטי מסורתי", isPremium: true, premiumPrice: 15, pricePerGuest: true, image: "/images/dishes/i2.webp" },
      { id: "i3", name: "טונה מבושל בנוסח מרוקאי", description: "נתחי דג טונה עסיסיים מבושלים ברוטב עגבניות חריף עם פלפלים", isPremium: true, premiumPrice: 15, pricePerGuest: true, image: "/images/dishes/i3.webp" },
      { id: "i4", name: "דג סול מטוגן", description: "פילה דג סול בציפוי פריך וזהוב לצד לימון סחוט", isPremium: true, premiumPrice: 15, pricePerGuest: true, image: "/images/dishes/i4.webp" },
      { id: "i5", name: "מפרום - תפוד ממולא", description: "תפוח אדמה ממולא בבשר בקר טחון ותבלינים בבישול ארוך", isPremium: true, premiumPrice: 15, pricePerGuest: true, image: "/images/dishes/i5.webp" },
      { id: "i6", name: "מוסקה - חציל ממולא", description: "שכבות חציל קלוי ממולא בשר בקר ברוטב עגבניות סמיך", isPremium: true, premiumPrice: 15, pricePerGuest: true, image: "/images/dishes/i6.webp" },
      { id: "i7", name: "רול טלה", description: "מאפה בצק עלים פריך במילוי בשר טלה מובחר ותבלינים", isPremium: true, premiumPrice: 15, pricePerGuest: true, image: "/images/dishes/i7.webp" },
      { id: "i8", name: "רול צ'יקן", description: "טורטייה מגולגלת וממולאת בבשר עוף קצוץ וירקות", isPremium: true, premiumPrice: 15, pricePerGuest: true, image: "/images/dishes/i8.webp" },
      { id: "i9", name: "רול טבעוני", description: "טורטייה מגולגלת עם מילוי ירקות שורש מוקפצים ופטריות", isPremium: true, premiumPrice: 15, pricePerGuest: true, image: "/images/dishes/i9.webp" },
      { id: "i10", name: "בורקס ברוטב פטריות", description: "בורקס תפוחי אדמה פריך מוגש עם רוטב פטריות חם ועשיר", isPremium: true, premiumPrice: 15, pricePerGuest: true, image: "/images/dishes/i10.webp" },
    ]
  },
  {
    id: "premiumIntermediates",
    name: "מנות ביניים פרימיום (+₪25 | אפשר לפצל)",
    limit: 99,
    options: [
      { id: "pi1", name: "פילה סלמון נורבגי", description: "פילה סלמון אפוי בתנור בתיבול עשבי תיבול, שמן זית ולימון", isPremium: true, premiumPrice: 25, pricePerGuest: true, image: "/images/dishes/pi1.webp" },
      { id: "pi2", name: "פילה סלמון מרוקאי", description: "פילה סלמון עסיסי מבושל ברוטב מרוקאי עשיר עם כוסברה וגרגירי חומוס", isPremium: true, premiumPrice: 25, pricePerGuest: true, image: "/images/dishes/pi2.webp" },
      { id: "pi3", name: "פאסטיה עוף ופירות יבשים", description: "מאפה מרוקאי פריך במילוי עוף מפורק, שקדים, צימוקים וקינמון", isPremium: true, premiumPrice: 25, pricePerGuest: true, image: "/images/dishes/pi3.webp" },
    ]
  },
  {
    id: "desserts",
    name: "תוספות, לחמים וקינוחים (אופציונלי)",
    limit: 99,
    options: [
      { id: "d1", name: "לחמניות רגילות", description: "לחמניות טריות ורכות לכל סועד", isPremium: true, premiumPrice: 2, pricePerGuest: true, image: "/images/dishes/d1.webp" },
      { id: "d2", name: "לחמניות מתוקות", description: "לחמניות קלועות מתוקות לשבת חתן", isPremium: true, premiumPrice: 2.5, pricePerGuest: true, image: "/images/dishes/d2.webp" },
      { id: "d3", name: "לחמניות פרנה", description: "לחם פרנה מרוקאי מסורתי ואפוי באבן", isPremium: true, premiumPrice: 3.5, pricePerGuest: true, image: "/images/dishes/d3.webp" },
      { id: "d4", name: "כלים חד-פעמיים רויאל", description: "סט כלים חד פעמיים מהודרים ואיכותיים ביותר להגשה", isPremium: true, premiumPrice: 10, pricePerGuest: true, image: "/images/dishes/d4.webp" },
      { id: "d5", name: "שתייה קלה", description: "מגוון בקבוקי שתייה קלה קרים ואיכותיים לאירוע", isPremium: true, premiumPrice: 10, pricePerGuest: true, image: "/images/dishes/d5.webp" },
      { id: "d6", name: "מגש קינוחים (60 יחידות)", description: "מגש עשיר ומגוון של קינוחי פרווה איכותיים ואישיים", isPremium: true, premiumPrice: 180, pricePerGuest: false, image: "/images/dishes/d6.webp" },
      { id: "d7", name: "מוס שוקולד / טרימיסו / קינוח הבית", description: "מוס אישי מפנק לקינוח האירוח", isPremium: true, premiumPrice: 12, pricePerGuest: true, image: "/images/dishes/d7.webp" },
    ]
  }
];

// Leaner, entry-level azkarot menu (₪43/portion, min 40 guests).
// No premium beef cuts, fish or dessert add-ons — a compact, dignified spread
// under the same bד"ץ מחפוד kashrut as the full CATERING_MENU.
export const AZKAROT_MENU_43: MenuCategory[] = [
  {
    id: "salads",
    name: "סלטים טריים (בחירה של 5 סלטים)",
    limit: 5,
    options: [
      { id: "sl1", name: "חומוס הבית", description: "חומוס יפואי אורגינל עשיר עם שמן זית ופטרוזיליה", image: "/images/dishes/sl1.webp" },
      { id: "sl2", name: "טחינה", description: "טחינה עבודת יד עם לימון, שום ופטרוזיליה טרייה", image: "/images/dishes/sl2.webp" },
      { id: "sl3", name: "מסייר", description: "ירקות מוחמצים בסגנון ביתי אותנטי", image: "/images/dishes/sl3.webp" },
      { id: "sl6", name: "סלט ישראלי", description: "מלפפון, עגבניות ובצל קצוצים דק בתיבול קלאסי", image: "/images/dishes/sl6.webp" },
      { id: "sl9", name: "גזר מרוקאי", description: "גזר מבושל בתיבול כמון, פפריקה חריפה וכוסברה", image: "/images/dishes/sl9.webp" },
      { id: "sl17", name: "קולסלאו", description: "סלט כרוב וגזר קצוצים ברוטב מיונז וחרדל עדין", image: "/images/dishes/sl17.webp" },
      { id: "sl20", name: "תפו\"א במיונז", description: "סלט תפוחי אדמה מבושלים עם אפונה, גזר ומלפפון חמוץ במיונז", image: "/images/dishes/sl20.webp" },
      { id: "sl12", name: "חציל מטוגן", description: "פרוסות חציל קלויות ושחומות בטעם של פעם", image: "/images/dishes/sl12.webp" },
      { id: "sl22", name: "תירס צ'יליאני", description: "סלט גרגירי תירס מתוקים עם פלפלים צבעוניים ורוטב צ'ילי", image: "/images/dishes/sl22.webp" },
    ]
  },
  {
    id: "sides",
    name: "תוספות חמות (בחירה של 2 תוספות)",
    limit: 2,
    options: [
      { id: "s1", name: "אורז לבן / מג'דרה / אורז אדום", description: "מגוון סגנונות של אורז בסמטי חגיגי ואוורירי", image: "/images/dishes/s1.webp" },
      { id: "s5", name: "קוסקוס מרוקאי אוורירי", description: "קוסקוס סולת מסורתי המוכן בעבודת יד", image: "/images/dishes/s5.webp" },
      { id: "s3", name: "תפודים", description: "תפוחי אדמה זעירים אפויים בגריל עם שמן זית ורוזמרין", image: "/images/dishes/s3.webp" },
      { id: "s10", name: "שעועית ברוטב עגבניות", description: "שעועית ירוקה או צהובה מבושלת ברוטב עגבניות ביתי", image: "/images/dishes/s10.webp" },
      { id: "s12", name: "ירקות מוקפצים תאילנדי", description: "לקט ירקות העונה מוקפצים בווק עם שומשום ורוטב סויה", image: "/images/dishes/s12.webp" },
    ]
  },
  {
    id: "mains",
    name: "מנות עיקריות (בחירה של 3 מנות)",
    limit: 3,
    options: [
      { id: "m9", name: "קציצות בשר ברוטב", description: "קציצות בקר נימוחות בבישול ביתי עם רוטב עגבניות עשיר", image: "/images/dishes/m9.webp" },
      { id: "m4", name: "קבב הבית", description: "קציצות בקר משובחות עם בצל ופטרוזיליה, צלויות על הגריל", image: "/images/dishes/m4.webp" },
      { id: "m3", name: "סטייק פרגית על האש", description: "נתחי פרגית עסיסיים במרינדת תבלינים ים-תיכונית", image: "/images/dishes/m3.webp" },
      { id: "m5", name: "חזה עוף בגריל", description: "נתחי חזה עוף טריים עשויים על הגריל בתיבול עדין", image: "/images/dishes/m5.webp" },
      { id: "m6", name: "עוף בגריל - כרעיים", description: "כרעי עוף עסיסיים אפויים בתנור עם שום, דבש ורוזמרין", image: "/images/dishes/m6.webp" },
      { id: "m7", name: "שניצל ביתי", description: "חזה עוף טרי בציפוי פירורי לחם מוזהבים ושומשום פריך", image: "/images/dishes/m7.webp" },
    ]
  }
];

export const CATERING_REGIONS: Record<string, { title: string; desc: string }> = {
  center: {
    title: "במרכז",
    desc: "שירותי קייטרינג ואוכל מוכן ביתי לאירועים קטנים ומשפחתיים בכל ערי המרכז וגוש דן. משלוחים חמים של מגשי אוכל בשרי עשיר ישירות אליכם."
  },
  sharon: {
    title: "בשרון",
    desc: "אירועים פרטיים, שבתות חתן ואזכרות באזור השרון. אוכל מוכן בשרי, עשיר וכשר למהדרין עם משלוח מהיר וחם."
  },
  shephelah: {
    title: "בשפלה",
    desc: "אספקת מגשי אוכל מוכן בשרי ועשיר לשבתות חתן, אזכרות ובריתות באזור השפלה וסביבותיה."
  },
  south: {
    title: "בדרום",
    desc: "קייטרינג בשרי כשר למהדרין לתושבי הדרום (עד גבול באר שבע). דרך חסכונית לערוך אירוע קטן בשירות עצמי."
  },
  shomron: {
    title: "בשומרון",
    desc: "אוכל מוכן בשרי כשר למהדרין בהשגחת הבד\"ץ ליישובי השומרון וסביבותיהם. משלוחי אוכל חם ומפנק ישירות לאירוע שלכם."
  }
};

export const CITY_DATA: CityConfig[] = [
  // ─── FOCUS CITIES (TIER 1) ───
  {
    slug: "bnei-brak",
    name: "בני ברק",
    deliveryFee: 100,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג כשר למהדרין בבני ברק | בד\"ץ שלמה מחפוד לשבת חתן ואירועים קטנים",
    customIntro: "מחפשים קייטרינג בשרי לאירוע בבני ברק שלא מתפשר על רמת הכשרות וגם לא קורע את הכיס? 'קייטרינג טעם מהודר' מתאים לאירועים משפחתיים, לשבתות חתן, לאזכרות ולבריתות. תחת השגחת יורה דעה - בהנהגת הרב שלמה מחפוד שליט\"א, אנחנו מכינים מגשי אוכל מוכן בשריים עשירים וטעימים בסגנון ביתי חם. הפתרון שלנו מבוסס על הגשה עצמית חכמה בסגנון \"עשה זאת בעצמך\" שחוסכת לכם אלפי שקלים של צוות מלצרים והפקה, ומאפשרת לכם לארח ברווחה, בשפע ובטעם בלתי נשכח.",
    localTrustHook: "הכשרות המועדפת על תושבי בני ברק המקפידים על שחיטת בד\"ץ יורה דעה של הרב מחפוד.",
    neighborhoods: ["גן ורשא", "פרדס כץ", "רמת אלחנן", "קרית הרצוג", "רמת אהרן", "מרכז העיר"],
    synagogues: ["בית כנסת איצקוביץ'", "בית כנסת לדרמן", "בית הכנסת הגדול", "בית כנסת היכל שלמה"],
    isFocus: true,
    neighborSlugs: ["ramat-gan", "givatayim", "tel-aviv", "givat-shmuel", "bat-yam"]
  },
  {
    slug: "jerusalem",
    name: "ירושלים",
    deliveryFee: 180,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג בירושלים לאירועים קטנים ושבתות חתן | כשר בד\"ץ הרב מחפוד",
    customIntro: "אירוע בירושלים דורש שפע קולינרי שמכבד את האורחים לצד הקפדה יתרה על כשרות למהדרין. 'קייטרינג טעם מהודר' מספק לירושלים והסביבה תפריט בשרי עשיר, חם ומפנק המבוסס על מגשי אוכל בשירות עצמי. התפריט קל להכנה והגשה, כשר בהשגחת בד\"ץ יורה דעה בנשיאות הרב שלמה מחפוד. אנחנו עוזרים לכם לחסוך בהוצאות האירוע בירושלים מבלי לפגוע באיכות הבשרים ובנדיבות המנות.",
    localTrustHook: "מתאים במיוחד לעליות לתורה בכותל המערבי, שבתות חתן בירושלים ואזכרות משפחתיות.",
    neighborhoods: ["בית וגן", "הר נוף", "גבעת שאול", "רחביה", "תלפיות", "גילה", "רמות", "קטמון", "פסגת זאב", "מקור ברוך"],
    synagogues: ["בית הכנסת הגדול", "בית כנסת ישורון", "בית כנסת חורבת רבי יהודה החסיד", "בית כנסת אוהל יצחק"],
    isFocus: true,
    neighborSlugs: ["maale-adumim"]
  },
  {
    slug: "beit-shemesh",
    name: "בית שמש",
    deliveryFee: 160,
    minGuests: 30,
    region: "shephelah",
    customHeading: "קייטרינג בבית שמש כשר למהדרין לשבת חתן וברית מילה",
    customIntro: "שירותי קייטרינג בשרי חם בבית שמש. תפריט 58 ש\"ח העשיר שלנו, בכשרות המהודרת של בד\"ץ הרב שלמה מחפוד, מותאם בול לאירוח עצמי שופע ומפנק.",
    synagogues: ["בית הכנסת משכן אברהם ומאיר", "בית הכנסת עטרת שלום", "בית הכנסת שערי תפילה", "בית הכנסת המרכזי ברמת בית שמש א'"],
    neighborhoods: ["גבעת שרת", "נופי אביב", "גבעת סביון", "רמת בית שמש א'", "רמת בית שמש ג'", "רמת אברהם", "נווה שמיר", "המשקפיים"],
    isFocus: true
  },
  {
    slug: "elad",
    name: "אלעד",
    deliveryFee: 120,
    minGuests: 30,
    region: "shomron",
    customHeading: "קייטרינג באלעד כשר למהדרין - מגשי אוכל מוכן לאירועים בשרי עשיר ומפנק לאירוח מושלם",
    customIntro: "תושבי אלעד יודעים להעריך אירוח מכובד ושופע ב-58 ₪ למנה. אנחנו ב'טעם מהודר' מתמחים באספקת מגשי אוכל בשרי חם לאירוח עצמי באלעד. לשבת חתן, לעלייה לתורה, לסעודת מצווה או לאזכרה, האוכל שלנו מגיע חם, ארוז היטב וכשר למהדרין בהשגחת הבד\"ץ של הרב שלמה מחפוד. עם מינימום הזמנה של 30 איש בלבד, תוכלו להרכיב תפריט עשיר של 3 בשרים, 3 תוספות ו-7 סלטים ב-58 ש\"ח בלבד למנה, ללא עלויות נסתרות.",
    localTrustHook: "שירות מהיר ומשלוחים מותאמים במיוחד ללוח הזמנים של השבתות והחגים באלעד.",
    neighborhoods: ["רובע א'", "רובע ב'", "רובע ג'"],
    synagogues: ["בית כנסת זכור לאברהם", "בית כנסת חניכי הישיבות", "בית כנסת אדמונד ספרא", "בית כנסת עוד יוסף חי", "בית כנסת משכן עמרם"],
    isFocus: true
  },
  {
    slug: "modiin-illit",
    name: "מודיעין עילית",
    deliveryFee: 130,
    minGuests: 30,
    region: "shomron",
    customHeading: "קייטרינג במודיעין עילית כשר למהדרין | בד\"ץ הרב מחפוד לאירועים ושבתות חתן",
    customIntro: "תושבי מודיעין עילית והסביבה נהנים מאוכל מוכן בשרי עשיר, חם ושופע ב-58 ₪ למנה. פתרון מנצח לשבתות חתן, בריתות ואזכרות בכשרות המהודרת ביותר של בד\"ץ הרב מחפוד.",
    localTrustHook: "משלוחי אוכל חם ומקורר מותאמים היטב לקצב השבתות והשמחות במודיעין עילית.",
    synagogues: ["בית הכנסת יחל ישראל", "בית הכנסת תפארת ברדוגו", "בית הכנסת היכל יוסף מאיר", "בית הכנסת זכור לאברהם"],
    neighborhoods: ["קריית ספר", "אחוזת ברכפלד", "חפציבה", "גרין פארק", "נאות הפסגה", "נאות עילית", "גן הדסים"],
    isFocus: true
  },
  {
    slug: "betar-illit",
    name: "ביתר עילית",
    deliveryFee: 180,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג בביתר עילית כשר למהדרין - מגשי אוכל מוכן לאירועים בשרי עשיר ושופע",
    customIntro: "מחפשים קייטרינג בשרי כשר למהדרין בביתר עילית? 'טעם מהודר' מספקת מגשי אוכל מוכן בשריים עשירים וטעימים ישירות אליכם לשבת חתן, ברית או אזכרה, בהשגחת בד\"ץ הרב מחפוד.",
    localTrustHook: "הגשה עצמית חסכונית וחגיגית, שמתאימה לכל קהילה בביתר עילית.",
    synagogues: ["בית הכנסת הספרדי אהל שלמה", "בית הכנסת אהל תורה", "בית הכנסת הספרדי שאגת אריה", "בית הכנסת מנחת שלמה"],
    neighborhoods: ["שכונת האתרוג", "שכונת הדקל", "שכונת ההדס", "שכונת הגפן", "שכונת התמר", "גבעה ג'"],
    isFocus: true
  },
  {
    slug: "netivot",
    name: "נתיבות",
    deliveryFee: 180,
    minGuests: 30,
    region: "south",
    customHeading: "קייטרינג בנתיבות כשר למהדרין בד\"ץ הרב מחפוד | אוכל בשרי חם לאירוח",
    customIntro: "תושבי נתיבות והסביבה מוזמנים ליהנות מתפריט קייטרינג בשרי עשיר, חם ושופע ב-58 ₪ למנה בלבד. אירוח עצמי חסכוני לשבת חתן, לברית מילה ולאזכרות, בלי עלויות הפקה יקרות.",
    localTrustHook: "שירות אדיב ומשלוחים חמים וטריים המגיעים ישירות לכל שכונות נתיבות.",
    synagogues: ["בית הכנסת אהבת ישראל", "בית הכנסת מקור חיים", "בית הכנסת ליוצאי ג'רבה", "בית הכנסת בית יצחק", "בית הכנסת בבא סאלי"],
    neighborhoods: ["נווה נוי", "נווה שרון", "נתיבות מערב", "שבטי ישראל", "קריית מנחם", "החורש", "נטעים", "גבעת שפרה"],
    isFocus: true,
    neighborSlugs: ["beer-sheva", "ofakim", "sderot", "kiryat-gat", "kiryat-malachi"]
  },
  {
    slug: "petah-tikva",
    name: "פתח תקווה",
    deliveryFee: 100,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג בפתח תקווה כשר בד\"ץ מחפוד | מגשי אוכל מוכן לאירועים קטנים",
    customIntro: "פתח תקווה היא מהערים המובילות בביקוש לקייטרינג לשבת חתן ובריתות. במקום לשלם מחירים מופקעים על אולמות והפקה מלאה, 'טעם מהודר' מביאה אליכם לפתח תקווה אוכל בשרי משובח להגשה עצמית. המגשים שלנו מתאימים בול להפקה עצמית בבית, בבית הכנסת או בחצר. הכשרות המהודרת של בד\"ץ הרב מחפוד מאפשרת לכם לארח בנוחות, בכבוד ובטעם טוב אורחים מכל הקהילות והזרמים בפתח תקווה.",
    localTrustHook: "משלוח חם ישירות לבתי הכנסת ומועדוני הדיירים בכל השכונות בפתח תקווה.",
    neighborhoods: ["כפר גנים", "אם המושבות", "הדר גנים", "מחנה יהודה", "נווה גן", "מרכז העיר"],
    synagogues: ["בית הכנסת הגדול בית יעקב", "בית כנסת בית אברהם", "בית כנסת פורת יוסף", "בית כנסת אמרי יוסף", "בית כנסת זכור לאברהם"],
    isFocus: true,
    neighborSlugs: ["kfar-saba", "raanana", "hod-hasharon", "rosh-haayin", "shoham", "kiryat-ono", "or-yehuda", "yehud"]
  },
  {
    slug: "rishon-lezion",
    name: "ראשון לציון",
    deliveryFee: 120,
    minGuests: 30,
    region: "shephelah",
    customHeading: "קייטרינג בראשון לציון כשר למהדרין בשרי | מגשי אוכל מוכן חם לאירועים",
    customIntro: "מחפשים קייטרינג בשרי בראשון לציון לשבת חתן או ברית? 'טעם מהודר' מציעה לכם מגשים חמים של בשרים, תוספות וסלטים להגשה עצמית בכשרות בד\"ץ הרב מחפוד.",
    neighborhoods: ["נווה דקלים", "כרמים", "רמז", "אברמוביץ'", "קדמת ראשון", "נחלת יהודה", "נווה חוף"],
    synagogues: ["בית הכנסת הגדול", "בית כנסת אוהל יעקב", "בית הכנסת המרכזי", "בית כנסת יהדות בבל"],
    isFocus: true,
    neighborSlugs: ["holon", "bat-yam", "nes-ziona", "yavne", "modiin"]
  },
  {
    slug: "ashdod",
    name: "אשדוד",
    deliveryFee: 140,
    minGuests: 30,
    region: "south",
    customHeading: "קייטרינג באשדוד כשר למהדרין בשרי | מגשי אוכל מוכן חם לאירועים",
    customIntro: "חוגגים שבת חתן או אזכרה באשדוד? הזמינו משלוח חם של מגשי אוכל בשרי עשיר ושופע מבית 'טעם מהודר' בכשרות בד\"ץ הרב שלמה מחפוד. אירוח מכובד ב-58 ₪ למנה.",
    synagogues: ["בית הכנסת נר דוד ואוהל רחמה", "בית הכנסת אחוות ישראל ע\"ש ר' מאיר אבוחצירא", "בית הכנסת משכן מאיר", "בית הכנסת אור החיים"],
    neighborhoods: ["רובע א'", "רובע ג'", "רובע ז'", "רובע ט'", "רובע י\"א", "רובע ט\"ו", "רובע י\"ז", "רובע הסיטי"],
    isFocus: true,
    neighborSlugs: ["ashkelon"]
  },
  {
    slug: "netanya",
    name: "נתניה",
    deliveryFee: 150,
    minGuests: 30,
    region: "sharon",
    customHeading: "קייטרינג בשרי בנתניה כשר למהדרין | משלוחי מגשי אוכל מוכן חם לאירועים",
    customIntro: "מחפשים קייטרינג בשרי כשר למהדרין בנתניה? 'טעם מהודר' מציעה משלוחי אוכל בשרי חם ישירות לביתכם או לבית הכנסת בנתניה. התפריט העשיר שלנו מתאים במיוחד לאירועים קטנים ושבתות חתן במחיר הזול בישראל.",
    neighborhoods: ["קרית השרון", "עיר ימים", "פולג", "רמת פולג", "שכונת אגמים", "נאות פולג", "קרית נורדאו", "מרכז נתניה"],
    synagogues: ["בית הכנסת הגדול שונה הלכות", "בית כנסת בית מאיר", "בית כנסת אם הבנים", "בית הכנסת לעולי בבל", "בית כנסת היכל רבי מאיר"],
    isFocus: true,
    neighborSlugs: ["herzliya", "raanana"]
  },
  {
    slug: "rehovot",
    name: "רחובות",
    deliveryFee: 130,
    minGuests: 30,
    region: "shephelah",
    customHeading: "קייטרינג ברחובות כשר בד\"ץ הרב מחפוד | מגשי אוכל מוכן לאירועים קטנים",
    customIntro: "שירותי אוכל מוכן ברחובות והסביבה. אנחנו מתמחים באספקת קייטרינג בשרי חם לאירועים פרטיים, שבתות חתן ואזכרות ברחובות, עם מנות ביתיות עשירות ונדיבות.",
    neighborhoods: ["שעריים", "אושיות", "רחובות ההולנדית", "קרית משה", "רחובות החדשה", "צפון העיר"],
    synagogues: ["בית הכנסת הגדול אוהל שרה", "בית כנסת עץ חיים", "בית כנסת היובל הספרדי", "בית כנסת רשב\"י", "בית כנסת אלפסי"],
    isFocus: true,
    neighborSlugs: ["ramla", "lod", "gedera", "nes-ziona"]
  },

  // ─── STANDARD CITIES (TIER 2) ───
  {
    slug: "kfar-saba",
    name: "כפר סבא",
    deliveryFee: 130,
    minGuests: 30,
    region: "sharon",
    customHeading: "קייטרינג בכפר סבא כשר למהדרין לאירועים קטנים ושבתות חתן",
    customIntro: "תושבי כפר סבא והסביבה נהנים מאוכל מוכן בשרי ועשיר להגשה עצמית. מתאים לבריתות בבית, לאזכרות משפחתיות ולשבת חתן בבית הכנסת, בהשגחה מהודרת של בד\"ץ הרב מחפוד.",
    neighborhoods: ["כפר סבא הירוקה", "מרכז העיר"],
    synagogues: ["בית כנסת שבת אחים", "בית הכנסת הספרדי המרכזי", "בית כנסת אהבת שלום", "בית כנסת היכל אליהו"],
    isFocus: true,
    neighborSlugs: ["raanana", "hod-hasharon"]
  },
  {
    slug: "raanana",
    name: "רעננה",
    deliveryFee: 130,
    minGuests: 30,
    region: "sharon",
    customHeading: "קייטרינג ברעננה בשרי כשר בד\"ץ הרב מחפוד לשבתות ואירועים",
    customIntro: "מחפשים אוכל מוכן בשרי ברעננה לאירוח עצמי ושופע? אנחנו ב'טעם מהודר' מספקים מגשי אוכל מבושל וחם ברעננה ב-58 ₪ למנה ובכשרות בד\"ץ יורה דעה.",
    localTrustHook: "רעננה מציעה קהילה מסורתית מגוונת הכוללת עולים מדוברי אנגלית ומשפחות דתיות וחרדיות — כולן מחפשות כשרות מהודרת בד\"ץ מחפוד.",
    neighborhoods: ["מרכז רעננה", "לב הפארק", "קריית שרת", "נווה זמר"],
    synagogues: ["בית הכנסת הגדול", "בית כנסת אוהל מרדכי", "בית כנסת בית ישראל", "בית כנסת לכו נרננה", "בית כנסת עולי בבל"],
    isFocus: true,
    neighborSlugs: ["kfar-saba", "herzliya"]
  },
  {
    slug: "hod-hasharon",
    name: "הוד השרון",
    deliveryFee: 130,
    minGuests: 30,
    region: "sharon",
    customHeading: "קייטרינג בהוד השרון כשר למהדרין | אוכל בשרי חם לאירוח עצמי",
    customIntro: "משלוח אוכל מוכן בהוד השרון ישירות לאירוע שלכם. אנחנו מתמחים במגשים בשריים חמים של אוכל מוכן לשבתות חתן, בריתות או אזכרות, ללא צורך במלצרים.",
    synagogues: ["בית הכנסת הספרדי המרכזי", "בית הכנסת המרכזי במגדיאל", "בית הכנסת הוד יוסף", "בית הכנסת ע\"ש אלי כהן", "בית הכנסת האשכנזי המרכזי ע\"ש הרב קוק"],
    neighborhoods: ["מגדיאל", "רמתיים", "כפר הדר", "רמת הדר", "נווה נאמן", "גיל עמל", "גני צבי", "נווה הדר"],
    neighborSlugs: ["kfar-saba", "raanana"]
  },
  {
    slug: "herzliya",
    name: "הרצליה",
    deliveryFee: 140,
    minGuests: 30,
    region: "sharon",
    customHeading: "קייטרינג בהרצליה כשר בד\"ץ מחפוד | מגשי אירוח בשריים חמים",
    customIntro: "חוגגים ברית מילה או שבת חתן בהרצליה? הזמינו קייטרינג בשרי כשר למהדרין להגשה עצמית ותיהנו ממנות נדיבות ועשירות שכולם אוהבים, במחיר שווה לכל נפש.",
    localTrustHook: "הרצליה משלבת קהילה מסורתית ותיקה עם עולים ומשפחות דתיות — כשרות בד\"ץ הרב מחפוד מבטיחה שכל אורח ירגיש בנוח.",
    neighborhoods: ["הרצליה פיתוח", "נווה עמל", "מרכז הרצליה"],
    synagogues: ["בית הכנסת הגדול", "בית כנסת תפארת ישראל", "בית כנסת גאולת ישראל", "בית כנסת היכל מרדכי", "בית כנסת ישורון"],
    isFocus: true,
    neighborSlugs: ["raanana", "ramat-hasharon"]
  },
  {
    slug: "ramat-hasharon",
    name: "רמת השרון",
    deliveryFee: 140,
    minGuests: 30,
    region: "sharon",
    customHeading: "קייטרינג ברמת השרון כשר למהדרין בשרי להגשה עצמית",
    customIntro: "קייטרינג ביתי חם ברמת השרון לאירועים קטנים. תפריט בשרי עשיר, טעים וכשר בהשגחת בד\"ץ הרב מחפוד המוגש במגשים מסודרים ישירות אליכם.",
    synagogues: ["בית הכנסת הספרדי המרכזי סוכת שאול", "בית הכנסת אוהל יעקב", "בית הכנסת עונג שבת", "בית הכנסת שבת אחים", "בית הכנסת גאולת ישראל"],
    neighborhoods: ["מורשה", "נווה מגן", "נווה גן", "נווה רסקו", "קריית יערים", "רובע הדר", "רובע גולן", "נווה רום"],
    neighborSlugs: ["herzliya", "tel-aviv"]
  },
  {
    slug: "tel-aviv",
    name: "תל אביב",
    deliveryFee: 120,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג בתל אביב כשר למהדרין בד\"ץ מחפוד לאירועים פרטיים",
    customIntro: "הפקת אירוע בשרי בתל אביב לא חייבת לעלות הון. 'טעם מהודר' מציעה משלוחי מגשי אוכל מוכן בשרי חם וכשר למהדרין בתל אביב והסביבה. מענה מצוין לשבתות חתן, אזכרות ובריתות.",
    synagogues: ["בית הכנסת הגדול", "בית הכנסת אוהל מועד", "בית הכנסת היכל יהודה", "בית כנסת גאולת ישראל", "בית הכנסת איחוד שיבת ציון"],
    neighborhoods: ["נווה צדק", "כרם התימנים", "פלורנטין", "שכונת התקווה", "יד אליהו", "רמת אביב", "נחלת יצחק", "מונטיפיורי"],
    neighborSlugs: ["ramat-gan", "givatayim", "bat-yam"]
  },
  {
    slug: "ramat-gan",
    name: "רמת גן",
    deliveryFee: 110,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג ברמת גן כשר למהדרין | משלוחי אוכל בשרי מוכן חם",
    customIntro: "קייטרינג בשרי מומלץ ברמת גן לאירועים קטנים ושבת חתן. תפריט 58 ש\"ח העשיר שלנו כולל 3 מנות עיקריות, 3 תוספות חמות ו-7 סלטים טריים, בטעם ביתי, עשיר ומסורתי.",
    localTrustHook: "קריית קריניצי, קריית הרצוג ושכונת ראשונים — מוקדים של קהילה מסורתית וחרדית ברמת גן — מחפשים כשרות בד\"ץ הרב מחפוד ואוכל ביתי שופע.",
    neighborhoods: ["מרום נווה", "קריית קריניצי", "נווה יהושע", "רמת חן", "שכונת ראשונים", "תל בנימין", "מרכז העיר"],
    synagogues: ["בית הכנסת הגדול", "בית כנסת היכל שלמה", "בית כנסת בית יוסף אור שרגא", "בית הכנסת המרכזי לספרדים", "בית כנסת חזון עובדיה"],
    isFocus: true,
    neighborSlugs: ["givatayim", "bnei-brak", "tel-aviv"]
  },
  {
    slug: "givatayim",
    name: "גבעתיים",
    deliveryFee: 110,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג בגבעתיים בשרי כשר למהדרין לשבתות חתן ואירועים",
    customIntro: "הזמינו אוכל מוכן בשרי חם בגבעתיים ישירות לביתכם או לבית הכנסת. מגשי אוכל מוכן בשריים עשירים וטעימים בכשרות המהודרת של בד\"ץ הרב שלמה מחפוד.",
    synagogues: ["בית הכנסת אוהל ש\"ם", "בית הכנסת רבי מאיר בעל הנס", "בית הכנסת בית אל", "בית הכנסת טור סיני", "בית הכנסת אהל משה"],
    neighborhoods: ["שכונת בורוכוב", "שכונת שינקין", "פועלי הרכבת", "גבעת רמב\"ם", "גבעת קוזלובסקי", "קריית יוסף", "שכונת ארלוזורוב", "שיכון המורים"],
    neighborSlugs: ["ramat-gan", "tel-aviv"]
  },
  {
    slug: "holon",
    name: "חולון",
    deliveryFee: 110,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג בחולון כשר בד\"ץ הרב מחפוד | מגשי אוכל מוכן לאירועים קטנים",
    customIntro: "קייטרינג בשרי מומלץ בחולון לשבת חתן, אזכרות, בריתות וסעודות מצווה. אנחנו מספקים מגשי אוכל מוכן עשירים וחמים שישדרגו לכם את האירוע במחיר הזול ביותר.",
    localTrustHook: "חולון מונה קהילה מסורתית גדולה ומגוונת הכוללת עולים מדרום אמריקה, מרוקו ועיראק — כשרות בד\"ץ הרב מחפוד מתאימה למכלול עדות הקהילה.",
    neighborhoods: ["קריית שרת", "ג'סי כהן", "תל גיבורים", "נאות רחל", "אגרובנק", "נווה ארזים", "קריית אילון"],
    synagogues: ["בית הכנסת הגדול", "בית כנסת בית אל", "בית כנסת קדושי בבל", "בית כנסת יוסף חיים עטרת חכמים", "בית כנסת רבי מאיר בעל הנס"],
    isFocus: true,
    neighborSlugs: ["rishon-lezion", "bat-yam"]
  },
  {
    slug: "bat-yam",
    name: "בת ים",
    deliveryFee: 120,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג בבת ים כשר למהדרין בשרי | מגשי אירוח חמים",
    customIntro: "חוגגים אירוע משפחתי בבת ים? 'טעם מהודר' מספקת מגשי אוכל בשרי חם מוכן מראש, עם כשרות מהודרת של בד\"ץ הרב מחפוד. מתאים לאירועים בשירות עצמי.",
    localTrustHook: "בת ים — מרכז הקהילה המרוקאית והמסורתית בחוף ים התיכון. שורשי העדה ותרבות האירוח הביתי הופכים את כשרות בד\"ץ מחפוד לבחירה הטבעית.",
    neighborhoods: ["מרכז העיר", "רמת יוסף", "רמת הנשיא", "שיכון ותיקים", "עמידר", "פארק הים"],
    synagogues: ["בית כנסת רשב\"י", "בית כנסת היכל אליהו", "בית כנסת מחזיקי תורה", "בית כנסת שערי צדק", "בית כנסת מגן אברהם"],
    isFocus: true,
    neighborSlugs: ["holon", "tel-aviv"]
  },
  {
    slug: "givat-shmuel",
    name: "גבעת שמואל",
    deliveryFee: 100,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג בגבעת שמואל כשר למהדרין בד\"ץ מחפוד לשבת חתן",
    customIntro: "תושבי גבעת שמואל מוזמנים ליהנות מתפריט בשרי עשיר ושופע לשבתות חתן ובריתות. מגשי אוכל מוכן להגשה עצמית המשלבים כשרות מהודרת וטעם ביתי נפלא.",
    synagogues: ["בית הכנסת המרכזי", "בית הכנסת היכל רחמים", "בית הכנסת בית אל", "בית הכנסת רינת הדר", "בית הכנסת נווה שמואל"],
    neighborhoods: ["רמת אילן", "רמת אילן החדשה", "שכונת השחר", "גבעת יהודה", "רמת הדר", "רמת הדר החדשה", "פרדס רוזנבלום", "רמת הדקלים"],
    neighborSlugs: ["bnei-brak", "petah-tikva"]
  },
  {
    slug: "kiryat-ono",
    name: "קרית אונו",
    deliveryFee: 110,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג בקרית אונו כשר למהדרין לאירועים ושבתות חתן",
    customIntro: "משלוחי קייטרינג בשרי חם לקרית אונו והסביבה. מנות בשריות, תוספות חמות וסלטים טריים, בכשרות מהודרת וב-58 ₪ למנה.",
    synagogues: ["בית הכנסת הגדול קיראון", "בית הכנסת המרכזי", "בית הכנסת צעירי ישראל", "בית הכנסת עדת ישורון", "בית הכנסת אליהו הנביא"],
    neighborhoods: ["קיראון", "רייספלד", "פסגת אונו", "גני אילן", "שער הקריה", "עבר הירדן", "רימון", "אונו הצעירה"],
    neighborSlugs: ["petah-tikva", "or-yehuda"]
  },
  {
    slug: "or-yehuda",
    name: "אור יהודה",
    deliveryFee: 100,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג באור יהודה כשר למהדרין בד\"ץ מחפוד | אוכל בשרי מוכן",
    customIntro: "מחפשים אוכל מוכן באור יהודה לאירוח עצמי חגיגי? אנחנו מספקים מגשי אוכל חמים של בשרים, תוספות וסלטים טריים בטעם ביתי אותנטי וכשר למהדרין.",
    synagogues: ["בית הכנסת בן איש חי", "בית הכנסת עולי בבל", "בית הכנסת תפארת ישראל", "בית הכנסת עולי לבנון", "בית הכנסת יגדיל תורה", "בית הכנסת מצלאווי"],
    neighborhoods: ["נווה סביון", "נווה רבין", "רמת פנקס", "קריית גיורא", "בית בפארק", "פארק איילון", "סקיא א'"],
    neighborSlugs: ["petah-tikva", "yehud"]
  },
  {
    slug: "yehud",
    name: "יהוד",
    deliveryFee: 110,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג ביהוד בשרי כשר למהדרין לשבת חתן וברית מילה",
    customIntro: "שירותי קייטרינג בשרי ואוכל מוכן ביתי ביהוד. מגשי אוכל מוכן חמים וטריים ישירות לאירוח בבית הכנסת או בבית, בכשרות בד\"ץ הרב שלמה מחפוד.",
    synagogues: ["בית הכנסת שלום שבזי", "בית הכנסת בית מאיר", "בית הכנסת ביאליסטוק", "בית הכנסת היכל אלעזר", "בית הכנסת בית אל"],
    neighborhoods: ["קריית הסביונים", "קריית ביאליסטוק", "גבעת אוויה", "נוה עובד"],
    neighborSlugs: ["petah-tikva", "or-yehuda"]
  },
  {
    slug: "nes-ziona",
    name: "נס ציונה",
    deliveryFee: 130,
    minGuests: 30,
    region: "shephelah",
    customHeading: "קייטרינג בנס ציונה כשר למהדרין בשרי לאירוח עצמי מושלם",
    customIntro: "מארגנים אירוע קטן בנס ציונה? תיהנו מתפריט אוכל מוכן בשרי חם של 'טעם מהודר' המוגש במגשי אלומיניום נוחים להגשה עצמית, בכשרות בד\"ץ יורה דעה.",
    synagogues: ["בית הכנסת הגדול", "בית הכנסת גאולת ישראל", "בית הכנסת לנוער", "בית הכנסת לב המושבה", "בית הכנסת אוהל יצחק"],
    neighborhoods: ["לב המושבה", "סביוני נצר", "גבעת נוף", "שמורת מליבו", "גבעת הצבר", "יד אליעזר", "רמת בן צבי", "סביוני הפארק"],
    neighborSlugs: ["rishon-lezion", "rehovot"]
  },
  {
    slug: "yavne",
    name: "יבנה",
    deliveryFee: 140,
    minGuests: 30,
    region: "shephelah",
    customHeading: "קייטרינג בייבנה כשר בד\"ץ מחפוד | משלוחי אוכל בשרי חם לאירוע",
    customIntro: "קייטרינג בשרי ביבנה לשבתות חתן ובריתות. אנחנו ב'טעם מהודר' מספקים אוכל בשרי מוכן חם שיאפשר לכם לארח את המשפחה בשפע ובנוחות רבה ובמחיר מנצח.",
    synagogues: ["בית הכנסת אוהל ישראל", "בית הכנסת בן איש חי", "בית הכנסת היכל שלמה", "בית הכנסת באבא סאלי", "בית הכנסת רבי מכלוף הלוי"],
    neighborhoods: ["נאות שז\"ר", "רמות בן צבי", "נאות בן גוריון", "נאות אשכול", "רמות ויצמן", "נאות בגין", "נאות רבין", "נווה אילן"],
    neighborSlugs: ["rishon-lezion", "rehovot"]
  },
  {
    slug: "ramla",
    name: "רמלה",
    deliveryFee: 120,
    minGuests: 30,
    region: "shephelah",
    customHeading: "קייטרינג ברמלה כשר למהדרין בד\"ץ מחפוד | אוכל בשרי ביתי חם",
    customIntro: "תושבי רמלה נהנים מאוכל מוכן בשרי אותנטי ועשיר לכל סוגי האירועים הקטנים והמשפחתיים. המגשים שלנו מגיעים חמים ומוכנים לאכילה מיידית בשירות עצמי.",
    localTrustHook: "הקהילה המסורתית הוותיקה של רמלה — שורשים עמוקים בתרבות מזרחית ומרוקאית הדורשים כשרות מהודרת ואוכל ביתי אמיתי.",
    neighborhoods: ["מרכז העיר", "נווה דוד", "גני דן", "גיורא", "אשכול", "עמישב", "נאות יצחק רבין", "קריית האומנים", "נאות שמיר"],
    synagogues: ["בית כנסת בית יוסף קארו", "בית כנסת היכל הבנים", "בית כנסת רשב\"י", "בית כנסת רבי חי טייב", "בית כנסת יוסף הצדיק"],
    isFocus: true,
    neighborSlugs: ["lod", "rehovot"]
  },
  {
    slug: "lod",
    name: "לוד",
    deliveryFee: 120,
    minGuests: 30,
    region: "shephelah",
    customHeading: "קייטרינג בלוד בשרי כשר למהדרין לשבת חתן ואזכרות משפחתיות",
    customIntro: "קייטרינג מוכן עד הבית ללוד והסביבה. לאירועים פרטיים, לשבת חתן, לברית מילה ולאזכרה. כשרות מהודרת של בד\"ץ הרב מחפוד ובשרים איכותיים.",
    localTrustHook: "לוד מונה קהילה מסורתית גדולה ומגוונת עם שורשים תימניים, מרוקאיים ועיראקיים — כשרות בד\"ץ מחפוד מכבדת את המסורת של כל אחת מהעדות.",
    neighborhoods: ["רמת אשכול", "מרכז העיר", "נווה ירק"],
    synagogues: ["בית כנסת אביר יעקב", "בית כנסת אלגריבה", "בית הכנסת המרכזי", "בית כנסת רבי חטיב", "בית כנסת עוד יוסף חי"],
    isFocus: true,
    neighborSlugs: ["tel-aviv", "herzliya", "ramla"]
  },
  {
    slug: "shoham",
    name: "שוהם",
    deliveryFee: 120,
    minGuests: 30,
    region: "shephelah",
    customHeading: "קייטרינג בשוהם כשר למהדרין בשרי | מגשי אוכל מוכן לאירועים לשבת חתן",
    customIntro: "מארגנים עלייה לתורה או שבת חתן בשוהם? קבלו משלוח חם של מגשי בשרים, תוספות חמות וסלטים טריים בכשרות מהודרת של בד\"ץ הרב שלמה מחפוד.",
    synagogues: ["בית הכנסת אבני החושן", "בית הכנסת שמחת משה", "בית הכנסת דורות אברהם", "בית הכנסת אחדות ישראל", "בית הכנסת היכל ציון"],
    neighborhoods: ["אלונים", "ברושים", "גבעולים", "ורדים", "טללים", "כרמים", "סחלבים", "הדרים"],
    neighborSlugs: ["petah-tikva", "lod"]
  },
  {
    slug: "gedera",
    name: "גדרה",
    deliveryFee: 140,
    minGuests: 30,
    region: "shephelah",
    customHeading: "קייטרינג בגדרה כשר בד\"ץ מחפוד לשבת חתן וברית מילה",
    customIntro: "קייטרינג בשרי ביתי עשיר בגדרה והסביבה. מגשי אוכל בשרי חם מוכנים מראש, בטעם ביתי משובח וב-58 ₪ למנה, לאירוח עצמי מכובד.",
    synagogues: ["בית הכנסת ישורון", "בית כנסת אהבת עולם", "בית כנסת נצח ישראל", "בית כנסת איש מצליח"],
    neighborhoods: ["גדרה הצעירה", "המושבה", "נאות ראשונים", "נווה ציון", "נווה משה", "נווה שולמית", "נווה שלמה", "גולדה"],
    neighborSlugs: ["rehovot", "kiryat-malachi"]
  },
  {
    slug: "rosh-haayin",
    name: "ראש העין",
    deliveryFee: 110,
    minGuests: 30,
    region: "shephelah",
    customHeading: "קייטרינג בראש העין כשר למהדרין בשרי לאירועים קטנים",
    customIntro: "מחפשים אוכל מוכן באזור השרון? קייטרינג 'טעם מהודר' מספק מגשי אוכל לאירועים קטנים וגדולים: שבתות חתן, בר ובת מצווה, בריתות ועוד. בשרים על האש ואוכל מסורתי עם בד\"ץ מחפוד באזור.",
    synagogues: ["בית הכנסת אלבום", "בית הכנסת המרכזי פסגות אפק", "בית כנסת אהבת אחים", "בית כנסת היכל יד ושם", "בית כנסת משאת בנימין"],
    neighborhoods: ["שבזי", "רמב\"ם", "אביב", "גבעת טל", "גבעת הסלעים", "נווה אפק", "מצפה אפק", "פסגות אפק"],
    neighborSlugs: ["herzliya", "petah-tikva"]
  },
  {
    slug: "modiin",
    name: "מודיעין",
    deliveryFee: 140,
    minGuests: 30,
    region: "shephelah",
    customHeading: "קייטרינג במודיעין כשר למהדרין בד\"ץ מחפוד | אוכל בשרי חם",
    customIntro: "תושבי מודיעין נהנים משירותי קייטרינג בשרי חם להגשה עצמית. מתאים לאירוע בבית או בבית הכנסת, וחוסך לכם אלפי שקלים של צוות מלצרים.",
    localTrustHook: "מודיעין מארחת קהילות דתיות-לאומיות ומסורתיות הצומחות בקצב מהיר — כשרות בד\"ץ הרב מחפוד היא הבחירה הנכונה לכלל קהילות הדתיות-לאומיות בעיר.",
    neighborhoods: ["מכבים", "הנחלים", "השבטים", "הציפורים", "מורשת", "מוריה", "משואה", "אבני חן", "הכרמים"],
    synagogues: ["בית כנסת בן פורת יוסף", "בית כנסת היכל שמואל", "בית כנסת מרום יגאל"],
    isFocus: true,
    neighborSlugs: ["rishon-lezion", "rosh-haayin"]
  },
  {
    slug: "ashkelon",
    name: "אשקלון",
    deliveryFee: 160,
    minGuests: 30,
    region: "south",
    customHeading: "קייטרינג באשקלון בשרי כשר למהדרין לאירועים קטנים",
    customIntro: "קייטרינג בשרי מומלץ באשקלון לשבת חתן, אזכרות ובריתות. אנחנו מספקים מגשי אוכל מבושל וחם בכשרות מהודרת של בד\"ץ יורה דעה, ב-58 ₪ למנה.",
    localTrustHook: "אשקלון מכילה קהילה מרוקאית ומסורתית גדולה ומושרשת — כשרות בד\"ץ הרב מחפוד מתאימה בדיוק לרמת הכשרות שהקהילה דורשת.",
    neighborhoods: ["ברנע", "מרכז העיר", "אפרידר", "מגדל", "שמשון", "גבעת ציון", "נווה דקלים", "נווה אילן", "עיר היין"],
    synagogues: ["בית כנסת מגן אברהם", "בית כנסת יד מיכאל", "בית כנסת עוד יוסף חי", "בית כנסת אוהל משה", "בית כנסת ישמח משה"],
    isFocus: true,
    neighborSlugs: ["ashdod"]
  },
  {
    slug: "kiryat-gat",
    name: "קרית גת",
    deliveryFee: 150,
    minGuests: 30,
    region: "south",
    customHeading: "קייטרינג בקרית גת כשר בד\"ץ מחפוד | אוכל בשרי חם",
    customIntro: "משלוחי אוכל בשרי מוכן חם לקרית גת והסביבה. פתרון אירוח עצמי משתלם במיוחד לאירועים משפחתיים, שבתות חתן או סעודות מצווה קטנות.",
    synagogues: ["בית הכנסת הגדול", "בית כנסת היכל שלמה", "בית הכנסת המרכזי כרמי גת", "בית כנסת הרמב\"ם", "בית כנסת רבי מאיר בעל הנס"],
    neighborhoods: ["כרמי גת", "רמות דוד", "גליקסון", "החורש", "מלכי ישראל", "הקוממיות", "אתרי המקרא", "הנביאים"],
    neighborSlugs: ["ashkelon", "netivot"]
  },
  {
    slug: "beer-sheva",
    name: "באר שבע",
    deliveryFee: 200,
    minGuests: 30,
    region: "south",
    customHeading: "קייטרינג בבאר שבע כשר למהדרין לשבתות חתן ואירועים קטנים",
    customIntro: "תושבי באר שבע מוזמנים ליהנות מקייטרינג בשרי ביתי עשיר המוגש חם במגשים מסודרים ישירות אליכם. כשרות מהודרת של בד\"ץ הרב מחפוד המאפשרת לארח בשלווה ובשפע.",
    localTrustHook: "באר שבע — בירת הנגב ומרכז הקהילות המסורתיות של הדרום. שירות משלוחים מותאם לעוצמת הביקוש לאירועים מסורתיים מקהילות תימן, מרוקו ועיראק.",
    neighborhoods: ["נאות לון", "שכונת ד'", "רמות", "נחל עשן", "שכונת א'", "שכונת ג'"],
    synagogues: ["בית כנסת עוד יוסף חי", "בית כנסת הפירמידה", "בית כנסת אליהו הנביא", "בית כנסת לב מלכים", "בית כנסת רבי חיים חורי"],
    isFocus: true,
    neighborSlugs: ["netivot", "ofakim"]
  },
  {
    slug: "ofakim",
    name: "אופקים",
    deliveryFee: 180,
    minGuests: 30,
    region: "south",
    customHeading: "קייטרינג באופקים כשר למהדרין בשרי | מגשי אוכל מוכן חם לאירועים",
    customIntro: "תושבי אופקים מוזמנים ליהנות מקייטרינג בשרי חם להגשה עצמית. תפריט בשרי עשיר, חם וכשר למהדרין בהשגחת בד\"ץ הרב מחפוד לשבתות חתן, בריתות ואזכרות.",
    synagogues: ["בית כנסת אור התורה", "בית כנסת תולדות יוסף", "בית כנסת אהבת שלום", "בית כנסת אחדות ישראל", "בית כנסת אוהל יעקב"],
    neighborhoods: ["מישור הגפן", "רמת שקד", "שפירא", "בן גוריון", "הרי\"ף", "הפארק", "חורשת נח"],
    neighborSlugs: ["netivot", "beer-sheva"]
  },
  {
    slug: "sderot",
    name: "שדרות",
    deliveryFee: 170,
    minGuests: 30,
    region: "south",
    customHeading: "קייטרינג בשדרות כשר למהדרין בשרי | מגשי אוכל מוכן חם לאירועים",
    customIntro: "משלוח אוכל מוכן בשרי בשדרות והסביבה. אנחנו מתמחים באספקת קייטרינג בשרי חם לאירועים פרטיים, שבתות חתן או אזכרות, עם מנות ביתיות עשירות וכשרות מהודרת.",
    synagogues: ["בית הכנסת המרכזי תורה וחיים", "בית הכנסת התוניסאי", "בית כנסת אור החיים", "בית כנסת משכן שלום", "בית כנסת חמודות דניאל"],
    neighborhoods: ["נאות אביב", "נאות המייסדים", "נאות הדקל", "נאות האביבים", "נאות יצחק רבין", "נאות השקמה", "שכונת המוזיקה", "שכונת האחוזה"],
    neighborSlugs: ["netivot", "ashkelon"]
  },
  {
    slug: "kiryat-malachi",
    name: "קריית מלאכי",
    deliveryFee: 150,
    minGuests: 30,
    region: "south",
    customHeading: "קייטרינג בקריית מלאכי כשר למהדרין בשרי | מגשי אוכל מוכן חם לאירועים",
    customIntro: "מחפשים קייטרינג בשרי כשר למהדרין בקריית מלאכי? אנחנו מספקים מגשי אוכל מוכן חם לשבתות חתן, בריתות ואזכרות בכשרות המהודרת ביותר של בד\"ץ הרב מחפוד.",
    synagogues: ["בית כנסת גאולת ישראל", "בית כנסת עזרא הסופר", "בית כנסת לעולי בבל הבן איש חי", "בית כנסת אליהו הנביא", "בית הכנסת המרכזי בית אליהו"],
    neighborhoods: ["כרמי הנדיב", "נחלת הר חב\"ד", "גבעת הסביונים", "נאות הכפר", "הנרקיסים", "קיבוץ גלויות", "המייסדים", "יגאל אלון"],
    neighborSlugs: ["ashkelon", "gedera"]
  },
  {
    slug: "maale-adumim",
    name: "מעלה אדומים",
    deliveryFee: 180,
    minGuests: 30,
    region: "center",
    customHeading: "קייטרינג במעלה אדומים כשר למהדרין בשרי | מגשי אוכל מוכן חם לאירועים",
    customIntro: "שירותי אוכל מוכן במעלה אדומים והסביבה. אנחנו מתמחים באספקת קייטרינג בשרי חם לשבתות חתן, בריתות ואזכרות במעלה אדומים בכשרות המהודרת של בד\"ץ הרב מחפוד.",
    synagogues: ["בית כנסת אור התורה", "בית הכנסת המרכזי", "בית כנסת הבבא סאלי", "בית כנסת אהבת ישראל", "בית כנסת אור זרוע"],
    neighborhoods: ["כיכר יהלום", "הנחלים", "אבני החושן", "מצפה נבו", "מגדים", "צמח השדה", "נופי הסלע", "כלי שיר"],
  }
];

export const PASSOVER_MENU: MenuCategory[] = [
  {
    id: "salads",
    image: "/images/menu/menu-salads-passover.webp",
    name: "סלטים לבחירה",
    limit: 7,
    options: [
      { id: "p_sl1", name: "מטבוחה מרוקאית", description: "" },
      { id: "p_sl2", name: "זעלוק (חציל מבושל)", description: "" },
      { id: "p_sl3", name: "סלק אדום", description: "" },
      { id: "p_sl4", name: "סלט ישראלי", description: "" },
      { id: "p_sl5", name: "גזר חי בלימון", description: "" },
      { id: "p_sl6", name: "חציל מיונז", description: "" },
      { id: "p_sl7", name: "קולסלאו", description: "" },
      { id: "p_sl8", name: "כרוב חמוציות", description: "" },
      { id: "p_sl9", name: "פלפל חריף מטוגן", description: "" },
      { id: "p_sl10", name: "תירס צ'יליאני", description: "" },
    ]
  },
  {
    id: "sides",
    image: "/images/menu/menu-sides-passover.webp",
    name: "תוספות חמות",
    limit: 3,
    options: [
      { id: "p_s1", name: "תפו\"א זעירים אפויים בתנור", description: "" },
      { id: "p_s2", name: "ארטישוק בפטריות", description: "" },
      { id: "p_s3", name: "אפונה וגזר", description: "" },
      { id: "p_s4", name: "שעועית ירוקה", description: "" },
      { id: "p_s5", name: "ירקות מוקפצים", description: "" },
    ]
  },
  {
    id: "intermediates",
    name: "מנות ביניים",
    limit: 2,
    options: [
      { id: "p_in1", name: "מושט ברוטב מרוקאי חריף", description: "" },
      { id: "p_in2", name: "נסיכת הנילוס מרוקאי", description: "" },
      { id: "p_in3", name: "טונה בנוסח מרוקאי", description: "" },
      { id: "p_in4", name: "דג סול מטוגן מרוקאי", description: "" },
      { id: "p_in5", name: "קציצות דגים ברוטב", description: "" },
    ]
  },
  {
    id: "mains",
    image: "/images/real/menu-banner-mains-grill-real.webp",
    name: "מנות עיקריות",
    limit: 2,
    options: [
      { id: "p_m1", name: "צלי בקר ברוטב פטריות", description: "" },
      { id: "p_m2", name: "בקר בנוסח מרוקאי", description: "" },
      { id: "p_m3", name: "פרגיות על האש", description: "" },
      { id: "p_m4", name: "קבב על האש / מטוגן", description: "" },
      { id: "p_m5", name: "חזה עוף על האש", description: "" },
      { id: "p_m6", name: "שניצל עוף פריך", description: "" },
      { id: "p_m7", name: "שוקיים עוף ברוטב / אפוי", description: "" },
      { id: "p_m8", name: "עוף בגריל אפוי (כרעיים)", description: "" },
    ]
  }
];

export const ROSH_HASHANAH_MENU: MenuCategory[] = [
  {
    id: "salads",
    name: "סלטים טריים (9)",
    limit: 9,
    options: [
      { id: "r_sl1", name: "מטבוחה מרוקאית", description: "", image: "/images/dishes/rosh-hashanah-r_sl1.webp" },
      { id: "r_sl2", name: "טחינה", description: "", image: "/images/dishes/rosh-hashanah-r_sl2.webp" },
      { id: "r_sl3", name: "תפוחי אדמה במיונז", description: "", image: "/images/dishes/rosh-hashanah-r_sl3.webp" },
      { id: "r_sl4", name: "סלט אבוקדו עשיר", description: "", image: "/images/dishes/rosh-hashanah-r_sl4.webp" },
      { id: "r_sl5", name: "סלט ביצים קלאסי", description: "", image: "/images/dishes/rosh-hashanah-r_sl5.webp" },
      { id: "r_sl6", name: "סלק מבושל בתיבול ביתי", description: "", image: "/images/dishes/rosh-hashanah-r_sl6.webp" },
      { id: "r_sl7", name: "סלט ירוק", description: "", image: "/images/dishes/rosh-hashanah-r_sl7.webp" },
      { id: "r_sl8", name: "חציל משוחה", description: "", image: "/images/dishes/rosh-hashanah-r_sl8.webp" },
      { id: "r_sl9", name: "טאבולה", description: "", image: "/images/dishes/rosh-hashanah-r_sl9.webp" },
      { id: "r_sl10", name: "סלט גזר בלימון", description: "", image: "/images/dishes/rosh-hashanah-r_sl10.webp" },
      { id: "r_sl11", name: "פלפל חריף קלוי", description: "", image: "/images/dishes/rosh-hashanah-r_sl11.webp" },
    ]
  },
  {
    id: "sides",
    name: "תוספות חמות (4)",
    limit: 4,
    options: [
      { id: "r_s1", name: "אורז לבן עם שקדים", description: "", image: "/images/dishes/rosh-hashanah-r_s1.webp" },
      { id: "r_s2", name: "אורז לבנוני", description: "", image: "/images/dishes/rosh-hashanah-r_s2.webp" },
      { id: "r_s3", name: "אורז אדום", description: "", image: "/images/dishes/rosh-hashanah-r_s3.webp" },
      { id: "r_s4", name: "פסטה פנה ברוטב פסטו", description: "", image: "/images/dishes/rosh-hashanah-r_s4.webp" },
      { id: "r_s5", name: "ברוקולי אפוי", description: "", image: "/images/dishes/rosh-hashanah-r_s5.webp" },
      { id: "r_s6", name: "אפונה וארטישוק", description: "", image: "/images/dishes/rosh-hashanah-r_s6.webp" },
      { id: "r_s7", name: "פרחי כרובית", description: "", image: "/images/dishes/rosh-hashanah-r_s7.webp" },
      { id: "r_s8", name: "אנטיפסטי", description: "", image: "/images/dishes/rosh-hashanah-r_s8.webp" },
      { id: "r_s9", name: "ירקות מוקפצים בסגנון אסייתי", description: "", image: "/images/dishes/rosh-hashanah-r_s9.webp" },
      { id: "r_s10", name: "פירה תפו\"א", description: "", image: "/images/dishes/rosh-hashanah-r_s10.webp" },
    ]
  },
  {
    id: "mains",
    name: "מנות עיקריות (2)",
    limit: 2,
    options: [
      { id: "r_m1", name: "פרגית על האש", description: "", image: "/images/dishes/rosh-hashanah-r_m1.webp" },
      { id: "r_m2", name: "קבב ביתי אמיתי", description: "", image: "/images/dishes/rosh-hashanah-r_m2.webp" },
      { id: "r_m3", name: "קציצות בשר ברוטב עגבניות", description: "", image: "/images/dishes/rosh-hashanah-r_m3.webp" },
      { id: "r_m4", name: "אסאדו ברוטב הבית", description: "", image: "/images/dishes/rosh-hashanah-r_m4.webp" },
      { id: "r_m5", name: "צלי בקר ברוטב פטריות", description: "", image: "/images/dishes/rosh-hashanah-r_m5.webp" },
      { id: "r_m6", name: "בשר ראש ברוטב פיקנטי", description: "", image: "/images/dishes/rosh-hashanah-r_m6.webp" },
      { id: "r_m7", name: "שניצל עוף", description: "", image: "/images/dishes/rosh-hashanah-r_m7.webp" },
      { id: "r_m8", name: "שניצלונים", description: "", image: "/images/dishes/rosh-hashanah-r_m8.webp" },
    ]
  },
  {
    id: "intermediates",
    name: "מנות ביניים (בתוספת של 35 ₪ למנה)",
    limit: 99,
    options: [
      { id: "r_in1", name: "כבדי עוף ברוטב יין", description: "", image: "/images/dishes/rosh-hashanah-r_in1.webp" },
      { id: "r_in2", name: "ארטישוק ממולא בשר", description: "" },
      { id: "r_in3", name: "פילטים עוף בטמפורה", description: "" },
      { id: "r_in4", name: "כבד קצוץ קלאסי", description: "", image: "/images/dishes/rosh-hashanah-r_in4.webp" },
      { id: "r_in5", name: "פסטייה עוף מרוקאית", description: "", image: "/images/dishes/rosh-hashanah-r_in5.webp" },
      { id: "r_in6", name: "סיגר בשר טלה", description: "", image: "/images/dishes/rosh-hashanah-r_in6.webp" },
      { id: "r_in7", name: "סלמון ברוטב מזרחי", description: "", image: "/images/dishes/rosh-hashanah-r_in7.webp" },
      { id: "r_in8", name: "סלמון קראנצ' פיסטוק", description: "", image: "/images/dishes/rosh-hashanah-r_in8.webp" },
      { id: "r_in9", name: "קציצות לברק ברוטב מרוקאי", description: "", image: "/images/dishes/rosh-hashanah-r_in9.webp" },
      { id: "r_in10", name: "דג טונה ברוטב מרוקאי", description: "", image: "/images/dishes/rosh-hashanah-r_in10.webp" },
      { id: "r_in11", name: "ברבוניות מטוגנות", description: "", image: "/images/dishes/rosh-hashanah-r_in11.webp" },
      { id: "r_in12", name: "פילה אמנון מטוגן", description: "", image: "/images/dishes/rosh-hashanah-r_in12.webp" },
    ]
  }
];
