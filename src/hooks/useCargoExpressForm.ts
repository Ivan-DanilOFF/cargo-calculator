import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { useMemo } from "react";
import { getPremium } from "../utils";
import { cargoExpressSchema, type TCargoExpressSchema } from "../model";
import type { TCoverageSchema } from "../model/schema";

export const useCargoExpressForm = () => {
  const methods = useForm<TCargoExpressSchema>({
    resolver: zodResolver(cargoExpressSchema),
    mode: "onChange",
    defaultValues: {
      currency: "rub",
      insuranceSum: undefined,
      cargoItems: [{ category: "", type: "", id: "1" }],
      coverage: "" as TCoverageSchema,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: methods.control,
    name: "cargoItems",
  });

  const handleCategoryChange = (index: number) => {
    methods.setValue(`cargoItems.${index}.type`, "");
  };

  const insuranceSum = useWatch({
    control: methods.control,
    name: "insuranceSum",
  });
  const cargoItems = useWatch({ control: methods.control, name: "cargoItems" });
  const coverage = useWatch({
    control: methods.control,
    name: "coverage",
  });

  const premium = useMemo(() => {
    return getPremium(insuranceSum, cargoItems, coverage);
  }, [insuranceSum, cargoItems, coverage]);

  const appendCargoItem = () => {
    const newId = (fields.length + 1).toString();
    append({ category: "", type: "", id: newId });
  };

  const removeCargoItem = (index: number) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  const handleRequestClick = async (handleOpen: () => void) => {
    const result = await methods.trigger();
    if (!result) return;
    handleOpen();
  };

  return {
    methods,
    fields,
    cargoItems,
    handleCategoryChange,
    appendCargoItem,
    removeCargoItem,
    handleRequestClick,
    premium,
    insuranceSum,
    cargoItemsLength: (cargoItems || []).length,
  };
};
