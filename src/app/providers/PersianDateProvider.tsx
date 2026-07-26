import type { ReactNode } from "react";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFnsJalali } from "@mui/x-date-pickers/AdapterDateFnsJalali";
import { faIR } from "@mui/x-date-pickers/locales";
import { faIR as dateFnsFaIR } from "date-fns-jalali/locale/fa-IR";

export const PersianDateProvider = ({ children }: { children: ReactNode }) => (
  <LocalizationProvider
    dateAdapter={AdapterDateFnsJalali}
    adapterLocale={dateFnsFaIR}
    localeText={
      faIR.components.MuiLocalizationProvider.defaultProps.localeText
    }
  >
    {children}
  </LocalizationProvider>
);
