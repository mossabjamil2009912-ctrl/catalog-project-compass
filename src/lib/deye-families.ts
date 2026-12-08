import type { BrandDoc } from "@/lib/brand-docs";
import { isManual } from "@/lib/catalog-manuals";
import d36m from "@/assets/brand-docs/deye/d36-manual.pdf.asset.json";
import d36c from "@/assets/brand-docs/deye/d36-manual.webp.asset.json";
import d76m from "@/assets/brand-docs/deye/d76-manual.pdf.asset.json";
import d76c from "@/assets/brand-docs/deye/d76-manual.webp.asset.json";
import d1218m from "@/assets/brand-docs/deye/d1218-manual.pdf.asset.json";
import d1218c from "@/assets/brand-docs/deye/d1218-manual.webp.asset.json";
import d1420m from "@/assets/brand-docs/deye/d1420-manual.pdf.asset.json";
import d1420c from "@/assets/brand-docs/deye/d1420-manual.webp.asset.json";
import d815m from "@/assets/brand-docs/deye/d815-manual.pdf.asset.json";
import d815c from "@/assets/brand-docs/deye/d815-manual.webp.asset.json";
import d3050m from "@/assets/brand-docs/deye/d3050-manual.pdf.asset.json";
import d3050c from "@/assets/brand-docs/deye/d3050-manual.webp.asset.json";
import d6080m from "@/assets/brand-docs/deye/d6080-manual.pdf.asset.json";
import d6080c from "@/assets/brand-docs/deye/d6080-manual.webp.asset.json";

/** Grouping mirrors deyeinverter.com: single phase LV, three phase LV, three phase HV / C&I. */
export const DEYE_FAMILIES = [
  { id: "single-lv", label: "انفرترات سكنية أحادية الطور جهد منخفض", description: "Single phase LV 48V", models: ["3-6K", "7.6-12K", "12-18K"] },
  { id: "three-lv", label: "انفرترات سكنية ثلاثية الطور جهد منخفض", description: "Three phase LV 48V", models: ["14-20K"] },
  { id: "three-hv", label: "انفرترات ثلاثية الطور جهد عالي وتجارية", description: "Three phase HV / C&I", models: ["8-15K", "30-50K", "60-80K"] },
] as const;

export type DeyeModel = (typeof DEYE_FAMILIES)[number]["models"][number];

/** Exact series match by series code (SG04LP1, SG02LP1, ...) or title range; neighbouring series never match. */
export function deyeModel(text: string): DeyeModel | null {
  const v = text.toUpperCase().replace(/\s+/g, "");
  const codes: [RegExp, DeyeModel][] = [
    [/SG04LP1/, "3-6K"], [/SG02LP1/, "7.6-12K"], [/SG01LP1/, "12-18K"], [/SG05LP3/, "14-20K"],
    [/SG01HP3-US|SUN-\(?8-15\)?K-SG01HP3/, "8-15K"], [/SUN-\(?29\.9-50\)?K-SG01HP3|SUN-(29\.9|30|35|40|50)K-SG01HP3/, "30-50K"], [/SG02HP3/, "60-80K"],
  ];
  const byCode = codes.find(([p]) => p.test(v))?.[1];
  if (byCode) return byCode;
  const range = v.match(/(?:^|[^\d.])(3-6K|7\.6-12K|12-18K|14-20K|8-15K|30-50K|29\.9-50K|60-80K)(?![\dA-Z])/)?.[1];
  return range === "29.9-50K" ? "30-50K" : (range as DeyeModel | undefined) ?? null;
}

