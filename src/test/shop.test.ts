import { describe, expect, it } from "vitest";
import { cartCount, cartTotal, formatPrice, products } from "@/lib/products";

describe("do'kon", () => {
  it("kamida 100 ta mahsulot bor va id lari takrorlanmaydi", () => {
    expect(products.length).toBeGreaterThanOrEqual(100);
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
  });

  it("savat jami narx x soni yig'indisi", () => {
    // 1: Smartfon 4 500 000, 11: Futbolka 90 000
    const lines = [
      { id: "1", qty: 2 },
      { id: "11", qty: 3 },
    ];
    expect(cartTotal(lines)).toBe(9270000);
    expect(cartCount(lines)).toBe(5);
    expect(formatPrice(9270000)).toBe("9 270 000 so'm");
  });
});
