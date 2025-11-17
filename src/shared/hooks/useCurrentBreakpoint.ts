import { useTheme, useMediaQuery } from "@mui/material";

export const useCurrentBreakpoint = () => {
  const theme = useTheme();
  const defualtBreakPoint = "md";

  const matches = {
    xs: useMediaQuery(theme.breakpoints.only("xs")),
    sm: useMediaQuery(theme.breakpoints.only("sm")),
    md: useMediaQuery(theme.breakpoints.only("md")),
    lg: useMediaQuery(theme.breakpoints.only("lg")),
    xl: useMediaQuery(theme.breakpoints.only("xl")),
  };

  const currentBreakpoint =
    Object.entries(matches).find(([, match]) => match)?.[0] ??
    defualtBreakPoint;

  return currentBreakpoint;
};
