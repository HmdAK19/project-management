import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Switch,
} from "@mui/material";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";
import type { NotificationPreferences } from "@features/settings/types";

import { SettingRow } from "./SettingRow";
import { SettingsSectionCard } from "./SettingsSectionCard";
import { componentStyles } from "./NotificationSettingsSection.styles";

interface NotificationSettingsSectionProps {
  preferences: NotificationPreferences;
  onChange: <Key extends keyof NotificationPreferences>(
    key: Key,
    value: NotificationPreferences[Key],
  ) => void;
}

export const NotificationSettingsSection = ({
  preferences,
  onChange,
}: NotificationSettingsSectionProps) => {
  const { t } = useTranslation(NAMESPACES.settings);
  const rows = [
    [t("mentions"), t("mentionsDesc"), "mentions"],
    [t("assignments"), t("assignmentsDesc"), "assignments"],
    [t("dueDates"), t("dueDatesDesc"), "dueDates"],
    [t("sprint"), t("sprintDesc"), "sprintActivity"],
    [t("quiet"), t("quietDesc"), "quietHours"],
  ] as const;

  return (
    <SettingsSectionCard
      title={t("notificationsTitle")}
      description={t("notificationsDesc")}
    >
      {rows.map(([title, description, key]) => (
        <SettingRow
          key={key}
          title={title}
          description={description}
          control={
            <Switch
              checked={preferences[key]}
              onChange={(event) => onChange(key, event.target.checked)}
              inputProps={{ "aria-label": title }}
            />
          }
        />
      ))}
      <SettingRow
        title={t("digest")}
        description={t("digestDesc")}
        divider={false}
        control={
          <FormControl size="small" sx={componentStyles.digestControl}>
            <InputLabel>{t("digest")}</InputLabel>
            <Select
              value={preferences.emailDigest}
              label={t("digest")}
              onChange={(event) =>
                onChange(
                  "emailDigest",
                  event.target.value as NotificationPreferences["emailDigest"],
                )
              }
            >
              <MenuItem value="off">{t("off")}</MenuItem>
              <MenuItem value="daily">{t("daily")}</MenuItem>
              <MenuItem value="weekly">{t("weekly")}</MenuItem>
            </Select>
          </FormControl>
        }
      />
    </SettingsSectionCard>
  );
};
