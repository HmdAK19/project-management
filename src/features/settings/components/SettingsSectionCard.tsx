import type { ReactNode } from "react";
import { Card, Typography } from "@mui/material";
interface Props { title: string; description: string; children: ReactNode; }
export const SettingsSectionCard = ({ title, description, children }: Props) => <Card component="section" sx={{ p: { xs: 2, md: 3 } }}><Typography variant="h6">{title}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: .5, mb: 1, fontSize: 13 }}>{description}</Typography>{children}</Card>;
