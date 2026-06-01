import { FormControlLabel, Radio, RadioGroup, Switch } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import cargoCar from "../assets/cargo-car-Bm90cpGU.png";
import type { TCargoExpressSchema } from "../model";
import { AdditionalOptionsWrapper } from "./AdditionalOptionsWrapper";
import { cn } from "../utils/cn";

const radioGroupItems = [
  { value: "nettoCatA", label: "Категория А с франшизой" },
  { value: "nettoCatC", label: "Категория С с франшизой" },
  { value: "nettoCatAWithoutFranchise", label: "Категория А без франшизы" },
];

export const CoverageOptionsCard = () => {
  const { control } = useFormContext<TCargoExpressSchema>();
  return (
    <>
      <div className="flex gap-6">
        <div className="flex items-center justify-center w-full min-h-63.75 ">
          <img alt="Грузовик" src={cargoCar} />
        </div>
        <div className="flex flex-col flex-end gap-4 w-full">
          <div className="flex gap-4">
            <AdditionalOptionsWrapper className="flex flex-col justify-between min-h-35 py-6">
              <p className="m-0 text-left text-[rgba(21,33,73,0.6)] font-['Inter'] text-xs font-normal tracking-normal normal-case">
                Территория страхования
              </p>
              <p className="m-0 text-left text-[#152149] text-xl font-semibold tracking-normal normal-case">
                Весь мир
              </p>
            </AdditionalOptionsWrapper>
            <AdditionalOptionsWrapper className="flex flex-col justify-between min-h-35 py-6">
              <p className="m-0 text-left text-[rgba(21,33,73,0.6)] text-xs font-normal tracking-normal normal-case">
                Максимальный срок хранения
              </p>
              <p className="m-0 text-left text-[#152149] text-xl font-semibold tracking-normal normal-case">
                45 дней
              </p>
            </AdditionalOptionsWrapper>
          </div>
          <AdditionalOptionsWrapper className="py-3">
            <FormControlLabel
              control={<Switch />}
              label="Рефрижераторный риск"
              sx={{
                "& .MuiFormControlLabel-label": { fontWeight: 600 },
                display: "flex",
                gap: "12px",
              }}
              labelPlacement="start"
            />
          </AdditionalOptionsWrapper>
        </div>
      </div>
      <div>
        <Controller
          name={"coverage"}
          control={control}
          render={({ field, fieldState }) => (
            <>
              <RadioGroup
                {...field}
                sx={{
                  display: "grid",
                  gap: 2.5,
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                }}
              >
                {radioGroupItems.map(({ value, label }) => (
                  <AdditionalOptionsWrapper
                    key={value + label}
                    className={cn(
                      "outline-2 -outline-offset-2 rounded h-30",
                      fieldState.error
                        ? "outline-red-500"
                        : "outline-transparent",
                    )}
                  >
                    {" "}
                    <FormControlLabel
                      value={value}
                      control={<Radio />}
                      label={label}
                    />
                  </AdditionalOptionsWrapper>
                ))}
              </RadioGroup>
            </>
          )}
        />
      </div>
    </>
  );
};
