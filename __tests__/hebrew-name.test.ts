import { describe, expect, it } from "vitest";
import { fillHebrewName, hebrewFirstName } from "@/lib/hebrew-name";

describe("hebrewFirstName", () => {
  it("reads a Hebrew first name from handles and display names", () => {
    expect(hebrewFirstName("dana_levi")).toBe("דנה");
    expect(hebrewFirstName("yossi.cohen_99")).toBe("יוסי");
    expect(hebrewFirstName("shiraaa")).toBe("שירה");
    expect(hebrewFirstName("danalevi")).toBe("דנה");
    expect(hebrewFirstName("noam123")).toBe("נועם");
    expect(hebrewFirstName("דנה לוי")).toBe("דנה");
  });

  it("gives null instead of guessing", () => {
    expect(hebrewFirstName("partyking_tlv")).toBeNull();
    expect(hebrewFirstName("talmid")).toBeNull();
    expect(hebrewFirstName("_99_")).toBeNull();
    expect(hebrewFirstName(null)).toBeNull();
  });
});

describe("fillHebrewName", () => {
  it("fills or drops the token", () => {
    expect(fillHebrewName("מה קורה {name}!", "dana_levi")).toBe("מה קורה דנה!");
    expect(fillHebrewName("מה קורה {name}!", "partyking")).toBe("מה קורה!");
  });
});
