import { Button } from "@mui/material";
import type { PropsWithChildren } from "react";

export const DynamicCardContainer = ({
  children,
  id,
  deleteHandler,
  disabled,
}: PropsWithChildren<{
  id: string;
  deleteHandler: () => void;
  disabled: boolean;
}>) => {
  return (
    <div className="rounded-3xl border border-[rgba(21,33,73,0.1)] flex flex-col gap-6 p-5">
      <div className="flex justify-between items-center">
        <h5 className="m-0 text-left text-[#152149] text-base font-bold tracking-[0.1px] unset">
          Груз {id}
        </h5>
        <Button onClick={deleteHandler} variant="contained" disabled={disabled}>
          Удалить
        </Button>
      </div>
      <div className="flex gap-6">{children}</div>
    </div>
  );
};
