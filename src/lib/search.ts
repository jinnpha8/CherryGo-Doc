import { serviceCategories, type ServiceCategory } from "@/config/services";
import { categoryStartPrice, priceList } from "@/config/pricing";

export interface SearchHit {
  label: string;
  category: ServiceCategory;
  /** exact starting price when the hit is a price-list entry, else the category's starting price */
  price: number | null;
  /** true when `price` is the category's starting price rather than this item's own */
  fromCategory: boolean;
}

const norm = (s: string) => s.toLowerCase().replace(/[\s\-–/().]+/g, "");

/**
 * Search price-list entries, service items, category names and everyday keywords.
 * Price-list hits come first (they carry an exact starting price).
 */
export function searchServices(query: string, limit = 50): SearchHit[] {
  const q = norm(query);
  if (!q) return [];
  const hits: SearchHit[] = [];
  const seen = new Set<string>();
  const push = (h: SearchHit) => {
    const key = norm(h.label);
    if (seen.has(key)) return;
    seen.add(key);
    hits.push(h);
  };

  for (const p of priceList) {
    if (!norm(p.label).includes(q)) continue;
    const category = serviceCategories.find((c) => c.id === p.categoryIds[0]);
    if (category) push({ label: p.label, category, price: p.price, fromCategory: false });
  }

  for (const c of serviceCategories) {
    const catMatch = norm(c.name).includes(q) || c.keywords.some((k) => norm(k).includes(q) || q.includes(norm(k)));
    for (const item of c.items) {
      if (catMatch || norm(item).includes(q)) {
        push({ label: item, category: c, price: categoryStartPrice(c.id), fromCategory: true });
      }
    }
  }

  return hits.slice(0, limit);
}
