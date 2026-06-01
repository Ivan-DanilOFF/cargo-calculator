import type { PropsWithChildren } from "react";

export const DefaultCardContainer = ({ children }: PropsWithChildren) => {
  return (
    <div
      className="grid grid-cols-2 gap-6"
      style={{ gridTemplateAreas: `"top top" "bottom bottom"` }}
    >
      {children}
    </div>
  );
};
