import { CustomInput, CustomSelect } from "../ui";
import { useFormContext } from "react-hook-form";
import { DefaultCardContainer } from "./DefaultCardContainer";
import { currencyMaskOptions } from "../model/masks/insuranceSum";

const currencyOptions = [
  { value: "rub", label: "Рубль" },
  { value: "usd", label: "Доллар" },
  { value: "eur", label: "Евро" },
];

export const InsuranceParametersCard = () => {
  const { control } = useFormContext();
  return (
    <DefaultCardContainer>
      <CustomInput
        name="insuranceSum"
        control={control}
        label="Страховая сумма в валюте"
        valueAsNumber
        required
        maskOptions={currencyMaskOptions}
      />
      <CustomSelect
        name="currency"
        control={control}
        options={currencyOptions}
        label="Валюта"
        required
        disableClear
      />
    </DefaultCardContainer>
  );
};
