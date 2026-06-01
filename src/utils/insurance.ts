import type { TCurrency } from "../model/currency";
import { cargoTypes } from "../model";
import type { TCargoItemsSchema, TCoverageSchema } from "../model/schema";

export const getCurrencyCode = (currency: TCurrency) => {
  switch (currency) {
    case "usd":
      return "USD";
    case "eur":
      return "EUR";
    case "rub":
    default:
      return "RUB";
  }
};

type getPremium = (
  insuranceSum: number,
  cargoItems: TCargoItemsSchema,
  coverage?: TCoverageSchema,
) => number;

const mapper = {
  nettoCatA: "nettoCatA",
  nettoCatC: "nettoCatC",
  nettoCatAWithoutFranchise: "nettoCatA",
} as const;

export const getPremium: getPremium = (insuranceSum, cargoItems, coverage) => {
  if (insuranceSum && cargoItems.length && coverage) {
    const types = cargoItems.map(({ type }) => type);

    const selectedCargoTypes = cargoTypes.filter(({ name }) =>
      types.includes(name),
    );

    const mainCargo = selectedCargoTypes?.reduce(
      (acc, current) => {
        const currV = current[mapper[coverage]];
        const accV = acc[mapper[coverage]] ?? 0;
        return currV > accV ? current : acc;
      },
      {} as (typeof selectedCargoTypes)[number],
    );

    const k1 =
      coverage === "nettoCatAWithoutFranchise" ? mainCargo.k1Coefficient : 1;

    return Number(
      (((mainCargo[mapper[coverage]] * k1) / 100) * insuranceSum).toFixed(2),
    );
  }

  return 0;
};

export const formatCurrency = (
  value: number,
  currency: TCurrency = "rub",
  locale = "ru-RU",
) => {
  const currencyCode = getCurrencyCode(currency);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currencyCode,
  }).format(value);
};
