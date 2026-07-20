import type { ReactNode } from "react";
import { Card, Typography } from "@mui/material";

interface Props { title: string; subtitle?: string; action?: ReactNode; children: ReactNode; }
export const AnalyticsCard = ({ title, subtitle, action, children }: Props) => (
  <Card component="section" sx={{ p: { xs: 2, md: 2.5 }, height: "100%", minWidth: 0 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
      <div>
        <Typography variant="h6">{title}</Typography>
        {subtitle && <Typography variant="body2" color="text.secondary" sx={{ mt: .25, fontSize: 13 }}>{subtitle}</Typography>}
      </div>
      {action}
    </div>
    {children}
  </Card>
);
