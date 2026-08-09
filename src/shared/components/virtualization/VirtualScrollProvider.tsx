import type { ReactNode } from "react";

import { VirtualScrollContext } from "./virtualScrollContext";

type VirtualScrollProviderProps = {
  children: ReactNode;
  scrollParent: HTMLElement | null;
};

export const VirtualScrollProvider = ({
  children,
  scrollParent,
}: VirtualScrollProviderProps) => (
  <VirtualScrollContext.Provider value={scrollParent}>
    {children}
  </VirtualScrollContext.Provider>
);
