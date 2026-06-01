import { z } from "zod";
import { currencySchema } from "./currency";
import { cargoTypes } from "./cargo";

const cargoItemsSchema = z
  .array(
    z.object({
      category: z.string(),
      type: z.string().min(1, "Выберете вид груза"),
      id: z.string(),
    }),
  )
  .min(1);

export type TCargoItemsSchema = z.infer<typeof cargoItemsSchema>;

const coverageSchema = z
  .enum(["nettoCatA", "nettoCatC", "nettoCatAWithoutFranchise"], {
    message: "Выберите тип покрытия",
  })
  .optional();

export type TCoverageSchema = z.infer<typeof coverageSchema>;

export const cargoExpressSchema = z
  .object({
    currency: currencySchema,
    insuranceSum: z
      .number({ message: "Введите сумму в выбранной валюте" })
      .min(1, "Страховая сумма не может быть меньше 1"),
    cargoItems: cargoItemsSchema,
    coverage: coverageSchema,
  })
  .superRefine((data, ctx) => {
    if (data.insuranceSum && data.cargoItems?.length) {
      const types = data.cargoItems.map(({ type }) => type);
      const maxLimit = Math.min(
        ...cargoTypes
          .filter(({ name }) => types.includes(name))
          .map(({ maxLimit }) => maxLimit),
      );
      if (maxLimit < data.insuranceSum) {
        ctx.addIssue({
          code: "custom",
          message: `Страховая сумма не должна превышать ${maxLimit}`,
          path: ["insuranceSum"],
        });
      }
    }
  });

export type TCargoExpressSchema = z.infer<typeof cargoExpressSchema>;
