"use client";

import React from "react";
import GoogleReviewsGallery from "./GoogleReviewsGallery";
import { SHABBAT_CHATAN_REVIEWS } from "../data/reviews";

// Verbatim Google reviews — Shabbat Hatan first, then general happy-event reviews.

export default function ShabbatChatanReviews() {
  return (
    <GoogleReviewsGallery
      id="shabbat-chatan-reviews"
      title="לקוחות ממליצים על קייטרינג לשבת חתן"
      reviews={SHABBAT_CHATAN_REVIEWS}
    />
  );
}
