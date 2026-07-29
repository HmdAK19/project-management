import { Chip, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { Language } from "@shared/types";

import { SettingRow } from "./SettingRow";
import { SettingsSectionCard } from "./SettingsSectionCard";

interface AppearanceSettingsSectionProps {
  language: Language;
  mode: "light" | "dark";
  onLanguageChange: (language: Language) => void;
  onModeChange: () => void;
}

export const AppearanceSettingsSection = ({
  language,
  mode,
  onLanguageChange,
  onModeChange,
}: AppearanceSettingsSectionProps) => {
  const { t } = useTranslation(NAMESPACES.settings);

  return (
    <SettingsSectionCard
      title={t("appearanceTitle")}
      description={t("appearanceDesc")}
    >
      <SettingRow
        title={t("theme")}
        description={t("themeDesc")}
        control={
          <Stack direction="row" spacing={1}>
            <Chip
              clickable
              onClick={() => mode === "dark" && onModeChange()}
              color={mode === "light" ? "primary" : "default"}
              label={t("light")}
            />
            <Chip
              clickable
              onClick={() => mode === "light" && onModeChange()}
              color={mode === "dark" ? "primary" : "default"}
              label={t("dark")}
            />
          </Stack>
        }
      />
      <SettingRow
        title={t("language")}
        description={t("languageDesc")}
        divider={false}
        control={
          <Stack direction="row" spacing={1}>
            <Chip
              clickable
              onClick={() => onLanguageChange("fa")}
              color={language === "fa" ? "primary" : "default"}
              label={t("fa")}
            />
            <Chip
              clickable
              onClick={() => onLanguageChange("en")}
              color={language === "en" ? "primary" : "default"}
              label={t("en")}
            />
          </Stack>
        }
      />
    </SettingsSectionCard>
  );
};
