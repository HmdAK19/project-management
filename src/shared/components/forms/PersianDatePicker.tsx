import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import { parseApiDate, toApiDate } from "@shared/utils/date";

interface PersianDatePickerProps {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  minDate?: string;
  maxDate?: string;
}

export const PersianDatePicker = ({
  label,
  value,
  onChange,
  disabled,
  required,
  error,
  helperText,
  minDate,
  maxDate,
}: PersianDatePickerProps) => (
  <DatePicker
    label={label}
    value={parseApiDate(value)}
    onChange={(date) => onChange(toApiDate(date) ?? "")}
    disabled={disabled}
    minDate={parseApiDate(minDate) ?? undefined}
    maxDate={parseApiDate(maxDate) ?? undefined}
    format="yyyy/MM/dd"
    reduceAnimations
    slotProps={{
      actionBar: { actions: ["clear", "today", "cancel", "accept"] },
      textField: {
        fullWidth: true,
        required,
        error,
        helperText,
      },
    }}
  />
);
