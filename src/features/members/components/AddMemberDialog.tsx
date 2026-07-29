import { useMemo, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputAdornment,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { Search, UserPlus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { NAMESPACES } from "@app/i18n";

import type { ProjectRole } from "@features/members/types";
import type { UserInfo } from "@features/users";
import { componentStyles } from "./AddMemberDialog.styles";

interface Props {
  open: boolean;
  users: UserInfo[];
  loading: boolean;
  canAssignAdmin?: boolean;
  onClose: () => void;
  onAdd: (userId: string, role: ProjectRole) => void;
}

export const AddMemberDialog = ({
  open,
  users,
  loading,
  canAssignAdmin = false,
  onClose,
  onAdd,
}: Props) => {
  const { t } = useTranslation(NAMESPACES.members);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("");
  const [role, setRole] = useState<ProjectRole>("MEMBER");
  const visible = useMemo(
    () =>
      users.filter((user) =>
        `${user.name} ${user.email}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [users, query],
  );
  const close = () => {
    if (!loading) {
      setQuery("");
      setSelected("");
      setRole("MEMBER");
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={close} fullWidth maxWidth="sm">
      <DialogTitle>
        <Box sx={componentStyles.root}>
          <UserPlus size={21} />
          <Box>
            <Typography fontWeight={800}>{t("addDialog.title")}</Typography>
            <Typography variant="caption" color="text.secondary">
              {t("addDialog.subtitle")}
            </Typography>
          </Box>
        </Box>
      </DialogTitle>
      <DialogContent dividers>
        <TextField
          fullWidth
          size="small"
          autoFocus
          placeholder={t("addDialog.search")}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={17} />
                </InputAdornment>
              ),
            },
          }}
          sx={componentStyles.searchField}
        />
        <Box sx={componentStyles.contentGrid}>
          {visible.map((user) => (
            <Box
              key={user.id}
              onClick={() => setSelected(user.id)}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.25,
                p: 1.25,
                border: 1,
                borderColor: selected === user.id ? "primary.main" : "divider",
                bgcolor:
                  selected === user.id ? "action.selected" : "transparent",
                borderRadius: 2,
                cursor: "pointer",
              }}
            >
              <Avatar sx={{ width: 36, height: 36, bgcolor: user.color }}>
                {user.avatar}
              </Avatar>
              <Box sx={componentStyles.flexibleContent}>
                <Typography variant="body2" fontWeight={750}>
                  {user.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                  {user.email}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
        {!users.length && (
          <Typography
            color="text.secondary"
            textAlign="center"
            sx={componentStyles.allAdded}
          >
            {t("addDialog.allAdded")}
          </Typography>
        )}
        <FormControl
          fullWidth
          size="small"
          sx={componentStyles.allAddedControl}
        >
          <Select
            value={role}
            onChange={(event) => setRole(event.target.value as ProjectRole)}
          >
            <MenuItem value="MEMBER">
              {t("addDialog.memberDescription")}
            </MenuItem>
            <MenuItem value="VIEWER">
              {t("addDialog.viewerDescription")}
            </MenuItem>
            {canAssignAdmin && (
              <MenuItem value="ADMIN">
                Admin — manage project and members
              </MenuItem>
            )}
          </Select>
        </FormControl>
      </DialogContent>
      <DialogActions>
        <Button onClick={close} disabled={loading}>
          {t("addDialog.cancel")}
        </Button>
        <Button
          variant="contained"
          disabled={!selected || loading}
          onClick={() => onAdd(selected, role)}
        >
          {t("addDialog.submit")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
