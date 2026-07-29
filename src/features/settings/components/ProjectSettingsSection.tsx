import { Alert, Box, Button, TextField } from "@mui/material";
import { Save } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { ProjectSettingsForm } from "@features/settings/types";

import { SettingsSectionCard } from "./SettingsSectionCard";
import { componentStyles } from "./ProjectSettingsSection.styles";

interface ProjectSettingsSectionProps {
  form: ProjectSettingsForm;
  isProjectAvailable: boolean;
  isSaving: boolean;
  saved: boolean;
  onChange: (form: ProjectSettingsForm) => void;
  onDismissSaved: () => void;
  onSave: () => void;
}

export const ProjectSettingsSection = ({
  form,
  isProjectAvailable,
  isSaving,
  saved,
  onChange,
  onDismissSaved,
  onSave,
}: ProjectSettingsSectionProps) => {
  const { t } = useTranslation(NAMESPACES.settings);
  return (
    <SettingsSectionCard
      title={t("projectTitle")}
      description={t("projectDesc")}
    >
      {saved && (
        <Alert
          severity="success"
          onClose={onDismissSaved}
          sx={componentStyles.feedback}
        >
          {t("saved")}
        </Alert>
      )}
      <Box sx={componentStyles.formGrid}>
        <TextField
          label={t("name")}
          value={form.name}
          onChange={(event) => onChange({ ...form, name: event.target.value })}
        />
        <TextField
          label={t("category")}
          value={form.category}
          onChange={(event) =>
            onChange({ ...form, category: event.target.value })
          }
        />
        <TextField
          label={t("description")}
          value={form.description}
          onChange={(event) =>
            onChange({ ...form, description: event.target.value })
          }
          multiline
          minRows={3}
          sx={componentStyles.descriptionField}
        />
        <TextField
          label={t("color")}
          type="color"
          value={form.rgb}
          onChange={(event) => onChange({ ...form, rgb: event.target.value })}
          sx={componentStyles.colorField}
        />
      </Box>
      <Button
        variant="contained"
        startIcon={<Save size={17} />}
        onClick={onSave}
        disabled={isSaving || !isProjectAvailable || !form.name.trim()}
        sx={componentStyles.saveAction}
      >
        {t("save")}
      </Button>
    </SettingsSectionCard>
  );
};
