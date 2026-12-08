import type { BrandDoc } from "@/lib/brand-docs";
import { isManual } from "@/lib/catalog-manuals";
import { mergeProductDocuments } from "@/lib/document-list";
import pdfMay from "@/assets/brand-docs/hithium/heroee16-2026-05.pdf.asset.json";
import coverMay from "@/assets/brand-docs/hithium/heroee16-2026-05.webp.asset.json";
import pdfOct from "@/assets/brand-docs/hithium/heroee16-2026-10.pdf.asset.json";
import coverOct from "@/assets/brand-docs/hithium/heroee16-2026-10.webp.asset.json";
import neoDs from "@/assets/brand-docs/hithium/neopower4-datasheet.pdf.asset.json";
import neoDsCover from "@/assets/brand-docs/hithium/neopower4-datasheet.webp.asset.json";
import neoUm from "@/assets/brand-docs/hithium/neopower4-manual.pdf.asset.json";
import neoUmCover from "@/assets/brand-docs/hithium/neopower4-manual.webp.asset.json";
import legendDs from "@/assets/brand-docs/hithium/legend112c-datasheet.pdf.asset.json";
import legendDsCover from "@/assets/brand-docs/hithium/legend112c-datasheet.webp.asset.json";

/** Official hithium.com files whose content names the model explicitly. */
export const HITHIUM_OFFICIAL_DOCS: BrandDoc[] = [
  { id: "hithium-heroee16-2026-10", doc_type: "datasheet", product: "MaxPower 16", title: "HeroEE 16 — Datasheet 2026-10 (16–240kWh)", language: "en",
    url: "https://cn.hithium.com/bocupload/2026/10/14/17919551493351rbeku.pdf", asset_url: pdfOct.url, cover: coverOct.url, page_count: 2, supported_models: ["HeroEE 16"] },
  { id: "hithium-heroee16-2026-05", doc_type: "datasheet", product: "MaxPower 16", title: "HeroEE 16 — Datasheet 2026-05 (16–256kWh, UL 1973 / UL 9540A)", language: "en",
    url: "https://www.hithium.com/bocupload/2026/05/25/17796982052285gyd2k.pdf", asset_url: pdfMay.url, cover: coverMay.url, page_count: 2, supported_models: ["HeroEE 16"] },
  { id: "hithium-neopower4-datasheet", doc_type: "datasheet", product: "NeoPower 4", title: "HeroEE NeoPower 4 — Datasheet (12.8V 314Ah)", language: "en",
    url: "https://solar.com.bd/wp-content/uploads/assets/files/hithium-heroee-neopower-4-l12314es-datasheet.pdf", asset_url: neoDs.url, cover: neoDsCover.url, page_count: 2, supported_models: ["NeoPower 4"] },
  { id: "hithium-neopower4-manual", doc_type: "manual", product: "NeoPower 4", title: "HeroEE L12314 (NeoPower 4) — User Manual V1.0", language: "en",
    url: "https://solar.com.bd/wp-content/uploads/assets/files/hithium-heroee-neopower-4-l12314es-user-manual.pdf", asset_url: neoUm.url, cover: neoUmCover.url, page_count: 10, supported_models: ["NeoPower 4"] },
  { id: "hithium-legend112c-datasheet", doc_type: "datasheet", product: "LEGEND 112C", title: "HeroEE LEGEND 112C — Datasheet (112.5kWh C&I)", language: "en",
    url: "https://kbeenergy.me/wp-content/uploads/2026/03/3_1_LEGEND-112C-CI-1.pdf", asset_url: legendDs.url, cover: legendDsCover.url, page_count: 2, supported_models: ["LEGEND 112C"] },
];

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
  const official = HITHIUM_OFFICIAL_DOCS.filter((d) => d.supported_models?.some((m) => hithiumModel(m) === model));
  return mergeProductDocuments(catalogs.filter((c) => hithiumModel(c.title) === model)
    .map((c) => ({ id: c.id, catalog_id: c.id, title: c.title, language: c.language, url: c.url, cover: c.cover, product: model, doc_type: isManual(c) ? "manual" : "datasheet" })), official);
}
