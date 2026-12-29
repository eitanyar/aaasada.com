"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { CATERING_MENU, MenuCategory, Dish } from "../data/catering-content";
import ContactButtons from "./ContactButtons";
import { LEAD_MESSAGES, eventFromParam, eventFromPath, isPhoneComplete, leadSubject, sendLead, shortDate } from "../lib/lead";
import { clearMenu, loadMenu, saveMenu } from "../lib/saved-menu";
import { track } from "../lib/track";
import { useEventParam } from "../lib/useEventParam";
import { CHOOSE_PACKAGE_EVENT } from "./PackageButton";

interface MenuBuilderProps {
  menuData?: MenuCategory[];
  initialBasePrice?: number;
  initialGuests?: number;
  minGuests?: number;
  eventTypesPlaceholder?: string;
  showWhatsApp?: boolean;
  /** Show dish thumbnails. Off by default; on only where the photos are real. */
  showThumbs?: boolean;
  showEventTypeField?: boolean;
  combinedTimingField?: boolean;
  formIntroText?: string;
  ctaText?: string;
  trustText?: string;
  contactPhoneDisplay?: string;
  contactPhoneHref?: string;
  // Add-on category opt-in (e.g. Rosh Hashanah "intermediates" dishes sold as add-ons).
  // Off by default — pass alaCarteCategoryId to activate for a specific menuData category id.
  alaCarteCategoryId?: string;
  alaCartePricePerPortion?: number;
  alaCarteMinPortions?: number;
  alaCartePortionStep?: number;
  // Show the "(בכפולות של 5 בלבד)" note on the guest counter. Off by default so other
  // pages keep their existing copy; enable per page (e.g. Rosh Hashanah) where it applies.
  showMultipleNote?: boolean;
}

// The whole Shabbat (three meals) at one price per guest. Offered wherever the
// event is Shabbat Chatan; the dishes for each meal are settled by phone.
const SHABBAT_EVENT = "שבת חתן";
const PACKAGE_PRICE = 149;
const PACKAGE_NAME = "חבילת 3 סעודות";

const NO_SELECTIONS: Record<string, string[]> = {
  salads: [],
  sides: [],
  mains: [],
  intermediates: [],
  premiumIntermediates: [],
  desserts: [],
};

// Section photos show dishes from that section's own list. A menu can replace
// one with `image` (the Passover menu does, to keep bread and couscous out).
const CATEGORY_IMAGES: Record<string, string> = {
  salads: "/images/real/menu-banner-salads-real.webp",
  sides: "/images/menu/menu-sides.webp",
  mains: "/images/pate_1_final_1-scaled.webp",
  intermediates: "/images/menu/menu-fish.webp",
  premiumIntermediates: "/images/salmon_763x447_webp.webp",
  desserts: "/images/menu/menu-desserts.webp",
};

const getCategoryImageUrl = (category: MenuCategory): string =>
  category.image ?? CATEGORY_IMAGES[category.id] ?? CATEGORY_IMAGES.mains;

