import type { MenuCategory } from "../data/catering-content";

// The visitor's chosen dishes, kept only in their own browser for 30 days.
// Name, phone and event details are never stored.
const PREFIX = "saved-menu-";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

interface SavedMenu {
  guests: number;
  selections: Record<string, string[]>;
  quantities: Record<string, number>;
}

export function saveMenu(key: string, menu: SavedMenu) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify({ ...menu, savedAt: Date.now() }));
  } catch {
    // Storage is full or blocked: the menu simply is not remembered
  }
}

export function clearMenu(key: string) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    // Nothing to clear when storage is blocked
  }
}

/** The saved menu, limited to dishes and counts the current menu still allows. */
export function loadMenu(key: string, menuData: MenuCategory[]): SavedMenu | null {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFIX + key) || "null");
    if (!saved || !(Date.now() - saved.savedAt < MAX_AGE_MS)) return null;

    const selections: Record<string, string[]> = {};
    const quantities: Record<string, number> = {};
    let count = 0;
    for (const category of menuData) {
      const ids: unknown = saved.selections?.[category.id];
      if (!Array.isArray(ids)) continue;
      const kept = category.options.map((d) => d.id).filter((id) => ids.includes(id)).slice(0, category.limit);
      selections[category.id] = kept;
      count += kept.length;
      for (const id of kept) {
        if (Number.isFinite(saved.quantities?.[id])) quantities[id] = saved.quantities[id];
      }
    }
    return count > 0 ? { guests: Number(saved.guests) || 0, selections, quantities } : null;
  } catch {
    return null;
  }
}
