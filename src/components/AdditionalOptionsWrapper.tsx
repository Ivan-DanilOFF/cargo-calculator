import type { PropsWithChildren } from "react";
import { cn } from "../utils/cn";

export const AdditionalOptionsWrapper = ({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) => {
  return (
    <div
      className={cn(
        className,
        "rounded-3xl shadow-[0_1px_2px_0_rgba(21,33,73,0.1)] bg-[rgba(21,33,73,0.05)] px-6 flex",
      )}
    >
      {children}
    </div>
  );
};
