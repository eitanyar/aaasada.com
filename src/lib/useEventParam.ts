"use client";

import { useSyncExternalStore } from "react";

// Reads ?event= on the client. Unlike useSearchParams, this does not force the
// component out of the static HTML, so the hero and intro ship pre-rendered.
export function readEventParam(): string {
  if (typeof window === "undefined") return "";
  return (new URLSearchParams(window.location.search).get("event") || "").toLowerCase();
}

const subscribe = () => () => {};

export function useEventParam(): string {
  return useSyncExternalStore(subscribe, readEventParam, () => "");
}
