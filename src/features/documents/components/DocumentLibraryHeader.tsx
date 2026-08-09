import { Box, Button, Card, Chip, Stack, Typography } from "@mui/material";
import { BookOpen, FilePlus2 } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./DocumentLibraryHeader.styles";

interface DocumentLibraryHeaderProps {
  canCreate: boolean;
  count: number;
  onCreate: () => void;
}
export const DocumentLibraryHeader = ({
  canCreate,
  count,
  onCreate,
}: DocumentLibraryHeaderProps) => {
  const { t } = useTranslation(NAMESPACES.documents);
  return (
    <Card variant="outlined" sx={componentStyles.root}>
      <Box sx={componentStyles.decoration} />
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ sm: "center" }}
        spacing={2}
        position="relative"
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box sx={componentStyles.icon}>
            <BookOpen />
          </Box>
          <Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h4" fontWeight={900}>
                {t("title")}
              </Typography>
              <Chip size="small" label={count} />
            </Stack>
            <Typography color="text.secondary">{t("description")}</Typography>
          </Box>
        </Stack>
        {canCreate && (
          <Button
            variant="contained"
            size="large"
            startIcon={<FilePlus2 size={19} />}
            onClick={onCreate}
          >
            {t("new")}
          </Button>
        )}
      </Stack>
    </Card>
  );
};
