// Pushes a named event to the GTM data layer. Safe to call before GTM loads:
// events queue in window.dataLayer and are processed once the container starts.
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}
