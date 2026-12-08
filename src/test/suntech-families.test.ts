import { describe, expect, it } from "vitest";
import { suntechModels } from "@/lib/suntech-families";

describe("suntech capacity matching", () => {
  it("maps datasheets to their exact power range", () => {
    expect(suntechModels({ title: "Suntech 580-600W", keywords: "STP600S-C72/Nsh+" })).toEqual(["580-600W"]);
    expect(suntechModels({ title: "سنتك 700-720W", keywords: "STPXXXS-D66-Nsh+" })).toEqual(["700-735W"]);
    expect(suntechModels({ title: "Suntech 715-735W", keywords: "STP735S-D66-Nsh+" })).toEqual(["700-735W"]);
  });
  it("shares the global installation manual with both ranges", () => {
    expect(suntechModels({ title: "Suntech Module Manual", keywords: "installation manual, C72/Nsh+, D66-Nsh+" })).toEqual(["580-600W", "700-735W"]);
  });
});
