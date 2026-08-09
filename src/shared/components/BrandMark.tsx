import React from "react";

import { Box } from "@mui/material";
import type { SxProps, Theme } from "@mui/material/styles";

interface BrandMarkProps {
  size?: number;
  sx?: SxProps<Theme>;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 40, sx }) => (
  <Box
    component="img"
    src="/brand/project-mark.png"
    alt=""
    aria-hidden="true"
    width={size}
    height={size}
    sx={{
      display: "block",
      flexShrink: 0,
      objectFit: "contain",
      filter: "drop-shadow(0 8px 14px rgba(0, 82, 204, 0.22))",
      ...sx,
    }}
  />
);

export default BrandMark;
