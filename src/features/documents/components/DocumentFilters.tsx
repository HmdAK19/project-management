import {
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import { Search } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { DOCUMENT_TYPES, type DocumentFilter } from "@features/documents/types";
import { documentTypeLabels } from "./documentPresentation";
import { componentStyles } from "./DocumentFilters.styles";

interface DocumentFiltersProps {
  filter: DocumentFilter;
  search: string;
  onFilterChange: (filter: DocumentFilter) => void;
  onSearchChange: (search: string) => void;
}
export const DocumentFilters = ({
  filter,
  search,
  onFilterChange,
  onSearchChange,
}: DocumentFiltersProps) => {
  const { t } = useTranslation(NAMESPACES.documents);
  return (
    <Stack
      direction={{ xs: "column", md: "row" }}
      spacing={1.5}
      sx={componentStyles.root}
    >
      <TextField
        size="small"
        fullWidth
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder={t("searchPlaceholder")}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search size={18} />
              </InputAdornment>
            ),
          },
        }}
      />
      <Select
        size="small"
        value={filter}
        onChange={(event) =>
          onFilterChange(event.target.value as DocumentFilter)
        }
        sx={componentStyles.typeSelect}
      >
        <MenuItem value="ALL">{t("allTypes")}</MenuItem>
        {DOCUMENT_TYPES.map((type) => (
          <MenuItem key={type} value={type}>
            {documentTypeLabels[type]}
          </MenuItem>
        ))}
      </Select>
    </Stack>
  );
};
