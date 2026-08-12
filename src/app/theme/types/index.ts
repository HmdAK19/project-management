export type ColorMode = "light" | "dark";

export type TypographyVariant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "subtitle1"
  | "subtitle2"
  | "body1"
  | "body2"
  | "caption"
  | "button"
  | "overline"
  | "inherit";

declare module "@mui/material/styles" {
  interface GlassTokens {
    blur: string;
    border: string;
    borderStrong: string;
    highlight: string;
    surface: string;
    surfaceStrong: string;
    shadow: string;
    shadowHover: string;
  }

  interface Theme {
    glass: GlassTokens;
  }

  interface ThemeOptions {
    glass?: GlassTokens;
  }

  interface TypeBackground {
    content: string;
    sidebar: string;
    neutral: string;
    subtle: string;
    overlay: string;
    raised: string;
    inset: string;
    glass: string;
    glassLight: string;
    glassMedium: string;
    glassHeavy: string;
    input: string;
    inputFocused: string;
    gradient: string;
  }
}
