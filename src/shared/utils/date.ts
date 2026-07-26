import { format, isValid } from "date-fns";

const PERSIAN_DATE_LOCALE = "fa-IR-u-ca-persian";

export const parseApiDate = (value?: string | null): Date | null => {
  if (!value) return null;
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const parsed = dateOnly
    ? new Date(
        Number(dateOnly[1]),
        Number(dateOnly[2]) - 1,
        Number(dateOnly[3]),
      )
    : new Date(value);

  return isValid(parsed) ? parsed : null;
};

export const toApiDate = (value: Date | null): string | undefined =>
  value && isValid(value) ? format(value, "yyyy-MM-dd") : undefined;

export const formatPersianDate = (
  value?: string | Date | null,
  options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  },
): string => {
  const date = value instanceof Date ? value : parseApiDate(value);
  return date && isValid(date)
    ? new Intl.DateTimeFormat(PERSIAN_DATE_LOCALE, options).format(date)
    : "—";
};

export const formatPersianTime = (
  value?: string | Date | null,
): string => {
  const date = value instanceof Date ? value : parseApiDate(value);
  return date && isValid(date)
    ? new Intl.DateTimeFormat(PERSIAN_DATE_LOCALE, {
        hour: "2-digit",
        minute: "2-digit",
      }).format(date)
    : "—";
};

export const formatPersianDateTime = (
  value?: string | Date | null,
): string => {
  const date = value instanceof Date ? value : parseApiDate(value);
  return date && isValid(date)
    ? new Intl.DateTimeFormat(PERSIAN_DATE_LOCALE, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }).format(date)
    : "—";
};
