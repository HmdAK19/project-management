import type { ReactNode } from "react";

import { Box, Divider, Typography } from "@mui/material";

import { componentStyles } from "./SettingRow.styles";
interface Props {
  title: string;
  description: string;
  control: ReactNode;
  divider?: boolean;
}
export const SettingRow = ({
  title,
  description,
  control,
  divider = true,
}: Props) => (
  <>
    <Box sx={componentStyles.root}>
      <Box>
        <Typography variant="body2" fontWeight={800}>
          {title}
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={componentStyles.helperText}
        >
          {description}
        </Typography>
      </Box>
      <Box sx={componentStyles.settingRowSection}>{control}</Box>
    </Box>
    {divider && <Divider />}
  </>
);
