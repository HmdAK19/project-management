import type { SxProps, Theme } from "@mui/material/styles";

export const componentStyles = {
  root: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: 1,
    borderColor: "divider",
    pb: 2,
  },
  edit: { fontWeight: 600 },
  dialogContent: { py: 3 },
  titleContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 2.5,
    pt: 1.5 ,
  },
  priorityContainer: { display: "flex", alignItems: "center", gap: 1 },
  lowContainer: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    bgcolor: "success.main",
  },
  mediumContainer: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    bgcolor: "info.main",
  },
  highContainer: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    bgcolor: "warning.main",
  },
  urgentContainer: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    bgcolor: "error.main",
  },
  labels: { color: "text.secondary", mb: 1, display: "block" },
  labelsContainer: { display: "flex", gap: 1, mb: 1.5 },
  addLabelField: { flex: 1 },
  taskDialogSection: { display: "flex", flexWrap: "wrap", gap: 0.5 },
  dialogActions: { px: 3, pb: 3, gap: 1 },
} satisfies Record<string, SxProps<Theme>>;
