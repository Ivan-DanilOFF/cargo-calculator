// Импортируем функции, которые проверяются в этом модуле.
import type { TCargoItemsSchema, TCoverageSchema } from "../model/schema";
import { formatCurrency, getCurrencyCode, getPremium } from "./insurance";

describe("insurance utils", () => {
  // Проверяем, что утилита возвращает ожидаемый код валюты.
  it("returns correct currency codes", () => {
    expect(getCurrencyCode("rub")).toBe("RUB");
    expect(getCurrencyCode("usd")).toBe("USD");
    expect(getCurrencyCode("eur")).toBe("EUR");
  });

  it("calculates premium cat A and 1 cargo item", () => {
    const insuranceSum = 10000;
    const cargoItems: TCargoItemsSchema = [
      {
        id: "9628785b-243e-4ebe-aca8-93d7b0d280a5",
        type: "Сельскохозяйственная продукция (зерновые культуры, комбикорма и т.п.), продукция охоты и лесного хозяйства",
        category: "Продукты питания и напитки",
      },
    ];
    const coverage: TCoverageSchema = "nettoCatA";

    expect(getPremium(insuranceSum, cargoItems, coverage)).toBe(5);
  });

  // Проверяем форматирование чисел в валютные строки.
  it("formats currency values with the selected currency", () => {
    const rub = formatCurrency(1500, "rub");
    const usd = formatCurrency(1500, "usd");
    const eur = formatCurrency(1500, "eur");

    expect(rub).toBe(
      new Intl.NumberFormat("ru-RU", {
        style: "currency",
        currency: "RUB",
      }).format(1500),
    );
    expect(usd).toBe(
      new Intl.NumberFormat("ru-RU", {
        style: "currency",
        currency: "USD",
      }).format(1500),
    );
    expect(eur).toBe(
      new Intl.NumberFormat("ru-RU", {
        style: "currency",
        currency: "EUR",
      }).format(1500),
    );
  });
});
