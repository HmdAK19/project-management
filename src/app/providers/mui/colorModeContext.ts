import type { ColorMode } from "@/app/theme/types";
import { createContext } from "react";

export interface ColorModeContextType {
  mode: ColorMode;
  toggleColorMode: () => void;
}

export const ColorModeContext = createContext<ColorModeContextType | undefined>(
  undefined
);
