import { createContext, useContext } from "react";

export const VirtualScrollContext = createContext<HTMLElement | null>(null);

export const useVirtualScrollParent = () => useContext(VirtualScrollContext);
