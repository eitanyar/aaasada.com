"use client";

export const CHOOSE_PACKAGE_EVENT = "choose-package";

// Leads from the three-meal package box to the order form with the package
// already chosen. Without JavaScript it is still a plain link to the form.
export default function PackageButton() {
  return (
    <a
      href="#menu-builder-app"
      className="btn btn-primary package-btn"
      onClick={() => window.dispatchEvent(new Event(CHOOSE_PACKAGE_EVENT))}
    >
      להזמנת 3 הסעודות
    </a>
  );
}
