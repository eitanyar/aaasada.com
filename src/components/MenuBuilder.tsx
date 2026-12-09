"use client";

import React, { useEffect, useState } from "react";
import { CATERING_MENU, MenuCategory, Dish } from "../data/catering-content";
import { track } from "../lib/track";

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

const getCategoryImageUrl = (categoryId: string): string => {
  switch (categoryId) {
    case "salads":
      return "/images/real/menu-banner-salads-real.webp";
    case "sides":
      return "/images/real/menu-banner-sides-real.webp";
    case "mains":
      return "/images/real/menu-banner-mains-grill-real.webp";
    case "intermediates":
      return "/images/real/menu-banner-intermediates-real.webp";
    case "premiumIntermediates":
      return "/images/real/menu-banner-premium-real.webp";
    case "desserts":
      return "/images/dessert_763x447_webp.webp";
    default:
      return "/images/real/menu-banner-mains-real.webp";
  }
};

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
  const [guests, setGuests] = useState<number>(initialGuests);
  const [selections, setSelections] = useState<Record<string, string[]>>({
    salads: [],
    sides: [],
    mains: [],
    intermediates: [],
    premiumIntermediates: [],
    desserts: [],
  });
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
    eventType: "",
    eventDate: "",
    eventTime: "",
    email_confirm: "", // honeypot spam protection
  });
  const [privacyAccepted, setPrivacyAccepted] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>("");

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

  const totalPrice = basePrice + extraPrice + alaCarteTotal;
  const hasSelectedMains = (selections.mains || []).length > 0;
  const canSubmit = isGuestCountValid && hasSelectedMains && !hasInvalidAlaCarteQuantity;

  // Tell the mobile bottom bar how far the order has got, so it can offer a
  // shortcut to the summary once dishes are chosen.
  const selectedCount = Object.values(selections).reduce((sum, ids) => sum + ids.length, 0);
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("menu-progress", { detail: { count: selectedCount, total: totalPrice } }));
  }, [selectedCount, totalPrice]);

  // Build the WhatsApp message content
  const generateWhatsAppMessage = () => {
    let text = "שלום! רציתי לקבל הצעת מחיר לקייטרינג בשרי טעם מהודר.\n";
    text += `כמות אורחים: ${guests} איש\n`;
    text += `סוג תפריט: תפריט ₪${basePricePerGuest} למנה\n\n`;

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || !formData.name || !formData.phone || !privacyAccepted || isSubmitting) return;

    // Honeypot spam protection
    if (formData.email_confirm) {
      console.warn("Spam bot submission blocked.");
      setIsSubmitted(true); // Mock success
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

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

    const fullMessage = `
פנייה חדשה להצעת מחיר עבור תפריט מורכב:

👤 שם מלא: ${formData.name}
📞 טלפון: ${formData.phone}
🎉 סוג האירוע: ${formData.eventType || "לא צוין"}
📅 תאריך: ${formData.eventDate || "לא צוין"}
⏰ שעה: ${formData.eventTime || "לא צוין"}
👥 כמות אורחים: ${guests} איש

🍽️ פירוט המנות שנבחרו:
${selectionsText}

💰 סכום משוער לתשלום: ₪${totalPrice.toLocaleString()} (לא כולל דמי משלוח)
    `;

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          subject: `הצעת מחיר חדשה לקייטרינג - ${formData.name}`,
          message: fullMessage,
          email_confirm: formData.email_confirm,
        }),
      });
      
      const result = await response.json();
      if (response.ok && result.success) {
        setIsSubmitted(true);
        track("generate_lead", { lead_source: "menu_builder", method: "form", value: totalPrice, currency: "ILS", guests });
      } else {
        setSubmitError(result.message || "שגיאה בשליחת הטופס. אנא נסו שוב או התקשרו ישירות.");
      }
    } catch (err) {
      console.error("Error submitting lead:", err);
      // Fallback for local simulation if /api/submit does not exist (e.g. Next.js local dev port 3000)
      if (process.env.NODE_ENV === "development") {
        console.log("Lead Submitted (Local Dev Fallback Simulation):", {
          guests,
          selections,
          totalPrice,
          ...formData,
          fullMessage
        });
        setTimeout(() => {
          setIsSubmitted(true);
          setIsSubmitting(false);
        }, 800);
        return;
      }
      setSubmitError("שגיאת תקשורת עם השרת. אנא ודאו שאתם מחוברים לאינטרנט ונסו שוב.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      phone: "",
      eventType: "",
      eventDate: "",
      eventTime: "",
      email_confirm: "",
    });
  };

  return (
    <div className="builder-container" id="menu-builder-app">
      {/* Selection Area */}
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-md)" }}>
        {/* Step 1: Guest Counter */}
        <div className="card" style={{ borderRight: "4px solid var(--primary-gold)" }}>
          <h3 style={{ fontFamily: "sans-serif", fontWeight: "600", color: "var(--secondary-green)", marginBottom: "10px" }}>
            1. כמות האורחים שלכם
          </h3>
          <p style={{ fontSize: "0.95rem", marginBottom: "12px" }}>
            מינימום הזמנה למשלוח אוכל מוכן: <strong>{minGuests} איש</strong>{showMultipleNote ? " (בכפולות של 5 בלבד)" : ""}
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              type="button"
              className="btn btn-outline"
              style={{ width: "40px", height: "40px", padding: 0 }}
              onClick={() => setGuests((g) => Math.max(minGuests, g - 5))}
            >
              -
            </button>
            <input
              type="number"
              min={minGuests}
              step={5}
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value) || 0)}
              onBlur={(e) => {
                const raw = parseInt(e.target.value) || minGuests;
                const snapped = Math.max(minGuests, Math.round(raw / 5) * 5);
                setGuests(snapped);
              }}
              aria-label={showMultipleNote ? "כמות אורחים (בכפולות של 5)" : "כמות אורחים"}
              style={{
                width: "80px",
                height: "40px",
                textAlign: "center",
                fontSize: "1.2rem",
                fontWeight: "bold",
                borderRadius: "var(--border-radius-sm)",
                border: "1px solid var(--border-color)",
              }}
            />
            <button
              type="button"
              className="btn btn-outline"
              style={{ width: "40px", height: "40px", padding: 0 }}
              onClick={() => setGuests((g) => g + 5)}
            >
              +
            </button>
          </div>
          {!isGuestCountValid && (
            <div style={{ color: "var(--accent-terracotta)", marginTop: "10px", fontWeight: "600", fontSize: "0.9rem" }}>
              לתשומת לבכם: מינימום הזמנה לקייטרינג מוכן הוא {minGuests} אורחים.
            </div>
          )}
        </div>

        {/* Step 2: Food Categories Selection */}
        {menuData.map((category) => {
          const isUnlimited = LIMITS[category.id] === 99;
          const isAlaCarteCategory = category.id === alaCarteCategoryId;
          const currentSelection = selections[category.id] || [];
          const reachedLimit = !isUnlimited && currentSelection.length >= LIMITS[category.id];
          const bannerImg = getCategoryImageUrl(category.id);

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
                    background: "linear-gradient(to left, rgba(30, 45, 20, 0.95) 45%, rgba(30, 45, 20, 0.45) 100%)",
                    zIndex: -1
                  }}
                />
                <h3 style={{ margin: 0, fontFamily: "sans-serif", fontWeight: "700", color: "#ffffff", fontSize: "1.2rem", textShadow: "1px 1px 3px rgba(0,0,0,0.5)", position: "relative", zIndex: 2 }}>
                  {renderCategoryName(category.name)}
                </h3>
                {isAlaCarteCategory && (
                  <span style={{ fontSize: "0.85rem", fontWeight: "bold", color: "var(--primary-gold)", position: "relative", zIndex: 2 }}>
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
              <div style={{ padding: "0 var(--spacing-md)" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "12px" }}>
                  {category.options.map((dish) => {
                    const isChecked = currentSelection.includes(dish.id);
                    const isDisable = !isUnlimited && !isChecked && reachedLimit;

                    return (
                      <div
                        key={dish.id}
                        className="dish-option"
                        style={{
                          border: isChecked ? "1.5px solid var(--secondary-green)" : "1px solid var(--border-color)",
                          backgroundColor: isChecked ? "var(--secondary-green-light)" : "transparent",
                          opacity: isDisable ? 0.6 : 1,
                        }}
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
      <div>
        <div className="summary-sidebar" id="order-summary">
          <h3 style={{ fontSize: "1.4rem", marginBottom: "15px", fontFamily: "sans-serif" }}>סיכום ההזמנה שלכם</h3>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", margin: "15px 0" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>כמות מנות:</span>
              <strong>{guests} אורחים</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>מחיר בסיס למנה:</span>
              <strong>₪{basePricePerGuest}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "10px" }}>
              <span>אוכל מוכן (בסיס):</span>
              <strong>₪{basePrice.toLocaleString()}</strong>
            </div>

            {extraPrice > 0 && (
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
                <span style={{
                  fontSize: "0.72rem",
                  fontWeight: "600",
                  color: "#f59e0b",
                  backgroundColor: "rgba(245,158,11,0.12)",
                  border: "1px solid rgba(245,158,11,0.35)",
                  borderRadius: "4px",
                  padding: "2px 7px",
                  letterSpacing: "0.02em",
                  display: "inline-block",
                  width: "fit-content"
                }}>לא כולל דמי משלוח</span>
              </div>
              <strong>₪{totalPrice.toLocaleString()}</strong>
            </div>
            <div style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "8px",
              backgroundColor: "rgba(245,158,11,0.07)",
              border: "1px solid rgba(245,158,11,0.25)",
              borderRight: "3px solid #f59e0b",
              borderRadius: "4px",
              padding: "9px 12px",
              margin: "0"
            }}>
              <p style={{ fontSize: "0.82rem", color: "#d4b97a", margin: 0, lineHeight: "1.55" }}>
                <strong>עלות משלוח תיקבע בשיחת ההזמנה</strong> בהתאם לאזור ושעת ההגעה הנדרשת.
              </p>
            </div>
          </div>

          {!hasSelectedMains && (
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
              יש לבחור לפחות מנה עיקרית אחת להמשך תיאום ההזמנה.
              <a href="#contact-section" className="builder-callback-link">
                עוד לא בחרתם מנות? השאירו טלפון ונחזור אליכם
              </a>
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
                onSubmit={handleFormSubmit}
                style={{
                  display: (!showWhatsApp || checkoutMethod === "form") ? "flex" : "none",
                  flexDirection: "column",
                  gap: "12px"
                }}
              >
                {/* How it works for Form */}
                <p style={{
                  fontSize: "0.85rem",
                  color: "#cbd5e1",
                  margin: "0 0 10px 0",
                  lineHeight: "1.5",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  padding: "10px 12px",
                  borderRadius: "4px",
                  borderRight: "3px solid var(--primary-gold)",
                  textAlign: "right"
                }}>
                  <strong>איך זה עובד?</strong> {formIntroText}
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
                    className="builder-form-input"
                  />
                </div>
                {showEventTypeField && (
                  <div>
                    <input
                      type="text"
                      name="eventType"
                      value={formData.eventType}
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
                {/* Privacy Consent Checkbox */}
                <div style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginTop: "4px", textAlign: "right" }}>
                  <input
                    type="checkbox"
                    id="privacy-consent"
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    required
                    style={{ marginTop: "4px", width: "16px", height: "16px", cursor: "pointer", accentColor: "var(--primary-gold)" }}
                  />
                  <label htmlFor="privacy-consent" style={{ fontSize: "0.88rem", color: "#e2e8f0", cursor: "pointer", lineHeight: "1.4" }}>
                    אני מסכים/ה ל<a href="/privacy" target="_blank" style={{ color: "var(--primary-gold)", textDecoration: "underline" }}>מדיניות הפרטיות ותנאי השימוש</a> ומאשר/ת יצירת קשר לצורך הצעת מחיר. *
                  </label>
                </div>

                {submitError && (
                  <div style={{
                    color: "var(--accent-terracotta)",
                    fontSize: "0.85rem",
                    fontWeight: "bold",
                    textAlign: "center"
                  }}>
                    {submitError}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={!canSubmit || !formData.name || !formData.phone || !privacyAccepted || isSubmitting}
                  className="btn"
                  style={{
                    width: "100%",
                    padding: "12px",
                    fontSize: "1.1rem",
                    backgroundColor: "var(--primary-gold)",
                    color: "#1e392a",
                    fontWeight: "bold",
                    opacity: (!canSubmit || !formData.name || !formData.phone || !privacyAccepted || isSubmitting) ? 0.6 : 1,
                    cursor: (!canSubmit || !formData.name || !formData.phone || !privacyAccepted || isSubmitting) ? "not-allowed" : "pointer"
                  }}
                >
                  {isSubmitting ? "שולח פרטים..." : ctaText}
                </button>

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
                className="btn btn-outline"
                style={{
                  width: "100%",
                  padding: "10px",
                  borderColor: "rgba(255, 255, 255, 0.3)",
                  color: "#fff",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  marginTop: "10px"
                }}
              >
                הדפסה של התפריט / שמירה כ-PDF
              </button>
            </div>
          )}
        </div>

        {/* Offline Print Layout Overlay (Hidden in screen media, shown only in print) */}
        <div className="print-only" style={{ display: "none" }}>
          <h2>טופס סיכום הזמנה - קייטרינג טעם מהודר</h2>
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
