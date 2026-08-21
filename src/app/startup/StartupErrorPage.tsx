import CloudOffRoundedIcon from "@mui/icons-material/CloudOffRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";

import type { StartupErrorContent } from "./startupErrorContent";
import { startupErrorPageStyles as styles } from "./StartupErrorPage.styles";

interface StartupErrorPageProps {
  content: StartupErrorContent;
  onRetry: () => void;
}

export const StartupErrorPage = ({
  content,
  onRetry,
}: StartupErrorPageProps) => (
  <Box component="main" sx={styles.root}>
    <Paper
      role="alert"
      aria-live="assertive"
      elevation={0}
      sx={styles.panel}
    >
      <Box sx={styles.accent} />
      <Stack spacing={3} sx={styles.content}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box sx={styles.icon}>
            <CloudOffRoundedIcon fontSize="medium" aria-hidden />
          </Box>
          <Box>
            <Typography
              variant="overline"
              color="error.main"
              sx={styles.eyebrow}
            >
              {content.eyebrow}
            </Typography>
            <Typography component="h1" variant="h5" sx={styles.title}>
              {content.title}
            </Typography>
          </Box>
        </Stack>

        <Typography color="text.secondary" sx={styles.description}>
          {content.description}
        </Typography>

        <Stack direction="row" justifyContent="flex-end">
          <Button
            variant="contained"
            startIcon={<RefreshRoundedIcon aria-hidden />}
            onClick={onRetry}
            sx={styles.retryButton}
          >
            {content.retry}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  </Box>
);
