import type { Theme } from "@mui/material/styles";
import { CssBaseline } from "./CssBaseline";
import { Card } from "./Card";
import Typography from "./Typography";

export const componentsOverride = (theme: Theme) => {
  return Object.assign(CssBaseline(), Card(theme), Typography());
};
