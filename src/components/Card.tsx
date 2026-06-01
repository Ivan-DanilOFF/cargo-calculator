import { CustomErrorIcon } from "../ui/CustomErrorIcon";
import type { PropsWithChildren } from "react";

export const Card = ({
  heading,
  children,
  isNotValid,
  errorMessage,
}: PropsWithChildren<{
  heading: string;
  isNotValid?: boolean;
  errorMessage?: string;
}>) => {
  return (
    <div className="rounded-3xl shadow-[0_1px_2px_0_rgba(21,33,73,0.1)] w-full bg-(--background-card) p-6">
      <div className="flex flex-col flex-nowrap gap-x-8">
        <div className="flex flex-col flex-nowrap gap-x-8">
          <div className="flex flex-col gap-y-8">
            <div className="flex justify-between items-center">
              <h4 className="text-xl font-bold">{heading}</h4>
              {errorMessage && (
                <span className="text-red-500">{errorMessage}</span>
              )}
              {isNotValid && <CustomErrorIcon />}
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
