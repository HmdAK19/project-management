import type { Theme } from "@mui/material/styles";

import { CssBaseline } from "./CssBaseline";
import { Card } from "./Card";
import Typography from "./Typography";
import { Controls } from "./Controls";

export const componentsOverride = (theme: Theme) => {
  return Object.assign(
    CssBaseline(theme),
    Card(theme),
    Controls(theme),
    Typography(),
  );
};
