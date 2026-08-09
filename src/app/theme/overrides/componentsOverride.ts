import type { Theme } from "@mui/material/styles";

import { Card } from "./Card";
import { Controls } from "./Controls";
import { CssBaseline } from "./CssBaseline";
import { Skeleton } from "./Skeleton";
import Typography from "./Typography";

export const componentsOverride = (theme: Theme) => {
  return Object.assign(
    CssBaseline(theme),
    Card(theme),
    Controls(theme),
    Skeleton(theme),
    Typography(),
  );
};
