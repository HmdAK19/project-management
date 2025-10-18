import { createContext } from "react";

export type Mode = "light" | "dark";
export interface ColorModeContextType {
  mode: Mode;
  toggleColorMode: () => void;
}

export const ColorModeContext = createContext<ColorModeContextType | undefined>(
  undefined
);
