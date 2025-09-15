import { describe, it, expect } from "vitest";
import { BuyerCsvRowSchema } from "../lib/validation/buyer";

describe("budget validator", () => {
  it("rejects budgetMax < budgetMin", () => {
    const row = {
      fullName: "Test",
      phone: "9876543210",
      city: "Chandigarh",
      propertyType: "Plot",
      purpose: "Buy",
      timeline: "0-3m",
      source: "Website",
      budgetMin: "5000000",
      budgetMax: "1000000",
    };
    const r = BuyerCsvRowSchema.safeParse(row);
    expect(r.success).toBe(false);
  });

  it("accepts valid budgets", () => {
    const row = {
      fullName: "Test",
      phone: "9876543210",
      city: "Chandigarh",
      propertyType: "Plot",
      purpose: "Buy",
      timeline: "0-3m",
      source: "Website",
      budgetMin: "1000000",
      budgetMax: "5000000",
    };
    const r = BuyerCsvRowSchema.safeParse(row);
    expect(r.success).toBe(true);
  });
});