export default function MenuBuilder({
  menuData = CATERING_MENU,
  initialBasePrice = 58,
  initialGuests = 30,
  minGuests = 30,
  eventTypesPlaceholder = "סוג האירוע (שבת חתן, ברית, חינה...)",
  showWhatsApp = false,
  showThumbs = false,
  showEventTypeField = true,
  combinedTimingField = false,
  formIntroText = "לאחר בחירת המנות, מלאו את פרטיכם בטופס ובקשותיכם יישלחו אלינו מיידית. נציג טלפוני יחזור אליכם בהקדם לתיאום וסגירת ההזמנה, כולל פרטי המשלוח.",
  ctaText = "שלח פרטים ונציג יחזור אליך",
  trustText,
  contactPhoneDisplay = "052-6090930",
  contactPhoneHref = "tel:0526090930",
  alaCarteCategoryId,
  alaCartePricePerPortion = 35,
  alaCarteMinPortions = 5,
  alaCartePortionStep = 5,
  showMultipleNote = false
}: MenuBuilderProps) {
  const eventParam = useEventParam();
  const pageEvent = eventFromPath(usePathname()) || eventFromParam(eventParam);
  const offersPackage = pageEvent === SHABBAT_EVENT;
  const [wantsPackage, setWantsPackage] = useState(false);
  const isPackage = offersPackage && wantsPackage;
  const [guests, setGuests] = useState<number>(initialGuests);
  const [wasRounded, setWasRounded] = useState(false);
  const guestsRef = useRef<HTMLInputElement>(null);
  const [selections, setSelections] = useState<Record<string, string[]>>(NO_SELECTIONS);
  const [alaCarteQuantities, setAlaCarteQuantities] = useState<Record<string, number>>({});
  // Categories are collapsible; the first one starts open. Closed ones stay in the HTML.
  const [openCats, setOpenCats] = useState<Record<string, boolean>>(() => ({ [menuData[0]?.id ?? ""]: true }));

  const goToCategory = (fromId: string, toId: string | null) => {
    setOpenCats((prev) => ({ ...prev, [fromId]: false, ...(toId ? { [toId]: true } : {}) }));
    // Wait for the closed panel to collapse before measuring the target position
    window.setTimeout(() => {
      document.getElementById(toId ? `menu-cat-${toId}` : "order-summary")?.scrollIntoView({ block: "start" });
    }, 60);
  };

  // Checkout Form States - Defaulting to "form" for kosher phone support
  const [checkoutMethod, setCheckoutMethod] = useState<"whatsapp" | "form">("form");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventType: null as string | null, // null until the visitor edits the page's own event
    eventDate: "",
    eventTime: "",
    notes: "",
    email_confirm: "", // honeypot spam protection
  });
  const eventType = formData.eventType ?? pageEvent;
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [sendFailed, setSendFailed] = useState<boolean>(false);
  const [formError, setFormError] = useState<{ field: string; text: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Selection limits
  const LIMITS = menuData.reduce((acc, cat) => {
    acc[cat.id] = cat.limit;
    return acc;
  }, {} as Record<string, number>);

  const renderCategoryName = (name: string) => {
    const regex = /(\d+)/g;
    const parts = name.split(regex);
    return parts.map((part, index) => {
      if (part.match(/^\d+$/)) {
        return (
          <span 
            key={index} 
            style={{ 
              color: "var(--primary-gold)", 
              fontWeight: "900", 
              fontSize: "1.4rem",
              margin: "0 4px",
              display: "inline-block"
            }}
          >
            {part}
          </span>
        );
      }
      return part;
    });
  };

  const basePricePerGuest = initialBasePrice;

  // The "order the package" button sits in a section above this component
  useEffect(() => {
    const choosePackage = () => setWantsPackage(true);
    window.addEventListener(CHOOSE_PACKAGE_EVENT, choosePackage);
    return () => window.removeEventListener(CHOOSE_PACKAGE_EVENT, choosePackage);
  }, []);

  // Find dish by ID helper
  const findDish = (id: string): Dish | undefined => {
    for (const cat of menuData) {
      const found = cat.options.find((d) => d.id === id);
      if (found) return found;
    }
    return undefined;
  };

  // Handle dish selection change
  const handleToggle = (categoryId: string, dishId: string) => {
    const limit = LIMITS[categoryId] || 99;
    setSelections((prev) => {
      const current = prev[categoryId] || [];
      const isChecked = current.includes(dishId);
      if (isChecked) {
        if (categoryId === alaCarteCategoryId) {
          setAlaCarteQuantities((quantities) => {
            const remainingQuantities = { ...quantities };
            delete remainingQuantities[dishId];
            return remainingQuantities;
          });
        }
        return {
          ...prev,
          [categoryId]: current.filter((id) => id !== dishId),
        };
      } else {
        if (current.length < limit) {
          if (categoryId === alaCarteCategoryId) {
            setAlaCarteQuantities((quantities) => ({
              ...quantities,
              [dishId]: alaCarteMinPortions,
            }));
          }
          return {
            ...prev,
            [categoryId]: [...current, dishId],
          };
        }
      }
      return prev;
    });
  };

  const snapAlaCarteQuantity = (value: number) => {
    if (value <= 0) return 0;
    return Math.max(
      alaCarteMinPortions,
      Math.round(value / alaCartePortionStep) * alaCartePortionStep,
    );
  };

  const updateAlaCarteQuantity = (dishId: string, quantity: number) => {
    setAlaCarteQuantities((quantities) => ({ ...quantities, [dishId]: quantity }));
  };

  const commitAlaCarteQuantity = (dishId: string, quantity: number) => {
    if (quantity <= 0 && alaCarteCategoryId) {
      handleToggle(alaCarteCategoryId, dishId);
      return;
    }
    updateAlaCarteQuantity(dishId, snapAlaCarteQuantity(quantity));
  };

  // Calculations
  const isGuestCountValid = guests >= minGuests;
  const basePrice = guests * basePricePerGuest;
  
  let extraPrice = 0;
  let maxIntermediatePrice = 0;
  let maxMainPrice = 0;

  Object.entries(selections).forEach(([catId, ids]) => {
    if (catId === alaCarteCategoryId) return;
    ids.forEach((id) => {
      const dish = findDish(id);
      if (dish && dish.premiumPrice) {
        if (dish.pricePerGuest) {
          if (catId === "intermediates" || catId === "premiumIntermediates") {
            if (dish.premiumPrice > maxIntermediatePrice) maxIntermediatePrice = dish.premiumPrice;
          } else if (catId === "mains") {
            if (dish.premiumPrice > maxMainPrice) maxMainPrice = dish.premiumPrice;
          } else {
            // Desserts / other stackable
            extraPrice += dish.premiumPrice * guests;
          }
        } else {
          // Flat rate items
          extraPrice += dish.premiumPrice;
        }
      }
    });
  });

  extraPrice += maxIntermediatePrice * guests;
  extraPrice += maxMainPrice * guests;

  const isAlaCarteActive = Boolean(alaCarteCategoryId);
  const alaCarteSelection = alaCarteCategoryId ? (selections[alaCarteCategoryId] || []) : [];
  const isAlaCarteQuantityValid = (quantity: number) => (
    quantity >= alaCarteMinPortions && quantity % alaCartePortionStep === 0
  );
  const hasInvalidAlaCarteQuantity = isAlaCarteActive && alaCarteSelection.some(
    (dishId) => !isAlaCarteQuantityValid(alaCarteQuantities[dishId] ?? 0),
  );
  const alaCarteTotalPortions = alaCarteSelection.reduce(
    (total, dishId) => total + (alaCarteQuantities[dishId] || 0),
    0,
  );
  const alaCarteTotal = alaCarteTotalPortions * alaCartePricePerPortion;
  const alaCarteDetails = alaCarteSelection.map((dishId) => {
    const quantity = alaCarteQuantities[dishId] || 0;
    return {
      dish: findDish(dishId),
      quantity,
      total: quantity * alaCartePricePerPortion,
    };
  }).filter((detail): detail is { dish: Dish; quantity: number; total: number } => Boolean(detail.dish));

  const totalPrice = isPackage ? guests * PACKAGE_PRICE : basePrice + extraPrice + alaCarteTotal;
  const hasSelectedMains = (selections.mains || []).length > 0;
  const canSubmit = isGuestCountValid && !hasInvalidAlaCarteQuantity;

  // Tell the mobile bottom bar how far the order has got, so it can offer a
  // shortcut to the summary once dishes are chosen.
  const selectedCount = Object.values(selections).reduce((sum, ids) => sum + ids.length, 0);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("menu-progress", { detail: { count: isPackage ? 1 : selectedCount, total: totalPrice } }));
  }, [isPackage, selectedCount, totalPrice]);

  // Keep the chosen dishes on this device, so a reload or a second visit does not
  // start from zero. Each price has its own menu, so each has its own saved copy.
  const menuKey = String(basePricePerGuest);
  const [isRestored, setIsRestored] = useState(false);
  const storageReady = useRef(false);

  useEffect(() => {
    // After the first paint: the server HTML always shows an empty menu
    const frame = requestAnimationFrame(() => {
      const saved = loadMenu(menuKey, menuData);
      storageReady.current = true;
      if (!saved) return;
      setSelections({ ...NO_SELECTIONS, ...saved.selections });
      setAlaCarteQuantities(saved.quantities);
      setGuests(Math.max(minGuests, saved.guests));
      setIsRestored(true);
    });
    return () => cancelAnimationFrame(frame);
  }, [menuKey, menuData, minGuests]);

  useEffect(() => {
    if (!storageReady.current) return;
    if (selectedCount === 0) clearMenu(menuKey);
    else saveMenu(menuKey, { guests, selections, quantities: alaCarteQuantities });
  }, [menuKey, selectedCount, guests, selections, alaCarteQuantities]);

  const handleStartOver = () => {
    setSelections(NO_SELECTIONS);
    setAlaCarteQuantities({});
    setGuests(initialGuests);
    setWasRounded(false);
    setIsRestored(false);
  };

  // The number the visitor typed is the number we send. Only menus sold in
  // multiples of 5 are rounded, always up, and the page says so.
  const handleGuestsBlur = () => {
    if (!guests) {
      setGuests(minGuests);
      return;
    }
    if (!showMultipleNote || guests % 5 === 0) return;
    setGuests(Math.ceil(guests / 5) * 5);
    setWasRounded(true);
  };

  const stepGuests = (change: number) => {
    setWasRounded(false);
    setGuests((g) => Math.max(minGuests, g + change));
  };

  // Build the WhatsApp message content
  const generateWhatsAppMessage = () => {
    let text = "שלום! רציתי לקבל הצעת מחיר לקייטרינג בשרי טעם מהודר.\n";
    text += `כמות אורחים: ${guests} איש\n`;
    text += isPackage
      ? `סוג תפריט: ${PACKAGE_NAME}, ₪${PACKAGE_PRICE} לאורח\n\n`
      : `סוג תפריט: תפריט ₪${basePricePerGuest} למנה\n\n`;

    menuData.forEach((category) => {
      if (category.id === alaCarteCategoryId) return;
      const chosenIds = selections[category.id] || [];
      const chosenDishes = chosenIds.map(id => findDish(id)).filter(Boolean) as Dish[];
      if (chosenDishes.length > 0) {
        text += `${category.name.split(" (")[0]}:\n`;
        chosenDishes.forEach((dish) => {
          if (dish.premiumPrice) {
            text += `- ${dish.name} (שדרוג +₪${dish.premiumPrice}${dish.pricePerGuest ? " למנה" : ""})\n`;
          } else {
            text += `- ${dish.name}\n`;
          }
        });
        text += "\n";
      }
    });

    if (isAlaCarteActive && alaCarteDetails.length > 0) {
      text += "מנות ביניים:\n";
      alaCarteDetails.forEach(({ dish, quantity, total }) => {
        text += `- ${dish.name}: ${quantity} מנות × ₪${alaCartePricePerPortion} = ₪${total.toLocaleString()}\n`;
      });
      text += `סה\"כ מנות ביניים: ${alaCarteTotalPortions} מנות = ₪${alaCarteTotal.toLocaleString()}\n\n`;
    }

    text += `💰 סה"כ משוער להזמנה: ₪${totalPrice.toLocaleString()} (לא כולל דמי משלוח שיחושבו בנפרד).\n`;
    text += "נשמח אם תחזרו אליי בהקדם לצורך תיאום וסגירה!";

    return encodeURIComponent(text);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    const url = `https://wa.me/972526090930?text=${generateWhatsAppMessage()}`;
    track("generate_lead", { lead_source: "menu_builder", method: "whatsapp", value: totalPrice, currency: "ILS", guests });
    window.open(url, "_blank");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (formError?.field === name) setFormError(null);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Checked on the button's click (Enter in a field also clicks it), before the
  // browser fires "submit", so lead trackers never count an incomplete form.
  const handleSubmitClick = (e: React.MouseEvent) => {
    const error = !isGuestCountValid
      ? { field: "guests", text: `ההזמנה מתחילה מ-${minGuests} אורחים. כתבו ${minGuests} או יותר.` }
      : hasInvalidAlaCarteQuantity
        ? { field: "quantities", text: `לכל מנת ביניים שנבחרה יש להזין לפחות ${alaCarteMinPortions} מנות ובכפולות של ${alaCartePortionStep}.` }
        : !formData.name.trim()
          ? { field: "name", text: LEAD_MESSAGES.name }
          : !isPhoneComplete(formData.phone)
            ? { field: "phone", text: LEAD_MESSAGES.phone }
            : null;
    setFormError(error);
    if (!error) return;
    e.preventDefault();
    setSendFailed(false);
    if (error.field === "guests") {
      guestsRef.current?.focus();
      return;
    }
    formRef.current?.querySelector<HTMLInputElement>(`[name="${error.field}"]`)?.focus();
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || !formData.name.trim() || !isPhoneComplete(formData.phone) || isSubmitting) return;

    // Honeypot spam protection
    if (formData.email_confirm) {
      console.warn("Spam bot submission blocked.");
      setIsSubmitted(true); // Mock success
      return;
    }

    setIsSubmitting(true);
    setSendFailed(false);

    // Build human readable list of selections for email message body
    let selectionsText = "";
    menuData.forEach((category) => {
      if (category.id === alaCarteCategoryId) return;
      const chosenIds = selections[category.id] || [];
      const chosenDishes = chosenIds.map(id => findDish(id)).filter(Boolean) as Dish[];
      if (chosenDishes.length > 0) {
        selectionsText += `${category.name.split(" (")[0]}:\n`;
        chosenDishes.forEach((dish) => {
          if (dish.premiumPrice) {
            selectionsText += `- ${dish.name} (שדרוג +₪${dish.premiumPrice}${dish.pricePerGuest ? " למנה" : ""})\n`;
          } else {
            selectionsText += `- ${dish.name}\n`;
          }
        });
        selectionsText += "\n";
      }
    });

    if (isAlaCarteActive && alaCarteDetails.length > 0) {
      selectionsText += "מנות ביניים:\n";
      alaCarteDetails.forEach(({ dish, quantity, total }) => {
        selectionsText += `- ${dish.name}: ${quantity} מנות × ₪${alaCartePricePerPortion} = ₪${total.toLocaleString()}\n`;
      });
      selectionsText += `סה\"כ מנות ביניים: ${alaCarteTotalPortions} מנות = ₪${alaCarteTotal.toLocaleString()}\n\n`;
    }

    const order = isPackage
      ? `🍽️ מה הוזמן: ${PACKAGE_NAME} לשבת חתן, ₪${PACKAGE_PRICE} לאורח
את המנות לכל סעודה צריך לתאם בטלפון.
${selectionsText ? `\nמנות שהלקוח סימן לפני שבחר בחבילה (לא חושבו במחיר):\n${selectionsText}` : ""}`
      : `🍽️ פירוט המנות שנבחרו:
${selectionsText || "לא נבחרו מנות\n"}${hasSelectedMains ? "" : "שימו לב: התפריט לא מלא, עוד לא נבחרה מנה עיקרית.\n"}`;

    const fullMessage = `
פנייה חדשה להצעת מחיר עבור ${isPackage ? PACKAGE_NAME : "תפריט מורכב"}:

👤 שם מלא: ${formData.name}
📞 טלפון: ${formData.phone}
🎉 סוג האירוע: ${eventType || "לא צוין"}
📅 תאריך: ${formData.eventDate || "לא צוין"}
⏰ שעה: ${formData.eventTime || "לא צוין"}
👥 כמות אורחים: ${guests} איש
📝 הערות: ${formData.notes.trim() || "אין"}

${order}

💰 סכום משוער לתשלום: ₪${totalPrice.toLocaleString()} (לא כולל דמי משלוח)
    `;

    const sent = await sendLead({
      name: formData.name,
      phone: formData.phone,
      subject: leadSubject(isPackage ? PACKAGE_NAME : hasSelectedMains ? "הזמנת תפריט" : "תפריט לא מלא", formData.name, [
        eventType,
        `${guests} אורחים`,
        shortDate(formData.eventDate),
      ]),
      message: fullMessage,
      email_confirm: formData.email_confirm,
    });

    setIsSubmitting(false);
    if (sent) {
      setIsSubmitted(true);
      track("generate_lead", { lead_source: "menu_builder", method: "form", value: totalPrice, currency: "ILS", guests });
    } else {
      setSendFailed(true);
    }
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      phone: "",
      eventType: null,
      eventDate: "",
      eventTime: "",
      notes: "",
      email_confirm: "",
    });
  };

  return (
    <div className="builder-container" id="menu-builder-app">
      {/* Selection Area */}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
        {isRestored && selectedCount > 0 && !isPackage && (
          <p className="saved-menu-note" role="status">
            שמרנו את המנות שבחרתם בפעם הקודמת.{" "}
            <button type="button" onClick={handleStartOver}>להתחיל מחדש</button>
          </p>
        )}
        {offersPackage && (
          <fieldset className="card guests-card order-choice">
            <legend>מה תרצו להזמין?</legend>
            <label className={`order-choice-option${isPackage ? "" : " is-chosen"}`}>
              <input type="radio" name="orderChoice" checked={!isPackage} onChange={() => setWantsPackage(false)} />
              <span>
                <strong>סעודה אחת</strong>
                <b>₪{basePricePerGuest} לאורח</b>
                <span>בוחרים את המנות כאן, למטה.</span>
              </span>
            </label>
            <label className={`order-choice-option${isPackage ? " is-chosen" : ""}`}>
              <input type="radio" name="orderChoice" checked={isPackage} onChange={() => setWantsPackage(true)} />
              <span>
                <strong>כל השבת, 3 סעודות</strong>
                <b>₪{PACKAGE_PRICE} לאורח</b>
                <span>את המנות בוחרים יחד איתנו בטלפון.</span>
              </span>
            </label>
          </fieldset>
        )}
        {/* Step 1: Guest Counter */}
        <div className="card guests-card">
          <h3 style={{ fontFamily: "var(--font-assistant)", fontWeight: "600", color: "var(--secondary-green)", marginBottom: "10px" }}>
            {offersPackage ? "" : "1. "}כמות האורחים שלכם
          </h3>
          <p style={{ fontSize: "0.95rem", marginBottom: "12px" }}>
            מינימום הזמנה למשלוח אוכל מוכן: <strong>{minGuests} איש</strong>{showMultipleNote ? " (בכפולות של 5 בלבד)" : ""}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              type="button"
              className="btn btn-outline qty-btn"
              aria-label="הפחתת כמות אורחים"
              onClick={() => stepGuests(-5)}
            >
              -
            </button>
            <input
              ref={guestsRef}
              type="number"
              inputMode="numeric"
              min={minGuests}
              step={showMultipleNote ? 5 : 1}
              value={guests}
              onChange={(e) => {
                setWasRounded(false);
                setGuests(parseInt(e.target.value) || 0);
                if (formError?.field === "guests") setFormError(null);
              }}
              onBlur={handleGuestsBlur}
              aria-invalid={!isGuestCountValid}
              aria-describedby={isGuestCountValid ? undefined : "guests-error"}
              aria-label={showMultipleNote ? "כמות אורחים (בכפולות של 5)" : "כמות אורחים"}
              className="qty-input"
            />
            <button
              type="button"
              className="btn btn-outline qty-btn"
              aria-label="הוספת כמות אורחים"
              onClick={() => stepGuests(5)}
            >
              +
            </button>
          </div>
          {!isGuestCountValid && (
            <p className="guests-error" id="guests-error" role="status">
              ההזמנה מתחילה מ-{minGuests} אורחים. כתבו {minGuests} או יותר.
            </p>
          )}
          {wasRounded && isGuestCountValid && (
            <p className="guests-rounded" role="status">עיגלנו ל-{guests}, כי ההזמנה היא בכפולות של 5.</p>
          )}
        </div>

        {/* Step 2: Food Categories Selection */}
        {!isPackage && menuData.map((category) => {
          const isUnlimited = LIMITS[category.id] === 99;
          const isAlaCarteCategory = category.id === alaCarteCategoryId;
          const currentSelection = selections[category.id] || [];
          const reachedLimit = !isUnlimited && currentSelection.length >= LIMITS[category.id];
          const bannerImg = getCategoryImageUrl(category);

          const catIndex = menuData.findIndex((c) => c.id === category.id);
          const nextCategory = menuData[catIndex + 1];

          return (
            <details
              key={category.id}
              id={`menu-cat-${category.id}`}
              className="menu-cat"
              open={!!openCats[category.id]}
              onToggle={(e) => {
                const isOpen = e.currentTarget.open;
                setOpenCats((prev) => (!!prev[category.id] === isOpen ? prev : { ...prev, [category.id]: isOpen }));
              }}
            >
              {/* Category Header Slim Banner (click to open or close) */}
              <summary
                style={{
                  height: "80px",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 var(--spacing-md)",
                  marginBottom: "var(--spacing-md)",
                  borderBottom: "2px solid var(--primary-gold)",
                  zIndex: 1
                }}
              >
                {/* Lazy Loaded Banner Image */}
                <img
                  src={bannerImg}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    zIndex: -2
                  }}
                />
                {/* Gradient Overlay */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "linear-gradient(to left, rgba(30, 45, 20, 0.94) 50%, rgba(30, 45, 20, 0.42) 100%)",
                    zIndex: -1
                  }}
                />
                <h3 style={{ margin: 0, fontFamily: "var(--font-assistant)", fontWeight: "700", color: "#ffffff", fontSize: "1.2rem", textShadow: "1px 1px 3px rgba(0,0,0,0.5)", position: "relative", zIndex: 2 }}>
                  {renderCategoryName(category.name)}
                </h3>
                {isAlaCarteCategory && (
                  <span className="menu-cat-terms" style={{ fontSize: "0.85rem", fontWeight: "bold", color: "var(--primary-gold)", position: "relative", zIndex: 2 }}>
                    ₪{alaCartePricePerPortion} למנה · מינימום {alaCarteMinPortions} · בכפולות של {alaCartePortionStep}
                  </span>
                )}
                {!isUnlimited && (
                  <span style={{
                    fontSize: "0.85rem",
                    fontWeight: "bold",
                    backgroundColor: reachedLimit ? "var(--secondary-green)" : "var(--primary-gold)",
                    color: reachedLimit ? "#ffffff" : "#1e392a",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
                    position: "relative",
                    zIndex: 2
                  }}>
                    נבחרו {currentSelection.length} מתוך {LIMITS[category.id]}
                  </span>
                )}
                {isUnlimited && !isAlaCarteCategory && currentSelection.length > 0 && (
                  <span className="menu-cat-count">נבחרו {currentSelection.length}</span>
                )}
                <svg className="menu-cat-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </summary>

              {/* Add-on note (opt-in): each selected add-on has its own portion quantity. */}
              {category.id === alaCarteCategoryId && (
                <div style={{ padding: "0 var(--spacing-md)", marginBottom: "var(--spacing-md)" }}>
                  <div style={{
                    fontSize: "0.9rem",
                    fontWeight: "600",
                    color: "var(--secondary-green)",
                    backgroundColor: "rgba(245,158,11,0.08)",
                    border: "1px solid rgba(245,158,11,0.3)",
                    borderRadius: "var(--border-radius-sm)",
                    padding: "10px 14px",
                    lineHeight: "1.5"
                  }}>
                    {alaCartePricePerPortion} ₪ למנה · מינימום {alaCarteMinPortions} מנות · בכפולות של {alaCartePortionStep}. בחרו כמות נפרדת לכל מנה.
                  </div>
                </div>
              )}

              {/* Options Grid container with padding */}
              <div className="menu-cat-body">
                <div className="dish-grid">
                  {category.options.map((dish) => {
                    const isChecked = currentSelection.includes(dish.id);
                    const isDisable = !isUnlimited && !isChecked && reachedLimit;

                    return (
                      <div
                        key={dish.id}
                        className={`dish-option${isChecked ? " is-checked" : ""}${isDisable ? " is-disabled" : ""}`}
                        onClick={() => !isDisable && handleToggle(category.id, dish.id)}
                      >
                        <input
                          type="checkbox"
                          aria-label={dish.name}
                          checked={isChecked}
                          disabled={isDisable}
                          onChange={() => {}} // handled by parent onClick
                        />
                        {showThumbs && dish.image && (
                          <img
                            src={dish.image}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="dish-thumb"
                          />
                        )}
                        <div className="dish-details">
                          <span className="dish-title">
                            {dish.name}
                            {dish.isPremium && (
                              <strong style={{ color: "var(--accent-terracotta)", marginRight: "6px" }}>
                                (+₪{dish.premiumPrice}{dish.pricePerGuest ? " למנה" : ""})
                              </strong>
                            )}
                          </span>
                          <span className="dish-desc">{dish.description}</span>
                          {category.id === alaCarteCategoryId && isChecked && (
                            <label
                              onClick={(event) => event.stopPropagation()}
                              style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "10px", fontWeight: "600" }}
                            >
                              כמות מנות:
                              <button
                                type="button"
                                className="btn btn-outline"
                                aria-label={`הפחתת כמות עבור ${dish.name}`}
                                style={{ width: "32px", height: "32px", padding: 0 }}
                                onClick={() => commitAlaCarteQuantity(dish.id, (alaCarteQuantities[dish.id] || 0) - alaCartePortionStep)}
                              >
                                -
                              </button>
                              <input
                                type="number"
                                min={0}
                                step={alaCartePortionStep}
                                value={alaCarteQuantities[dish.id] || 0}
                                aria-label={`כמות מנות עבור ${dish.name}`}
                                onChange={(event) => updateAlaCarteQuantity(dish.id, parseInt(event.target.value) || 0)}
                                onBlur={(event) => commitAlaCarteQuantity(dish.id, parseInt(event.target.value) || 0)}
                                style={{ width: "60px", height: "32px", textAlign: "center" }}
                              />
                              <button
                                type="button"
                                className="btn btn-outline"
                                aria-label={`הוספת כמות עבור ${dish.name}`}
                                style={{ width: "32px", height: "32px", padding: 0 }}
                                onClick={() => commitAlaCarteQuantity(dish.id, (alaCarteQuantities[dish.id] || 0) + alaCartePortionStep)}
                              >
                                +
                              </button>
                              <span>₪{((alaCarteQuantities[dish.id] || 0) * alaCartePricePerPortion).toLocaleString()}</span>
                            </label>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <button
                  type="button"
                  className="btn btn-secondary menu-cat-next"
                  onClick={() => goToCategory(category.id, nextCategory ? nextCategory.id : null)}
                >
                  {nextCategory ? `המשך: ${nextCategory.name.split(" (")[0]}` : "לסיכום ההזמנה"}
                </button>
              </div>
            </details>
          );
        })}
      </div>

      {/* Summary Sidebar */}
      <div className="summary-column">
        <div className="summary-sidebar" id="order-summary">
          <h3 style={{ fontSize: "1.4rem", marginBottom: "15px", fontFamily: "var(--font-assistant)" }}>סיכום ההזמנה שלכם</h3>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", margin: "15px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>כמות מנות:</span>
              <strong>{guests} אורחים</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{isPackage ? "מחיר לאורח:" : "מחיר בסיס למנה:"}</span>
              <strong>₪{isPackage ? PACKAGE_PRICE : basePricePerGuest}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "10px" }}>
              <span>{isPackage ? "כל השבת, 3 סעודות:" : "אוכל מוכן (בסיס):"}</span>
              <strong>₪{(isPackage ? totalPrice : basePrice).toLocaleString()}</strong>
            </div>

            {isPackage && (
              <p className="summary-note">
                את המנות לכל סעודה נבחר יחד בטלפון.{selectedCount > 0 && " נקבל גם את המנות שכבר סימנתם."}
              </p>
            )}

            {!isPackage && selectedCount > 0 && (
              <ul className="summary-picks">
                {menuData.map((category) => {
                  const chosen = selections[category.id] || [];
                  if (category.id === alaCarteCategoryId || chosen.length === 0) return null;
                  return (
                    <li key={category.id}>
                      <span>
                        <strong>{category.name.split(" (")[0]}</strong>
                        {category.limit < 99 && <span dir="ltr">{chosen.length}/{category.limit}</span>}
                      </span>
                      <span>{chosen.map((id) => findDish(id)?.name).filter(Boolean).join(", ")}</span>
                    </li>
                  );
                })}
              </ul>
            )}

            {!isPackage && extraPrice > 0 && (
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "10px" }}>
                <span>שדרוגים ותוספות:</span>
                <strong>₪{extraPrice.toLocaleString()}</strong>
              </div>
            )}

            {isAlaCarteActive && alaCarteDetails.length > 0 && (
              <div style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <span>מנות ביניים: {alaCarteTotalPortions} מנות × ₪{alaCartePricePerPortion}</span>
                  <strong>₪{alaCarteTotal.toLocaleString()}</strong>
                </div>
                {alaCarteDetails.map(({ dish, quantity, total }) => (
                  <div key={dish.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem" }}>
                    <span>{dish.name}: {quantity} מנות × ₪{alaCartePricePerPortion}</span>
                    <span>₪{total.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "1.3rem", padding: "10px 0", color: "var(--primary-gold)" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span>סה&quot;כ משוער להזמנה:</span>
                <span className="summary-note">לא כולל דמי משלוח</span>
              </div>
              <strong>₪{totalPrice.toLocaleString()}</strong>
            </div>
            <p className="summary-note">
                <strong>עלות משלוח תיקבע בשיחת ההזמנה</strong> בהתאם לאזור ושעת ההגעה הנדרשת.
              </p>
          </div>

          {!isPackage && !hasSelectedMains && !isSubmitted && (
            <div className="builder-hint">
              עוד לא בחרתם מנה עיקרית. אפשר לשלוח גם ככה, ונשלים את התפריט בטלפון.
            </div>
          )}

          {hasInvalidAlaCarteQuantity && (
            <div style={{
              backgroundColor: "rgba(252, 165, 165, 0.15)",
              border: "1px solid #fca5a5",
              color: "#fca5a5",
              padding: "10px",
              borderRadius: "var(--border-radius-sm)",
              fontSize: "0.9rem",
              marginBottom: "15px",
              textAlign: "center"
            }}>
              לכל מנת ביניים שנבחרה יש להזין לפחות {alaCarteMinPortions} מנות ובכפולות של {alaCartePortionStep}.
            </div>
          )}

          {isSubmitted ? (
            <div className="lead-success-card" style={{
              backgroundColor: "var(--secondary-green-light)",
              border: "1px solid var(--secondary-green)",
              borderRadius: "var(--border-radius-sm)",
              padding: "15px",
              color: "var(--text-dark)",
              textAlign: "center",
              animation: "fadeIn 0.3s ease-in-out"
            }}>
              <div style={{ fontSize: "2rem", marginBottom: "8px" }}>✓</div>
              <h4 style={{ margin: "0 0 10px 0", color: "var(--secondary-green)", fontWeight: "bold" }}>הבקשה נשלחה בהצלחה!</h4>
              <p style={{ fontSize: "0.9rem", margin: "0 0 12px 0", lineHeight: "1.5" }}>
                תודה, <strong>{formData.name}</strong>. פרטי ההזמנה שלך נקלטו במערכת. נציג טלפוני מטעם &quot;טעם מהודר&quot; יחזור אליך בהקדם למספר <strong>{formData.phone}</strong> לצורך תיאום וסגירת האירוע.
              </p>
              <p style={{ fontSize: "0.9rem", margin: "0 0 10px 0" }}>מעדיפים לדבר עכשיו? הנה הטלפון והוואטסאפ שלנו.</p>
              <ContactButtons place="menu-sent" />
              <button
                type="button"
                className="btn btn-outline"
                style={{ width: "100%", padding: "8px", borderColor: "var(--secondary-green)", color: "var(--secondary-green)" }}
                onClick={handleResetForm}
              >
                עדכון פרטים / שליחה חוזרת
              </button>
            </div>
          ) : (
            <div style={{ marginTop: "15px" }}>
              {showWhatsApp && (
                <div style={{
                  display: "flex",
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: "var(--border-radius-sm)",
                  padding: "4px",
                  marginBottom: "15px",
                  border: "1px solid rgba(255,255,255,0.15)"
                }}>
                  <button
                    type="button"
                    onClick={() => setCheckoutMethod("whatsapp")}
                    style={{
                      flex: 1,
                      padding: "10px",
                      background: checkoutMethod === "whatsapp" ? "#25D366" : "transparent",
                      color: checkoutMethod === "whatsapp" ? "#fff" : "#25D366",
                      border: checkoutMethod === "whatsapp" ? "none" : "1.5px solid #25D366",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold",
                      fontSize: "0.95rem",
                      transition: "all 0.2s ease",
                      marginLeft: "8px",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px"
                    }}
                  >
                    וואטסאפ <span style={{ fontSize: "0.7rem", backgroundColor: checkoutMethod === "whatsapp" ? "rgba(255, 255, 255, 0.2)" : "rgba(37, 211, 102, 0.15)", padding: "2px 6px", borderRadius: "10px", fontWeight: "bold" }}>מהיר בקליק!</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCheckoutMethod("form")}
                    style={{
                      flex: 1,
                      padding: "10px",
                      background: checkoutMethod === "form" ? "var(--primary-gold)" : "transparent",
                      color: checkoutMethod === "form" ? "#1e392a" : "#fff",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      fontWeight: "bold",
                      fontSize: "0.95rem",
                      transition: "all 0.2s ease"
                    }}
                  >
                    טלפון חוזר
                  </button>
                </div>
              )}

              {showWhatsApp && (
                <div
                  style={{
                    display: checkoutMethod === "whatsapp" ? "flex" : "none",
                    flexDirection: "column",
                    gap: "10px"
                  }}
                >
                  {/* How it works for WhatsApp */}
                  <p style={{
                    fontSize: "0.85rem",
                    color: "#cbd5e1",
                    margin: "0 0 10px 0",
                    lineHeight: "1.5",
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    padding: "10px 12px",
                    borderRadius: "4px",
                    borderRight: "3px solid #25D366",
                    textAlign: "right"
                  }}>
                    <strong>איך זה עובד?</strong> כל המנות והבחירות שלכם יישלחו אלינו בקליק אחד לנייד מיד עם המעבר לאפליקציית וואטסאפ (ללא צורך בהקלדה ידנית של התפריט).
                  </p>
                  <button
                    onClick={handleWhatsAppSubmit}
                    disabled={!canSubmit}
                    className="btn btn-whatsapp"
                    style={{
                      width: "100%",
                      padding: "14px",
                      fontSize: "1.15rem",
                      opacity: !canSubmit ? 0.6 : 1,
                      cursor: !canSubmit ? "not-allowed" : "pointer"
                    }}
                  >
                    שלחו תפריט בוואטסאפ לתיאום
                  </button>
                </div>
              )}

              <form
                id="menu-lead-form"
                ref={formRef}
                onSubmit={handleFormSubmit}
                style={{
                  display: (!showWhatsApp || checkoutMethod === "form") ? "flex" : "none",
                  flexDirection: "column",
                  gap: "12px"
                }}
              >
                {/* How it works for Form */}
                <p className="summary-note">
                  <strong>איך זה עובד?</strong> {isPackage ? "כתבו שם וטלפון ושלחו. נחזור אליכם לבחור את המנות ולתאם משלוח." : formIntroText}
                </p>
                {/* Honeypot field - invisible to users, autocomplete off, tabIndex -1 */}
                <div style={{ display: "none" }} aria-hidden="true">
                  <input
                    type="text"
                    name="email_confirm"
                    value={formData.email_confirm}
                    onChange={handleInputChange}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-label="אישור אימייל"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="שם מלא *"
                    required
                    aria-label="שם מלא"
                    aria-invalid={formError?.field === "name"}
                    aria-describedby={formError?.field === "name" ? "builder-form-error" : undefined}
                    className="builder-form-input"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="מספר טלפון לתיאום *"
                    required
                    aria-label="מספר טלפון לתיאום"
                    aria-invalid={formError?.field === "phone"}
                    aria-describedby={formError?.field === "phone" ? "builder-form-error" : undefined}
                    className="builder-form-input"
                  />
                </div>
                {showEventTypeField && (
                  <div>
                    <input
                      type="text"
                      name="eventType"
                      value={eventType}
                      onChange={handleInputChange}
                      placeholder={eventTypesPlaceholder}
                      aria-label="סוג האירוע"
                      className="builder-form-input"
                    />
                  </div>
                )}
                {combinedTimingField ? (
                  <div>
                    <input
                      type="text"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleInputChange}
                      placeholder="מתי דרוש האוכל? (תאריך ושעה)"
                      aria-label="מתי דרוש האוכל"
                      className="builder-form-input"
                    />
                  </div>
                ) : (
                  <div style={{ display: "flex", gap: "8px" }}>
                    <label className="builder-date-field">
                      <span>תאריך האירוע</span>
                      <input
                        type="date"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        className="builder-form-input"
                      />
                    </label>
                    <input
                      type="text"
                      name="eventTime"
                      value={formData.eventTime}
                      onChange={handleInputChange}
                      placeholder="זמן / שעה"
                      aria-label="זמן או שעת האירוע"
                      style={{ flex: 1, alignSelf: "flex-end" }}
                      className="builder-form-input"
                    />
                  </div>
                )}
                <label className="builder-date-field">
                  <span>משהו שחשוב שנדע? (לא חובה)</span>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={2}
                    maxLength={500}
                    placeholder="למשל: אלרגיה או בקשה מיוחדת"
                    className="builder-form-input"
                  />
                </label>
                {(formError || sendFailed) && (
                  <p className="builder-form-error" id="builder-form-error" role="alert">
                    {formError ? formError.text : LEAD_MESSAGES.failed}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  onClick={handleSubmitClick}
                  className="btn builder-submit"
                >
                  {isSubmitting ? "שולחים..." : ctaText}
                </button>
                {sendFailed && <ContactButtons place="menu-failed" />}
                <p className="summary-note builder-consent">
                  בשליחת הטופס אתם מאשרים את <a href="/privacy" target="_blank">מדיניות הפרטיות</a>.
                </p>

                {!showWhatsApp && (
                  <a
                    href={contactPhoneHref}
                    style={{
                      textAlign: "center",
                      fontSize: "0.85rem",
                      color: "#cbd5e1",
                      textDecoration: "underline"
                    }}
                  >
                    מעדיפים לדבר עכשיו? חייגו {contactPhoneDisplay}
                  </a>
                )}

                {trustText && (
                  <p style={{
                    textAlign: "center",
                    fontSize: "0.78rem",
                    color: "#94a3b8",
                    margin: "0"
                  }}>
                    {trustText}
                  </p>
                )}
              </form>

              <button
                onClick={() => window.print()}
                type="button"
                className="builder-print"
              >
                הדפסה של התפריט / שמירה כ-PDF
              </button>
            </div>
          )}
        </div>

        {/* Offline Print Layout Overlay (Hidden in screen media, shown only in print) */}
        <div className="print-only" style={{ display: "none" }}>
          <h2>טופס סיכום הזמנה - קייטרינג טעם מהודר</h2>
          {isPackage && <p>{PACKAGE_NAME}, ₪{PACKAGE_PRICE} לאורח</p>}
          <p>כמות אורחים: {guests}</p>
          <p>מחיר מתוכנן: ₪{totalPrice.toLocaleString()}</p>
          <hr />
          {menuData.map((category) => {
            if (category.id === alaCarteCategoryId) return null;
            const chosenIds = selections[category.id] || [];
            if (chosenIds.length === 0) return null;
            return (
              <div key={category.id}>
                <h3>{category.name.split(" (")[0]}:</h3>
                <ul>
                  {chosenIds.map((id) => (
                    <li key={id}>- {findDish(id)?.name}</li>
                  ))}
                </ul>
              </div>
            );
          })}
          {isAlaCarteActive && alaCarteDetails.length > 0 && (
            <div>
              <h3>מנות ביניים:</h3>
              <ul>
                {alaCarteDetails.map(({ dish, quantity, total }) => (
                  <li key={dish.id}>- {dish.name}: {quantity} מנות × ₪{alaCartePricePerPortion} = ₪{total.toLocaleString()}</li>
                ))}
              </ul>
              <p>סה&quot;כ מנות ביניים: {alaCarteTotalPortions} מנות = ₪{alaCarteTotal.toLocaleString()}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
