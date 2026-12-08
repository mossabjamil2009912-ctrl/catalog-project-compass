import type { BrandDoc } from "@/lib/brand-docs";
import { isManual } from "@/lib/catalog-manuals";

/** Grouping mirrors HiTHIUM / HeroEE official product classification. */
export const HITHIUM_FAMILIES = [
  { id: "12v", label: "بطاريات 12 فولت", description: "بديل بطاريات الرصاص", models: ["NeoPower 4"] },
  { id: "residential", label: "البطاريات السكنية", description: "جهد منخفض 51.2V", models: ["MaxPower 16"] },
  { id: "commercial", label: "الأنظمة التجارية والصناعية", description: "C&I", models: ["LEGEND 112C", "LEGEND 112S"] },
] as const;

export type HithiumModel = (typeof HITHIUM_FAMILIES)[number]["models"][number];

/** Exact model aliases; "HiTHIUM 16 LV" / "HeroEE 16" are the MaxPower 16 product. */
export function hithiumModel(text: string): HithiumModel | null {
  const v = text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const patterns: [RegExp, HithiumModel][] = [
    [/\bneo\s*power\s*4\b/, "NeoPower 4"],
    [/\bmax\s*power\s*16\b|\b16\s*lv\b|\bheroee\s*16\b/, "MaxPower 16"],
    [/\blegend\s*112\s*c\b/, "LEGEND 112C"],
    [/\blegend\s*112\s*s\b/, "LEGEND 112S"],
  ];
  return patterns.find(([p]) => p.test(v))?.[1] ?? null;
}

export function allHithiumDocuments(
  catalogs: { id: string; title: string; keywords: string; language: string; url: string; cover: string | null }[],
  model: HithiumModel,
): BrandDoc[] {
  return catalogs.filter((c) => hithiumModel(c.title) === model)
    .map((c) => ({ id: c.id, catalog_id: c.id, title: c.title, language: c.language, url: c.url, cover: c.cover, product: model, doc_type: isManual(c) ? "manual" : "datasheet" }));
}
