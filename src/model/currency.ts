import { z } from "zod";

export const CURRENCIES = {
  rub: "Рубль",
  usd: "Доллар",
  eur: "Евро",
} as const;

export type TCurrency = keyof typeof CURRENCIES;

// Для Zod схемы
export const currencySchema = z.enum(
  Object.keys(CURRENCIES) as [TCurrency, ...TCurrency[]],
);

// Для опций в селектах
export const currencyOptions = Object.entries(CURRENCIES).map(
  ([value, label]) => ({
    value,
    label,
  }),
);

export type TCurrencySchema = z.infer<typeof currencySchema>;
