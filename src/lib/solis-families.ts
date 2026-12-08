import type { BrandDoc } from "@/lib/brand-docs";
import { isManual } from "@/lib/catalog-manuals";
import m58 from "@/assets/brand-docs/solis/s58-manual.pdf.asset.json";
import m58c from "@/assets/brand-docs/solis/s58-manual.webp.asset.json";
import s58 from "@/assets/brand-docs/solis/s58-safety.pdf.asset.json";
import s58c from "@/assets/brand-docs/solis/s58-safety.webp.asset.json";
import e58 from "@/assets/brand-docs/solis/s58-emc.pdf.asset.json";
import e58c from "@/assets/brand-docs/solis/s58-emc.webp.asset.json";
import m1520 from "@/assets/brand-docs/solis/s1520-manual.pdf.asset.json";
import m1520c from "@/assets/brand-docs/solis/s1520-manual.webp.asset.json";
import q1520 from "@/assets/brand-docs/solis/s1520-qig.pdf.asset.json";
import q1520c from "@/assets/brand-docs/solis/s1520-qig.webp.asset.json";
import s1520 from "@/assets/brand-docs/solis/s1520-safety.pdf.asset.json";
import s1520c from "@/assets/brand-docs/solis/s1520-safety.webp.asset.json";
import s3060 from "@/assets/brand-docs/solis/s3060-safety.pdf.asset.json";
import s3060c from "@/assets/brand-docs/solis/s3060-safety.webp.asset.json";
import e3060 from "@/assets/brand-docs/solis/s3060-emc.pdf.asset.json";
import e3060c from "@/assets/brand-docs/solis/s3060-emc.webp.asset.json";
import m75 from "@/assets/brand-docs/solis/s75-manual.pdf.asset.json";
import m75c from "@/assets/brand-docs/solis/s75-manual.webp.asset.json";
import s75 from "@/assets/brand-docs/solis/s75-safety.pdf.asset.json";
import s75c from "@/assets/brand-docs/solis/s75-safety.webp.asset.json";
import e75 from "@/assets/brand-docs/solis/s75-emc.pdf.asset.json";
import e75c from "@/assets/brand-docs/solis/s75-emc.webp.asset.json";

/** Grouping mirrors solisinverters.com: residential (LV split phase, HV three phase) vs commercial. */
export const SOLIS_FAMILIES = [
  { id: "residential-lv", label: "انفرترات سكنية جهد منخفض", description: "Split phase", models: ["5-8K"] },
  { id: "residential-hv", label: "انفرترات سكنية ثلاثية الطور جهد عالي", description: "Three phase HV", models: ["15-20K"] },
  { id: "commercial", label: "انفرترات تجارية وصناعية", description: "C&I", models: ["30-60K", "75-125K"] },
] as const;

export type SolisModel = (typeof SOLIS_FAMILIES)[number]["models"][number];

/** Exact series match; neighbouring series (e.g. 3-12K, 9.9-18K) never match. */
export function solisModel(text: string): SolisModel | null {
  const v = text.toUpperCase().replace(/,/g, ".").replace(/\s+/g, "");
  const patterns: [RegExp, SolisModel][] = [
    [/S6-EH2P\(5-8\)K|S6-EH2P(5|6|7\.5|8)K02|SOLIS5-8K/, "5-8K"],
    [/S6-EH3P\((12|15)-20\)K-H|S6-EH3P(15|20)K-H\b|SOLIS15-20K/, "15-20K"],
    [/S6-EH3P\((29\.9|30)-60\)K-H|S6-EH3P(29\.9|30|40|49|50|60)K-H(?!-LV)|SOLIS30-60K/, "30-60K"],
    [/S6-EH3P\(75-125\)K10|S6-EH3P(75|80|99\.9|100|125)K10-NV|SOLIS75-125K/, "75-125K"],
  ];
  return patterns.find(([p]) => p.test(v))?.[1] ?? null;
}

const SRC = "https://www.solisinverters.com/uploads/file/";
const OSS = "https://storage-official-website.oss-eu-central-1.aliyuncs.com/solisstorage/products/S6-EH2P(5-8)K02-SV-YD-L/";