/** Official Deye user manuals (deyeinverter.com); content names every model of the series. */
export const DEYE_OFFICIAL_DOCS: BrandDoc[] = [
  { id: "deye-36-manual", doc_type: "manual", product: "3-6K", title: "SUN-(3-6)K-SG04LP1-EU — User Manual", language: "en", url: "https://www.deyeinverter.com/deyeinverter/2024/08/13/rand/6698/instructions_sun-3-6k-sg04lp1-eu_240813_en.pdf", asset_url: d36m.url, cover: d36c.url, page_count: 57, supported_models: ["SUN-3-6K-SG04LP1-EU"] },
  { id: "deye-76-manual", doc_type: "manual", product: "7.6-12K", title: "SUN-(7.6-12)K-SG02LP1-EU-AM2/AM3-P — User Manual (2026)", language: "en", url: "https://www.deyeinverter.com/deyeinverter/2026/04/28/BManualSUN-76-12K-SG02LP1-EU-AM3-P20260427en.pdf", asset_url: d76m.url, cover: d76c.url, page_count: 55, supported_models: ["SUN-7.6-12K-SG02LP1-EU-AM3-P"] },
  { id: "deye-1218-manual", doc_type: "manual", product: "12-18K", title: "SUN-(12-18)K-SG01LP1-EU-AM3-P — User Manual (2026)", language: "en", url: "https://www.deyeinverter.com/deyeinverter/2026/03/19/BManualSUN-18K-SG01LP1-EU-AM3-P20260319en.pdf", asset_url: d1218m.url, cover: d1218c.url, page_count: 55, supported_models: ["SUN-12-18K-SG01LP1-EU-AM3-P"] },
  { id: "deye-1420-manual", doc_type: "manual", product: "14-20K", title: "SUN-(14-20)K-SG05LP3-EU-SM2 — User Manual (2026)", language: "en", url: "https://www.deyeinverter.com/deyeinverter/2026/01/28/rand/2194/%E3%80%90b%E3%80%91manual_sun-14-20k-sg05lp3-eu-sm2_20260128_en.pdf", asset_url: d1420m.url, cover: d1420c.url, page_count: 58, supported_models: ["SUN-14-20K-SG05LP3-EU-SM2"] },
  { id: "deye-815-manual", doc_type: "manual", product: "8-15K", title: "SUN-(8-15)K-SG01HP3-US-AM2 — User Manual", language: "en", url: "https://www.deyeinverter.com/deyeinverter/2025/08/15/%E3%80%90b%E3%80%91manual_sun-8-15k-sg01hp3-us-am2_20250811_en.pdf", asset_url: d815m.url, cover: d815c.url, page_count: 51, supported_models: ["SUN-8-15K-SG01HP3-US-AM2"] },
  { id: "deye-3050-manual", doc_type: "manual", product: "30-50K", title: "SUN-(29.9-50)K-SG01HP3-EU-BM3/4 — User Manual (2026)", language: "en", url: "https://www.deyeinverter.com/deyeinverter/2026/05/18/rand/6181/%E3%80%90b%E3%80%91manual_sun-29.9-50k-sg01hp3-eu-bm4_20260224_en.pdf", asset_url: d3050m.url, cover: d3050c.url, page_count: 61, supported_models: ["SUN-29.9-50K-SG01HP3-EU-BM4"] },
  { id: "deye-6080-manual", doc_type: "manual", product: "60-80K", title: "SUN-(60-80)K-SG02HP3-EU-EM6 — User Manual (2026)", language: "en", url: "https://www.deyeinverter.com/deyeinverter/2026/01/30/rand/2680/%E3%80%90b%E3%80%91manual_sun-60-80k-sg02hp3-eu-em6_20260130_en.pdf", asset_url: d6080m.url, cover: d6080c.url, page_count: 63, supported_models: ["SUN-60-80K-SG02HP3-EU-EM6"] },
];

export function allDeyeDocuments(
  catalogs: { id: string; title: string; keywords: string; language: string; url: string; cover: string | null }[],
  model: DeyeModel,
): BrandDoc[] {
  const official = DEYE_OFFICIAL_DOCS.filter((d) => d.supported_models?.some((m) => deyeModel(m) === model));
  return [...catalogs.filter((c) => deyeModel(c.title) === model)
    .map((c) => ({ id: c.id, catalog_id: c.id, title: c.title, language: c.language, url: c.url, cover: c.cover, product: model, doc_type: isManual(c) ? "manual" : "datasheet" })), ...official];
}
