import { createContext } from "react";

import type { ColorMode } from "@app/theme";

export interface ColorModeContextType {
  mode: ColorMode;
  toggleColorMode: () => void;
  toggleColorModeWithAnimation: (x: number, y: number) => void;
}

export const ColorModeContext = createContext<ColorModeContextType | undefined>(
  undefined,
);
