import { Button } from "@mui/material";
import { CargoItemCard } from "./CargoItemCard";
import type { TCargoExpressSchema } from "../model";

interface ICargoItemsListProps {
  fields: { id: string }[];
  cargoItems: TCargoExpressSchema["cargoItems"];
  appendCargoItem: () => void;
  removeCargoItem: (index: number) => void;
  handleCategoryChange: (index: number) => void;
}

export const CargoItemsList = ({
  fields,
  cargoItems,
  appendCargoItem,
  removeCargoItem,
  handleCategoryChange,
}: ICargoItemsListProps) => {
  return (
    <>
      {fields.map((field, index) => (
        <CargoItemCard
          key={field.id}
          index={index}
          disabled={fields.length === 1}
          onDelete={removeCargoItem}
          selectedCategory={cargoItems?.[index]?.category}
          handleCategoryChange={handleCategoryChange}
        />
      ))}
      <div className="w-[calc(50%-12px)]">
        <Button onClick={appendCargoItem} variant="contained">
          Добавить
        </Button>
      </div>
    </>
  );
};
