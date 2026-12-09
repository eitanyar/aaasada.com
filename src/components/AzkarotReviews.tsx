"use client";

import React from "react";
import GoogleReviewsGallery from "./GoogleReviewsGallery";
import { AZKAROT_REVIEWS } from "../data/reviews";


export default function AzkarotReviews() {
  return (
    <GoogleReviewsGallery
      id="azkarot-reviews"
      title="לקוחות ממליצים על קייטרינג לאזכרה"
      reviews={AZKAROT_REVIEWS}
      showRating
    />
  );
}
