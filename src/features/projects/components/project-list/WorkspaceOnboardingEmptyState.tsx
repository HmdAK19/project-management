import {
  alpha,
  Box,
  Button,
  Card,
  Chip,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import {
  ArrowRight,
  Check,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./WorkspaceOnboardingEmptyState.styles";

interface Props {
  userName?: string;
  onCreate: () => void;
}

export const WorkspaceOnboardingEmptyState = ({
  userName,
  onCreate,
}: Props) => {
  const theme = useTheme();
  const { t } = useTranslation(NAMESPACES.project);
  const steps = [
    { key: "create", icon: FolderKanban },
    { key: "workflow", icon: LayoutDashboard },
    { key: "team", icon: Users },
    { key: "deliver", icon: ListChecks },
  ] as const;

  return (
    <Box
      component="section"
      aria-labelledby="workspace-onboarding-title"
      sx={{
        position: "relative",
        overflow: "hidden",
        border: 1,
        borderColor: alpha(theme.palette.primary.main, 0.18),
        borderRadius: { xs: 3, md: 5 },
        background: `linear-gradient(145deg, ${alpha(theme.palette.primary.main, 0.11)}, ${alpha(theme.palette.background.paper, 0.96)} 42%, ${alpha(theme.palette.secondary.main, 0.08)})`,
        p: { xs: 2.5, sm: 4, lg: 5 },
        "&::before": {
          content: '""',
          position: "absolute",
          width: 320,
          height: 320,
          borderRadius: "50%",
          bgcolor: alpha(theme.palette.primary.main, 0.08),
          insetInlineEnd: -150,
          top: -180,
          pointerEvents: "none",
        },
      }}
    >
      <Box sx={componentStyles.root}>
        <Box>
          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            flexWrap="wrap"
            sx={componentStyles.eyebrowGroup}
          >
            <Chip
              icon={<Sparkles size={14} />}
              label={t("onboarding.eyebrow")}
              color="primary"
              variant="outlined"
              sx={{ bgcolor: alpha(theme.palette.background.paper, 0.7) }}
            />
          </Stack>
          <Typography
            id="workspace-onboarding-title"
            component="h1"
            variant="h3"
            fontWeight={900}
            sx={componentStyles.title}
          >
            {t("onboarding.title", {
              name: userName ? ` ${userName.split(" ")[0]}` : "",
            })}
          </Typography>
          <Typography color="text.secondary" sx={componentStyles.description}>
            {t("onboarding.description")}
          </Typography>
          <Button
            autoFocus
            variant="contained"
            size="large"
            onClick={onCreate}
            endIcon={<ArrowRight size={18} />}
            sx={{
              mt: 3,
              minHeight: 48,
              px: 3,
              borderRadius: 2.5,
              fontWeight: 850,
              boxShadow: `0 14px 30px ${alpha(theme.palette.primary.main, 0.25)}`,
            }}
          >
            {t("onboarding.action")}
          </Button>
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            sx={componentStyles.actionGroup}
          >
            <Check size={15} color={theme.palette.success.main} aria-hidden />
            <Typography variant="caption" color="text.secondary">
              {t("onboarding.note")}
            </Typography>
          </Stack>
        </Box>

        <Card
          variant="outlined"
          sx={{
            p: { xs: 2, sm: 2.5 },
            borderRadius: 4,
            bgcolor: alpha(theme.palette.background.paper, 0.82),
            backdropFilter: "blur(12px)",
            boxShadow: `0 24px 70px ${alpha(theme.palette.common.black, theme.palette.mode === "dark" ? 0.25 : 0.08)}`,
          }}
        >
          <Typography
            variant="overline"
            color="text.secondary"
            fontWeight={850}
          >
            {t("onboarding.preview")}
          </Typography>
          <Box sx={componentStyles.previewContainer}>
            {steps.map((step, index) => (
              <Box
                key={step.key}
                sx={componentStyles.workspaceOnboardingEmptyStateSection}
              >
                <Stack direction="row" spacing={1.25} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: 2,
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                      color: "primary.main",
                      bgcolor: alpha(theme.palette.primary.main, 0.1),
                    }}
                  >
                    <step.icon size={18} aria-hidden />
                  </Box>
                  <Box>
                    <Typography
                      variant="caption"
                      color="primary.main"
                      fontWeight={900}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </Typography>
                    <Typography variant="body2" fontWeight={850}>
                      {t(`onboarding.steps.${step.key}.title`)}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={componentStyles.primaryTitle}
                    >
                      {t(`onboarding.steps.${step.key}.text`)}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Box>
          <Stack
            direction="row"
            spacing={1.25}
            alignItems="center"
            sx={{
              mt: 2,
              p: 1.5,
              borderRadius: 2.5,
              bgcolor: alpha(theme.palette.success.main, 0.08),
            }}
          >
            <ShieldCheck
              size={19}
              color={theme.palette.success.main}
              aria-hidden
            />
            <Box>
              <Typography variant="body2" fontWeight={800}>
                {t("onboarding.private")}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {t("onboarding.privateText")}
              </Typography>
            </Box>
          </Stack>
        </Card>
      </Box>
    </Box>
  );
};
