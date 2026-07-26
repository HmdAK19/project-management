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

import { useLanguage } from "@shared/hooks/useLanguage";

interface Props {
  userName?: string;
  onCreate: () => void;
}

const content = {
  en: {
    eyebrow: "Your workspace is ready",
    title: (name?: string) => `Welcome${name ? `, ${name.split(" ")[0]}` : ""}. Let’s build something great.`,
    description:
      "Create your first project to bring tasks, teammates, documents, and delivery progress into one focused workspace.",
    action: "Create your first project",
    note: "It takes less than a minute. You’ll become the project owner.",
    preview: "What happens next",
    steps: [
      { title: "Create a project", text: "Choose a clear name, key, and color.", icon: FolderKanban },
      { title: "Shape the workflow", text: "Set up boards and organize upcoming work.", icon: LayoutDashboard },
      { title: "Invite your team", text: "Add people with the right level of access.", icon: Users },
      { title: "Start delivering", text: "Create tasks and track progress in one place.", icon: ListChecks },
    ],
    private: "Private by default",
    privateText: "Only people you add can access the project.",
  },
  fa: {
    eyebrow: "فضای کاری شما آماده است",
    title: (name?: string) => `خوش آمدید${name ? `، ${name.split(" ")[0]}` : ""}. بیایید یک کار عالی را شروع کنیم.`,
    description:
      "اولین پروژه را بسازید تا کارها، اعضای تیم، مستندات و روند پیشرفت در یک فضای متمرکز کنار هم قرار بگیرند.",
    action: "ساخت اولین پروژه",
    note: "کمتر از یک دقیقه زمان می‌برد و شما مالک پروژه خواهید بود.",
    preview: "بعد از ساخت پروژه",
    steps: [
      { title: "پروژه را بسازید", text: "یک نام، کلید و رنگ مشخص انتخاب کنید.", icon: FolderKanban },
      { title: "جریان کار را شکل دهید", text: "بردها و کارهای پیش رو را سازمان‌دهی کنید.", icon: LayoutDashboard },
      { title: "تیم را دعوت کنید", text: "برای هر فرد سطح دسترسی مناسب تعیین کنید.", icon: Users },
      { title: "تحویل را شروع کنید", text: "تسک بسازید و پیشرفت را یکجا دنبال کنید.", icon: ListChecks },
    ],
    private: "خصوصی به‌صورت پیش‌فرض",
    privateText: "فقط افرادی که اضافه می‌کنید به پروژه دسترسی دارند.",
  },
} as const;

export const WorkspaceOnboardingEmptyState = ({
  userName,
  onCreate,
}: Props) => {
  const theme = useTheme();
  const { lang } = useLanguage();
  const copy = content[lang === "fa" ? "fa" : "en"];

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
      <Box
        sx={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "minmax(0, .9fr) minmax(420px, 1.1fr)" },
          gap: { xs: 4, lg: 6 },
          alignItems: "center",
        }}
      >
        <Box>
          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2 }}>
            <Chip
              icon={<Sparkles size={14} />}
              label={copy.eyebrow}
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
            sx={{ maxWidth: 620, fontSize: { xs: "2rem", md: "2.75rem" }, lineHeight: 1.15 }}
          >
            {copy.title(userName)}
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ mt: 2, maxWidth: 580, fontSize: { xs: 15, md: 17 }, lineHeight: 1.8 }}
          >
            {copy.description}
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
            {copy.action}
          </Button>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1.5 }}>
            <Check size={15} color={theme.palette.success.main} aria-hidden />
            <Typography variant="caption" color="text.secondary">{copy.note}</Typography>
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
          <Typography variant="overline" color="text.secondary" fontWeight={850}>
            {copy.preview}
          </Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.25, mt: 1.5 }}>
            {copy.steps.map((step, index) => (
              <Box
                key={step.title}
                sx={{
                  p: 1.75,
                  borderRadius: 2.5,
                  border: 1,
                  borderColor: "divider",
                  bgcolor: "background.paper",
                }}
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
                    <Typography variant="caption" color="primary.main" fontWeight={900}>
                      {String(index + 1).padStart(2, "0")}
                    </Typography>
                    <Typography variant="body2" fontWeight={850}>{step.title}</Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.25, lineHeight: 1.55 }}>
                      {step.text}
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
            sx={{ mt: 2, p: 1.5, borderRadius: 2.5, bgcolor: alpha(theme.palette.success.main, 0.08) }}
          >
            <ShieldCheck size={19} color={theme.palette.success.main} aria-hidden />
            <Box>
              <Typography variant="body2" fontWeight={800}>{copy.private}</Typography>
              <Typography variant="caption" color="text.secondary">{copy.privateText}</Typography>
            </Box>
          </Stack>
        </Card>
      </Box>
    </Box>
  );
};
