import { useContext } from "react";
import { ColumnActionsContext } from "@features/columns/context";

export const useColumnActions = () => {
  const ctx = useContext(ColumnActionsContext);
  if (!ctx) throw new Error("useColumnActions must be used inside provider");
  return ctx;
};
