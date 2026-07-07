import type { ColorMode } from "@/app/theme/types";
import { createContext } from "react";

export interface ColorModeContextType {
  mode: ColorMode;
  toggleColorMode: () => void;
  toggleColorModeWithAnimation: (x: number, y: number) => void;
}

export const ColorModeContext = createContext<ColorModeContextType | undefined>(
  undefined
);
