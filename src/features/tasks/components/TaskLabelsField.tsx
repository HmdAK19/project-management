import {
  Box,
  Chip,
  IconButton,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import {
  componentStyles,
  getAddActionSx,
  getLabelSx,
} from "./TaskLabelsField.styles";

interface Props {
  labels: string[];
  value: string;
  onAdd: () => void;
  onChange: (value: string) => void;
  onRemove: (label: string) => void;
}
export const TaskLabelsField = ({
  labels,
  value,
  onAdd,
  onChange,
  onRemove,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.tasks);
  const theme = useTheme();
  return (
    <Box>
      <Typography variant="caption" sx={componentStyles.label}>
        {t("dialog.labels")}
      </Typography>
      <Box sx={componentStyles.inputRow}>
        <TextField
          size="small"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={t("dialog.addLabel")}
          onKeyDown={(event) => event.key === "Enter" && onAdd()}
          sx={componentStyles.input}
        />
        <IconButton
          onClick={onAdd}
          disabled={!value.trim()}
          sx={getAddActionSx(theme)}
        >
          <Plus size={20} />
        </IconButton>
      </Box>
      {labels.length > 0 && (
        <Box sx={componentStyles.labels}>
          {labels.map((label) => (
            <Chip
              key={label}
              label={label}
              size="small"
              onDelete={() => onRemove(label)}
              sx={getLabelSx(theme)}
            />
          ))}
        </Box>
      )}
    </Box>
  );
};
