import { useFormContext } from "react-hook-form";
import {
  cargoTypes,
  categoryOptions,
  type TCargoExpressSchema,
  typeOptionsDefault,
} from "../model";
import { CustomSelect } from "../ui";
import { DynamicCardContainer } from "./DynamicCardContainer";

interface CargoItemCardProps {
  index: number;
  disabled: boolean;
  onDelete: (index: number) => void;
  selectedCategory?: string;
  handleCategoryChange: (index: number) => void;
}

export const CargoItemCard = ({
  index,
  disabled,
  onDelete,
  selectedCategory,
  handleCategoryChange,
}: CargoItemCardProps) => {
  const typeOptions = selectedCategory
    ? cargoTypes
        .filter(({ category }) => category === selectedCategory)
        .map(({ name }) => ({ value: name, label: name }))
    : typeOptionsDefault;

  const { control, trigger } = useFormContext<TCargoExpressSchema>();

  return (
    <DynamicCardContainer
      id={(index + 1).toString()}
      deleteHandler={() => onDelete(index)}
      disabled={disabled}
    >
      <div className="grow-0 shrink basis-auto w-full max-w-79.25">
        <CustomSelect
          name={`cargoItems.${index}.category`}
          control={control}
          options={categoryOptions}
          label="Категория груза"
          handleChange={() => handleCategoryChange(index)}
        />
      </div>
      <div className="grow-0 shrink basis-auto w-full max-w-79.25">
        <CustomSelect
          name={`cargoItems.${index}.type`}
          control={control}
          options={typeOptions}
          label="Вид груза"
          handleChange={() => trigger()}
          required
        />
      </div>
    </DynamicCardContainer>
  );
};
