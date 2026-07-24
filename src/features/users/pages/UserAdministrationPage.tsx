import {
  Avatar,
  Box,
  Card,
  Chip,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { ShieldCheck, Users } from "lucide-react";

import { useAuth } from "@features/auth";
import { useUpdateSystemRole, useUsers } from "@features/users/hooks";
import type { UserInfo } from "@features/users/types";
import { EmptyView, ErrorView } from "@shared/components";

export const UserAdministrationPage = () => {
  const { user: currentUser } = useAuth();
  const users = useUsers();
  const updateRole = useUpdateSystemRole();

  if (users.isError) {
    return <ErrorView title="Could not load users" error={users.error} />;
  }

  return (
    <Box sx={{ width: "100%", maxWidth: 980, mx: "auto", pb: 4 }}>
      <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 0.5 }}>
        <ShieldCheck />
        <Typography variant="h4" fontWeight={850}>User administration</Typography>
      </Stack>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Manage system-wide administrators. Project access is managed separately inside each project.
      </Typography>

      {users.isLoading ? (
        <Stack spacing={1.5}>{[1, 2, 3].map((item) => <Skeleton key={item} height={88} />)}</Stack>
      ) : users.data?.length ? (
        <Stack spacing={1.25}>
          {users.data.map((user) => (
            <Card key={user.id} variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
              <Stack direction={{ xs: "column", sm: "row" }} gap={2} alignItems={{ sm: "center" }}>
                <Avatar sx={{ bgcolor: user.color }}>{user.avatar}</Avatar>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography fontWeight={800}>{user.name}</Typography>
                    {user.id === currentUser?.id && <Chip size="small" label="You" />}
                  </Stack>
                  <Typography variant="body2" color="text.secondary">{user.email}</Typography>
                </Box>
                <Select
                  size="small"
                  value={user.systemRole ?? "USER"}
                  disabled={updateRole.isPending || user.id === currentUser?.id}
                  onChange={(event) =>
                    updateRole.mutate({
                      userId: user.id,
                      systemRole: event.target.value as NonNullable<UserInfo["systemRole"]>,
                    })
                  }
                  sx={{ minWidth: 180 }}
                >
                  <MenuItem value="USER">Standard user</MenuItem>
                  <MenuItem value="SYSTEM_ADMIN">System administrator</MenuItem>
                </Select>
              </Stack>
            </Card>
          ))}
        </Stack>
      ) : (
        <EmptyView icon={<Users />} title="No users found" description="Registered users will appear here." />
      )}
    </Box>
  );
};
