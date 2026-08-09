import { useEffect, useMemo, useState } from "react";

import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";

import { NAMESPACES } from "@app/i18n";
import { useProjects, useUpdateProject } from "@features/projects";
import { ROUTES } from "@shared/constants/routes";
import { useColorMode } from "@shared/hooks/useColorMode";
import { useLanguage } from "@shared/hooks/useLanguage";

import { AccessSettingsSection } from "../components/AccessSettingsSection";
import { AppearanceSettingsSection } from "../components/AppearanceSettingsSection";
import { NotificationSettingsSection } from "../components/NotificationSettingsSection";
import { ProjectSettingsSection } from "../components/ProjectSettingsSection";
import { SettingsPageHeader } from "../components/SettingsPageHeader";
import { SettingsShell } from "../components/SettingsShell";
import { useNotificationPreferences } from "../hooks/useNotificationPreferences";
import type { ProjectSettingsForm, SettingsSection } from "../types";
import { componentStyles } from "./SettingsPage.styles";

const sections: SettingsSection[] = [
  "appearance",
  "notifications",
  "project",
  "access",
];
const emptyForm: ProjectSettingsForm = {
  name: "",
  category: "",
  description: "",
  rgb: "#2563EB",
};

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
  const { preferences, update } = useNotificationPreferences();
  const projectsQuery = useProjects();
  const updateProject = useUpdateProject();
  const [form, setForm] = useState<ProjectSettingsForm>(emptyForm);
  const [saved, setSaved] = useState(false);
  const project = useMemo(
    () =>
      projectsQuery.data?.pages
        .flatMap((page) => page.data)
        .find((item) => item.id === projectId),
    [projectId, projectsQuery.data],
  );

  useEffect(() => {
    if (project)
      setForm({
        name: project.name,
        category: project.category,
        description: project.description ?? "",
        rgb: project.rgb,
      });
  }, [project]);

  const saveProject = () => {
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

  const labels = {
    appearance: t("labels.appearance"),
    notifications: t("labels.notifications"),
    project: t("labels.project"),
    access: t("labels.access"),
  };
  const memberCount = project?.members?.length ?? 0;
  const adminCount =
    project?.members?.filter((member) => member.role === "ADMIN").length ?? 0;

  return (
    <Box component="main" sx={componentStyles.root}>
      <SettingsPageHeader />
      <SettingsShell
        active={active}
        onChange={(section) => setParams({ section }, { replace: true })}
        labels={labels}
        ariaLabel={t("sectionsAriaLabel")}
      >
        {active === "appearance" && (
          <AppearanceSettingsSection
            language={lang}
            mode={mode}
            onLanguageChange={changeLanguage}
            onModeChange={toggleColorMode}
          />
        )}
        {active === "notifications" && (
          <NotificationSettingsSection
            preferences={preferences}
            onChange={update}
          />
        )}
        {active === "project" && (
          <ProjectSettingsSection
            form={form}
            saved={saved}
            isProjectAvailable={Boolean(project)}
            isSaving={updateProject.isPending}
            onChange={setForm}
            onDismissSaved={() => setSaved(false)}
            onSave={saveProject}
          />
        )}
        {active === "access" && (
          <AccessSettingsSection
            memberCount={memberCount}
            adminCount={adminCount}
            onOpenAccess={() => navigate(ROUTES.PROJECT_MEMBERS(projectId))}
          />
        )}
      </SettingsShell>
    </Box>
  );
};
