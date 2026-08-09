import type { ReactNode } from "react";

import { Card, Typography } from "@mui/material";

import { componentStyles } from "./SettingsSectionCard.styles";
interface Props {
  title: string;
  description: string;
  children: ReactNode;
}
export const SettingsSectionCard = ({
  title,
  description,
  children,
}: Props) => (
  <Card component="section" sx={componentStyles.root}>
    <Typography variant="h6">{title}</Typography>
    <Typography
      variant="body2"
      color="text.secondary"
      sx={componentStyles.descriptionText}
    >
      {description}
    </Typography>
    {children}
  </Card>
);
