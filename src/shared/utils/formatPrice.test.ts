import { formatPrice } from "./formatPrice";
import { describe, test, expect } from "vitest";

describe("formatPrice", () => {
  test("formats integer price", () => {
    expect(formatPrice(1000).replace(/\s/g, " ")).toBe("1 000");
  });

  test("formats small numbers", () => {
    expect(formatPrice(99).replace(/\s/g, " ")).toBe("99");
  });
});
