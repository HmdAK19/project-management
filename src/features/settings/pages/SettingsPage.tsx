import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { ExternalLink, Save, ShieldCheck, Sparkles, Users } from "lucide-react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useColorMode } from "@shared/hooks/useColorMode";
import { useLanguage } from "@shared/hooks/useLanguage";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";
import { useProjects, useUpdateProject } from "@features/projects/hooks";
import { ROUTES } from "@shared/constants/routes";
import { SettingsShell } from "../components/SettingsShell";
import { SettingRow } from "../components/SettingRow";
import { SettingsSectionCard } from "../components/SettingsSectionCard";
import { useNotificationPreferences } from "../hooks/useNotificationPreferences";
import type { SettingsSection } from "../types";

const sections: SettingsSection[] = [
  "appearance",
  "notifications",
  "project",
  "access",
];

export const SettingsPage = () => {
  const { projectId = "" } = useParams();
  const navigate = useNavigate();
  const { lang, changeLanguage } = useLanguage();
  const { mode, toggleColorMode } = useColorMode();
  const { t } = useTranslation(NAMESPACES.settings);
  const [params, setParams] = useSearchParams();
  const sectionParam = params.get("section");
  const active: SettingsSection = sections.includes(
    sectionParam as SettingsSection,
  )
    ? (sectionParam as SettingsSection)
    : "appearance";
  const setActive = (section: SettingsSection) =>
    setParams({ section }, { replace: true });
  const { preferences, update } = useNotificationPreferences();
  const projectsQuery = useProjects();
  const project = useMemo(
    () =>
      projectsQuery.data?.pages
        .flatMap((page) => page.data)
        .find((item) => item.id === projectId),
    [projectId, projectsQuery.data],
  );
  const [form, setForm] = useState({
    name: "",
    category: "",
    description: "",
    rgb: "#2563EB",
  });
  const [saved, setSaved] = useState(false);
  const updateProject = useUpdateProject();
  useEffect(() => {
    if (project)
      setForm({
        name: project.name,
        category: project.category,
        description: project.description ?? "",
        rgb: project.rgb,
      });
  }, [project]);
  const save = () => {
    if (!project || !form.name.trim()) return;
    updateProject.mutate(
      {
        data: {
          id: project.id,
          data: {
            name: form.name.trim(),
            key: project.key,
            category: form.category,
            description: form.description,
            rgb: form.rgb,
            leadId: project.leadId,
          },
        },
      },
      { onSuccess: () => setSaved(true) },
    );
  };
  const notificationRows = [
    [t("mentions"), t("mentionsDesc"), "mentions"],
    [t("assignments"), t("assignmentsDesc"), "assignments"],
    [t("dueDates"), t("dueDatesDesc"), "dueDates"],
    [t("sprint"), t("sprintDesc"), "sprintActivity"],
    [t("quiet"), t("quietDesc"), "quietHours"],
  ] as const;
  return (
    <Box component="main" sx={{ maxWidth: 1200, mx: "auto", width: "100%" }}>
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Sparkles size={20} color="#7C3AED" />
          <Typography component="h1" variant="h5">
            {t("title")}
          </Typography>
        </Box>
        <Typography
          color="text.secondary"
          variant="body2"
          sx={{ mt: 0.5, fontSize: 13 }}
        >
          {t("intro")}
        </Typography>
      </Box>
      <SettingsShell
        active={active}
        onChange={setActive}
        labels={{
          appearance: t("labels.appearance"),
          notifications: t("labels.notifications"),
          project: t("labels.project"),
          access: t("labels.access"),
        }}
        ariaLabel={t("sectionsAriaLabel")}
      >
        {active === "appearance" && (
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
                    onClick={() => mode === "dark" && toggleColorMode()}
                    color={mode === "light" ? "primary" : "default"}
                    label={t("light")}
                  />
                  <Chip
                    clickable
                    onClick={() => mode === "light" && toggleColorMode()}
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
                    onClick={() => changeLanguage("fa")}
                    color={lang === "fa" ? "primary" : "default"}
                    label={t("fa")}
                  />
                  <Chip
                    clickable
                    onClick={() => changeLanguage("en")}
                    color={lang === "en" ? "primary" : "default"}
                    label={t("en")}
                  />
                </Stack>
              }
            />
          </SettingsSectionCard>
        )}
        {active === "notifications" && (
          <SettingsSectionCard
            title={t("notificationsTitle")}
            description={t("notificationsDesc")}
          >
            {notificationRows.map(([title, description, key]) => (
              <SettingRow
                key={key}
                title={title}
                description={description}
                control={
                  <Switch
                    checked={preferences[key]}
                    onChange={(event) => update(key, event.target.checked)}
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
                <FormControl size="small" sx={{ minWidth: 130 }}>
                  <InputLabel>{t("digest")}</InputLabel>
                  <Select
                    value={preferences.emailDigest}
                    label={t("digest")}
                    onChange={(event) =>
                      update(
                        "emailDigest",
                        event.target.value as "off" | "daily" | "weekly",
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
        )}
        {active === "project" && (
          <SettingsSectionCard
            title={t("projectTitle")}
            description={t("projectDesc")}
          >
            {saved && (
              <Alert
                severity="success"
                onClose={() => setSaved(false)}
                sx={{ mt: 2 }}
              >
                {t("saved")}
              </Alert>
            )}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
                mt: 2.5,
              }}
            >
              <TextField
                label={t("name")}
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
              />
              <TextField
                label={t("category")}
                value={form.category}
                onChange={(event) =>
                  setForm({ ...form, category: event.target.value })
                }
              />
              <TextField
                label={t("description")}
                value={form.description}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
                multiline
                minRows={3}
                sx={{ gridColumn: { sm: "1 / -1" } }}
              />
              <TextField
                label={t("color")}
                type="color"
                value={form.rgb}
                onChange={(event) =>
                  setForm({ ...form, rgb: event.target.value })
                }
                sx={{ width: 150 }}
              />
            </Box>
            <Button
              variant="contained"
              startIcon={<Save size={17} />}
              onClick={save}
              disabled={
                updateProject.isPending || !project || !form.name.trim()
              }
              sx={{ mt: 3 }}
            >
              {t("save")}
            </Button>
          </SettingsSectionCard>
        )}
        {active === "access" && (
          <SettingsSectionCard
            title={t("accessTitle")}
            description={t("accessDesc")}
          >
            <Alert
              icon={<ShieldCheck size={19} />}
              severity="info"
              sx={{ mt: 2 }}
            >
              {t("roleHint")}
            </Alert>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
                mt: 2.5,
              }}
            >
              <Box
                sx={{
                  p: 2,
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 3,
                }}
              >
                <Users />
                <Typography variant="h5" sx={{ mt: 1 }}>
                  {project?.members?.length ?? 0}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {t("members")}
                </Typography>
              </Box>
              <Box
                sx={{
                  p: 2,
                  border: 1,
                  borderColor: "divider",
                  borderRadius: 3,
                }}
              >
                <ShieldCheck />
                <Typography variant="h5" sx={{ mt: 1 }}>
                  {project?.members?.filter((member) => member.role === "ADMIN")
                    .length ?? 0}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {t("admins")}
                </Typography>
              </Box>
            </Box>
            <Button
              variant="outlined"
              endIcon={<ExternalLink size={16} />}
              onClick={() => navigate(ROUTES.PROJECT_MEMBERS(projectId))}
              sx={{ mt: 3 }}
            >
              {t("openAccess")}
            </Button>
          </SettingsSectionCard>
        )}
      </SettingsShell>
    </Box>
  );
};
