import type { BrandDoc } from "@/lib/brand-docs";
import { isManual } from "@/lib/catalog-manuals";

/** Suntech TOPCon panels, listed directly by power range (no family bar). */
export const SUNTECH_FAMILIES = [
  { id: "all", label: "ألواح سنتك", description: "N-Type TOPCon bifacial", models: ["580-600W", "700-735W"] },
] as const;

export type SuntechModel = (typeof SUNTECH_FAMILIES)[number]["models"][number];

/** Datasheets match by series (C72 / D66) or power range; the global installation manual covers both. */
export function suntechModels(c: { title: string; keywords: string }): SuntechModel[] {
  const t = c.title.toUpperCase();
  const k = `${c.title} ${c.keywords}`.toUpperCase();
  if (/MANUAL|دليل/.test(t)) return /C72/.test(k) && /D66/.test(k) ? ["580-600W", "700-735W"] : [];
  if (/580-600W|C72/.test(t) || (!/D66/.test(k) && /C72/.test(k))) return ["580-600W"];
  if (/70\d-7\d\dW|71\d-7\d\dW|D66/.test(t) || /D66/.test(k)) return ["700-735W"];
  return [];
}

export function allSuntechDocuments(
  catalogs: { id: string; title: string; keywords: string; language: string; url: string; cover: string | null }[],
  model: SuntechModel,
): BrandDoc[] {
  return catalogs.filter((c) => suntechModels(c).includes(model))
    .map((c) => ({ id: c.id, catalog_id: c.id, title: c.title, language: c.language, url: c.url, cover: c.cover, product: model, doc_type: isManual(c) ? "manual" : "datasheet" }));
}
