import { ColorModeContext } from "@/app/providers/mui/colorModeContext";
import { useContext } from "react";

export const useColorMode = () => {
  const context = useContext(ColorModeContext);
  if (!context)
    throw new Error("useColorMode must be used inside ColorModeProvider");
  return context;
};
