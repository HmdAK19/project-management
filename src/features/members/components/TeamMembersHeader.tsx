import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import { Crown, ShieldCheck, UserPlus } from "lucide-react";
import { useTranslation } from "react-i18next";

import { NAMESPACES } from "@app/i18n";

import { componentStyles } from "./TeamMembersHeader.styles";

interface Props {
  isOwner: boolean;
  onAddMember: () => void;
}

export const TeamMembersHeader = ({ isOwner, onAddMember }: Props) => {
  const { t } = useTranslation(NAMESPACES.members);

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      justifyContent="space-between"
      alignItems={{ xs: "flex-start", sm: "center" }}
      gap={2}
      sx={componentStyles.root}
    >
      <Box>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography component="h1" variant="h4" fontWeight={850}>
            {t("title")}
          </Typography>
          <Chip
            size="small"
            icon={isOwner ? <Crown size={13} /> : <ShieldCheck size={13} />}
            label={isOwner ? t("owner") : t("admin")}
            color={isOwner ? "primary" : "default"}
          />
        </Stack>
        <Typography color="text.secondary">{t("description")}</Typography>
      </Box>
      <Button
        variant="contained"
        startIcon={<UserPlus size={18} />}
        onClick={onAddMember}
      >
        {t("add")}
      </Button>
    </Stack>
  );
};
