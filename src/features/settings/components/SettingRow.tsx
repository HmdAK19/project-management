import type { ReactNode } from "react";
import { Box, Divider, Typography } from "@mui/material";
interface Props { title: string; description: string; control: ReactNode; divider?: boolean; }
export const SettingRow = ({ title, description, control, divider = true }: Props) => <><Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "minmax(0,1fr) auto" }, alignItems: "center", gap: 2, py: 2 }}><Box><Typography variant="body2" fontWeight={800}>{title}</Typography><Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: .4 }}>{description}</Typography></Box><Box sx={{ justifySelf: { sm: "end" } }}>{control}</Box></Box>{divider && <Divider/>}</>;
