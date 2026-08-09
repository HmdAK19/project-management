import type { CSSObject } from "@mui/material";

import { pxToRem, responsiveFontSizes } from "./utils";

type TypographyValue = CSSObject | string | number;

export const FONT_PRIMARY =
  "Inter, system-ui, -apple-system, Graphik, Poppins, sans-serif";
export const FONT_SECONDARY =
  "Inter, system-ui, -apple-system, Poppins, Graphik, sans-serif";
export const FONT_RTL = "Vazirmatn, Poppins, Graphik, sans-serif";

export const typography = (fontFamily: string | null) => {
  const main: Record<string, TypographyValue> = {
    fontFamily: fontFamily || FONT_PRIMARY,
    fontWeightRegular: 400,
    fontWeightMedium: 600,
    fontWeightBold: 700,
    h1: {
      fontWeight: 700,
      lineHeight: 80 / 64,
      fontSize: pxToRem(61),
      letterSpacing: 2,
      ...responsiveFontSizes({ sm: 52, md: 58, lg: 61 }),
    },
    h2: {
      fontWeight: 700,
      lineHeight: 64 / 48,
      fontSize: pxToRem(49),
      ...responsiveFontSizes({ sm: 40, md: 44, lg: 49 }),
    },
    h3: {
      fontWeight: 700,
      lineHeight: 1.5,
      fontSize: pxToRem(39),
      ...responsiveFontSizes({ sm: 29, md: 32, lg: 39 }),
    },
    h4: {
      fontWeight: 800,
      lineHeight: 1.25,
      letterSpacing: "-0.025em",
      fontSize: pxToRem(30),
      ...responsiveFontSizes({ sm: 24, md: 27, lg: 30 }),
    },
    h5: {
      fontWeight: 700,
      lineHeight: 1.5,
      fontSize: pxToRem(25),
      ...responsiveFontSizes({ sm: 20, md: 23, lg: 25 }),
    },
    h6: {
      fontWeight: 700,
      lineHeight: 28 / 18,
      fontSize: pxToRem(20),
      ...responsiveFontSizes({ sm: 16, md: 18, lg: 20 }),
    },
    subtitle1: {
      fontWeight: 600,
      lineHeight: 1.5,
      fontSize: pxToRem(18),
      ...responsiveFontSizes({ sm: 14, md: 16, lg: 18 }),
    },
    subtitle2: {
      fontWeight: 600,
      lineHeight: 22 / 16,
      fontSize: pxToRem(16),
      ...responsiveFontSizes({ sm: 12, md: 14, lg: 16 }),
    },
    subtitle3: {
      fontWeight: 600,
      lineHeight: 22 / 14,
      fontSize: pxToRem(14),
      ...responsiveFontSizes({ sm: 10, md: 12, lg: 14 }),
    },
    subtitle4: {
      fontWeight: 600,
      lineHeight: 22 / 12,
      fontSize: pxToRem(12),
      ...responsiveFontSizes({ sm: 10, md: 11, lg: 12 }),
    },
    body1: {
      lineHeight: 1.5,
      fontWeight: 400,
      fontSize: pxToRem(16),
      ...responsiveFontSizes({ sm: 14, md: 15, lg: 16 }),
    },
    body2: {
      lineHeight: 22 / 16,
      fontWeight: 400,
      fontSize: pxToRem(14),
      ...responsiveFontSizes({ sm: 13, md: 14, lg: 14 }),
    },
    body3: {
      lineHeight: 22 / 14,
      fontWeight: 400,
      fontSize: pxToRem(14),
      ...responsiveFontSizes({ sm: 12, md: 13, lg: 14 }),
    },
    body4: {
      lineHeight: 22 / 12,
      fontWeight: 400,
      fontSize: pxToRem(12),
      ...responsiveFontSizes({ sm: 10, md: 11, lg: 12 }),
    },
    caption: {
      lineHeight: 1.5,
      fontWeight: 400,
      fontSize: pxToRem(12),
      ...responsiveFontSizes({ sm: 11, md: 12, lg: 12 }),
    },
    overline: {
      fontWeight: 700,
      lineHeight: 1.5,
      fontSize: pxToRem(12),
      textTransform: "uppercase",
      ...responsiveFontSizes({ sm: 10, md: 11, lg: 12 }),
    },
    button: {
      fontFamily: fontFamily || FONT_SECONDARY,
      fontWeight: 700,
      lineHeight: 24 / 14,
      fontSize: pxToRem(14),
      textTransform: "capitalize",
      ...responsiveFontSizes({ sm: 12, md: 13, lg: 14 }),
    },
  };

  for (let i = 1; i <= 6; i++) {
    main[`h${i}_secondary`] = {
      ...(main[`h${i}`] as CSSObject),
      fontFamily: fontFamily || FONT_SECONDARY,
    };
  }
  for (let i = 1; i <= 4; i++) {
    main[`subtitle${i}_secondary`] = {
      ...(main[`subtitle${i}`] as CSSObject),
      fontFamily: fontFamily || FONT_SECONDARY,
    };
    main[`body${i}_secondary`] = {
      ...(main[`body${i}`] as CSSObject),
      fontFamily: fontFamily || FONT_SECONDARY,
    };
  }

  return main;
};