/** Official Solis files (solisinverters.com / solisstorage.com); content names the exact series. */
export const SOLIS_OFFICIAL_DOCS: BrandDoc[] = [
  { id: "solis-58-manual", doc_type: "manual", product: "5-8K", title: "S6-EH2P(5-8)K02-SV-YD-L — User Manual V1.0", language: "en", url: `${OSS}manual/Manual_S6-EH2P(5-8)K02-SV-YD-L_EUR_V1.0(20250903)_20260209193631.pdf`, asset_url: m58.url, cover: m58c.url, page_count: 71, supported_models: ["S6-EH2P(5-8)K02-SV-YD-L"] },
  { id: "solis-58-safety", doc_type: "certificate", product: "5-8K", title: "S6-EH2P(5-8)K — Safety Certificate IEC/EN 62109", language: "en", url: `${OSS}certificate/certificate_IEC_EN_62109-1(-2)_S6-EH2P(5-8)K02-SV-YD-L_safety_V01_20260209193544.pdf`, asset_url: s58.url, cover: s58c.url, page_count: 2, supported_models: ["S6-EH2P(5-8)K02-SV-YD-L"] },
  { id: "solis-58-emc", doc_type: "certificate", product: "5-8K", title: "S6-EH2P(5-8)K — EMC Certificate IEC 61000", language: "en", url: `${OSS}certificate/certificate_IEC_61000-6-1(-2)(-3)(-4)_IEC_61000-3-2(-3)(-11)(-12)_IEC_62920_S6-EH2P(5-8)K02-SV-YD-L_EMC_V01_20260209193545.pdf`, asset_url: e58.url, cover: e58c.url, page_count: 3, supported_models: ["S6-EH2P(5-8)K02-SV-YD-L"] },
  { id: "solis-1520-manual", doc_type: "manual", product: "15-20K", title: "S6-EH3P(12-20)K-H — User Manual V1.5 (2026)", language: "en", url: `${SRC}Solis_Manual_S6-EH3P(12-20)K-H-EU_EUR_V1,5(20260414).pdf`, asset_url: m1520.url, cover: m1520c.url, page_count: 99, supported_models: ["S6-EH3P(15-20)K-H"] },
  { id: "solis-1520-qig", doc_type: "guide", product: "15-20K", title: "S6-EH3P(12-20)K-H — Quick Installation Guide V1.1", language: "en", url: `${SRC}S6-EH3P(12-20)K-H_QIM_Quick_installation_V1,1(20260104).pdf`, asset_url: q1520.url, cover: q1520c.url, page_count: 4, supported_models: ["S6-EH3P(15-20)K-H"] },
  { id: "solis-1520-safety", doc_type: "certificate", product: "15-20K", title: "S6-EH3P(12-20)K-H — Safety Certificate IEC/EN 62109", language: "en", url: `${SRC}Solis_certificate_IEC_EN_62109-1(-2)_S6-EH3P(12-20)K-H(-ND-H)_S6-EH3P(8-12)K-LV-H(-ND-H)_Safety_V03.pdf`, asset_url: s1520.url, cover: s1520c.url, page_count: 5, supported_models: ["S6-EH3P(15-20)K-H"] },
  { id: "solis-3060-safety", doc_type: "certificate", product: "30-60K", title: "S6-EH3P(29.9-60)K-H — Safety Certificate IEC/EN 62109", language: "en", url: `${SRC}Solis_certificate_IEC_EN_62109-1(-2)_S6-EH3P(29,9-60)K-H(-ND)(21A)_S6-EH3P(15-35)K-H-LV(21A)_S6-EH3P(15-35)K-H-LV-ND(21A)_safety_V05.pdf`, asset_url: s3060.url, cover: s3060c.url, page_count: 10, supported_models: ["S6-EH3P(29.9-60)K-H"] },
  { id: "solis-3060-emc", doc_type: "certificate", product: "30-60K", title: "S6-EH3P(29.9-60)K-H — EMC Certificate IEC 61000", language: "en", url: `${SRC}Solis_certificate_IEC_61000-6-2(-4)_IEC_61000-3-2(-3)(-11)(-12)_IEC_62920_S6-EH3P(29,9-60)K-H(-H-ND)(-H-AU)(-H-ND-AU)(21A)_S6-EH3P(15-35)K-H-LV-ND(21A)_S6-EH3P(15-35)K-H-LV(21A)_EMC_V06.pdf`, asset_url: e3060.url, cover: e3060c.url, page_count: 22, supported_models: ["S6-EH3P(29.9-60)K-H"] },
  { id: "solis-75-manual", doc_type: "manual", product: "75-125K", title: "S6-EH3P(75-125)K10-NV-YD-H — User Manual", language: "en", url: `${SRC}Solis_Manual_S6-EH3P(75-125)K10-NV-YD-H_EUR.pdf`, asset_url: m75.url, cover: m75c.url, page_count: 120, supported_models: ["S6-EH3P(75-125)K10-NV-YD-H"] },
  { id: "solis-75-safety", doc_type: "certificate", product: "75-125K", title: "S6-EH3P(75-125)K10 — Safety Certificate IEC/EN 62109", language: "en", url: `${SRC}Solis_certificate_IEC_EN_62109-1(-2)_S6-EH3P(75-125)K10-NV-YD-H(-ND-H)_S6-EH3P(60-75)K10-LV-YD-H(-ND-H)_Safety_V03.pdf`, asset_url: s75.url, cover: s75c.url, page_count: 6, supported_models: ["S6-EH3P(75-125)K10-NV-YD-H"] },
  { id: "solis-75-emc", doc_type: "certificate", product: "75-125K", title: "S6-EH3P(75-125)K10 — EMC Certificate IEC 61000", language: "en", url: `${SRC}Solis_certificate_IEC_61000-6-2(-4)_IEC_62920_IEC(TS)_61000-3-2(-3)(-11)(-12)(-4)(-5)_S6-EH3P(75-125)K10-NV-YD-H(-ND-H)(-H-AU)_S6-EH3P(60-75)K10-LV-YD-H(-ND-H)_EMC_V04.pdf`, asset_url: e75.url, cover: e75c.url, page_count: 10, supported_models: ["S6-EH3P(75-125)K10-NV-YD-H"] },
];

export function allSolisDocuments(
  catalogs: { id: string; title: string; keywords: string; language: string; url: string; cover: string | null }[],
  model: SolisModel,
): BrandDoc[] {
  const official = SOLIS_OFFICIAL_DOCS.filter((d) => d.supported_models?.some((m) => solisModel(m) === model));
  return [...catalogs.filter((c) => solisModel(c.title) === model)
    .map((c) => ({ id: c.id, catalog_id: c.id, title: c.title, language: c.language, url: c.url, cover: c.cover, product: model, doc_type: isManual(c) ? "manual" : "datasheet" })), ...official];
}
