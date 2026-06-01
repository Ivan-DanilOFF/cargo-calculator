import { Button } from "@mui/material";
import { useFormContext, useWatch } from "react-hook-form";
import type { TCargoExpressSchema } from "../model";
import { formatCurrency } from "../utils";
import type { TCurrencySchema } from "../model/currency";

export const ResultCard = ({
  onSubmit,
  premium,
}: {
  onSubmit: () => void;
  premium: number;
}) => {
  const { control } = useFormContext<TCargoExpressSchema>();
  const cargoItems = useWatch<TCargoExpressSchema, "cargoItems">({
    name: "cargoItems",
    control,
  });
  const insuranceSum = useWatch<TCargoExpressSchema, "insuranceSum">({
    name: "insuranceSum",
    control,
  });
  const currency =
    (useWatch<TCargoExpressSchema, "currency">({
      name: "currency",
      control,
    }) as TCurrencySchema) || "rub";

  return (
    <div className="rounded-3xl shadow-[0_1px_2px_0_rgba(21,33,73,0.1)] w-full bg-(--background-card)">
      <div className="flex flex-col gap-6  p-6">
        <div className="flex flex-col gap-1">
          <h4 className="text-xl font-bold">Карго-Экспресс</h4>
          <p className="text-[rgba(21,33,73,0.6)] text-s font-normal m-0 tracking-normal normal-case">
            Будет рассчитана предварительная стоимость
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex w-full">
            <span className="text-[rgba(21,33,73,0.6)] text-s font-normal m-0 tracking-normal normal-case w-[55%]">
              Страховая сумма
            </span>
            <span className="m-0 text-left text-[#152149] text-sm font-normal tracking-normal normal-case w-[45%]">
              {formatCurrency(
                insuranceSum != null ? (insuranceSum as number) : 0,
                currency,
              )}
            </span>
          </div>
          <div className="flex w-full">
            <span className="text-[rgba(21,33,73,0.6)] text-s font-normal m-0 tracking-normal normal-case w-[55%]">
              Количество грузов
            </span>
            <span className="m-0 text-left text-[#152149] text-sm font-normal tracking-normal normal-case w-[45%]">
              {cargoItems.length}
            </span>
          </div>
        </div>
      </div>
      <hr className="flex flex-row w-full h-px min-h-px max-h-px text-[rgba(21,33,73,0.05)]" />
      <div className="p-6">
        <div className="gap-2 flex justify-between align-middle">
          <span className="m-0 text-left text-[#152149] text-base font-bold tracking-[0.1px] normal-case">
            Стоимость:
          </span>
          <span className="m-0 text-left text-[#152149] text-2xl font-bold tracking-normal normal-case">
            {formatCurrency(premium, currency)}
          </span>
        </div>
      </div>
      <hr className="flex flex-row w-full h-px min-h-px max-h-px text-[rgba(21,33,73,0.05)]" />
      <div className="p-6">
        <Button
          variant="contained"
          type="button"
          sx={{ width: "100%" }}
          onClick={onSubmit}
        >
          Оставить заявку
        </Button>
      </div>
    </div>
  );
};
